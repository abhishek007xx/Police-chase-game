var Nh=Object.defineProperty;var Oh=(s,t,e)=>t in s?Nh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var E=(s,t,e)=>Oh(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Co="170",Fh=0,rl=1,zh=2,Ic=1,Bh=2,Ln=3,ii=0,We=1,Ye=2,Nn=0,Zi=1,Je=2,al=3,ol=4,kh=5,gi=100,Hh=101,Gh=102,Vh=103,Wh=104,Xh=200,qh=201,Yh=202,Kh=203,Da=204,Ua=205,Zh=206,$h=207,Jh=208,Qh=209,jh=210,tu=211,eu=212,nu=213,iu=214,Na=0,Oa=1,Fa=2,ji=3,za=4,Ba=5,ka=6,Ha=7,Dc=0,su=1,ru=2,ni=0,Uc=1,Nc=2,Oc=3,Ro=4,au=5,Fc=6,zc=7,Bc=300,ts=301,es=302,Ga=303,Va=304,Fr=306,Wa=1e3,xi=1001,Xa=1002,Qe=1003,ou=1004,Ws=1005,Mn=1006,Vr=1007,_i=1008,Bn=1009,kc=1010,Hc=1011,Ds=1012,Po=1013,Mi=1014,Sn=1015,On=1016,Lo=1017,Io=1018,ns=1020,Gc=35902,Vc=1021,Wc=1022,un=1023,Xc=1024,qc=1025,$i=1026,is=1027,Do=1028,Uo=1029,Yc=1030,No=1031,Oo=1033,Er=33776,wr=33777,br=33778,Ar=33779,qa=35840,Ya=35841,Ka=35842,Za=35843,$a=36196,Ja=37492,Qa=37496,ja=37808,to=37809,eo=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,Cr=36492,po=36494,mo=36495,Kc=36283,go=36284,vo=36285,xo=36286,lu=3200,cu=3201,Zc=0,hu=1,jn="",Ve="srgb",as="srgb-linear",zr="linear",ue="srgb",wi=7680,ll=519,uu=512,du=513,fu=514,$c=515,pu=516,mu=517,gu=518,vu=519,_o=35044,Gn=35048,cl="300 es",Un=2e3,Pr=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=Math.PI/180,Lr=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Be(s,t,e){return Math.max(t,Math.min(e,s))}function xu(s,t){return(s%t+t)%t}function Xr(s,t,e){return(1-e)*s+e*t}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,i,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],M=i[1],_=i[4],v=i[7],C=i[2],A=i[5],b=i[8];return r[0]=a*x+o*M+l*C,r[3]=a*g+o*_+l*A,r[6]=a*m+o*v+l*b,r[1]=c*x+h*M+u*C,r[4]=c*g+h*_+u*A,r[7]=c*m+h*v+u*b,r[2]=d*x+f*M+p*C,r[5]=d*g+f*_+p*A,r[8]=d*m+f*v+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qr.makeScale(t,e)),this}rotate(t){return this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qr=new Yt;function Jc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){const s=Ir("canvas");return s.style.display="block",s}const hl={};function Es(s){s in hl||(hl[s]=!0,console.warn(s))}function Mu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Su(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?zr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ul=[.64,.33,.3,.6,.15,.06],dl=[.2126,.7152,.0722],fl=[.3127,.329],pl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[as]:{primaries:ul,whitePoint:fl,transfer:zr,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:dl,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:ul,whitePoint:fl,transfer:ue,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:dl,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let bi;class Tu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Ir("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eu=0;class Qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yr(i[a].image)):r.push(Yr(i[a]))}else r=Yr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wu=0;class ke extends os{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=xi,i=xi,r=Mn,a=_i,o=un,l=Bn,c=ke.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Fn(),this.name="",this.source=new Qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Bc;ke.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,v=(f+1)/2,C=(m+1)/2,A=(h+d)/4,b=(u+x)/4,R=(p+g)/4;return _>v&&_>C?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=b/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=R/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=b/r,i=R/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bu extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends bu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jc extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Au extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ie{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-o;const m=l*d+c*f+h*p+u*x,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const C=Math.sqrt(_),A=Math.atan2(C,m*M);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C}const v=o*M;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new I,gl=new Ie;class yi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),qs.subVectors(this.max,ds),Ai.subVectors(t.a,ds),Ci.subVectors(t.b,ds),Ri.subVectors(t.c,ds),Vn.subVectors(Ci,Ai),Wn.subVectors(Ri,Ci),ai.subVectors(Ai,Ri);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ai.z,ai.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ai.z,0,-ai.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ai.y,ai.x,0];return!Zr(e,Ai,Ci,Ri,qs)||(e=[1,0,0,0,1,0,0,0,1],!Zr(e,Ai,Ci,Ri,qs))?!1:(Ys.crossVectors(Vn,Wn),e=[Ys.x,Ys.y,Ys.z],Zr(e,Ai,Ci,Ri,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new I,new I,new I,new I,new I,new I,new I,new I],ln=new I,Xs=new yi,Ai=new I,Ci=new I,Ri=new I,Vn=new I,Wn=new I,ai=new I,ds=new I,qs=new I,Ys=new I,oi=new I;function Zr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){oi.fromArray(s,r);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Cu=new yi,fs=new I,$r=new I;class Ti{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add($r)),this.expandByPoint(fs.copy(t.center).sub($r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new I,Jr=new I,Ks=new I,Xn=new I,Qr=new I,Zs=new I,jr=new I;class Fo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jr.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Jr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ks),o=Xn.dot(this.direction),l=-Xn.dot(Ks),c=Xn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jr).addScaledVector(Ks,d),f}intersectSphere(t,e){An.subVectors(t.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,i,r){Qr.subVectors(e,t),Zs.subVectors(n,t),jr.crossVectors(Qr,Zs);let a=this.direction.dot(jr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);const l=o*this.direction.dot(Zs.crossVectors(Xn,Zs));if(l<0)return null;const c=o*this.direction.dot(Qr.cross(Xn));if(c<0||l+c>a)return null;const h=-o*Xn.dot(jr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,g){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,g)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Pu)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),qn.crossVectors(n,Ze),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),qn.crossVectors(n,Ze)),qn.normalize(),$s.crossVectors(Ze,qn),i[0]=qn.x,i[4]=$s.x,i[8]=Ze.x,i[1]=qn.y,i[5]=$s.y,i[9]=Ze.y,i[2]=qn.z,i[6]=$s.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],_=n[7],v=n[11],C=n[15],A=i[0],b=i[4],R=i[8],y=i[12],S=i[1],L=i[5],U=i[9],N=i[13],G=i[2],q=i[6],B=i[10],K=i[14],H=i[3],it=i[7],ut=i[11],_t=i[15];return r[0]=a*A+o*S+l*G+c*H,r[4]=a*b+o*L+l*q+c*it,r[8]=a*R+o*U+l*B+c*ut,r[12]=a*y+o*N+l*K+c*_t,r[1]=h*A+u*S+d*G+f*H,r[5]=h*b+u*L+d*q+f*it,r[9]=h*R+u*U+d*B+f*ut,r[13]=h*y+u*N+d*K+f*_t,r[2]=p*A+x*S+g*G+m*H,r[6]=p*b+x*L+g*q+m*it,r[10]=p*R+x*U+g*B+m*ut,r[14]=p*y+x*N+g*K+m*_t,r[3]=M*A+_*S+v*G+C*H,r[7]=M*b+_*L+v*q+C*it,r[11]=M*R+_*U+v*B+C*ut,r[15]=M*y+_*N+v*K+C*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*c-x*d*c+x*l*f-o*g*f-u*l*m+o*d*m,_=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,v=h*x*c-p*u*c+p*o*f-a*x*f-h*o*m+a*u*m,C=p*u*l-h*x*l-p*o*d+a*x*d+h*o*g-a*u*g,A=e*M+n*_+i*v+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=M*b,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*m-n*d*m)*b,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*m+n*l*m)*b,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*b,t[4]=_*b,t[5]=(h*g*r-p*d*r+p*i*f-e*g*f-h*i*m+e*d*m)*b,t[6]=(p*l*r-a*g*r-p*i*c+e*g*c+a*i*m-e*l*m)*b,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*b,t[8]=v*b,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*m-e*u*m)*b,t[10]=(a*x*r-p*o*r+p*n*c-e*x*c-a*n*m+e*o*m)*b,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*b,t[12]=C*b,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*b,t[14]=(p*o*i-a*x*i-p*n*l+e*x*l+a*n*g-e*o*g)*b,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,M=l*c,_=l*h,v=l*u,C=n.x,A=n.y,b=n.z;return i[0]=(1-(x+m))*C,i[1]=(f+v)*C,i[2]=(p-_)*C,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(d+m))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(p+_)*b,i[9]=(g-M)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Pi.set(i[0],i[1],i[2]).length();const a=Pi.set(i[4],i[5],i[6]).length(),o=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const c=1/r,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Un){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,p;if(o===Un)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Pr)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Un){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h;let p,x;if(o===Un)p=(a+r)*u,x=-2*u;else if(o===Pr)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new I,cn=new Wt,Ru=new I(0,0,0),Pu=new I(1,1,1),qn=new I,$s=new I,Ze=new I,vl=new Wt,xl=new Ie;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lu=0;const _l=new I,Li=new Ie,Cn=new Wt,Js=new I,ps=new I,Iu=new I,Du=new Ie,Ml=new I(1,0,0),Sl=new I(0,1,0),yl=new I(0,0,1),Tl={type:"added"},Uu={type:"removed"},Ii={type:"childadded",child:null},ta={type:"childremoved",child:null};class Se extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new I,e=new rn,n=new Ie,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Yt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ps,Js,this.up):Cn.lookAt(Js,ps,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(Cn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uu),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new I(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new I,Rn=new I,ea=new I,Pn=new I,Di=new I,Ui=new I,El=new I,na=new I,ia=new I,sa=new I,ra=new pe,aa=new pe,oa=new pe;class sn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hn.subVectors(i,e),Rn.subVectors(n,e),ea.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(Rn),l=hn.dot(ea),c=Rn.dot(Rn),h=Rn.dot(ea),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ra.setScalar(0),aa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ra,r.x),a.addScaledVector(aa,r.y),a.addScaledVector(oa,r.z),a}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),Rn.subVectors(t,e),hn.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),hn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Di.subVectors(i,n),Ui.subVectors(r,n),na.subVectors(t,n);const l=Di.dot(na),c=Ui.dot(na);if(l<=0&&c<=0)return e.copy(n);ia.subVectors(t,i);const h=Di.dot(ia),u=Ui.dot(ia);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Di,a);sa.subVectors(t,r);const f=Di.dot(sa),p=Ui.dot(sa);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ui,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return El.subVectors(r,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(El,o);const m=1/(g+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(Di,a).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function la(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=xu(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=la(a,r,t+1/3),this.g=la(a,r,t),this.b=la(a,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ee.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Be(Ne.r*255,0,255))*65536+Math.round(Be(Ne.g*255,0,255))*256+Math.round(Be(Ne.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,r=Ne.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ve){ee.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Qs);const n=Xr(Yn.h,Qs.h,e),i=Xr(Yn.s,Qs.s,e),r=Xr(Yn.l,Qs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Mt;Mt.NAMES=eh;let Nu=0;class si extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Fn(),this.name="",this.blending=Zi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $t extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new I,js=new et;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_o,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_o&&(t.usage=this.usage),t}}class nh extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ih extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ou=0;const tn=new Wt,ca=new Se,Ni=new I,$e=new yi,ms=new yi,Le=new I;class me extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jc(t)?ih:nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors($e.min,ms.min),$e.expandByPoint(Le),Le.addVectors($e.max,ms.max),$e.expandByPoint(Le)):($e.expandByPoint(ms.min),$e.expandByPoint(ms.max))}$e.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(t,c),Le.add(Ni)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;const c=new I,h=new I,u=new I,d=new et,f=new et,p=new et,x=new I,g=new I;function m(R,y,S){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(L),o[R].add(x),o[y].add(x),o[S].add(x),l[R].add(g),l[y].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const S=M[R],L=S.start,U=S.count;for(let N=L,G=L+U;N<G;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const _=new I,v=new I,C=new I,A=new I;function b(R){C.fromBufferAttribute(i,R),A.copy(C);const y=o[R];_.copy(y),_.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(A,y);const L=v.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,y=M.length;R<y;++R){const S=M[R],L=S.start,U=S.count;for(let N=L,G=L+U;N<G;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new Wt,li=new Fo,tr=new Ti,bl=new I,er=new I,nr=new I,ir=new I,ha=new I,sr=new I,Al=new I,rr=new I;class mt extends Se{constructor(t=new me,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ha.fromBufferAttribute(u,t),a?sr.addScaledVector(ha,h):sr.addScaledVector(ha.sub(e),h))}e.add(sr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(tr.containsPoint(li.origin)===!1&&(li.intersectSphere(tr,bl)===null||li.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(wl.copy(r).invert(),li.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,C=_;v<C;v+=3){const A=o.getX(v),b=o.getX(v+1),R=o.getX(v+2);i=ar(this,m,t,n,c,h,u,A,b,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const M=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);i=ar(this,a,t,n,c,h,u,M,_,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,C=_;v<C;v+=3){const A=v,b=v+1,R=v+2;i=ar(this,m,t,n,c,h,u,A,b,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const M=g,_=g+1,v=g+2;i=ar(this,a,t,n,c,h,u,M,_,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Fu(s,t,e,n,i,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ii,o),l===null)return null;rr.copy(o),rr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:s}}function ar(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,er),s.getVertexPosition(l,nr),s.getVertexPosition(c,ir);const h=Fu(s,t,e,n,er,nr,ir,Al);if(h){const u=new I;sn.getBarycoord(Al,er,nr,ir,u),i&&(h.uv=sn.getInterpolatedAttribute(i,o,l,c,u,new et)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,u,new et)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};sn.getNormal(er,nr,ir,d.normal),h.face=d,h.barycoord=u}return h}class bt extends me{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function p(x,g,m,M,_,v,C,A,b,R,y){const S=v/b,L=C/R,U=v/2,N=C/2,G=A/2,q=b+1,B=R+1;let K=0,H=0;const it=new I;for(let ut=0;ut<B;ut++){const _t=ut*L-N;for(let Dt=0;Dt<q;Dt++){const Jt=Dt*S-U;it[x]=Jt*M,it[g]=_t*_,it[m]=G,c.push(it.x,it.y,it.z),it[x]=0,it[g]=0,it[m]=A>0?1:-1,h.push(it.x,it.y,it.z),u.push(Dt/b),u.push(1-ut/R),K+=1}}for(let ut=0;ut<R;ut++)for(let _t=0;_t<b;_t++){const Dt=d+_t+q*ut,Jt=d+_t+q*(ut+1),X=d+(_t+1)+q*(ut+1),st=d+(_t+1)+q*ut;l.push(Dt,Jt,st),l.push(Jt,X,st),H+=6}o.addGroup(f,H,y),f+=H,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){const t={};for(let e=0;e<s.length;e++){const n=ss(s[e]);for(const i in n)t[i]=n[i]}return t}function zu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Us={clone:ss,merge:Ge};var Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new I,Cl=new et,Rl=new et;class qe extends rh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Cl,Rl),e.subVectors(Rl,Cl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,Fi=1;class Hu extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qe(Oi,Fi,t,e);i.layers=this.layers,this.add(i);const r=new qe(Oi,Fi,t,e);r.layers=this.layers,this.add(r);const a=new qe(Oi,Fi,t,e);a.layers=this.layers,this.add(a);const o=new qe(Oi,Fi,t,e);o.layers=this.layers,this.add(o);const l=new qe(Oi,Fi,t,e);l.layers=this.layers,this.add(l);const c=new qe(Oi,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ah extends ke{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ts,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gu extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ah(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bt(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Nn});r.uniforms.tEquirect.value=e;const a=new mt(i,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Mn),new Hu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const ua=new I,Vu=new I,Wu=new Yt;class pi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ua.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wu.getNormalMatrix(t),i=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Ti,or=new I;class zo{constructor(t=new pi,e=new pi,n=new pi,i=new pi,r=new pi,a=new pi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],M=i[13],_=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,g-f,v-m).normalize(),n[1].setComponents(l+r,d+c,g+f,v+m).normalize(),n[2].setComponents(l+a,d+h,g+p,v+M).normalize(),n[3].setComponents(l-a,d-h,g-p,v-M).normalize(),n[4].setComponents(l-o,d-u,g-x,v-_).normalize(),e===Un)n[5].setComponents(l+o,d+u,g+x,v+_).normalize();else if(e===Pr)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(or.x=i.normal.x>0?t.max.x:t.min.x,or.y=i.normal.y>0?t.max.y:t.min.y,or.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function oh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Xu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class nn extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const M=m*d-a;for(let _=0;_<c;_++){const v=_*u-r;p.push(v,-M,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const _=M+c*m,v=M+c*(m+1),C=M+1+c*(m+1),A=M+1+c*m;f.push(_,v,A),f.push(v,C,A)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.widthSegments,t.heightSegments)}}var qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yu=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qu=`#ifdef USE_AOMAP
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
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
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
#endif`,ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,md=`#define PI 3.141592653589793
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
} // validated`,gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vd=`vec3 transformedNormal = objectNormal;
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
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Wd=`struct PhysicalMaterial {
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
}`,Xd=`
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ef=`#if defined( USE_POINTS_UV )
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
#endif`,nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`#ifdef USE_MORPHTARGETS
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
#endif`,cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mf=`#ifdef USE_NORMALMAP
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
#endif`,gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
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
#endif`,Mf=`#ifdef OPAQUE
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
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lf=`float getShadowMask() {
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
}`,If=`#ifdef USE_SKINNING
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
#endif`,Uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`#include <common>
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
}`,jf=`#if DEPTH_PACKING == 3200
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
}`,tp=`#define DISTANCE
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
}`,ep=`#define DISTANCE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,hp=`#define MATCAP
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
}`,up=`#define MATCAP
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
}`,dp=`#define NORMAL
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
}`,fp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,mp=`#define PHONG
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
}`,gp=`#define STANDARD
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
}`,vp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,Mp=`uniform float size;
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
}`,yp=`#include <common>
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
}`,Tp=`uniform vec3 color;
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
}`,Ep=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:qu,alphahash_pars_fragment:Yu,alphamap_fragment:Ku,alphamap_pars_fragment:Zu,alphatest_fragment:$u,alphatest_pars_fragment:Ju,aomap_fragment:Qu,aomap_pars_fragment:ju,batching_pars_vertex:td,batching_vertex:ed,begin_vertex:nd,beginnormal_vertex:id,bsdfs:sd,iridescence_fragment:rd,bumpmap_pars_fragment:ad,clipping_planes_fragment:od,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:cd,clipping_planes_vertex:hd,color_fragment:ud,color_pars_fragment:dd,color_pars_vertex:fd,color_vertex:pd,common:md,cube_uv_reflection_fragment:gd,defaultnormal_vertex:vd,displacementmap_pars_vertex:xd,displacementmap_vertex:_d,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:yd,colorspace_pars_fragment:Td,envmap_fragment:Ed,envmap_common_pars_fragment:wd,envmap_pars_fragment:bd,envmap_pars_vertex:Ad,envmap_physical_pars_fragment:zd,envmap_vertex:Cd,fog_vertex:Rd,fog_pars_vertex:Pd,fog_fragment:Ld,fog_pars_fragment:Id,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Od,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:kd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Gd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:qd,lights_fragment_end:Yd,logdepthbuf_fragment:Kd,logdepthbuf_pars_fragment:Zd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Jd,map_fragment:Qd,map_pars_fragment:jd,map_particle_fragment:tf,map_particle_pars_fragment:ef,metalnessmap_fragment:nf,metalnessmap_pars_fragment:sf,morphinstance_vertex:rf,morphcolor_vertex:af,morphnormal_vertex:of,morphtarget_pars_vertex:lf,morphtarget_vertex:cf,normal_fragment_begin:hf,normal_fragment_maps:uf,normal_pars_fragment:df,normal_pars_vertex:ff,normal_vertex:pf,normalmap_pars_fragment:mf,clearcoat_normal_fragment_begin:gf,clearcoat_normal_fragment_maps:vf,clearcoat_pars_fragment:xf,iridescence_pars_fragment:_f,opaque_fragment:Mf,packing:Sf,premultiplied_alpha_fragment:yf,project_vertex:Tf,dithering_fragment:Ef,dithering_pars_fragment:wf,roughnessmap_fragment:bf,roughnessmap_pars_fragment:Af,shadowmap_pars_fragment:Cf,shadowmap_pars_vertex:Rf,shadowmap_vertex:Pf,shadowmask_pars_fragment:Lf,skinbase_vertex:If,skinning_pars_vertex:Df,skinning_vertex:Uf,skinnormal_vertex:Nf,specularmap_fragment:Of,specularmap_pars_fragment:Ff,tonemapping_fragment:zf,tonemapping_pars_fragment:Bf,transmission_fragment:kf,transmission_pars_fragment:Hf,uv_pars_fragment:Gf,uv_pars_vertex:Vf,uv_vertex:Wf,worldpos_vertex:Xf,background_vert:qf,background_frag:Yf,backgroundCube_vert:Kf,backgroundCube_frag:Zf,cube_vert:$f,cube_frag:Jf,depth_vert:Qf,depth_frag:jf,distanceRGBA_vert:tp,distanceRGBA_frag:ep,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:ap,meshbasic_frag:op,meshlambert_vert:lp,meshlambert_frag:cp,meshmatcap_vert:hp,meshmatcap_frag:up,meshnormal_vert:dp,meshnormal_frag:fp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:vp,meshtoon_vert:xp,meshtoon_frag:_p,points_vert:Mp,points_frag:Sp,shadow_vert:yp,shadow_frag:Tp,sprite_vert:Ep,sprite_frag:wp},dt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},vn={basic:{uniforms:Ge([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ge([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ge([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ge([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ge([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ge([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ge([dt.points,dt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ge([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ge([dt.common,dt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ge([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ge([dt.sprite,dt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ge([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ge([dt.lights,dt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};vn.physical={uniforms:Ge([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const lr={r:0,b:0,g:0},hi=new rn,bp=new Wt;function Ap(s,t,e,n,i,r,a){const o=new Mt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const v=p(M);v===null?m(o,l):v&&v.isColor&&(m(v,1),_=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,_){const v=p(_);v&&(v.isCubeTexture||v.mapping===Fr)?(h===void 0&&(h=new mt(new bt(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:ss(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(_.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(hi)),h.material.toneMapped=ee.getTransfer(v.colorSpace)!==ue,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new mt(new nn(2,2),new Ae({name:"BackgroundMaterial",uniforms:ss(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(lr,sh(s)),n.buffers.color.setClear(lr.r,lr.g,lr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:x,addToRenderList:g}}function Cp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(S,L,U,N,G){let q=!1;const B=u(N,U,L);r!==B&&(r=B,c(r.object)),q=f(S,N,U,G),q&&p(S,N,U,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(S,L,U,N),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,L,U){const N=U.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let q=G[L.id];q===void 0&&(q={},G[L.id]=q);let B=q[N];return B===void 0&&(B=d(l()),q[N]=B),B}function d(S){const L=[],U=[],N=[];for(let G=0;G<e;G++)L[G]=0,U[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,L,U,N){const G=r.attributes,q=L.attributes;let B=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){const ut=G[H];let _t=q[H];if(_t===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),ut===void 0||ut.attribute!==_t||_t&&ut.data!==_t.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function p(S,L,U,N){const G={},q=L.attributes;let B=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){let ut=q[H];ut===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor));const _t={};_t.attribute=ut,ut&&ut.data&&(_t.data=ut.data),G[H]=_t,B++}r.attributes=G,r.attributesNum=B,r.index=N}function x(){const S=r.newAttributes;for(let L=0,U=S.length;L<U;L++)S[L]=0}function g(S){m(S,0)}function m(S,L){const U=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;U[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),G[S]!==L&&(s.vertexAttribDivisor(S,L),G[S]=L)}function M(){const S=r.newAttributes,L=r.enabledAttributes;for(let U=0,N=L.length;U<N;U++)L[U]!==S[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function _(S,L,U,N,G,q,B){B===!0?s.vertexAttribIPointer(S,L,U,G,q):s.vertexAttribPointer(S,L,U,N,G,q)}function v(S,L,U,N){x();const G=N.attributes,q=U.getAttributes(),B=L.defaultAttributeValues;for(const K in q){const H=q[K];if(H.location>=0){let it=G[K];if(it===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const ut=it.normalized,_t=it.itemSize,Dt=t.get(it);if(Dt===void 0)continue;const Jt=Dt.buffer,X=Dt.type,st=Dt.bytesPerElement,Et=X===s.INT||X===s.UNSIGNED_INT||it.gpuType===Po;if(it.isInterleavedBufferAttribute){const ct=it.data,Ot=ct.stride,Gt=it.offset;if(ct.isInstancedInterleavedBuffer){for(let kt=0;kt<H.locationSize;kt++)m(H.location+kt,ct.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let kt=0;kt<H.locationSize;kt++)g(H.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let kt=0;kt<H.locationSize;kt++)_(H.location+kt,_t/H.locationSize,X,ut,Ot*st,(Gt+_t/H.locationSize*kt)*st,Et)}else{if(it.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct,it.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ct=0;ct<H.locationSize;ct++)g(H.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let ct=0;ct<H.locationSize;ct++)_(H.location+ct,_t/H.locationSize,X,ut,_t*st,_t/H.locationSize*ct*st,Et)}}else if(B!==void 0){const ut=B[K];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(H.location,ut);break;case 3:s.vertexAttrib3fv(H.location,ut);break;case 4:s.vertexAttrib4fv(H.location,ut);break;default:s.vertexAttrib1fv(H.location,ut)}}}}M()}function C(){R();for(const S in n){const L=n[S];for(const U in L){const N=L[U];for(const G in N)h(N[G].object),delete N[G];delete L[U]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const U in L){const N=L[U];for(const G in N)h(N[G].object),delete N[G];delete L[U]}delete n[S.id]}function b(S){for(const L in n){const U=n[L];if(U[S.id]===void 0)continue;const N=U[S.id];for(const G in N)h(N[G].object),delete N[G];delete U[S.id]}}function R(){y(),a=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Rp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Pp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==un&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const R=b===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Bn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Sn&&!R)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:A}}function Lp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new pi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,_=M*4;let v=m.clippingState||null;l.value=v,v=h(p,d,_,f);for(let C=0;C!==_;++C)v[C]=e[C];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ip(s){let t=new WeakMap;function e(a,o){return o===Ga?a.mapping=ts:o===Va&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ga||o===Va)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Gu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Bo extends rh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qi=4,Pl=[.125,.215,.35,.446,.526,.582],vi=20,da=new Bo,Ll=new Mt;let fa=null,pa=0,ma=0,ga=!1;const mi=(1+Math.sqrt(5))/2,zi=1/mi,Il=[new I(-mi,zi,0),new I(mi,zi,0),new I(-zi,0,mi),new I(zi,0,mi),new I(0,mi,-zi),new I(0,mi,zi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Mo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:On,format:un,colorSpace:as,depthBuffer:!1},i=Dl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dp(r)),this._blurMaterial=Up(r,t,e)}return i}_compileMaterial(t){const e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,i){const o=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ll),h.toneMapping=ni,h.autoClear=!1;const f=new $t({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),p=new mt(new bt,f);let x=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Ll),x=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const _=this._cubeSize;cr(i,M*_,m>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ts||t.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ul());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Il[(i-r-1)%Il.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new mt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):vi;g>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vi}`);const m=[];let M=0;for(let b=0;b<vi;++b){const R=b/x,y=Math.exp(-R*R/2);m.push(y),b===0?M+=y:b<g&&(M+=2*y)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;const v=this._sizeLods[i],C=3*v*(i>_-qi?i-_+qi:0),A=4*(this._cubeSize-v);cr(e,C,A,3*v,2*v),l.setRenderTarget(e),l.render(u,da)}}function Dp(s){const t=[],e=[],n=[];let i=s;const r=s-qi+1+Pl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-qi?l=Pl[a-s+qi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let A=0;A<f;A++){const b=A%3*2/3-1,R=A>2?0:-1,y=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];M.set(y,x*p*A),_.set(d,g*p*A);const S=[A,A,A,A,A,A];v.set(S,m*p*A)}const C=new me;C.setAttribute("position",new xe(M,x)),C.setAttribute("uv",new xe(_,g)),C.setAttribute("faceIndex",new xe(v,m)),t.push(C),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dl(s,t,e){const n=new dn(s,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Up(s,t,e){const n=new Float32Array(vi),i=new I(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ul(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Nl(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ko(){return`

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
	`}function Np(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ga||l===Va,h=l===ts||l===es;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Mo(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Mo(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Op(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fp(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);for(const p in d.morphAttributes){const x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let _=0,v=M.length;_<v;_+=3){const C=M[_+0],A=M[_+1],b=M[_+2];d.push(C,A,A,b,b,C)}}else if(p!==void 0){const M=p.array;x=p.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const C=_+0,A=_+1,b=_+2;d.push(C,A,A,b,b,C)}}else return;const g=new(Jc(d)?ih:nh)(d,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function zp(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*a,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kp(s,t,e){const n=new WeakMap,i=new pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let C=o.attributes.position.count*v,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const b=new Float32Array(C*A*4*u),R=new jc(b,C,A,u);R.type=Sn,R.needsUpdate=!0;const y=v*4;for(let L=0;L<u;L++){const U=m[L],N=M[L],G=_[L],q=C*A*4*L;for(let B=0;B<U.count;B++){const K=B*y;p===!0&&(i.fromBufferAttribute(U,B),b[q+K+0]=i.x,b[q+K+1]=i.y,b[q+K+2]=i.z,b[q+K+3]=0),x===!0&&(i.fromBufferAttribute(N,B),b[q+K+4]=i.x,b[q+K+5]=i.y,b[q+K+6]=i.z,b[q+K+7]=0),g===!0&&(i.fromBufferAttribute(G,B),b[q+K+8]=i.x,b[q+K+9]=i.y,b[q+K+10]=i.z,b[q+K+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new et(C,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Hp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class lh extends ke{constructor(t,e,n,i,r,a,o,l,c,h=$i){if(h!==$i&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=Mi),n===void 0&&h===is&&(n=ns),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ch=new ke,Ol=new lh(1,1),hh=new jc,uh=new Au,dh=new ah,Fl=[],zl=[],Bl=new Float32Array(16),kl=new Float32Array(9),Hl=new Float32Array(4);function ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Fl[i];if(r===void 0&&(r=new Float32Array(i),Fl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Br(s,t){let e=zl[t];e===void 0&&(e=new Int32Array(t),zl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function qp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;Hl.set(n),s.uniformMatrix2fv(this.addr,!1,Hl),Pe(e,n)}}function Yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;kl.set(n),s.uniformMatrix3fv(this.addr,!1,kl),Pe(e,n)}}function Kp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;Bl.set(n),s.uniformMatrix4fv(this.addr,!1,Bl),Pe(e,n)}}function Zp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function jp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ol.compareFunction=$c,r=Ol):r=ch,e.setTexture2D(t||r,i)}function sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uh,i)}function rm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||dh,i)}function am(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hh,i)}function om(s){switch(s){case 5126:return Gp;case 35664:return Vp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Kp;case 5124:case 35670:return Zp;case 35667:case 35671:return $p;case 35668:case 35672:return Jp;case 35669:case 35673:return Qp;case 5125:return jp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(s,t){s.uniform1fv(this.addr,t)}function cm(s,t){const e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function hm(s,t){const e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function um(s,t){const e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function dm(s,t){const e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fm(s,t){const e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pm(s,t){const e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mm(s,t){s.uniform1iv(this.addr,t)}function gm(s,t){s.uniform2iv(this.addr,t)}function vm(s,t){s.uniform3iv(this.addr,t)}function xm(s,t){s.uniform4iv(this.addr,t)}function _m(s,t){s.uniform1uiv(this.addr,t)}function Mm(s,t){s.uniform2uiv(this.addr,t)}function Sm(s,t){s.uniform3uiv(this.addr,t)}function ym(s,t){s.uniform4uiv(this.addr,t)}function Tm(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ch,r[a])}function Em(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||uh,r[a])}function wm(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||dh,r[a])}function bm(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||hh,r[a])}function Am(s){switch(s){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return _m;case 36294:return Mm;case 36295:return Sm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return bm}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=om(e.type)}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}}class Pm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Gl(s,t){s.seq.push(t),s.map[t.id]=t}function Lm(s,t,e){const n=s.name,i=n.length;for(va.lastIndex=0;;){const r=va.exec(n),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gl(e,c===void 0?new Cm(o,s,t):new Rm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Pm(o),Gl(e,u)),e=u}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Lm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Vl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Im=37297;let Dm=0;function Um(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Wl=new Yt;function Nm(s){ee._getMatrix(Wl,ee.workingColorSpace,s);const t=`mat3( ${Wl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case zr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Um(s.getShaderSource(t),a)}else return i}function Om(s,t){const e=Nm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(s,t){let e;switch(t){case Uc:e="Linear";break;case Nc:e="Reinhard";break;case Oc:e="Cineon";break;case Ro:e="ACESFilmic";break;case Fc:e="AgX";break;case zc:e="Neutral";break;case au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hr=new I;function zm(){ee.getLuminanceCoefficients(hr);const s=hr.x.toFixed(4),t=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function km(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ws(s){return s!==""}function ql(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(s){return s.replace(Gm,Wm)}const Vm=new Map;function Wm(s,t){let e=Zt[t];if(e===void 0){const n=Vm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return So(e)}const Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(s){return s.replace(Xm,qm)}function qm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Ym(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function $m(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dc:t="ENVMAP_BLENDING_MULTIPLY";break;case su:t="ENVMAP_BLENDING_MIX";break;case ru:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Qm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ym(e),c=Km(e),h=Zm(e),u=$m(e),d=Jm(e),f=Bm(e),p=km(r),x=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ws).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ws).join(`
`),m.length>0&&(m+=`
`)):(g=[Zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),m=[Zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ni?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Om("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=So(a),a=ql(a,e),a=Yl(a,e),o=So(o),o=ql(o,e),o=Yl(o,e),a=Kl(a),o=Kl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=M+g+a,v=M+m+o,C=Vl(i,i.VERTEX_SHADER,_),A=Vl(i,i.FRAGMENT_SHADER,v);i.attachShader(x,C),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(L){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(C).trim(),G=i.getShaderInfoLog(A).trim();let q=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,A);else{const K=Xl(i,C,"vertex"),H=Xl(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+K+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||G==="")&&(B=!1);B&&(L.diagnostics={runnable:q,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:m}})}i.deleteShader(C),i.deleteShader(A),R=new Rr(i,x),y=Hm(i,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Im)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}let jm=0;class t0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e0(t),e.set(t,n)),n}}class e0{constructor(t){this.id=jm++,this.code=t,this.usedTimes=0}}function n0(s,t,e,n,i,r,a){const o=new th,l=new t0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,L,U,N){const G=U.fog,q=N.geometry,B=y.isMeshStandardMaterial?U.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),H=K&&K.mapping===Fr?K.image.height:null,it=p[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=ut!==void 0?ut.length:0;let Dt=0;q.morphAttributes.position!==void 0&&(Dt=1),q.morphAttributes.normal!==void 0&&(Dt=2),q.morphAttributes.color!==void 0&&(Dt=3);let Jt,X,st,Et;if(it){const ce=vn[it];Jt=ce.vertexShader,X=ce.fragmentShader}else Jt=y.vertexShader,X=y.fragmentShader,l.update(y),st=l.getVertexShaderID(y),Et=l.getFragmentShaderID(y);const ct=s.getRenderTarget(),Ot=s.state.buffers.depth.getReversed(),Gt=N.isInstancedMesh===!0,kt=N.isBatchedMesh===!0,ie=!!y.map,j=!!y.matcap,ot=!!K,D=!!y.aoMap,Ut=!!y.lightMap,nt=!!y.bumpMap,wt=!!y.normalMap,ht=!!y.displacementMap,zt=!!y.emissiveMap,St=!!y.metalnessMap,P=!!y.roughnessMap,T=y.anisotropy>0,k=y.clearcoat>0,Z=y.dispersion>0,tt=y.iridescence>0,$=y.sheen>0,Rt=y.transmission>0,ft=T&&!!y.anisotropyMap,yt=k&&!!y.clearcoatMap,jt=k&&!!y.clearcoatNormalMap,at=k&&!!y.clearcoatRoughnessMap,At=tt&&!!y.iridescenceMap,Bt=tt&&!!y.iridescenceThicknessMap,Ht=$&&!!y.sheenColorMap,Ct=$&&!!y.sheenRoughnessMap,te=!!y.specularMap,Kt=!!y.specularColorMap,ge=!!y.specularIntensityMap,O=Rt&&!!y.transmissionMap,pt=Rt&&!!y.thicknessMap,Y=!!y.gradientMap,Q=!!y.alphaMap,xt=y.alphaTest>0,gt=!!y.alphaHash,Xt=!!y.extensions;let Ee=ni;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ee=s.toneMapping);const De={shaderID:it,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:X,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:kt,batchingColor:kt&&N._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&N.instanceColor!==null,instancingMorph:Gt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:as,alphaToCoverage:!!y.alphaToCoverage,map:ie,matcap:j,envMap:ot,envMapMode:ot&&K.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Ut,bumpMap:nt,normalMap:wt,displacementMap:d&&ht,emissiveMap:zt,normalMapObjectSpace:wt&&y.normalMapType===hu,normalMapTangentSpace:wt&&y.normalMapType===Zc,metalnessMap:St,roughnessMap:P,anisotropy:T,anisotropyMap:ft,clearcoat:k,clearcoatMap:yt,clearcoatNormalMap:jt,clearcoatRoughnessMap:at,dispersion:Z,iridescence:tt,iridescenceMap:At,iridescenceThicknessMap:Bt,sheen:$,sheenColorMap:Ht,sheenRoughnessMap:Ct,specularMap:te,specularColorMap:Kt,specularIntensityMap:ge,transmission:Rt,transmissionMap:O,thicknessMap:pt,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Zi&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:xt,alphaHash:gt,combine:y.combine,mapUv:ie&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:Ut&&x(y.lightMap.channel),bumpMapUv:nt&&x(y.bumpMap.channel),normalMapUv:wt&&x(y.normalMap.channel),displacementMapUv:ht&&x(y.displacementMap.channel),emissiveMapUv:zt&&x(y.emissiveMap.channel),metalnessMapUv:St&&x(y.metalnessMap.channel),roughnessMapUv:P&&x(y.roughnessMap.channel),anisotropyMapUv:ft&&x(y.anisotropyMap.channel),clearcoatMapUv:yt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(y.sheenRoughnessMap.channel),specularMapUv:te&&x(y.specularMap.channel),specularColorMapUv:Kt&&x(y.specularColorMap.channel),specularIntensityMapUv:ge&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:pt&&x(y.thicknessMap.channel),alphaMapUv:Q&&x(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(wt||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(ie||Q),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ie&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===We,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(M(S,y),_(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const S=p[y.type];let L;if(S){const U=vn[S];L=Us.clone(U.uniforms)}else L=y.uniforms;return L}function C(y,S){let L;for(let U=0,N=h.length;U<N;U++){const G=h[U];if(G.cacheKey===S){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Qm(s,S,y,r),h.push(L)),L}function A(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function b(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:R}}function i0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function s0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function $l(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,d,f,p,x,g){const m=a(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,p,x,g){const m=a(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||s0),n.length>1&&n.sort(d||$l),i.length>1&&i.sort(d||$l)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function r0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Jl,s.set(n,[a])):i>=r.length?(a=new Jl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function a0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Mt};break;case"SpotLight":e={position:new I,direction:new I,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function o0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let l0=0;function c0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function h0(s){const t=new a0,e=o0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,_=0,v=0,C=0,A=0,b=0;c.sort(c0);for(let y=0,S=c.length;y<S;y++){const L=c[y],U=L.color,N=L.intensity,G=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],N);b++}else if(L.isDirectionalLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,H=e.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=B,f++}else if(L.isSpotLight){const B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(U).multiplyScalar(N),B.distance=G,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[x]=B;const K=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,K.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=K.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=q,v++}x++}else if(L.isRectAreaLight){const B=t.get(L);B.color.copy(U).multiplyScalar(N),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=B,g++}else if(L.isPointLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const K=L.shadow,H=e.get(L);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=B,p++}else if(L.isHemisphereLight){const B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(N),B.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[m]=B,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=b,n.version=l0++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const _=c[m];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(_.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Ql(s){const t=new h0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function u0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Ql(s),t.set(i,[o])):r>=a.length?(o=new Ql(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class d0 extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class f0 extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`;function g0(s,t,e){let n=new zo;const i=new et,r=new et,a=new pe,o=new d0({depthPacking:cu}),l=new f0,c={},h=e.maxTextureSize,u={[ii]:We,[We]:ii,[Ye]:Ye},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new me;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new mt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let m=this.type;this.render=function(A,b,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Nn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=m!==Ln&&this.type===Ln,G=m===Ln&&this.type!==Ln;for(let q=0,B=A.length;q<B;q++){const K=A[q],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const it=H.getFrameExtents();if(i.multiply(it),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/it.x),i.x=r.x*it.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/it.y),i.y=r.y*it.y,H.mapSize.y=r.y)),H.map===null||N===!0||G===!0){const _t=this.type!==Ln?{minFilter:Qe,magFilter:Qe}:{};H.map!==null&&H.map.dispose(),H.map=new dn(i.x,i.y,_t),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ut=H.getViewportCount();for(let _t=0;_t<ut;_t++){const Dt=H.getViewport(_t);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),U.viewport(a),H.updateMatrices(K,_t),n=H.getFrustum(),v(b,R,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Ln&&M(H,R),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(y,S,L)};function M(A,b){const R=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new dn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(b,null,R,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(b,null,R,f,x,null)}function _(A,b,R,y){let S=null;const L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=R.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=S.uuid,N=b.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let q=G[N];q===void 0&&(q=S.clone(),G[N]=q,b.addEventListener("dispose",C)),S=q}if(S.visible=b.visible,S.wireframe=b.wireframe,y===Ln?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:u[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=s.properties.get(S);U.light=R}return S}function v(A,b,R,y,S){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ln)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const N=t.update(A),G=A.material;if(Array.isArray(G)){const q=N.groups;for(let B=0,K=q.length;B<K;B++){const H=q[B],it=G[H.materialIndex];if(it&&it.visible){const ut=_(A,it,y,S);A.onBeforeShadow(s,A,b,R,N,ut,H),s.renderBufferDirect(R,null,N,ut,A,H),A.onAfterShadow(s,A,b,R,N,ut,H)}}}else if(G.visible){const q=_(A,G,y,S);A.onBeforeShadow(s,A,b,R,N,q,null),s.renderBufferDirect(R,null,N,q,A,null),A.onAfterShadow(s,A,b,R,N,q,null)}}const U=A.children;for(let N=0,G=U.length;N<G;N++)v(U[N],b,R,y,S)}function C(A){A.target.removeEventListener("dispose",C);for(const R in c){const y=c[R],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const v0={[Na]:Oa,[Fa]:ka,[za]:Ha,[ji]:Ba,[Oa]:Na,[ka]:Fa,[Ha]:za,[Ba]:ji};function x0(s,t){function e(){let O=!1;const pt=new pe;let Y=null;const Q=new pe(0,0,0,0);return{setMask:function(xt){Y!==xt&&!O&&(s.colorMask(xt,xt,xt,xt),Y=xt)},setLocked:function(xt){O=xt},setClear:function(xt,gt,Xt,Ee,De){De===!0&&(xt*=Ee,gt*=Ee,Xt*=Ee),pt.set(xt,gt,Xt,Ee),Q.equals(pt)===!1&&(s.clearColor(xt,gt,Xt,Ee),Q.copy(pt))},reset:function(){O=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,Y=null,Q=null,xt=null;return{setReversed:function(gt){if(pt!==gt){const Xt=t.get("EXT_clip_control");pt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=xt;xt=null,this.setClear(Ee)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?ct(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!O&&(s.depthMask(gt),Y=gt)},setFunc:function(gt){if(pt&&(gt=v0[gt]),Q!==gt){switch(gt){case Na:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case ji:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case Ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=gt}},setLocked:function(gt){O=gt},setClear:function(gt){xt!==gt&&(pt&&(gt=1-gt),s.clearDepth(gt),xt=gt)},reset:function(){O=!1,Y=null,Q=null,xt=null,pt=!1}}}function i(){let O=!1,pt=null,Y=null,Q=null,xt=null,gt=null,Xt=null,Ee=null,De=null;return{setTest:function(ce){O||(ce?ct(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(ce){pt!==ce&&!O&&(s.stencilMask(ce),pt=ce)},setFunc:function(ce,an,En){(Y!==ce||Q!==an||xt!==En)&&(s.stencilFunc(ce,an,En),Y=ce,Q=an,xt=En)},setOp:function(ce,an,En){(gt!==ce||Xt!==an||Ee!==En)&&(s.stencilOp(ce,an,En),gt=ce,Xt=an,Ee=En)},setLocked:function(ce){O=ce},setClear:function(ce){De!==ce&&(s.clearStencil(ce),De=ce)},reset:function(){O=!1,pt=null,Y=null,Q=null,xt=null,gt=null,Xt=null,Ee=null,De=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,_=null,v=null,C=null,A=null,b=new Mt(0,0,0),R=0,y=!1,S=null,L=null,U=null,N=null,G=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=K>=2);let it=null,ut={};const _t=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Jt=new pe().fromArray(_t),X=new pe().fromArray(Dt);function st(O,pt,Y,Q){const xt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(O,gt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<Y;Xt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(pt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return gt}const Et={};Et[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(ji),nt(!1),wt(rl),ct(s.CULL_FACE),D(Nn);function ct(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ot(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Gt(O,pt){return u[O]!==pt?(s.bindFramebuffer(O,pt),u[O]=pt,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function kt(O,pt){let Y=f,Q=!1;if(O){Y=d.get(pt),Y===void 0&&(Y=[],d.set(pt,Y));const xt=O.textures;if(Y.length!==xt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Xt=xt.length;gt<Xt;gt++)Y[gt]=s.COLOR_ATTACHMENT0+gt;Y.length=xt.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function ie(O){return p!==O?(s.useProgram(O),p=O,!0):!1}const j={[gi]:s.FUNC_ADD,[Hh]:s.FUNC_SUBTRACT,[Gh]:s.FUNC_REVERSE_SUBTRACT};j[Vh]=s.MIN,j[Wh]=s.MAX;const ot={[Xh]:s.ZERO,[qh]:s.ONE,[Yh]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Jh]:s.DST_COLOR,[Zh]:s.DST_ALPHA,[Kh]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[Qh]:s.ONE_MINUS_DST_COLOR,[$h]:s.ONE_MINUS_DST_ALPHA,[tu]:s.CONSTANT_COLOR,[eu]:s.ONE_MINUS_CONSTANT_COLOR,[nu]:s.CONSTANT_ALPHA,[iu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,pt,Y,Q,xt,gt,Xt,Ee,De,ce){if(O===Nn){x===!0&&(Ot(s.BLEND),x=!1);return}if(x===!1&&(ct(s.BLEND),x=!0),O!==kh){if(O!==g||ce!==y){if((m!==gi||v!==gi)&&(s.blendEquation(s.FUNC_ADD),m=gi,v=gi),ce)switch(O){case Zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Je:s.blendFunc(s.ONE,s.ONE);break;case al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Je:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ol:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,_=null,C=null,A=null,b.set(0,0,0),R=0,g=O,y=ce}return}xt=xt||pt,gt=gt||Y,Xt=Xt||Q,(pt!==m||xt!==v)&&(s.blendEquationSeparate(j[pt],j[xt]),m=pt,v=xt),(Y!==M||Q!==_||gt!==C||Xt!==A)&&(s.blendFuncSeparate(ot[Y],ot[Q],ot[gt],ot[Xt]),M=Y,_=Q,C=gt,A=Xt),(Ee.equals(b)===!1||De!==R)&&(s.blendColor(Ee.r,Ee.g,Ee.b,De),b.copy(Ee),R=De),g=O,y=!1}function Ut(O,pt){O.side===Ye?Ot(s.CULL_FACE):ct(s.CULL_FACE);let Y=O.side===We;pt&&(Y=!Y),nt(Y),O.blending===Zi&&O.transparent===!1?D(Nn):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Q=O.stencilWrite;o.setTest(Q),Q&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function wt(O){O!==Fh?(ct(s.CULL_FACE),O!==L&&(O===rl?s.cullFace(s.BACK):O===zh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),L=O}function ht(O){O!==U&&(B&&s.lineWidth(O),U=O)}function zt(O,pt,Y){O?(ct(s.POLYGON_OFFSET_FILL),(N!==pt||G!==Y)&&(s.polygonOffset(pt,Y),N=pt,G=Y)):Ot(s.POLYGON_OFFSET_FILL)}function St(O){O?ct(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function P(O){O===void 0&&(O=s.TEXTURE0+q-1),it!==O&&(s.activeTexture(O),it=O)}function T(O,pt,Y){Y===void 0&&(it===null?Y=s.TEXTURE0+q-1:Y=it);let Q=ut[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ut[Y]=Q),(Q.type!==O||Q.texture!==pt)&&(it!==Y&&(s.activeTexture(Y),it=Y),s.bindTexture(O,pt||Et[O]),Q.type=O,Q.texture=pt)}function k(){const O=ut[it];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){Jt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Jt.copy(O))}function Ct(O){X.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function te(O,pt){let Y=c.get(pt);Y===void 0&&(Y=new WeakMap,c.set(pt,Y));let Q=Y.get(O);Q===void 0&&(Q=s.getUniformBlockIndex(pt,O.name),Y.set(O,Q))}function Kt(O,pt){const Q=c.get(pt).get(O);l.get(pt)!==Q&&(s.uniformBlockBinding(pt,Q,O.__bindingPointIndex),l.set(pt,Q))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},it=null,ut={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,_=null,v=null,C=null,A=null,b=new Mt(0,0,0),R=0,y=!1,S=null,L=null,U=null,N=null,G=null,Jt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ot,bindFramebuffer:Gt,drawBuffers:kt,useProgram:ie,setBlending:D,setMaterial:Ut,setFlipSided:nt,setCullFace:wt,setLineWidth:ht,setPolygonOffset:zt,setScissorTest:St,activeTexture:P,bindTexture:T,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:tt,texImage2D:At,texImage3D:Bt,updateUBOMapping:te,uniformBlockBinding:Kt,texStorage2D:jt,texStorage3D:at,texSubImage2D:$,texSubImage3D:Rt,compressedTexSubImage2D:ft,compressedTexSubImage3D:yt,scissor:Ht,viewport:Ct,reset:ge}}function jl(s,t,e,n){const i=_0(n);switch(e){case Vc:return s*t;case Xc:return s*t;case qc:return s*t*2;case Do:return s*t/i.components*i.byteLength;case Uo:return s*t/i.components*i.byteLength;case Yc:return s*t*2/i.components*i.byteLength;case No:return s*t*2/i.components*i.byteLength;case Wc:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case Oo:return s*t*4/i.components*i.byteLength;case Er:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case br:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(s,16)*Math.max(t,8)/4;case qa:case Ka:return Math.max(s,8)*Math.max(t,8)/2;case $a:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cr:case po:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Kc:case go:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vo:case xo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(s){switch(s){case Bn:case kc:return{byteLength:1,components:1};case Ds:case Hc:case On:return{byteLength:2,components:1};case Lo:case Io:return{byteLength:2,components:4};case Mi:case Po:case Sn:return{byteLength:4,components:1};case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function M0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return f?new OffscreenCanvas(P,T):Ir("canvas")}function x(P,T,k){let Z=1;const tt=St(P);if((tt.width>k||tt.height>k)&&(Z=k/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(Z*tt.width),Rt=Math.floor(Z*tt.height);u===void 0&&(u=p($,Rt));const ft=T?p($,Rt):u;return ft.width=$,ft.height=Rt,ft.getContext("2d").drawImage(P,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Rt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(P,T,k,Z,tt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=T;if(T===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8)),T===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),T===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8)),T===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),T===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),T===s.RGBA){const Rt=tt?zr:ee.getTransfer(Z);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=Rt===ue?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,T){let k;return P?T===null||T===Mi||T===ns?k=s.DEPTH24_STENCIL8:T===Sn?k=s.DEPTH32F_STENCIL8:T===Ds&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===ns?k=s.DEPTH_COMPONENT24:T===Sn?k=s.DEPTH_COMPONENT32F:T===Ds&&(k=s.DEPTH_COMPONENT16),k}function C(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){const T=P.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&h.delete(T)}function b(P){const T=P.target;T.removeEventListener("dispose",b),S(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const k=P.source,Z=d.get(k);if(Z){const tt=Z[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(P),Object.keys(Z).length===0&&d.delete(k)}n.remove(P)}function y(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const k=P.source,Z=d.get(k);delete Z[T.__cacheKey],a.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let tt=0;tt<T.__webglFramebuffer[Z].length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[Z][tt]);else s.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[Z]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=P.textures;for(let Z=0,tt=k.length;Z<tt;Z++){const $=n.get(k[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(P)}let L=0;function U(){L=0}function N(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function G(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function q(P,T){const k=n.get(P);if(P.isVideoTexture&&ht(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,P,T);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+T)}function B(P,T){const k=n.get(P);if(P.version>0&&k.__version!==P.version){X(k,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+T)}function K(P,T){const k=n.get(P);if(P.version>0&&k.__version!==P.version){X(k,P,T);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+T)}function H(P,T){const k=n.get(P);if(P.version>0&&k.__version!==P.version){st(k,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+T)}const it={[Wa]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[Xa]:s.MIRRORED_REPEAT},ut={[Qe]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Vr]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},_t={[uu]:s.NEVER,[vu]:s.ALWAYS,[du]:s.LESS,[$c]:s.LEQUAL,[fu]:s.EQUAL,[gu]:s.GEQUAL,[pu]:s.GREATER,[mu]:s.NOTEQUAL};function Dt(P,T){if(T.type===Sn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===Vr||T.magFilter===Ws||T.magFilter===_i||T.minFilter===Mn||T.minFilter===Vr||T.minFilter===Ws||T.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,it[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,it[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,it[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ut[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qe||T.minFilter!==Ws&&T.minFilter!==_i||T.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Jt(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A));const Z=T.source;let tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));const $=G(T);if($!==P.__cacheKey){tt[$]===void 0&&(tt[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[$].usedTimes++;const Rt=tt[P.__cacheKey];Rt!==void 0&&(tt[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(T)),P.__cacheKey=$,P.__webglTexture=tt[$].texture}return k}function X(P,T,k){let Z=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=s.TEXTURE_3D);const tt=Jt(P,T),$=T.source;e.bindTexture(Z,P.__webglTexture,s.TEXTURE0+k);const Rt=n.get($);if($.version!==Rt.__version||tt===!0){e.activeTexture(s.TEXTURE0+k);const ft=ee.getPrimaries(ee.workingColorSpace),yt=T.colorSpace===jn?null:ee.getPrimaries(T.colorSpace),jt=T.colorSpace===jn||ft===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let at=x(T.image,!1,i.maxTextureSize);at=zt(T,at);const At=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type);let Ht=_(T.internalFormat,At,Bt,T.colorSpace,T.isVideoTexture);Dt(Z,T);let Ct;const te=T.mipmaps,Kt=T.isVideoTexture!==!0,ge=Rt.__version===void 0||tt===!0,O=$.dataReady,pt=C(T,at);if(T.isDepthTexture)Ht=v(T.format===is,T.type),ge&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Ht,at.width,at.height,0,At,Bt,null));else if(T.isDataTexture)if(te.length>0){Kt&&ge&&e.texStorage2D(s.TEXTURE_2D,pt,Ht,te[0].width,te[0].height);for(let Y=0,Q=te.length;Y<Q;Y++)Ct=te[Y],Kt?O&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ct.width,Ct.height,At,Bt,Ct.data):e.texImage2D(s.TEXTURE_2D,Y,Ht,Ct.width,Ct.height,0,At,Bt,Ct.data);T.generateMipmaps=!1}else Kt?(ge&&e.texStorage2D(s.TEXTURE_2D,pt,Ht,at.width,at.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,At,Bt,at.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,at.width,at.height,0,At,Bt,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Ht,te[0].width,te[0].height,at.depth);for(let Y=0,Q=te.length;Y<Q;Y++)if(Ct=te[Y],T.format!==un)if(At!==null)if(Kt){if(O)if(T.layerUpdates.size>0){const xt=jl(Ct.width,Ct.height,T.format,T.type);for(const gt of T.layerUpdates){const Xt=Ct.data.subarray(gt*xt/Ct.data.BYTES_PER_ELEMENT,(gt+1)*xt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,gt,Ct.width,Ct.height,1,At,Xt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Ct.width,Ct.height,at.depth,At,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Ht,Ct.width,Ct.height,at.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Ct.width,Ct.height,at.depth,At,Bt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,Ht,Ct.width,Ct.height,at.depth,0,At,Bt,Ct.data)}else{Kt&&ge&&e.texStorage2D(s.TEXTURE_2D,pt,Ht,te[0].width,te[0].height);for(let Y=0,Q=te.length;Y<Q;Y++)Ct=te[Y],T.format!==un?At!==null?Kt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,Ht,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?O&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ct.width,Ct.height,At,Bt,Ct.data):e.texImage2D(s.TEXTURE_2D,Y,Ht,Ct.width,Ct.height,0,At,Bt,Ct.data)}else if(T.isDataArrayTexture)if(Kt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Ht,at.width,at.height,at.depth),O)if(T.layerUpdates.size>0){const Y=jl(at.width,at.height,T.format,T.type);for(const Q of T.layerUpdates){const xt=at.data.subarray(Q*Y/at.data.BYTES_PER_ELEMENT,(Q+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,At,Bt,xt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,At,Bt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,At,Bt,at.data);else if(T.isData3DTexture)Kt?(ge&&e.texStorage3D(s.TEXTURE_3D,pt,Ht,at.width,at.height,at.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,At,Bt,at.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,At,Bt,at.data);else if(T.isFramebufferTexture){if(ge)if(Kt)e.texStorage2D(s.TEXTURE_2D,pt,Ht,at.width,at.height);else{let Y=at.width,Q=at.height;for(let xt=0;xt<pt;xt++)e.texImage2D(s.TEXTURE_2D,xt,Ht,Y,Q,0,At,Bt,null),Y>>=1,Q>>=1}}else if(te.length>0){if(Kt&&ge){const Y=St(te[0]);e.texStorage2D(s.TEXTURE_2D,pt,Ht,Y.width,Y.height)}for(let Y=0,Q=te.length;Y<Q;Y++)Ct=te[Y],Kt?O&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,At,Bt,Ct):e.texImage2D(s.TEXTURE_2D,Y,Ht,At,Bt,Ct);T.generateMipmaps=!1}else if(Kt){if(ge){const Y=St(at);e.texStorage2D(s.TEXTURE_2D,pt,Ht,Y.width,Y.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Bt,at)}else e.texImage2D(s.TEXTURE_2D,0,Ht,At,Bt,at);g(T)&&m(Z),Rt.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function st(P,T,k){if(T.image.length!==6)return;const Z=Jt(P,T),tt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);const $=n.get(tt);if(tt.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+k);const Rt=ee.getPrimaries(ee.workingColorSpace),ft=T.colorSpace===jn?null:ee.getPrimaries(T.colorSpace),yt=T.colorSpace===jn||Rt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const jt=T.isCompressedTexture||T.image[0].isCompressedTexture,at=T.image[0]&&T.image[0].isDataTexture,At=[];for(let Q=0;Q<6;Q++)!jt&&!at?At[Q]=x(T.image[Q],!0,i.maxCubemapSize):At[Q]=at?T.image[Q].image:T.image[Q],At[Q]=zt(T,At[Q]);const Bt=At[0],Ht=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),te=_(T.internalFormat,Ht,Ct,T.colorSpace),Kt=T.isVideoTexture!==!0,ge=$.__version===void 0||Z===!0,O=tt.dataReady;let pt=C(T,Bt);Dt(s.TEXTURE_CUBE_MAP,T);let Y;if(jt){Kt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,te,Bt.width,Bt.height);for(let Q=0;Q<6;Q++){Y=At[Q].mipmaps;for(let xt=0;xt<Y.length;xt++){const gt=Y[xt];T.format!==un?Ht!==null?Kt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,gt.width,gt.height,Ht,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,te,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,0,0,gt.width,gt.height,Ht,Ct,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt,te,gt.width,gt.height,0,Ht,Ct,gt.data)}}}else{if(Y=T.mipmaps,Kt&&ge){Y.length>0&&pt++;const Q=St(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At[Q].width,At[Q].height,Ht,Ct,At[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,At[Q].width,At[Q].height,0,Ht,Ct,At[Q].data);for(let xt=0;xt<Y.length;xt++){const Xt=Y[xt].image[Q].image;Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,Xt.width,Xt.height,Ht,Ct,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,te,Xt.width,Xt.height,0,Ht,Ct,Xt.data)}}else{Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ht,Ct,At[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,Ht,Ct,At[Q]);for(let xt=0;xt<Y.length;xt++){const gt=Y[xt];Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,0,0,Ht,Ct,gt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt+1,te,Ht,Ct,gt.image[Q])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),$.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,k,Z,tt,$){const Rt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),yt=_(k.internalFormat,Rt,ft,k.colorSpace),jt=n.get(T),at=n.get(k);if(at.__renderTarget=T,!jt.__hasExternalTextures){const At=Math.max(1,T.width>>$),Bt=Math.max(1,T.height>>$);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,yt,At,Bt,T.depth,0,Rt,ft,null):e.texImage2D(tt,$,yt,At,Bt,0,Rt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),wt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,tt,at.__webglTexture,0,nt(T)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,tt,at.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(P,T,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const Z=T.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,$=v(T.stencilBuffer,tt),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=nt(T);wt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,$,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,$,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,$,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,P)}else{const Z=T.textures;for(let tt=0;tt<Z.length;tt++){const $=Z[tt],Rt=r.convert($.format,$.colorSpace),ft=r.convert($.type),yt=_($.internalFormat,Rt,ft,$.colorSpace),jt=nt(T);k&&wt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,yt,T.width,T.height):wt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt,yt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,yt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const tt=Z.__webglTexture,$=nt(T);if(T.depthTexture.format===$i)wt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(T.depthTexture.format===is)wt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Gt(P){const T=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ot(T.__webglFramebuffer,P)}else if(k){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=s.createRenderbuffer(),ct(T.__webglDepthbuffer[Z],P,!1);else{const tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ct(T.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(P,T,k){const Z=n.get(P);T!==void 0&&Et(Z.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Gt(P)}function ie(P){const T=P.texture,k=n.get(P),Z=n.get(T);P.addEventListener("dispose",b);const tt=P.textures,$=P.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=T.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let yt=0;yt<T.mipmaps.length;yt++)k.__webglFramebuffer[ft][yt]=s.createFramebuffer()}else k.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)k.__webglFramebuffer[ft]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ft=0,yt=tt.length;ft<yt;ft++){const jt=n.get(tt[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&wt(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){const yt=tt[ft];k.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);const jt=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),At=_(yt.internalFormat,jt,at,yt.colorSpace,P.isXRRenderTarget===!0),Bt=nt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,At,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)Et(k.__webglFramebuffer[ft][yt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else Et(k.__webglFramebuffer[ft],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(T)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ft=0,yt=tt.length;ft<yt;ft++){const jt=tt[ft],at=n.get(jt);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),Dt(s.TEXTURE_2D,jt),Et(k.__webglFramebuffer,P,jt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),g(jt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Dt(ft,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)Et(k.__webglFramebuffer[yt],P,T,s.COLOR_ATTACHMENT0,ft,yt);else Et(k.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ft,0);g(T)&&m(ft),e.unbindTexture()}P.depthBuffer&&Gt(P)}function j(P){const T=P.textures;for(let k=0,Z=T.length;k<Z;k++){const tt=T[k];if(g(tt)){const $=M(P),Rt=n.get(tt).__webglTexture;e.bindTexture($,Rt),m($),e.unbindTexture()}}}const ot=[],D=[];function Ut(P){if(P.samples>0){if(wt(P)===!1){const T=P.textures,k=P.width,Z=P.height;let tt=s.COLOR_BUFFER_BIT;const $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(P),ft=T.length>1;if(ft)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[yt]);const jt=n.get(T[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,jt,0)}s.blitFramebuffer(0,0,k,Z,0,0,k,Z,tt,s.NEAREST),l===!0&&(ot.length=0,D.length=0,ot.push(s.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ot.push($),D.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[yt]);const jt=n.get(T[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function nt(P){return Math.min(i.maxSamples,P.samples)}function wt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function zt(P,T){const k=P.colorSpace,Z=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==as&&k!==jn&&(ee.getTransfer(k)===ue?(Z!==un||tt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=kt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=wt}function S0(s,t){function e(n,i=jn){let r;const a=ee.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return s.BYTE;if(n===Hc)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===Po)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===On)return s.HALF_FLOAT;if(n===Vc)return s.ALPHA;if(n===Wc)return s.RGB;if(n===un)return s.RGBA;if(n===Xc)return s.LUMINANCE;if(n===qc)return s.LUMINANCE_ALPHA;if(n===$i)return s.DEPTH_COMPONENT;if(n===is)return s.DEPTH_STENCIL;if(n===Do)return s.RED;if(n===Uo)return s.RED_INTEGER;if(n===Yc)return s.RG;if(n===No)return s.RG_INTEGER;if(n===Oo)return s.RGBA_INTEGER;if(n===Er||n===wr||n===br||n===Ar)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cr||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cr)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===go||n===vo||n===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class y0 extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ti extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T0={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const E0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`;class b0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ke,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:E0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A0 extends os{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=new b0,g=e.getContextAttributes();let m=null,M=null;const _=[],v=[],C=new et;let A=null;const b=new qe;b.viewport=new pe;const R=new qe;R.viewport=new pe;const y=[b,R],S=new y0;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=_[X];return st===void 0&&(st=new xa,_[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=_[X];return st===void 0&&(st=new xa,_[X]=st),st.getGripSpace()},this.getHand=function(X){let st=_[X];return st===void 0&&(st=new xa,_[X]=st),st.getHandSpace()};function N(X){const st=v.indexOf(X.inputSource);if(st===-1)return;const Et=_[st];Et!==void 0&&(Et.update(X.inputSource,X.frame,c||a),Et.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",q);for(let X=0;X<_.length;X++){const st=v[X];st!==null&&(v[X]=null,_[X].disconnect(st))}L=null,U=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new dn(f.framebufferWidth,f.framebufferHeight,{format:un,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Et=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?is:$i,Et=g.stencil?ns:Mi);const Ot={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ot),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new dn(d.textureWidth,d.textureHeight,{format:un,type:Bn,depthTexture:new lh(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(X){for(let st=0;st<X.removed.length;st++){const Et=X.removed[st],ct=v.indexOf(Et);ct>=0&&(v[ct]=null,_[ct].disconnect(Et))}for(let st=0;st<X.added.length;st++){const Et=X.added[st];let ct=v.indexOf(Et);if(ct===-1){for(let Gt=0;Gt<_.length;Gt++)if(Gt>=v.length){v.push(Et),ct=Gt;break}else if(v[Gt]===null){v[Gt]=Et,ct=Gt;break}if(ct===-1)break}const Ot=_[ct];Ot&&Ot.connect(Et)}}const B=new I,K=new I;function H(X,st,Et){B.setFromMatrixPosition(st.matrixWorld),K.setFromMatrixPosition(Et.matrixWorld);const ct=B.distanceTo(K),Ot=st.projectionMatrix.elements,Gt=Et.projectionMatrix.elements,kt=Ot[14]/(Ot[10]-1),ie=Ot[14]/(Ot[10]+1),j=(Ot[9]+1)/Ot[5],ot=(Ot[9]-1)/Ot[5],D=(Ot[8]-1)/Ot[0],Ut=(Gt[8]+1)/Gt[0],nt=kt*D,wt=kt*Ut,ht=ct/(-D+Ut),zt=ht*-D;if(st.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ot[10]===-1)X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const St=kt+ht,P=ie+ht,T=nt-zt,k=wt+(ct-zt),Z=j*ie/P*St,tt=ot*ie/P*St;X.projectionMatrix.makePerspective(T,k,Z,tt,St,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let st=X.near,Et=X.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),S.near=R.near=b.near=st,S.far=R.far=b.far=Et,(L!==S.near||U!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,U=S.far),b.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,S.layers.mask=b.layers.mask|R.layers.mask;const ct=X.parent,Ot=S.cameras;it(S,ct);for(let Gt=0;Gt<Ot.length;Gt++)it(Ot[Gt],ct);Ot.length===2?H(S,b,R):S.projectionMatrix.copy(b.projectionMatrix),ut(X,S,ct)};function ut(X,st,Et){Et===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(Et.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Lr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let _t=null;function Dt(X,st){if(h=st.getViewerPose(c||a),p=st,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ct=!1;Et.length!==S.cameras.length&&(S.cameras.length=0,ct=!0);for(let Gt=0;Gt<Et.length;Gt++){const kt=Et[Gt];let ie=null;if(f!==null)ie=f.getViewport(kt);else{const ot=u.getViewSubImage(d,kt);ie=ot.viewport,Gt===0&&(t.setRenderTargetTextures(M,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(M))}let j=y[Gt];j===void 0&&(j=new qe,j.layers.enable(Gt),j.viewport=new pe,y[Gt]=j),j.matrix.fromArray(kt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(kt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ie.x,ie.y,ie.width,ie.height),Gt===0&&(S.matrix.copy(j.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ct===!0&&S.cameras.push(j)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Gt=u.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,i.renderState)}}for(let Et=0;Et<_.length;Et++){const ct=v[Et],Ot=_[Et];ct!==null&&Ot!==void 0&&Ot.update(ct,st,c||a)}_t&&_t(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const Jt=new oh;Jt.setAnimationLoop(Dt),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}}const ui=new rn,C0=new Wt;function R0(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,sh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===We&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===We&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),_=M.envMap,v=M.envMapRotation;_&&(g.envMap.value=_,ui.copy(v),ui.x*=-1,ui.y*=-1,ui.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(ui)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function P0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const v=_.program;n.uniformBlockBinding(M,v)}function c(M,_){let v=i[M.id];v===void 0&&(p(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const C=_.program;n.updateUBOMapping(M,C);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const _=u();M.__bindingPointIndex=_;const v=s.createBuffer(),C=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=i[M.id],v=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,b=v.length;A<b;A++){const R=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=R.length;y<S;y++){const L=R[y];if(f(L,A,y,C)===!0){const U=L.__offset,N=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let q=0;q<N.length;q++){const B=N[q],K=x(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+G,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,_,v,C){const A=M.value,b=_+"_"+v;if(C[b]===void 0)return typeof A=="number"||typeof A=="boolean"?C[b]=A:C[b]=A.clone(),!0;{const R=C[b];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return C[b]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function p(M){const _=M.uniforms;let v=0;const C=16;for(let b=0,R=_.length;b<R;b++){const y=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,L=y.length;S<L;S++){const U=y[S],N=Array.isArray(U.value)?U.value:[U.value];for(let G=0,q=N.length;G<q;G++){const B=N[G],K=x(B),H=v%C,it=H%K.boundary,ut=H+it;v+=it,ut!==0&&C-ut<K.storage&&(v+=C-ut),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=K.storage}}}const A=v%C;return A>0&&(v+=C-A),M.__size=v,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}class L0{constructor(t={}){const{canvas:e=_u(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=ni,this.toneMappingExposure=1;const v=this;let C=!1,A=0,b=0,R=null,y=-1,S=null;const L=new pe,U=new pe;let N=null;const G=new Mt(0);let q=0,B=e.width,K=e.height,H=1,it=null,ut=null;const _t=new pe(0,0,B,K),Dt=new pe(0,0,B,K);let Jt=!1;const X=new zo;let st=!1,Et=!1;const ct=new Wt,Ot=new Wt,Gt=new I,kt=new pe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ot(){return R===null?H:1}let D=n;function Ut(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){const F="webgl2";if(D=Ut(F,w),D===null)throw Ut(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let nt,wt,ht,zt,St,P,T,k,Z,tt,$,Rt,ft,yt,jt,at,At,Bt,Ht,Ct,te,Kt,ge,O;function pt(){nt=new Op(D),nt.init(),Kt=new S0(D,nt),wt=new Pp(D,nt,t,Kt),ht=new x0(D,nt),wt.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),zt=new Bp(D),St=new i0,P=new M0(D,nt,ht,St,wt,Kt,zt),T=new Ip(v),k=new Np(v),Z=new Xu(D),ge=new Cp(D,Z),tt=new Fp(D,Z,zt,ge),$=new Hp(D,tt,Z,zt),Ht=new kp(D,wt,P),at=new Lp(St),Rt=new n0(v,T,k,nt,wt,ge,at),ft=new R0(v,St),yt=new r0,jt=new u0(nt),Bt=new Ap(v,T,k,ht,$,f,l),At=new g0(v,$,wt),O=new P0(D,zt,wt,ht),Ct=new Rp(D,nt,zt),te=new zp(D,nt,zt),zt.programs=Rt.programs,v.capabilities=wt,v.extensions=nt,v.properties=St,v.renderLists=yt,v.shadowMap=At,v.state=ht,v.info=zt}pt();const Y=new A0(v,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(B,K,!1))},this.getSize=function(w){return w.set(B,K)},this.setSize=function(w,F,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,K=F,e.width=Math.floor(w*H),e.height=Math.floor(F*H),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(B*H,K*H).floor()},this.setDrawingBufferSize=function(w,F,V){B=w,K=F,H=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,F,V,W){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,F,V,W),ht.viewport(L.copy(_t).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,F,V,W){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,F,V,W),ht.scissor(U.copy(Dt).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){ht.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(w=!0,F=!0,V=!0){let W=0;if(w){let z=!1;if(R!==null){const lt=R.texture.format;z=lt===Oo||lt===No||lt===Uo}if(z){const lt=R.texture.type,vt=lt===Bn||lt===Mi||lt===Ds||lt===ns||lt===Lo||lt===Io,Pt=Bt.getClearColor(),Lt=Bt.getClearAlpha(),Vt=Pt.r,qt=Pt.g,It=Pt.b;vt?(p[0]=Vt,p[1]=qt,p[2]=It,p[3]=Lt,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Vt,x[1]=qt,x[2]=It,x[3]=Lt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}F&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),yt.dispose(),jt.dispose(),St.dispose(),T.dispose(),k.dispose(),$.dispose(),ge.dispose(),O.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Jo),Y.removeEventListener("sessionend",Qo),ri.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=zt.autoReset,F=At.enabled,V=At.autoUpdate,W=At.needsUpdate,z=At.type;pt(),zt.autoReset=w,At.enabled=F,At.autoUpdate=V,At.needsUpdate=W,At.type=z}function gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xt(w){const F=w.target;F.removeEventListener("dispose",Xt),Ee(F)}function Ee(w){De(w),St.remove(w)}function De(w){const F=St.get(w).programs;F!==void 0&&(F.forEach(function(V){Rt.releaseProgram(V)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,W,z,lt){F===null&&(F=ie);const vt=z.isMesh&&z.matrixWorld.determinant()<0,Pt=Ih(w,F,V,W,z);ht.setMaterial(W,vt);let Lt=V.index,Vt=1;if(W.wireframe===!0){if(Lt=tt.getWireframeAttribute(V),Lt===void 0)return;Vt=2}const qt=V.drawRange,It=V.attributes.position;let re=qt.start*Vt,ve=(qt.start+qt.count)*Vt;lt!==null&&(re=Math.max(re,lt.start*Vt),ve=Math.min(ve,(lt.start+lt.count)*Vt)),Lt!==null?(re=Math.max(re,0),ve=Math.min(ve,Lt.count)):It!=null&&(re=Math.max(re,0),ve=Math.min(ve,It.count));const _e=ve-re;if(_e<0||_e===1/0)return;ge.setup(z,W,Pt,V,Lt);let Xe,ae=Ct;if(Lt!==null&&(Xe=Z.get(Lt),ae=te,ae.setIndex(Xe)),z.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*ot()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(z.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),ht.setLineWidth(Nt*ot()),z.isLineSegments?ae.setMode(D.LINES):z.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else z.isPoints?ae.setMode(D.POINTS):z.isSprite&&ae.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ae.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Nt=z._multiDrawStarts,wn=z._multiDrawCounts,oe=z._multiDrawCount,on=Lt?Z.get(Lt).bytesPerElement:1,Ei=St.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<oe;Ke++)Ei.setValue(D,"_gl_DrawID",Ke),ae.render(Nt[Ke]/on,wn[Ke])}else if(z.isInstancedMesh)ae.renderInstances(re,_e,z.count);else if(V.isInstancedBufferGeometry){const Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wn=Math.min(V.instanceCount,Nt);ae.renderInstances(re,_e,wn)}else ae.render(re,_e)};function ce(w,F,V){w.transparent===!0&&w.side===Ye&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,Vs(w,F,V),w.side=ii,w.needsUpdate=!0,Vs(w,F,V),w.side=Ye):Vs(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),m=jt.get(V),m.init(F),_.push(m),V.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const W=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const lt=z.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){const Pt=lt[vt];ce(Pt,V,z),W.add(Pt)}else ce(lt,V,z),W.add(lt)}),_.pop(),m=null,W},this.compileAsync=function(w,F,V=null){const W=this.compile(w,F,V);return new Promise(z=>{function lt(){if(W.forEach(function(vt){St.get(vt).currentProgram.isReady()&&W.delete(vt)}),W.size===0){z(w);return}setTimeout(lt,10)}nt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let an=null;function En(w){an&&an(w)}function Jo(){ri.stop()}function Qo(){ri.start()}const ri=new oh;ri.setAnimationLoop(En),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(w){an=w,Y.setAnimationLoop(w),w===null?ri.stop():ri.start()},Y.addEventListener("sessionstart",Jo),Y.addEventListener("sessionend",Qo),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,R),m=jt.get(w,_.length),m.init(F),_.push(m),Ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(Ot),Et=this.localClippingEnabled,st=at.init(this.clippingPlanes,Et),g=yt.get(w,M.length),g.init(),M.push(g),Y.enabled===!0&&Y.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&Gr(lt,F,-1/0,v.sortObjects)}Gr(w,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(it,ut),j=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,j&&Bt.addToRenderList(g,w),this.info.render.frame++,st===!0&&at.beginShadows();const V=m.state.shadowsArray;At.render(V,w,F),st===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,z=g.transmissive;if(m.setupLights(),F.isArrayCamera){const lt=F.cameras;if(z.length>0)for(let vt=0,Pt=lt.length;vt<Pt;vt++){const Lt=lt[vt];tl(W,z,w,Lt)}j&&Bt.render(w);for(let vt=0,Pt=lt.length;vt<Pt;vt++){const Lt=lt[vt];jo(g,w,Lt,Lt.viewport)}}else z.length>0&&tl(W,z,w,F),j&&Bt.render(w),jo(g,w,F);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,F),ge.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],st===!0&&at.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Gr(w,F,V,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){W&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ot);const vt=$.update(w),Pt=w.material;Pt.visible&&g.push(w,vt,Pt,V,kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const vt=$.update(w),Pt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),kt.copy(vt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(Ot)),Array.isArray(Pt)){const Lt=vt.groups;for(let Vt=0,qt=Lt.length;Vt<qt;Vt++){const It=Lt[Vt],re=Pt[It.materialIndex];re&&re.visible&&g.push(w,vt,re,V,kt.z,It)}}else Pt.visible&&g.push(w,vt,Pt,V,kt.z,null)}}const lt=w.children;for(let vt=0,Pt=lt.length;vt<Pt;vt++)Gr(lt[vt],F,V,W)}function jo(w,F,V,W){const z=w.opaque,lt=w.transmissive,vt=w.transparent;m.setupLightsView(V),st===!0&&at.setGlobalState(v.clippingPlanes,V),W&&ht.viewport(L.copy(W)),z.length>0&&Gs(z,F,V),lt.length>0&&Gs(lt,F,V),vt.length>0&&Gs(vt,F,V),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function tl(w,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new dn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?On:Bn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const lt=m.state.transmissionRenderTarget[W.id],vt=W.viewport||L;lt.setSize(vt.z,vt.w);const Pt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(G),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),j&&Bt.render(V);const Lt=v.toneMapping;v.toneMapping=ni;const Vt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),st===!0&&at.setGlobalState(v.clippingPlanes,W),Gs(w,V,W),P.updateMultisampleRenderTarget(lt),P.updateRenderTargetMipmap(lt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let It=0,re=F.length;It<re;It++){const ve=F[It],_e=ve.object,Xe=ve.geometry,ae=ve.material,Nt=ve.group;if(ae.side===Ye&&_e.layers.test(W.layers)){const wn=ae.side;ae.side=We,ae.needsUpdate=!0,el(_e,V,W,Xe,ae,Nt),ae.side=wn,ae.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(lt),P.updateRenderTargetMipmap(lt))}v.setRenderTarget(Pt),v.setClearColor(G,q),Vt!==void 0&&(W.viewport=Vt),v.toneMapping=Lt}function Gs(w,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let z=0,lt=w.length;z<lt;z++){const vt=w[z],Pt=vt.object,Lt=vt.geometry,Vt=W===null?vt.material:W,qt=vt.group;Pt.layers.test(V.layers)&&el(Pt,F,V,Lt,Vt,qt)}}function el(w,F,V,W,z,lt){w.onBeforeRender(v,F,V,W,z,lt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,F,V,W,w,lt),z.transparent===!0&&z.side===Ye&&z.forceSinglePass===!1?(z.side=We,z.needsUpdate=!0,v.renderBufferDirect(V,F,W,z,w,lt),z.side=ii,z.needsUpdate=!0,v.renderBufferDirect(V,F,W,z,w,lt),z.side=Ye):v.renderBufferDirect(V,F,W,z,w,lt),w.onAfterRender(v,F,V,W,z,lt)}function Vs(w,F,V){F.isScene!==!0&&(F=ie);const W=St.get(w),z=m.state.lights,lt=m.state.shadowsArray,vt=z.state.version,Pt=Rt.getParameters(w,z.state,lt,F,V),Lt=Rt.getProgramCacheKey(Pt);let Vt=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?k:T).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",Xt),Vt=new Map,W.programs=Vt);let qt=Vt.get(Lt);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===vt)return il(w,Pt),qt}else Pt.uniforms=Rt.getUniforms(w),w.onBeforeCompile(Pt,v),qt=Rt.acquireProgram(Pt,Lt),Vt.set(Lt,qt),W.uniforms=Pt.uniforms;const It=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=at.uniform),il(w,Pt),W.needsLights=Uh(w),W.lightsStateVersion=vt,W.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function nl(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Rr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function il(w,F){const V=St.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Ih(w,F,V,W,z){F.isScene!==!0&&(F=ie),P.resetTextureUnits();const lt=F.fog,vt=W.isMeshStandardMaterial?F.environment:null,Pt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:as,Lt=(W.isMeshStandardMaterial?k:T).get(W.envMap||vt),Vt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!V.morphAttributes.position,re=!!V.morphAttributes.normal,ve=!!V.morphAttributes.color;let _e=ni;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=v.toneMapping);const Xe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ae=Xe!==void 0?Xe.length:0,Nt=St.get(W),wn=m.state.lights;if(st===!0&&(Et===!0||w!==S)){const je=w===S&&W.id===y;at.setState(W,w,je)}let oe=!1;W.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==wn.state.version||Nt.outputColorSpace!==Pt||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Lt||W.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==at.numPlanes||Nt.numIntersection!==at.numIntersection)||Nt.vertexAlphas!==Vt||Nt.vertexTangents!==qt||Nt.morphTargets!==It||Nt.morphNormals!==re||Nt.morphColors!==ve||Nt.toneMapping!==_e||Nt.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,Nt.__version=W.version);let on=Nt.currentProgram;oe===!0&&(on=Vs(W,F,z));let Ei=!1,Ke=!1,hs=!1;const Me=on.getUniforms(),fn=Nt.uniforms;if(ht.useProgram(on.program)&&(Ei=!0,Ke=!0,hs=!0),W.id!==y&&(y=W.id,Ke=!0),Ei||S!==w){ht.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Su(ct),yu(ct),Me.setValue(D,"projectionMatrix",ct)):Me.setValue(D,"projectionMatrix",w.projectionMatrix),Me.setValue(D,"viewMatrix",w.matrixWorldInverse);const kn=Me.map.cameraPosition;kn!==void 0&&kn.setValue(D,Gt.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Ke=!0,hs=!0)}if(z.isSkinnedMesh){Me.setOptional(D,z,"bindMatrix"),Me.setOptional(D,z,"bindMatrixInverse");const je=z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Me.setValue(D,"boneTexture",je.boneTexture,P))}z.isBatchedMesh&&(Me.setOptional(D,z,"batchingTexture"),Me.setValue(D,"batchingTexture",z._matricesTexture,P),Me.setOptional(D,z,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",z._indirectTexture,P),Me.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",z._colorsTexture,P));const us=V.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Ht.update(z,V,on),(Ke||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,Me.setValue(D,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(fn.envMap.value=Lt,fn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(fn.envMapIntensity.value=F.environmentIntensity),Ke&&(Me.setValue(D,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Dh(fn,hs),lt&&W.fog===!0&&ft.refreshFogUniforms(fn,lt),ft.refreshMaterialUniforms(fn,W,H,K,m.state.transmissionRenderTarget[w.id]),Rr.upload(D,nl(Nt),fn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Rr.upload(D,nl(Nt),fn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(D,"center",z.center),Me.setValue(D,"modelViewMatrix",z.modelViewMatrix),Me.setValue(D,"normalMatrix",z.normalMatrix),Me.setValue(D,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const je=W.uniformsGroups;for(let kn=0,Hn=je.length;kn<Hn;kn++){const sl=je[kn];O.update(sl,on),O.bind(sl,on)}}return on}function Dh(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Uh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,V){St.get(w.texture).__webglTexture=F,St.get(w.depthTexture).__webglTexture=V;const W=St.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const V=St.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,V=0){R=w,A=F,b=V;let W=!0,z=null,lt=!1,vt=!1;if(w){const Lt=St.get(w);if(Lt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Lt.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Lt.__hasExternalTextures)P.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const It=w.depthTexture;if(Lt.__boundDepthTexture!==It){if(It!==null&&St.has(It)&&(w.width!==It.image.width||w.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);const qt=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?z=qt[F][V]:z=qt[F],lt=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?z=St.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?z=qt[V]:z=qt,L.copy(w.viewport),U.copy(w.scissor),N=w.scissorTest}else L.copy(_t).multiplyScalar(H).floor(),U.copy(Dt).multiplyScalar(H).floor(),N=Jt;if(ht.bindFramebuffer(D.FRAMEBUFFER,z)&&W&&ht.drawBuffers(w,z),ht.viewport(L),ht.scissor(U),ht.setScissorTest(N),lt){const Lt=St.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,V)}else if(vt){const Lt=St.get(w.texture),Vt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,V||0,Vt)}y=-1},this.readRenderTargetPixels=function(w,F,V,W,z,lt,vt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){ht.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Lt=w.texture,Vt=Lt.format,qt=Lt.type;if(!wt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&V>=0&&V<=w.height-z&&D.readPixels(F,V,W,z,Kt.convert(Vt),Kt.convert(qt),lt)}finally{const Lt=R!==null?St.get(R).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,W,z,lt,vt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){const Lt=w.texture,Vt=Lt.format,qt=Lt.type;if(!wt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-W&&V>=0&&V<=w.height-z){ht.bindFramebuffer(D.FRAMEBUFFER,Pt);const It=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),D.readPixels(F,V,W,z,Kt.convert(Vt),Kt.convert(qt),0);const re=R!==null?St.get(R).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,re);const ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mu(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(It),D.deleteSync(ve),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,V=0){w.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),z=Math.floor(w.image.width*W),lt=Math.floor(w.image.height*W),vt=F!==null?F.x:0,Pt=F!==null?F.y:0;P.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,vt,Pt,z,lt),ht.unbindTexture()},this.copyTextureToTexture=function(w,F,V=null,W=null,z=0){w.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],F=arguments[2],z=arguments[3]||0,V=null);let lt,vt,Pt,Lt,Vt,qt,It,re,ve;const _e=w.isCompressedTexture?w.mipmaps[z]:w.image;V!==null?(lt=V.max.x-V.min.x,vt=V.max.y-V.min.y,Pt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Vt=V.min.y,qt=V.isBox3?V.min.z:0):(lt=_e.width,vt=_e.height,Pt=_e.depth||1,Lt=0,Vt=0,qt=0),W!==null?(It=W.x,re=W.y,ve=W.z):(It=0,re=0,ve=0);const Xe=Kt.convert(F.format),ae=Kt.convert(F.type);let Nt;F.isData3DTexture?(P.setTexture3D(F,0),Nt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Nt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=D.getParameter(D.UNPACK_ROW_LENGTH),oe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),on=D.getParameter(D.UNPACK_SKIP_PIXELS),Ei=D.getParameter(D.UNPACK_SKIP_ROWS),Ke=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);const hs=w.isDataArrayTexture||w.isData3DTexture,Me=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const fn=St.get(w),us=St.get(F),je=St.get(fn.__renderTarget),kn=St.get(us.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Hn=0;Hn<Pt;Hn++)hs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(w).__webglTexture,z,qt+Hn),w.isDepthTexture?(Me&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(F).__webglTexture,z,ve+Hn),D.blitFramebuffer(Lt,Vt,lt,vt,It,re,lt,vt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Me?D.copyTexSubImage3D(Nt,z,It,re,ve+Hn,Lt,Vt,lt,vt):D.copyTexSubImage2D(Nt,z,It,re,ve+Hn,Lt,Vt,lt,vt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Nt,z,It,re,ve,lt,vt,Pt,Xe,ae,_e.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,z,It,re,ve,lt,vt,Pt,Xe,_e.data):D.texSubImage3D(Nt,z,It,re,ve,lt,vt,Pt,Xe,ae,_e):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,It,re,lt,vt,Xe,ae,_e.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,It,re,_e.width,_e.height,Xe,_e.data):D.texSubImage2D(D.TEXTURE_2D,z,It,re,lt,vt,Xe,ae,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,wn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,on),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ei),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ke),z===0&&F.generateMipmaps&&D.generateMipmap(Nt),ht.unbindTexture()},this.copyTextureToTexture3D=function(w,F,V=null,W=null,z=0){return w.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],F=arguments[3],z=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,V,W,z)},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),ht.unbindTexture()},this.resetState=function(){A=0,b=0,R=null,ht.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class Ho{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Ho(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fh extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class I0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_o,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new I;class Dr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Go extends si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const gs=new I,ki=new I,Hi=new I,Gi=new et,vs=new et,ph=new Wt,ur=new I,xs=new I,dr=new I,tc=new et,_a=new et,ec=new et;class mh extends Se{constructor(t=new Go){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new I0(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new Dr(n,3,0,!1)),Bi.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Hi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;fr(ur.set(-.5,-.5,0),Hi,a,ki,i,r),fr(xs.set(.5,-.5,0),Hi,a,ki,i,r),fr(dr.set(.5,.5,0),Hi,a,ki,i,r),tc.set(0,0),_a.set(1,0),ec.set(1,1);let o=t.ray.intersectTriangle(ur,xs,dr,!1,gs);if(o===null&&(fr(xs.set(-.5,.5,0),Hi,a,ki,i,r),_a.set(0,1),o=t.ray.intersectTriangle(ur,dr,xs,!1,gs),o===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:sn.getInterpolation(gs,ur,xs,dr,tc,_a,ec,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fr(s,t,e,n,i,r){Gi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(vs.x=r*Gi.x-i*Gi.y,vs.y=i*Gi.x+r*Gi.y):vs.copy(Gi),s.copy(t),s.x+=vs.x,s.y+=vs.y,s.applyMatrix4(ph)}class D0 extends ke{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Qe,h=Qe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vi=new Wt,nc=new Wt,pr=[],ic=new yi,U0=new Wt,_s=new mt,Ms=new Ti;class fe extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),ic.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Ms.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vi),nc.multiplyMatrices(n,Vi),_s.matrixWorld=nc,_s.raycast(t,pr);for(let a=0,o=pr.length;a<o;a++){const l=pr[a];l.instanceId=r,l.object=this,e.push(l)}pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new D0(new Float32Array(i*this.count),i,this.count,Do,Sn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class gh extends si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ur=new I,Nr=new I,sc=new Wt,Ss=new Fo,mr=new Ti,Ma=new I,rc=new I;class N0 extends Se{constructor(t=new me,e=new gh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ur.fromBufferAttribute(e,i-1),Nr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(i),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;sc.copy(i).invert(),Ss.copy(t.ray).applyMatrix4(sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),M=h.getX(x+1),_=gr(this,t,Ss,l,m,M);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=gr(this,t,Ss,l,x,g);m&&e.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){const m=gr(this,t,Ss,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){const x=gr(this,t,Ss,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Ur.fromBufferAttribute(a,i),Nr.fromBufferAttribute(a,r),e.distanceSqToSegment(Ur,Nr,Ma,rc)>n)return;Ma.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ma);if(!(l<t.near||l>t.far))return{distance:l,point:rc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ac=new I,oc=new I;class lc extends N0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ac.fromBufferAttribute(e,i),oc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ac.distanceTo(oc);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vh extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cc=new Wt,yo=new Fo,vr=new Ti,xr=new I;class To extends Se{constructor(t=new me,e=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;cc.copy(i).invert(),yo.copy(t.ray).applyMatrix4(cc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);xr.fromBufferAttribute(u,g),hc(xr,g,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)xr.fromBufferAttribute(u,p),hc(xr,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hc(s,t,e,n,i,r,a){const o=yo.distanceSqToPoint(s);if(o<e){const l=new I;yo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Cs extends ke{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new et:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],a=[],o=new I,l=new Wt;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Be(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Be(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Vo extends Tn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class O0 extends Vo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Wo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const _r=new I,Sa=new Wo,ya=new Wo,Ta=new Wo;class F0 extends Tn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(_r.subVectors(i[0],i[1]).add(i[0]),c=_r);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(_r.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Sa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),ya.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Ta.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ya.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ta.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Sa.calc(l),ya.calc(l),Ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function z0(s,t){const e=1-s;return e*e*t}function B0(s,t){return 2*(1-s)*s*t}function k0(s,t){return s*s*t}function Rs(s,t,e,n){return z0(s,t)+B0(s,e)+k0(s,n)}function H0(s,t){const e=1-s;return e*e*e*t}function G0(s,t){const e=1-s;return 3*e*e*s*t}function V0(s,t){return 3*(1-s)*s*s*t}function W0(s,t){return s*s*s*t}function Ps(s,t,e,n,i){return H0(s,t)+G0(s,e)+V0(s,n)+W0(s,i)}class xh extends Tn{constructor(t=new et,e=new et,n=new et,i=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new et){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,i.x,r.x,a.x,o.x),Ps(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class X0 extends Tn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,i.x,r.x,a.x,o.x),Ps(t,i.y,r.y,a.y,o.y),Ps(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _h extends Tn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q0 extends Tn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends Tn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Rs(t,i.x,r.x,a.x),Rs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y0 extends Tn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Rs(t,i.x,r.x,a.x),Rs(t,i.y,r.y,a.y),Rs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(uc(o,l.x,c.x,h.x,u.x),uc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new et().fromArray(i))}return this}}var Eo=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:F0,CubicBezierCurve:xh,CubicBezierCurve3:X0,EllipseCurve:Vo,LineCurve:_h,LineCurve3:q0,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:Y0,SplineCurve:Sh});class K0 extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Eo[i.type]().fromJSON(i))}return this}}class dc extends K0{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _h(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Mh(this.currentPoint.clone(),new et(t,e),new et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new xh(this.currentPoint.clone(),new et(t,e),new et(n,i),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Vo(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ns extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xn extends me{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const x=[],g=n/2;let m=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function M(){const v=new I,C=new I;let A=0;const b=(e-t)/n;for(let R=0;R<=r;R++){const y=[],S=R/r,L=S*(e-t)+t;for(let U=0;U<=i;U++){const N=U/i,G=N*l+o,q=Math.sin(G),B=Math.cos(G);C.x=L*q,C.y=-S*n+g,C.z=L*B,u.push(C.x,C.y,C.z),v.set(q,b,B).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-S),y.push(p++)}x.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){const S=x[y][R],L=x[y+1][R],U=x[y+1][R+1],N=x[y][R+1];(t>0||y!==0)&&(h.push(S,L,N),A+=3),(e>0||y!==r-1)&&(h.push(L,U,N),A+=3)}c.addGroup(m,A,0),m+=A}function _(v){const C=p,A=new et,b=new I;let R=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const L=p;for(let U=0;U<=i;U++){const G=U/i*l+o,q=Math.cos(G),B=Math.sin(G);b.x=y*B,b.y=g*S,b.z=y*q,u.push(b.x,b.y,b.z),d.push(0,S,0),A.x=q*.5+.5,A.y=B*.5*S+.5,f.push(A.x,A.y),p++}for(let U=0;U<i;U++){const N=C+U,G=L+U;v===!0?h.push(G,G+1,N):h.push(G+1,G,N),R+=3}c.addGroup(m,R,v===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Or extends xn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xo extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new I,v=new I,C=new I;for(let A=0;A<e.length;A+=3)f(e[A+0],_),f(e[A+1],v),f(e[A+2],C),l(_,v,C,M)}function l(M,_,v,C){const A=C+1,b=[];for(let R=0;R<=A;R++){b[R]=[];const y=M.clone().lerp(v,R/A),S=_.clone().lerp(v,R/A),L=A-R;for(let U=0;U<=L;U++)U===0&&R===A?b[R][U]=y:b[R][U]=y.clone().lerp(S,U/L)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const S=Math.floor(y/2);y%2===0?(d(b[R][S+1]),d(b[R+1][S]),d(b[R][S])):(d(b[R][S+1]),d(b[R+1][S+1]),d(b[R+1][S]))}}function c(M){const _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const M=new I;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=g(M)/2/Math.PI+.5,C=m(M)/Math.PI+.5;a.push(v,1-C)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],v=a[M+2],C=a[M+4],A=Math.max(_,v,C),b=Math.min(_,v,C);A>.9&&b<.1&&(_<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){const M=new I,_=new I,v=new I,C=new I,A=new et,b=new et,R=new et;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),A.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),C.copy(M).add(_).add(v).divideScalar(3);const L=g(C);x(A,S+0,M,L),x(b,S+2,_,L),x(R,S+4,v,L)}}function x(M,_,v,C){C<0&&M.x===1&&(a[_]=M.x-1),v.x===0&&v.z===0&&(a[_]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.vertices,t.indices,t.radius,t.details)}}class yh extends dc{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new dc().fromJSON(i))}return this}}const Z0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Th(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=tg(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],d=s[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Os(r,a,e,o,l,f,0),a}};function Th(s,t,e,n,i){let r,a;if(i===ug(s,t,e,n)>0)for(r=t;r<e;r+=n)a=fc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=fc(r,s[r],s[r+1],a);return a&&kr(a,a.next)&&(zs(a),a=a.next),a}function Si(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||ye(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(s,t,e,n,i,r,a){if(!s)return;!a&&r&&rg(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?J0(s,n,i,r):$0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),zs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Q0(Si(s),t,e),Os(s,t,e,n,i,r,2)):a===2&&j0(s,t,e,n,i,r):Os(Si(s),t,e,n,i,r,1);break}}}function $0(s){const t=s.prev,e=s,n=s.next;if(ye(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ki(i,o,r,l,a,c,p.x,p.y)&&ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function J0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ye(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,m=wo(f,p,t,e,n),M=wo(x,g,t,e,n);let _=s.prevZ,v=s.nextZ;for(;_&&_.z>=m&&v&&v.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Ki(o,h,l,u,c,d,_.x,_.y)&&ye(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&Ki(o,h,l,u,c,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Ki(o,h,l,u,c,d,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&Ki(o,h,l,u,c,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Q0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!kr(i,r)&&Eh(i,n,n.next,r)&&Fs(i,r)&&Fs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zs(n),zs(n.next),n=s=r),n=n.next}while(n!==s);return Si(n)}function j0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lg(a,o)){let l=wh(a,o);a=Si(a,a.next),l=Si(l,l.next),Os(a,t,e,n,i,r,0),Os(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function tg(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Th(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(og(c));for(i.sort(eg),r=0;r<i.length;r++)e=ng(i[r],e);return e}function eg(s,t){return s.x-t.x}function ng(s,t){const e=ig(s,t);if(!e)return t;const n=wh(e,s);return Si(n,n.next),Si(e,e.next)}function ig(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ki(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Fs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&sg(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function sg(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function rg(s,t,e,n){let i=s;do i.z===0&&(i.z=wo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ag(i)}function ag(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function wo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function og(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ki(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function lg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!cg(s,t)&&(Fs(s,t)&&Fs(t,s)&&hg(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||kr(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function kr(s,t){return s.x===t.x&&s.y===t.y}function Eh(s,t,e,n){const i=Sr(ye(s,t,e)),r=Sr(ye(s,t,n)),a=Sr(ye(e,n,s)),o=Sr(ye(e,n,t));return!!(i!==r&&a!==o||i===0&&Mr(s,e,t)||r===0&&Mr(s,n,t)||a===0&&Mr(e,s,n)||o===0&&Mr(e,t,n))}function Mr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sr(s){return s>0?1:s<0?-1:0}function cg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Fs(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function hg(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function wh(s,t){const e=new bo(s.i,s.x,s.y),n=new bo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fc(s,t,e,n){const i=new bo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ug(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ls{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];pc(t),mc(n,t);let a=t.length;e.forEach(pc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,mc(n,e[l]);const o=Z0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function pc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function mc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class qo extends me{constructor(t=new yh([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:dg;let _,v=!1,C,A,b,R;m&&(_=m.getSpacedPoints(h),v=!0,d=!1,C=m.computeFrenetFrames(h,!1),A=new I,b=new I,R=new I),d||(g=0,f=0,p=0,x=0);const y=o.extractPoints(c);let S=y.shape;const L=y.holes;if(!Ls.isClockWise(S)){S=S.reverse();for(let j=0,ot=L.length;j<ot;j++){const D=L[j];Ls.isClockWise(D)&&(L[j]=D.reverse())}}const N=Ls.triangulateShape(S,L),G=S;for(let j=0,ot=L.length;j<ot;j++){const D=L[j];S=S.concat(D)}function q(j,ot,D){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ot,D)}const B=S.length,K=N.length;function H(j,ot,D){let Ut,nt,wt;const ht=j.x-ot.x,zt=j.y-ot.y,St=D.x-j.x,P=D.y-j.y,T=ht*ht+zt*zt,k=ht*P-zt*St;if(Math.abs(k)>Number.EPSILON){const Z=Math.sqrt(T),tt=Math.sqrt(St*St+P*P),$=ot.x-zt/Z,Rt=ot.y+ht/Z,ft=D.x-P/tt,yt=D.y+St/tt,jt=((ft-$)*P-(yt-Rt)*St)/(ht*P-zt*St);Ut=$+ht*jt-j.x,nt=Rt+zt*jt-j.y;const at=Ut*Ut+nt*nt;if(at<=2)return new et(Ut,nt);wt=Math.sqrt(at/2)}else{let Z=!1;ht>Number.EPSILON?St>Number.EPSILON&&(Z=!0):ht<-Number.EPSILON?St<-Number.EPSILON&&(Z=!0):Math.sign(zt)===Math.sign(P)&&(Z=!0),Z?(Ut=-zt,nt=ht,wt=Math.sqrt(T)):(Ut=ht,nt=zt,wt=Math.sqrt(T/2))}return new et(Ut/wt,nt/wt)}const it=[];for(let j=0,ot=G.length,D=ot-1,Ut=j+1;j<ot;j++,D++,Ut++)D===ot&&(D=0),Ut===ot&&(Ut=0),it[j]=H(G[j],G[D],G[Ut]);const ut=[];let _t,Dt=it.concat();for(let j=0,ot=L.length;j<ot;j++){const D=L[j];_t=[];for(let Ut=0,nt=D.length,wt=nt-1,ht=Ut+1;Ut<nt;Ut++,wt++,ht++)wt===nt&&(wt=0),ht===nt&&(ht=0),_t[Ut]=H(D[Ut],D[wt],D[ht]);ut.push(_t),Dt=Dt.concat(_t)}for(let j=0;j<g;j++){const ot=j/g,D=f*Math.cos(ot*Math.PI/2),Ut=p*Math.sin(ot*Math.PI/2)+x;for(let nt=0,wt=G.length;nt<wt;nt++){const ht=q(G[nt],it[nt],Ut);ct(ht.x,ht.y,-D)}for(let nt=0,wt=L.length;nt<wt;nt++){const ht=L[nt];_t=ut[nt];for(let zt=0,St=ht.length;zt<St;zt++){const P=q(ht[zt],_t[zt],Ut);ct(P.x,P.y,-D)}}}const Jt=p+x;for(let j=0;j<B;j++){const ot=d?q(S[j],Dt[j],Jt):S[j];v?(b.copy(C.normals[0]).multiplyScalar(ot.x),A.copy(C.binormals[0]).multiplyScalar(ot.y),R.copy(_[0]).add(b).add(A),ct(R.x,R.y,R.z)):ct(ot.x,ot.y,0)}for(let j=1;j<=h;j++)for(let ot=0;ot<B;ot++){const D=d?q(S[ot],Dt[ot],Jt):S[ot];v?(b.copy(C.normals[j]).multiplyScalar(D.x),A.copy(C.binormals[j]).multiplyScalar(D.y),R.copy(_[j]).add(b).add(A),ct(R.x,R.y,R.z)):ct(D.x,D.y,u/h*j)}for(let j=g-1;j>=0;j--){const ot=j/g,D=f*Math.cos(ot*Math.PI/2),Ut=p*Math.sin(ot*Math.PI/2)+x;for(let nt=0,wt=G.length;nt<wt;nt++){const ht=q(G[nt],it[nt],Ut);ct(ht.x,ht.y,u+D)}for(let nt=0,wt=L.length;nt<wt;nt++){const ht=L[nt];_t=ut[nt];for(let zt=0,St=ht.length;zt<St;zt++){const P=q(ht[zt],_t[zt],Ut);v?ct(P.x,P.y+_[h-1].y,_[h-1].x+D):ct(P.x,P.y,u+D)}}}X(),st();function X(){const j=i.length/3;if(d){let ot=0,D=B*ot;for(let Ut=0;Ut<K;Ut++){const nt=N[Ut];Ot(nt[2]+D,nt[1]+D,nt[0]+D)}ot=h+g*2,D=B*ot;for(let Ut=0;Ut<K;Ut++){const nt=N[Ut];Ot(nt[0]+D,nt[1]+D,nt[2]+D)}}else{for(let ot=0;ot<K;ot++){const D=N[ot];Ot(D[2],D[1],D[0])}for(let ot=0;ot<K;ot++){const D=N[ot];Ot(D[0]+B*h,D[1]+B*h,D[2]+B*h)}}n.addGroup(j,i.length/3-j,0)}function st(){const j=i.length/3;let ot=0;Et(G,ot),ot+=G.length;for(let D=0,Ut=L.length;D<Ut;D++){const nt=L[D];Et(nt,ot),ot+=nt.length}n.addGroup(j,i.length/3-j,1)}function Et(j,ot){let D=j.length;for(;--D>=0;){const Ut=D;let nt=D-1;nt<0&&(nt=j.length-1);for(let wt=0,ht=h+g*2;wt<ht;wt++){const zt=B*wt,St=B*(wt+1),P=ot+Ut+zt,T=ot+nt+zt,k=ot+nt+St,Z=ot+Ut+St;Gt(P,T,k,Z)}}}function ct(j,ot,D){l.push(j),l.push(ot),l.push(D)}function Ot(j,ot,D){kt(j),kt(ot),kt(D);const Ut=i.length/3,nt=M.generateTopUV(n,i,Ut-3,Ut-2,Ut-1);ie(nt[0]),ie(nt[1]),ie(nt[2])}function Gt(j,ot,D,Ut){kt(j),kt(ot),kt(Ut),kt(ot),kt(D),kt(Ut);const nt=i.length/3,wt=M.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);ie(wt[0]),ie(wt[1]),ie(wt[3]),ie(wt[1]),ie(wt[2]),ie(wt[3])}function kt(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function ie(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Eo[i.type]().fromJSON(i)),new qo(n,t.options)}}const dg={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(d,1-p),new et(x,1-m)]:[new et(o,1-l),new et(h,1-u),new et(f,1-p),new et(g,1-m)]}};function fg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Yo extends Xo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class Hr extends me{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new I,p=new et;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const M=m+g,_=M,v=M+n+1,C=M+n+2,A=M+1;o.push(_,v,A),o.push(v,C,A)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ko extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const M=[],_=m/n;let v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(i+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+A*r)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+v,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const _=h[m][M+1],v=h[m][M],C=h[m+1][M],A=h[m+1][M+1];(m!==0||a>0)&&f.push(_,v,A),(m!==n-1||l<Math.PI)&&f.push(v,C,A)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pg extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class se extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hs extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mg extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ea=new Wt,gc=new I,vc=new I;class Zo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(gc),vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vc),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gg extends Zo{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Lr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class xc extends Hs{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const _c=new Wt,ys=new I,wa=new I;class vg extends Zo{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(ys),wa.copy(n.position),wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wa),n.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),_c.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c)}}class bh extends Hs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xg extends Zo{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mc extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new xg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _g extends Hs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Mg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Sc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Sc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);const Ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Sg=new Bo(-1,1,1,-1,0,1);class yg extends me{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const Tg=new yg;class $o{constructor(t){this._mesh=new mt(Tg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Sg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ch extends cs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Us.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $o(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class yc extends cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Eg extends cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class wg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ch(Ah),this.copyPass.material.blending=Nn,this.clock=new Mg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yc!==void 0&&(a instanceof yc?n=!0:a instanceof Eg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bg extends cs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const Ag={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rs extends cs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,a,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new dn(r,a,{type:On});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new dn(r,a,{type:On});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Ag;this.highPassUniforms=Us.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ah;this.copyUniforms=Us.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new $t,this.fsQuad=new $o(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}rs.BlurDirectionX=new et(1,0);rs.BlurDirectionY=new et(0,1);const Cg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Rg extends cs{constructor(){super();const t=Cg;this.uniforms=Us.clone(t.uniforms),this.material=new pg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $o(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const J=84,Ft=12,bs=J*Ft,le=bs+6,he=9,mn=[{t:0,name:"PURSUIT",min:15,max:25},{t:15,name:"AGGRESSIVE",min:25,max:45},{t:30,name:"EXTREME",min:45,max:80},{t:60,name:"NIGHTMARE",min:80,max:120},{t:90,name:"CATASTROPHIC",min:120,max:150},{t:120,name:"IMPOSSIBLE",min:150,max:200}],Tc=240,Qi={SEDAN:{r:2.1,mass:1,health:55,accel:11.5,top:41,turn:2.05,w:2.3,h:1.35,l:5},INTERCEPTOR:{r:2,mass:1,health:50,accel:14,top:48,turn:2.15,w:2.3,h:1.15,l:5.2},SUV:{r:2.4,mass:1.8,health:115,accel:9,top:36,turn:1.75,w:2.7,h:1.9,l:5.6},SUPER:{r:2,mass:1,health:45,accel:16,top:56,turn:2.3,w:2.4,h:1,l:5},TRUCK:{r:3,mass:3.2,health:210,accel:7.5,top:32,turn:1.45,w:3.2,h:2.6,l:8}},Pg={SEDAN:130,INTERCEPTOR:45,SUV:42,SUPER:20,TRUCK:12},ze={accel:12,nitroAccel:20,brake:26,reverseAccel:8,drag:.004,nitroDrag:.00372,rolling:1.2,grip:7.5,driftGrip:1.35,driftHoldGrip:2.4,driftEnter:4,driftScrub:.3,kickGain:.25,powerSlideGrip:.5,powerSlideGain:2.8,gripBreakRate:10,gripRecoverRate:3.4,driftYawBoost:.7,driftNitroRate:3.2,offroadGrip:3.2,r:2.15,health:100,nitroMax:100,nitroDrain:24,nitroRegen:7.5,nearMissNitro:12,wreckNitro:22},As=["CHASE","HOOD","CINEMATIC","TOP"],Ec={CHASE:{dist:9,height:3.6,look:7,fov:64,shakeMul:1},HOOD:{dist:-.5,height:1.5,look:12,fov:72,shakeMul:1.25},CINEMATIC:{dist:13,height:2.2,look:9,fov:58,shakeMul:1.1},TOP:{dist:2,height:16,look:2,fov:55,shakeMul:.6}},ba={quality:2,adaptive:!0,density:200,shake:70,reducedFlash:!1,musicVol:80,sfxVol:90,engineVol:75,minimap:!0,showFps:!1},Lg=[{scale:.62,bloom:!1,particles:.4,streaks:!1,shadows:!1},{scale:.8,bloom:!0,particles:.6,streaks:!0,shadows:!0},{scale:1,bloom:!0,particles:1,streaks:!0,shadows:!0},{scale:1,bloom:!0,particles:1.3,streaks:!0,shadows:!0}],wc=2,Ig=20,Dg=4,Ug=6.5,bc=3,Ng=9,gn={sideOffset:2.55,alignWindow:1.35,executeSpeedBoost:2.5,playerSpinTime:1.15,playerYawKick:.85,counterAssist:.65},Bs={knockMul:1.55,burstTime:1.6},Is={damage:14,shredTime:9,gripMul:.52,topMul:.66,life:26},ei={ringStart:16,ringMin:7.5,triggerSpeed:10.5,escapeSpeed:13,units:8,slowSpeed:16.5},Fe={deployHeat:3,firstT:26,interval:[26,40],units:3,layers:2,layerGap:55,speedMul:.62,squeezeDist:70,squeezeMul:.45,spread:6.4,spawnMin:190,spawnMax:280},Og={blindDelay:1.6},Aa={decay:.97,maxNodes:512,weight:.85},Wi={threshold:17,duration:.045,scale:.1},Dn={pinnedSpeed:3,pinnedCars:6,pinnedRadius:12,pinnedTime:2.2,holdSeconds:6,ringRadius:15},Oe={count:56,cruiseMin:10,cruiseMax:17,lane:3.4,panicRadius:13,panicSpeed:16,turnChance:.32,respawnDist:560,spawnMin:140,spawnMax:480,nearMissSpeed:18,hitDamage:.5,wreckLife:10},Ca={count:3,flipDist:15,respawnT:40},Fg={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uDrift:{value:0},uAmount:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uDrift;
    uniform float uAmount;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // chromatic aberration: grows toward edges + with speed/drift
      float ca = (0.0016 + 0.0045 * uSpeed + 0.0035 * uDrift) * uAmount;
      vec2 off = c * ca * (1.0 + r2 * 2.0);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - off).b;

      // vignette (soft, never crushes the whole frame)
      float vig = 1.0 - r2 * 0.82;
      col *= clamp(vig, 0.0, 1.0);

      // film grain (animated)
      float n = hash(uv * vec2(1920.0, 1080.0) + fract(uTime) * 100.0);
      col += (n - 0.5) * (0.035 + 0.02 * uDrift) * uAmount;

      // subtle scanlines
      float sl = 0.955 + 0.045 * sin(uv.y * 900.0);
      col *= mix(1.0, sl, 0.5 * uAmount);

      // synthwave grade: cool shadows, gentle lift
      col = mix(col, col * vec3(0.97, 1.0, 1.06), 0.6);
      col += vec3(0.004, 0.001, 0.010) * uAmount;

      gl_FragColor = vec4(col, 1.0);
    }`};class zg{constructor(t){E(this,"renderer");E(this,"scene");E(this,"camera");E(this,"composer");E(this,"bloom");E(this,"grade");E(this,"renderScale",1);E(this,"targetScale",1);E(this,"adaptiveOn",!0);E(this,"bloomOn",!0);E(this,"w",1);E(this,"h",1);this.renderer=new L0({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ve,this.renderer.toneMapping=Ro,this.renderer.toneMappingExposure=1.22,this.scene=new fh,this.scene.background=new Mt(263434),this.scene.fog=new Ho(658719,.0042),this.camera=new qe(64,1,.3,2200),this.camera.position.set(0,6,-12);const e=new mg(1713220,395280,1.75);this.scene.add(e);const n=new _g(1843760,1.05);this.scene.add(n);const i=new Mc(4019360,1.05);i.position.set(80,160,60),this.scene.add(i);const r=new Mc(2373214,.5);r.position.set(-70,40,-90),this.scene.add(r),this.composer=new wg(this.renderer),this.composer.addPass(new bg(this.scene,this.camera)),this.bloom=new rs(new et(1,1),.9,.55,.55),this.composer.addPass(this.bloom),this.composer.addPass(new Rg),this.grade=new Ch(Fg),this.grade.renderToScreen=!0,this.composer.addPass(this.grade)}setQuality(t){const e=Lg[Math.max(0,Math.min(3,t))];this.targetScale=e.scale,this.renderScale=e.scale,this.bloomOn=e.bloom,this.bloom.enabled=e.bloom,this.bloom.strength=t===0?0:t===1?.85:t===2?1.05:1.2,this.bloom.radius=t===3?.65:.55;const n=t===0?.7:t===3?1:.85;this.grade.uniforms.uAmount.value=n,this.resize(this.w,this.h)}setAdaptive(t){this.adaptiveOn=t,t||(this.renderScale=this.targetScale,this.resize(this.w,this.h))}resize(t,e){this.w=t,this.h=e;const n=Math.min(window.devicePixelRatio||1,2),i=Math.max(320,Math.floor(t*n*this.renderScale)),r=Math.max(240,Math.floor(e*n*this.renderScale));this.renderer.setSize(i,r,!1),this.composer.setPixelRatio(1),this.composer.setSize(i,r),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}autoScale(t){return this.adaptiveOn?t>20&&this.renderScale>.55?(this.renderScale=Math.max(.55,this.renderScale-.08),this.resize(this.w,this.h),"down"):t<13.5&&this.renderScale<this.targetScale?(this.renderScale=Math.min(this.targetScale,this.renderScale+.04),this.resize(this.w,this.h),"up"):null:null}setPostFX(t,e,n){const i=this.grade.uniforms;i.uTime.value=t,i.uSpeed.value=e,i.uDrift.value=n}render(){this.composer.render()}}function Ao(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new me;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Ac(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);const p=Ac(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ac(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new xe(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const Ra=Math.PI*2;function Tt(s,t,e){return s<t?t:s>e?e:s}function we(s){return Tt(s,0,1)}function Bg(s,t,e){return s+(t-s)*e}function di(s,t,e,n){return Bg(s,t,1-Math.exp(-e*n))}function rt(s,t){return s+Math.random()*(t-s)}function Ce(s,t){return Math.floor(rt(s,t+1))}function Pa(s){return s[Math.floor(Math.random()*s.length)]}function Te(s){return s=s%Ra,s>Math.PI&&(s-=Ra),s<-Math.PI&&(s+=Ra),s}function kg(s,t,e,n){const i=s-e,r=t-n;return i*i+r*r}function Qt(s,t,e,n){return Math.sqrt(kg(s,t,e,n))}function Zn(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function yn(s,t){return Math.atan2(s,t)}function In(s){s<0&&(s=0);const t=Math.floor(s/60),e=s-t*60;return t>0?`${t}:${e<10?"0":""}${e.toFixed(2)}`:e.toFixed(2)}class ks{constructor(t){E(this,"cell");E(this,"cells",new Map);this.cell=t}key(t,e){return(t+4096)*8192+(e+4096)}clear(){this.cells.clear()}insert(t,e){const n=this.cell,i=Math.floor((t.x-e)/n),r=Math.floor((t.x+e)/n),a=Math.floor((t.z-e)/n),o=Math.floor((t.z+e)/n);for(let l=i;l<=r;l++)for(let c=a;c<=o;c++){const h=this.key(l,c);let u=this.cells.get(h);u||(u=[],this.cells.set(h,u)),u.push(t)}}query(t,e,n,i){i.length=0;const r=this.cell,a=Math.floor((t-n)/r),o=Math.floor((t+n)/r),l=Math.floor((e-n)/r),c=Math.floor((e+n)/r);for(let h=a;h<=o;h++)for(let u=l;u<=c;u++){const d=this.cells.get(this.key(h,u));if(d)for(let f=0;f<d.length;f++){const p=d[f];i.indexOf(p)===-1&&i.push(p)}}return i}}class Hg{constructor(){E(this,"n",Ft*2+1);E(this,"half",Ft);E(this,"rand",Math.random)}nodeX(t){return(t%this.n-this.half)*J}nodeZ(t){return(Math.floor(t/this.n)-this.half)*J}nodeIdx(t,e){const n=Math.max(-this.half,Math.min(this.half,t)),i=Math.max(-this.half,Math.min(this.half,e));return(n+this.half)*this.n+(i+this.half)}nearestNode(t,e){return this.nodeIdx(Math.round(t/J),Math.round(e/J))}nextHop(t,e,n){const i=t%this.n-this.half,r=Math.floor(t/this.n)-this.half,a=Math.round(e/J),o=Math.round(n/J);if(i===a&&r===o)return null;let l=null,c=1/0;const h=[[i+1,r],[i-1,r],[i,r+1],[i,r-1]];for(let u=0;u<4;u++){const d=Math.max(-this.half,Math.min(this.half,h[u][0])),f=Math.max(-this.half,Math.min(this.half,h[u][1]));if(d===i&&f===r)continue;const p=d*J,x=f*J,g=(Math.abs(d-a)+Math.abs(f-o))*J,m=Math.hypot(p-e,x-n)*.15,M=this.rand()*6,_=g+m+M;_<c&&(c=_,l={x:p,z:x})}return l}randomNode(){return Math.floor(this.rand()*this.n*this.n)}nodeNear(t,e,n,i){for(let r=0;r<40;r++){const a=this.randomNode(),o=Math.hypot(this.nodeX(a)-t,this.nodeZ(a)-e);if(o>=n&&o<=i)return a}return null}isOnRoad(t,e){const n=Math.round(t/J),i=Math.round(e/J),r=Math.abs(t-n*J),a=Math.abs(e-i*J);return r<=he+1.5||a<=he+1.5}snap(t,e){const n=Math.round(t/J),i=Math.round(e/J),r=Math.abs(t-n*J),a=Math.abs(e-i*J);return r<a?{x:n*J,z:e}:{x:t,z:i*J}}roadHeadingAt(t,e){const n=Math.round(t/J),i=Math.round(e/J),r=Math.abs(t-n*J);return Math.abs(e-i*J)<r?Math.PI/2:0}}class Gg{constructor(){E(this,"group",new ti);E(this,"graph",new Hg);E(this,"ramps",[]);E(this,"barriers",[]);E(this,"coveredZones",[]);E(this,"staticHash");E(this,"barrierHash");E(this,"buildings",[]);E(this,"billboardMats",[]);E(this,"archMats",[]);E(this,"sunMat");E(this,"tunnelLights",[]);E(this,"rainMat");E(this,"rainMesh");E(this,"beaconMesh",null);E(this,"qOut",[]);E(this,"bOut",[]);this.staticHash=new ks(48),this.barrierHash=new ks(24)}build(t,e){t.add(this.group),this.buildEnvironment(t,e),this.buildSky(),this.buildGround(),this.buildRoadMarkings();const n=this.buildBuildings();this.buildSidewalks(),this.buildStreetlights(),this.buildShopSigns(n),this.buildRooftops(n),this.buildParkedCars(),this.buildPerimeter(),this.buildTunnels(),this.buildExpressway(),this.buildArches(),this.buildRamps(),this.buildBarriers(),this.buildRain()}buildEnvironment(t,e){const n=new fh,i=new nn(40,8),r=(c,h,u,d,f,p)=>{const x=new mt(i,new $t({color:c}));x.position.set(h,u,d),x.rotation.y=f,x.scale.setScalar(p),n.add(x)},a=new mt(new Ns(26,32),new $t({color:16726998}));a.position.set(0,26,-120),n.add(a),r(57584,0,34,-90,0,3.2),r(57584,-60,18,-40,.6,2.6),r(16722902,55,22,-20,-.8,2.4),r(11816191,-45,14,60,Math.PI/2,2.2),r(2873087,45,10,70,-Math.PI/2,2),r(3145786,-45,20,0,Math.PI/2,2.5),r(1706502,45,12,0,-Math.PI/2,2),r(2060,0,-20,40,Math.PI,4),r(665648,0,4,110,Math.PI,5);const o=new Mo(e),l=o.fromScene(n,.04).texture;t.environment=l,o.dispose()}buildSky(){const t=new mt(new Ko(1700,24,16),new Ae({side:We,depthWrite:!1,fog:!1,vertexShader:`
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          varying vec3 vDir;
          void main() {
            float h = vDir.y;
            vec3 top = vec3(0.006, 0.008, 0.018);
            vec3 mid = vec3(0.030, 0.026, 0.060);
            vec3 col = mix(mid, top, smoothstep(0.02, 0.55, h));
            // horizon glow bands
            float band = exp(-pow((h - 0.015) * 14.0, 2.0));
            float side = smoothstep(-1.0, 1.0, vDir.x);
            col += vec3(0.16, 0.02, 0.13) * band * (1.0 - side * 0.7);
            col += vec3(0.01, 0.10, 0.13) * band * side;
            if (h < 0.0) col = vec3(0.008, 0.010, 0.016);
            gl_FragColor = vec4(col, 1.0);
          }`}));t.frustumCulled=!1,this.group.add(t),this.sunMat=new $t({color:16722902,fog:!1,transparent:!0,opacity:.85});const e=new ti,n=new mt(new Hr(120,132,64),this.sunMat),i=new mt(new Ns(118,48),new $t({color:5573192,fog:!1,transparent:!0,opacity:.55}));e.add(n,i),e.position.set(-260,110,-1400),e.lookAt(0,60,0),this.group.add(e);const r=700,a=new Float32Array(r*3);for(let c=0;c<r;c++){const h=rt(0,Math.PI*2),u=rt(.25,.95),d=Math.sqrt(1-u*u);a[c*3]=Math.cos(h)*d*1600,a[c*3+1]=u*1600,a[c*3+2]=Math.sin(h)*d*1600}const o=new me;o.setAttribute("position",new xe(a,3));const l=new To(o,new vh({color:10475775,size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8}));l.frustumCulled=!1,this.group.add(l)}buildGround(){const t=new mt(new nn(le*2+40,le*2+40),new se({color:856345,metalness:.82,roughness:.13,envMapIntensity:1.45}));t.rotation.x=-Math.PI/2,t.receiveShadow=!1,this.group.add(t)}buildRoadMarkings(){const t=[],e=[],n=[0,1,1],i=[.05,.38,.45],r=[.55,.1,.48],a=[.6,.75,.8],o=(u,d,f,p,x,g)=>{const m=g?p/2:f/2,M=g?f/2:p/2,_=.045;t.push(u-m,_,d-M,u+m,_,d-M,u+m,_,d+M,u-m,_,d-M,u+m,_,d+M,u-m,_,d+M);for(let v=0;v<6;v++)e.push(x[0],x[1],x[2])},l=J-he*2-2;for(let u=-Ft;u<=Ft;u++)for(let d=-Ft;d<Ft;d++){const f=(d+.5)*J;for(let p=-3;p<=3;p++)o(u*J+p*9.5,f,.55,4.2,n,!0);o(u*J,f+he-.7,.38,l,r,!0),o(u*J,f-he+.7,.38,l,r,!0);for(let p=-3;p<=3;p++)o(u*J,f+p*9.5,.55,4.2,n,!1);o(u*J+he-.7,f,.38,l,r,!1),o(u*J-he+.7,f,.38,l,r,!1);for(let p=-2;p<=2;p++)o(u*J+p*2.4,f+he+1.6,.7,2.6,i,!0),o(u*J+p*2.4,f-he-1.6,.7,2.6,i,!0),o(u*J+he+1.6,f+p*2.4,2.6,.7,i,!1),o(u*J-he-1.6,f+p*2.4,2.6,.7,i,!1)}for(let u=-Ft;u<=Ft;u++)for(let d=-Ft;d<=Ft;d++){const f=u*J,p=d*J;o(f,p,he*2+3,he*2+3,[.008,.02,.028],!0)}for(let u=0;u<140;u++){const d=Ce(-Ft,Ft),f=Ce(-Ft,Ft-1);Math.random()<.5?o(d*J,(f+.5)*J,.55,5,a,!0):o((f+.5)*J,d*J,5,.55,a,!1)}const c=new me;c.setAttribute("position",new ne(t,3)),c.setAttribute("color",new ne(e,3));const h=new mt(c,new $t({vertexColors:!0,side:Ye}));h.frustumCulled=!1,this.group.add(h)}addBuildingBox(t,e,n,i,r,a){this.buildings.push({x:t,z:e,w:n,d:i,h:r});const o=Math.hypot(n,i)/2;this.staticHash.insert({x:t,z:e,aabb:{minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2}},o)}buildBuildings(){const t=new Wt,e=new Ie,n=new I,i=new I,r=new Mt,a=[];for(let M=-Ft;M<Ft;M++)for(let _=-Ft;_<Ft;_++){const v=(M+.5)*J,C=(_+.5)*J,A=Math.hypot(v,C),b=A<300?0:A<620?1:2;if(Zn(M*57+_*131+7)<.07)continue;const y=(J-he*2)/2-3;if(Zn(M*31+_*17+3)<.62){const S=rt(20,y*2-6),L=rt(20,y*2-6),U=b===0?rt(42,128):b===1?rt(24,62):rt(12,34);a.push({x:v,z:C,w:S,d:L,h:U,district:b})}else{const S=[[-1,-1],[1,-1],[-1,1],[1,1]],L=Ce(2,4);for(let U=0;U<L;U++){const[N,G]=S[U],q=rt(11,22),B=rt(11,22),K=b===0?rt(22,66):b===1?rt(16,44):rt(10,26),H=v+N*(q/2+rt(4,10)),it=C+G*(B/2+rt(4,10));a.push({x:H,z:it,w:q,d:B,h:K,district:b})}}}for(;a.length>1400;)a.splice(Math.floor(Math.random()*a.length),1);const o=new bt(1,1,1),l=new se({color:16777215,metalness:.55,roughness:.38,envMapIntensity:.55}),c=new fe(o,l,a.length);c.frustumCulled=!1;const h=[],u=[],d=new nn(1,1),f=new $t({color:16777215}),p=[];for(let M=0;M<a.length;M++){const _=a[M];this.addBuildingBox(_.x,_.z,_.w,_.d,_.h,_.district),n.set(_.x,_.h/2,_.z),i.set(_.w,_.h,_.d),e.identity(),t.compose(n,e,i),c.setMatrixAt(M,t);const v=.5+Zn(M*3.7)*.5;_.district===0?r.setRGB(.055*v,.07*v,.125*v):_.district===1?r.setRGB(.068*v,.055*v,.105*v):r.setRGB(.07*v,.065*v,.09*v),c.setColorAt(M,r);const C=_.w/2,A=_.d/2;_.h/2;const b=_.x-C,R=_.x+C,y=_.z-A,S=_.z+A,L=0,U=_.h,N=[[b,L,y,R,L,y],[R,L,y,R,L,S],[R,L,S,b,L,S],[b,L,S,b,L,y],[b,U,y,R,U,y],[R,U,y,R,U,S],[R,U,S,b,U,S],[b,U,S,b,U,y],[b,L,y,b,U,y],[R,L,y,R,U,y],[R,L,S,R,U,S],[b,L,S,b,U,S]];let G,q,B;const K=(.35+Zn(M*9.1)*.65)*(_.district===0?.9:_.district===1?.6:.35);_.district===0?(G=0*K,q=.9*K,B=1*K):_.district===1?(G=.62*K,q=.22*K,B=1*K):(G=.14*K,q=.34*K,B=1*K);for(const H of N){h.push(H[0],H[1],H[2],H[3],H[4],H[5]);for(let it=0;it<2;it++)u.push(G,q,B)}if(_.h>22&&Zn(M*5.3)<.75){const H=Math.floor((_.h-10)/5),it=[{ry:0,ox:0,oz:_.d/2+.14},{ry:Math.PI,ox:0,oz:-_.d/2-.14},{ry:Math.PI/2,ox:_.w/2+.14,oz:0},{ry:-Math.PI/2,ox:-_.w/2-.14,oz:0}],ut=Ce(0,3),_t=[it[ut],it[(ut+2)%4]];for(const Dt of _t)for(let Jt=0;Jt<H;Jt++){if(Zn(M*13.7+Jt)<.42)continue;const X=8+Jt*5,st=Math.min(_.w,_.d)*rt(.4,.8),Et=Zn(M*7.9+Jt*2.1),ct=Et<.55?new Mt(.05,.28,.34):Et<.85?new Mt(.22,.07,.26):new Mt(.3,.24,.06);p.push({x:_.x+Dt.ox,y:X,z:_.z+Dt.oz,w:st,ry:Dt.ry,c:ct})}}}c.instanceMatrix.needsUpdate=!0,this.group.add(c);const x=new me;x.setAttribute("position",new ne(h,3)),x.setAttribute("color",new ne(u,3));const g=new lc(x,new gh({vertexColors:!0}));g.frustumCulled=!1,this.group.add(g);const m=new fe(d,f,p.length);for(let M=0;M<p.length;M++){const _=p[M];n.set(_.x,_.y,_.z),e.setFromAxisAngle(new I(0,1,0),_.ry),i.set(_.w,.5,1),t.compose(n,e,i),m.setMatrixAt(M,t),m.setColorAt(M,_.c)}return m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,this.group.add(m),this.buildBillboards(a),a}buildBillboards(t){const e=["NO ESCAPE","HEAT INFINITY","RUN.","SECTOR 7","NO WAY OUT","DRIVE OR DIE"],n=["#00f0ff","#ff2bd6","#ffb02b","#b44cff"],i=[];for(let a=0;a<e.length;a++){const o=document.createElement("canvas");o.width=512,o.height=128;const l=o.getContext("2d");l.fillStyle="#030408",l.fillRect(0,0,512,128),l.strokeStyle=n[a%n.length],l.lineWidth=6,l.strokeRect(4,4,504,120),l.font="900 64px Orbitron, Arial Black, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=n[a%n.length],l.shadowColor=n[a%n.length],l.shadowBlur=24,l.fillText(e[a],256,66);const c=new Cs(o);c.colorSpace=Ve,i.push(c)}t.filter(a=>a.h>40).sort(()=>Math.random()-.5).slice(0,18).forEach((a,o)=>{const l=new $t({map:i[o%i.length],transparent:!0,opacity:.95});this.billboardMats.push(l);const c=new mt(new nn(16,4),l),h=Ce(0,3);h===0?c.position.set(a.x,a.h*.72,a.z+a.d/2+.3):h===1?(c.position.set(a.x,a.h*.72,a.z-a.d/2-.3),c.rotation.y=Math.PI):h===2?(c.position.set(a.x+a.w/2+.3,a.h*.72,a.z),c.rotation.y=Math.PI/2):(c.position.set(a.x-a.w/2-.3,a.h*.72,a.z),c.rotation.y=-Math.PI/2),this.group.add(c)})}buildSidewalks(){const t=[],e=(g,m,M,_,v)=>{t.push(g,v,m,M,v,m,M,v,_,g,v,m,M,v,_,g,v,_)};for(let g=-Ft;g<=Ft;g++){const m=g*J;for(const M of[-1,1])e(-bs,m+M*(he+.02),bs,m+M*(he+3.4),.024);for(const M of[-1,1])e(m+M*(he+.02),-bs,m+M*(he+3.4),bs,.031)}const i=new me;i.setAttribute("position",new ne(t,3)),i.computeVertexNormals();const r=new mt(i,new se({color:1053727,metalness:.3,roughness:.55,envMapIntensity:.6}));r.frustumCulled=!1,this.group.add(r);const a=J-he*2-2,o=new bt(.42,.3,a),l=new se({color:1844278,metalness:.3,roughness:.55}),c=(Ft*2+1)*(Ft*2)*2*2,h=new fe(o,l,c),u=new Wt,d=new Ie,f=new I,p=new I(1,1,1);let x=0;for(let g=-Ft;g<=Ft;g++)for(let m=-Ft;m<Ft;m++){const M=(m+.5)*J;for(const _ of[-1,1])f.set(M,.15,g*J+_*(he+.21)),d.setFromAxisAngle(new I(0,1,0),Math.PI/2),u.compose(f,d,p),h.setMatrixAt(x++,u),f.set(g*J+_*(he+.21),.15,M),d.setFromAxisAngle(new I(0,1,0),0),u.compose(f,d,p),h.setMatrixAt(x++,u)}h.count=x,h.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,this.group.add(h)}buildStreetlights(){const t=[];for(let M=-6;M<=6;M++)for(let _=-Ft;_<Ft;_++){const v=(_+.5)*J+rt(-5,5),C=_%2===0?1:-1;Math.hypot(v,M*J)<660&&t.push({x:v,z:M*J+C*(he+1.5),rot:C>0?0:Math.PI}),Math.hypot(M*J,v)<660&&t.push({x:M*J+C*(he+1.5),z:v,rot:C>0?Math.PI/2:-Math.PI/2})}if(t.length===0)return;const n=new xn(.13,.2,5.4,6);n.translate(0,2.7,0);const i=new bt(.16,.12,2);i.translate(0,5.32,-1);const r=Ao([n,i]),a=new se({color:5925008,metalness:.7,roughness:.35,envMapIntensity:1.2}),o=new fe(r,a,t.length),l=new bt(.55,.14,.3),c=new fe(l,new $t({color:16777215}),t.length),h=this.radialTexture("rgba(190,225,255,0.5)","rgba(120,180,255,0)"),u=new nn(6.4,6.4);u.rotateX(-Math.PI/2);const d=new fe(u,new $t({map:h,transparent:!0,opacity:.55,blending:Je,depthWrite:!1}),t.length),f=new Wt,p=new Ie,x=new I,g=new I(1,1,1),m=new Mt;for(let M=0;M<t.length;M++){const _=t[M];p.setFromAxisAngle(new I(0,1,0),_.rot),x.set(_.x,0,_.z),f.compose(x,p,g),o.setMatrixAt(M,f);const v=_.x+Math.sin(_.rot+Math.PI)*1.85,C=_.z+Math.cos(_.rot+Math.PI)*1.85;f.compose(x.set(v,5.28,C),p.identity(),g),c.setMatrixAt(M,f),d.setMatrixAt(M,f.compose(x.set(v,.045,C),p.identity(),g));const A=Math.random()<.5;c.setColorAt(M,m.setRGB(A?2.2:1.1,A?1.9:2,A?1.4:2.6)),d.setColorAt(M,m.setRGB(A?.7:.25,A?.62:.65,A?.5:1))}o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0;for(const M of[d])M.renderOrder=1;for(const M of[o,c,d])M.frustumCulled=!1,this.group.add(M)}radialTexture(t,e){const n=document.createElement("canvas");n.width=n.height=64;const i=n.getContext("2d"),r=i.createRadialGradient(32,32,2,32,32,31);return r.addColorStop(0,t),r.addColorStop(1,e),i.fillStyle=r,i.fillRect(0,0,64,64),new Cs(n)}buildShopSigns(t){const e=t.filter(p=>p.h>13&&p.h<90&&Math.hypot(p.x,p.z)<680&&Math.random()<.16);if(e.length===0)return;const n=document.createElement("canvas");n.width=128,n.height=64;const i=n.getContext("2d");i.fillStyle="#05070c",i.fillRect(0,0,128,64),i.strokeStyle="#ffffff",i.lineWidth=5,i.strokeRect(6,6,116,52),i.fillStyle="#ffffff";for(let p=0;p<3;p++){const x=16+Math.random()*80;i.fillRect(x,16+p*14,20+Math.random()*60,6)}i.fillRect(14,46,100,4);const r=new Cs(n);r.colorSpace=Ve;const a=new nn(3.4,1.5),o=new fe(a,new $t({map:r,transparent:!0,opacity:.96,side:Ye}),e.length),l=new Wt,c=new Ie,h=new I,u=new I(1,1,1),d=new Mt,f=[[.2,1.5,1.7],[1.7,.25,1.2],[1,.5,1.8],[1.8,1.2,.3]];for(let p=0;p<e.length;p++){const x=e[p],g=Ce(0,3);let m=x.x,M=x.z,_=0;const v=rt(4.5,14);g===0?(M+=x.d/2+.16,_=0):g===1?(M-=x.d/2+.16,_=Math.PI):g===2?(m+=x.w/2+.16,_=Math.PI/2):(m-=x.w/2+.16,_=-Math.PI/2),c.setFromAxisAngle(new I(0,1,0),_),h.set(m,v,M),l.compose(h,c,u),o.setMatrixAt(p,l);const C=f[Ce(0,3)];o.setColorAt(p,d.setRGB(C[0],C[1],C[2]))}o.instanceMatrix.needsUpdate=!0,o.frustumCulled=!1,this.group.add(o)}buildRooftops(t){const e=t.filter(r=>r.h>52);if(e.length>0){const r=new bt(.42,.55,.42);this.beaconMesh=new fe(r,new $t({color:new Mt(2.4,.2,.3)}),e.length);const a=new Wt,o=new I,l=new Ie,c=new I(1,1,1);for(let h=0;h<e.length;h++){const u=e[h];o.set(u.x+rt(-u.w/4,u.w/4),u.h+.3,u.z+rt(-u.d/4,u.d/4)),a.compose(o,l,c),this.beaconMesh.setMatrixAt(h,a)}this.beaconMesh.instanceMatrix.needsUpdate=!0,this.beaconMesh.frustumCulled=!1,this.group.add(this.beaconMesh)}const n=t.filter(r=>r.h>18),i=Math.min(900,n.length*2);if(i>0){const r=new bt(1.7,.85,1.15),a=new fe(r,new se({color:724502,metalness:.4,roughness:.7}),i),o=new Wt,l=new I,c=new Ie,h=new I(1,1,1);for(let u=0;u<i;u++){const d=n[u%n.length];l.set(d.x+rt(-d.w/3,d.w/3),d.h+.42,d.z+rt(-d.d/3,d.d/3)),o.compose(l,c,h),a.setMatrixAt(u,o)}a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,this.group.add(a)}}buildParkedCars(){const e=new bt(1.9,1,4.4);e.translate(0,.62,0);const n=new bt(1.7,.62,2.2);n.translate(0,1.42,-.2);const i=new se({color:16777215,metalness:.55,roughness:.4,envMapIntensity:.8}),r=new fe(e,i,120),a=new fe(n,new se({color:658964,metalness:.2,roughness:.25,envMapIntensity:1.2}),120),o=new Wt,l=new Ie,c=new I,h=new I(1,1,1),u=new Mt;let d=0;for(let f=0;f<120*3&&d<120;f++){const p=Ce(-Ft,Ft),g=(Ce(-Ft,Ft-1)+.5)*J+rt(-24,24),m=Math.random()<.5?1:-1,M=Math.random()<.5;let _,v,C;if(M?(_=g,v=p*J+m*(he-1.9),C=Math.PI/2):(_=p*J+m*(he-1.9),v=g,C=0),Math.hypot(_,v)>700||Math.abs(_)<30&&Math.abs(v)<30)continue;l.setFromAxisAngle(new I(0,1,0),C),c.set(_,0,v),o.compose(c,l,h),r.setMatrixAt(d,o),a.setMatrixAt(d,o);const A=rt(.5,1),b=Math.random();b<.4?u.setRGB(.09*A,.12*A,.19*A):b<.7?u.setRGB(.16*A,.1*A,.14*A):u.setRGB(.1*A,.16*A,.15*A),r.setColorAt(d,u),this.staticHash.insert({x:_,z:v,aabb:{minX:_-(M?1.1:2.3),maxX:_+(M?1.1:2.3),minZ:v-(M?2.3:1.1),maxZ:v+(M?2.3:1.1)}},2.6),d++}r.count=a.count=d,r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0;for(const f of[r,a])f.frustumCulled=!1,this.group.add(f)}buildPerimeter(){const e=new se({color:329485,metalness:.6,roughness:.5}),n=new $t({color:16722762}),i=(r,a,o,l)=>{const c=new mt(new bt(o,14,l),e);c.position.set(r,14/2,a),this.group.add(c);const h=new mt(new bt(o===6?.2:o,.28,l===6?.2:l),n);h.position.set(r,14-.4,a),this.group.add(h),this.staticHash.insert({x:r,z:a,aabb:{minX:r-o/2,maxX:r+o/2,minZ:a-l/2,maxZ:a+l/2}},Math.hypot(o,l)/2)};i(0,le,le*2,6),i(0,-le,le*2,6),i(le,0,6,le*2),i(-le,0,6,le*2)}buildTunnels(){const t=[{x:2.5*J,z:-5*J},{x:-6.5*J,z:7*J}];for(const i of t){const r=J,a=21;this.coveredZones.push({minX:i.x-r/2,maxX:i.x+r/2,minZ:i.z-a/2-1,maxZ:i.z+a/2+1})}const e=new se({color:263691,metalness:.7,roughness:.4}),n=new $t({color:51455});for(const i of t){const r=J,a=21,o=8;for(const c of[-1,1]){const h=new mt(new bt(r,o,1.6),e);h.position.set(i.x,o/2,i.z+c*(a/2)),this.group.add(h),this.staticHash.insert({x:h.position.x,z:h.position.z,aabb:{minX:i.x-r/2,maxX:i.x+r/2,minZ:i.z+c*a/2-.8,maxZ:i.z+c*a/2+.8}},r/2);const u=new mt(new bt(r*.92,.22,.12),n);u.position.set(i.x,4.6,i.z+c*(a/2-.9)),this.group.add(u)}const l=new mt(new bt(r,1.4,a+2),e);l.position.set(i.x,o+.7,i.z),this.group.add(l);for(const c of[-1,1]){const h=new mt(new bt(1.2,o+2,a+2),new se({color:461330,metalness:.6,roughness:.5}));h.position.set(i.x+c*(r/2),(o+2)/2,i.z),this.group.add(h);const u=new mt(new bt(.24,.3,a),new $t({color:c<0?16722762:61695}));u.position.set(i.x+c*(r/2+.1),o,i.z),this.group.add(u)}for(const c of[-.3,.3]){const h=new bh(47328,40,46,1.8);h.position.set(i.x+c*r,5.6,i.z),this.group.add(h),this.tunnelLights.push(h)}}}buildExpressway(){const t=7*J;this.coveredZones.push({minX:-420,maxX:420,minZ:t-10,maxZ:t+10});const e=new se({color:329485,metalness:.65,roughness:.45}),n=new $t({color:16722902}),i=new mt(new bt(840,1.6,18),e);i.position.set(0,10.2,t),this.group.add(i);for(const o of[-1,1]){const l=new mt(new bt(840,.25,.22),n);l.position.set(0,11.1,t+o*9),this.group.add(l)}const r=new se({color:263691,metalness:.5,roughness:.6});for(let o=-400;o<=400;o+=56)for(const l of[-1,1]){const c=new mt(new bt(2.4,10.2,2.4),r);c.position.set(o,5.1,t+l*10.6),this.group.add(c),this.staticHash.insert({x:o,z:t+l*10.6,aabb:{minX:o-1.4,maxX:o+1.4,minZ:t+l*10.6-1.4,maxZ:t+l*10.6+1.4}},3)}const a=new $t({color:61695});for(let o=-400;o<=400;o+=112){const l=new mt(new bt(.3,3,.3),a);l.position.set(o,8.6,t),this.group.add(l)}}buildArches(){const t=new $t({color:61695}),e=new $t({color:16722902}),n=new se({color:329485,metalness:.6,roughness:.5}),i=[];for(let r=0;r<9;r++){const a=Ce(-Ft+2,Ft-2),o=Ce(-Ft+2,Ft-2);i.push([a*J,o*J])}for(let r=0;r<i.length;r++){const[a,o]=i[r],l=r%2===0,c=r%3===0?e:t;this.archMats.push(c);const h=he+2.4,u=(f,p)=>{const x=new mt(new bt(1.1,9,1.1),n);x.position.set(f,4.5,p),this.group.add(x),this.staticHash.insert({x:f,z:p,aabb:{minX:f-.8,maxX:f+.8,minZ:p-.8,maxZ:p+.8}},2);const g=new mt(new bt(.4,1.4,.4),c);g.position.set(f,9.4,p),this.group.add(g)},d=h*2+1;if(l){u(a,o-h),u(a,o+h);const f=new mt(new bt(.5,.5,d),c);f.position.set(a,9.2,o),this.group.add(f)}else{u(a-h,o),u(a+h,o);const f=new mt(new bt(d,.5,.5),c);f.position.set(a,9.2,o),this.group.add(f)}}}buildRamps(){const t=new se({color:658968,metalness:.7,roughness:.35,envMapIntensity:.6}),e=new $t({color:16756779}),n=new Set;for(let i=0;i<12;i++){const r=i%2===0,a=Ce(-Ft,Ft),o=Ce(-Ft,Ft-1),l=`${r?"x":"z"}${a}_${o}`;if(n.has(l))continue;n.add(l);const c=rt(.3,.7),h=17,u=7.5,d=3;let f,p,x,g;r?(f=(o+c)*J,p=a*J,x=1,g=0):(f=a*J,p=(o+c)*J,x=0,g=1);const m=f-x*h/2,M=p-g*h/2,_={x:m,z:M,dx:x,dz:g,len:h,w:u,h:d,minX:Math.min(m,m+x*h)-u/2*Math.abs(g)-(x?0:u/2)*0,maxX:0,minZ:0,maxZ:0},v=m+x*h,C=M+g*h;_.minX=Math.min(m,v)-(x?0:u/2),_.maxX=Math.max(m,v)+(x?0:u/2),_.minZ=Math.min(M,C)-(g?0:u/2),_.maxZ=Math.max(M,C)+(g?0:u/2),this.ramps.push(_);const A=new me,b=u/2,R=[],y=(U,N,G)=>R.push(m+x*U+g*G,N,M+g*U+x*-G);y(0,0,-b),y(0,0,b),y(h,d,b),y(0,0,-b),y(h,d,b),y(h,d,-b),y(h,0,b),y(h,0,-b),y(h,d,-b),y(h,0,b),y(h,d,-b),y(h,d,b),y(0,0,-b),y(h,0,-b),y(h,d,-b),y(0,0,-b),y(h,d,-b),y(0,0,-b),y(0,0,b),y(h,d,b),y(h,0,b),y(0,0,b),y(h,d,b),y(0,0,b),A.setAttribute("position",new ne(R,3)),A.computeVertexNormals();const S=new mt(A,t);this.group.add(S);const L=new mt(new bt(x?h:.24,.16,x?.24:h),e);L.position.set(f+x*h/2,d+.06,p+g*h/2),this.group.add(L)}}buildBarriers(){const t=new bt(6.4,1,.5),e=new se({color:1316900,metalness:.4,roughness:.5,emissive:2759680,emissiveIntensity:.7}),n=new $t({color:16756779}),i=72,r=new fe(t,e,i),a=new fe(new bt(6,.16,.12),n,i),o=new Wt,l=new Ie,c=new I,h=new I(1,1,1);for(let u=0;u<i;u++){const d=u%2===0,f=Ce(-Ft,Ft),p=Ce(-Ft,Ft-1),x=rt(.35,.75),g=Math.random()<.5?1:-1;let m,M,_;d?(m=(p+x)*J,M=f*J+g*(he-1.2),_=Math.PI/2):(m=f*J+g*(he-1.2),M=(p+x)*J,_=0),l.setFromAxisAngle(new I(0,1,0),_),c.set(m,.5,M),o.compose(c,l,h),r.setMatrixAt(u,o),c.set(m,1.05,M),o.compose(c,l,h),a.setMatrixAt(u,o),this.barriers.push({active:!0,x:m,z:M,heading:_,idx:u}),this.barrierHash.insert(this.barriers[u],4)}r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,a.frustumCulled=!1,this.group.add(r,a),this.barrierMeshes=[r,a]}breakBarrier(t){t.active=!1;const e=this.barrierMeshes;if(e){const n=new Wt;n.makeScale(1e-4,1e-4,1e-4),n.setPosition(t.x,-50,t.z);for(const i of e)i.setMatrixAt(t.idx,n),i.instanceMatrix.needsUpdate=!0}}buildRain(){const i=new Float32Array(3720),r=new Float32Array(620*2),a=new Float32Array(620*2);for(let l=0;l<620;l++){const c=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*66,u=Math.cos(c)*h,d=Math.sin(c)*h,f=Math.random();for(let p=0;p<2;p++){const x=(l*2+p)*3;i[x]=u,i[x+1]=0,i[x+2]=d,r[l*2+p]=p,a[l*2+p]=f}}const o=new me;o.setAttribute("position",new xe(i,3)),o.setAttribute("aEnd",new xe(r,1)),o.setAttribute("aSeed",new xe(a,1)),this.rainMat=new Ae({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0}},vertexShader:`
        attribute float aEnd;
        attribute float aSeed;
        uniform float uTime;
        varying float vFade;
        void main() {
          float h = 52.0;
          // fall loop: each drop cycles top -> ground at its own phase
          float yy = h * (1.0 - fract(aSeed + uTime * 0.36));
          float streak = 1.5;
          float slant = 2.6; // slight wind slant
          vec3 p = vec3(position.x - slant * aEnd, yy - aEnd * streak, position.z);
          vFade = clamp(yy / 9.0, 0.05, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        varying float vFade;
        void main() {
          gl_FragColor = vec4(0.42, 0.60, 0.82, 0.30 * vFade);
        }`}),this.rainMesh=new lc(o,this.rainMat),this.rainMesh.frustumCulled=!1,this.rainMesh.renderOrder=3,this.group.add(this.rainMesh)}isCovered(t,e){for(const n of this.coveredZones)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return!0;return!1}resolveCircle(t,e,n,i){i.length=0,this.staticHash.query(t,e,n+1,this.qOut);for(let r=0;r<this.qOut.length&&i.length<4;r++){const a=this.qOut[r].aabb,o=Math.max(a.minX,Math.min(t,a.maxX)),l=Math.max(a.minZ,Math.min(e,a.maxZ));let c=t-o,h=e-l,u=Math.hypot(c,h);if(u>=n)continue;if(u<1e-6){const p=Math.min(t-a.minX,a.maxX-t),x=Math.min(e-a.minZ,a.maxZ-e);p<x?(c=t-a.minX<a.maxX-t?-1:1,h=0,u=.001):(c=0,h=e-a.minZ<a.maxZ-e?-1:1,u=.001)}const d=c/u,f=h/u;i.push({nx:d,nz:f,pen:n-u})}return i}sampleBarrier(t,e,n){this.barrierHash.query(t,e,n+3,this.bOut);for(let i=0;i<this.bOut.length;i++){const r=this.bOut[i];if(r.active&&Math.hypot(r.x-t,r.z-e)<n+2.5)return r}return null}groundHeightAt(t,e){for(let n=0;n<this.ramps.length;n++){const i=this.ramps[n];if(t<i.minX||t>i.maxX||e<i.minZ||e>i.maxZ)continue;const r=t-i.x,a=e-i.z,o=(r*i.dx+a*i.dz)/i.len;return Math.max(0,Math.min(1,o))*i.h}return 0}update(t,e,n=0,i=0){this.rainMesh.position.set(n,0,i),this.rainMat.uniforms.uTime.value=t,this.beaconMesh&&(this.beaconMesh.visible=t%1.5<.14);for(let a=0;a<this.billboardMats.length;a++)if(Zn(a)<.3){const o=.82+.18*Math.sin(t*(7+a)+a*3);this.billboardMats[a].opacity=o}const r=e?.85:.7+.3*Math.sin(t*2.1);for(const a of this.archMats)a.color.setScalar(0).offsetHSL(0,0,0);for(let a=0;a<this.archMats.length;a++){const o=a%3===0?[1,.17,.84]:[0,.94,1];this.archMats[a].color.setRGB(o[0]*r,o[1]*r,o[2]*r)}this.sunMat.opacity=.78+.1*Math.sin(t*.7);for(let a=0;a<this.tunnelLights.length;a++)this.tunnelLights[a].intensity=36+8*Math.sin(t*11+a*2.4)}}const $n=1400,Jn=700,Xi=48,yr=10,Tr=420,Ts=64;class Vg{constructor(t){E(this,"scene");E(this,"rings",[]);E(this,"ringLife",[]);E(this,"ringMax",[]);E(this,"ringSize",[]);E(this,"ringHead",0);E(this,"boomLights",[]);E(this,"boomLife",[]);E(this,"boomHead",0);E(this,"sparkGeo");E(this,"sparkPos");E(this,"sparkCol");E(this,"sparkData",[]);E(this,"sparkCount",0);E(this,"sparkHead",0);E(this,"smokeGeo");E(this,"smokePos");E(this,"smokeCol");E(this,"smokeData",[]);E(this,"smokeCount",0);E(this,"smokeHead",0);E(this,"debrisMesh");E(this,"debrisData",[]);E(this,"debrisHead",0);E(this,"flashMeshes",[]);E(this,"flashLife",[]);E(this,"flashHead",0);E(this,"skidGeo");E(this,"skidPos");E(this,"skidAlpha");E(this,"skidHead",0);E(this,"lastSkid",null);E(this,"streakMesh");E(this,"streakData",[]);E(this,"streakHead",0);E(this,"tmpM4",new Wt);E(this,"tmpQ",new Ie);E(this,"tmpP",new I);E(this,"tmpS",new I);E(this,"up",new I(0,1,0));E(this,"budget",1);E(this,"streaksEnabled",!0);this.scene=t,this.buildSparks(),this.buildSmoke(),this.buildDebris(),this.buildFlashes(),this.buildSkids(),this.buildStreaks(),this.buildShock()}buildSparks(){this.sparkPos=new Float32Array($n*3),this.sparkCol=new Float32Array($n*3),this.sparkGeo=new me,this.sparkGeo.setAttribute("position",new xe(this.sparkPos,3).setUsage(Gn)),this.sparkGeo.setAttribute("color",new xe(this.sparkCol,3).setUsage(Gn));for(let n=0;n<$n;n++)this.sparkData.push({vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.8,b:.4,size:1});const t=new Ae({transparent:!0,depthWrite:!1,blending:Je,uniforms:{px:{value:1}},vertexShader:`
        attribute float psize; attribute vec3 color; varying vec3 vC;
        void main() {
          vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = psize * 220.0 / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.06, d);
          gl_FragColor = vec4(vC, a);
        }`});this.sparkGeo.setAttribute("psize",new xe(new Float32Array($n),1).setUsage(Gn)),this.sparkGeo.setDrawRange(0,0);const e=new To(this.sparkGeo,t);e.frustumCulled=!1,this.scene.add(e)}buildSmoke(){this.smokePos=new Float32Array(Jn*3),this.smokeCol=new Float32Array(Jn*3),this.smokeGeo=new me,this.smokeGeo.setAttribute("position",new xe(this.smokePos,3).setUsage(Gn)),this.smokeGeo.setAttribute("color",new xe(this.smokeCol,3).setUsage(Gn)),this.smokeGeo.setAttribute("psize",new xe(new Float32Array(Jn),1).setUsage(Gn));for(let n=0;n<Jn;n++)this.smokeData.push({vx:0,vy:0,vz:0,life:0,maxLife:1,size:1,white:0});const t=new Ae({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:`
        attribute float psize; attribute vec3 color; varying vec3 vC;
        void main() {
          vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = psize * 320.0 / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.12, d) * 0.34;
          gl_FragColor = vec4(vC, a);
        }`});this.smokeGeo.setDrawRange(0,0);const e=new To(this.smokeGeo,t);e.frustumCulled=!1,this.scene.add(e)}buildDebris(){const t=new bt(.3,.14,.2),e=new se({color:1119260,metalness:.6,roughness:.5,emissive:3348992,emissiveIntensity:.4});this.debrisMesh=new fe(t,e,Xi),this.debrisMesh.frustumCulled=!1,this.debrisMesh.count=Xi,this.debrisMesh.matrixAutoUpdate=!1;for(let n=0;n<Xi;n++)this.debrisData.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,life:0}),this.tmpM4.makeScale(.001,.001,.001),this.tmpM4.setPosition(0,-100,0),this.debrisMesh.setMatrixAt(n,this.tmpM4);this.scene.add(this.debrisMesh)}buildFlashes(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,200,120,0.85)"),n.addColorStop(1,"rgba(255,80,40,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new Cs(t);for(let r=0;r<yr;r++){const a=new mh(new Go({map:i,transparent:!0,blending:Je,depthWrite:!1}));a.visible=!1,this.scene.add(a),this.flashMeshes.push(a),this.flashLife.push(0)}}buildSkids(){this.skidPos=new Float32Array(Tr*6*3),this.skidAlpha=new Float32Array(Tr*6),this.skidGeo=new me,this.skidGeo.setAttribute("position",new xe(this.skidPos,3).setUsage(Gn)),this.skidGeo.setAttribute("alpha",new xe(this.skidAlpha,1).setUsage(Gn));const t=new Ae({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`
        attribute float alpha; varying float vA;
        void main() {
          vA = alpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying float vA;
        void main() { gl_FragColor = vec4(0.02, 0.024, 0.03, vA); }`});this.skidGeo.setDrawRange(0,Tr*6);const e=new mt(this.skidGeo,t);e.frustumCulled=!1,e.renderOrder=2,this.scene.add(e),this.skidMat=t}buildStreaks(){const t=new nn(.07,3.4);t.rotateX(Math.PI/2);const e=new $t({color:6740479,transparent:!0,opacity:.4,blending:Je,depthWrite:!1});this.streakMesh=new fe(t,e,Ts),this.streakMesh.frustumCulled=!1,this.streakMesh.count=0,this.streakMesh.matrixAutoUpdate=!1,this.scene.add(this.streakMesh);for(let n=0;n<Ts;n++)this.streakData.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,life:0})}spawnSpark(t,e,n,i,r,a,o=!0){const l=Math.floor(i*this.budget);for(let c=0;c<l;c++){const h=this.sparkHead;this.sparkHead=(this.sparkHead+1)%$n;const u=this.sparkData[h];u.vx=rt(-1,1)*r,u.vz=rt(-1,1)*r,u.vy=rt(.2,1.4)*a*.5;const d=Math.hypot(u.vx,u.vz);d>.01&&(u.vx=u.vx/d*a*rt(.4,1),u.vz=u.vz/d*a*rt(.4,1)),u.life=u.maxLife=rt(.25,.6),this.sparkPos[h*3]=t,this.sparkPos[h*3+1]=e,this.sparkPos[h*3+2]=n,o?(u.r=1,u.g=rt(.5,.85),u.b=rt(.1,.3)):(u.r=.2,u.g=.7,u.b=1),u.size=rt(.5,1.1)}}spawnSmoke(t,e,n,i,r=!1,a=0){const o=Math.max(1,Math.floor(i*this.budget));for(let l=0;l<o;l++){const c=this.smokeHead;this.smokeHead=(this.smokeHead+1)%Jn;const h=this.smokeData[c];h.vx=rt(-1.2,1.2),h.vz=rt(-1.2,1.2),h.vy=rt(1.2,3),h.life=h.maxLife=rt(.8,1.6),h.size=rt(1.2,2.6),h.white=a,this.smokePos[c*3]=t+rt(-.5,.5),this.smokePos[c*3+1]=e,this.smokePos[c*3+2]=n+rt(-.5,.5)}}spawnDebris(t,e,n,i,r){const a=Math.floor(i*this.budget);for(let o=0;o<a;o++){const l=this.debrisHead;this.debrisHead=(this.debrisHead+1)%Xi;const c=this.debrisData[l];c.x=t,c.y=e+.3,c.z=n;const h=rt(0,Math.PI*2),u=r*rt(.3,.8);c.vx=Math.cos(h)*u,c.vz=Math.sin(h)*u,c.vy=rt(3,8),c.rx=rt(0,6),c.ry=rt(0,6),c.life=rt(1.4,2.4)}}buildShock(){const t=new Hr(.92,1,40);t.rotateX(-Math.PI/2);for(let e=0;e<7;e++){const n=new mt(t,new $t({color:16761469,transparent:!0,opacity:0,blending:Je,depthWrite:!1,side:Ye}));n.visible=!1,n.frustumCulled=!1,this.scene.add(n),this.rings.push(n),this.ringLife.push(0),this.ringMax.push(1),this.ringSize.push(12)}for(let e=0;e<3;e++){const n=new bh(16752720,0,60,1.6);n.visible=!1,this.scene.add(n),this.boomLights.push(n),this.boomLife.push(0)}}spawnFlash(t,e,n,i){const r=this.flashHead;this.flashHead=(this.flashHead+1)%yr;const a=this.flashMeshes[r];a.position.set(t,e,n),a.scale.setScalar(i),a.material.opacity=1,a.visible=!0,this.flashLife[r]=.16}explosion(t,e,n,i=!1){this.spawnSpark(t,e+.6,n,i?120:70,6,i?20:15,!0),this.spawnSmoke(t,e+.8,n,i?22:14,!1,.1),this.spawnFlash(t,e+.7,n,i?18:13),this.spawnDebris(t,e,n,i?18:9,i?13:8);const r=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const a=this.rings[r];a.position.set(t,.25,n),a.scale.setScalar(.4),a.visible=!0,a.material.opacity=i?.9:.65,this.ringLife[r]=i?.85:.55,this.ringMax[r]=i?.85:.55,this.ringSize[r]=i?17:12;const o=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const l=this.boomLights[o];l.position.set(t,e+1.5,n),l.intensity=i?320:160,l.distance=i?70:48,l.visible=!0,this.boomLife[o]=.5}addSkid(t,e,n,i,r,a){const o=this.lastSkid;if(o){const l=Math.hypot(t-o.lx,e-o.lz);if(l>.35&&l<8)for(let c=0;c<2;c++){const h=c===0?o.lx:o.rx,u=c===0?o.lz:o.rz,d=c===0?t:n,f=c===0?e:i,p=d-h,x=f-u,g=Math.hypot(p,x)||1,m=.17+Math.min(1,r)*.12,M=-x/g*m,_=p/g*m,v=this.skidHead;this.skidHead=(this.skidHead+1)%Tr;const C=v*18,A=.065,b=this.skidPos;b[C]=h-M,b[C+1]=A,b[C+2]=u-_,b[C+3]=h+M,b[C+4]=A,b[C+5]=u+_,b[C+6]=d+M,b[C+7]=A,b[C+8]=f+_,b[C+9]=h-M,b[C+10]=A,b[C+11]=u-_,b[C+12]=d+M,b[C+13]=A,b[C+14]=f+_,b[C+15]=d-M,b[C+16]=A,b[C+17]=f-_;const R=Math.min(.8,r*.4),y=v*6;for(let S=0;S<6;S++)this.skidAlpha[y+S]=R;this.skidBirth=this.skidBirth||[]}}this.lastSkid={lx:t,lz:e,rx:n,rz:i}}endSkid(){this.lastSkid=null}spawnStreak(t,e,n,i,r,a,o=.22){if(!this.streaksEnabled)return;const l=this.streakHead;this.streakHead=(this.streakHead+1)%Ts;const c=this.streakData[l];c.x=t,c.y=e,c.z=n,c.vx=i,c.vy=r,c.vz=a,c.life=o}update(t,e){let n=0;for(let l=0;l<$n;l++){const c=this.sparkData[l];if(c.life<=0){this.sparkPos[l*3+1]=-1e3;continue}c.life-=t,c.vy-=14*t,this.sparkPos[l*3]+=c.vx*t,this.sparkPos[l*3+1]+=c.vy*t,this.sparkPos[l*3+2]+=c.vz*t,this.sparkPos[l*3+1]<.05&&(this.sparkPos[l*3+1]=.05,c.vy*=-.35,c.vx*=.6,c.vz*=.6);const h=Math.max(0,c.life/c.maxLife);this.sparkCol[l*3]=c.r*h,this.sparkCol[l*3+1]=c.g*h,this.sparkCol[l*3+2]=c.b*h,this.sparkGeo.attributes.psize.array[l]=c.size*h,n++}this.sparkGeo.setDrawRange(0,n>0?$n:0),n>0&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0,this.sparkGeo.attributes.psize.needsUpdate=!0);let i=0;for(let l=0;l<Jn;l++){const c=this.smokeData[l];if(c.life<=0){this.smokePos[l*3+1]=-1e3;continue}c.life-=t,this.smokePos[l*3]+=c.vx*t,this.smokePos[l*3+1]+=c.vy*t,this.smokePos[l*3+2]+=c.vz*t;const h=Math.max(0,c.life/c.maxLife),u=c.white;this.smokeCol[l*3]=(.16+u*.44)*h+.03,this.smokeCol[l*3+1]=(.17+u*.46)*h+.03,this.smokeCol[l*3+2]=(.2+u*.44)*h+.035,this.smokeGeo.attributes.psize.array[l]=c.size*(1.4-h*.7),i++}this.smokeGeo.setDrawRange(0,i>0?Jn:0),i>0&&(this.smokeGeo.attributes.position.needsUpdate=!0,this.smokeGeo.attributes.color.needsUpdate=!0,this.smokeGeo.attributes.psize.needsUpdate=!0);for(let l=0;l<Xi;l++){const c=this.debrisData[l];c.life<=0||(c.life-=t,c.vy-=16*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.rx+=t*9,c.ry+=t*7,c.y<.1&&(c.y=.1,c.vy*=-.4,c.vx*=.7,c.vz*=.7),this.tmpQ.setFromEuler(new rn(c.rx,c.ry,0)),this.tmpP.set(c.x,c.y,c.z),this.tmpS.setScalar(c.life>0?1:.001),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.debrisMesh.setMatrixAt(l,this.tmpM4))}this.debrisMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<yr;l++)if(this.flashLife[l]>0){this.flashLife[l]-=t;const c=this.flashMeshes[l];c.material.opacity=Math.max(0,this.flashLife[l]/.16),this.flashLife[l]<=0&&(c.visible=!1)}for(let l=0;l<this.rings.length;l++){if(this.ringLife[l]<=0)continue;this.ringLife[l]-=t;const c=this.rings[l],h=this.ringMax[l],u=1-Math.max(0,this.ringLife[l])/h;c.scale.setScalar(.4+u*this.ringSize[l]),c.material.opacity=Math.max(0,this.ringLife[l]/h)*.7,this.ringLife[l]<=0&&(c.visible=!1)}for(let l=0;l<this.boomLights.length;l++){if(this.boomLife[l]<=0)continue;this.boomLife[l]-=t;const c=this.boomLights[l];c.intensity*=Math.exp(-7*t),(this.boomLife[l]<=0||c.intensity<1)&&(c.visible=!1,c.intensity=0,this.boomLife[l]=0)}const r=this.skidMat;r&&(r.uniforms.uTime.value=e);let a=!1;for(let l=0;l<this.skidAlpha.length;l++)this.skidAlpha[l]>0&&(this.skidAlpha[l]-=t*.045,a=!0);a&&(this.skidGeo.attributes.alpha.needsUpdate=!0),this.skidGeo.attributes.position.needsUpdate=!0;let o=0;for(let l=0;l<Ts;l++){const c=this.streakData[l];if(c.life<=0)continue;c.life-=t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t;const h=Math.atan2(c.vx,c.vz);this.tmpQ.setFromAxisAngle(this.up,h),this.tmpP.set(c.x,c.y,c.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.streakMesh.setMatrixAt(o,this.tmpM4),o++}this.streakMesh.count=o,o>0&&(this.streakMesh.instanceMatrix.needsUpdate=!0)}clear(){for(let t=0;t<$n;t++)this.sparkData[t].life=0;for(let t=0;t<Jn;t++)this.smokeData[t].life=0;for(let t=0;t<Xi;t++)this.debrisData[t].life=0;for(let t=0;t<yr;t++)this.flashLife[t]=0,this.flashMeshes[t].visible=!1;for(let t=0;t<Ts;t++)this.streakData[t].life=0;for(let t=0;t<this.rings.length;t++)this.ringLife[t]=0,this.rings[t].visible=!1;for(let t=0;t<this.boomLights.length;t++)this.boomLife[t]=0,this.boomLights[t].visible=!1,this.boomLights[t].intensity=0;for(let t=0;t<this.skidAlpha.length;t++)this.skidAlpha[t]=0;this.skidGeo.attributes.alpha.needsUpdate=!0,this.lastSkid=null}}const Wg=new Mt(1318195),Xg=new Mt(1119258),qg=new Mt(2.6,.25,.45),Yg=new Mt(.35,.95,3.2),Kg=new Mt(.1,.12,.16),Zg=[new Mt(1127228),new Mt(2761024),new Mt(2237740),new Mt(4535842),new Mt(1714756),new Mt(3807780)],$g=new Mt(10134445),Jg=new Mt(1316378),Qg=new Mt(.55,.09,.12),jg=new Mt(2,.18,.22),tv=new Mt(.06,.05,.05),ev=new Mt(1.15,1.3,1.5),nv=new Mt(.06,.07,.09),iv={SEDAN:[.42,.19],INTERCEPTOR:[.42,.19],SUV:[.56,.22],SUPER:[.42,.18],TRUCK:[.62,.26]};function fi(s,t,e,n,i,r,a,o,l){const c=new bt(s,t,e),h=c.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=a,u[d*3+1]=o,u[d*3+2]=l;return c.setAttribute("color",new xe(u,3)),c.translate(n,i,r),c}class sv{constructor(t){E(this,"bodies",new Map);E(this,"cabins",new Map);E(this,"bars",new Map);E(this,"pushes",new Map);E(this,"bands",new Map);E(this,"lights",new Map);E(this,"wheelsMesh");E(this,"freeSlots",new Map);E(this,"lastSyncT",0);E(this,"tmpE",new rn(0,0,0,"YXZ"));E(this,"drones");E(this,"shadows");E(this,"shadowM4",new Wt);E(this,"tmpM4",new Wt);E(this,"tmpQ",new Ie);E(this,"tmpP",new I);E(this,"tmpS",new I(1,1,1));E(this,"tmpQ2",new Ie);E(this,"up",new I(0,1,0));E(this,"flat",new I(0,0,1));E(this,"playerGroup");E(this,"pWheels",[]);E(this,"pHeadSpots",[]);E(this,"pBrakeMat");E(this,"pHeadMat");E(this,"pStripMat");E(this,"pNitroMat");E(this,"pUnderMat");E(this,"pBrakeGlow");E(this,"pFlames",[]);E(this,"heliGroup");E(this,"heliRotor");E(this,"heliTailRotor");E(this,"heliStrip");E(this,"heliSpot");E(this,"heliCone");E(this,"heliLightOn",!1);E(this,"spikeMesh");E(this,"freeSpikeSlots",[]);E(this,"spikeQ",new Ie);E(this,"civBody");E(this,"civCabin");E(this,"civTail");E(this,"civWheelSpin",0);this.buildPolice(t),this.buildDrones(t),this.buildShadows(t),this.buildSpikes(t),this.buildTraffic(t),this.playerGroup=this.buildPlayer(t),this.heliGroup=this.buildHeli(t)}buildPolice(t){const e=["SEDAN","INTERCEPTOR","SUV","SUPER","TRUCK"],n=new se({color:16777215,metalness:.7,roughness:.32,envMapIntensity:.7}),i=new se({color:3818326,metalness:.35,roughness:.5,emissive:1712691,emissiveIntensity:.5}),r=new $t({color:16777215}),a=new $t({color:16777215,vertexColors:!0}),o=new se({color:658708,metalness:.8,roughness:.45}),l=new $t({color:16777215});for(const u of e){const d=Qi[u],f=Pg[u],p=.42,x=new bt(d.w,d.h*.72,d.l);x.translate(0,d.h*.36+p,0);const g=new fe(x,n.clone(),f),m=new bt(d.w*.82,d.h*.45,d.l*.4);m.translate(0,d.h*.72+d.h*.225+p,0);const M=new fe(m,i,f),_=new bt(d.w*.9,.16,.42);_.translate(0,d.h*1.17+.08+p,d.l*.12);const v=new fe(_,r,f),C=new bt(d.w*.68,.34,.24);C.translate(0,d.h*.34+p,d.l/2+.1);const A=new fe(C,o,f),b=new bt(d.w+.07,.1,d.l*.52);b.translate(0,d.h*.42+p,-d.l*.06);const R=new fe(b,l,f);g.instanceColor=new Yi(new Float32Array(f*3),3),R.instanceColor=new Yi(new Float32Array(f*3),3);const y=Ao([fi(.44,.13,.08,-d.w*.34,d.h*.46+.42,d.l/2+.02,1.7,1.62,1.35),fi(.44,.13,.08,d.w*.34,d.h*.46+.42,d.l/2+.02,1.7,1.62,1.35),fi(.3,.1,.06,-d.w*.34,d.h*.46+.42,-d.l/2-.02,1.9,.18,.25),fi(.3,.1,.06,d.w*.34,d.h*.46+.42,-d.l/2-.02,1.9,.18,.25)]),S=new fe(y,a,f);S.frustumCulled=!1,S.matrixAutoUpdate=!1,t.add(S),this.lights.set(u,S);for(const U of[g,M,v,A,R])U.frustumCulled=!1,U.matrixAutoUpdate=!1,t.add(U);this.bodies.set(u,g),this.cabins.set(u,M),this.bars.set(u,v),this.pushes.set(u,A),this.bands.set(u,R);const L=[];for(let U=0;U<f;U++)L.push(U);this.freeSlots.set(u,L)}const c=new xn(1,1,1,9);c.rotateZ(Math.PI/2);const h=new se({color:6318716,metalness:.75,roughness:.42,envMapIntensity:1.25,emissive:1712176,emissiveIntensity:.55});this.wheelsMesh=new fe(c,h,1100),this.wheelsMesh.frustumCulled=!1,this.wheelsMesh.count=0,this.wheelsMesh.matrixAutoUpdate=!1,t.add(this.wheelsMesh)}allocSlot(t){const e=this.freeSlots.get(t);return e.length===0?-1:e.pop()}freeSlot(t,e){this.freeSlots.get(t).push(e)}buildSpikes(t){const n=[];n.push(fi(1,.035,18,0,.02,0,.16,.14,.2));for(let a=0;a<15;a++){const o=-8.4+a*1.2,l=a%2===0?-.3:.3;n.push(fi(.1,.17,.1,l,.1,o,2.4,1.5,.25)),n.push(fi(.07,.1,.07,-l,.06,o+.45,1.6,1.1,.2))}const i=Ao(n),r=new $t({vertexColors:!0});this.spikeMesh=new fe(i,r,8),this.spikeMesh.frustumCulled=!1,this.spikeMesh.matrixAutoUpdate=!1,this.spikeMesh.count=0,t.add(this.spikeMesh);for(let a=0;a<8;a++)this.freeSpikeSlots.push(a)}allocSpikeSlot(){return this.freeSpikeSlots.length===0?-1:this.freeSpikeSlots.pop()}freeSpikeSlot(t){t>=0&&t<8&&!this.freeSpikeSlots.includes(t)&&this.freeSpikeSlots.push(t)}syncSpikes(t){let e=0;for(const n of t)!n.active||e>=8||(this.spikeQ.setFromAxisAngle(this.up,n.heading===0?0:Math.PI/2),this.tmpP.set(n.x,0,n.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.spikeQ,this.tmpS),this.spikeMesh.setMatrixAt(e++,this.tmpM4));this.spikeMesh.count=e,this.spikeMesh.instanceMatrix.needsUpdate=!0}syncPolice(t,e,n,i=0,r=0){const a=new Map;for(const c of this.bodies.keys())a.set(c,0);const o=Math.min(.1,Math.max(0,e-this.lastSyncT));this.lastSyncT=e;let l=0;for(const c of t){if(!c.active||c.state==="GONE")continue;const h=this.bodies.get(c.type),u=this.cabins.get(c.type),d=this.bars.get(c.type),f=this.pushes.get(c.type),p=this.bands.get(c.type),x=this.lights.get(c.type),g=a.get(c.type);if(g>=h.instanceMatrix.count)continue;if(a.set(c.type,g+1),c.hidden){const v=this.tmpM4.makeScale(1e-4,1e-4,1e-4);h.setMatrixAt(g,v),u.setMatrixAt(g,v),d.setMatrixAt(g,v),f.setMatrixAt(g,v),p.setMatrixAt(g,v),x.setMatrixAt(g,v);continue}const m=c.state==="WRECK",M=m?.16:0;this.tmpQ.setFromAxisAngle(this.up,c.heading),this.tmpQ2.setFromAxisAngle(this.flat,M),this.tmpQ.multiply(this.tmpQ2),this.tmpP.set(c.x,c.y,c.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),h.setMatrixAt(g,this.tmpM4),u.setMatrixAt(g,this.tmpM4),d.setMatrixAt(g,this.tmpM4),f.setMatrixAt(g,this.tmpM4),p.setMatrixAt(g,this.tmpM4),x.setMatrixAt(g,m?this.tmpM4.makeScale(1e-4,1e-4,1e-4):this.tmpM4);const _=Math.hypot(c.x-i,c.z-r);if(!m&&_<175&&l<1096){const[v,C]=iv[c.type],A=Qi[c.type].w/2+.02;c.wheelSpin+=c.speed/v*o;const b=Math.sin(c.heading),R=Math.cos(c.heading);let y=0;if(_<70){let S=c.targetHeading-c.heading;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;y=Math.max(-.55,Math.min(.55,S))}for(let S=0;S<4;S++){const L=S<2,U=S%2===0?-A:A,N=L?1.66:-1.66,G=c.x+b*N+R*U,q=c.z+R*N-b*U;this.tmpE.set(c.wheelSpin,c.heading+(L?y:0),0),this.tmpQ.setFromEuler(this.tmpE),this.tmpP.set(G,c.y+v,q),this.tmpS.set(C*2,v,v),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.wheelsMesh.setMatrixAt(l++,this.tmpM4)}}if(m)h.setColorAt(g,Xg),d.setColorAt(g,Kg),p.setColorAt(g,nv);else{h.setColorAt(g,Wg);const C=Math.sin(e*(n?2.2:7)+c.flashPhase)>0;d.setColorAt(g,C?qg:Yg),p.setColorAt(g,ev)}}this.wheelsMesh.count=l,this.wheelsMesh.instanceMatrix.needsUpdate=!0;for(const[c,h]of this.bodies){const u=this.cabins.get(c),d=this.bars.get(c),f=this.pushes.get(c),p=this.bands.get(c),x=this.lights.get(c),g=a.get(c);h.count=g,u.count=g,d.count=g,f.count=g,p.count=g,x.count=g,h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),d.instanceColor&&(d.instanceColor.needsUpdate=!0),p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}buildTraffic(t){const n=new se({color:16777215,metalness:.55,roughness:.42,envMapIntensity:.55}),i=new se({color:790552,metalness:.4,roughness:.5,emissive:658966,emissiveIntensity:.6}),r=new bt(2,.95,4.4);r.translate(0,.62,0),this.civBody=new fe(r,n,64);const a=new bt(1.72,.6,2.1);a.translate(0,1.38,-.15),this.civCabin=new fe(a,i,64);const o=new bt(1.5,.09,.05);o.translate(0,.72,-2.21),this.civTail=new fe(o,new $t({color:16777215}),64),this.civBody.instanceColor=new Yi(new Float32Array(64*3),3),this.civTail.instanceColor=new Yi(new Float32Array(64*3),3);for(const l of[this.civBody,this.civCabin,this.civTail])l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.count=0,t.add(l)}syncTraffic(t,e=0,n=0,i=.05){const r=Zg;let a=0,o=this.wheelsMesh.count;for(const l of t){if(!l.active||a>=64)continue;this.tmpQ.setFromAxisAngle(this.up,l.heading),this.tmpP.set(l.x,0,l.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.civBody.setMatrixAt(a,this.tmpM4),this.civCabin.setMatrixAt(a,this.tmpM4),l.wrecked?this.civTail.setMatrixAt(a,this.tmpM4.makeScale(1e-4,1e-4,1e-4)):this.civTail.setMatrixAt(a,this.tmpM4),this.civBody.setColorAt(a,l.wrecked?Jg:l.undercover?$g:r[l.colorIdx]),this.civTail.setColorAt(a,l.wrecked?tv:l.brake||l.panic>.5?jg:Qg);const c=Math.hypot(l.x-e,l.z-n);if(!l.wrecked&&c<140&&o<1090){this.civWheelSpin+=l.speed/.36*i;const h=Math.sin(l.heading),u=Math.cos(l.heading),d=1.02;for(let f=0;f<4;f++){const p=f<2,x=f%2===0?-d:d,g=p?1.45:-1.45,m=l.x+h*g+u*x,M=l.z+u*g-h*x;this.tmpE.set(this.civWheelSpin,l.heading,0),this.tmpQ.setFromEuler(this.tmpE),this.tmpP.set(m,.36,M),this.tmpS.set(.34,.36,.36),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.wheelsMesh.setMatrixAt(o++,this.tmpM4)}}a++}this.civBody.count=a,this.civCabin.count=a,this.civTail.count=a,this.civBody.instanceMatrix.needsUpdate=!0,this.civCabin.instanceMatrix.needsUpdate=!0,this.civTail.instanceMatrix.needsUpdate=!0,this.civBody.instanceColor&&(this.civBody.instanceColor.needsUpdate=!0),this.civTail.instanceColor&&(this.civTail.instanceColor.needsUpdate=!0),this.wheelsMesh.count=o,this.wheelsMesh.instanceMatrix.needsUpdate=!0}buildDrones(t){const e=new Yo(.85,0),n=new se({color:1706512,emissive:16722762,emissiveIntensity:2.2,metalness:.8,roughness:.3});this.drones=new fe(e,n,14),this.drones.frustumCulled=!1,this.drones.count=0,this.drones.matrixAutoUpdate=!1,t.add(this.drones)}syncDrones(t){let e=0;for(const n of t)n.active&&(this.tmpQ.setFromAxisAngle(this.up,Math.atan2(n.vx,n.vz)),this.tmpQ2.setFromAxisAngle(new I(1,0,0),.6),this.tmpQ.multiply(this.tmpQ2),this.tmpP.set(n.x,n.y,n.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.drones.setMatrixAt(e,this.tmpM4),e++);this.drones.count=e,this.drones.instanceMatrix.needsUpdate=!0}buildShadows(t){const e=new Ns(1,12);e.rotateX(-Math.PI/2);const n=new $t({color:0,transparent:!0,opacity:.5,depthWrite:!1});this.shadows=new fe(e,n,300),this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadows.matrixAutoUpdate=!1,t.add(this.shadows)}syncShadows(t){let e=0;for(const n of t)if(this.tmpM4.makeScale(n.s,1,n.s),this.tmpM4.setPosition(n.x,.06,n.z),this.shadows.setMatrixAt(e,this.tmpM4),e++,e>=300)break;this.shadows.count=e,this.shadows.instanceMatrix.needsUpdate=!0}buildPlayer(t){const e=new ti;this.pStripMat=new $t({color:61695});const n=new se({color:1713206,metalness:.85,roughness:.26,envMapIntensity:1.6}),i=new se({color:461070,metalness:.6,roughness:.55}),r=new yh;r.moveTo(-2.5,.16),r.lineTo(2.3,.16),r.lineTo(2.5,.26),r.lineTo(1.2,.55),r.lineTo(.5,.98),r.lineTo(-.6,1.06),r.lineTo(-1.8,.9),r.lineTo(-2.5,.84),r.closePath();const a=new qo(r,{depth:2.2,bevelEnabled:!1});a.rotateY(-Math.PI/2),a.translate(1.1,0,0);const o=new mt(a,n);e.add(o);const l=new se({color:330258,metalness:1,roughness:.08,envMapIntensity:1.8}),c=new mt(new bt(1.78,.34,1.35),l);c.position.set(0,.94,-.32),e.add(c);const h=new mt(new bt(2.16,.07,.5),i);h.position.set(0,.16,2.32),e.add(h);const u=new mt(new bt(2,.2,.5),i);u.position.set(0,.22,-2.3),e.add(u);for(const R of[-1,0,1]){const y=new mt(new bt(.06,.16,.46),i);y.position.set(R*.55,.22,-2.3),e.add(y)}for(const R of[-1,1]){const y=new mt(new bt(.14,.11,3.1),i);y.position.set(R*1.13,.17,-.05),e.add(y);const S=new mt(new bt(.05,.05,2.9),this.pStripMat);S.position.set(R*1.16,.2,-.05),e.add(S);const L=new mt(new bt(.24,.16,1.15),n);L.position.set(R*1.08,.62,-1.6),e.add(L);const U=new mt(new bt(.26,.08,.12),i);U.position.set(R*1.22,.86,.55),e.add(U)}const d=new mt(new bt(.52,.08,.85),i);d.position.set(0,.52,1.35),e.add(d);for(const R of[-1,1]){const y=new mt(new bt(.08,.3,.16),i);y.position.set(R*.72,.86,-2.12),e.add(y);const S=new mt(new bt(.03,.17,.5),i);S.position.set(R*1.03,1.05,-2.12),e.add(S)}const f=new mt(new bt(2.1,.06,.44),i);f.position.set(0,1.04,-2.12),f.rotation.x=-.13,e.add(f);for(const R of[-1,1]){const y=new mt(new bt(.06,.09,4.4),this.pStripMat);y.position.set(R*1.11,.44,0),e.add(y)}const p=new mt(new bt(2,.07,.06),this.pStripMat);p.position.set(0,.4,2.5),e.add(p),this.pHeadMat=new se({color:1054752,emissive:13626111,emissiveIntensity:1.8});for(const R of[-1,1]){const y=new mt(new bt(.58,.09,.06),this.pHeadMat);y.position.set(R*.74,.5,2.49),e.add(y)}this.pBrakeMat=new se({color:2229770,emissive:16722762,emissiveIntensity:.7});const x=new mt(new bt(2.06,.11,.07),this.pBrakeMat);x.position.set(0,.62,-2.53),e.add(x);for(const R of[-1,1]){const y=new mt(new bt(.06,.09,.9),this.pBrakeMat);y.position.set(R*1.11,.56,-2),e.add(y)}{const R=document.createElement("canvas");R.width=R.height=64;const y=R.getContext("2d"),S=y.createRadialGradient(32,32,2,32,32,30);S.addColorStop(0,"rgba(255,90,110,0.9)"),S.addColorStop(1,"rgba(255,20,60,0)"),y.fillStyle=S,y.fillRect(0,0,64,64);const L=new Cs(R);this.pBrakeGlow=new mh(new Go({map:L,transparent:!0,blending:Je,depthWrite:!1,opacity:0})),this.pBrakeGlow.position.set(0,.6,-2.7),this.pBrakeGlow.scale.set(3.2,1.4,1),e.add(this.pBrakeGlow)}this.pUnderMat=new $t({color:61695,transparent:!0,opacity:.22,depthWrite:!1,blending:Je});const g=new mt(new nn(2.9,5.7),this.pUnderMat);g.rotation.x=-Math.PI/2,g.position.y=.07,e.add(g);const m=new xn(.46,.46,.34,14);m.rotateZ(Math.PI/2);const M=new se({color:2830396,metalness:.4,roughness:.7,envMapIntensity:1.1}),_=new se({color:7174802,metalness:.95,roughness:.25,envMapIntensity:1.5}),v=new $t({color:51455}),C=[[-1.06,1.72],[1.06,1.72],[-1.06,-1.66],[1.06,-1.66]];for(const[R,y]of C){const S=new mt(m,M);S.position.set(R,.46,y);const L=new mt(new xn(.3,.3,.44,10),_);L.rotation.z=Math.PI/2,S.add(L);const U=new mt(new xn(.08,.08,.56,8),v);U.rotation.z=Math.PI/2,S.add(U),e.add(S),this.pWheels.push(S)}const A=new se({color:657936,emissive:16747563,emissiveIntensity:.5,metalness:.9,roughness:.3});for(const R of[-1,1]){const y=new mt(new xn(.1,.12,.3,10),A);y.rotation.x=Math.PI/2,y.position.set(R*.58,.28,-2.5),e.add(y)}this.pHeadSpots=[];for(const R of[-1,1]){const y=new xc(12575999,75,85,.46,.62,1.25);y.position.set(R*.55,.52,2.3);const S=new Se;S.position.set(R*.9,.05,26),e.add(S),y.target=S,e.add(y),this.pHeadSpots.push(y);const L=new xn(.22,2.5,16,10,1,!0);L.rotateX(-Math.PI/2),L.translate(0,0,8);const U=new mt(L,new $t({color:8373503,transparent:!0,opacity:.038,blending:Je,depthWrite:!1,side:Ye}));U.position.set(R*.55,.52,2.2),e.add(U)}this.pNitroMat=new $t({color:6743807,transparent:!0,opacity:.9,blending:Je,depthWrite:!1});const b=new Or(.2,1.7,8);b.rotateX(Math.PI/2),b.translate(0,0,.95);for(const R of[-1,1]){const y=new mt(b,this.pNitroMat);y.position.set(R*.58,.28,-2.55),y.rotation.y=Math.PI,y.visible=!1,e.add(y),this.pFlames.push(y)}return t.add(e),e}syncPlayer(t,e,n,i,r,a,o,l,c,h,u,d){this.playerGroup.position.set(t,e,n),this.tmpQ.setFromAxisAngle(this.up,i),this.tmpQ2.setFromAxisAngle(new I(0,0,1),r),this.tmpQ.multiply(this.tmpQ2),this.tmpQ2.setFromAxisAngle(new I(1,0,0),a),this.tmpQ.multiply(this.tmpQ2),this.playerGroup.quaternion.copy(this.tmpQ);for(let g=0;g<this.pWheels.length;g++){const m=this.pWheels[g];m.rotation.order="YXZ",m.rotation.y=g<2?l:0,m.rotation.x=o}this.pBrakeMat.emissiveIntensity=c?3.6:.7;const f=this.pBrakeGlow.material,p=c?.5:0;f.opacity+=(p-f.opacity)*.35,this.pBrakeGlow.visible=f.opacity>.02,this.pHeadMat.emissiveIntensity=1.6+.25*Math.sin(u*30);const x=.14+.05*Math.sin(u*8)+d*.08;this.pUnderMat.opacity=Math.min(.34,x),this.pUnderMat.color.setRGB(0/255+d*.9,240/255*(1-d*.55),255/255*(1-d*.45));for(const g of this.pFlames)if(g.visible=h,h){const m=.8+Math.random()*.5;g.scale.set(m,m,m*(1.1+.4*Math.sin(u*40)))}}buildHeli(t){const e=new ti,n=new se({color:659228,metalness:.7,roughness:.35,emissive:1054760,emissiveIntensity:.5}),i=new mt(new bt(2.6,1.8,5.4),n);e.add(i);const r=new mt(new bt(2,1.2,1.6),n);r.position.set(0,-.1,3.2),e.add(r);const a=new mt(new bt(.5,.5,4.4),n);a.position.set(0,.2,-4.4),e.add(a),this.heliStrip=new mt(new bt(2.7,.18,.5),new $t({color:new Mt(2.4,.25,.4)})),this.heliStrip.position.set(0,1,0),e.add(this.heliStrip),this.heliRotor=new mt(new bt(11,.06,1.1),new $t({color:2766160})),this.heliRotor.position.y=1.15,e.add(this.heliRotor),this.heliTailRotor=new mt(new bt(.06,2.2,.3),new $t({color:2766160})),this.heliTailRotor.position.set(.35,.2,-6.5),e.add(this.heliTailRotor),this.heliSpot=new xc(12572927,260,60,.42,.55,1.5),this.heliSpot.position.set(0,-.5,0);const o=new Se;o.position.set(0,-20,0),e.add(o),this.heliSpot.target=o,e.add(this.heliSpot);const l=new Or(6.5,20,16,1,!0);return l.translate(0,-10,0),this.heliCone=new mt(l,new $t({color:10469631,transparent:!0,opacity:.06,blending:Je,depthWrite:!1,side:Ye})),this.heliCone.position.y=-.6,e.add(this.heliCone),this.heliGroup=e,this.heliGroup.visible=!1,t.add(e),e}syncHeli(t,e,n){if(!t||!t.active){this.heliGroup.visible=!1;return}this.heliGroup.visible=!0,this.heliGroup.position.set(t.x,t.y,t.z),this.heliGroup.rotation.y=Math.atan2(this.heliGroup.position.x-t.tx,this.heliGroup.position.z-t.tz),this.heliGroup.rotation.z=Math.sin(e*.9)*.06,this.heliRotor.rotation.y=e*26,this.heliTailRotor.rotation.x=e*30;const i=n?.6+.4*Math.sin(e*3):Math.sin(e*9)>0?1:.15;this.heliStrip.visible=i>.3,this.heliCone.material.opacity=.05+.02*Math.sin(e*1.4),this.heliLightOn=!0}}class rv{constructor(t){E(this,"canvas");E(this,"ctx");E(this,"bg");E(this,"view",230);this.canvas=t,this.ctx=t.getContext("2d"),this.bg=document.createElement("canvas"),this.renderBg()}renderBg(){const t=this.canvas.width,e=this.bg.getContext("2d");e.clearRect(0,0,t,t),e.fillStyle="rgba(3,5,10,0.85)",e.fillRect(0,0,t,t)}draw(t,e,n,i,r,a,o,l){const c=this.ctx,h=this.canvas.width,u=h/(this.view*2);c.clearRect(0,0,h,h),c.save(),c.beginPath(),c.arc(h/2,h/2,h/2-2,0,Math.PI*2),c.clip();const d=v=>(v-t)*u+h/2,f=v=>(v-e)*u+h/2;c.strokeStyle="rgba(0,240,255,0.35)",c.lineWidth=Math.max(2,18*u),c.beginPath();const p=Math.max(-Ft,Math.floor((t-this.view)/J)),x=Math.min(Ft,Math.ceil((t+this.view)/J)),g=Math.max(-Ft,Math.floor((e-this.view)/J)),m=Math.min(Ft,Math.ceil((e+this.view)/J));for(let v=p;v<=x;v++)c.moveTo(d(v*J),f(g*J)),c.lineTo(d(v*J),f(m*J));for(let v=g;v<=m;v++)c.moveTo(d(p*J),f(v*J)),c.lineTo(d(x*J),f(v*J));c.stroke(),c.fillStyle="rgba(140,160,190,0.4)";for(const v of o){if(!v.active)continue;const C=d(v.x),A=f(v.z);C<-6||C>h+6||A<-6||A>h+6||c.fillRect(C-1.2,A-1.2,2.4,2.4)}c.strokeStyle="rgba(255,160,43,0.4)",c.lineWidth=1.2,c.beginPath();for(const v of i){if(!v.active||v.state!=="DRIVE"||v.hidden||v.role!=="INTERCEPT"&&v.role!=="ROLLBLOCK")continue;const C=d(v.x),A=f(v.z),b=d(v.targetX),R=f(v.targetZ);C<-30||C>h+30||A<-30||A>h+30||(c.moveTo(C,A),c.lineTo(b,R))}c.stroke();for(const v of i){if(!v.active||v.hidden||v.state==="GONE")continue;const C=d(v.x),A=f(v.z);if(C<-10||C>h+10||A<-10||A>h+10)continue;if(v.state==="WRECK"){c.fillStyle="rgba(90,90,100,0.5)",c.fillRect(C-2,A-2,4,4);continue}const b=Math.sin(l*8+v.flashPhase)>0;c.fillStyle=b?"#ff2b4a":"#2b6bff",c.beginPath(),c.arc(C,A,2.6,0,Math.PI*2),c.fill()}c.fillStyle="#ff5560";for(const v of a){if(!v.active)continue;const C=d(v.x),A=f(v.z);c.fillRect(C-1.5,A-1.5,3,3)}if(r&&r.active){const v=d(r.x),C=f(r.z);c.fillStyle="#ff2bd6",c.beginPath(),c.moveTo(v,C-5),c.lineTo(v+4.5,C+3.5),c.lineTo(v-4.5,C+3.5),c.closePath(),c.fill()}const M=h/2,_=h/2;c.save(),c.translate(M,_),c.rotate(n),c.fillStyle="#00f0ff",c.shadowColor="#00f0ff",c.shadowBlur=6,c.beginPath(),c.moveTo(0,-7),c.lineTo(5,6),c.lineTo(0,3),c.lineTo(-5,6),c.closePath(),c.fill(),c.restore(),c.restore(),c.strokeStyle="rgba(0,240,255,0.5)",c.lineWidth=1.5,c.beginPath(),c.arc(h/2,h/2,h/2-1,0,Math.PI*2),c.stroke()}}class av{constructor(){E(this,"x",0);E(this,"z",0);E(this,"y",0);E(this,"vx",0);E(this,"vz",0);E(this,"vy",0);E(this,"airborne",!1);E(this,"heading",0);E(this,"speed",0);E(this,"vF",0);E(this,"vL",0);E(this,"slip",0);E(this,"offroad",!1);E(this,"spinT",0);E(this,"pitSide",0);E(this,"tireShredT",0);E(this,"driftAngle",0);E(this,"drifting",!1);E(this,"driftT",0);E(this,"driftMeters",0);E(this,"driftNitroPool",0);E(this,"grip",ze.grip);E(this,"steerSmooth",0);E(this,"prevHandbrake",0);E(this,"health",ze.health);E(this,"nitro",ze.nitroMax);E(this,"r",ze.r);E(this,"nitroActive",!1);E(this,"braking",!1);E(this,"reversing",!1);E(this,"gear",1);E(this,"rpm",0);E(this,"wheelSpin",0);E(this,"steerAngle",0);E(this,"roll",0);E(this,"pitch",0);E(this,"distance",0);E(this,"maxSpeedSeen",0);E(this,"inThrottle",0);E(this,"inBrake",0);E(this,"inSteer",0);E(this,"inHandbrake",0);E(this,"inNitro",0);E(this,"landedHard",!1);E(this,"sinceHit",0)}reset(t,e,n){this.x=t,this.z=e,this.y=0,this.vx=0,this.vz=0,this.vy=0,this.airborne=!1,this.heading=n,this.speed=this.vF=this.vL=0,this.slip=0,this.driftAngle=0,this.drifting=!1,this.driftT=0,this.driftMeters=0,this.driftNitroPool=0,this.grip=ze.grip,this.steerSmooth=0,this.prevHandbrake=0,this.spinT=0,this.pitSide=0,this.tireShredT=0,this.health=ze.health,this.nitro=ze.nitroMax,this.nitroActive=!1,this.gear=1,this.rpm=0,this.distance=0,this.maxSpeedSeen=0,this.sinceHit=0,this.roll=this.pitch=0}get wrecked(){return this.health<=0}applyDamage(t){t<=0||(t>=1&&(this.sinceHit=0),this.health=Math.max(0,this.health-t))}applyPitSpin(t,e){this.spinT=gn.playerSpinTime,this.pitSide=t,this.heading=Te(this.heading+t*Tt(gn.playerYawKick+e*.012,.4,1.35)),this.vL-=t*Tt(2.5+e*.22,3,9),this.grip=Math.min(this.grip,ze.grip*.22)}update(t,e){const n=ze,i=Math.sin(this.heading),r=Math.cos(this.heading),a=r,o=-i;this.vF=this.vx*i+this.vz*r,this.vL=this.vx*a+this.vz*o,this.speed=Math.hypot(this.vx,this.vz),this.reversing=this.vF<-.5,this.offroad=!e.isOnRoad(this.x,this.z)&&!this.airborne;const c=this.health<25?.6:this.tireShredT>0?Is.topMul:1;this.spinT=Math.max(0,this.spinT-t),this.tireShredT=Math.max(0,this.tireShredT-t),this.sinceHit+=t,this.sinceHit>5&&this.health>0&&this.health<60&&(this.health=Math.min(60,this.health+2.2*t)),this.nitroActive=this.inNitro>.5&&this.nitro>0&&!this.reversing&&this.health>0,this.nitroActive?this.nitro=Math.max(0,this.nitro-n.nitroDrain*t):this.nitro=Math.min(n.nitroMax,this.nitro+n.nitroRegen*t);const h=this.nitroActive?n.nitroAccel:n.accel,u=this.nitroActive?n.nitroDrag:n.drag,d=this.offroad?.62:1;if(this.airborne)this.vF*=1-.02*t;else{this.inThrottle>0&&!this.reversing&&(this.vF+=h*this.inThrottle*d*t,this.drifting&&(this.vF+=n.accel*.3*this.inThrottle*t)),this.inBrake>0&&(this.vF>.5?this.vF-=n.brake*this.inBrake*t:(this.vF-=n.reverseAccel*this.inBrake*t,this.vF=Math.max(this.vF,-14)));const X=this.drifting?.62:1,st=u*this.vF*Math.abs(this.vF)*X+n.rolling*(this.offroad?3:1)*Math.sign(this.vF)*X;this.vF-=st*t,Math.abs(this.vF)<.4&&this.inThrottle===0&&(this.vF=0)}const f=(this.nitroActive?66:52)*c;this.vF=Tt(this.vF,-14,f);const p=Tt(this.inSteer,-1,1),x=Math.abs(p)>Math.abs(this.steerSmooth)?7.5:11;this.steerSmooth+=Tt(p-this.steerSmooth,-x*t,x*t);const g=this.steerSmooth,m=Math.abs(this.vL),M=this.inThrottle>.5&&Math.abs(g)>.42&&this.vF>20&&!this.airborne;let _=n.grip;if(this.inHandbrake>.5?_=n.driftGrip:M&&(_=Math.min(_,n.grip*n.powerSlideGrip)),this.drifting&&(_=Math.min(_,n.driftHoldGrip)),this.offroad&&(_=Math.min(_,n.offroadGrip)),this.airborne&&(_=Math.min(_,.4)),this.spinT>0){const X=this.steerSmooth*this.pitSide<-.12;_=Math.min(_,n.grip*(X?.42:.2)),X&&(this.spinT-=t*gn.counterAssist)}this.tireShredT>0&&(_=Math.min(_,n.grip*Is.gripMul)),!this.drifting&&m>n.driftEnter&&this.speed>9&&(this.drifting=!0),this.drifting&&(m<3.4||this.speed<7||this.vF<2)&&(this.drifting=!1);const v=_<this.grip?n.gripBreakRate:n.gripRecoverRate;if(this.grip+=(_-this.grip)*Math.min(1,v*t),this.inHandbrake>.5&&this.prevHandbrake<=.5&&this.vF>9){const X=Math.sign(g!==0?g:this.vL||1);this.vL+=X*Math.min(7,this.vF*n.kickGain),this.grip=Math.min(this.grip,n.driftGrip*.7)}if(this.prevHandbrake=this.inHandbrake,this.drifting&&this.inThrottle>.4&&this.vF>10){const X=Math.sign(this.vL||g||1);this.vL+=X*n.powerSlideGain*this.inThrottle*t}this.inHandbrake>.5&&Math.abs(g)>.25&&this.vF>7&&(this.vL+=this.vF*1.05*g*t*1.45,this.vF*=1-n.driftScrub*t);const C=Math.exp(-this.grip*t);this.vL*=C;const A=Math.abs(this.vF),R=1+we(m/12)*n.driftYawBoost,y=2.6/(1+A*.05)*R;let S=0;this.airborne?S=g*.7:S=g*y*Tt(A/8,0,1)*Math.sign(this.vF||1),this.heading=Te(this.heading+S*t);const L=this.drifting?.42:Tt(.5-A*.007,.14,.5);this.steerAngle=g*L;const U=Math.sin(this.heading),N=Math.cos(this.heading),G=N,q=-U;if(this.vx=U*this.vF+G*this.vL,this.vz=N*this.vF+q*this.vL,!this.airborne&&this.speed>6){const X=Math.abs(this.driftAngle);if(X>.75){const st=Math.atan2(this.vx,this.vz),Et=Te(st-this.heading)*we((X-.75)/.6);this.heading=Te(this.heading+Tt(Et,-1.2,1.2)*1.1*t),this.vL*=Math.exp(-.9*t)}}if(this.driftAngle=this.speed>4?Math.atan2(this.vL,Math.abs(this.vF)+2):0,this.drifting){this.driftT+=t;const X=Math.abs(this.driftAngle);this.driftMeters+=this.speed*t*(.5+we(X/.6)),this.driftNitroPool+=n.driftNitroRate*t*(.35+we(X/.5))}else this.driftT=0;const B=e.groundHeightAt(this.x,this.z);if(!this.airborne){const X=this.y;this.y=B,X-B>1.2&&A>10&&(this.airborne=!0,this.vy=(X-B)/Math.max(.05,Math.abs(this.vF)*t)*this.vF*.5,this.vy=Tt(this.vy,2,12))}this.airborne&&(this.vy-=22*t,this.y+=this.vy*t,this.y<=B&&(this.y=B,this.landedHard=this.vy<-9,this.airborne=!1,this.vy=0,this.vF*=.96)),this.speed=Math.hypot(this.vx,this.vz),this.slip=we(Math.abs(this.driftAngle)/.85),this.distance+=this.speed*t,this.maxSpeedSeen=Math.max(this.maxSpeedSeen,this.speed);const K=[0,10,21,33,45,68];let H=1;for(let X=1;X<K.length;X++){if(this.vF>=K[X-1]&&this.vF<K[X]){H=X;break}H=5}this.gear=this.reversing?0:H;const it=K[this.gear===0?0:this.gear-1],ut=K[this.gear===0?1:this.gear];this.rpm=Tt((this.vF-it)/Math.max(1,ut-it),0,1),this.wheelSpin+=(this.vF/.46+(this.drifting?9:0))*t;const _t=Tt(-this.vL*.022,-.26,.26),Dt=Tt(_t-g*Tt(this.vF/40,0,1)*.1,-.3,.3),Jt=Tt((this.inBrake>0&&this.vF>2?.05:this.inThrottle>0?-.03:0)+(this.airborne?Tt(this.vy*.012,-.16,.22):0),-.2,.2);this.roll+=(Dt-this.roll)*Math.min(1,8*t),this.pitch+=(Jt-this.pitch)*Math.min(1,6*t),this.x+=this.vx*t,this.z+=this.vz*t}}const ov=36,Cc=54,lv=150,La=[],Rc=[];function cv(s,t,e){if(s.state==="GONE")return;if(s.state==="WRECK"){s.vx*=Math.exp(-2.4*t),s.vz*=Math.exp(-2.4*t),s.heading+=s.wreckSpin*t,s.wreckSpin*=Math.exp(-1.5*t),s.x+=s.vx*t,s.z+=s.vz*t,s.stateT-=t,s.stateT<=0&&(s.state="GONE");return}const n=Math.sin(s.heading),i=Math.cos(s.heading),r=i,a=-n;let o=s.vx*n+s.vz*i,l=s.vx*r+s.vz*a;if(s.state==="STAGGER"){s.stateT-=t;const c=Math.hypot(s.vx,s.vz)>3?yn(s.vx,s.vz):s.heading,h=Te(c-s.heading);s.heading=Te(s.heading+Tt(h,-1,1)*(.9+s.skill)*t),o*=Math.exp(-1.6*t),l*=Math.exp(-1.1*t),(s.stateT<=0||Math.abs(h)<.35&&Math.abs(o)>2)&&(s.state="DRIVE")}else if(s.state==="SPAWN")s.stateT-=t,o+=s.accel*1.4*t,s.stateT<=0&&(s.state="DRIVE");else{const c=Te(s.targetHeading-s.heading),h=Math.abs(c)>.45&&o>16,u=h?2.6-s.skill*.7:5.2;if(l*=Math.exp(-u*t),s.blocked)o*=Math.exp(-6*t);else{const p=s.desiredSpeed-o;p>0?o+=Math.min(s.accel*t,p):o-=Math.min(Qi[s.type].accel*2.2*t,-p),o=Tt(o,-7,s.top)}const d=s.turn*Tt(1.9/(1+Math.abs(o)*.055),.55,1.9),f=s.role==="PIT"&&s.pitPhase==="EXECUTE"?1.35:1;s.heading=Te(s.heading+Tt(c,-d*t*f,d*t*f)),h&&(o*=Math.exp(-.22*t))}s.speed=o,s.vx=n*o+r*l,s.vz=i*o+a*l,s.x+=s.vx*t,s.z+=s.vz*t,s.y=0,s.hitCd-=t,s.pitT-=t,s.ramT-=t,s.holdOffT=Math.max(0,s.holdOffT-t),s.health<s.maxHealth*.35&&(s.smokeT-=t,s.smokeT<=0&&(s.smokeT=.12,s.smokeEmit=!0))}function hv(s,t,e){if(s.state==="GONE"||s.state==="WRECK"||s.state==="STAGGER")return;const{player:n,city:i,graph:r}=t;if(s.role==="PATROL"){if(s.pathT-=t.dt,s.pathT<=0||s.wpReached){const d=r.randomNode();s.targetX=r.nodeX(d),s.targetZ=r.nodeZ(d),s.pathT=4,s.wpReached=!1}en(s,s.targetX,s.targetZ),Pc(s,t,!1);return}if(s.role==="BLOCK"){if(s.hidden)if(Qt(s.x,s.z,n.x,n.z)<85)s.hidden=!1,s.role="INTERCEPT",s.desiredSpeed=s.top;else{s.desiredSpeed=0;return}if(Qt(s.x,s.z,n.x,n.z)>130){s.targetHeading=s.blockHeading,s.desiredSpeed=0,s.blocked=!0;return}s.blocked=!1,s.role="CHASE",s.laneOffset=Qn(s.id);return}const a=Qt(s.x,s.z,n.x,n.z),o=Math.sin(n.heading),l=Math.cos(n.heading),c=l,h=-o;if(s.role==="ROLLBLOCK"){if((s.x-n.x)*o+(s.z-n.z)*l<-9||a>360){s.role="CHASE",s.laneOffset=Qn(s.id);return}const f=a<Fe.squeezeDist;f?s.wallT+=t.dt:s.wallT=Math.max(0,s.wallT-t.dt);const p=Math.max(10,Math.min(s.wallLead,a+34)),x=n.x+o*p+c*s.wallLane,g=n.z+l*p+h*s.wallLane;en(s,x,g);const m=Tt(n.speed*(f?Fe.squeezeMul:Fe.speedMul),6,s.top*.82);s.desiredSpeed=Math.max(m,n.speed*.3),s.pathT=.2;return}if(s.role==="PIT"){uv(s,t,a);return}if(s.role==="BOX"){if(n.speed>ei.escapeSpeed||a>90){s.role="CHASE",s.laneOffset=Qn(s.id);return}const d=Tt(a-4,ei.ringMin,ei.ringStart),f=Math.min(ei.ringStart,d),p=Math.sin(s.slotAngle),x=Math.cos(s.slotAngle),g=n.x+p*f+n.vx*.25,m=n.z+x*f+n.vz*.25;en(s,g,m);const M=yn(n.x-s.x,n.z-s.z);a<f+6&&(s.targetHeading=Te(s.targetHeading*.4+M*.6)),s.desiredSpeed=Tt(n.speed+2.5,2.5,16)*(1+s.skill*.1),s.pathT=.1;return}if(s.role==="RAM"){if(a>260||n.speed>s.top+12){s.role="CHASE",s.laneOffset=Qn(s.id);return}s.ramT<=-3.5&&(s.ramT=Bs.burstTime);const d=s.ramT>0,f=Tt(a/Math.max(12,s.top),.05,1.1),p=s.id%2===0?1:-1,x=n.x+n.vx*f*.35-o*1.2+c*p*.9,g=n.z+n.vz*f*.35-l*1.2+h*p*.9;en(s,x,g),s.desiredSpeed=d?s.top:n.speed+6,s.pathT=.1;return}if(s.role==="INTERCEPT"&&a<Cc*3.2){let d=n.x,f=n.z;if(t.blind&&a>60){d=t.lx,f=t.lz,en(s,d,f),s.desiredSpeed=s.top,s.pathT=.35;return}for(let g=0;g<2;g++){const m=Qt(s.x,s.z,d,f),M=Math.max(6,s.top-n.speed*.4),_=Tt(m/M,.1,3.2);d=n.x+n.vx*_,f=n.z+n.vz*_}en(s,d,f),s.desiredSpeed=s.top*(1+t.aggro*.06);const p=(s.x-n.x)*o+(s.z-n.z)*l,x=(s.x-n.x)*c+(s.z-n.z)*h;t.heat>=2&&p>.5&&p<18&&Math.abs(x)<3.8&&n.speed>14?(s.desiredSpeed=Math.max(6,n.speed*.45),s.pathT=.1):s.pathT=.35,t.heat>=2&&a<ov&&Math.abs(Te(s.heading-n.heading))<.8&&n.speed>8&&(s.role="RAM",s.ramT=Bs.burstTime);return}{if(s.holdOffT>0&&a<Dn.ringRadius+12){const d=s.id*2.399963,f=n.x+Math.sin(d)*Dn.ringRadius,p=n.z+Math.cos(d)*Dn.ringRadius;en(s,f,p),s.desiredSpeed=Tt(Qt(s.x,s.z,f,p)*.8,2,Math.max(10,n.speed+2)),s.pathT=.3;return}if(s.laneT-=t.dt,s.laneT<=0&&(s.laneT=rt(4,9),s.laneOffset=Qn(s.id)),n.speed<8)en(s,n.x+c*s.laneOffset*.5,n.z+h*s.laneOffset*.5),s.desiredSpeed=Tt(a*.6,3,14),s.pathT=.2;else{const d=t.blind&&a>60,f=d?t.lx:n.x,p=d?t.lz:n.z,x=d?0:n.vx,g=d?0:n.vz,m=Tt(a*.55,9,30),M=Tt(m/Math.max(10,n.speed+8),.2,1.4),_=f+x*M+c*s.laneOffset,v=p+g*M+h*s.laneOffset;if(s.targetX=_,s.targetZ=v,a<Cc){en(s,_,v);let C=1;a>200?C=1.22:a>120?C=1.1:a<18&&(C=.98);const A=n.speed*C+(a-m)*.25;s.desiredSpeed=Tt(A,0,s.top)*(1+t.aggro*.05),s.pathT=.4}else Pc(s,t,!0,_,v);a<55&&s.speed>n.speed*.9&&n.speed>6&&(s.type==="INTERCEPTOR"||s.type==="SUPER"||s.skill>.55)&&(s.laneOffset=Qn(s.id+Math.floor(t.time)))}}if(s.state==="DRIVE"&&Math.abs(s.speed)<1.6&&!s.blocked?(s.stuckT+=s.thinkInterval,s.stuckT>1.2&&(s.revT=.8,s.stuckT=0,s.pathT=0)):s.state==="DRIVE"&&(s.stuckT=0),s.revT>0){s.revT-=s.thinkInterval,s.desiredSpeed=-6,s.targetHeading=Te(s.targetHeading+.6);return}const u=Math.abs(Te(s.targetHeading-s.heading));if(u>.5&&Math.abs(s.speed)>14){const d=Qt(s.x,s.z,s.targetX,s.targetZ),f=we(1-d/40);s.desiredSpeed*=1-.55*we((u-.5)/1.1)*(.45+.55*f)}dv(s,t),fv(s,i)}function uv(s,t,e){const n=t.player,i=Math.sin(n.heading),r=Math.cos(n.heading),a=r,o=-i,l=s.pitSide;if(e>lv||s.pitT<-3){s.role="CHASE",s.laneOffset=Qn(s.id),s.pitT=Math.min(s.pitT,-7.5+rt(0,2));return}const c=(s.x-n.x)*i+(s.z-n.z)*r,h=(s.x-n.x)*a+(s.z-n.z)*o,u=Math.abs(h-gn.sideOffset*l);if(s.pitPhase==="APPROACH"){const d=n.x-i*5+a*l*(gn.sideOffset+2.2)+n.vx*.25,f=n.z-r*5+o*l*(gn.sideOffset+2.2)+n.vz*.25;en(s,d,f),s.desiredSpeed=Tt(n.speed+Math.max(3,n.speed*.22),8,s.top),e<22&&u<3.4&&(s.pitPhase="ALIGN")}else if(s.pitPhase==="ALIGN"){const d=n.x+a*l*gn.sideOffset-i*.9,f=n.z+o*l*gn.sideOffset-r*.9;en(s,d,f),Qt(s.x,s.z,d,f)<6&&(s.targetHeading=Te(n.heading+Te(s.targetHeading-n.heading)*.3)),s.desiredSpeed=Tt(n.speed+.8,6,s.top);const p=u<gn.alignWindow&&Math.abs(c+1.4)<3.2,x=Math.abs(s.speed-n.speed)<6,g=Math.abs(Te(s.heading-n.heading))<.85;p&&x&&g&&n.speed>9?(s.pitPhase="EXECUTE",s.pitT=.75):e>30&&(s.pitPhase="APPROACH")}else s.pitPhase==="EXECUTE"&&(s.targetHeading=Te(n.heading-l*.95),s.desiredSpeed=Tt(n.speed+gn.executeSpeedBoost,8,s.top),s.pitT<=0&&(s.pitPhase="DONE",s.role="CHASE",s.laneOffset=Qn(s.id),s.pitT=-7.5))}function Qn(s){const t=s*2654435761%1e3/1e3;return(Math.floor(t*3)-1)*3.4}function en(s,t,e){s.targetHeading=yn(t-s.x,e-s.z),s.targetX=t,s.targetZ=e}function dv(s,t){if(Math.abs(s.speed)<4.5)return;const e=t.neighbors(s.x,s.z,16,Rc);if(e===0)return;const n=Math.sin(s.heading),i=Math.cos(s.heading);let r=0,a=0;for(let o=0;o<e;o++){const l=Rc[o],c=l.x-s.x,h=l.z-s.z,u=Math.hypot(c,h)||1,d=(c*n+h*i)/u;if(d<.2)continue;const p=c*i-h*n>0?-1:1,x=we(d)*(1-we(u/16))*we(1.6-u/10);r+=p*x,d>.75&&u<s.r+l.r+2.5&&a++}r!==0&&(s.targetHeading=Te(s.targetHeading+Tt(r,-.6,.6)*.55)),a>0&&(s.desiredSpeed*=1-.18*a,a>1&&(s.pathT=0))}function fv(s,t){const e=Math.abs(s.speed);if(e<10)return;const n=Tt(6+e*.42,6,26),i=s.heading;let r=0,a=0;for(const o of[-.32,0,.32]){const l=i+o,c=s.x+Math.sin(l)*n,h=s.z+Math.cos(l)*n;if(t.resolveCircle(c,h,1.8,La),La.length>0){const u=La[0],d=yn(u.nx,u.nz),f=o===0?1.6:1;a+=Te(d-i)*f,r=Math.max(r,f)}}r>0&&(s.targetHeading=Te(s.targetHeading+Tt(a,-1.1,1.1)*.4),r>1.2&&(s.desiredSpeed*=.72))}function Pc(s,t,e,n,i){const{graph:r,player:a}=t;s.pathT-=s.thinkInterval;const o=n!==void 0&&i!==void 0;if(s.pathT<=0){s.pathT=.4+Math.random()*.25;const d=r.nearestNode(s.x,s.z),f=o?n:a.x,p=o?i:a.z,x=r.nextHop(d,f,p);x?(s.wpX=x.x,s.wpZ=x.z,s.wpReached=!1):(s.wpX=f,s.wpZ=p,s.wpReached=!0)}!s.wpReached&&Qt(s.x,s.z,s.wpX,s.wpZ)<15&&(s.pathT=0),en(s,s.wpX,s.wpZ);const l=yn(s.wpX-s.x,s.wpZ-s.z),c=Qt(s.x,s.z,s.wpX,s.wpZ);let h=0;if(c<42){const d=yn((o?n:a.x)-s.wpX,(o?i:a.z)-s.wpZ);h=Math.abs(Te(d-l))}const u=Math.max(h,Math.abs(Te(s.targetHeading-s.heading)));s.desiredSpeed=s.top*(e?1:.6)*(u>.55&&c<60?we(1-(u-.55)*.55)*.75+.25:1)}const pv=8;class mv{constructor(t,e){E(this,"police",[]);E(this,"helis",[]);E(this,"drones",[]);E(this,"spikes",[]);E(this,"events",[]);E(this,"heat",1);E(this,"heatName","PURSUIT");E(this,"targetCount",15);E(this,"aggro",0);E(this,"lead",.6);E(this,"waveT",10);E(this,"roadblockT",20);E(this,"ambushT",26);E(this,"droneT",4);E(this,"trickleT",1);E(this,"biasT",0);E(this,"tacticsT",.8);E(this,"spikeT",16);E(this,"chatterT",12);E(this,"boxT",0);E(this,"boxing",!1);E(this,"rollingT",Fe.firstT);E(this,"headingBuckets",new Array(8).fill(.01));E(this,"routeMem",new Map);E(this,"blind",!1);E(this,"blindT",0);E(this,"lastKnownX",0);E(this,"lastKnownZ",0);E(this,"pinnedT",0);E(this,"holdOffT",0);E(this,"nextId",1);E(this,"freeEnts",[]);E(this,"meshes");E(this,"fx");E(this,"thinkFrame",0);E(this,"neighborHash",new ks(22));E(this,"neighborScratch",[]);E(this,"stats",{activeCount:0,wreckedCount:0,maxSimultaneous:0,totalWrecked:0,boxesEscaped:0,routesLearned:0,blindTime:0});E(this,"ctxCache",null);this.meshes=t,this.fx=e}reset(){for(const t of this.police)t.active&&(t.state="GONE",t.active=!1,this.meshes.freeSlot(t.type,t.slot));this.police.length=0,this.freeEnts.length=0;for(const t of this.helis)t.active=!1;for(const t of this.drones)t.active=!1;for(const t of this.spikes)t.active=!1,this.meshes.freeSpikeSlot(t.mesh);this.spikes.length=0,this.heat=1,this.heatName=mn[0].name,this.targetCount=mn[0].min,this.aggro=0,this.lead=.6,this.waveT=10,this.roadblockT=20,this.ambushT=26,this.droneT=4,this.trickleT=1,this.tacticsT=.8,this.spikeT=16,this.chatterT=12,this.boxT=0,this.boxing=!1,this.headingBuckets.fill(.01),this.routeMem.clear(),this.blind=!1,this.blindT=0,this.lastKnownX=0,this.lastKnownZ=0,this.pinnedT=0,this.holdOffT=0,this.rollingT=Fe.firstT,this.stats={activeCount:0,wreckedCount:0,maxSimultaneous:0,totalWrecked:0,boxesEscaped:0,routesLearned:0,blindTime:0},this.events.length=0}update(t,e,n,i,r,a){this.thinkFrame++;const o=this.heat;this.updateHeat(n),a&&this.heat>o&&this.chatter(`ESCALATING TO ${this.heatName}. ALL AVAILABLE UNITS RESPOND.`),i.isCovered(e.x,e.z)?(this.blindT+=t,this.stats.blindTime+=t):(this.blindT=0,this.lastKnownX=e.x,this.lastKnownZ=e.z);const c=this.blind;if(this.blind=this.blindT>Og.blindDelay,this.blind&&!c&&(this.events.push({t:"blind"}),this.chatter("WE LOST THE LIGHT. HE IS UNDER COVER. CONVERGE ON THE LAST KNOWN.")),!this.blind&&c&&(this.events.push({t:"reacquire"}),this.chatter("VISUAL REACQUIRED. HE IS BACK ON OPEN ROAD.")),this.biasT-=t,this.biasT<=0){this.biasT=1.2;for(let x=0;x<8;x++)this.headingBuckets[x]*=.92;const f=(e.heading%(Math.PI*2)+Math.PI*2)%(Math.PI*2),p=Math.floor(f/(Math.PI/4))%8;this.headingBuckets[p]+=1,this.headingBuckets[(p+1)%8]+=.4,this.recordRoute(e,i)}const h=this.pickBiasedDirection();this.neighborHash.clear();for(const f of this.police)!f.active||f.state==="GONE"||f.hidden||Math.abs(f.x-e.x)>240||Math.abs(f.z-e.z)>240||this.neighborHash.insert({x:f.x,z:f.z,r:f.r,heading:f.heading},f.r);if(a){if(this.trickleT-=t,this.trickleT<=0&&this.stats.activeCount<Math.min(this.targetCount,r)){this.trickleT=Math.max(.25,1.4-this.aggro*.5-this.heat*.08);const f=Math.min(this.targetCount,r)-this.stats.activeCount,p=Math.min(Math.ceil(f/3),8);this.spawnWave(p,e,i,h,!1)}if(this.waveT-=t,this.waveT<=0&&(this.waveT=rt(13,19)-this.aggro*4-this.heat*.6,this.stats.activeCount<r)){const f=6+this.heat*2;this.spawnWave(f,e,i,h,!0),this.events.push({t:"warn"}),this.chatter(`REINFORCEMENTS EN ROUTE. ${Math.round(f)} UNITS JOINING THE PURSUIT.`)}if(this.tacticsT-=t,this.tacticsT<=0&&(this.tacticsT=.9,this.runTactics(e,n)),this.heat>=2&&!this.blind&&(this.roadblockT-=t,this.roadblockT<=0&&(this.roadblockT=rt(20,32)-this.aggro*8-this.heat,this.spawnRoadblock(e,i))),this.heat>=3&&!this.blind&&(this.ambushT-=t,this.ambushT<=0&&(this.ambushT=rt(16,26),this.spawnAmbush(e,i))),this.heat>=Fe.deployHeat&&!this.blind&&(this.rollingT-=t,this.rollingT<=0&&(this.rollingT=rt(Fe.interval[0],Fe.interval[1])-this.heat,this.deployRollingBlock(e,i))),this.updateHelis(t,e,n),this.heat>=3&&this.helis.filter(f=>f.active).length<(this.heat>=5?2:1)&&(this.spawnHeli(e),this.events.push({t:"heli"})),this.heat>=4){this.updateDrones(t,e,i);const f=this.heat>=5?10:6;this.droneT-=t,this.droneT<=0&&this.drones.filter(p=>p.active).length<f&&(this.droneT=rt(4,7),this.spawnDrone(e,i))}this.heat>=4&&!this.blind&&(this.spikeT-=t,this.spikeT<=0&&this.spikes.filter(f=>f.active).length<3&&(this.spikeT=rt(14,24)-this.heat,this.deploySpikeTrap(e,i))),this.updateSpikes(t,e,a),this.chatterT-=t,this.chatterT<=0&&(this.chatterT=rt(16,26),this.chatterFlavor(e))}let u=0,d=0;for(let f=this.police.length-1;f>=0;f--){const p=this.police[f];if(!p.active)continue;if(p.state==="GONE"){this.meshes.freeSlot(p.type,p.slot),p.active=!1,this.freeEnts.push(p),this.police.splice(f,1);continue}const x=Qt(p.x,p.z,e.x,e.z);if(x>760&&n-p.lastSeen>14&&p.state!=="WRECK"){p.state="GONE";continue}if(x<400&&(p.lastSeen=n),p.smokeEmit&&(p.smokeEmit=!1,this.fx.spawnSmoke(p.x,1.2,p.z,1,!0)),p.state==="WRECK")d++,p.smokeT-=t,p.smokeT<=0&&(p.smokeT=.15,this.fx.spawnSmoke(p.x,1,p.z,1,!0),Math.random()<.2&&this.fx.spawnSpark(p.x,.8,p.z,2,1.5,3));else{u++;const g=p.role==="PIT"||p.role==="BOX"||p.role==="RAM";let m=x<70?0:x<150?.06:x<300?.14:.24;if(g&&x<220&&(m=Math.min(m,.05)),p.thinkInterval=Math.max(m,.033),p.thinkT-=t,p.thinkT<=0){p.thinkT=p.thinkInterval;const M=this.getCtx(e,i,t,n);hv(p,M)}}cv(p,t)}this.stats.activeCount=u,this.stats.wreckedCount=d,u>this.stats.maxSimultaneous&&(this.stats.maxSimultaneous=u),this.meshes.syncSpikes(this.spikes)}getCtx(t,e,n,i){return this.ctxCache||(this.ctxCache={player:t,city:e,graph:e.graph,dt:n,time:i,lead:this.lead,aggro:this.aggro,heat:this.heat,blind:!1,lx:0,lz:0,neighbors:(r,a,o,l)=>{const c=this.neighborHash.query(r,a,o,this.neighborScratch);for(let h=0;h<c.length;h++){const u=c[h];u.x===r&&u.z===a||l.push(u)}return l.length}}),this.ctxCache.dt=n,this.ctxCache.time=i,this.ctxCache.lead=this.lead,this.ctxCache.aggro=this.aggro,this.ctxCache.heat=this.heat,this.ctxCache.blind=this.blind,this.ctxCache.lx=this.lastKnownX,this.ctxCache.lz=this.lastKnownZ,this.ctxCache}runTactics(t,e){t.speed<ei.triggerSpeed||t.spinT>.25?this.boxT+=.9:this.boxT=Math.max(0,this.boxT-.6),!this.boxing&&this.boxT>1.2&&t.speed<ei.slowSpeed&&this.heat>=2&&this.deployBoxIn(t),this.boxing&&t.speed>ei.escapeSpeed&&(this.boxing=!1,this.stats.boxesEscaped++,this.chatter("SUSPECT IS MOBILE AGAIN. ALL UNITS, RESUME PURSUIT.")),this.runAntiPileUp(t,e);const i=this.heat>=5&&!this.blind?4:this.heat>=4?3:this.heat>=3?2:this.heat>=2?1:0,r=this.police.filter(l=>l.active&&l.role==="PIT").length;if(r<i&&t.speed>12){const l=this.police.filter(c=>c.active&&c.state==="DRIVE"&&c.role==="CHASE"&&c.pitT<=-1.5&&c.speed>12&&(c.type==="INTERCEPTOR"||c.type==="SUPER"||c.type==="SEDAN")).sort((c,h)=>Qt(c.x,c.z,t.x,t.z)-Qt(h.x,h.z,t.x,t.z)).slice(0,i-r);for(const c of l)c.role="PIT",c.pitPhase="APPROACH",c.pitSide=Math.random()<.5?1:-1,c.pitT=12,c.laneOffset=0;l.length>0&&(this.chatter("ALL UNITS, MOVE TO PIT MANEUVER. TAKE OUT HIS REAR QUARTER."),this.events.push({t:"pitwarn",side:l[0].pitSide}))}const a=this.heat>=5?6:this.heat>=4?4:this.heat>=3?2:this.heat>=2?1:0,o=this.police.filter(l=>l.active&&l.role==="RAM").length;if(o<a&&t.speed>8){const l=this.police.filter(h=>h.active&&h.state==="DRIVE"&&(h.role==="CHASE"||h.role==="INTERCEPT")).sort((h,u)=>Qt(h.x,h.z,t.x,t.z)-Qt(u.x,u.z,t.x,t.z)).slice(0,a-o);let c=[];for(const h of l)(h.type==="TRUCK"||h.type==="SUV"||this.heat>=4||Qt(h.x,h.z,t.x,t.z)<120)&&(h.role="RAM",h.ramT=Bs.burstTime,c.push(h.id));c.length>0&&this.chatter(`UNITS ${c.slice(0,3).join(", ")}: HEAVY CONTACT AUTHORIZED. RAM THE SUSPECT.`)}}runAntiPileUp(t,e){let n=0;for(const r of this.police)!r.active||r.state!=="DRIVE"||r.hidden||Qt(r.x,r.z,t.x,t.z)<Dn.pinnedRadius&&n++;const i=t.speed<Dn.pinnedSpeed&&n>=Dn.pinnedCars&&t.health>35;if(this.pinnedT=i?this.pinnedT+.9:Math.max(0,this.pinnedT-.9),this.pinnedT>Dn.pinnedTime){this.pinnedT=0,this.holdOffT=Dn.holdSeconds,this.events.push({t:"holdoff"}),this.chatter("HOLD THE PERIMETER. BACK OFF AND SEAL THE BLOCK. DO NOT PILE ON HIM.");for(const r of this.police)!r.active||r.state!=="DRIVE"||r.role==="RAM"||r.role==="PIT"||r.role==="BOX"||Qt(r.x,r.z,t.x,t.z)<45&&(r.holdOffT=Dn.holdSeconds)}t.speed>8&&(this.holdOffT=0),this.holdOffT>0&&(this.holdOffT-=.9)}recordRoute(t,e){const n=t.vx,i=t.vz;if(Math.hypot(n,i)<4)return;const r=e.graph.nearestNode(t.x,t.z),a=Math.abs(n)>Math.abs(i)?n>0?0:1:i>0?2:3;let o=this.routeMem.get(r);if(!o){if(this.routeMem.size>=Aa.maxNodes){let l=null,c=1/0;for(const[h,u]of this.routeMem){const d=u[0]+u[1]+u[2]+u[3];d<c&&(c=d,l=h)}l!==null&&this.routeMem.delete(l)}o=[0,0,0,0],this.routeMem.set(r,o)}for(let l=0;l<4;l++)o[l]*=Aa.decay;o[a]=Math.min(24,o[a]+1)}predictNode(t,e,n,i){const r=e.graph;let a=Math.round(t.x/J),o=Math.round(t.z/J),l=t.vx,c=t.vz;Math.hypot(l,c)<3&&(l=Math.sin(t.heading),c=Math.cos(t.heading));let h=Math.abs(l)>Math.abs(c)?0:1,u=h===0?l>=0?1:-1:c>=0?1:-1,d=0,f=!1;for(;d<n&&d<20*J;){const p=[];h===0?(p.push({dk:u,dm:0,score:.22+Math.abs(l)*.006,axis:0,sign:u,memW:0}),p.push({dk:0,dm:1,score:.02,axis:1,sign:1,memW:0}),p.push({dk:0,dm:-1,score:.02,axis:1,sign:-1,memW:0})):(p.push({dk:0,dm:u,score:.22+Math.abs(c)*.006,axis:1,sign:u,memW:0}),p.push({dk:1,dm:0,score:.02,axis:0,sign:1,memW:0}),p.push({dk:-1,dm:0,score:.02,axis:0,sign:-1,memW:0}));const x=r.nodeIdx(a,o),g=this.routeMem.get(x);for(const M of p){const _=M.dk===1?0:M.dk===-1?1:M.dm===1?2:3;if(g){const A=g[_]/4;M.score+=Aa.weight*A,M.memW=g[_]}M.score+=Math.random()*.25;const v=Tt(a+M.dk,-r.half,r.half),C=Tt(o+M.dm,-r.half,r.half);v===a&&C===o&&(M.score=-1)}let m=p[0];for(const M of p)M.score>m.score&&(m=M);m.memW>=2&&m.axis!==h&&(f=!0),a=Tt(a+m.dk,-r.half,r.half),o=Tt(o+m.dm,-r.half,r.half),h=m.axis,u=m.sign,d+=J}return f&&this.stats.routesLearned++,{x:a*J,z:o*J,axis:h}}deployRollingBlock(t,e){if(t.speed<14)return;const n=this.predictNode(t,e,Fe.spawnMin,Fe.spawnMax),i=n.axis===0,r=i?t.vx>=0?1:-1:t.vz>=0?1:-1,a=i?r>0?0:Math.PI:r>0?Math.PI/2:-Math.PI/2;for(let o=0;o<Fe.layers;o++)for(let l=0;l<Fe.units;l++){const c=(l-(Fe.units-1)/2)*Fe.spread,h=o*Fe.layerGap*r,u=i?n.x+h:n.x+c,d=i?n.z+c:n.z+h,f=this.heat>=5&&l===1?"SUV":"SEDAN",p=this.acquire(f,pn(u),pn(d),a,"ROLLBLOCK");p&&(p.state="DRIVE",p.stateT=0,p.wallLane=c,p.wallLead=Qt(u,d,t.x,t.z),p.wallT=0,p.speed=Math.max(10,t.speed*Fe.speedMul),p.vx=Math.sin(a)*p.speed,p.vz=Math.cos(a)*p.speed)}this.events.push({t:"rollingblock"}),this.chatter("ROLLING ROADBLOCK FORMING ON HIS LINE. SLOW HIM DOWN NOW.")}flipUndercover(t,e,n){const i=this.acquire("SEDAN",pn(t),pn(e),n,"CHASE");i&&(i.state="DRIVE",i.speed=14,i.vx=Math.sin(n)*14,i.vz=Math.cos(n)*14,i.top=Qi.SEDAN.top*1.06),this.events.push({t:"undercover"}),this.chatter("UNDERCOVER UNIT IN CONTACT. LIGHTS ON. DO NOT LOSE HIM.")}deployBoxIn(t){const e=this.police.filter(i=>i.active&&i.state==="DRIVE"&&i.role!=="BLOCK"&&!i.hidden&&Qt(i.x,i.z,t.x,t.z)<120).sort((i,r)=>Qt(i.x,i.z,t.x,t.z)-Qt(r.x,r.z,t.x,t.z)).slice(0,ei.units);if(e.length<4)return;this.boxing=!0;const n=yn(t.vx,t.vz);for(let i=0;i<e.length;i++){const r=e[i];r.role="BOX",r.boxSlot=i,r.slotAngle=n+i/e.length*Math.PI*2+rt(-.12,.12),r.pathT=0,r.pitT=Math.max(r.pitT,2)}this.events.push({t:"box"}),this.chatter("HE IS STOPPING. BOX HIM IN — SEAL EVERY EXIT.")}updateHeat(t){this.aggro=Tt((t-45)/120,0,1),this.lead=.55+Tt(t/60,0,1)*.75+this.aggro*.5;let e=0;for(let o=mn.length-1;o>=0;o--)if(t>=mn[o].t){e=o;break}const n=mn[e],i=mn[Math.min(e+1,mn.length-1)],r=Math.max(1,i.t-n.t),a=e===mn.length-1?Tt((t-n.t)/60,0,1):Tt((t-n.t)/r,0,1);this.heat=e+1,this.heatName=n.name,this.targetCount=Math.round(n.min+(n.max-n.min)*a),this.targetCount=Math.min(this.targetCount,Tc)}pickBiasedDirection(){let t=0,e=-1;for(let n=0;n<8;n++)this.headingBuckets[n]>e&&(e=this.headingBuckets[n],t=n);return t*(Math.PI/4)+Math.PI/8}chatter(t){this.events.push({t:"dispatch",text:t})}chatterFlavor(t){const e=[`SUSPECT ${t.speed>40?"STILL AT SPEED":"SLOWING DOWN"} — ${Math.round(t.speed*3.6)} KM/H.`,"AIR ONE HAS THE EYE ON HIM. DO NOT LOSE THE LIGHT.","HE IS DRIVING LIKE A MAN WHO KNOWS THIS ENDS BADLY.","ALL UNITS MAINTAIN. WEAR HIM DOWN. HE CANNOT RUN FOREVER.",`SUSPECT IS IN THE ${this.quadrant(t)} GRID. CONVERGE.`,"DISPATCH: BACKUP UNITS STAGING THREE BLOCKS OUT."];this.chatter(Pa(e))}quadrant(t){const e=t.z>0?"NORTH":"SOUTH",n=t.x>0?"EAST":"WEST";return`${e}-${n}`}pickType(){const t=this.heat,e=[["SEDAN",1],["INTERCEPTOR",t>=2?.7:0],["SUV",t>=2?.45:0],["SUPER",t>=4?.35:0],["TRUCK",t>=5?.18:0]];let n=0;for(const[,r]of e)n+=r;let i=Math.random()*n;for(const[r,a]of e)if(i-=a,i<=0)return r;return"SEDAN"}acquire(t,e,n,i,r,a=!1){let o=this.freeEnts.pop(),l=t,c=-1;if(o){if(c=this.meshes.allocSlot(l),c===-1&&(l="SEDAN",c=this.meshes.allocSlot(l),c===-1))return this.freeEnts.push(o),null}else{if(this.police.length>=Tc||(l=t,c=this.meshes.allocSlot(l),c===-1&&(l="SEDAN",c=this.meshes.allocSlot(l),c===-1)))return null;o=this.makeEnt(l,c)}const h=Qi[l];return o.type=l,o.slot=c,o.active=!0,o.x=e,o.z=n,o.y=0,o.vx=Math.sin(i)*6,o.vz=Math.cos(i)*6,o.heading=i,o.role=r,o.state="SPAWN",o.stateT=.55,o.health=h.health,o.maxHealth=h.health,o.r=h.r,o.mass=h.mass,o.accel=h.accel,o.turn=h.turn,o.top=h.top*(1+(this.heat-1)*.03),o.stuckT=0,o.revT=0,o.thinkT=rt(0,.1),o.thinkInterval=.1,o.desiredSpeed=o.top,o.targetHeading=i,o.blocked=!1,o.wpX=e,o.wpZ=n,o.wpReached=!0,o.pathT=0,o.slotAngle=0,o.hidden=a,o.flashPhase=rt(0,Math.PI*2),o.hitCd=.5,o.nearMissCd=1,o.lastSeen=0,o.smokeT=0,o.smokeEmit=!1,o.wreckSpin=0,o.wheelSpin=0,o.wheelVis=!1,o.speed=6,o.laneOffset=gv(o.id),o.laneT=rt(3,8),o.pitSide=Math.random()<.5?1:-1,o.pitPhase="DONE",o.pitT=-rt(1,6),o.ramT=0,o.boxSlot=0,o.skill=Tt(.3+(this.heat-1)*.08+Math.random()*.25,.3,.95),o.spinT=0,o.wallLane=0,o.wallLead=0,o.wallT=0,o.holdOffT=0,o.id=this.nextId++,this.police.push(o),o}makeEnt(t,e){const n=Qi[t];return{active:!0,id:this.nextId++,type:t,role:"CHASE",state:"SPAWN",x:0,z:0,y:0,vx:0,vz:0,heading:0,speed:0,health:n.health,maxHealth:n.health,r:n.r,mass:n.mass,accel:n.accel,top:n.top,turn:n.turn,stateT:.5,stuckT:0,revT:0,thinkT:0,thinkInterval:.1,desiredSpeed:0,targetHeading:0,blocked:!1,wpX:0,wpZ:0,wpReached:!0,targetX:0,targetZ:0,pathT:0,node:0,slotAngle:0,hidden:!1,flashPhase:rt(0,6.28),hitCd:0,nearMissCd:1,blockX:0,blockZ:0,blockHeading:0,lastSeen:0,smokeT:0,smokeEmit:!1,wreckSpin:0,slot:e,wheelSpin:0,wheelVis:!1,laneOffset:0,laneT:5,pitSide:1,pitPhase:"DONE",pitT:0,ramT:0,boxSlot:0,skill:.5,spinT:0,wallLane:0,wallLead:0,wallT:0,holdOffT:0}}nodeAround(t,e,n,i,r,a=.6){const o=n+rt(-a,a),l=rt(i,r);let c=t+Math.sin(o)*l,h=e+Math.cos(o)*l;return c=Tt(c,-le+8,le-8),h=Tt(h,-le+8,le-8),{x:Math.round(c/J)*J,z:Math.round(h/J)*J}}spawnWave(t,e,n,i,r){const a=Ce(1,3);let o=0;const l=Math.abs(e.speed)>4?yn(e.vx,e.vz):e.heading;for(let c=0;c<a&&o<t;c++){const h=Math.random();let u="behind",d,f,p;h<.45?(u="ahead",d=Math.random()<.55?l:i,f=200,p=420):h<.7?(u="behind",d=l+Math.PI,f=170,p=340):(u="side",d=l+(Math.random()<.5?1:-1)*Math.PI/2,f=160,p=320);const x=this.nodeAround(e.x,e.z,d,f,p,u==="ahead"?.5:.8),g=x.x,m=x.z;if(Qt(g,m,e.x,e.z)<130)continue;const M=n.graph.roadHeadingAt(g,m),_=M===0?Math.random()<.5?0:Math.PI:Math.random()<.5?Math.PI/2:-Math.PI/2,v=Math.min(Ce(3,5),t-o);for(let C=0;C<v;C++){const A=-C*9,b=g-Math.sin(_)*A+(M===0?0:rt(-3.5,3.5)),R=m-Math.cos(_)*A+(M===0?rt(-3.5,3.5):0),y=u==="ahead"?"INTERCEPT":"CHASE";this.acquire(this.pickType(),pn(b),pn(R),_,y),o++}}}deploySpikeTrap(t,e){const n=this.predictNode(t,e,150,280),i=n.x,r=n.z;if(Qt(i,r,t.x,t.z)<120)return;const a=n.axis===0;this.placeSpike(i,r,a),this.chatter("SPIKE STRIP DEPLOYED ON HIS LINE. WATCH YOUR TIRES.")}placeSpike(t,e,n){const i=this.meshes.allocSpikeSlot();if(i===-1)return null;const r={active:!0,x:t,z:e,heading:n?0:Math.PI/2,len:18,life:Is.life,mesh:i};if(this.spikes.push(r),this.spikes.length>pv){const a=this.spikes.findIndex(o=>!o.active);a!==-1&&(this.meshes.freeSpikeSlot(this.spikes[a].mesh),this.spikes.splice(a,1))}return r}updateSpikes(t,e,n){for(const i of this.spikes){if(!i.active)continue;if(i.life-=t,i.life<=0){i.active=!1;continue}if(!n)continue;const r=e.x-i.x,a=e.z-i.z,o=i.heading===0?r:a,l=i.heading===0?a:r;Math.abs(o)<1.15&&Math.abs(l)<i.len/2&&!e.airborne&&(i.active=!1,e.applyDamage(Is.damage),e.tireShredT=Is.shredTime,this.events.push({t:"spike",x:e.x,z:e.z}),this.chatter("DIRECT HIT ON THE SPIKES. HIS TIRES ARE GONE."))}for(let i=this.spikes.length-1;i>=0;i--)this.spikes[i].active||(this.meshes.freeSpikeSlot(this.spikes[i].mesh),this.spikes.splice(i,1))}spawnRoadblock(t,e){const n=this.predictNode(t,e,220,380),i=n.x,r=n.z;if(!(Qt(i,r,t.x,t.z)<170)){const a=n.axis===0,l=this.heat>=3?6:3+Ce(0,1);for(let c=0;c<l;c++){const h=-8.5+c*(17/(l-1)),u=a?i:i+h,d=a?r+h:r,f=a?0:Math.PI/2,p=this.acquire(this.heat>=4&&(c===0||c===l-1)?"SUV":"SEDAN",pn(u),pn(d),f,"BLOCK");p&&(p.blockX=u,p.blockZ=d,p.blockHeading=f,p.vx=0,p.vz=0,p.state="DRIVE")}if(this.heat>=3){const c=yn(t.x-i,t.z-r),h=i+Math.sin(c)*13,u=r+Math.cos(c)*13;this.placeSpike(h,u,a),this.chatter("ROADBLOCK ESTABLISHED AHEAD. SPIKES OUT FRONT.")}this.events.push({t:"roadblock"})}}spawnAmbush(t,e){const n=this.predictNode(t,e,180,340),i=n.x,r=n.z;if(!(Qt(i,r,t.x,t.z)<140)){const a=n.axis===0?0:Math.PI/2,o=n.axis===0,l=6.5;for(let c=0;c<2;c++){const h=o?i:i+(c===0?-l:l),u=o?r+(c===0?-l:l):r,d=this.acquire("INTERCEPTOR",pn(h),pn(u),a===0?Math.PI/2:0,"BLOCK",!0);d&&(d.blockX=h,d.blockZ=u,d.blockHeading=d.heading,d.state="DRIVE")}this.events.push({t:"ambush"})}}spawnHeli(t){if(this.helis.length<2)this.helis.push({x:t.x+60,z:t.z+60,y:18,tx:t.x,tz:t.z,rotor:0,active:!0});else{const e=this.helis.find(n=>!n.active);e&&(e.active=!0,e.x=t.x+60,e.z=t.z+60,e.y=18)}}updateHelis(t,e,n){for(const i of this.helis){if(!i.active)continue;const r=this.blind?this.lastKnownX:e.x,a=this.blind?this.lastKnownZ:e.z,o=this.blind?0:e.vx,l=this.blind?0:e.vz,c=r+o*.9+Math.sin(n*.5)*8,h=a+l*.9+Math.cos(n*.4)*8;i.tx=c,i.tz=h,i.x+=(c-i.x)*Math.min(1,1.6*t),i.z+=(h-i.z)*Math.min(1,1.6*t),i.y=15+Math.sin(n*.8)*1.2,i.rotor+=t*26}}spawnDrone(t,e){const n=yn(t.vx,t.vz)+rt(-.6,.6),i=rt(120,170);let r=t.x+Math.sin(n)*i,a=t.z+Math.cos(n)*i;r=Tt(r,-le+10,le-10),a=Tt(a,-le+10,le-10);const o={active:!0,x:r,z:a,y:16,vx:0,vz:0,life:9,armed:!0};if(this.drones.push(o),this.drones.length>14){const l=this.drones.findIndex(c=>!c.active);l!==-1&&this.drones.splice(l,1)}}updateDrones(t,e,n){for(const i of this.drones){if(!i.active)continue;i.life-=t;const r=e.x+e.vx*.7,a=e.z+e.vz*.7,o=r-i.x,l=a-i.z,c=Math.hypot(o,l)||1,h=58;i.vx=o/c*h,i.vz=l/c*h,i.x+=i.vx*t,i.z+=i.vz*t;const u=c<14?1.1:Math.min(16,1.1+c*.12);if(i.y+=(u-i.y)*Math.min(1,3*t),c<2.6&&Math.abs(i.y-e.y)<2.5){i.active=!1,this.fx.spawnSpark(i.x,1,i.z,40,5,12),this.fx.spawnFlash(i.x,1,i.z,6),this.fx.spawnSmoke(i.x,1,i.z,6),e.applyDamage(9),e.vx+=o/c*-10,e.vz+=l/c*-10,this.events.push({t:"dronehit"});continue}i.life<=0&&(i.active=!1)}}wreck(t,e,n){t.state==="WRECK"||t.state==="GONE"||(t.state="WRECK",t.stateT=6,t.hidden=!1,t.wreckSpin=rt(-3,3),t.vx*=.5,t.vz*=.5,n.explosion(t.x,.6,t.z,t.type==="TRUCK"||t.type==="SUV"),this.stats.totalWrecked++,e?this.events.push({t:"wreck",x:t.x,z:t.z,byPlayer:!0}):this.events.push({t:"wreck",x:t.x,z:t.z,byPlayer:!1}))}spawnPatrols(t,e,n){for(let i=0;i<e;i++){const r=t.graph.randomNode(),a=t.graph.nodeX(r),o=t.graph.nodeZ(r);if(Qt(a,o,n.x,n.z)<60)continue;const l=t.graph.roadHeadingAt(a,o)===0?Pa([0,Math.PI]):Pa([Math.PI/2,-Math.PI/2]),c=this.acquire("SEDAN",a,o,l,"PATROL");c&&(c.state="DRIVE",c.desiredSpeed=14)}}}function pn(s){return Tt(s,-le+4,le-4)}function gv(s){const t=s*2654435761%1e3/1e3;return(Math.floor(t*3)-1)*3.4}class vv{constructor(){E(this,"hash",new ks(26));E(this,"qout",[]);E(this,"contacts",[]);E(this,"events",[]);E(this,"playerWallHits",0)}step(t,e,n,i,r,a){const o=this.events;this.hash.clear(),this.hash.insert({x:e.x,z:e.z,vx:e.vx,vz:e.vz,r:e.r,mass:1,id:0,isPlayer:!0},e.r);for(const l of n)!l.active||l.state==="GONE"||l.hidden||this.hash.insert({x:l.x,z:l.z,vx:l.vx,vz:l.vz,r:l.r,mass:l.mass,id:l.id,ent:l},l.r);this.hash.query(e.x,e.z,e.r+4,this.qout);for(const l of this.qout){if(!l.ent)continue;const c=l.ent,h=this.collide(e,c.r,1,c,t);if(h>0){const u=h,d=c.role==="RAM"&&c.ramT>0,f=.38+c.mass*.38*(d?1.6:1),p=Math.sin(e.heading),x=Math.cos(e.heading),g=x,m=-p,M=c.x-e.x,_=c.z-e.z,v=M*p+_*x,C=M*g+_*m,A=Math.abs(Te(c.heading-e.heading))<.85,b=v<-.8&&v>-4.4&&Math.abs(C)>1.1&&Math.abs(C)<4.6;if((c.role==="PIT"&&c.pitPhase==="EXECUTE"||b&&A)&&u>2.2&&C!==0){const S=Math.sign(C);e.applyPitSpin(S,u),e.applyDamage(2.5),c.state="STAGGER",c.stateT=.45+c.skill*.3,c.role="CHASE",c.pitPhase="DONE",c.pitT=-7.5,c.laneOffset=0,o.push({t:"pit",x:(e.x+c.x)/2,z:(e.z+c.z)/2,side:S,impact:u}),r.spawnFlash((e.x+c.x)/2,.9,(e.z+c.z)/2,4+u*.15)}else if(u>6&&c.hitCd<=0&&(e.applyDamage((u-6)*.85*f),c.hitCd=d?.9:.6,d)){const S=c.x-e.x,L=c.z-e.z,U=Math.hypot(S,L)||1;e.vx-=S/U*u*.22*Bs.knockMul,e.vz-=L/U*u*.22*Bs.knockMul}const y=(u-8)*2.1*(1+Math.min(e.speed,40)/45);if(u>8&&(c.health-=y),c.role==="RAM"&&u>6&&(c.ramT=-3.5),o.push({t:"crash",x:(e.x+c.x)/2,z:(e.z+c.z)/2,impact:u,player:!0}),u>10){const S=(c.x-e.x)*e.vz-(c.z-e.z)*e.vx;e.heading+=Math.max(-.3,Math.min(.3,S*u*.004))}r.spawnSpark((e.x+c.x)/2,.7,(e.z+c.z)/2,Math.min(26,4+u),3,2+u*.2),u>14&&r.spawnFlash((e.x+c.x)/2,.9,(e.z+c.z)/2,3+u*.1)}}for(const l of n)if(!(!l.active||l.state==="GONE"||l.hidden)){this.hash.query(l.x,l.z,l.r+3.4,this.qout);for(const c of this.qout){const h=c.ent;!h||h.id<=l.id||this.collideSoft(l,h)}}this.collideStatic(e,i,r,o,!0,t);for(const l of n)!l.active||l.state==="GONE"||l.hidden||this.collideStatic(l,i,r,o,!1,t);this.hitBarriers(e,n,i,r,o);for(const l of n){if(!l.active||l.state==="GONE"||(l.nearMissCd-=t,l.nearMissCd>0))continue;const c=Math.hypot(l.x-e.x,l.z-e.z);if(c<e.r+l.r+2.2&&c>e.r+l.r+.2){const h=Math.hypot(l.vx-e.vx,l.vz-e.vz);h>20&&e.speed>14&&(l.nearMissCd=1.6,o.push({t:"nearmiss",impact:h}))}}}collide(t,e,n,i,r){const o=i.x-t.x,l=i.z-t.z,c=t.r+e,h=o*o+l*l;if(h>c*c)return 0;let u=Math.sqrt(h),d,f;u<1e-4?(d=1,f=0,u=.001):(d=o/u,f=l/u);const p=c-u,x=1+n;t.x-=d*p*(n/x)*.8,t.z-=f*p*(n/x)*.8,i.x+=d*p*(1/x)*.8,i.z+=f*p*(1/x)*.8;const g=i.vx-t.vx,m=i.vz-t.vz,M=g*d+m*f;if(M<0){const _=-1.25*M/x,v=d*_*n,C=f*_*n,A=d*_*1,b=f*_*1;t.vx-=v,t.vz-=C,i.vx+=A,i.vz+=b;const R=-M;return R>6&&(i.stateT=Math.max(i.stateT,0),i.stuckT=0,R>12&&i.state==="DRIVE"&&(i.state="STAGGER",i.stateT=.35+R*.012)),R}return .001}collideSoft(t,e){const n=e.x-t.x,i=e.z-t.z,r=t.r+e.r,a=n*n+i*i;if(a>r*r||a<1e-6)return;const o=Math.sqrt(a),l=n/o,c=i/o,h=(r-o)*.5;t.x-=l*h,t.z-=c*h,e.x+=l*h,e.z+=c*h;const u=e.vx-t.vx,d=e.vz-t.vz,f=u*l+d*c;if(f<0){const p=-f*.5;t.vx-=l*p,t.vz-=c*p,e.vx+=l*p,e.vz+=c*p}}collideStatic(t,e,n,i,r,a){e.resolveCircle(t.x,t.z,t.r+.6,this.contacts);for(const o of this.contacts){t.x+=o.nx*o.pen,t.z+=o.nz*o.pen;const l=t.vx*o.nx+t.vz*o.nz;if(l<0){const c=-l;t.vx-=o.nx*l*1.4,t.vz-=o.nz*l*1.4;const h=-o.nz,u=o.nx,d=t.vx*h+t.vz*u;t.vx-=h*d*.18,t.vz-=u*d*.18,c>7&&(n.spawnSpark(t.x+o.nx*t.r,.6,t.z+o.nz*t.r,Math.min(20,3+c),2.4,1.5+c*.15),c>12&&n.spawnFlash(t.x,.8,t.z,2.5),r?xv(t,c):c>14&&t.health!==void 0&&t.state==="DRIVE"&&(t.health-=(c-12)*2),i.push({t:"crash",x:t.x,z:t.z,impact:c,player:r}))}}}hitBarriers(t,e,n,i,r){{const a=n.sampleBarrier(t.x,t.z,t.r);if(a)if(Math.hypot(t.vx,t.vz)>9)n.breakBarrier(a),i.spawnSpark(a.x,.8,a.z,26,4,9),i.spawnDebris(a.x,.5,a.z,5,6),r.push({t:"barrier",x:a.x,z:a.z}),t.vx*=.92,t.vz*=.92,t.applyDamage(1.5);else{const l=t.x-a.x,c=t.z-a.z,h=Math.hypot(l,c)||1,u=l/h,d=c/h;t.x+=u*.3,t.z+=d*.3;const f=t.vx*u+t.vz*d;f<0&&(t.vx-=u*f*1.3,t.vz-=d*f*1.3)}}for(const a of e){if(!a.active||a.state==="GONE"||a.hidden||a.state==="WRECK")continue;const o=n.sampleBarrier(a.x,a.z,a.r);if(o)if(Math.hypot(a.vx,a.vz)>8)n.breakBarrier(o),i.spawnSpark(o.x,.8,o.z,14,3,6),r.push({t:"barrier",x:o.x,z:o.z});else{const c=a.x-o.x,h=a.z-o.z,u=Math.hypot(c,h)||1;a.x+=c/u*.3,a.z+=h/u*.3}}}}function xv(s,t){s.applyDamage(Math.max(0,(t-11)*.8))}class _v{constructor(){E(this,"list",[]);E(this,"onUndercover",null);E(this,"hash",new ks(14));E(this,"qout",[]);E(this,"time",0);E(this,"undercoverRespawnT",0);E(this,"nextRespawn",0)}reset(t){this.list.length=0,this.undercoverRespawnT=0,this.time=0;let e=0;for(let n=0;n<Oe.count;n++){const i=this.makeEnt(n),r=e<Ca.count&&(n===7||n===19||n===33);r&&e++,i.undercover=r,this.placeOnRing(i,t,rt(120,420)),this.list.push(i)}}makeEnt(t){return{active:!0,x:0,z:0,heading:0,speed:0,axis:0,dir:1,lane:Oe.lane,cruise:rt(Oe.cruiseMin,Oe.cruiseMax),panic:0,sway:rt(0,Math.PI*2),turnCd:rt(0,3),willTurn:0,turnDir:0,wrecked:!1,wreckT:0,undercover:!1,colorIdx:Ce(0,5),slot:t,brake:!1,hitCd:0,nearMissCd:0,respawnT:0}}placeOnRing(t,e,n,i=480){const r=e.heading+Math.PI+rt(-1.15,1.15),a=Math.random()<.55?r:e.heading+rt(-1.5,1.5),o=rt(n,i);let l=e.x+Math.sin(a)*o,c=e.z+Math.cos(a)*o;l=Tt(l,-le+12,le-12),c=Tt(c,-le+12,le-12);const h=Math.round(l/J),u=Math.round(c/J),d=Math.abs(c-u*J)<Math.abs(l-h*J);return t.axis=d?Math.PI/2:0,t.dir=Math.random()<.5?1:-1,d?l=h*J:c=u*J,Math.abs(l)>le-10||Math.abs(c)>le-10?!1:(t.x=l,t.z=c,t.lane=this.laneFor(t.axis,t.dir),t.heading=this.baseHeading(t.axis,t.dir),t.speed=t.cruise*.7,t.wrecked=!1,t.wreckT=0,t.panic=0,t.turnCd=rt(.5,3),t.willTurn=0,t.hitCd=.3,t.nearMissCd=0,t.brake=!1,!0)}laneFor(t,e){return t===0?e*Oe.lane:-e*Oe.lane}baseHeading(t,e){return t===0?e>0?0:Math.PI:e>0?Math.PI/2:-Math.PI/2}update(t,e,n,i,r,a,o){this.time+=t;const l=e.x,c=e.z;this.hash.clear(),this.hash.insert({x:l,z:c,player:!0},2.6);for(const h of this.list)h.active&&this.hash.insert({x:h.x,z:h.z,ent:h},2.2);for(const h of n)!h.active||h.state==="GONE"||h.state==="WRECK"||h.hidden||Math.abs(h.x-l)>150||Math.abs(h.z-c)>150||this.hash.insert({x:h.x,z:h.z,pol:h},h.r);this.undercoverRespawnT>0&&(this.undercoverRespawnT-=t);for(const h of this.list){if(!h.active){h.respawnT-=t,h.respawnT<=0&&(this.placeOnRing(h,e,Oe.spawnMin,Oe.spawnMax)?(h.active=!0,this.undercoverRespawnT<=0&&!this.list.some(N=>N.active&&N.undercover&&N!==h)?h.undercover=!0:h.undercover&&this.list.some(N=>N.active&&N.undercover&&N!==h)&&(h.undercover=!1)):h.respawnT=.4);continue}const u=Qt(h.x,h.z,l,c);if(u>Oe.respawnDist){h.active=!1,h.respawnT=rt(.1,.5);continue}if(h.hitCd=Math.max(0,h.hitCd-t),h.nearMissCd=Math.max(0,h.nearMissCd-t),h.turnCd=Math.max(0,h.turnCd-t),h.wrecked){h.wreckT-=t,h.speed*=Math.exp(-3*t),h.panic=Math.min(1,h.panic+t*.5),h.wreckT<=0&&(h.active=!1,h.respawnT=rt(.3,.8));continue}let d=h.cruise;i&&u<Oe.panicRadius&&e.speed>Oe.panicSpeed&&(h.panic=Math.min(1,h.panic+t*4.5));const f=h.axis===0?h.x:h.z,p=(h.dir>0?Math.ceil(f/J):Math.floor(f/J))*J,x=(p-f)*h.dir;h.willTurn===0&&x<24&&x>2&&h.turnCd<=0&&h.panic<.35&&(Math.random()<Oe.turnChance?(h.willTurn=1,h.turnDir=Math.random()<.5?1:-1):h.willTurn=-1),h.willTurn===1&&x<14&&(d=Math.min(d,7));const g=h.axis===0?h.dir:0,m=h.axis===Math.PI/2?h.dir:0,M=this.hash.query(h.x,h.z,10,this.qout);for(const N of M){if(N.ent===h)continue;const G=N.x-h.x,q=N.z-h.z,B=Math.hypot(G,q)||1;if(!((G*g+q*m)/B<.55))if(N.ent&&!N.ent.wrecked&&B<9.5)N.ent.speed<h.speed&&(d=Math.min(d,Math.max(0,N.ent.speed-1.5)));else if(N.pol&&B<12){if(N.pol.speed>22&&(h.panic=Math.min(1,h.panic+t*3.2)),d=Math.min(d,6),B<N.pol.r+2.2){const H=G/B,it=q/B,ut=N.pol.r+2.2-B;h.x+=H*ut*1.2,h.z+=it*ut*1.2,h.panic=1,h.speed*=.55,N.pol.speed>26&&h.speed>3&&(h.wrecked=!0,h.wreckT=Oe.wreckLife,h.heading+=rt(-.8,.8),a.spawnSpark(h.x,.6,h.z,8,2.5,3),a.spawnDebris(h.x,.4,h.z,3,4),o.push({t:"crash",x:h.x,z:h.z,impact:8,player:!1}))}}else N.player&&B<9&&(d=Math.min(d,5),e.speed>14&&(h.panic=Math.min(1,h.panic+t*5)))}h.panic>.55?(d=Math.min(d,3.5),h.brake=!0):h.brake=d<h.cruise-3,h.willTurn===1&&x<=1.4?(h.axis===0?h.x=p:h.z=p,h.axis=h.axis===0?Math.PI/2:0,h.dir=h.turnDir,h.lane=this.laneFor(h.axis,h.dir),h.willTurn=-1,h.turnCd=rt(3,7),d=6):x<-2&&(h.willTurn=0),h.speed+=Tt(d-h.speed,-14*t,8*t),h.speed=Tt(h.speed,0,h.cruise+3);const _=h.axis===0?Math.round(h.z/J)*J:Math.round(h.x/J)*J,v=h.axis===0?h.z-_:h.x-_,C=h.axis===0?h.dir:-h.dir,b=h.lane+h.panic*C*3.1-v,R=Tt(b*1.6,-3.4,3.4),y=h.axis===0?0:1,S=h.axis===0?1:0;h.x+=(h.axis===0?h.dir*h.speed:0)*t+y*R*t,h.z+=(h.axis===Math.PI/2?h.dir*h.speed:0)*t+S*R*t;const L=Math.sin(this.time*9+h.sway)*.28*h.panic,U=Tt(R*.09,-.4,.4);if(h.heading=this.baseHeading(h.axis,h.dir)+U+L,h.x=Tt(h.x,-le+6,le-6),h.z=Tt(h.z,-le+6,le-6),Math.abs(v)>he+4&&(h.active=!1,h.respawnT=rt(.2,.6)),i){const N=Qt(h.x,h.z,l,c);if(h.undercover&&N<Ca.flipDist){h.active=!1,h.respawnT=rt(1,3),this.undercoverRespawnT=Ca.respawnT,this.onUndercover&&this.onUndercover(h.x,h.z,h.heading);continue}if(N<4.1&&h.hitCd<=0&&!e.airborne){const G=h.x-l,q=h.z-c,B=Math.hypot(G,q)||1,K=G/B,H=q/B;h.x+=K*(4.1-B)*.9,h.z+=H*(4.1-B)*.9;const it=Math.sin(h.heading)*h.speed,ut=Math.cos(h.heading)*h.speed,_t=(e.vx-it)*K+(e.vz-ut)*H,Dt=Math.max(0,_t);Dt>7?(h.wrecked=!0,h.wreckT=Oe.wreckLife,h.heading+=rt(-1.2,1.2),h.panic=1,a.spawnSpark(h.x,.6,h.z,Math.min(18,5+Dt),3,2+Dt*.1),Dt>10&&a.spawnDebris(h.x,.4,h.z,4,5),e.applyDamage((Dt-7)*Oe.hitDamage),e.vx-=K*Dt*.22,e.vz-=H*Dt*.22,o.push({t:"crash",x:h.x,z:h.z,impact:Math.min(22,Dt*.8),player:!0})):(h.panic=1,h.hitCd=.4)}else if(N<7.2&&h.nearMissCd<=0){const G=Math.sin(h.heading)*h.speed,q=Math.cos(h.heading)*h.speed,B=Math.hypot(e.vx-G,e.vz-q);B>Oe.nearMissSpeed&&e.speed>14&&(h.nearMissCd=1.6,h.panic=Math.min(1,h.panic+.6),o.push({t:"nearmiss",impact:B}))}}}}smokeNear(t,e,n){for(const i of this.list)!i.active||!i.wrecked||Math.abs(i.x-t)>90||Math.abs(i.z-e)>90||Math.random()<.3&&n.spawnSmoke(i.x,.8,i.z,1,!1,.2)}}class Mv{constructor(){E(this,"ctx",null);E(this,"out",null);E(this,"layers",[]);E(this,"fileNames",["pursuit","tension","nightmare","final-stand"]);E(this,"tier",0);E(this,"filesOk",!1);E(this,"started",!1);E(this,"procTimer",null);E(this,"nextNoteTime",0);E(this,"step",0);E(this,"bpm",128);E(this,"procTargetTier",0)}async init(t,e){this.ctx=t,this.out=e;const n=await Promise.all(this.fileNames.map(i=>this.loadFile(`audio/${i}.mp3`)));this.filesOk=n.every(i=>i!==null);for(let i=0;i<4;i++){const r=this.ctx.createGain();r.gain.value=0,r.connect(e),this.layers.push({src:null,gain:r,buffer:n[i]})}this.started=!0,this.filesOk?this.playLayer(0):this.startProcedural()}async loadFile(t){if(!this.ctx)return null;try{const e=await fetch(t);if(!e.ok)return null;const n=await e.arrayBuffer();return await this.ctx.decodeAudioData(n)}catch{return null}}playLayer(t){if(!this.ctx)return;const e=this.layers[t];if(!e||!e.buffer)return;if(e.src){try{e.src.stop()}catch{}e.src=null}const n=this.ctx.createBufferSource();n.buffer=e.buffer,n.loop=!0,n.connect(e.gain),n.start(),e.src=n}setTier(t){if(t=Math.max(0,Math.min(3,t)),!this.ctx||t===this.tier)return;this.tier=t;const e=this.ctx.currentTime;for(let n=0;n<this.layers.length;n++){const i=this.layers[n].gain,r=n===t?1:0;r>0&&!this.layers[n].src&&this.playLayer(n),i.gain.cancelScheduledValues(e),i.gain.setTargetAtTime(r,e,1.2)}this.filesOk||(this.procTargetTier=t)}duck(t=.5){if(!this.ctx||!this.out)return;const e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(this.out.gain.value,e),this.out.gain.linearRampToValueAtTime(t,e+.12),this.out.gain.linearRampToValueAtTime(1,e+1.4)}stop(){this.procTimer!==null&&(clearInterval(this.procTimer),this.procTimer=null);for(const t of this.layers){if(t.src){try{t.src.stop()}catch{}t.src=null}t.gain&&(t.gain.gain.value=0)}this.started=!1}startProcedural(){!this.ctx||!this.out||(this.nextNoteTime=this.ctx.currentTime+.1,this.step=0,this.procTimer=window.setInterval(()=>this.scheduler(),40))}scheduler(){if(!this.ctx)return;const t=60/this.bpm/4;for(;this.nextNoteTime<this.ctx.currentTime+.18;)this.playStep(this.step,this.nextNoteTime,t),this.nextNoteTime+=t,this.step=(this.step+1)%64}playStep(t,e,n){this.ctx,this.out;const i=this.procTargetTier,r=Math.floor(t/16),a=t%16,o=[55,58.27,61.74,65.41,73.42,77.78,82.41],l=o[0];if(a%8===0&&this.bass(e,l*(r%2===1?1.122:1),n*7,.3+i*.05),i>=2&&a%4===2&&this.bass(e,l*(r%2===1?1.122:1)*2,n*2.5,.14),i>=1&&(a===0||a===8||i>=3&&a===11)&&this.kick(e,i>=2?.5:.36),i>=1&&a%4===2&&this.hat(e,.08),i>=2&&a%2===1&&this.hat(e,.05),i>=2&&(a===4||a===12)&&this.snare(e,.3),i>=1&&a%2===0){const h=o[[0,2,4,3,5,4,2,6][t/2%8|0]%o.length];this.pluck(e,h*8,n*1.6,.075+i*.02)}t===0&&this.pad(e,n*16*4,l*4),i>=3&&(a===6||a===14)&&r%2===1&&this.pluck(e,o[6]*8,n*3,.1)}bass(t,e,n,i){const r=this.ctx,a=r.createOscillator();a.type="sawtooth",a.frequency.value=e;const o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(140,t+n);const l=r.createGain();l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(.001,t+n),a.connect(o).connect(l).connect(this.out),a.start(t),a.stop(t+n+.05)}kick(t,e){const n=this.ctx,i=n.createOscillator();i.type="sine",i.frequency.setValueAtTime(120,t),i.frequency.exponentialRampToValueAtTime(38,t+.12);const r=n.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),i.connect(r).connect(this.out),i.start(t),i.stop(t+.3)}hat(t,e){const n=this.ctx,r=n.createBuffer(1,n.sampleRate*.045,n.sampleRate),a=r.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/(a.length*.3));const o=n.createBufferSource();o.buffer=r;const l=n.createBiquadFilter();l.type="highpass",l.frequency.value=7e3;const c=n.createGain();c.gain.value=e,o.connect(l).connect(c).connect(this.out),o.start(t)}snare(t,e){const n=this.ctx,r=n.createBuffer(1,n.sampleRate*.14,n.sampleRate),a=r.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/(a.length*.4));const o=n.createBufferSource();o.buffer=r;const l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1800;const c=n.createGain();c.gain.value=e,o.connect(l).connect(c).connect(this.out),o.start(t)}pluck(t,e,n,i){const r=this.ctx,a=r.createOscillator();a.type="square",a.frequency.value=e;const o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,t),o.frequency.exponentialRampToValueAtTime(500,t+n);const l=r.createGain();l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(.001,t+n),a.connect(o).connect(l).connect(this.out),a.start(t),a.stop(t+n+.05)}pad(t,e,n){const i=this.ctx;for(const[r,a]of[[1,.045],[1.5,.03],[2,.02]]){const o=i.createOscillator();o.type="sawtooth",o.frequency.value=n*r,o.detune.value=(Math.random()*2-1)*8;const l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=300;const c=i.createGain();c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(a,t+e*.3),c.gain.linearRampToValueAtTime(.001,t+e),o.connect(l).connect(c).connect(this.out),o.start(t),o.stop(t+e)}}}class Sv{constructor(){E(this,"ctx",null);E(this,"master");E(this,"musicBus");E(this,"sfxBus");E(this,"engineBus");E(this,"music",new Mv);E(this,"engOsc1",null);E(this,"engOsc2",null);E(this,"engNoise",null);E(this,"engNoiseFilter",null);E(this,"engGain1");E(this,"engGain2");E(this,"engGainN");E(this,"skidSrc",null);E(this,"skidGain");E(this,"skidFilter");E(this,"windSrc",null);E(this,"windGain");E(this,"sirens",[]);E(this,"noiseBuffer",null);E(this,"heartT",0);E(this,"heliSrc",null);E(this,"heliGain");E(this,"heliPanner",null);E(this,"heliLfo",null);E(this,"heliLfoGain");E(this,"masterFilter",null);E(this,"volumes",{music:.8,sfx:.9,engine:.75});E(this,"ready",!1)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.master=e.createGain(),this.masterFilter=e.createBiquadFilter(),this.masterFilter.type="lowpass",this.masterFilter.frequency.value=2e4,this.master.connect(this.masterFilter).connect(e.destination),this.musicBus=e.createGain(),this.sfxBus=e.createGain(),this.engineBus=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.musicBus.connect(n),this.sfxBus.connect(n),this.engineBus.connect(n),n.connect(this.master),this.applyVolumes(),this.buildEngine(),this.buildSkid(),this.buildWind(),this.buildSirens(),this.buildHeli(),this.ready=!0,this.music.init(e,this.musicBus)}noise(){const t=this.ctx;if(this.noiseBuffer)return this.noiseBuffer;const e=t.sampleRate*1.2,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return this.noiseBuffer=n,n}applyVolumes(){this.ctx&&(this.musicBus.gain.value=this.volumes.music,this.sfxBus.gain.value=this.volumes.sfx,this.engineBus.gain.value=this.volumes.engine)}setVolumes(t,e,n){this.volumes={music:t,sfx:e,engine:n},this.applyVolumes()}buildEngine(){const t=this.ctx;this.engOsc1=t.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc2=t.createOscillator(),this.engOsc2.type="square",this.engGain1=t.createGain(),this.engGain1.gain.value=0,this.engGain2=t.createGain(),this.engGain2.gain.value=0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=900,this.engOsc1.connect(this.engGain1).connect(e).connect(this.engineBus),this.engOsc2.connect(this.engGain2).connect(this.engineBus),this.engOsc1.start(),this.engOsc2.start(),this.engNoise=t.createBufferSource(),this.engNoise.buffer=this.noise(),this.engNoise.loop=!0,this.engNoiseFilter=t.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.frequency.value=500,this.engNoiseFilter.Q.value=.6,this.engGainN=t.createGain(),this.engGainN.gain.value=0,this.engNoise.connect(this.engNoiseFilter).connect(this.engGainN).connect(this.engineBus),this.engNoise.start()}buildSkid(){const t=this.ctx;this.skidSrc=t.createBufferSource(),this.skidSrc.buffer=this.noise(),this.skidSrc.loop=!0,this.skidFilter=t.createBiquadFilter(),this.skidFilter.type="bandpass",this.skidFilter.frequency.value=950,this.skidFilter.Q.value=2.2,this.skidGain=t.createGain(),this.skidGain.gain.value=0,this.skidSrc.connect(this.skidFilter).connect(this.skidGain).connect(this.sfxBus),this.skidSrc.start()}buildWind(){const t=this.ctx;this.windSrc=t.createBufferSource(),this.windSrc.buffer=this.noise(),this.windSrc.loop=!0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=420,this.windGain=t.createGain(),this.windGain.gain.value=0,this.windSrc.connect(e).connect(this.windGain).connect(this.sfxBus),this.windSrc.start()}buildSirens(){const t=this.ctx;for(let e=0;e<Ng;e++){const n=t.createOscillator();n.type="triangle",n.frequency.value=720;const i=t.createOscillator();i.type="sine",i.frequency.value=.62+e*.07;const r=t.createGain();r.gain.value=165,i.connect(r).connect(n.frequency);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=2400;const o=t.createGain();o.gain.value=0;const l=t.createPanner();l.panningModel="equalpower",l.distanceModel="exponential",l.refDistance=14,l.maxDistance=320,l.rolloffFactor=1.6,n.connect(a).connect(o).connect(l).connect(this.sfxBus),n.start(),i.start(),this.sirens.push({osc:n,lfo:i,lfoGain:r,gain:o,panner:l,filter:a,phase:Math.random()*6})}}buildHeli(){const t=this.ctx;this.heliSrc=t.createBufferSource(),this.heliSrc.buffer=this.noise(),this.heliSrc.loop=!0;const e=t.createBiquadFilter();e.type="bandpass",e.frequency.value=220,e.Q.value=.8,this.heliLfo=t.createOscillator(),this.heliLfo.type="square",this.heliLfo.frequency.value=13,this.heliLfoGain=t.createGain(),this.heliLfoGain.gain.value=.5;const n=t.createGain();n.gain.value=.5,this.heliLfo.connect(this.heliLfoGain).connect(n.gain),this.heliPanner=t.createPanner(),this.heliPanner.panningModel="equalpower",this.heliPanner.distanceModel="exponential",this.heliPanner.refDistance=20,this.heliPanner.maxDistance=260,this.heliGain=t.createGain(),this.heliGain.gain.value=0,this.heliSrc.connect(e).connect(n).connect(this.heliGain).connect(this.heliPanner).connect(this.sfxBus),this.heliSrc.start(),this.heliLfo.start()}update(t,e,n,i,r,a,o,l,c){if(!this.ready||!this.ctx)return;const h=this.ctx,u=h.currentTime,d=h.listener;d.positionX?(d.positionX.value=r,d.positionY.value=a,d.positionZ.value=o,d.forwardX.value=0,d.forwardY.value=-.4,d.forwardZ.value=1,d.upX.value=0,d.upY.value=1,d.upZ.value=0):d.setPosition(r,a,o);const f=!l&&e.health>0,x=40+e.rpm*82,g=Tt(e.speed/66,0,1)*30;if(this.engOsc1){const v=x+g+(e.nitroActive?26:0);this.engOsc1.frequency.setTargetAtTime(v,u,.03),this.engOsc2.frequency.setTargetAtTime(v*.5,u,.03);const C=f?.16+e.inThrottle*.2+(e.nitroActive?.14:0):0;this.engGain1.gain.setTargetAtTime(C,u,.08),this.engGain2.gain.setTargetAtTime(C*.4,u,.08),this.engNoiseFilter.frequency.setTargetAtTime(320+e.speed*9,u,.1),this.engGainN.gain.setTargetAtTime(f?.02+e.inThrottle*.05:0,u,.1)}const m=f?we(e.slip*(e.speed>6?1:0)):0;this.skidGain.gain.setTargetAtTime(m*.3,u,.05),this.skidFilter.frequency.setTargetAtTime(650+m*1e3,u,.1),this.windGain.gain.setTargetAtTime(f?we((e.speed-18)/60)*.16:0,u,.15);const M=n.filter(v=>v.active&&(v.state==="DRIVE"||v.state==="SPAWN"||v.state==="STAGGER")).sort((v,C)=>Qt(v.x,v.z,e.x,e.z)-Qt(C.x,C.z,e.x,e.z));for(let v=0;v<this.sirens.length;v++){const C=this.sirens[v],A=M[v];if(A&&!l){C.panner.positionX?C.panner.positionX.value=A.x:C.panner.setPosition(A.x,1,A.z),C.panner.positionZ&&(C.panner.positionZ.value=A.z),C.panner.positionY&&(C.panner.positionY.value=1);const b=1-we(Qt(A.x,A.z,e.x,e.z)/300);C.gain.gain.setTargetAtTime(.045+b*.16,u,.2)}else C.gain.gain.setTargetAtTime(0,u,.3)}const _=i.find(v=>v.active);if(_&&this.heliPanner&&!l?(this.heliPanner.positionX?this.heliPanner.positionX.value=_.x:this.heliPanner.setPosition(_.x,_.y,_.z),this.heliPanner.positionZ&&(this.heliPanner.positionZ.value=_.z),this.heliPanner.positionY&&(this.heliPanner.positionY.value=_.y),this.heliGain.gain.setTargetAtTime(.34,u,.4),this.heliLfo.frequency.setTargetAtTime(12.5,u,.5)):this.heliGain&&this.heliGain.gain.setTargetAtTime(0,u,.5),f&&e.health<30&&!l&&(this.heartT-=t,this.heartT<=0)){const v=.5+(30-e.health)/30*.55;this.heartT=v,this.heartbeat()}this.masterFilter&&this.masterFilter.frequency.setTargetAtTime(c?900:2e4,u,.1)}burst(t,e,n,i="lowpass"){if(!this.ready)return;const r=this.ctx,a=r.sampleRate*t,o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let d=0;d<a;d++)l[d]=(Math.random()*2-1)*Math.exp(-d/(a*.35));const c=r.createBufferSource();c.buffer=o;const h=r.createBiquadFilter();h.type=i,h.frequency.value=e;const u=r.createGain();u.gain.value=n,c.connect(h).connect(u).connect(this.sfxBus),c.start()}thump(t,e,n,i){if(!this.ready)return;const r=this.ctx,a=r.createOscillator();a.type="sine",a.frequency.setValueAtTime(t,r.currentTime),a.frequency.exponentialRampToValueAtTime(e,r.currentTime+n);const o=r.createGain();o.gain.setValueAtTime(i,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+n),a.connect(o).connect(this.sfxBus),a.start(),a.stop(r.currentTime+n+.05)}crash(t){const e=we(t/26);this.burst(.22+e*.25,900+e*2200,.24+e*.5),this.thump(90,32,.22+e*.2,.5+e*.4)}barrierBreak(){this.burst(.3,2600,.4,"bandpass"),this.burst(.12,700,.3)}wreckBoom(){this.burst(.5,500,.5),this.thump(70,26,.4,.7),this.burst(.7,1400,.2,"bandpass")}droneBoom(){this.burst(.35,1800,.45,"bandpass"),this.thump(120,40,.3,.55)}landHard(){this.thump(70,30,.25,.6),this.burst(.15,500,.3)}nitroWhoosh(){if(!this.ready)return;const t=this.ctx,e=t.sampleRate*.7,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=(Math.random()*2-1)*Math.pow(1-l/e,.6);const r=t.createBufferSource();r.buffer=n;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(300,t.currentTime),a.frequency.exponentialRampToValueAtTime(3600,t.currentTime+.5),a.Q.value=1.4;const o=t.createGain();o.gain.value=.5,r.connect(a).connect(o).connect(this.sfxBus),r.start()}heartbeat(){this.thump(62,40,.14,.5),setTimeout(()=>this.thump(56,36,.12,.38),170)}warnKlaxon(){if(!this.ready)return;const t=this.ctx;for(let e=0;e<3;e++){const n=t.createOscillator();n.type="square",n.frequency.value=e%2===0?440:330;const i=t.createGain(),r=t.currentTime+e*.13;i.gain.setValueAtTime(1e-4,r),i.gain.linearRampToValueAtTime(.12,r+.01),i.gain.linearRampToValueAtTime(1e-4,r+.11),n.connect(i).connect(this.sfxBus),n.start(r),n.stop(r+.13)}}uiMove(){this.ready&&this.thump(880,660,.05,.08)}radioBlip(){if(!this.ready)return;const t=this.ctx;this.burst(.06,2400,.18,"bandpass"),this.thump(1100,700,.04,.05);const e=t.createOscillator();e.type="square",e.frequency.setValueAtTime(1800,t.currentTime),e.frequency.exponentialRampToValueAtTime(300,t.currentTime+.05);const n=t.createGain();n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.linearRampToValueAtTime(.06,t.currentTime+.008),n.gain.linearRampToValueAtTime(1e-4,t.currentTime+.05),e.connect(n).connect(this.sfxBus),e.start(),e.stop(t.currentTime+.07)}uiSelect(){this.ready&&this.thump(660,990,.09,.14)}uiBack(){this.ready&&this.thump(440,220,.12,.12)}musicTier(t){this.music.setTier(t)}duckMusic(){this.music.duck(.55)}}class Rh{constructor(){E(this,"el",{});E(this,"warnings",[]);E(this,"warnCooldown",0);E(this,"lastHeatStars",0);E(this,"threatEls",[]);E(this,"threatLabels",[]);E(this,"threatArrows",[]);E(this,"onAction",null);E(this,"onSettingChanged",null);E(this,"uiMove",()=>{});E(this,"uiSelect",()=>{});E(this,"dispatchTimer");const t=["loading","loading-fill","loading-text","menu","menu-best","menu-nav","panel-records","panel-controls","panel-settings","records-body","hud","hud-time","hud-best","hud-dist","hud-count","hud-kills","hud-nearmiss","hud-heat-stars","hud-heat-name","hud-speed","hud-gear","hud-drift","hud-drift-val","hud-drift-fill","bar-health","bar-nitro","minimap","fps","busted","busted-arc","warnings","toasts","hud-hint","dispatch","dispatch-text","pause","pause-time","gameover","go-reason","go-sub","go-newbest","go-time","go-grid","go-retry","go-menu","fatal","fatal-msg","fx-flash","fx-damage","fx-slowmo","set-quality","set-adaptive","set-density","set-shake","set-flash","set-music","set-sfx","set-engine","set-minimap","set-fps","val-shake","val-music","val-sfx","val-engine"];for(const e of t)this.el[e]=document.getElementById(e);this.bindMenu(),this.bindSettings(),this.buildThreats()}buildThreats(){const t=document.getElementById("threats");if(t)for(let e=0;e<6;e++){const n=document.createElement("div");n.className="threat",n.style.display="none";const i=document.createElement("div");i.className="t-arrow";const r=document.createElement("div");r.className="t-label",n.appendChild(i),n.appendChild(r),t.appendChild(n),this.threatEls.push(n),this.threatArrows.push(i),this.threatLabels.push(r)}}updateThreats(t){for(let e=0;e<this.threatEls.length;e++){const n=this.threatEls[e];if(e>=t.length){n.style.display!=="none"&&(n.style.display="none");continue}const i=t[e];n.style.display="block",n.dataset.kind=i.kind,n.classList.toggle("marker",i.marker===!0),n.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`,this.threatArrows[e].style.transform=`rotate(${i.angle.toFixed(3)}rad)`,this.threatLabels[e].textContent=i.label;const r=we(1-i.d/330);n.style.opacity=String((.4+r*.6).toFixed(2))}}bindMenu(){document.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.action;this.onAction&&this.onAction(e)}),t.addEventListener("mouseenter",()=>this.uiMove())}),document.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>{this.hidePanels(),this.onAction&&this.onAction("close-panel")})}),this.el["go-retry"].addEventListener("click",()=>{this.uiSelect(),this.onAction&&this.onAction("start")}),this.el["go-menu"].addEventListener("click",()=>{this.uiSelect(),this.onAction&&this.onAction("quit")})}bindSettings(){const t=(n,i,r)=>{this.el[n].querySelectorAll("button").forEach(o=>{o.addEventListener("click",()=>{const l=r(o.dataset.v);this.onSettingChanged&&this.onSettingChanged(i,l),this.uiSelect()})})};t("set-quality","quality",Number),t("set-adaptive","adaptive",n=>n==="1"),t("set-density","density",Number),t("set-flash","reducedFlash",n=>n==="1"),t("set-minimap","minimap",n=>n==="1"),t("set-fps","showFps",n=>n==="1");const e=(n,i,r)=>{const a=this.el[n];a.addEventListener("input",()=>{const o=Number(a.value);this.el[r].textContent=o+"%",this.onSettingChanged&&this.onSettingChanged(i,o)}),a.addEventListener("change",()=>this.uiSelect())};e("set-shake","shake","val-shake"),e("set-music","musicVol","val-music"),e("set-sfx","sfxVol","val-sfx"),e("set-engine","engineVol","val-engine")}reflectSettings(t){this.setSeg("set-quality",String(t.quality)),this.setSeg("set-adaptive",t.adaptive?"1":"0"),this.setSeg("set-density",String(t.density)),this.setSeg("set-flash",t.reducedFlash?"1":"0"),this.setSeg("set-minimap",t.minimap?"1":"0"),this.setSeg("set-fps",t.showFps?"1":"0"),this.el["set-shake"].value=String(t.shake),this.el["val-shake"].textContent=t.shake+"%",this.el["set-music"].value=String(t.musicVol),this.el["val-music"].textContent=t.musicVol+"%",this.el["set-sfx"].value=String(t.sfxVol),this.el["val-sfx"].textContent=t.sfxVol+"%",this.el["set-engine"].value=String(t.engineVol),this.el["val-engine"].textContent=t.engineVol+"%"}setSeg(t,e){this.el[t].querySelectorAll("button").forEach(n=>{const i=n.dataset.v===e;n.classList.toggle("on",i)})}loadingProgress(t,e){this.el["loading-fill"].style.transform=`scaleX(${t})`,this.el["loading-text"].textContent=e}hideLoading(){this.el.loading.classList.add("hidden")}showMenu(){this.hideAll(),this.el.menu.classList.remove("hidden")}hidePanels(){this.el["panel-records"].classList.add("hidden"),this.el["panel-controls"].classList.add("hidden"),this.el["panel-settings"].classList.add("hidden")}showPanel(t){this.hidePanels();const e=t==="records"?"panel-records":t==="controls"?"panel-controls":"panel-settings";this.el[e].classList.remove("hidden")}isPanelOpen(){return!this.el["panel-records"].classList.contains("hidden")||!this.el["panel-controls"].classList.contains("hidden")||!this.el["panel-settings"].classList.contains("hidden")}setMenuBest(t){this.el["menu-best"].textContent=t.bestTime>0?`BEST SURVIVAL: ${In(t.bestTime)}s  |  RUNS: ${t.runs}`:"NO SURVIVAL DATA ON RECORD"}showHUD(){this.hideAll(),this.el.hud.classList.remove("hidden"),this.el["hud-hint"].classList.remove("hidden")}hideAll(){for(const t of["menu","hud","pause","gameover"])this.el[t].classList.add("hidden");this.el["hud-drift"].classList.add("hidden"),this.hidePanels(),this.el.busted.classList.add("hidden"),this.clearWarnings(),this.updateThreats([])}updateHUD(t){this.el["hud-time"].textContent=In(t.time),this.el["hud-best"].textContent=In(t.best),this.el["hud-dist"].textContent=t.dist>=1e3?(t.dist/1e3).toFixed(2)+" km":Math.round(t.dist)+" m",this.el["hud-count"].textContent=String(t.count),this.el["hud-kills"].textContent=String(t.kills),this.el["hud-nearmiss"].textContent=String(t.nearMiss),this.el["hud-speed"].textContent=String(Math.round(t.speed)),this.el["hud-gear"].textContent=t.gear===0?"R":"D"+t.gear;const e=this.el["bar-health"];if(e.style.transform=`scaleX(${t.health/100})`,e.classList.toggle("low",t.health<35),this.el["bar-nitro"].style.transform=`scaleX(${t.nitro/100})`,t.heat!==this.lastHeatStars){this.lastHeatStars=t.heat;const n=this.el["hud-heat-stars"];n.innerHTML="";for(let i=0;i<6;i++){const r=document.createElement("div");r.className="hs"+(i<t.heat?" on":""),n.appendChild(r)}this.el["hud-heat-name"].textContent=t.heatName}}showMinimap(t){this.el.minimap.style.display=t?"block":"none"}setFps(t){if(t===null){this.el.fps.classList.add("hidden");return}this.el.fps.classList.remove("hidden"),this.el.fps.textContent=t}driftMeter(t,e,n){const i=this.el["hud-drift"];if(!e){i.classList.add("hidden");return}i.classList.remove("hidden"),i.classList.toggle("hot",n>.72),this.el["hud-drift-val"].innerHTML=t+"&deg;",this.el["hud-drift-fill"].style.transform=`scaleX(${Math.min(1,n)})`}hideHint(){this.el["hud-hint"].classList.add("hidden")}showBusted(){this.el.busted.classList.remove("hidden")}hideBusted(){this.el.busted.classList.add("hidden")}bustedProgress(t){this.el["busted-arc"].style.strokeDashoffset=String(326.7*(1-t))}warning(t,e,n=!1,i=!1){if(!i&&this.warnCooldown>0)return;this.warnCooldown=1.2;const r=document.createElement("div");r.className="warning"+(n?" cyan":"");const a=document.createElement("div");a.className="w-main",a.textContent=t;const o=document.createElement("div");for(o.className="w-sub",o.textContent=e,r.appendChild(a),r.appendChild(o),this.el.warnings.appendChild(r),this.warnings.push(r);this.warnings.length>2;)this.warnings.shift().remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>{r.remove();const l=this.warnings.indexOf(r);l!==-1&&this.warnings.splice(l,1)},420)},2600)}clearWarnings(){for(const t of this.warnings)t.remove();this.warnings.length=0,this.el.warnings.innerHTML=""}tickWarnCooldown(t){this.warnCooldown=Math.max(0,this.warnCooldown-t)}toast(t,e=""){const n=document.createElement("div");for(n.className="toast "+e,n.textContent=t,this.el.toasts.appendChild(n),setTimeout(()=>n.remove(),2100);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove()}dispatch(t){const e=this.el.dispatch,n=this.el["dispatch-text"];n.textContent=t.toUpperCase(),e.style.opacity="1",this.dispatchTimer&&window.clearTimeout(this.dispatchTimer),this.dispatchTimer=window.setTimeout(()=>{e.style.opacity="0"},4200)}hideDispatch(){this.el.dispatch.style.opacity="0",this.dispatchTimer&&window.clearTimeout(this.dispatchTimer)}redFlash(t){const e=this.el["fx-flash"];e.style.opacity=String(Math.min(.5,t)),setTimeout(()=>{e.style.opacity="0"},90)}damageVignette(t){this.el["fx-damage"].style.opacity=String(t)}slowmoTint(t){this.el["fx-slowmo"].style.opacity=t?"1":"0"}showPause(t){this.el.pause.classList.remove("hidden"),this.el["pause-time"].textContent=`SURVIVED ${In(t)}s`}hidePause(){this.el.pause.classList.add("hidden")}showPauseSettings(){this.el.pause.classList.add("hidden"),this.el.hud.classList.remove("hidden"),this.showPanel("settings")}showGameOver(t,e){this.hideAll(),this.el.gameover.classList.remove("hidden"),this.el["go-reason"].textContent=t,this.el["go-sub"].textContent=t==="WRECKED"?"THE CITY CLAIMED ANOTHER CAR.":"THEY TOOK YOU ALIVE. THERE WAS NO WAY OUT.",this.el["go-time"].textContent=In(e.finalTime)+"s";const n=e.finalTime>e.bestTime&&e.finalTime>0;this.el["go-newbest"].classList.toggle("hidden",!n);const i=[[In(e.time)+"s","SURVIVAL TIME"],[e.penalties>0?`-${e.penalties.toFixed(1)}s`:"0.0s","TIME PENALTIES"],[String(e.maxPursuers),"MAX PURSUERS"],[String(e.kills),"UNITS DISABLED"],[String(e.nearMiss),"NEAR MISSES"],[Math.round(e.maxSpeed*3.6)+" km/h","TOP SPEED"],[e.driftMeters>=1e3?(e.driftMeters/1e3).toFixed(2)+" km":Math.round(e.driftMeters)+" m","DISTANCE DRIFTED"],[e.distance>=1e3?(e.distance/1e3).toFixed(2)+" km":Math.round(e.distance)+" m","DISTANCE"],[String(e.pitsSurvived),"PIT MANEUVERS SURVIVED"],[String(e.boxesEscaped),"BOX-INS ESCAPED"],[String(e.routesLearned),"THEY LEARNED YOUR ROUTES"],[In(e.bestTime)+"s","PERSONAL BEST"]],r=this.el["go-grid"];r.innerHTML="";for(const[a,o]of i){const l=document.createElement("div");l.className="go-cell";const c=document.createElement("div");c.className="gv",c.textContent=a;const h=document.createElement("div");h.className="gk",h.textContent=o,l.appendChild(c),l.appendChild(h),r.appendChild(l)}}fatal(t){this.el.fatal.classList.remove("hidden"),this.el["fatal-msg"].textContent=t}updateCamLabel(t){}}E(Rh,"CAM_MODES",As);class yv{constructor(){E(this,"keys",new Set);E(this,"pressedThisFrame",new Set);E(this,"edgeKeys",new Set);E(this,"throttle",0);E(this,"brake",0);E(this,"steer",0);E(this,"handbrake",0);E(this,"nitro",0);E(this,"gamepadIndex",-1);E(this,"gpCache",null);E(this,"gpPrev",[]);E(this,"enabled",!0);E(this,"onAnyInput",null);E(this,"keydown",t=>{if(t.repeat){Lc.includes(t.code)&&t.preventDefault();return}Lc.includes(t.code)&&t.preventDefault(),this.keys.add(t.code),this.edgeKeys.add(t.code),this.onAnyInput&&this.onAnyInput()});E(this,"keyup",t=>{this.keys.delete(t.code)})}attach(){window.addEventListener("keydown",this.keydown,{passive:!1}),window.addEventListener("keyup",this.keyup,{passive:!1}),window.addEventListener("blur",()=>{this.keys.clear(),this.gpCache=null})}setEnabled(t){this.enabled=t}kdown(t){return this.keys.has(t)}kedge(t){return this.edgeKeys.has(t)}poll(){let t=this.kdown("KeyW")||this.kdown("ArrowUp")?1:0,e=this.kdown("KeyS")||this.kdown("ArrowDown")?1:0,n=0;(this.kdown("KeyA")||this.kdown("ArrowLeft"))&&(n-=1),(this.kdown("KeyD")||this.kdown("ArrowRight"))&&(n+=1);let i=this.kdown("Space")?1:0,r=this.kdown("ShiftLeft")||this.kdown("ShiftRight")?1:0;this.pollGamepad();const a=this.gpCache;if(a){const o=a.axes[0]??0;Math.abs(o)>.12&&(n=o);const l=a.buttons[7]?.value??0,c=a.buttons[6]?.value??0;l>.05&&(t=Math.max(t,l)),c>.05&&(e=Math.max(e,c)),a.buttons[0]?.pressed&&(i=1),a.buttons[2]?.pressed&&(r=1)}this.throttle=t,this.brake=e,this.steer=n,this.handbrake=i,this.nitro=r}pollGamepad(){if(!navigator.getGamepads)return;const t=navigator.getGamepads();let e=null;for(const n of t)if(n&&n.connected){e=n;break}if(this.gpCache=e,e){this.gamepadIndex=e.index;for(let n=0;n<e.buttons.length;n++){const i=e.buttons[n].pressed,r=this.gpPrev[n]??!1;i&&!r&&this.edgeKeys.add("GP"+n),this.gpPrev[n]=i}}}cameraPressed(){return this.kedge("KeyC")||this.edgeKeys.has("GP3")}resetPressed(){return this.kedge("KeyR")||this.edgeKeys.has("GP1")}pausePressed(){return this.kedge("Escape")||this.edgeKeys.has("GP9")}confirmPressed(){return this.kedge("Enter")||this.kedge("Space")||this.edgeKeys.has("GP0")}navUp(){return this.kedge("KeyW")||this.kedge("ArrowUp")||this.edgeKeys.has("GP12")}navDown(){return this.kedge("KeyS")||this.kedge("ArrowDown")||this.edgeKeys.has("GP13")}navLeft(){return this.kedge("KeyA")||this.kedge("ArrowLeft")||this.edgeKeys.has("GP14")}navRight(){return this.kedge("KeyD")||this.kedge("ArrowRight")||this.edgeKeys.has("GP15")}anyEdge(){return this.edgeKeys.size>0}endFrame(){this.edgeKeys.clear(),this.pressedThisFrame.clear()}}const Lc=["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","Escape","Tab"],Ph="noescape.settings.v1",Lh="noescape.records.v1",Ia={bestTime:0,bestMaxPursuers:0,bestKills:0,bestDistance:0,bestNearMiss:0,runs:0,lastTime:0};function Tv(){try{const s=localStorage.getItem(Ph);if(!s)return{...ba};const t=JSON.parse(s);return{...ba,...t}}catch{return{...ba}}}function Ev(s){try{localStorage.setItem(Ph,JSON.stringify(s))}catch{}}function wv(){try{const s=localStorage.getItem(Lh);return s?{...Ia,...JSON.parse(s)}:{...Ia}}catch{return{...Ia}}}function bv(s){try{localStorage.setItem(Lh,JSON.stringify(s))}catch{}}class Av{constructor(t){E(this,"renderer");E(this,"city");E(this,"effects");E(this,"meshes");E(this,"minimap");E(this,"player",new av);E(this,"director");E(this,"physics",new vv);E(this,"traffic",new _v);E(this,"audio",new Sv);E(this,"ui",new Rh);E(this,"input",new yv);E(this,"settings");E(this,"records");E(this,"mode","boot");E(this,"time",0);E(this,"penalties",0);E(this,"kills",0);E(this,"nearMiss",0);E(this,"bustT",0);E(this,"pitsSurvived",0);E(this,"hitStopT",0);E(this,"fovPulse",0);E(this,"menuAngle",0);E(this,"goAngle",0);E(this,"goConfirmT",0);E(this,"camModeIdx",0);E(this,"camPos",new I(0,6,-14));E(this,"camLook",new I);E(this,"trauma",0);E(this,"fov",64);E(this,"timeScale",1);E(this,"slowmoT",0);E(this,"slowmoCd",0);E(this,"warned100",!1);E(this,"surroundedCd",0);E(this,"critCd",0);E(this,"noWayOutCd",0);E(this,"lastHeatTier",0);E(this,"prevAirborne",!1);E(this,"prevNitro",!1);E(this,"driftToastStage",0);E(this,"wreckSmokeT",0);E(this,"frameAcc",0);E(this,"frameN",0);E(this,"fpsTimer",0);E(this,"avgMs",16);E(this,"hudT",0);E(this,"mapT",0);E(this,"threatScratch",[]);E(this,"tmpV",new I);E(this,"shadowScratch",[]);this.settings=Tv(),this.records=wv(),this.renderer=new zg(t),this.renderer.setQuality(this.settings.quality),this.renderer.setAdaptive(this.settings.adaptive),this.city=new Gg,this.city.build(this.renderer.scene,this.renderer.renderer),this.effects=new Vg(this.renderer.scene),this.meshes=new sv(this.renderer.scene),this.director=new mv(this.meshes,this.effects),this.minimap=new rv(document.getElementById("minimap")),this.wireUI(),this.input.attach(),this.input.onAnyInput=()=>this.audio.init(),this.player.reset(0,0,0),this.traffic.reset(this.player),this.traffic.onUndercover=(e,n,i)=>this.director.flipUndercover(e,n,i),this.audio.volumes={music:this.settings.musicVol/100,sfx:this.settings.sfxVol/100,engine:this.settings.engineVol/100},this.ui.reflectSettings(this.settings),this.ui.showMinimap(this.settings.minimap),this.ui.setMenuBest(this.records),this.director.spawnPatrols(this.city,12,this.player),this.mode="menu",this.ui.showMenu(),this.resize()}wireUI(){this.ui.uiMove=()=>this.audio.uiMove(),this.ui.uiSelect=()=>this.audio.uiSelect(),this.ui.onAction=t=>{switch(this.audio.init(),t){case"start":this.audio.uiSelect(),this.startRun();break;case"records":this.ui.showPanel("records"),this.renderRecords();break;case"controls":this.ui.showPanel("controls");break;case"settings":this.ui.showPanel("settings");break;case"close-panel":this.audio.uiBack();break;case"resume":this.resume();break;case"restart":this.audio.uiSelect(),this.startRun();break;case"pause-settings":this.ui.showPauseSettings();break;case"quit":this.audio.uiBack(),this.toMenu();break}},this.ui.onSettingChanged=(t,e)=>{const n=this.settings;n[t]=e,Ev(this.settings),this.applySettings(t)}}applySettings(t){const e=this.settings;switch(t){case"quality":this.renderer.setQuality(e.quality);break;case"adaptive":this.renderer.setAdaptive(e.adaptive);break;case"musicVol":case"sfxVol":case"engineVol":this.audio.setVolumes(e.musicVol/100,e.sfxVol/100,e.engineVol/100);break;case"minimap":this.ui.showMinimap(e.minimap);break;case"showFps":e.showFps||this.ui.setFps(null);break}}renderRecords(){const t=this.records,e=[["BEST SURVIVAL",t.bestTime>0?In(t.bestTime)+"s":"---",!0],["LAST RUN",t.lastTime>0?In(t.lastTime)+"s":"---",!1],["TOTAL PURSUITS",String(t.runs),!1],["MAX PURSUERS",t.bestMaxPursuers>0?String(t.bestMaxPursuers):"---",!1],["UNITS DISABLED",t.bestKills>0?String(t.bestKills):"---",!1],["NEAR MISSES",t.bestNearMiss>0?String(t.bestNearMiss):"---",!1],["BEST DISTANCE",t.bestDistance>0?t.bestDistance>=1e3?(t.bestDistance/1e3).toFixed(2)+" km":Math.round(t.bestDistance)+" m":"---",!1]],n=document.getElementById("records-body");n.innerHTML="";for(const[i,r,a]of e){const o=document.createElement("div");o.className="rec-row";const l=document.createElement("span");l.className="rk",l.textContent=i;const c=document.createElement("span");c.className="rv"+(a?" gold":""),c.textContent=r,o.appendChild(l),o.appendChild(c),n.appendChild(o)}}resize(){this.renderer.resize(window.innerWidth,window.innerHeight)}startRun(){this.mode="playing",this.time=0,this.penalties=0,this.kills=0,this.nearMiss=0,this.bustT=0,this.trauma=0,this.timeScale=1,this.slowmoT=0,this.slowmoCd=0,this.warned100=!1,this.surroundedCd=0,this.critCd=0,this.noWayOutCd=0,this.lastHeatTier=0,this.driftToastStage=0,this.pitsSurvived=0,this.hitStopT=0,this.fovPulse=0,this.physics.events.length=0,this.player.reset(0,0,0),this.director.reset(),this.traffic.reset(this.player),this.effects.clear(),this.ui.hideAll(),this.ui.hideDispatch(),this.ui.showHUD(),this.ui.showMinimap(this.settings.minimap),this.ui.hideHint(),this.ui.lastHeatStars=-1,this.ui.warning("THEY ARE COMING.","SURVIVE.",!1,!0),this.audio.init(),this.audio.musicTier(0),this.audio.duckMusic();const t=Ec.CHASE;this.camPos.set(this.player.x,t.height,this.player.z-t.dist),this.camLook.set(this.player.x,1,this.player.z+t.look)}toMenu(){this.mode="menu",this.director.reset(),this.effects.clear(),this.player.reset(0,0,0),this.traffic.reset(this.player),this.director.spawnPatrols(this.city,12,this.player),this.ui.hideAll(),this.ui.hideDispatch(),this.ui.showMenu(),this.ui.setMenuBest(this.records),this.ui.hidePanels(),this.audio.musicTier(0)}resume(){this.mode==="paused"&&(this.mode="playing",this.ui.hidePause(),this.audio.init())}pause(){this.mode==="playing"&&(this.mode="paused",this.ui.showPause(this.time),this.audio.uiBack())}frame(t){const e=Math.min(t/1e3,.06666666666666667);this.input.poll();const n=this.hitStopT>0?Wi.scale:1;this.hitStopT>0&&(this.hitStopT-=e);const i=this.slowmoT>0?.42:1;this.timeScale=di(this.timeScale,i*n,14,e),this.slowmoT>0&&(this.slowmoT-=e),this.slowmoCd=Math.max(0,this.slowmoCd-e);const r=e*this.timeScale;switch(this.mode){case"boot":this.renderer.render();break;case"menu":this.updateMenu(e);break;case"playing":this.updatePlaying(r,e);break;case"paused":break;case"gameover":this.updateGameOver(e);break}if(this.input.endFrame(),this.ui.tickWarnCooldown(e),this.frameAcc+=t,this.frameN++,this.fpsTimer+=e,this.fpsTimer>=1){this.avgMs=this.frameAcc/Math.max(1,this.frameN);const a=Math.round(1e3/Math.max(1,this.avgMs));this.settings.showFps&&this.ui.setFps(`${a} FPS`),this.mode==="playing"&&this.renderer.autoScale(this.avgMs)==="down"&&this.ui.toast("RESOLUTION SCALED FOR PERFORMANCE","bad"),this.frameAcc=0,this.frameN=0,this.fpsTimer=0}}updateMenu(t){if(this.input.confirmPressed()&&!this.ui.isPanelOpen()&&!(document.activeElement instanceof HTMLButtonElement)){this.audio.init(),this.audio.uiSelect(),this.startRun();return}this.menuAngle+=t*.16;const e=17;this.camPos.set(this.player.x+Math.sin(this.menuAngle)*e,4.6+Math.sin(this.menuAngle*.6)*1.2,this.player.z+Math.cos(this.menuAngle)*e),this.camLook.set(this.player.x,1,this.player.z),this.renderer.camera.position.copy(this.camPos),this.renderer.camera.lookAt(this.camLook),this.renderer.camera.fov=di(this.renderer.camera.fov,52,4,t),this.renderer.camera.updateProjectionMatrix(),this.renderer.setPostFX(performance.now()/1e3,.12,0),this.director.update(t,this.player,0,this.city,0,!1),this.traffic.update(t,this.player,this.director.police,!1,this.city,this.effects,this.physics.events),this.syncVisuals(t,0,!1),this.effects.update(t,performance.now()/1e3),this.city.update(performance.now()/1e3,this.settings.reducedFlash,this.camPos.x,this.camPos.z),this.audio.update(t,this.player,this.director.police,this.director.helis,this.camPos.x,this.camPos.y,this.camPos.z,!1,!1),this.renderer.render()}updatePlaying(t,e){const n=this.input;if(n.pausePressed()){this.pause();return}n.cameraPressed()&&(this.camModeIdx=(this.camModeIdx+1)%As.length,this.audio.uiSelect(),this.ui.toast("CAMERA: "+As[this.camModeIdx])),n.resetPressed()&&this.resetVehicle();const i=this.player;i.inThrottle=n.throttle,i.inBrake=n.brake,i.inSteer=Tt(n.steer,-1,1),i.inHandbrake=n.handbrake,i.inNitro=n.nitro,this.time+=t,i.update(t,{groundHeightAt:(r,a)=>this.city.groundHeightAt(r,a),isOnRoad:(r,a)=>this.city.graph.isOnRoad(r,a)}),this.director.update(t,i,this.time,this.city,this.settings.density,!0),this.physics.step(t,i,this.director.police,this.city,this.effects,this.slowmoT>0),this.traffic.update(t,i,this.director.police,!0,this.city,this.effects,this.physics.events),this.processEvents(),this.processDirectorEvents();for(const r of this.director.police)if(r.active&&r.state!=="WRECK"&&r.state!=="GONE"&&r.health<=0){const a=Qt(r.x,r.z,i.x,i.z)<9;this.director.wreck(r,a,this.effects)}if(i.wrecked){this.effects.explosion(i.x,.8,i.z,!0),this.audio.wreckBoom(),this.gameOver("WRECKED");return}if(this.updateBusted(t),i.airborne&&!this.prevAirborne&&i.vy>3&&(this.trauma=Math.min(1,this.trauma+.18),this.ui.toast("AIRBORNE"),this.audio.nitroWhoosh()),!i.airborne&&this.prevAirborne&&i.landedHard&&(i.applyDamage(4),this.trauma=Math.min(1,this.trauma+.3),this.audio.landHard(),this.effects.spawnSmoke(i.x,.4,i.z,4)),this.prevAirborne=i.airborne,i.nitroActive&&!this.prevNitro&&(this.audio.nitroWhoosh(),this.trauma=Math.min(1,this.trauma+.12)),this.prevNitro=i.nitroActive,i.slip>.22&&i.speed>8&&!i.airborne){const r=Math.sin(i.heading),a=Math.cos(i.heading),o=a,l=-r,c=i.x-r*1.66+o*1.04,h=i.z-a*1.66+l*1.04,u=i.x-r*1.66-o*1.04,d=i.z-a*1.66-l*1.04;this.effects.addSkid(c,h,u,d,i.slip,performance.now()/1e3);const f=i.drifting?2:1,p=.35+we(Math.abs(i.driftAngle)/.6)*.5;Math.random()<.65&&this.effects.spawnSmoke(c,.28,h,f,!1,p),Math.random()<.65&&this.effects.spawnSmoke(u,.28,d,f,!1,p)}else this.effects.endSkid();if(i.driftNitroPool>=1){const r=Math.floor(i.driftNitroPool);i.driftNitroPool-=r,i.nitro=Math.min(ze.nitroMax,i.nitro+r)}if(i.driftT>1.6&&this.driftToastStage===0&&(this.driftToastStage=1,this.ui.toast("SIDEWAYS. +NITRO","gold")),i.driftMeters>500&&this.driftToastStage===1&&(this.driftToastStage=2,this.ui.toast("500M DRIFTED. STYLE POINTS","gold")),i.driftMeters>2e3&&this.driftToastStage===2&&(this.driftToastStage=3,this.ui.toast("GHOST OF KOWLOON. 2KM SIDEWAYS","gold")),i.nitroActive&&this.effects.streaksEnabled){const r=Math.sin(i.heading),a=Math.cos(i.heading),o=a,l=-r;for(const c of[-.58,.58])this.effects.spawnStreak(i.x-r*2.7+o*c,.34,i.z-a*2.7+l*c,-i.vx*.42,0,-i.vz*.42,.38)}if(this.wreckSmokeT-=e,this.wreckSmokeT<=0){this.wreckSmokeT=.09;for(const r of this.director.police)!r.active||r.state!=="WRECK"||Math.abs(r.x-i.x)>110||Math.abs(r.z-i.z)>110||Math.random()<.5&&this.effects.spawnSmoke(r.x,1,r.z,1,!1,.15);this.traffic.smokeNear(i.x,i.z,this.effects)}if(i.health<45){const r=Math.sin(i.heading),a=Math.cos(i.heading);Math.random()<(i.health<25?.5:.22)&&this.effects.spawnSmoke(i.x+r*1.8,.9,i.z+a*1.8,1,i.health<25)}this.updateWarnings(),this.updateSlowmoTriggers(),this.updateCamera(e,i),this.updateAudioTier(),this.syncVisuals(t,this.time,!0),this.effects.update(e,performance.now()/1e3),this.city.update(performance.now()/1e3,this.settings.reducedFlash,this.renderer.camera.position.x,this.renderer.camera.position.z),this.audio.update(e,i,this.director.police,this.director.helis,this.renderer.camera.position.x,this.renderer.camera.position.y,this.renderer.camera.position.z,!1,this.timeScale<.9),this.ui.slowmoTint(this.timeScale<.9),this.hudT-=e,this.hudT<=0&&(this.hudT=.05,this.ui.updateHUD({time:Math.max(0,this.time-this.penalties),best:this.records.bestTime,dist:i.distance,count:this.director.stats.activeCount,kills:this.kills,nearMiss:this.nearMiss,heat:this.director.heat,heatName:this.director.heatName,speed:i.speed*3.6,gear:i.gear,health:i.health,nitro:i.nitro}),this.ui.driftMeter(Math.round(Math.abs(i.driftAngle)*57.2958),i.drifting&&i.speed>10,we(Math.abs(i.driftAngle)/.7))),this.mapT-=e,this.mapT<=0&&this.settings.minimap&&(this.mapT=.033,this.minimap.draw(i.x,i.z,i.heading,this.director.police,this.director.helis.find(r=>r.active)??null,this.director.drones,this.traffic.list,performance.now()/1e3)),this.updateThreats(i),this.ui.damageVignette(we((45-i.health)/45)*.8),this.renderer.render()}updateThreats(t){const e=this.renderer.camera,n=window.innerWidth,i=window.innerHeight,r=this.threatScratch;r.length=0;const a=this.director.police.filter(o=>o.active&&o.state==="DRIVE"&&!o.hidden&&(o.role==="INTERCEPT"||o.role==="PIT"||o.role==="RAM"||o.role==="ROLLBLOCK"||o.role==="BOX")&&Qt(o.x,o.z,t.x,t.z)<330).sort((o,l)=>Qt(o.x,o.z,t.x,t.z)-Qt(l.x,l.z,t.x,t.z)).slice(0,6);for(const o of a){const l=Qt(o.x,o.z,t.x,t.z);this.tmpV.set(o.x,1.1,o.z);const c=this.tmpV.clone().applyMatrix4(e.matrixWorldInverse).z;this.tmpV.set(o.x,1.1,o.z).project(e);let h=this.tmpV.x,u=this.tmpV.y;c>0&&(h=-h,u=-u);let d,f,p,x=!1;if(Math.abs(h)<.86&&Math.abs(u)<.78&&c<0)f=(h*.5+.5)*n,p=(1-(u*.5+.5))*i,d=0,x=!0;else{const m=.92/Math.max(1e-4,Math.abs(h)),M=.84/Math.max(1e-4,Math.abs(u)),_=Math.min(1,m,M),v=h*_,C=u*_;f=(v*.5+.5)*n,p=(1-(C*.5+.5))*i,d=Math.atan2(-C,v)}const g=o.role==="PIT"?"PIT":o.role==="RAM"?"RAM":o.role==="ROLLBLOCK"?"WALL":o.role==="BOX"?"BOX":"INTERCEPT";r.push({x:f,y:p,angle:d,kind:g,label:g,d:l,marker:x})}this.ui.updateThreats(r)}updateGameOver(t){if(this.goConfirmT>0)this.goConfirmT-=t;else if(this.input.confirmPressed()&&!(document.activeElement instanceof HTMLButtonElement)){this.audio.uiSelect(),this.startRun();return}this.goAngle+=t*.3;const e=15;this.camPos.set(this.player.x+Math.sin(this.goAngle)*e,6.5,this.player.z+Math.cos(this.goAngle)*e),this.camLook.set(this.player.x,1,this.player.z),this.renderer.camera.position.copy(this.camPos),this.renderer.camera.lookAt(this.camLook),this.director.update(t,this.player,this.time,this.city,this.settings.density,!1),this.traffic.update(t,this.player,this.director.police,!1,this.city,this.effects,this.physics.events),this.physics.events.length=0,this.syncVisuals(t,this.time,!1),this.effects.update(t,performance.now()/1e3),this.city.update(performance.now()/1e3,this.settings.reducedFlash,this.camPos.x,this.camPos.z),this.audio.update(t,this.player,this.director.police,this.director.helis,this.camPos.x,this.camPos.y,this.camPos.z,!1,!1),this.renderer.render()}processEvents(){const t=this.physics.events;for(const e of t)switch(e.t){case"crash":e.impact>5&&(this.audio.crash(e.impact),this.trauma=Math.min(1,this.trauma+e.impact*.012),e.player&&e.impact>14&&this.ui.redFlash(.18),e.player&&e.impact>Wi.threshold&&(this.hitStopT=Wi.duration));break;case"pit":{this.trauma=Math.min(1,this.trauma+.55),this.triggerSlowmo(.55,3.2),this.audio.crash(Math.max(10,e.impact)),this.audio.warnKlaxon(),this.ui.redFlash(.3),this.ui.warning("PIT MANEUVER","STEER INTO THE SLIDE. DO NOT LIFT.",!1,!0),this.ui.toast("PIT DETECTED — COUNTER-STEER","bad"),this.effects.spawnSpark(e.x,.7,e.z,30,4,8),this.hitStopT=Wi.duration,this.pitsSurvived++;break}case"wreck":e.byPlayer&&(this.kills++,this.player.nitro=Math.min(ze.nitroMax,this.player.nitro+ze.wreckNitro),this.ui.toast("PURSUER DISABLED  +NITRO","gold")),this.audio.wreckBoom();break;case"barrier":this.audio.barrierBreak(),this.trauma=Math.min(1,this.trauma+.06);break;case"nearmiss":{this.nearMiss++,this.player.nitro=Math.min(ze.nitroMax,this.player.nitro+ze.nearMissNitro),this.trauma=Math.min(1,this.trauma+.05),this.fovPulse=5.5,e.impact>42&&this.triggerSlowmo(.4,.35),this.nearMiss%5===0&&this.ui.toast(`${this.nearMiss} NEAR MISSES  +NITRO`);break}case"dronehit":this.audio.droneBoom(),this.ui.redFlash(.3),this.trauma=Math.min(1,this.trauma+.3),this.hitStopT=Wi.duration;break;case"warn":this.ui.warning("REINFORCEMENTS INBOUND","MULTIPLE CONTACTS CLOSING",!1),this.audio.warnKlaxon();break;case"roadblock":this.ui.warning("ROADBLOCK DETECTED","BREAK THROUGH OR AVOID",!1),this.audio.warnKlaxon();break;case"ambush":this.ui.warning("AMBUSH","INTERCEPTORS WAITING AHEAD",!1),this.audio.warnKlaxon();break;case"heli":this.ui.warning("AIR SUPPORT INBOUND","SPOTLIGHT ENGAGED",!1),this.audio.warnKlaxon();break}t.length=0}processDirectorEvents(){const t=this.director.events;for(const e of t)switch(e.t){case"wreck":e.byPlayer&&(this.kills++,this.player.nitro=Math.min(ze.nitroMax,this.player.nitro+ze.wreckNitro),this.ui.toast("PURSUER DISABLED  +NITRO","gold")),this.audio.wreckBoom();break;case"warn":this.ui.warning("REINFORCEMENTS INBOUND","MULTIPLE CONTACTS CLOSING",!1),this.audio.warnKlaxon();break;case"roadblock":this.ui.warning("ROADBLOCK DETECTED","BREAK THROUGH OR AVOID",!1),this.audio.warnKlaxon();break;case"ambush":this.ui.warning("AMBUSH","INTERCEPTORS WAITING AHEAD",!1),this.audio.warnKlaxon();break;case"heli":this.ui.warning("AIR SUPPORT INBOUND","SPOTLIGHT ENGAGED",!1),this.audio.warnKlaxon();break;case"pitwarn":this.ui.warning("PIT TEAM MOVING ON YOUR REAR QUARTER","SIDE-IMPACT INBOUND",!1,!0),this.audio.warnKlaxon();break;case"spike":this.trauma=Math.min(1,this.trauma+.45),this.ui.redFlash(.35),this.ui.warning("TIRES SHREDDED","GRIP AND SPEED DEGRADED — SURVIVE IT",!1,!0),this.audio.droneBoom(),this.effects.spawnSpark(e.x,.3,e.z,36,3,9);break;case"box":this.ui.warning("YOU ARE BEING BOXED IN","DO NOT STOP. DO NOT SLOW DOWN.",!1,!0),this.audio.warnKlaxon();break;case"dispatch":this.ui.dispatch(e.text),this.audio.radioBlip();break;case"rollingblock":this.ui.warning("ROLLING ROADBLOCK","A WALL IS FORMING ON YOUR LINE — FIND A GAP",!1,!0),this.audio.warnKlaxon();break;case"blind":this.ui.warning("THEY LOST THE LIGHT","YOU ARE UNDER COVER — PURSUIT DEGRADED",!0,!0);break;case"reacquire":this.ui.warning("VISUAL REACQUIRED","THEY HAVE EYES ON YOU AGAIN",!1,!0),this.audio.warnKlaxon();break;case"undercover":this.ui.warning("UNDERCOVER UNIT","AN UNMARKED CAR JUST BROKE COVER",!1,!0),this.audio.warnKlaxon(),this.ui.redFlash(.15);break;case"holdoff":this.ui.warning("THEY ARE HOLDING THE PERIMETER","BREAK THE CORDON BEFORE THEY CLOSE IT",!1,!0),this.audio.warnKlaxon();break;case"dronehit":this.audio.droneBoom(),this.ui.redFlash(.3),this.trauma=Math.min(1,this.trauma+.3),this.hitStopT=Wi.duration;break}t.length=0}triggerSlowmo(t,e){this.slowmoCd>0||(this.slowmoT=t,this.slowmoCd=t+e)}updateSlowmoTriggers(){for(const t of this.physics.events)t.t==="crash"&&t.player&&t.impact>24&&(this.triggerSlowmo(.45,5),this.ui.warning("CRITICAL IMPACT","HULL INTEGRITY FAILING",!1))}updateBusted(t){const e=this.player;let n=0;for(const r of this.director.police)!r.active||r.state==="WRECK"||r.state==="GONE"||r.hidden||Qt(r.x,r.z,e.x,e.z)<Ig&&n++;e.speed<Ug&&n>=Dg&&!e.airborne?this.bustT+=t:this.bustT=Math.max(0,this.bustT-t*1.8),this.bustT>.1?(this.ui.showBusted(),this.ui.bustedProgress(this.bustT/wc),this.bustT>=wc&&this.gameOver("BUSTED")):this.ui.hideBusted(),this.surroundedCd-=t,n>=8&&e.speed<16&&this.surroundedCd<=0&&(this.surroundedCd=14,this.ui.warning("YOU ARE SURROUNDED","NO CLEAN EXIT VECTOR",!1,!0),this.audio.warnKlaxon())}updateWarnings(){const t=this.player,e=this.director.heat;if(e>this.lastHeatTier){this.lastHeatTier=e;const n=mn[Math.min(e-1,mn.length-1)].name;this.ui.warning(`HEAT LEVEL: ${n}`,"ESCALATION IN PROGRESS",!1,!0),this.audio.warnKlaxon(),this.ui.redFlash(.12)}!this.warned100&&this.director.stats.activeCount>=100&&(this.warned100=!0,this.ui.warning("100+ HOSTILES DETECTED","ESCAPE PROBABILITY: NEGLIGIBLE",!1,!0),this.audio.warnKlaxon()),this.critCd-=.05,t.health<25&&this.critCd<=0&&(this.critCd=16,this.ui.warning("HULL CRITICAL","ENGINE SPUTTERING",!1),this.audio.warnKlaxon()),this.noWayOutCd-=.05,this.time>120&&this.noWayOutCd<=0?(this.noWayOutCd=28,this.ui.warning("NO WAY OUT.","THEY WILL NOT STOP.",!1,!0),this.audio.warnKlaxon()):this.time>75&&this.director.heat>=5&&this.noWayOutCd<=0&&(this.noWayOutCd=22,this.ui.warning("ESCAPE PROBABILITY: NEGLIGIBLE","SURRENDER IS STATISTICALLY OPTIMAL",!1,!0))}updateAudioTier(){const t=this.director.heat,e=t<3?0:t<4?1:t<5?2:3;this.audio.musicTier(e)}updateCamera(t,e){const n=this.renderer.camera,i=Ec[As[this.camModeIdx]],r=we(Math.abs(e.driftAngle)/.5);let a=e.heading;if(e.speed>10){const S=Math.atan2(e.vx,e.vz);a=e.heading+Te(S-e.heading)*r*.8}const o=Math.sin(a),l=Math.cos(a),c=l,h=-o,u=Tt(e.vL*.08,-1.4,1.4),d=Tt(e.speed/60,0,1)*1.8,f=e.x-o*(i.dist+d)+c*u,p=e.z-l*(i.dist+d)+h*u,x=r*.55,g=e.y*.6+i.height-x+(this.camModeIdx===3?0:Tt(e.speed*.012,0,1.4)),m=As[this.camModeIdx]==="HOOD"?22:7.5;this.camPos.x=di(this.camPos.x,f,m,t),this.camPos.y=di(this.camPos.y,g,m,t),this.camPos.z=di(this.camPos.z,p,m,t),this.trauma=Math.max(0,this.trauma-t*1.35);const M=Tt(e.speed/66,0,1)*.06+r*.05,_=(this.trauma*this.trauma+M)*(this.settings.shake/100)*i.shakeMul,v=performance.now()/1e3,C=Math.sin(v*61)*_*.9,A=Math.sin(v*53+1.7)*_*.7,b=Math.sin(v*47+.5)*_*.5;n.position.set(this.camPos.x+C,this.camPos.y+A,this.camPos.z);const R=i.look;this.camLook.set(e.x+o*R+e.vx*.12,e.y+1.1-x*.5,e.z+l*R+e.vz*.12),n.lookAt(this.camLook),n.rotation.z+=b-r*.045,this.fovPulse=di(this.fovPulse,0,7,t);const y=i.fov+Tt(e.speed/66,0,1)*20+(e.nitroActive?9:0)+r*5+this.fovPulse;if(this.fov=di(this.fov,y,5,t),Math.abs(n.fov-this.fov)>.05&&(n.fov=this.fov,n.updateProjectionMatrix()),this.renderer.setPostFX(v,Tt(e.speed/66,0,1),r),e.speed>30&&this.effects.streaksEnabled){const S=Math.floor((e.speed-30)/12)+1;for(let L=0;L<S;L++){const U=rt(0,Math.PI*2),N=rt(5,14);this.effects.spawnStreak(e.x+Math.sin(e.heading)*rt(2,10)+Math.sin(U)*N,rt(.5,4.5),e.z+Math.cos(e.heading)*rt(2,10)+Math.cos(U)*N,e.vx*1.4,0,e.vz*1.4)}}}resetVehicle(){const t=this.player,e=this.city.graph.snap(t.x,t.z);t.x=e.x,t.z=e.z,t.heading=this.city.graph.roadHeadingAt(t.x,t.z)===0?0:Math.PI/2,t.vx=0,t.vz=0,t.vy=0,t.airborne=!1,t.spinT=0,t.tireShredT=0,t.applyDamage(0),this.penalties+=bc,this.ui.toast(`-${bc.toFixed(1)}s TIME PENALTY`,"bad"),this.audio.uiBack(),this.ui.redFlash(.15)}syncVisuals(t,e,n){const i=this.player,r=we(Math.abs(i.driftAngle)/.6);this.meshes.syncPlayer(i.x,i.y,i.z,i.heading,i.roll,i.pitch,i.wheelSpin,i.steerAngle,i.inBrake>0&&i.vF>1,i.nitroActive,e,r),this.meshes.syncPolice(this.director.police,e,this.settings.reducedFlash,i.x,i.z),this.meshes.syncTraffic(this.traffic.list,i.x,i.z,Math.max(.008,Math.min(.05,t))),this.meshes.syncHeli(this.director.helis.find(o=>o.active)??null,e,this.settings.reducedFlash),this.meshes.syncDrones(this.director.drones);const a=this.shadowScratch;if(a.length=0,this.settings.quality>=1){a.push({x:i.x,z:i.z,s:2.6});for(const o of this.director.police)!o.active||o.state==="GONE"||o.hidden||Math.abs(o.x-i.x)>220||Math.abs(o.z-i.z)>220||a.push({x:o.x,z:o.z,s:o.r*1.35});for(const o of this.director.helis)o.active&&a.push({x:o.x,z:o.z,s:5.5})}this.meshes.syncShadows(a)}gameOver(t){if(this.mode==="gameover")return;this.mode="gameover",this.goConfirmT=1.2,this.goAngle=Math.atan2(this.renderer.camera.position.x-this.player.x,this.renderer.camera.position.z-this.player.z),this.ui.hideBusted(),this.ui.slowmoTint(!1),this.ui.damageVignette(0);const e=Math.max(0,this.time-this.penalties),n={time:this.time,maxPursuers:this.director.stats.maxSimultaneous,kills:this.kills,nearMiss:this.nearMiss,maxSpeed:this.player.maxSpeedSeen,distance:this.player.distance,driftMeters:this.player.driftMeters,penalties:this.penalties,finalTime:e,bestTime:this.records.bestTime,pitsSurvived:this.pitsSurvived,boxesEscaped:this.director.stats.boxesEscaped,routesLearned:this.director.stats.routesLearned},i=this.records;i.runs++,i.lastTime=e,e>i.bestTime&&(i.bestTime=e),i.bestMaxPursuers=Math.max(i.bestMaxPursuers,n.maxPursuers),i.bestKills=Math.max(i.bestKills,n.kills),i.bestNearMiss=Math.max(i.bestNearMiss,n.nearMiss),i.bestDistance=Math.max(i.bestDistance,n.distance),bv(i),this.ui.setMenuBest(i),setTimeout(()=>{this.ui.showGameOver(t,n)},900)}restart(){this.startRun()}getVitals(){const t=this.player;let e=0,n=0,i=0,r=0,a=0;for(const o of this.director.police)!o.active||o.state==="GONE"||o.state==="WRECK"||(o.role==="PIT"?e++:o.role==="RAM"?n++:o.role==="BOX"?i++:o.role==="INTERCEPT"?a++:r++);return JSON.stringify({mode:this.mode,time:+this.time.toFixed(2),speed:+(t.speed*3.6).toFixed(0),health:+t.health.toFixed(1),police:this.director.stats.activeCount,heat:this.director.heat,roles:{chase:r,inter:a,pit:e,ram:n,box:i},spin:+t.spinT.toFixed(2),shredded:+t.tireShredT.toFixed(1),fps:Math.round(1e3/Math.max(1,this.avgMs))})}}function Cv(){const s=document.getElementById("gl");let t;try{t=new Av(s)}catch(a){console.error("Boot failure:",a),document.getElementById("fatal").classList.remove("hidden"),document.getElementById("fatal-msg").textContent="WebGL could not be initialized: "+(a instanceof Error?a.message:String(a));return}window.game=t;let e=0;const n=setInterval(()=>{e=Math.min(1,e+Rv(.18,.4)),t.ui.loadingProgress(e,e<1?"CALIBRATING PURSUIT SYSTEMS...":"CITY ONLINE"),e>=1&&(clearInterval(n),setTimeout(()=>t.ui.hideLoading(),350))},130);window.addEventListener("resize",()=>t.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&t.mode==="playing"&&t.pause()}),window.NE={game:t,start:()=>t.startRun(),restart:()=>t.restart(),vitals:()=>t.getVitals(),mode:()=>t.mode,damage:a=>{t.player.applyDamage(a)},spawnPolice:a=>{const o=t.director;for(let l=0;l<a;l++){const c=Math.random()*Math.PI*2,h=120+Math.random()*150;o.acquire("SEDAN",t.player.x+Math.sin(c)*h,t.player.z+Math.cos(c)*h,Math.random()*Math.PI*2,"CHASE")}},keys:{down:a=>window.dispatchEvent(new KeyboardEvent("keydown",{code:a})),up:a=>window.dispatchEvent(new KeyboardEvent("keyup",{code:a}))},skipTo:a=>{t.time=a},forcePit:()=>{const o=t.director.police.filter(l=>l.active&&l.state==="DRIVE"&&l.role==="CHASE").sort((l,c)=>Math.hypot(l.x-t.player.x,l.z-t.player.z)-Math.hypot(c.x-t.player.x,c.z-t.player.z))[0];return o&&(o.role="PIT",o.pitPhase="APPROACH",o.pitSide=1,o.pitT=12),o?o.id:-1},forceBox:()=>{t.director.deployBoxIn(t.player)},spawnSpikes:()=>{const a=t.director,o=t.player;a.placeSpike(o.x+Math.sin(o.heading)*40,o.z+Math.cos(o.heading)*40,!0)},policeDump:()=>t.director.police.slice(0,200).map(o=>({id:o.id,role:o.role,state:o.state,type:o.type,d:Math.round(Math.hypot(o.x-t.player.x,o.z-t.player.z)),spd:Math.round(o.speed*3.6),pit:o.pitPhase}))};let i=performance.now();function r(a){requestAnimationFrame(r);const o=a-i;i=a,t.frame(o)}requestAnimationFrame(r),setTimeout(()=>t.ui.hideLoading(),6e3)}function Rv(s,t){return s+Math.random()*(t-s)}Cv();
