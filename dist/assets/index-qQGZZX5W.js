var uu=Object.defineProperty;var du=(s,t,e)=>t in s?uu(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var S=(s,t,e)=>du(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rc="170",fu=0,zc=1,pu=2,uh=1,mu=2,Yi=3,Mn=0,Ze=1,Te=2,Ji=0,fs=1,Se=2,Oc=3,kc=4,gu=5,In=100,xu=101,vu=102,Mu=103,_u=104,Su=200,Tu=201,yu=202,bu=203,ho=204,uo=205,wu=206,Eu=207,Au=208,Cu=209,Ru=210,Pu=211,Iu=212,Lu=213,Du=214,fo=0,po=1,mo=2,vs=3,go=4,xo=5,vo=6,Mo=7,dh=0,Nu=1,Uu=2,vn=0,fh=1,ph=2,mh=3,ac=4,zu=5,gh=6,xh=7,vh=300,Ms=301,_s=302,_o=303,So=304,ca=306,pn=1e3,Nn=1001,To=1002,ci=1003,Ou=1004,cr=1005,Di=1006,ga=1007,Un=1008,en=1009,Mh=1010,_h=1011,Js=1012,oc=1013,On=1014,Ni=1015,zi=1016,cc=1017,lc=1018,Ss=1020,Sh=35902,Th=1021,yh=1022,Ti=1023,bh=1024,wh=1025,ps=1026,Ts=1027,hc=1028,uc=1029,Eh=1030,dc=1031,fc=1033,Xr=33776,qr=33777,Yr=33778,Kr=33779,yo=35840,bo=35841,wo=35842,Eo=35843,Ao=36196,Co=37492,Ro=37496,Po=37808,Io=37809,Lo=37810,Do=37811,No=37812,Uo=37813,zo=37814,Oo=37815,ko=37816,Fo=37817,Bo=37818,Ho=37819,Go=37820,Vo=37821,Zr=36492,Wo=36494,Xo=36495,Ah=36283,qo=36284,Yo=36285,Ko=36286,ku=3200,Fu=3201,Ch=0,Bu=1,mn="",Le="srgb",Es="srgb-linear",la="linear",ge="srgb",Gn=7680,Fc=519,Hu=512,Gu=513,Vu=514,Rh=515,Wu=516,Xu=517,qu=518,Yu=519,Zo=35044,bi=35048,Bc="300 es",ji=2e3,ta=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xa=Math.PI/180,ea=180/Math.PI;function Qi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function He(s,t,e){return Math.max(t,Math.min(e,s))}function Ku(s,t){return(s%t+t)%t}function va(s,t,e){return(1-e)*s+e*t}function Li(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,i,n,r,a,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],g=n[3],m=n[6],M=n[1],v=n[4],_=n[7],E=n[2],T=n[5],b=n[8];return r[0]=a*x+o*M+l*E,r[3]=a*g+o*v+l*T,r[6]=a*m+o*_+l*b,r[1]=c*x+h*M+u*E,r[4]=c*g+h*v+u*T,r[7]=c*m+h*_+u*b,r[2]=f*x+d*M+p*E,r[5]=f*g+d*v+p*T,r[8]=f*m+d*_+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new te;function Ph(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zu(){const s=ia("canvas");return s.style.display="block",s}const Hc={};function Ws(s){s in Hc||(Hc[s]=!0,console.warn(s))}function $u(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function ju(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ju(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(s.r=tn(s.r),s.g=tn(s.g),s.b=tn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?la:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function tn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Gc=[.64,.33,.3,.6,.15,.06],Vc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Es]:{primaries:Gc,whitePoint:Wc,transfer:la,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Vc,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:Gc,whitePoint:Wc,transfer:ge,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Vc,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});let Vn;class Qu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vn===void 0&&(Vn=ia("canvas")),Vn.width=t.width,Vn.height=t.height;const i=Vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ia("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=tn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(tn(e[i]/255)*255):e[i]=tn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Ih{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(_a(n[a].image)):r.push(_a(n[a]))}else r=_a(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function _a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;class $e extends As{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=Nn,n=Nn,r=Di,a=Un,o=Ti,l=en,c=$e.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Qi(),this.name="",this.source=new Ih(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=vh;$e.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,i=0,n=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(d+1)/2,E=(m+1)/2,T=(h+f)/4,b=(u+x)/4,R=(p+g)/4;return v>_&&v>E?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=T/i,r=b/i):_>E?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=T/n,r=R/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=b/r,n=R/r),this.set(i,n,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends As{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new $e(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ih(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends id{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lh extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ci,this.minFilter=ci,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nd extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ci,this.minFilter=ci,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pe{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-o;const m=l*f+c*d+h*p+u*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const E=Math.sqrt(v),T=Math.atan2(E,m*M);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E}const _=o*M;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+x*_,g===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new I,Yc=new pe;class Fn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lr.copy(i.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),hr.subVectors(this.max,Ls),Wn.subVectors(t.a,Ls),Xn.subVectors(t.b,Ls),qn.subVectors(t.c,Ls),rn.subVectors(Xn,Wn),an.subVectors(qn,Xn),Tn.subVectors(Wn,qn);let e=[0,-rn.z,rn.y,0,-an.z,an.y,0,-Tn.z,Tn.y,rn.z,0,-rn.x,an.z,0,-an.x,Tn.z,0,-Tn.x,-rn.y,rn.x,0,-an.y,an.x,0,-Tn.y,Tn.x,0];return!Ta(e,Wn,Xn,qn,hr)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Wn,Xn,qn,hr))?!1:(ur.crossVectors(rn,an),e=[ur.x,ur.y,ur.z],Ta(e,Wn,Xn,qn,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bi=[new I,new I,new I,new I,new I,new I,new I,new I],xi=new I,lr=new Fn,Wn=new I,Xn=new I,qn=new I,rn=new I,an=new I,Tn=new I,Ls=new I,hr=new I,ur=new I,yn=new I;function Ta(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){yn.fromArray(s,r);const o=n.x*Math.abs(yn.x)+n.y*Math.abs(yn.y)+n.z*Math.abs(yn.z),l=t.dot(yn),c=e.dot(yn),h=i.dot(yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const sd=new Fn,Ds=new I,ya=new I;class Bn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):sd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ds,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(ya)),this.expandByPoint(Ds.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hi=new I,ba=new I,dr=new I,on=new I,wa=new I,fr=new I,Ea=new I;class pc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ba.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),on.copy(this.origin).sub(ba);const r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=on.dot(this.direction),l=-on.dot(dr),c=on.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ba).addScaledVector(dr,f),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,r){wa.subVectors(e,t),fr.subVectors(i,t),Ea.crossVectors(wa,fr);let a=this.direction.dot(Ea),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;on.subVectors(this.origin,t);const l=o*this.direction.dot(fr.crossVectors(on,fr));if(l<0)return null;const c=o*this.direction.dot(wa.cross(on));if(c<0||l+c>a)return null;const h=-o*on.dot(Ea);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,i,n,r,a,o,l,c,h,u,f,d,p,x,g){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,d,p,x,g)}set(t,e,i,n,r,a,o,l,c,h,u,f,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Yn.setFromMatrixColumn(t,0).length(),r=1/Yn.setFromMatrixColumn(t,1).length(),a=1/Yn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,ad)}lookAt(t,e,i){const n=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),cn.crossVectors(i,ri),cn.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),cn.crossVectors(i,ri)),cn.normalize(),pr.crossVectors(ri,cn),n[0]=cn.x,n[4]=pr.x,n[8]=ri.x,n[1]=cn.y,n[5]=pr.y,n[9]=ri.y,n[2]=cn.z,n[6]=pr.z,n[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],v=i[7],_=i[11],E=i[15],T=n[0],b=n[4],R=n[8],w=n[12],y=n[1],P=n[5],F=n[9],B=n[13],W=n[2],D=n[6],k=n[10],z=n[14],O=n[3],q=n[7],J=n[11],nt=n[15];return r[0]=a*T+o*y+l*W+c*O,r[4]=a*b+o*P+l*D+c*q,r[8]=a*R+o*F+l*k+c*J,r[12]=a*w+o*B+l*z+c*nt,r[1]=h*T+u*y+f*W+d*O,r[5]=h*b+u*P+f*D+d*q,r[9]=h*R+u*F+f*k+d*J,r[13]=h*w+u*B+f*z+d*nt,r[2]=p*T+x*y+g*W+m*O,r[6]=p*b+x*P+g*D+m*q,r[10]=p*R+x*F+g*k+m*J,r[14]=p*w+x*B+g*z+m*nt,r[3]=M*T+v*y+_*W+E*O,r[7]=M*b+v*P+_*D+E*q,r[11]=M*R+v*F+_*k+E*J,r[15]=M*w+v*B+_*z+E*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-n*c*u-r*o*f+i*c*f+n*o*d-i*l*d)+x*(+e*l*d-e*c*f+r*a*f-n*a*d+n*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+m*(-n*o*h-e*l*u+e*o*f+n*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*c-x*f*c+x*l*d-o*g*d-u*l*m+o*f*m,v=p*f*c-h*g*c-p*l*d+a*g*d+h*l*m-a*f*m,_=h*x*c-p*u*c+p*o*d-a*x*d-h*o*m+a*u*m,E=p*u*l-h*x*l-p*o*f+a*x*f+h*o*g-a*u*g,T=e*M+i*v+n*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=M*b,t[1]=(x*f*r-u*g*r-x*n*d+i*g*d+u*n*m-i*f*m)*b,t[2]=(o*g*r-x*l*r+x*n*c-i*g*c-o*n*m+i*l*m)*b,t[3]=(u*l*r-o*f*r-u*n*c+i*f*c+o*n*d-i*l*d)*b,t[4]=v*b,t[5]=(h*g*r-p*f*r+p*n*d-e*g*d-h*n*m+e*f*m)*b,t[6]=(p*l*r-a*g*r-p*n*c+e*g*c+a*n*m-e*l*m)*b,t[7]=(a*f*r-h*l*r+h*n*c-e*f*c-a*n*d+e*l*d)*b,t[8]=_*b,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*m-e*u*m)*b,t[10]=(a*x*r-p*o*r+p*i*c-e*x*c-a*i*m+e*o*m)*b,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*b,t[12]=E*b,t[13]=(h*x*n-p*u*n+p*i*f-e*x*f-h*i*g+e*u*g)*b,t[14]=(p*o*n-a*x*n-p*i*l+e*x*l+a*i*g-e*o*g)*b,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*f+e*o*f)*b,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,M=l*c,v=l*h,_=l*u,E=i.x,T=i.y,b=i.z;return n[0]=(1-(x+m))*E,n[1]=(d+_)*E,n[2]=(p-v)*E,n[3]=0,n[4]=(d-_)*T,n[5]=(1-(f+m))*T,n[6]=(g+M)*T,n[7]=0,n[8]=(p+v)*b,n[9]=(g-M)*b,n[10]=(1-(f+x))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Yn.set(n[0],n[1],n[2]).length();const a=Yn.set(n[4],n[5],n[6]).length(),o=Yn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],vi.copy(this);const c=1/r,h=1/a,u=1/o;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=ji){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let d,p;if(o===ji)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===ta)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ji){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),f=(e+t)*c,d=(i+n)*h;let p,x;if(o===ji)p=(a+r)*u,x=-2*u;else if(o===ta)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Yn=new I,vi=new Wt,rd=new I(0,0,0),ad=new I(1,1,1),cn=new I,pr=new I,ri=new I,Kc=new Wt,Zc=new pe;class pi{constructor(t=0,e=0,i=0,n=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let od=0;const $c=new I,Kn=new pe,Gi=new Wt,mr=new I,Ns=new I,cd=new I,ld=new pe,jc=new I(1,0,0),Jc=new I(0,1,0),Qc=new I(0,0,1),tl={type:"added"},hd={type:"removed"},Zn={type:"childadded",child:null},Aa={type:"childremoved",child:null};class Re extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new I,e=new pi,i=new pe,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new te}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kn.setFromAxisAngle(t,e),this.quaternion.multiply(Kn),this}rotateOnWorldAxis(t,e){return Kn.setFromAxisAngle(t,e),this.quaternion.premultiply(Kn),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mr.copy(t):mr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ns,mr,this.up):Gi.lookAt(mr,Ns,this.up),this.quaternion.setFromRotationMatrix(Gi),n&&(Gi.extractRotation(n.matrixWorld),Kn.setFromRotationMatrix(Gi),this.quaternion.premultiply(Kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tl),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),Aa.child=t,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tl),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Re.DEFAULT_UP=new I(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new I,Vi=new I,Ca=new I,Wi=new I,$n=new I,jn=new I,el=new I,Ra=new I,Pa=new I,Ia=new I,La=new ye,Da=new ye,Na=new ye;class di{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Mi.subVectors(t,e),n.cross(Mi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Mi.subVectors(n,e),Vi.subVectors(i,e),Ca.subVectors(t,e);const a=Mi.dot(Mi),o=Mi.dot(Vi),l=Mi.dot(Ca),c=Vi.dot(Vi),h=Vi.dot(Ca),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return La.setScalar(0),Da.setScalar(0),Na.setScalar(0),La.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,i),Na.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Da,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(t,e,i,n){return Mi.subVectors(i,e),Vi.subVectors(t,e),Mi.cross(Vi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),Mi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return di.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;$n.subVectors(n,i),jn.subVectors(r,i),Ra.subVectors(t,i);const l=$n.dot(Ra),c=jn.dot(Ra);if(l<=0&&c<=0)return e.copy(i);Pa.subVectors(t,n);const h=$n.dot(Pa),u=jn.dot(Pa);if(h>=0&&u<=h)return e.copy(n);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector($n,a);Ia.subVectors(t,r);const d=$n.dot(Ia),p=jn.dot(Ia);if(p>=0&&d<=p)return e.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(jn,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return el.subVectors(r,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(el,o);const m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector($n,a).addScaledVector(jn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Ua(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class mt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=Ku(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ua(a,r,t+1/3),this.g=Ua(a,r,t),this.b=Ua(a,r,t-1/3)}return ce.toWorkingColorSpace(this,n),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=Nh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ce.fromWorkingColorSpace(We.copy(this),t),Math.round(He(We.r*255,0,255))*65536+Math.round(He(We.g*255,0,255))*256+Math.round(He(We.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(We.copy(this),e);const i=We.r,n=We.g,r=We.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Le){ce.fromWorkingColorSpace(We.copy(this),t);const e=We.r,i=We.g,n=We.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(gr);const i=va(ln.h,gr.h,e),n=va(ln.s,gr.s,e),r=va(ln.l,gr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new mt;mt.NAMES=Nh;let ud=0;class _n extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Qi(),this.name="",this.blending=fs,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==Mn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ho&&(i.blendSrc=this.blendSrc),this.blendDst!==uo&&(i.blendDst=this.blendDst),this.blendEquation!==In&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class At extends _n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new I,xr=new ut;class ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zo,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),n=_e(n,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zo&&(t.usage=this.usage),t}}class Uh extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zh extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ae extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let dd=0;const hi=new Wt,za=new Re,Jn=new I,ai=new Fn,Us=new Fn,Oe=new I;class Me extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?zh:Uh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(ai.min,Us.min),ai.expandByPoint(Oe),Oe.addVectors(ai.max,Us.max),ai.expandByPoint(Oe)):(ai.expandByPoint(Us.min),ai.expandByPoint(Us.max))}ai.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Jn.fromBufferAttribute(t,c),Oe.add(Jn)),n=Math.max(n,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;const c=new I,h=new I,u=new I,f=new ut,d=new ut,p=new ut,x=new I,g=new I;function m(R,w,y){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),o[R].add(x),o[w].add(x),o[y].add(x),l[R].add(g),l[w].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){const y=M[R],P=y.start,F=y.count;for(let B=P,W=P+F;B<W;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new I,_=new I,E=new I,T=new I;function b(R){E.fromBufferAttribute(n,R),T.copy(E);const w=o[R];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(T,w);const P=_.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,w=M.length;R<w;++R){const y=M[R],P=y.start,F=y.count;for(let B=P,W=P+F;B<W;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const il=new Wt,bn=new pc,vr=new Bn,nl=new I,Mr=new I,_r=new I,Sr=new I,Oa=new I,Tr=new I,sl=new I,yr=new I;class it extends Re{constructor(t=new Me,e=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Oa.fromBufferAttribute(u,t),a?Tr.addScaledVector(Oa,h):Tr.addScaledVector(Oa.sub(e),h))}e.add(Tr)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(r),bn.copy(t.ray).recast(t.near),!(vr.containsPoint(bn.origin)===!1&&(bn.intersectSphere(vr,nl)===null||bn.origin.distanceToSquared(nl)>(t.far-t.near)**2))&&(il.copy(r).invert(),bn.copy(t.ray).applyMatrix4(il),!(i.boundingBox!==null&&bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,E=v;_<E;_+=3){const T=o.getX(_),b=o.getX(_+1),R=o.getX(_+2);n=br(this,m,t,i,c,h,u,T,b,R),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const M=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);n=br(this,a,t,i,c,h,u,M,v,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=M,E=v;_<E;_+=3){const T=_,b=_+1,R=_+2;n=br(this,m,t,i,c,h,u,T,b,R),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const M=g,v=g+1,_=g+2;n=br(this,a,t,i,c,h,u,M,v,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function fd(s,t,e,i,n,r,a,o){let l;if(t.side===Ze?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Mn,o),l===null)return null;yr.copy(o),yr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:s}}function br(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Mr),s.getVertexPosition(l,_r),s.getVertexPosition(c,Sr);const h=fd(s,t,e,i,Mr,_r,Sr,sl);if(h){const u=new I;di.getBarycoord(sl,Mr,_r,Sr,u),n&&(h.uv=di.getInterpolatedAttribute(n,o,l,c,u,new ut)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,l,c,u,new ut)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};di.getNormal(Mr,_r,Sr,f.normal),h.face=f,h.barycoord=u}return h}class at extends Me{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(x,g,m,M,v,_,E,T,b,R,w){const y=_/b,P=E/R,F=_/2,B=E/2,W=T/2,D=b+1,k=R+1;let z=0,O=0;const q=new I;for(let J=0;J<k;J++){const nt=J*P-B;for(let Rt=0;Rt<D;Rt++){const dt=Rt*y-F;q[x]=dt*M,q[g]=nt*v,q[m]=W,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(Rt/b),u.push(1-J/R),z+=1}}for(let J=0;J<R;J++)for(let nt=0;nt<b;nt++){const Rt=f+nt+D*J,dt=f+nt+D*(J+1),Y=f+(nt+1)+D*(J+1),Q=f+(nt+1)+D*J;l.push(Rt,dt,Q),l.push(dt,Y,Q),O+=6}o.addGroup(d,O,w),d+=O,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new at(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ys(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Qe(s){const t={};for(let e=0;e<s.length;e++){const i=ys(s[e]);for(const n in i)t[n]=i[n]}return t}function pd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Oh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Qs={clone:ys,merge:Qe};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends _n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class kh extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hn=new I,rl=new ut,al=new ut;class ni extends kh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hn.x,hn.y).multiplyScalar(-t/hn.z),hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hn.x,hn.y).multiplyScalar(-t/hn.z)}getViewSize(t,e){return this.getViewBounds(t,rl,al),e.subVectors(al,rl)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qn=-90,ts=1;class xd extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ni(Qn,ts,t,e);n.layers=this.layers,this.add(n);const r=new ni(Qn,ts,t,e);r.layers=this.layers,this.add(r);const a=new ni(Qn,ts,t,e);a.layers=this.layers,this.add(a);const o=new ni(Qn,ts,t,e);o.layers=this.layers,this.add(o);const l=new ni(Qn,ts,t,e);l.layers=this.layers,this.add(l);const c=new ni(Qn,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Fh extends $e{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vd extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Fh(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new at(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ji});r.uniforms.tEquirect.value=e;const a=new it(n,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Di),new xd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const ka=new I,Md=new I,_d=new te;class Rn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ka.subVectors(i,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ka),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_d.getNormalMatrix(t),n=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wn=new Bn,wr=new I;class mc{constructor(t=new Rn,e=new Rn,i=new Rn,n=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],f=n[7],d=n[8],p=n[9],x=n[10],g=n[11],m=n[12],M=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-r,f-c,g-d,_-m).normalize(),i[1].setComponents(l+r,f+c,g+d,_+m).normalize(),i[2].setComponents(l+a,f+h,g+p,_+M).normalize(),i[3].setComponents(l-a,f-h,g-p,_-M).normalize(),i[4].setComponents(l-o,f-u,g-x,_-v).normalize(),e===ji)i[5].setComponents(l+o,f+u,g+x,_+v).normalize();else if(e===ta)i[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(t){return wn.center.set(0,0,0),wn.radius=.7071067811865476,wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(wr.x=n.normal.x>0?t.max.x:t.min.x,wr.y=n.normal.y>0?t.max.y:t.min.y,wr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bh(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Sd(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class Fe extends Me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const M=m*f-a;for(let v=0;v<c;v++){const _=v*u-r;p.push(_,-M,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const v=M+c*m,_=M+c*(m+1),E=M+1+c*(m+1),T=M+1+c*m;d.push(v,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,Sf=`struct PhysicalMaterial {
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
}`,Tf=`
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,If=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Ip=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Op=`uniform vec3 diffuse;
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
}`,kp=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,Bp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Gp=`#define NORMAL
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Qp=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Td,alphahash_pars_fragment:yd,alphamap_fragment:bd,alphamap_pars_fragment:wd,alphatest_fragment:Ed,alphatest_pars_fragment:Ad,aomap_fragment:Cd,aomap_pars_fragment:Rd,batching_pars_vertex:Pd,batching_vertex:Id,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Nd,iridescence_fragment:Ud,bumpmap_pars_fragment:zd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Bd,color_fragment:Hd,color_pars_fragment:Gd,color_pars_vertex:Vd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Zd,emissivemap_fragment:$d,emissivemap_pars_fragment:jd,colorspace_fragment:Jd,colorspace_pars_fragment:Qd,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:cf,fog_pars_fragment:lf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:xf,lights_phong_fragment:vf,lights_phong_pars_fragment:Mf,lights_physical_fragment:_f,lights_physical_pars_fragment:Sf,lights_fragment_begin:Tf,lights_fragment_maps:yf,lights_fragment_end:bf,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Cf,map_fragment:Rf,map_pars_fragment:Pf,map_particle_fragment:If,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Uf,morphcolor_vertex:zf,morphnormal_vertex:Of,morphtarget_pars_vertex:kf,morphtarget_vertex:Ff,normal_fragment_begin:Bf,normal_fragment_maps:Hf,normal_pars_fragment:Gf,normal_pars_vertex:Vf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:Zf,opaque_fragment:$f,packing:jf,premultiplied_alpha_fragment:Jf,project_vertex:Qf,dithering_fragment:tp,dithering_pars_fragment:ep,roughnessmap_fragment:ip,roughnessmap_pars_fragment:np,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:cp,skinning_pars_vertex:lp,skinning_vertex:hp,skinnormal_vertex:up,specularmap_fragment:dp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:xp,uv_pars_fragment:vp,uv_pars_vertex:Mp,uv_vertex:_p,worldpos_vertex:Sp,background_vert:Tp,background_frag:yp,backgroundCube_vert:bp,backgroundCube_frag:wp,cube_vert:Ep,cube_frag:Ap,depth_vert:Cp,depth_frag:Rp,distanceRGBA_vert:Pp,distanceRGBA_frag:Ip,equirect_vert:Lp,equirect_frag:Dp,linedashed_vert:Np,linedashed_frag:Up,meshbasic_vert:zp,meshbasic_frag:Op,meshlambert_vert:kp,meshlambert_frag:Fp,meshmatcap_vert:Bp,meshmatcap_frag:Hp,meshnormal_vert:Gp,meshnormal_frag:Vp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:Kp,meshtoon_frag:Zp,points_vert:$p,points_frag:jp,shadow_vert:Jp,shadow_frag:Qp,sprite_vert:tm,sprite_frag:em},Mt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ii={basic:{uniforms:Qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Qe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Qe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Qe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new mt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Qe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Qe([Mt.points,Mt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Qe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Qe([Mt.common,Mt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Qe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Qe([Mt.sprite,Mt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Qe([Mt.common,Mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Qe([Mt.lights,Mt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ii.physical={uniforms:Qe([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Er={r:0,b:0,g:0},En=new pi,im=new Wt;function nm(s,t,e,i,n,r,a){const o=new mt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const _=p(M);_===null?m(o,l):_&&_.isColor&&(m(_,1),v=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const _=p(v);_&&(_.isCubeTexture||_.mapping===ca)?(h===void 0&&(h=new it(new at(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ys(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),En.copy(v.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(En)),h.material.toneMapped=ce.getTransfer(_.colorSpace)!==ge,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new it(new Fe(2,2),new De({name:"BackgroundMaterial",uniforms:ys(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,v){M.getRGB(Er,Oh(s)),i.buffers.color.setClear(Er.r,Er.g,Er.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:x,addToRenderList:g}}function sm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let r=n,a=!1;function o(y,P,F,B,W){let D=!1;const k=u(B,F,P);r!==k&&(r=k,c(r.object)),D=d(y,B,F,W),D&&p(y,B,F,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(y,P,F,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,F){const B=F.wireframe===!0;let W=i[y.id];W===void 0&&(W={},i[y.id]=W);let D=W[P.id];D===void 0&&(D={},W[P.id]=D);let k=D[B];return k===void 0&&(k=f(l()),D[B]=k),k}function f(y){const P=[],F=[],B=[];for(let W=0;W<e;W++)P[W]=0,F[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,P,F,B){const W=r.attributes,D=P.attributes;let k=0;const z=F.getAttributes();for(const O in z)if(z[O].location>=0){const J=W[O];let nt=D[O];if(nt===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function p(y,P,F,B){const W={},D=P.attributes;let k=0;const z=F.getAttributes();for(const O in z)if(z[O].location>=0){let J=D[O];J===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(J=y.instanceColor));const nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),W[O]=nt,k++}r.attributes=W,r.attributesNum=k,r.index=B}function x(){const y=r.newAttributes;for(let P=0,F=y.length;P<F;P++)y[P]=0}function g(y){m(y,0)}function m(y,P){const F=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;F[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),W[y]!==P&&(s.vertexAttribDivisor(y,P),W[y]=P)}function M(){const y=r.newAttributes,P=r.enabledAttributes;for(let F=0,B=P.length;F<B;F++)P[F]!==y[F]&&(s.disableVertexAttribArray(F),P[F]=0)}function v(y,P,F,B,W,D,k){k===!0?s.vertexAttribIPointer(y,P,F,W,D):s.vertexAttribPointer(y,P,F,B,W,D)}function _(y,P,F,B){x();const W=B.attributes,D=F.getAttributes(),k=P.defaultAttributeValues;for(const z in D){const O=D[z];if(O.location>=0){let q=W[z];if(q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){const J=q.normalized,nt=q.itemSize,Rt=t.get(q);if(Rt===void 0)continue;const dt=Rt.buffer,Y=Rt.type,Q=Rt.bytesPerElement,ft=Y===s.INT||Y===s.UNSIGNED_INT||q.gpuType===oc;if(q.isInterleavedBufferAttribute){const lt=q.data,Ot=lt.stride,Xt=q.offset;if(lt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<O.locationSize;Gt++)m(O.location+Gt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)g(O.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let Gt=0;Gt<O.locationSize;Gt++)v(O.location+Gt,nt/O.locationSize,Y,J,Ot*Q,(Xt+nt/O.locationSize*Gt)*Q,ft)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt,q.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<O.locationSize;lt++)g(O.location+lt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let lt=0;lt<O.locationSize;lt++)v(O.location+lt,nt/O.locationSize,Y,J,nt*Q,nt/O.locationSize*lt*Q,ft)}}else if(k!==void 0){const J=k[z];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(O.location,J);break;case 3:s.vertexAttrib3fv(O.location,J);break;case 4:s.vertexAttrib4fv(O.location,J);break;default:s.vertexAttrib1fv(O.location,J)}}}}M()}function E(){R();for(const y in i){const P=i[y];for(const F in P){const B=P[F];for(const W in B)h(B[W].object),delete B[W];delete P[F]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const F in P){const B=P[F];for(const W in B)h(B[W].object),delete B[W];delete P[F]}delete i[y.id]}function b(y){for(const P in i){const F=i[P];if(F[y.id]===void 0)continue;const B=F[y.id];for(const W in B)h(B[W].object),delete B[W];delete F[y.id]}}function R(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function rm(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function am(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){return!(b!==Ti&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const R=b===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==en&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ni&&!R)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function om(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Rn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{const M=r?0:i,v=M*4;let _=m.clippingState||null;l.value=_,_=h(p,f,v,d);for(let E=0;E!==v;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=d;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function cm(s){let t=new WeakMap;function e(a,o){return o===_o?a.mapping=Ms:o===So&&(a.mapping=_s),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===_o||o===So)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new vd(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class gc extends kh{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hs=4,ol=[.125,.215,.35,.446,.526,.582],Ln=20,Fa=new gc,cl=new mt;let Ba=null,Ha=0,Ga=0,Va=!1;const Pn=(1+Math.sqrt(5))/2,es=1/Pn,ll=[new I(-Pn,es,0),new I(Pn,es,0),new I(-es,0,Pn),new I(es,0,Pn),new I(0,Pn,-es),new I(0,Pn,es),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class $o{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Ha,Ga),this._renderer.xr.enabled=Va,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:zi,format:Ti,colorSpace:Es,depthBuffer:!1},n=hl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(r)),this._blurMaterial=hm(r,t,e)}return n}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,i,n){const o=new ni(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(cl),h.toneMapping=vn,h.autoClear=!1;const d=new At({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),p=new it(new at,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(cl),x=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const v=this._cubeSize;Ar(n,M*v,m>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Ms||t.mapping===_s;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ar(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Fa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ll[(n-r-1)%ll.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new it(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ln-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Ln;g>Ln&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ln}`);const m=[];let M=0;for(let b=0;b<Ln;++b){const R=b/x,w=Math.exp(-R*R/2);m.push(w),b===0?M+=w:b<g&&(M+=2*w)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-i;const _=this._sizeLods[n],E=3*_*(n>v-hs?n-v+hs:0),T=4*(this._cubeSize-_);Ar(e,E,T,3*_,2*_),l.setRenderTarget(e),l.render(u,Fa)}}function lm(s){const t=[],e=[],i=[];let n=s;const r=s-hs+1+ol.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-hs?l=ol[a-s+hs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*d),v=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let T=0;T<d;T++){const b=T%3*2/3-1,R=T>2?0:-1,w=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];M.set(w,x*p*T),v.set(f,g*p*T);const y=[T,T,T,T,T,T];_.set(y,m*p*T)}const E=new Me;E.setAttribute("position",new ve(M,x)),E.setAttribute("uv",new ve(v,g)),E.setAttribute("faceIndex",new ve(_,m)),t.push(E),n>hs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hl(s,t,e){const i=new fi(s,t,e);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function hm(s,t,e){const i=new Float32Array(Ln),n=new I(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ln,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ul(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function dl(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function um(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===_o||l===So,h=l===Ms||l===_s;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new $o(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new $o(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function dm(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function fm(s,t,e,i){const n={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete n[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,p=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let v=0,_=M.length;v<_;v+=3){const E=M[v+0],T=M[v+1],b=M[v+2];f.push(E,T,T,b,b,E)}}else if(p!==void 0){const M=p.array;x=p.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const E=v+0,T=v+1,b=v+2;f.push(E,T,T,b,b,E)}}else return;const g=new(Ph(f)?zh:Uh)(f,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function pm(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,f*a,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*x[M];e.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function gm(s,t,e){const i=new WeakMap,n=new ye;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let E=o.attributes.position.count*_,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const b=new Float32Array(E*T*4*u),R=new Lh(b,E,T,u);R.type=Ni,R.needsUpdate=!0;const w=_*4;for(let P=0;P<u;P++){const F=m[P],B=M[P],W=v[P],D=E*T*4*P;for(let k=0;k<F.count;k++){const z=k*w;p===!0&&(n.fromBufferAttribute(F,k),b[D+z+0]=n.x,b[D+z+1]=n.y,b[D+z+2]=n.z,b[D+z+3]=0),x===!0&&(n.fromBufferAttribute(B,k),b[D+z+4]=n.x,b[D+z+5]=n.y,b[D+z+6]=n.z,b[D+z+7]=0),g===!0&&(n.fromBufferAttribute(W,k),b[D+z+8]=n.x,b[D+z+9]=n.y,b[D+z+10]=n.z,b[D+z+11]=W.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new ut(E,T)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function xm(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Hh extends $e{constructor(t,e,i,n,r,a,o,l,c,h=ps){if(h!==ps&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ps&&(i=On),i===void 0&&h===Ts&&(i=Ss),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gh=new $e,fl=new Hh(1,1),Vh=new Lh,Wh=new nd,Xh=new Fh,pl=[],ml=[],gl=new Float32Array(16),xl=new Float32Array(9),vl=new Float32Array(4);function Cs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=pl[n];if(r===void 0&&(r=new Float32Array(n),pl[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function ha(s,t){let e=ml[t];e===void 0&&(e=new Int32Array(t),ml[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function vm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function Sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Tm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Ue(e,i))return;vl.set(i),s.uniformMatrix2fv(this.addr,!1,vl),ze(e,i)}}function ym(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Ue(e,i))return;xl.set(i),s.uniformMatrix3fv(this.addr,!1,xl),ze(e,i)}}function bm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Ue(e,i))return;gl.set(i),s.uniformMatrix4fv(this.addr,!1,gl),ze(e,i)}}function wm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function Am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function Rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Dm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(fl.compareFunction=Rh,r=fl):r=Gh,e.setTexture2D(t||r,n)}function Nm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wh,n)}function Um(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Xh,n)}function zm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vh,n)}function Om(s){switch(s){case 5126:return vm;case 35664:return Mm;case 35665:return _m;case 35666:return Sm;case 35674:return Tm;case 35675:return ym;case 35676:return bm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Pm;case 36295:return Im;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return zm}}function km(s,t){s.uniform1fv(this.addr,t)}function Fm(s,t){const e=Cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Bm(s,t){const e=Cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Hm(s,t){const e=Cs(t,this.size,4);s.uniform4fv(this.addr,e)}function Gm(s,t){const e=Cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vm(s,t){const e=Cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wm(s,t){const e=Cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Xm(s,t){s.uniform1iv(this.addr,t)}function qm(s,t){s.uniform2iv(this.addr,t)}function Ym(s,t){s.uniform3iv(this.addr,t)}function Km(s,t){s.uniform4iv(this.addr,t)}function Zm(s,t){s.uniform1uiv(this.addr,t)}function $m(s,t){s.uniform2uiv(this.addr,t)}function jm(s,t){s.uniform3uiv(this.addr,t)}function Jm(s,t){s.uniform4uiv(this.addr,t)}function Qm(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Gh,r[a])}function t0(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Wh,r[a])}function e0(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Xh,r[a])}function i0(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Vh,r[a])}function n0(s){switch(s){case 5126:return km;case 35664:return Fm;case 35665:return Bm;case 35666:return Hm;case 35674:return Gm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Km;case 5125:return Zm;case 36294:return $m;case 36295:return jm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return i0}}class s0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Om(e.type)}}class r0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n0(e.type)}}class a0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function Ml(s,t){s.seq.push(t),s.map[t.id]=t}function o0(s,t,e){const i=s.name,n=i.length;for(Wa.lastIndex=0;;){const r=Wa.exec(i),a=Wa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ml(e,c===void 0?new s0(o,s,t):new r0(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new a0(o),Ml(e,u)),e=u}}}class $r{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);o0(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function _l(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const c0=37297;let l0=0;function h0(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Sl=new te;function u0(s){ce._getMatrix(Sl,ce.workingColorSpace,s);const t=`mat3( ${Sl.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case la:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tl(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+h0(s.getShaderSource(t),a)}else return n}function d0(s,t){const e=u0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f0(s,t){let e;switch(t){case fh:e="Linear";break;case ph:e="Reinhard";break;case mh:e="Cineon";break;case ac:e="ACESFilmic";break;case gh:e="AgX";break;case xh:e="Neutral";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cr=new I;function p0(){ce.getLuminanceCoefficients(Cr);const s=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function g0(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function x0(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Xs(s){return s!==""}function yl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(s){return s.replace(v0,_0)}const M0=new Map;function _0(s,t){let e=ie[t];if(e===void 0){const i=M0.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jo(e)}const S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(s){return s.replace(S0,T0)}function T0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function El(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function y0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function b0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case _s:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function E0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function A0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function C0(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=y0(e),c=b0(e),h=w0(e),u=E0(e),f=A0(e),d=m0(e),p=g0(r),x=n.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xs).join(`
`),m.length>0&&(m+=`
`)):(g=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),m=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?ie.tonemapping_pars_fragment:"",e.toneMapping!==vn?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),p0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=jo(a),a=yl(a,e),a=bl(a,e),o=jo(o),o=yl(o,e),o=bl(o,e),a=wl(a),o=wl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+g+a,_=M+m+o,E=_l(n,n.VERTEX_SHADER,v),T=_l(n,n.FRAGMENT_SHADER,_);n.attachShader(x,E),n.attachShader(x,T),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function b(P){if(s.debug.checkShaderErrors){const F=n.getProgramInfoLog(x).trim(),B=n.getShaderInfoLog(E).trim(),W=n.getShaderInfoLog(T).trim();let D=!0,k=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,E,T);else{const z=Tl(n,E,"vertex"),O=Tl(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+z+`
`+O)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||W==="")&&(k=!1);k&&(P.diagnostics={runnable:D,programLog:F,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:m}})}n.deleteShader(E),n.deleteShader(T),R=new $r(n,x),w=x0(n,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(x,c0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let R0=0;class P0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new I0(t),e.set(t,i)),i}}class I0{constructor(t){this.id=R0++,this.code=t,this.usedTimes=0}}function L0(s,t,e,i,n,r,a){const o=new Dh,l=new P0,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,P,F,B){const W=F.fog,D=B.geometry,k=w.isMeshStandardMaterial?F.environment:null,z=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),O=z&&z.mapping===ca?z.image.height:null,q=p[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,nt=J!==void 0?J.length:0;let Rt=0;D.morphAttributes.position!==void 0&&(Rt=1),D.morphAttributes.normal!==void 0&&(Rt=2),D.morphAttributes.color!==void 0&&(Rt=3);let dt,Y,Q,ft;if(q){const me=Ii[q];dt=me.vertexShader,Y=me.fragmentShader}else dt=w.vertexShader,Y=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),ft=l.getFragmentShaderID(w);const lt=s.getRenderTarget(),Ot=s.state.buffers.depth.getReversed(),Xt=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,jt=!!w.map,st=!!w.matcap,pt=!!z,U=!!w.aoMap,Nt=!!w.lightMap,ht=!!w.bumpMap,Ct=!!w.normalMap,rt=!!w.displacementMap,qt=!!w.emissiveMap,St=!!w.metalnessMap,L=!!w.roughnessMap,A=w.anisotropy>0,X=w.clearcoat>0,j=w.dispersion>0,ct=w.iridescence>0,et=w.sheen>0,kt=w.transmission>0,_t=A&&!!w.anisotropyMap,Pt=X&&!!w.clearcoatMap,re=X&&!!w.clearcoatNormalMap,gt=X&&!!w.clearcoatRoughnessMap,Ut=ct&&!!w.iridescenceMap,Kt=ct&&!!w.iridescenceThicknessMap,Zt=et&&!!w.sheenColorMap,zt=et&&!!w.sheenRoughnessMap,oe=!!w.specularMap,ee=!!w.specularColorMap,we=!!w.specularIntensityMap,H=kt&&!!w.transmissionMap,Tt=kt&&!!w.thicknessMap,$=!!w.gradientMap,ot=!!w.alphaMap,wt=w.alphaTest>0,yt=!!w.alphaHash,Jt=!!w.extensions;let Ie=vn;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ie=s.toneMapping);const Ge={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:dt,fragmentShader:Y,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&B.instanceColor!==null,instancingMorph:Xt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Es,alphaToCoverage:!!w.alphaToCoverage,map:jt,matcap:st,envMap:pt,envMapMode:pt&&z.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:Nt,bumpMap:ht,normalMap:Ct,displacementMap:f&&rt,emissiveMap:qt,normalMapObjectSpace:Ct&&w.normalMapType===Bu,normalMapTangentSpace:Ct&&w.normalMapType===Ch,metalnessMap:St,roughnessMap:L,anisotropy:A,anisotropyMap:_t,clearcoat:X,clearcoatMap:Pt,clearcoatNormalMap:re,clearcoatRoughnessMap:gt,dispersion:j,iridescence:ct,iridescenceMap:Ut,iridescenceThicknessMap:Kt,sheen:et,sheenColorMap:Zt,sheenRoughnessMap:zt,specularMap:oe,specularColorMap:ee,specularIntensityMap:we,transmission:kt,transmissionMap:H,thicknessMap:Tt,gradientMap:$,opaque:w.transparent===!1&&w.blending===fs&&w.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:yt,combine:w.combine,mapUv:jt&&x(w.map.channel),aoMapUv:U&&x(w.aoMap.channel),lightMapUv:Nt&&x(w.lightMap.channel),bumpMapUv:ht&&x(w.bumpMap.channel),normalMapUv:Ct&&x(w.normalMap.channel),displacementMapUv:rt&&x(w.displacementMap.channel),emissiveMapUv:qt&&x(w.emissiveMap.channel),metalnessMapUv:St&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:_t&&x(w.anisotropyMap.channel),clearcoatMapUv:Pt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(w.sheenRoughnessMap.channel),specularMapUv:oe&&x(w.specularMap.channel),specularColorMapUv:ee&&x(w.specularColorMap.channel),specularIntensityMapUv:we&&x(w.specularIntensityMap.channel),transmissionMapUv:H&&x(w.transmissionMap.channel),thicknessMapUv:Tt&&x(w.thicknessMap.channel),alphaMapUv:ot&&x(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ct||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(jt||ot),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ie,decodeVideoTexture:jt&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:qt&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Te,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(M(y,w),v(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=p[w.type];let P;if(y){const F=Ii[y];P=Qs.clone(F.uniforms)}else P=w.uniforms;return P}function E(w,y){let P;for(let F=0,B=h.length;F<B;F++){const W=h[F];if(W.cacheKey===y){P=W,++P.usedTimes;break}}return P===void 0&&(P=new C0(s,y,w,r),h.push(P)),P}function T(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function b(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:R}}function D0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function N0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Al(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cl(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,d,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,f,d,p,x,g){const m=a(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):e.push(m)}function l(u,f,d,p,x,g){const m=a(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||N0),i.length>1&&i.sort(f||Al),n.length>1&&n.sort(f||Al)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function U0(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Cl,s.set(i,[a])):n>=r.length?(a=new Cl,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function z0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new mt};break;case"SpotLight":e={position:new I,direction:new I,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function O0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let k0=0;function F0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function B0(s){const t=new z0,e=O0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const n=new I,r=new Wt,a=new Wt;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,M=0,v=0,_=0,E=0,T=0,b=0;c.sort(F0);for(let w=0,y=c.length;w<y;w++){const P=c[w],F=P.color,B=P.intensity,W=P.distance,D=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],B);b++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const z=P.shadow,O=e.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=k,d++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(F).multiplyScalar(B),k.distance=W,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[x]=k;const z=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,z.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=z.matrix,P.castShadow){const O=e.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=D,_++}x++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(F).multiplyScalar(B),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=k,g++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const z=P.shadow,O=e.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=P.shadow.matrix,v++}i.point[p]=k,p++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(B),k.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[m]=k,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=b,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=b,i.version=k0++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const v=c[m];if(v.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(v.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){const _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Rl(s){const t=new B0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function H0(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new Rl(s),t.set(n,[o])):r>=a.length?(o=new Rl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class G0 extends _n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class V0 extends _n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X0=`uniform sampler2D shadow_pass;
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
}`;function q0(s,t,e){let i=new mc;const n=new ut,r=new ut,a=new ye,o=new G0({depthPacking:Fu}),l=new V0,c={},h=e.maxTextureSize,u={[Mn]:Ze,[Ze]:Mn,[Te]:Te},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:W0,fragmentShader:X0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Me;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new it(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let m=this.type;this.render=function(T,b,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ji),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=m!==Yi&&this.type===Yi,W=m===Yi&&this.type!==Yi;for(let D=0,k=T.length;D<k;D++){const z=T[D],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const q=O.getFrameExtents();if(n.multiply(q),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,O.mapSize.y=r.y)),O.map===null||B===!0||W===!0){const nt=this.type!==Yi?{minFilter:ci,magFilter:ci}:{};O.map!==null&&O.map.dispose(),O.map=new fi(n.x,n.y,nt),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const J=O.getViewportCount();for(let nt=0;nt<J;nt++){const Rt=O.getViewport(nt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),F.viewport(a),O.updateMatrices(z,nt),i=O.getFrustum(),_(b,R,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Yi&&M(O,R),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,y,P)};function M(T,b){const R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fi(n.x,n.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,R,d,x,null)}function v(T,b,R,w){let y=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=R.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const F=y.uuid,B=b.uuid;let W=c[F];W===void 0&&(W={},c[F]=W);let D=W[B];D===void 0&&(D=y.clone(),W[B]=D,b.addEventListener("dispose",E)),y=D}if(y.visible=b.visible,y.wireframe=b.wireframe,w===Yi?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=s.properties.get(y);F.light=R}return y}function _(T,b,R,w,y){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Yi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const B=t.update(T),W=T.material;if(Array.isArray(W)){const D=B.groups;for(let k=0,z=D.length;k<z;k++){const O=D[k],q=W[O.materialIndex];if(q&&q.visible){const J=v(T,q,w,y);T.onBeforeShadow(s,T,b,R,B,J,O),s.renderBufferDirect(R,null,B,J,T,O),T.onAfterShadow(s,T,b,R,B,J,O)}}}else if(W.visible){const D=v(T,W,w,y);T.onBeforeShadow(s,T,b,R,B,D,null),s.renderBufferDirect(R,null,B,D,T,null),T.onAfterShadow(s,T,b,R,B,D,null)}}const F=T.children;for(let B=0,W=F.length;B<W;B++)_(F[B],b,R,w,y)}function E(T){T.target.removeEventListener("dispose",E);for(const R in c){const w=c[R],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Y0={[fo]:po,[mo]:vo,[go]:Mo,[vs]:xo,[po]:fo,[vo]:mo,[Mo]:go,[xo]:vs};function K0(s,t){function e(){let H=!1;const Tt=new ye;let $=null;const ot=new ye(0,0,0,0);return{setMask:function(wt){$!==wt&&!H&&(s.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){H=wt},setClear:function(wt,yt,Jt,Ie,Ge){Ge===!0&&(wt*=Ie,yt*=Ie,Jt*=Ie),Tt.set(wt,yt,Jt,Ie),ot.equals(Tt)===!1&&(s.clearColor(wt,yt,Jt,Ie),ot.copy(Tt))},reset:function(){H=!1,$=null,ot.set(-1,0,0,0)}}}function i(){let H=!1,Tt=!1,$=null,ot=null,wt=null;return{setReversed:function(yt){if(Tt!==yt){const Jt=t.get("EXT_clip_control");Tt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const Ie=wt;wt=null,this.setClear(Ie)}Tt=yt},getReversed:function(){return Tt},setTest:function(yt){yt?lt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(yt){$!==yt&&!H&&(s.depthMask(yt),$=yt)},setFunc:function(yt){if(Tt&&(yt=Y0[yt]),ot!==yt){switch(yt){case fo:s.depthFunc(s.NEVER);break;case po:s.depthFunc(s.ALWAYS);break;case mo:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case go:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case vo:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=yt}},setLocked:function(yt){H=yt},setClear:function(yt){wt!==yt&&(Tt&&(yt=1-yt),s.clearDepth(yt),wt=yt)},reset:function(){H=!1,$=null,ot=null,wt=null,Tt=!1}}}function n(){let H=!1,Tt=null,$=null,ot=null,wt=null,yt=null,Jt=null,Ie=null,Ge=null;return{setTest:function(me){H||(me?lt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(me){Tt!==me&&!H&&(s.stencilMask(me),Tt=me)},setFunc:function(me,mi,ki){($!==me||ot!==mi||wt!==ki)&&(s.stencilFunc(me,mi,ki),$=me,ot=mi,wt=ki)},setOp:function(me,mi,ki){(yt!==me||Jt!==mi||Ie!==ki)&&(s.stencilOp(me,mi,ki),yt=me,Jt=mi,Ie=ki)},setLocked:function(me){H=me},setClear:function(me){Ge!==me&&(s.clearStencil(me),Ge=me)},reset:function(){H=!1,Tt=null,$=null,ot=null,wt=null,yt=null,Jt=null,Ie=null,Ge=null}}}const r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,v=null,_=null,E=null,T=null,b=new mt(0,0,0),R=0,w=!1,y=null,P=null,F=null,B=null,W=null;const D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,z=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=z>=2);let q=null,J={};const nt=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),dt=new ye().fromArray(nt),Y=new ye().fromArray(Rt);function Q(H,Tt,$,ot){const wt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(H,yt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Jt=0;Jt<$;Jt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Tt+Jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return yt}const ft={};ft[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(vs),ht(!1),Ct(zc),lt(s.CULL_FACE),U(Ji);function lt(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function Ot(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Xt(H,Tt){return u[H]!==Tt?(s.bindFramebuffer(H,Tt),u[H]=Tt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Tt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Gt(H,Tt){let $=d,ot=!1;if(H){$=f.get(Tt),$===void 0&&($=[],f.set(Tt,$));const wt=H.textures;if($.length!==wt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Jt=wt.length;yt<Jt;yt++)$[yt]=s.COLOR_ATTACHMENT0+yt;$.length=wt.length,ot=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ot=!0);ot&&s.drawBuffers($)}function jt(H){return p!==H?(s.useProgram(H),p=H,!0):!1}const st={[In]:s.FUNC_ADD,[xu]:s.FUNC_SUBTRACT,[vu]:s.FUNC_REVERSE_SUBTRACT};st[Mu]=s.MIN,st[_u]=s.MAX;const pt={[Su]:s.ZERO,[Tu]:s.ONE,[yu]:s.SRC_COLOR,[ho]:s.SRC_ALPHA,[Ru]:s.SRC_ALPHA_SATURATE,[Au]:s.DST_COLOR,[wu]:s.DST_ALPHA,[bu]:s.ONE_MINUS_SRC_COLOR,[uo]:s.ONE_MINUS_SRC_ALPHA,[Cu]:s.ONE_MINUS_DST_COLOR,[Eu]:s.ONE_MINUS_DST_ALPHA,[Pu]:s.CONSTANT_COLOR,[Iu]:s.ONE_MINUS_CONSTANT_COLOR,[Lu]:s.CONSTANT_ALPHA,[Du]:s.ONE_MINUS_CONSTANT_ALPHA};function U(H,Tt,$,ot,wt,yt,Jt,Ie,Ge,me){if(H===Ji){x===!0&&(Ot(s.BLEND),x=!1);return}if(x===!1&&(lt(s.BLEND),x=!0),H!==gu){if(H!==g||me!==w){if((m!==In||_!==In)&&(s.blendEquation(s.FUNC_ADD),m=In,_=In),me)switch(H){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Se:s.blendFunc(s.ONE,s.ONE);break;case Oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Se:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,v=null,E=null,T=null,b.set(0,0,0),R=0,g=H,w=me}return}wt=wt||Tt,yt=yt||$,Jt=Jt||ot,(Tt!==m||wt!==_)&&(s.blendEquationSeparate(st[Tt],st[wt]),m=Tt,_=wt),($!==M||ot!==v||yt!==E||Jt!==T)&&(s.blendFuncSeparate(pt[$],pt[ot],pt[yt],pt[Jt]),M=$,v=ot,E=yt,T=Jt),(Ie.equals(b)===!1||Ge!==R)&&(s.blendColor(Ie.r,Ie.g,Ie.b,Ge),b.copy(Ie),R=Ge),g=H,w=!1}function Nt(H,Tt){H.side===Te?Ot(s.CULL_FACE):lt(s.CULL_FACE);let $=H.side===Ze;Tt&&($=!$),ht($),H.blending===fs&&H.transparent===!1?U(Ji):U(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const ot=H.stencilWrite;o.setTest(ot),ot&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),qt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){y!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),y=H)}function Ct(H){H!==fu?(lt(s.CULL_FACE),H!==P&&(H===zc?s.cullFace(s.BACK):H===pu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),P=H}function rt(H){H!==F&&(k&&s.lineWidth(H),F=H)}function qt(H,Tt,$){H?(lt(s.POLYGON_OFFSET_FILL),(B!==Tt||W!==$)&&(s.polygonOffset(Tt,$),B=Tt,W=$)):Ot(s.POLYGON_OFFSET_FILL)}function St(H){H?lt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function L(H){H===void 0&&(H=s.TEXTURE0+D-1),q!==H&&(s.activeTexture(H),q=H)}function A(H,Tt,$){$===void 0&&(q===null?$=s.TEXTURE0+D-1:$=q);let ot=J[$];ot===void 0&&(ot={type:void 0,texture:void 0},J[$]=ot),(ot.type!==H||ot.texture!==Tt)&&(q!==$&&(s.activeTexture($),q=$),s.bindTexture(H,Tt||ft[H]),ot.type=H,ot.texture=Tt)}function X(){const H=J[q];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Zt(H){dt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),dt.copy(H))}function zt(H){Y.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),Y.copy(H))}function oe(H,Tt){let $=c.get(Tt);$===void 0&&($=new WeakMap,c.set(Tt,$));let ot=$.get(H);ot===void 0&&(ot=s.getUniformBlockIndex(Tt,H.name),$.set(H,ot))}function ee(H,Tt){const ot=c.get(Tt).get(H);l.get(Tt)!==ot&&(s.uniformBlockBinding(Tt,ot,H.__bindingPointIndex),l.set(Tt,ot))}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},q=null,J={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,v=null,_=null,E=null,T=null,b=new mt(0,0,0),R=0,w=!1,y=null,P=null,F=null,B=null,W=null,dt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ot,bindFramebuffer:Xt,drawBuffers:Gt,useProgram:jt,setBlending:U,setMaterial:Nt,setFlipSided:ht,setCullFace:Ct,setLineWidth:rt,setPolygonOffset:qt,setScissorTest:St,activeTexture:L,bindTexture:A,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:ct,texImage2D:Ut,texImage3D:Kt,updateUBOMapping:oe,uniformBlockBinding:ee,texStorage2D:re,texStorage3D:gt,texSubImage2D:et,texSubImage3D:kt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Pt,scissor:Zt,viewport:zt,reset:we}}function Pl(s,t,e,i){const n=Z0(i);switch(e){case Th:return s*t;case bh:return s*t;case wh:return s*t*2;case hc:return s*t/n.components*n.byteLength;case uc:return s*t/n.components*n.byteLength;case Eh:return s*t*2/n.components*n.byteLength;case dc:return s*t*2/n.components*n.byteLength;case yh:return s*t*3/n.components*n.byteLength;case Ti:return s*t*4/n.components*n.byteLength;case fc:return s*t*4/n.components*n.byteLength;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:case Eo:return Math.max(s,16)*Math.max(t,8)/4;case yo:case wo:return Math.max(s,8)*Math.max(t,8)/2;case Ao:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Zr:case Wo:case Xo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ah:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yo:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(s){switch(s){case en:case Mh:return{byteLength:1,components:1};case Js:case _h:case zi:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case On:case oc:case Ni:return{byteLength:4,components:1};case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $0(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return d?new OffscreenCanvas(L,A):ia("canvas")}function x(L,A,X){let j=1;const ct=St(L);if((ct.width>X||ct.height>X)&&(j=X/Math.max(ct.width,ct.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const et=Math.floor(j*ct.width),kt=Math.floor(j*ct.height);u===void 0&&(u=p(et,kt));const _t=A?p(et,kt):u;return _t.width=et,_t.height=kt,_t.getContext("2d").drawImage(L,0,0,et,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+et+"x"+kt+")."),_t}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,A,X,j,ct=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let et=A;if(A===s.RED&&(X===s.FLOAT&&(et=s.R32F),X===s.HALF_FLOAT&&(et=s.R16F),X===s.UNSIGNED_BYTE&&(et=s.R8)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.R8UI),X===s.UNSIGNED_SHORT&&(et=s.R16UI),X===s.UNSIGNED_INT&&(et=s.R32UI),X===s.BYTE&&(et=s.R8I),X===s.SHORT&&(et=s.R16I),X===s.INT&&(et=s.R32I)),A===s.RG&&(X===s.FLOAT&&(et=s.RG32F),X===s.HALF_FLOAT&&(et=s.RG16F),X===s.UNSIGNED_BYTE&&(et=s.RG8)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.RG8UI),X===s.UNSIGNED_SHORT&&(et=s.RG16UI),X===s.UNSIGNED_INT&&(et=s.RG32UI),X===s.BYTE&&(et=s.RG8I),X===s.SHORT&&(et=s.RG16I),X===s.INT&&(et=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.RGB8UI),X===s.UNSIGNED_SHORT&&(et=s.RGB16UI),X===s.UNSIGNED_INT&&(et=s.RGB32UI),X===s.BYTE&&(et=s.RGB8I),X===s.SHORT&&(et=s.RGB16I),X===s.INT&&(et=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),X===s.UNSIGNED_INT&&(et=s.RGBA32UI),X===s.BYTE&&(et=s.RGBA8I),X===s.SHORT&&(et=s.RGBA16I),X===s.INT&&(et=s.RGBA32I)),A===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),A===s.RGBA){const kt=ct?la:ce.getTransfer(j);X===s.FLOAT&&(et=s.RGBA32F),X===s.HALF_FLOAT&&(et=s.RGBA16F),X===s.UNSIGNED_BYTE&&(et=kt===ge?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(L,A){let X;return L?A===null||A===On||A===Ss?X=s.DEPTH24_STENCIL8:A===Ni?X=s.DEPTH32F_STENCIL8:A===Js&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===On||A===Ss?X=s.DEPTH_COMPONENT24:A===Ni?X=s.DEPTH_COMPONENT32F:A===Js&&(X=s.DEPTH_COMPONENT16),X}function E(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ci&&L.minFilter!==Di?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){const A=L.target;A.removeEventListener("dispose",T),R(A),A.isVideoTexture&&h.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),y(A)}function R(L){const A=i.get(L);if(A.__webglInit===void 0)return;const X=L.source,j=f.get(X);if(j){const ct=j[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(L),Object.keys(j).length===0&&f.delete(X)}i.remove(L)}function w(L){const A=i.get(L);s.deleteTexture(A.__webglTexture);const X=L.source,j=f.get(X);delete j[A.__cacheKey],a.memory.textures--}function y(L){const A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ct=0;ct<A.__webglFramebuffer[j].length;ct++)s.deleteFramebuffer(A.__webglFramebuffer[j][ct]);else s.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)s.deleteFramebuffer(A.__webglFramebuffer[j]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=L.textures;for(let j=0,ct=X.length;j<ct;j++){const et=i.get(X[j]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),a.memory.textures--),i.remove(X[j])}i.remove(L)}let P=0;function F(){P=0}function B(){const L=P;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),P+=1,L}function W(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function D(L,A){const X=i.get(L);if(L.isVideoTexture&&rt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,L,A);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function k(L,A){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Y(X,L,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function z(L,A){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Y(X,L,A);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function O(L,A){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Q(X,L,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}const q={[pn]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[To]:s.MIRRORED_REPEAT},J={[ci]:s.NEAREST,[Ou]:s.NEAREST_MIPMAP_NEAREST,[cr]:s.NEAREST_MIPMAP_LINEAR,[Di]:s.LINEAR,[ga]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},nt={[Hu]:s.NEVER,[Yu]:s.ALWAYS,[Gu]:s.LESS,[Rh]:s.LEQUAL,[Vu]:s.EQUAL,[qu]:s.GEQUAL,[Wu]:s.GREATER,[Xu]:s.NOTEQUAL};function Rt(L,A){if(A.type===Ni&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Di||A.magFilter===ga||A.magFilter===cr||A.magFilter===Un||A.minFilter===Di||A.minFilter===ga||A.minFilter===cr||A.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,q[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,q[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,q[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,J[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,J[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,nt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ci||A.minFilter!==cr&&A.minFilter!==Un||A.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function dt(L,A){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",T));const j=A.source;let ct=f.get(j);ct===void 0&&(ct={},f.set(j,ct));const et=W(A);if(et!==L.__cacheKey){ct[et]===void 0&&(ct[et]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ct[et].usedTimes++;const kt=ct[L.__cacheKey];kt!==void 0&&(ct[L.__cacheKey].usedTimes--,kt.usedTimes===0&&w(A)),L.__cacheKey=et,L.__webglTexture=ct[et].texture}return X}function Y(L,A,X){let j=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=s.TEXTURE_3D);const ct=dt(L,A),et=A.source;e.bindTexture(j,L.__webglTexture,s.TEXTURE0+X);const kt=i.get(et);if(et.version!==kt.__version||ct===!0){e.activeTexture(s.TEXTURE0+X);const _t=ce.getPrimaries(ce.workingColorSpace),Pt=A.colorSpace===mn?null:ce.getPrimaries(A.colorSpace),re=A.colorSpace===mn||_t===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let gt=x(A.image,!1,n.maxTextureSize);gt=qt(A,gt);const Ut=r.convert(A.format,A.colorSpace),Kt=r.convert(A.type);let Zt=v(A.internalFormat,Ut,Kt,A.colorSpace,A.isVideoTexture);Rt(j,A);let zt;const oe=A.mipmaps,ee=A.isVideoTexture!==!0,we=kt.__version===void 0||ct===!0,H=et.dataReady,Tt=E(A,gt);if(A.isDepthTexture)Zt=_(A.format===Ts,A.type),we&&(ee?e.texStorage2D(s.TEXTURE_2D,1,Zt,gt.width,gt.height):e.texImage2D(s.TEXTURE_2D,0,Zt,gt.width,gt.height,0,Ut,Kt,null));else if(A.isDataTexture)if(oe.length>0){ee&&we&&e.texStorage2D(s.TEXTURE_2D,Tt,Zt,oe[0].width,oe[0].height);for(let $=0,ot=oe.length;$<ot;$++)zt=oe[$],ee?H&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,zt.width,zt.height,Ut,Kt,zt.data):e.texImage2D(s.TEXTURE_2D,$,Zt,zt.width,zt.height,0,Ut,Kt,zt.data);A.generateMipmaps=!1}else ee?(we&&e.texStorage2D(s.TEXTURE_2D,Tt,Zt,gt.width,gt.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt.width,gt.height,Ut,Kt,gt.data)):e.texImage2D(s.TEXTURE_2D,0,Zt,gt.width,gt.height,0,Ut,Kt,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ee&&we&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Zt,oe[0].width,oe[0].height,gt.depth);for(let $=0,ot=oe.length;$<ot;$++)if(zt=oe[$],A.format!==Ti)if(Ut!==null)if(ee){if(H)if(A.layerUpdates.size>0){const wt=Pl(zt.width,zt.height,A.format,A.type);for(const yt of A.layerUpdates){const Jt=zt.data.subarray(yt*wt/zt.data.BYTES_PER_ELEMENT,(yt+1)*wt/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,yt,zt.width,zt.height,1,Ut,Jt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,zt.width,zt.height,gt.depth,Ut,zt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Zt,zt.width,zt.height,gt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,zt.width,zt.height,gt.depth,Ut,Kt,zt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Zt,zt.width,zt.height,gt.depth,0,Ut,Kt,zt.data)}else{ee&&we&&e.texStorage2D(s.TEXTURE_2D,Tt,Zt,oe[0].width,oe[0].height);for(let $=0,ot=oe.length;$<ot;$++)zt=oe[$],A.format!==Ti?Ut!==null?ee?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,zt.width,zt.height,Ut,zt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Zt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?H&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,zt.width,zt.height,Ut,Kt,zt.data):e.texImage2D(s.TEXTURE_2D,$,Zt,zt.width,zt.height,0,Ut,Kt,zt.data)}else if(A.isDataArrayTexture)if(ee){if(we&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Zt,gt.width,gt.height,gt.depth),H)if(A.layerUpdates.size>0){const $=Pl(gt.width,gt.height,A.format,A.type);for(const ot of A.layerUpdates){const wt=gt.data.subarray(ot*$/gt.data.BYTES_PER_ELEMENT,(ot+1)*$/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,gt.width,gt.height,1,Ut,Kt,wt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ut,Kt,gt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Zt,gt.width,gt.height,gt.depth,0,Ut,Kt,gt.data);else if(A.isData3DTexture)ee?(we&&e.texStorage3D(s.TEXTURE_3D,Tt,Zt,gt.width,gt.height,gt.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ut,Kt,gt.data)):e.texImage3D(s.TEXTURE_3D,0,Zt,gt.width,gt.height,gt.depth,0,Ut,Kt,gt.data);else if(A.isFramebufferTexture){if(we)if(ee)e.texStorage2D(s.TEXTURE_2D,Tt,Zt,gt.width,gt.height);else{let $=gt.width,ot=gt.height;for(let wt=0;wt<Tt;wt++)e.texImage2D(s.TEXTURE_2D,wt,Zt,$,ot,0,Ut,Kt,null),$>>=1,ot>>=1}}else if(oe.length>0){if(ee&&we){const $=St(oe[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Zt,$.width,$.height)}for(let $=0,ot=oe.length;$<ot;$++)zt=oe[$],ee?H&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Ut,Kt,zt):e.texImage2D(s.TEXTURE_2D,$,Zt,Ut,Kt,zt);A.generateMipmaps=!1}else if(ee){if(we){const $=St(gt);e.texStorage2D(s.TEXTURE_2D,Tt,Zt,$.width,$.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ut,Kt,gt)}else e.texImage2D(s.TEXTURE_2D,0,Zt,Ut,Kt,gt);g(A)&&m(j),kt.__version=et.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Q(L,A,X){if(A.image.length!==6)return;const j=dt(L,A),ct=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+X);const et=i.get(ct);if(ct.version!==et.__version||j===!0){e.activeTexture(s.TEXTURE0+X);const kt=ce.getPrimaries(ce.workingColorSpace),_t=A.colorSpace===mn?null:ce.getPrimaries(A.colorSpace),Pt=A.colorSpace===mn||kt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const re=A.isCompressedTexture||A.image[0].isCompressedTexture,gt=A.image[0]&&A.image[0].isDataTexture,Ut=[];for(let ot=0;ot<6;ot++)!re&&!gt?Ut[ot]=x(A.image[ot],!0,n.maxCubemapSize):Ut[ot]=gt?A.image[ot].image:A.image[ot],Ut[ot]=qt(A,Ut[ot]);const Kt=Ut[0],Zt=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),oe=v(A.internalFormat,Zt,zt,A.colorSpace),ee=A.isVideoTexture!==!0,we=et.__version===void 0||j===!0,H=ct.dataReady;let Tt=E(A,Kt);Rt(s.TEXTURE_CUBE_MAP,A);let $;if(re){ee&&we&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,oe,Kt.width,Kt.height);for(let ot=0;ot<6;ot++){$=Ut[ot].mipmaps;for(let wt=0;wt<$.length;wt++){const yt=$[wt];A.format!==Ti?Zt!==null?ee?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,yt.width,yt.height,Zt,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,oe,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,yt.width,yt.height,Zt,zt,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,oe,yt.width,yt.height,0,Zt,zt,yt.data)}}}else{if($=A.mipmaps,ee&&we){$.length>0&&Tt++;const ot=St(Ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,oe,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(gt){ee?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ut[ot].width,Ut[ot].height,Zt,zt,Ut[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,oe,Ut[ot].width,Ut[ot].height,0,Zt,zt,Ut[ot].data);for(let wt=0;wt<$.length;wt++){const Jt=$[wt].image[ot].image;ee?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Jt.width,Jt.height,Zt,zt,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,oe,Jt.width,Jt.height,0,Zt,zt,Jt.data)}}else{ee?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Zt,zt,Ut[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,oe,Zt,zt,Ut[ot]);for(let wt=0;wt<$.length;wt++){const yt=$[wt];ee?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Zt,zt,yt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,oe,Zt,zt,yt.image[ot])}}}g(A)&&m(s.TEXTURE_CUBE_MAP),et.__version=ct.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ft(L,A,X,j,ct,et){const kt=r.convert(X.format,X.colorSpace),_t=r.convert(X.type),Pt=v(X.internalFormat,kt,_t,X.colorSpace),re=i.get(A),gt=i.get(X);if(gt.__renderTarget=A,!re.__hasExternalTextures){const Ut=Math.max(1,A.width>>et),Kt=Math.max(1,A.height>>et);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,et,Pt,Ut,Kt,A.depth,0,kt,_t,null):e.texImage2D(ct,et,Pt,Ut,Kt,0,kt,_t,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Ct(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,ct,gt.__webglTexture,0,ht(A)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,ct,gt.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(L,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){const j=A.depthTexture,ct=j&&j.isDepthTexture?j.type:null,et=_(A.stencilBuffer,ct),kt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=ht(A);Ct(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,et,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,et,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,et,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,L)}else{const j=A.textures;for(let ct=0;ct<j.length;ct++){const et=j[ct],kt=r.convert(et.format,et.colorSpace),_t=r.convert(et.type),Pt=v(et.internalFormat,kt,_t,et.colorSpace),re=ht(A);X&&Ct(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,Pt,A.width,A.height):Ct(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,Pt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);const ct=j.__webglTexture,et=ht(A);if(A.depthTexture.format===ps)Ct(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(A.depthTexture.format===Ts)Ct(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Xt(L){const A=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){const ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",ct)};j.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=j}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ot(A.__webglFramebuffer,L)}else if(X){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=s.createRenderbuffer(),lt(A.__webglDepthbuffer[j],L,!1);else{const ct=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),lt(A.__webglDepthbuffer,L,!1);else{const j=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(L,A,X){const j=i.get(L);A!==void 0&&ft(j.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Xt(L)}function jt(L){const A=L.texture,X=i.get(L),j=i.get(A);L.addEventListener("dispose",b);const ct=L.textures,et=L.isWebGLCubeRenderTarget===!0,kt=ct.length>1;if(kt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=A.version,a.memory.textures++),et){X.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[_t]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)X.__webglFramebuffer[_t][Pt]=s.createFramebuffer()}else X.__webglFramebuffer[_t]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let _t=0;_t<A.mipmaps.length;_t++)X.__webglFramebuffer[_t]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(kt)for(let _t=0,Pt=ct.length;_t<Pt;_t++){const re=i.get(ct[_t]);re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Ct(L)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){const Pt=ct[_t];X.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[_t]);const re=r.convert(Pt.format,Pt.colorSpace),gt=r.convert(Pt.type),Ut=v(Pt.internalFormat,re,gt,Pt.colorSpace,L.isXRRenderTarget===!0),Kt=ht(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Ut,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,X.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,A);for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)ft(X.__webglFramebuffer[_t][Pt],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt);else ft(X.__webglFramebuffer[_t],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let _t=0,Pt=ct.length;_t<Pt;_t++){const re=ct[_t],gt=i.get(re);e.bindTexture(s.TEXTURE_2D,gt.__webglTexture),Rt(s.TEXTURE_2D,re),ft(X.__webglFramebuffer,L,re,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),g(re)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let _t=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_t=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,j.__webglTexture),Rt(_t,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)ft(X.__webglFramebuffer[Pt],L,A,s.COLOR_ATTACHMENT0,_t,Pt);else ft(X.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,_t,0);g(A)&&m(_t),e.unbindTexture()}L.depthBuffer&&Xt(L)}function st(L){const A=L.textures;for(let X=0,j=A.length;X<j;X++){const ct=A[X];if(g(ct)){const et=M(L),kt=i.get(ct).__webglTexture;e.bindTexture(et,kt),m(et),e.unbindTexture()}}}const pt=[],U=[];function Nt(L){if(L.samples>0){if(Ct(L)===!1){const A=L.textures,X=L.width,j=L.height;let ct=s.COLOR_BUFFER_BIT;const et=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=i.get(L),_t=A.length>1;if(_t)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),_t){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const re=i.get(A[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,re,0)}s.blitFramebuffer(0,0,X,j,0,0,X,j,ct,s.NEAREST),l===!0&&(pt.length=0,U.length=0,pt.push(s.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(pt.push(et),U.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const re=i.get(A[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,re,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ht(L){return Math.min(n.maxSamples,L.samples)}function Ct(L){const A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rt(L){const A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function qt(L,A){const X=L.colorSpace,j=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Es&&X!==mn&&(ce.getTransfer(X)===ge?(j!==Ti||ct!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function St(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=Gt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Ct}function j0(s,t){function e(i,n=mn){let r;const a=ce.getTransfer(n);if(i===en)return s.UNSIGNED_BYTE;if(i===cc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Sh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Mh)return s.BYTE;if(i===_h)return s.SHORT;if(i===Js)return s.UNSIGNED_SHORT;if(i===oc)return s.INT;if(i===On)return s.UNSIGNED_INT;if(i===Ni)return s.FLOAT;if(i===zi)return s.HALF_FLOAT;if(i===Th)return s.ALPHA;if(i===yh)return s.RGB;if(i===Ti)return s.RGBA;if(i===bh)return s.LUMINANCE;if(i===wh)return s.LUMINANCE_ALPHA;if(i===ps)return s.DEPTH_COMPONENT;if(i===Ts)return s.DEPTH_STENCIL;if(i===hc)return s.RED;if(i===uc)return s.RED_INTEGER;if(i===Eh)return s.RG;if(i===dc)return s.RG_INTEGER;if(i===fc)return s.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===Kr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yo||i===bo||i===wo||i===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===Co||i===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ao||i===Co)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ro)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===zo||i===Oo||i===ko||i===Fo||i===Bo||i===Ho||i===Go||i===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Po)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===No)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zr||i===Wo||i===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zr)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===qo||i===Yo||i===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class J0 extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ui extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q0={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new $e,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new De({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ng extends As{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=new ig,g=e.getContextAttributes();let m=null,M=null;const v=[],_=[],E=new ut;let T=null;const b=new ni;b.viewport=new ye;const R=new ni;R.viewport=new ye;const w=[b,R],y=new J0;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=v[Y];return Q===void 0&&(Q=new Xa,v[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=v[Y];return Q===void 0&&(Q=new Xa,v[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=v[Y];return Q===void 0&&(Q=new Xa,v[Y]=Q),Q.getHandSpace()};function B(Y){const Q=_.indexOf(Y.inputSource);if(Q===-1)return;const ft=v[Q];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,c||a),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",D);for(let Y=0;Y<v.length;Y++){const Q=_[Y];Q!==null&&(_[Y]=null,v[Y].disconnect(Q))}P=null,F=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,n=null,M=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",W),n.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),n.renderState.layers===void 0){const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new fi(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:en,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,ft=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?Ts:ps,ft=g.stencil?Ss:On);const Ot={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Ot),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new fi(f.textureWidth,f.textureHeight,{format:Ti,type:en,depthTexture:new Hh(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),dt.setContext(n),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function D(Y){for(let Q=0;Q<Y.removed.length;Q++){const ft=Y.removed[Q],lt=_.indexOf(ft);lt>=0&&(_[lt]=null,v[lt].disconnect(ft))}for(let Q=0;Q<Y.added.length;Q++){const ft=Y.added[Q];let lt=_.indexOf(ft);if(lt===-1){for(let Xt=0;Xt<v.length;Xt++)if(Xt>=_.length){_.push(ft),lt=Xt;break}else if(_[Xt]===null){_[Xt]=ft,lt=Xt;break}if(lt===-1)break}const Ot=v[lt];Ot&&Ot.connect(ft)}}const k=new I,z=new I;function O(Y,Q,ft){k.setFromMatrixPosition(Q.matrixWorld),z.setFromMatrixPosition(ft.matrixWorld);const lt=k.distanceTo(z),Ot=Q.projectionMatrix.elements,Xt=ft.projectionMatrix.elements,Gt=Ot[14]/(Ot[10]-1),jt=Ot[14]/(Ot[10]+1),st=(Ot[9]+1)/Ot[5],pt=(Ot[9]-1)/Ot[5],U=(Ot[8]-1)/Ot[0],Nt=(Xt[8]+1)/Xt[0],ht=Gt*U,Ct=Gt*Nt,rt=lt/(-U+Nt),qt=rt*-U;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(qt),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ot[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const St=Gt+rt,L=jt+rt,A=ht-qt,X=Ct+(lt-qt),j=st*jt/L*St,ct=pt*jt/L*St;Y.projectionMatrix.makePerspective(A,X,j,ct,St,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Q=Y.near,ft=Y.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),y.near=R.near=b.near=Q,y.far=R.far=b.far=ft,(P!==y.near||F!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,F=y.far),b.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,y.layers.mask=b.layers.mask|R.layers.mask;const lt=Y.parent,Ot=y.cameras;q(y,lt);for(let Xt=0;Xt<Ot.length;Xt++)q(Ot[Xt],lt);Ot.length===2?O(y,b,R):y.projectionMatrix.copy(b.projectionMatrix),J(Y,y,lt)};function J(Y,Q,ft){ft===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ea*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let nt=null;function Rt(Y,Q){if(h=Q.getViewerPose(c||a),p=Q,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let lt=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let Xt=0;Xt<ft.length;Xt++){const Gt=ft[Xt];let jt=null;if(d!==null)jt=d.getViewport(Gt);else{const pt=u.getViewSubImage(f,Gt);jt=pt.viewport,Xt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(M))}let st=w[Xt];st===void 0&&(st=new ni,st.layers.enable(Xt),st.viewport=new ye,w[Xt]=st),st.matrix.fromArray(Gt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Gt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(jt.x,jt.y,jt.width,jt.height),Xt===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(st)}const Ot=n.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Xt=u.getDepthInformation(ft[0]);Xt&&Xt.isValid&&Xt.texture&&x.init(t,Xt,n.renderState)}}for(let ft=0;ft<v.length;ft++){const lt=_[ft],Ot=v[ft];lt!==null&&Ot!==void 0&&Ot.update(lt,Q,c||a)}nt&&nt(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}const dt=new Bh;dt.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}}const An=new pi,sg=new Wt;function rg(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Oh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(g.envMap.value=v,An.copy(_),An.x*=-1,An.y*=-1,An.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),g.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(An)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ag(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function c(M,v){let _=n[M.id];_===void 0&&(p(M),_=h(M),n[M.id]=_,M.addEventListener("dispose",g));const E=v.program;i.updateUBOMapping(M,E);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const v=u();M.__bindingPointIndex=v;const _=s.createBuffer(),E=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=n[M.id],_=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,b=_.length;T<b;T++){const R=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,y=R.length;w<y;w++){const P=R[w];if(d(P,T,w,E)===!0){const F=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let D=0;D<B.length;D++){const k=B[D],z=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,F+W,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,W),W+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,v,_,E){const T=M.value,b=v+"_"+_;if(E[b]===void 0)return typeof T=="number"||typeof T=="boolean"?E[b]=T:E[b]=T.clone(),!0;{const R=E[b];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return E[b]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function p(M){const v=M.uniforms;let _=0;const E=16;for(let b=0,R=v.length;b<R;b++){const w=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,P=w.length;y<P;y++){const F=w[y],B=Array.isArray(F.value)?F.value:[F.value];for(let W=0,D=B.length;W<D;W++){const k=B[W],z=x(k),O=_%E,q=O%z.boundary,J=O+q;_+=q,J!==0&&E-J<z.storage&&(_+=E-J),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=z.storage}}}const T=_%E;return T>0&&(_+=E-T),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function m(){for(const M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:l,update:c,dispose:m}}class og{constructor(t={}){const{canvas:e=Zu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=vn,this.toneMappingExposure=1;const _=this;let E=!1,T=0,b=0,R=null,w=-1,y=null;const P=new ye,F=new ye;let B=null;const W=new mt(0);let D=0,k=e.width,z=e.height,O=1,q=null,J=null;const nt=new ye(0,0,k,z),Rt=new ye(0,0,k,z);let dt=!1;const Y=new mc;let Q=!1,ft=!1;const lt=new Wt,Ot=new Wt,Xt=new I,Gt=new ye,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function pt(){return R===null?O:1}let U=i;function Nt(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){const G="webgl2";if(U=Nt(G,C),U===null)throw Nt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ht,Ct,rt,qt,St,L,A,X,j,ct,et,kt,_t,Pt,re,gt,Ut,Kt,Zt,zt,oe,ee,we,H;function Tt(){ht=new dm(U),ht.init(),ee=new j0(U,ht),Ct=new am(U,ht,t,ee),rt=new K0(U,ht),Ct.reverseDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),qt=new mm(U),St=new D0,L=new $0(U,ht,rt,St,Ct,ee,qt),A=new cm(_),X=new um(_),j=new Sd(U),we=new sm(U,j),ct=new fm(U,j,qt,we),et=new xm(U,ct,j,qt),Zt=new gm(U,Ct,L),gt=new om(St),kt=new L0(_,A,X,ht,Ct,we,gt),_t=new rg(_,St),Pt=new U0,re=new H0(ht),Kt=new nm(_,A,X,rt,et,d,l),Ut=new q0(_,et,Ct),H=new ag(U,qt,Ct,rt),zt=new rm(U,ht,qt),oe=new pm(U,ht,qt),qt.programs=kt.programs,_.capabilities=Ct,_.extensions=ht,_.properties=St,_.renderLists=Pt,_.shadowMap=Ut,_.state=rt,_.info=qt}Tt();const $=new ng(_,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(k,z,!1))},this.getSize=function(C){return C.set(k,z)},this.setSize=function(C,G,K=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,z=G,e.width=Math.floor(C*O),e.height=Math.floor(G*O),K===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(k*O,z*O).floor()},this.setDrawingBufferSize=function(C,G,K){k=C,z=G,O=K,e.width=Math.floor(C*K),e.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,G,K,Z){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,G,K,Z),rt.viewport(P.copy(nt).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(Rt)},this.setScissor=function(C,G,K,Z){C.isVector4?Rt.set(C.x,C.y,C.z,C.w):Rt.set(C,G,K,Z),rt.scissor(F.copy(Rt).multiplyScalar(O).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){rt.setScissorTest(dt=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(C=!0,G=!0,K=!0){let Z=0;if(C){let V=!1;if(R!==null){const vt=R.texture.format;V=vt===fc||vt===dc||vt===uc}if(V){const vt=R.texture.type,bt=vt===en||vt===On||vt===Js||vt===Ss||vt===cc||vt===lc,Ft=Kt.getClearColor(),Bt=Kt.getClearAlpha(),$t=Ft.r,Qt=Ft.g,Ht=Ft.b;bt?(p[0]=$t,p[1]=Qt,p[2]=Ht,p[3]=Bt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=$t,x[1]=Qt,x[2]=Ht,x[3]=Bt,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}G&&(Z|=U.DEPTH_BUFFER_BIT),K&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Pt.dispose(),re.dispose(),St.dispose(),A.dispose(),X.dispose(),et.dispose(),we.dispose(),H.dispose(),kt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Cc),$.removeEventListener("sessionend",Rc),Sn.stop()};function ot(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=qt.autoReset,G=Ut.enabled,K=Ut.autoUpdate,Z=Ut.needsUpdate,V=Ut.type;Tt(),qt.autoReset=C,Ut.enabled=G,Ut.autoUpdate=K,Ut.needsUpdate=Z,Ut.type=V}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){const G=C.target;G.removeEventListener("dispose",Jt),Ie(G)}function Ie(C){Ge(C),St.remove(C)}function Ge(C){const G=St.get(C).programs;G!==void 0&&(G.forEach(function(K){kt.releaseProgram(K)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,Z,V,vt){G===null&&(G=jt);const bt=V.isMesh&&V.matrixWorld.determinant()<0,Ft=cu(C,G,K,Z,V);rt.setMaterial(Z,bt);let Bt=K.index,$t=1;if(Z.wireframe===!0){if(Bt=ct.getWireframeAttribute(K),Bt===void 0)return;$t=2}const Qt=K.drawRange,Ht=K.attributes.position;let le=Qt.start*$t,Ee=(Qt.start+Qt.count)*$t;vt!==null&&(le=Math.max(le,vt.start*$t),Ee=Math.min(Ee,(vt.start+vt.count)*$t)),Bt!==null?(le=Math.max(le,0),Ee=Math.min(Ee,Bt.count)):Ht!=null&&(le=Math.max(le,0),Ee=Math.min(Ee,Ht.count));const Ae=Ee-le;if(Ae<0||Ae===1/0)return;we.setup(V,Z,Ft,K,Bt);let ei,de=zt;if(Bt!==null&&(ei=j.get(Bt),de=oe,de.setIndex(ei)),V.isMesh)Z.wireframe===!0?(rt.setLineWidth(Z.wireframeLinewidth*pt()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(V.isLine){let Vt=Z.linewidth;Vt===void 0&&(Vt=1),rt.setLineWidth(Vt*pt()),V.isLineSegments?de.setMode(U.LINES):V.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else V.isPoints?de.setMode(U.POINTS):V.isSprite&&de.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)de.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))de.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Vt=V._multiDrawStarts,Fi=V._multiDrawCounts,fe=V._multiDrawCount,gi=Bt?j.get(Bt).bytesPerElement:1,Hn=St.get(Z).currentProgram.getUniforms();for(let si=0;si<fe;si++)Hn.setValue(U,"_gl_DrawID",si),de.render(Vt[si]/gi,Fi[si])}else if(V.isInstancedMesh)de.renderInstances(le,Ae,V.count);else if(K.isInstancedBufferGeometry){const Vt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Fi=Math.min(K.instanceCount,Vt);de.renderInstances(le,Ae,Fi)}else de.render(le,Ae)};function me(C,G,K){C.transparent===!0&&C.side===Te&&C.forceSinglePass===!1?(C.side=Ze,C.needsUpdate=!0,or(C,G,K),C.side=Mn,C.needsUpdate=!0,or(C,G,K),C.side=Te):or(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),m=re.get(K),m.init(G),v.push(m),K.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),C!==K&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Z=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const vt=V.material;if(vt)if(Array.isArray(vt))for(let bt=0;bt<vt.length;bt++){const Ft=vt[bt];me(Ft,K,V),Z.add(Ft)}else me(vt,K,V),Z.add(vt)}),v.pop(),m=null,Z},this.compileAsync=function(C,G,K=null){const Z=this.compile(C,G,K);return new Promise(V=>{function vt(){if(Z.forEach(function(bt){St.get(bt).currentProgram.isReady()&&Z.delete(bt)}),Z.size===0){V(C);return}setTimeout(vt,10)}ht.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let mi=null;function ki(C){mi&&mi(C)}function Cc(){Sn.stop()}function Rc(){Sn.start()}const Sn=new Bh;Sn.setAnimationLoop(ki),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(C){mi=C,$.setAnimationLoop(C),C===null?Sn.stop():Sn.start()},$.addEventListener("sessionstart",Cc),$.addEventListener("sessionend",Rc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,G,R),m=re.get(C,v.length),m.init(G),v.push(m),Ot.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Y.setFromProjectionMatrix(Ot),ft=this.localClippingEnabled,Q=gt.init(this.clippingPlanes,ft),g=Pt.get(C,M.length),g.init(),M.push(g),$.enabled===!0&&$.isPresenting===!0){const vt=_.xr.getDepthSensingMesh();vt!==null&&ma(vt,G,-1/0,_.sortObjects)}ma(C,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(q,J),st=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,st&&Kt.addToRenderList(g,C),this.info.render.frame++,Q===!0&&gt.beginShadows();const K=m.state.shadowsArray;Ut.render(K,C,G),Q===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,V=g.transmissive;if(m.setupLights(),G.isArrayCamera){const vt=G.cameras;if(V.length>0)for(let bt=0,Ft=vt.length;bt<Ft;bt++){const Bt=vt[bt];Ic(Z,V,C,Bt)}st&&Kt.render(C);for(let bt=0,Ft=vt.length;bt<Ft;bt++){const Bt=vt[bt];Pc(g,C,Bt,Bt.viewport)}}else V.length>0&&Ic(Z,V,C,G),st&&Kt.render(C),Pc(g,C,G);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,G),we.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],Q===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ma(C,G,K,Z){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){Z&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ot);const bt=et.update(C),Ft=C.material;Ft.visible&&g.push(C,bt,Ft,K,Gt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){const bt=et.update(C),Ft=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Gt.copy(bt.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ft)){const Bt=bt.groups;for(let $t=0,Qt=Bt.length;$t<Qt;$t++){const Ht=Bt[$t],le=Ft[Ht.materialIndex];le&&le.visible&&g.push(C,bt,le,K,Gt.z,Ht)}}else Ft.visible&&g.push(C,bt,Ft,K,Gt.z,null)}}const vt=C.children;for(let bt=0,Ft=vt.length;bt<Ft;bt++)ma(vt[bt],G,K,Z)}function Pc(C,G,K,Z){const V=C.opaque,vt=C.transmissive,bt=C.transparent;m.setupLightsView(K),Q===!0&&gt.setGlobalState(_.clippingPlanes,K),Z&&rt.viewport(P.copy(Z)),V.length>0&&ar(V,G,K),vt.length>0&&ar(vt,G,K),bt.length>0&&ar(bt,G,K),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Ic(C,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new fi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?zi:en,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const vt=m.state.transmissionRenderTarget[Z.id],bt=Z.viewport||P;vt.setSize(bt.z,bt.w);const Ft=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(W),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),st&&Kt.render(K);const Bt=_.toneMapping;_.toneMapping=vn;const $t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),Q===!0&&gt.setGlobalState(_.clippingPlanes,Z),ar(C,K,Z),L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ht=0,le=G.length;Ht<le;Ht++){const Ee=G[Ht],Ae=Ee.object,ei=Ee.geometry,de=Ee.material,Vt=Ee.group;if(de.side===Te&&Ae.layers.test(Z.layers)){const Fi=de.side;de.side=Ze,de.needsUpdate=!0,Lc(Ae,K,Z,ei,de,Vt),de.side=Fi,de.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt))}_.setRenderTarget(Ft),_.setClearColor(W,D),$t!==void 0&&(Z.viewport=$t),_.toneMapping=Bt}function ar(C,G,K){const Z=G.isScene===!0?G.overrideMaterial:null;for(let V=0,vt=C.length;V<vt;V++){const bt=C[V],Ft=bt.object,Bt=bt.geometry,$t=Z===null?bt.material:Z,Qt=bt.group;Ft.layers.test(K.layers)&&Lc(Ft,G,K,Bt,$t,Qt)}}function Lc(C,G,K,Z,V,vt){C.onBeforeRender(_,G,K,Z,V,vt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(_,G,K,Z,C,vt),V.transparent===!0&&V.side===Te&&V.forceSinglePass===!1?(V.side=Ze,V.needsUpdate=!0,_.renderBufferDirect(K,G,Z,V,C,vt),V.side=Mn,V.needsUpdate=!0,_.renderBufferDirect(K,G,Z,V,C,vt),V.side=Te):_.renderBufferDirect(K,G,Z,V,C,vt),C.onAfterRender(_,G,K,Z,V,vt)}function or(C,G,K){G.isScene!==!0&&(G=jt);const Z=St.get(C),V=m.state.lights,vt=m.state.shadowsArray,bt=V.state.version,Ft=kt.getParameters(C,V.state,vt,G,K),Bt=kt.getProgramCacheKey(Ft);let $t=Z.programs;Z.environment=C.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(C.isMeshStandardMaterial?X:A).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",Jt),$t=new Map,Z.programs=$t);let Qt=$t.get(Bt);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===bt)return Nc(C,Ft),Qt}else Ft.uniforms=kt.getUniforms(C),C.onBeforeCompile(Ft,_),Qt=kt.acquireProgram(Ft,Bt),$t.set(Bt,Qt),Z.uniforms=Ft.uniforms;const Ht=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),Nc(C,Ft),Z.needsLights=hu(C),Z.lightsStateVersion=bt,Z.needsLights&&(Ht.ambientLightColor.value=V.state.ambient,Ht.lightProbe.value=V.state.probe,Ht.directionalLights.value=V.state.directional,Ht.directionalLightShadows.value=V.state.directionalShadow,Ht.spotLights.value=V.state.spot,Ht.spotLightShadows.value=V.state.spotShadow,Ht.rectAreaLights.value=V.state.rectArea,Ht.ltc_1.value=V.state.rectAreaLTC1,Ht.ltc_2.value=V.state.rectAreaLTC2,Ht.pointLights.value=V.state.point,Ht.pointLightShadows.value=V.state.pointShadow,Ht.hemisphereLights.value=V.state.hemi,Ht.directionalShadowMap.value=V.state.directionalShadowMap,Ht.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ht.spotShadowMap.value=V.state.spotShadowMap,Ht.spotLightMatrix.value=V.state.spotLightMatrix,Ht.spotLightMap.value=V.state.spotLightMap,Ht.pointShadowMap.value=V.state.pointShadowMap,Ht.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function Dc(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=$r.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Nc(C,G){const K=St.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function cu(C,G,K,Z,V){G.isScene!==!0&&(G=jt),L.resetTextureUnits();const vt=G.fog,bt=Z.isMeshStandardMaterial?G.environment:null,Ft=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Es,Bt=(Z.isMeshStandardMaterial?X:A).get(Z.envMap||bt),$t=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qt=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!K.morphAttributes.position,le=!!K.morphAttributes.normal,Ee=!!K.morphAttributes.color;let Ae=vn;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ae=_.toneMapping);const ei=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,de=ei!==void 0?ei.length:0,Vt=St.get(Z),Fi=m.state.lights;if(Q===!0&&(ft===!0||C!==y)){const li=C===y&&Z.id===w;gt.setState(Z,C,li)}let fe=!1;Z.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Fi.state.version||Vt.outputColorSpace!==Ft||V.isBatchedMesh&&Vt.batching===!1||!V.isBatchedMesh&&Vt.batching===!0||V.isBatchedMesh&&Vt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Vt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Vt.instancing===!1||!V.isInstancedMesh&&Vt.instancing===!0||V.isSkinnedMesh&&Vt.skinning===!1||!V.isSkinnedMesh&&Vt.skinning===!0||V.isInstancedMesh&&Vt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Vt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Vt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Vt.instancingMorph===!1&&V.morphTexture!==null||Vt.envMap!==Bt||Z.fog===!0&&Vt.fog!==vt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==gt.numPlanes||Vt.numIntersection!==gt.numIntersection)||Vt.vertexAlphas!==$t||Vt.vertexTangents!==Qt||Vt.morphTargets!==Ht||Vt.morphNormals!==le||Vt.morphColors!==Ee||Vt.toneMapping!==Ae||Vt.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Vt.__version=Z.version);let gi=Vt.currentProgram;fe===!0&&(gi=or(Z,G,V));let Hn=!1,si=!1,Ps=!1;const Ce=gi.getUniforms(),yi=Vt.uniforms;if(rt.useProgram(gi.program)&&(Hn=!0,si=!0,Ps=!0),Z.id!==w&&(w=Z.id,si=!0),Hn||y!==C){rt.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),ju(lt),Ju(lt),Ce.setValue(U,"projectionMatrix",lt)):Ce.setValue(U,"projectionMatrix",C.projectionMatrix),Ce.setValue(U,"viewMatrix",C.matrixWorldInverse);const nn=Ce.map.cameraPosition;nn!==void 0&&nn.setValue(U,Xt.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,si=!0,Ps=!0)}if(V.isSkinnedMesh){Ce.setOptional(U,V,"bindMatrix"),Ce.setOptional(U,V,"bindMatrixInverse");const li=V.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),Ce.setValue(U,"boneTexture",li.boneTexture,L))}V.isBatchedMesh&&(Ce.setOptional(U,V,"batchingTexture"),Ce.setValue(U,"batchingTexture",V._matricesTexture,L),Ce.setOptional(U,V,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",V._indirectTexture,L),Ce.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",V._colorsTexture,L));const Is=K.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&Zt.update(V,K,gi),(si||Vt.receiveShadow!==V.receiveShadow)&&(Vt.receiveShadow=V.receiveShadow,Ce.setValue(U,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yi.envMap.value=Bt,yi.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(yi.envMapIntensity.value=G.environmentIntensity),si&&(Ce.setValue(U,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&lu(yi,Ps),vt&&Z.fog===!0&&_t.refreshFogUniforms(yi,vt),_t.refreshMaterialUniforms(yi,Z,O,z,m.state.transmissionRenderTarget[C.id]),$r.upload(U,Dc(Vt),yi,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&($r.upload(U,Dc(Vt),yi,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ce.setValue(U,"center",V.center),Ce.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ce.setValue(U,"normalMatrix",V.normalMatrix),Ce.setValue(U,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const li=Z.uniformsGroups;for(let nn=0,sn=li.length;nn<sn;nn++){const Uc=li[nn];H.update(Uc,gi),H.bind(Uc,gi)}}return gi}function lu(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function hu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,K){St.get(C.texture).__webglTexture=G,St.get(C.depthTexture).__webglTexture=K;const Z=St.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const K=St.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,K=0){R=C,T=G,b=K;let Z=!0,V=null,vt=!1,bt=!1;if(C){const Bt=St.get(C);if(Bt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Bt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Bt.__hasExternalTextures)L.rebindTextures(C,St.get(C.texture).__webglTexture,St.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ht=C.depthTexture;if(Bt.__boundDepthTexture!==Ht){if(Ht!==null&&St.has(Ht)&&(C.width!==Ht.image.width||C.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(bt=!0);const Qt=St.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[G])?V=Qt[G][K]:V=Qt[G],vt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?V=St.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[K]:V=Qt,P.copy(C.viewport),F.copy(C.scissor),B=C.scissorTest}else P.copy(nt).multiplyScalar(O).floor(),F.copy(Rt).multiplyScalar(O).floor(),B=dt;if(rt.bindFramebuffer(U.FRAMEBUFFER,V)&&Z&&rt.drawBuffers(C,V),rt.viewport(P),rt.scissor(F),rt.setScissorTest(B),vt){const Bt=St.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Bt.__webglTexture,K)}else if(bt){const Bt=St.get(C.texture),$t=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,K||0,$t)}w=-1},this.readRenderTargetPixels=function(C,G,K,Z,V,vt,bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Ft=Ft[bt]),Ft){rt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{const Bt=C.texture,$t=Bt.format,Qt=Bt.type;if(!Ct.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Z&&K>=0&&K<=C.height-V&&U.readPixels(G,K,Z,V,ee.convert($t),ee.convert(Qt),vt)}finally{const Bt=R!==null?St.get(R).__webglFramebuffer:null;rt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,Z,V,vt,bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=St.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Ft=Ft[bt]),Ft){const Bt=C.texture,$t=Bt.format,Qt=Bt.type;if(!Ct.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-Z&&K>=0&&K<=C.height-V){rt.bindFramebuffer(U.FRAMEBUFFER,Ft);const Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(G,K,Z,V,ee.convert($t),ee.convert(Qt),0);const le=R!==null?St.get(R).__webglFramebuffer:null;rt.bindFramebuffer(U.FRAMEBUFFER,le);const Ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $u(U,Ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.deleteBuffer(Ht),U.deleteSync(Ee),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,K=0){C.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const Z=Math.pow(2,-K),V=Math.floor(C.image.width*Z),vt=Math.floor(C.image.height*Z),bt=G!==null?G.x:0,Ft=G!==null?G.y:0;L.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,bt,Ft,V,vt),rt.unbindTexture()},this.copyTextureToTexture=function(C,G,K=null,Z=null,V=0){C.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1],G=arguments[2],V=arguments[3]||0,K=null);let vt,bt,Ft,Bt,$t,Qt,Ht,le,Ee;const Ae=C.isCompressedTexture?C.mipmaps[V]:C.image;K!==null?(vt=K.max.x-K.min.x,bt=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,Bt=K.min.x,$t=K.min.y,Qt=K.isBox3?K.min.z:0):(vt=Ae.width,bt=Ae.height,Ft=Ae.depth||1,Bt=0,$t=0,Qt=0),Z!==null?(Ht=Z.x,le=Z.y,Ee=Z.z):(Ht=0,le=0,Ee=0);const ei=ee.convert(G.format),de=ee.convert(G.type);let Vt;G.isData3DTexture?(L.setTexture3D(G,0),Vt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Vt=U.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Fi=U.getParameter(U.UNPACK_ROW_LENGTH),fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),gi=U.getParameter(U.UNPACK_SKIP_PIXELS),Hn=U.getParameter(U.UNPACK_SKIP_ROWS),si=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,$t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);const Ps=C.isDataArrayTexture||C.isData3DTexture,Ce=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const yi=St.get(C),Is=St.get(G),li=St.get(yi.__renderTarget),nn=St.get(Is.__renderTarget);rt.bindFramebuffer(U.READ_FRAMEBUFFER,li.__webglFramebuffer),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let sn=0;sn<Ft;sn++)Ps&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.get(C).__webglTexture,V,Qt+sn),C.isDepthTexture?(Ce&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.get(G).__webglTexture,V,Ee+sn),U.blitFramebuffer(Bt,$t,vt,bt,Ht,le,vt,bt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ce?U.copyTexSubImage3D(Vt,V,Ht,le,Ee+sn,Bt,$t,vt,bt):U.copyTexSubImage2D(Vt,V,Ht,le,Ee+sn,Bt,$t,vt,bt);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ce?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Vt,V,Ht,le,Ee,vt,bt,Ft,ei,de,Ae.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,V,Ht,le,Ee,vt,bt,Ft,ei,Ae.data):U.texSubImage3D(Vt,V,Ht,le,Ee,vt,bt,Ft,ei,de,Ae):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,V,Ht,le,vt,bt,ei,de,Ae.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,V,Ht,le,Ae.width,Ae.height,ei,Ae.data):U.texSubImage2D(U.TEXTURE_2D,V,Ht,le,vt,bt,ei,de,Ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,Fi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,gi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Hn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,si),V===0&&G.generateMipmaps&&U.generateMipmap(Vt),rt.unbindTexture()},this.copyTextureToTexture3D=function(C,G,K=null,Z=null,V=0){return C.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,C=arguments[2],G=arguments[3],V=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,K,Z,V)},this.initRenderTarget=function(C){St.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){T=0,b=0,R=null,rt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class vc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new vc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qh extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zo,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new I;class na{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),n=_e(n,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new na(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mc extends _n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const zs=new I,ns=new I,ss=new I,rs=new ut,Os=new ut,Yh=new Wt,Rr=new I,ks=new I,Pr=new I,Il=new ut,qa=new ut,Ll=new ut;class Kh extends Re{constructor(t=new Mc){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cg(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new na(i,3,0,!1)),is.setAttribute("uv",new na(i,2,3,!1))}this.geometry=is,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Yh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-ss.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Ir(Rr.set(-.5,-.5,0),ss,a,ns,n,r),Ir(ks.set(.5,-.5,0),ss,a,ns,n,r),Ir(Pr.set(.5,.5,0),ss,a,ns,n,r),Il.set(0,0),qa.set(1,0),Ll.set(1,1);let o=t.ray.intersectTriangle(Rr,ks,Pr,!1,zs);if(o===null&&(Ir(ks.set(-.5,.5,0),ss,a,ns,n,r),qa.set(0,1),o=t.ray.intersectTriangle(Rr,Pr,ks,!1,zs),o===null))return;const l=t.ray.origin.distanceTo(zs);l<t.near||l>t.far||e.push({distance:l,point:zs.clone(),uv:di.getInterpolation(zs,Rr,ks,Pr,Il,qa,Ll,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ir(s,t,e,i,n,r){rs.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Os.x=r*rs.x-n*rs.y,Os.y=n*rs.x+r*rs.y):Os.copy(rs),s.copy(t),s.x+=Os.x,s.y+=Os.y,s.applyMatrix4(Yh)}class lg extends $e{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ci,h=ci,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new Wt,Dl=new Wt,Lr=[],Nl=new Fn,hg=new Wt,Fs=new it,Bs=new Bn;class Lt extends it{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,hg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Nl.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Bs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(i),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,as),Dl.multiplyMatrices(i,as),Fs.matrixWorld=Dl,Fs.raycast(t,Lr);for(let a=0,o=Lr.length;a<o;a++){const l=Lr[a];l.instanceId=r,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new lg(new Float32Array(n*this.count),n,this.count,hc,Ni));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ug extends _n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sa=new I,ra=new I,Ul=new Wt,Hs=new pc,Dr=new Bn,Ya=new I,zl=new I;class dg extends Re{constructor(t=new Me,e=new ug){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)sa.fromBufferAttribute(e,n-1),ra.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new ae(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(n),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;Ul.copy(n).invert(),Hs.copy(t.ray).applyMatrix4(Ul);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){const m=h.getX(x),M=h.getX(x+1),v=Nr(this,t,Hs,l,m,M);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(d),m=Nr(this,t,Hs,l,x,g);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){const m=Nr(this,t,Hs,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){const x=Nr(this,t,Hs,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nr(s,t,e,i,n,r){const a=s.geometry.attributes.position;if(sa.fromBufferAttribute(a,n),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,Ya,zl)>i)return;Ya.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:zl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const Ol=new I,kl=new I;class fg extends dg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Ol.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ol.distanceTo(kl);t.setAttribute("lineDistance",new ae(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jo extends _n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fl=new Wt,Qo=new pc,Ur=new Bn,zr=new I;class aa extends Re{constructor(t=new Me,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(n),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;Fl.copy(n).invert(),Qo.copy(t.ray).applyMatrix4(Fl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){const g=c.getX(p);zr.fromBufferAttribute(u,g),Bl(zr,g,l,n,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)zr.fromBufferAttribute(u,p),Bl(zr,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bl(s,t,e,i,n,r,a){const o=Qo.distanceSqToPoint(s);if(o<e){const l=new I;Qo.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ui extends $e{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ut:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,n=[],r=[],a=[],o=new I,l=new Wt;for(let d=0;d<=t;d++){const p=d/t;n[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(He(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _c extends Oi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class pg extends _c{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Or=new I,Ka=new Sc,Za=new Sc,$a=new Sc;class mg extends Oi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Or.subVectors(n[0],n[1]).add(n[0]),c=Or);const u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Or.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ka.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Za.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),$a.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Za.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),$a.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ka.calc(l),Za.calc(l),$a.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hl(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function gg(s,t){const e=1-s;return e*e*t}function xg(s,t){return 2*(1-s)*s*t}function vg(s,t){return s*s*t}function Ys(s,t,e,i){return gg(s,t)+xg(s,e)+vg(s,i)}function Mg(s,t){const e=1-s;return e*e*e*t}function _g(s,t){const e=1-s;return 3*e*e*s*t}function Sg(s,t){return 3*(1-s)*s*s*t}function Tg(s,t){return s*s*s*t}function Ks(s,t,e,i,n){return Mg(s,t)+_g(s,e)+Sg(s,i)+Tg(s,n)}class Zh extends Oi{constructor(t=new ut,e=new ut,i=new ut,n=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ut){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ks(t,n.x,r.x,a.x,o.x),Ks(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yg extends Oi{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ks(t,n.x,r.x,a.x,o.x),Ks(t,n.y,r.y,a.y,o.y),Ks(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $h extends Oi{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bg extends Oi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends Oi{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ys(t,n.x,r.x,a.x),Ys(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wg extends Oi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ys(t,n.x,r.x,a.x),Ys(t,n.y,r.y,a.y),Ys(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jh extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Hl(o,l.x,c.x,h.x,u.x),Hl(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new ut().fromArray(n))}return this}}var tc=Object.freeze({__proto__:null,ArcCurve:pg,CatmullRomCurve3:mg,CubicBezierCurve:Zh,CubicBezierCurve3:yg,EllipseCurve:_c,LineCurve:$h,LineCurve3:bg,QuadraticBezierCurve:jh,QuadraticBezierCurve3:wg,SplineCurve:Jh});class Eg extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new tc[n.type]().fromJSON(n))}return this}}class Gl extends Eg{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new $h(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new jh(this.currentPoint.clone(),new ut(t,e),new ut(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new Zh(this.currentPoint.clone(),new ut(t,e),new ut(i,n),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Jh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new _c(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bs extends Me{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xe extends Me{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],g=i/2;let m=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function M(){const _=new I,E=new I;let T=0;const b=(e-t)/i;for(let R=0;R<=r;R++){const w=[],y=R/r,P=y*(e-t)+t;for(let F=0;F<=n;F++){const B=F/n,W=B*l+o,D=Math.sin(W),k=Math.cos(W);E.x=P*D,E.y=-y*i+g,E.z=P*k,u.push(E.x,E.y,E.z),_.set(D,b,k).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-y),w.push(p++)}x.push(w)}for(let R=0;R<n;R++)for(let w=0;w<r;w++){const y=x[w][R],P=x[w+1][R],F=x[w+1][R+1],B=x[w][R+1];(t>0||w!==0)&&(h.push(y,P,B),T+=3),(e>0||w!==r-1)&&(h.push(P,F,B),T+=3)}c.addGroup(m,T,0),m+=T}function v(_){const E=p,T=new ut,b=new I;let R=0;const w=_===!0?t:e,y=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),p++;const P=p;for(let F=0;F<=n;F++){const W=F/n*l+o,D=Math.cos(W),k=Math.sin(W);b.x=w*k,b.y=g*y,b.z=w*D,u.push(b.x,b.y,b.z),f.push(0,y,0),T.x=D*.5+.5,T.y=k*.5*y+.5,d.push(T.x,T.y),p++}for(let F=0;F<n;F++){const B=E+F,W=P+F;_===!0?h.push(W,W+1,B):h.push(W+1,W,B),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tr extends xe{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new tr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ua extends Me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new I,_=new I,E=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],_),d(e[T+2],E),l(v,_,E,M)}function l(M,v,_,E){const T=E+1,b=[];for(let R=0;R<=T;R++){b[R]=[];const w=M.clone().lerp(_,R/T),y=v.clone().lerp(_,R/T),P=T-R;for(let F=0;F<=P;F++)F===0&&R===T?b[R][F]=w:b[R][F]=w.clone().lerp(y,F/P)}for(let R=0;R<T;R++)for(let w=0;w<2*(T-R)-1;w++){const y=Math.floor(w/2);w%2===0?(f(b[R][y+1]),f(b[R+1][y]),f(b[R][y])):(f(b[R][y+1]),f(b[R+1][y+1]),f(b[R+1][y]))}}function c(M){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=g(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){const v=a[M+0],_=a[M+2],E=a[M+4],T=Math.max(v,_,E),b=Math.min(v,_,E);T>.9&&b<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){const M=new I,v=new I,_=new I,E=new I,T=new ut,b=new ut,R=new ut;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),T.set(a[y+0],a[y+1]),b.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),E.copy(M).add(v).add(_).divideScalar(3);const P=g(E);x(T,y+0,M,P),x(b,y+2,v,P),x(R,y+4,_,P)}}function x(M,v,_,E){E<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.vertices,t.indices,t.radius,t.details)}}class _i extends ua{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class Tc extends Gl{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new Gl().fromJSON(n))}return this}}const Ag={triangulate:function(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=Qh(s,0,n,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(i&&(r=Lg(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let p=e;p<n;p+=e)u=s[p],f=s[p+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return er(r,a,e,o,l,d,0),a}};function Qh(s,t,e,i,n){let r,a;if(n===Vg(s,t,e,i)>0)for(r=t;r<e;r+=i)a=Vl(r,s[r],s[r+1],a);else for(r=e-i;r>=t;r-=i)a=Vl(r,s[r],s[r+1],a);return a&&da(a,a.next)&&(nr(a),a=a.next),a}function kn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(da(e,e.next)||Pe(e.prev,e,e.next)===0)){if(nr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function er(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Og(s,i,n,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Rg(s,i,n,r):Cg(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),nr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Pg(kn(s),t,e),er(s,t,e,i,n,r,2)):a===2&&Ig(s,t,e,i,n,r):er(kn(s),t,e,i,n,r,1);break}}}function Cg(s){const t=s.prev,e=s,i=s.next;if(Pe(t,e,i)>=0)return!1;const n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=n>r?n>a?n:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&us(n,o,r,l,a,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rg(s,t,e,i){const n=s.prev,r=s,a=s.next;if(Pe(n,r,a)>=0)return!1;const o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=ec(d,p,t,e,i),M=ec(x,g,t,e,i);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==n&&v!==a&&us(o,h,l,u,c,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==a&&us(o,h,l,u,c,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==n&&v!==a&&us(o,h,l,u,c,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==a&&us(o,h,l,u,c,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pg(s,t,e){let i=s;do{const n=i.prev,r=i.next.next;!da(n,r)&&tu(n,i,i.next,r)&&ir(n,r)&&ir(r,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),nr(i),nr(i.next),i=s=r),i=i.next}while(i!==s);return kn(i)}function Ig(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let l=eu(a,o);a=kn(a,a.next),l=kn(l,l.next),er(a,t,e,i,n,r,0),er(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lg(s,t,e,i){const n=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Qh(s,o,l,i,!1),c===c.next&&(c.steiner=!0),n.push(Fg(c));for(n.sort(Dg),r=0;r<n.length;r++)e=Ng(n[r],e);return e}function Dg(s,t){return s.x-t.x}function Ng(s,t){const e=Ug(s,t);if(!e)return t;const i=eu(e,s);return kn(i,i.next),kn(e,e.next)}function Ug(s,t){let e=t,i=-1/0,n;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,n=e.x<e.next.x?e:e.next,f===r))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,l=n.x,c=n.y;let h=1/0,u;e=n;do r>=e.x&&e.x>=l&&r!==e.x&&us(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ir(e,s)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&zg(n,e)))&&(n=e,h=u)),e=e.next;while(e!==o);return n}function zg(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function Og(s,t,e,i){let n=s;do n.z===0&&(n.z=ec(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,kg(n)}function kg(s){let t,e,i,n,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;e=i}r.nextZ=null,c*=2}while(a>1);return s}function ec(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Fg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function us(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Bg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hg(s,t)&&(ir(s,t)&&ir(t,s)&&Gg(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||da(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function da(s,t){return s.x===t.x&&s.y===t.y}function tu(s,t,e,i){const n=Fr(Pe(s,t,e)),r=Fr(Pe(s,t,i)),a=Fr(Pe(e,i,s)),o=Fr(Pe(e,i,t));return!!(n!==r&&a!==o||n===0&&kr(s,e,t)||r===0&&kr(s,i,t)||a===0&&kr(e,s,i)||o===0&&kr(e,t,i))}function kr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fr(s){return s>0?1:s<0?-1:0}function Hg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&tu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ir(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function Gg(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function eu(s,t){const e=new ic(s.i,s.x,s.y),i=new ic(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vl(s,t,e,i){const n=new ic(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function nr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ic(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vg(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class Zs{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return Zs.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];Wl(t),Xl(i,t);let a=t.length;e.forEach(Wl);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Xl(i,e[l]);const o=Ag.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Wl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class fa extends Me{constructor(t=new Tc([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ae(n,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Wg;let v,_=!1,E,T,b,R;m&&(v=m.getSpacedPoints(h),_=!0,f=!1,E=m.computeFrenetFrames(h,!1),T=new I,b=new I,R=new I),f||(g=0,d=0,p=0,x=0);const w=o.extractPoints(c);let y=w.shape;const P=w.holes;if(!Zs.isClockWise(y)){y=y.reverse();for(let st=0,pt=P.length;st<pt;st++){const U=P[st];Zs.isClockWise(U)&&(P[st]=U.reverse())}}const B=Zs.triangulateShape(y,P),W=y;for(let st=0,pt=P.length;st<pt;st++){const U=P[st];y=y.concat(U)}function D(st,pt,U){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,U)}const k=y.length,z=B.length;function O(st,pt,U){let Nt,ht,Ct;const rt=st.x-pt.x,qt=st.y-pt.y,St=U.x-st.x,L=U.y-st.y,A=rt*rt+qt*qt,X=rt*L-qt*St;if(Math.abs(X)>Number.EPSILON){const j=Math.sqrt(A),ct=Math.sqrt(St*St+L*L),et=pt.x-qt/j,kt=pt.y+rt/j,_t=U.x-L/ct,Pt=U.y+St/ct,re=((_t-et)*L-(Pt-kt)*St)/(rt*L-qt*St);Nt=et+rt*re-st.x,ht=kt+qt*re-st.y;const gt=Nt*Nt+ht*ht;if(gt<=2)return new ut(Nt,ht);Ct=Math.sqrt(gt/2)}else{let j=!1;rt>Number.EPSILON?St>Number.EPSILON&&(j=!0):rt<-Number.EPSILON?St<-Number.EPSILON&&(j=!0):Math.sign(qt)===Math.sign(L)&&(j=!0),j?(Nt=-qt,ht=rt,Ct=Math.sqrt(A)):(Nt=rt,ht=qt,Ct=Math.sqrt(A/2))}return new ut(Nt/Ct,ht/Ct)}const q=[];for(let st=0,pt=W.length,U=pt-1,Nt=st+1;st<pt;st++,U++,Nt++)U===pt&&(U=0),Nt===pt&&(Nt=0),q[st]=O(W[st],W[U],W[Nt]);const J=[];let nt,Rt=q.concat();for(let st=0,pt=P.length;st<pt;st++){const U=P[st];nt=[];for(let Nt=0,ht=U.length,Ct=ht-1,rt=Nt+1;Nt<ht;Nt++,Ct++,rt++)Ct===ht&&(Ct=0),rt===ht&&(rt=0),nt[Nt]=O(U[Nt],U[Ct],U[rt]);J.push(nt),Rt=Rt.concat(nt)}for(let st=0;st<g;st++){const pt=st/g,U=d*Math.cos(pt*Math.PI/2),Nt=p*Math.sin(pt*Math.PI/2)+x;for(let ht=0,Ct=W.length;ht<Ct;ht++){const rt=D(W[ht],q[ht],Nt);lt(rt.x,rt.y,-U)}for(let ht=0,Ct=P.length;ht<Ct;ht++){const rt=P[ht];nt=J[ht];for(let qt=0,St=rt.length;qt<St;qt++){const L=D(rt[qt],nt[qt],Nt);lt(L.x,L.y,-U)}}}const dt=p+x;for(let st=0;st<k;st++){const pt=f?D(y[st],Rt[st],dt):y[st];_?(b.copy(E.normals[0]).multiplyScalar(pt.x),T.copy(E.binormals[0]).multiplyScalar(pt.y),R.copy(v[0]).add(b).add(T),lt(R.x,R.y,R.z)):lt(pt.x,pt.y,0)}for(let st=1;st<=h;st++)for(let pt=0;pt<k;pt++){const U=f?D(y[pt],Rt[pt],dt):y[pt];_?(b.copy(E.normals[st]).multiplyScalar(U.x),T.copy(E.binormals[st]).multiplyScalar(U.y),R.copy(v[st]).add(b).add(T),lt(R.x,R.y,R.z)):lt(U.x,U.y,u/h*st)}for(let st=g-1;st>=0;st--){const pt=st/g,U=d*Math.cos(pt*Math.PI/2),Nt=p*Math.sin(pt*Math.PI/2)+x;for(let ht=0,Ct=W.length;ht<Ct;ht++){const rt=D(W[ht],q[ht],Nt);lt(rt.x,rt.y,u+U)}for(let ht=0,Ct=P.length;ht<Ct;ht++){const rt=P[ht];nt=J[ht];for(let qt=0,St=rt.length;qt<St;qt++){const L=D(rt[qt],nt[qt],Nt);_?lt(L.x,L.y+v[h-1].y,v[h-1].x+U):lt(L.x,L.y,u+U)}}}Y(),Q();function Y(){const st=n.length/3;if(f){let pt=0,U=k*pt;for(let Nt=0;Nt<z;Nt++){const ht=B[Nt];Ot(ht[2]+U,ht[1]+U,ht[0]+U)}pt=h+g*2,U=k*pt;for(let Nt=0;Nt<z;Nt++){const ht=B[Nt];Ot(ht[0]+U,ht[1]+U,ht[2]+U)}}else{for(let pt=0;pt<z;pt++){const U=B[pt];Ot(U[2],U[1],U[0])}for(let pt=0;pt<z;pt++){const U=B[pt];Ot(U[0]+k*h,U[1]+k*h,U[2]+k*h)}}i.addGroup(st,n.length/3-st,0)}function Q(){const st=n.length/3;let pt=0;ft(W,pt),pt+=W.length;for(let U=0,Nt=P.length;U<Nt;U++){const ht=P[U];ft(ht,pt),pt+=ht.length}i.addGroup(st,n.length/3-st,1)}function ft(st,pt){let U=st.length;for(;--U>=0;){const Nt=U;let ht=U-1;ht<0&&(ht=st.length-1);for(let Ct=0,rt=h+g*2;Ct<rt;Ct++){const qt=k*Ct,St=k*(Ct+1),L=pt+Nt+qt,A=pt+ht+qt,X=pt+ht+St,j=pt+Nt+St;Xt(L,A,X,j)}}}function lt(st,pt,U){l.push(st),l.push(pt),l.push(U)}function Ot(st,pt,U){Gt(st),Gt(pt),Gt(U);const Nt=n.length/3,ht=M.generateTopUV(i,n,Nt-3,Nt-2,Nt-1);jt(ht[0]),jt(ht[1]),jt(ht[2])}function Xt(st,pt,U,Nt){Gt(st),Gt(pt),Gt(Nt),Gt(pt),Gt(U),Gt(Nt);const ht=n.length/3,Ct=M.generateSideWallUV(i,n,ht-6,ht-3,ht-2,ht-1);jt(Ct[0]),jt(Ct[1]),jt(Ct[3]),jt(Ct[1]),jt(Ct[2]),jt(Ct[3])}function Gt(st){n.push(l[st*3+0]),n.push(l[st*3+1]),n.push(l[st*3+2])}function jt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Xg(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new tc[n.type]().fromJSON(n)),new fa(i,t.options)}}const Wg={generateTopUV:function(s,t,e,i,n){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-u),new ut(f,1-p),new ut(x,1-m)]:[new ut(o,1-l),new ut(h,1-u),new ut(d,1-p),new ut(g,1-m)]}};function Xg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yc extends ua{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yc(t.radius,t.detail)}}class zn extends Me{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/n,d=new I,p=new ut;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){const m=r+g/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<n;x++){const g=x*(i+1);for(let m=0;m<i;m++){const M=m+g,v=M,_=M+i+1,E=M+i+2,T=M+1;o.push(v,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class oa extends Me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let _=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(n+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(n+T*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-v),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=h[m][M+1],_=h[m][M],E=h[m+1][M],T=h[m+1][M+1];(m!==0||a>0)&&d.push(v,_,T),(m!==i-1||l<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bc extends Me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let p=0;p<=n;p++){const x=p/n*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=n;p++){const x=(n+1)*d+p-1,g=(n+1)*(d-1)+p-1,m=(n+1)*(d-1)+p,M=(n+1)*d+p;a.push(x,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qg extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class It extends _n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Br extends It{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rr extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yg extends rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ja=new Wt,ql=new I,Yl=new I;class wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kg extends wc{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ea*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Kl extends rr{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zl=new Wt,Gs=new I,Ja=new I;class Zg extends wc{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Gs),Ja.copy(i.position),Ja.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ja),i.updateMatrixWorld(),n.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Zl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class Ec extends rr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Zg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $g extends wc{constructor(){super(new gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $l extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new $g}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jg extends rr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Jg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=jl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);const iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Qg=new gc(-1,1,1,-1,0,1);class tx extends Me{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const ex=new tx;class Ac{constructor(t){this._mesh=new it(ex,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Qg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class nu extends Rs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qs.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ac(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Jl extends Rs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class ix extends Rs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class nx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nu(iu),this.copyPass.material.blending=Ji,this.clock=new Jg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jl!==void 0&&(a instanceof Jl?i=!0:a instanceof ix&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sx extends Rs{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new mt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const rx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ws extends Rs{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fi(r,a,{type:zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new fi(r,a,{type:zi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new fi(r,a,{type:zi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=rx;this.highPassUniforms=Qs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=iu;this.copyUniforms=Qs.clone(h.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Se,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new mt,this.oldClearAlpha=1,this.basic=new At,this.fsQuad=new Ac(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ws.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ws.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ws.BlurDirectionX=new ut(1,0);ws.BlurDirectionY=new ut(0,1);const ax={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ox extends Rs{constructor(){super();const t=ax;this.uniforms=Qs.clone(t.uniforms),this.material=new qg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ac(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const N=96,Et=16,Be=N*Et,ue=Be+8,se=12.5,cx=ue*2,Ri=[{t:0,name:"PURSUIT",min:15,max:25},{t:15,name:"AGGRESSIVE",min:25,max:45},{t:30,name:"EXTREME",min:45,max:80},{t:60,name:"NIGHTMARE",min:80,max:120},{t:90,name:"CATASTROPHIC",min:120,max:150},{t:120,name:"IMPOSSIBLE",min:150,max:200}],Ql=240,gn={SEDAN:{r:2.1,mass:1,health:55,accel:17.5,top:62,turn:2.2,w:2.3,h:1.35,l:5},INTERCEPTOR:{r:2,mass:1,health:50,accel:21.5,top:73,turn:2.3,w:2.3,h:1.15,l:5.2},SUV:{r:2.4,mass:1.8,health:115,accel:14.5,top:56,turn:1.9,w:2.7,h:1.9,l:5.6},SUPER:{r:2,mass:1,health:45,accel:25,top:86,turn:2.45,w:2.4,h:1,l:5},TRUCK:{r:3,mass:3.2,health:210,accel:12.5,top:50,turn:1.55,w:3.2,h:2.6,l:8}},lx={SEDAN:130,INTERCEPTOR:45,SUV:42,SUPER:20,TRUCK:12},be={accel:24,nitroAccel:38,brake:42,reverseAccel:11,drag:.0033,nitroDrag:.0029,rolling:1.2,grip:11.5,driftGrip:2.3,driftHoldGrip:3.3,driftEnter:3.4,driftScrub:.12,kickGain:.14,powerSlideGrip:.5,gripBreakRate:12,gripRecoverRate:4.8,driftYawBoost:.55,driftNitroRate:5.5,offroadGrip:4,offroadDrag:3.2,r:2.15,mass:1,health:100,nitroMax:100,nitroDrain:21,nitroRegen:9.5,nearMissNitro:16,wreckNitro:26,brakeGrip:.82},pa={count:16,radius:26,nitro:30,minSpeed:12},qs={sightRadius:55,baseNeed:6,perHeat:1.4,grace:9,heal:30},ls=["CHASE","HOOD","CINEMATIC","TOP"],th={CHASE:{dist:9.4,height:3.9,look:8.5,fov:62,shakeMul:.75},HOOD:{dist:-.5,height:1.5,look:12,fov:72,shakeMul:1},CINEMATIC:{dist:13,height:2.2,look:9,fov:58,shakeMul:.85},TOP:{dist:2,height:16,look:2,fov:55,shakeMul:.5}},Qa={quality:2,adaptive:!0,density:200,shake:45,reducedFlash:!1,musicVol:80,sfxVol:90,engineVol:75,minimap:!0,minimapRotate:!0,showFps:!1},nc=[{scale:.62,bloom:!1,particles:.4,streaks:!1,shadows:!1},{scale:.8,bloom:!0,particles:.6,streaks:!0,shadows:!0},{scale:1,bloom:!0,particles:1,streaks:!0,shadows:!0},{scale:1,bloom:!0,particles:1.3,streaks:!0,shadows:!0}],eh=2.4,hx=22,ux=4,dx=7.5,ih=3,to=9,Ei={startCount:3,maxCount:3,killsToRecharge:10,shockRadius:36,armorTime:3,healFrac:.72},sc={deployHeat:2,flankOffset:5,squeezeOffset:2.35},Cn={deployHeat:4,range:30,lockTime:2.4,cooldown:14,speedMul:.68},Pi={sideOffset:2.55,alignWindow:1.35,executeSpeedBoost:2.5,playerSpinTime:1.15,playerYawKick:.85,counterAssist:.65},gs={knockMul:1.55,burstTime:1.6},$s={damage:14,shredTime:9,gripMul:.52,topMul:.66,life:26},xn={ringStart:16,ringMin:8.8,triggerSpeed:10.5,escapeSpeed:13,units:8,slowSpeed:16.5},qe={deployHeat:3,firstT:26,interval:[26,40],units:3,layers:2,layerGap:55,speedMul:.62,squeezeDist:70,squeezeMul:.45,spread:7.8,spawnMin:190,spawnMax:280},nh={blindDelay:1.6},eo={decay:.97,maxNodes:512,weight:.85},Zi={pinnedSpeed:3,pinnedCars:6,pinnedRadius:12,pinnedTime:2.2,holdSeconds:6,ringRadius:15},Xe={count:56,cruiseMin:15,cruiseMax:24,lane:3.4,panicRadius:13,panicSpeed:16,turnChance:.32,respawnDist:560,spawnMin:140,spawnMax:480,nearMissSpeed:24,hitDamage:.5,wreckLife:10},io={count:3,flipDist:15,respawnT:40},ii={duration:6.2,topSpeed:112,accel:48,drag:.0025,ramDmgMul:3.5,selfDmgMul:.2,shockRadius:15,gainNearMiss:14,gainTakedown:22,gainBreaker:35,gainDriftSec:7.5,gainJump:12,gainCounterPit:26},ds={count:16,radius:14,cooldown:25,star1:180,star2:250,star3:310},xs={cooldown:18,killRefund:1.5,radius:24,droneRadius:42,staggerTime:2.8},no={window:4.5,maxMult:10},js={count:8,radius:5.8,heal:45,nitro:35,cooldown:40},Ai={deployHeat:4,firstT:14,interval:[28,40],units:2,chargeSpeed:64,spawnDist:230},Ci={deployHeat:6,interval:[10,15],delay:1.65,radius:14,dodgeRadius:23,damage:18,shredTime:4.5},su={endless:{id:"endless",name:"HEAT ∞",sub:"Endless survival. No finish line. Survive as long as possible."},rampage:{id:"rampage",name:"RAMPAGE",sub:"2:00 Takedown Blitz starting at Heat 3. Wreck everything."},gauntlet:{id:"gauntlet",name:"GAUNTLET",sub:"Hit 10 city checkpoints under Heat 4+ lockdown to escape."},daily:{id:"daily",name:"DAILY RUN",sub:"Deterministic daily contracts & city run for today."}},$i=[{id:"vex01",name:"VEX-01",tag:"CYBER SUPERCAR",cost:0,profile:"wedge",topMul:1,accelMul:1,driftNitroMul:1,driftGripMul:1,mass:1,maxHealth:100,empCdMul:1,adrenalineMul:1,enginePitch:1,stats:[78,76,76,68]},{id:"shogun",name:"SHOGUN DRIFT",tag:"WIDEBODY DRIFTER",cost:4500,profile:"widebody",topMul:.98,accelMul:1.06,driftNitroMul:1.85,driftGripMul:.82,mass:.92,maxHealth:90,empCdMul:.95,adrenalineMul:1.15,enginePitch:1.16,stats:[74,82,98,60]},{id:"titan",name:"TITAN V8",tag:"ARMORED JUGGERNAUT",cost:9e3,profile:"muscle",topMul:.95,accelMul:1.04,driftNitroMul:1,driftGripMul:1.08,mass:1.95,maxHealth:150,empCdMul:1.05,adrenalineMul:1,enginePitch:.78,stats:[70,80,68,100]},{id:"spectre",name:"SPECTRE GT",tag:"HYPER INTERCEPTOR",cost:16e3,profile:"hyper",topMul:1.16,accelMul:1.22,driftNitroMul:1.1,driftGripMul:1.12,mass:.85,maxHealth:80,empCdMul:.9,adrenalineMul:1.1,enginePitch:1.26,stats:[100,98,72,52]},{id:"wraith",name:"WRAITH ∞",tag:"PROTOTYPE STEALTH",cost:28e3,heat6Free:!0,profile:"stealth",topMul:1.12,accelMul:1.16,driftNitroMul:1.45,driftGripMul:.92,mass:1.25,maxHealth:120,empCdMul:.72,adrenalineMul:1.35,enginePitch:1.08,stats:[95,94,90,86]}],jr=[{name:"Obsidian",hex:2766930,css:"#2a3852"},{name:"Midnight Cyan",hex:1460838,css:"#164a66"},{name:"Crimson Carbon",hex:7019566,css:"#6b1c2e"},{name:"Solar Gold",hex:9201698,css:"#8c6822"},{name:"Violet Chrome",hex:4991098,css:"#4c287a"},{name:"Ghost White",hex:13162214,css:"#c8d6e6"}],Jr=[{name:"Cyber Cyan",hex:61695,css:"#00f0ff"},{name:"Hot Magenta",hex:16722902,css:"#ff2bd6"},{name:"Blood Red",hex:16722762,css:"#ff2b4a"},{name:"Amber Gold",hex:16756779,css:"#ffb02b"},{name:"Toxic Emerald",hex:65458,css:"#00ffb2"},{name:"Ultra Violet",hex:11816191,css:"#b44cff"}],Qr=[{name:"Plasma Blue",hex:6743807,css:"#66e6ff"},{name:"Neon Pink",hex:16729304,css:"#ff44d8"},{name:"Solar Fire",hex:16751164,css:"#ff9a3c"},{name:"Emerald Ion",hex:3735466,css:"#38ffaa"}],fx=[{id:"c_kills",kind:"kills",label:"DISABLE 6 PURSUERS",target:6,repReward:400},{id:"c_combo",kind:"combo",label:"REACH x5 COMBO",target:5,repReward:350},{id:"c_breakers",kind:"breakers",label:"SMASH 2 BREAKERS",target:2,repReward:500},{id:"c_nearmiss",kind:"nearmiss",label:"10 NEAR MISSES",target:10,repReward:350},{id:"c_drift",kind:"drift",label:"DRIFT 400 METERS",target:400,repReward:350},{id:"c_pits",kind:"pits",label:"SURVIVE A PIT MANEUVER",target:1,repReward:450},{id:"c_counterpit",kind:"counterpit",label:"LAND A COUNTER-PIT",target:1,repReward:500},{id:"c_speed",kind:"speed",label:"HIT 260 KM/H",target:260,repReward:400},{id:"c_evade",kind:"evade",label:"EVADE THE SWARM ONCE",target:1,repReward:550},{id:"c_emp",kind:"emp",label:"STALL 4 UNITS WITH EMP",target:4,repReward:450}],px={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uDrift:{value:0},uAmount:{value:1},uBoost:{value:0},uOverdrive:{value:0},uPulse:{value:0}},vertexShader:`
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
    uniform float uBoost;
    uniform float uOverdrive;
    uniform float uPulse;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // impact / EMP / overdrive radial shockwave distortion
      float dist = sqrt(max(r2, 1e-5));
      uv += (c / dist) * sin(dist * 24.0 - uTime * 18.0) * uPulse * 0.008 * smoothstep(0.05, 0.5, dist);

      // chromatic aberration: zero during cruise, mild only during high boost or impact shockwave
      float ca = (0.0022 * uBoost + 0.0055 * uPulse) * uAmount;
      vec2 off = c * ca * (1.0 + r2 * 2.0);
      vec3 col;
      if (ca > 0.0001) {
        col.r = texture2D(tDiffuse, uv + off).r;
        col.g = texture2D(tDiffuse, uv).g;
        col.b = texture2D(tDiffuse, uv - off).b;
      } else {
        col = texture2D(tDiffuse, uv).rgb;
      }

      // subtle radial edge speed blur at high boost / overdrive
      if (uBoost > 0.05 && uAmount > 0.1) {
        vec2 dir = c * (r2 * uBoost * 0.022 * uAmount);
        vec3 bcol = texture2D(tDiffuse, uv - dir * 0.35).rgb
                  + texture2D(tDiffuse, uv - dir * 0.70).rgb
                  + texture2D(tDiffuse, uv - dir * 1.05).rgb;
        col = mix(col, bcol / 3.0, clamp(r2 * 1.3 * uBoost, 0.0, 0.4));
      }

      // gentle vignette (clear open frame, never darkens roads)
      float vig = 1.0 - r2 * (0.42 - uOverdrive * 0.10);
      col *= clamp(vig, 0.0, 1.0);

      // overdrive subtle warm-cyan rim aura
      if (uOverdrive > 0.01) {
        float rim = smoothstep(0.12, 0.48, r2) * uOverdrive;
        col += vec3(0.06, 0.10, 0.14) * rim;
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 1.0 + 0.18 * uOverdrive);
      }

      // ultra-subtle film grain (no scanlines)
      float n = hash(uv * vec2(1920.0, 1080.0) + fract(uTime) * 100.0);
      col += (n - 0.5) * 0.006 * uAmount;

      // clean cinematic night balance (crisp natural whites & cool shadows)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col * vec3(0.96, 0.99, 1.04), col, smoothstep(0.12, 0.55, luma));

      gl_FragColor = vec4(col, 1.0);
    }`};class mx{constructor(t){S(this,"renderer");S(this,"scene");S(this,"camera");S(this,"composer");S(this,"bloom");S(this,"grade");S(this,"renderScale",1);S(this,"targetScale",1);S(this,"adaptiveOn",!0);S(this,"bloomOn",!0);S(this,"w",1);S(this,"h",1);this.renderer=new og({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Le,this.renderer.toneMapping=ac,this.renderer.toneMappingExposure=1.04,this.scene=new qh,this.scene.background=new mt(725540),this.scene.fog=new vc(923436,.0025),this.camera=new ni(62,1,.3,2200),this.camera.position.set(0,6,-12);const e=new Yg(5996226,1909296,1.35);this.scene.add(e);const i=new jg(2766157,.72);this.scene.add(i);const n=new $l(12244223,1.4);n.position.set(110,185,95),this.scene.add(n);const r=new $l(16760192,.48);r.position.set(-95,55,-110),this.scene.add(r);const a=new fi(1,1,{type:zi,samples:this.renderer.capabilities.isWebGL2?4:0});this.composer=new nx(this.renderer,a),this.composer.addPass(new sx(this.scene,this.camera)),this.bloom=new ws(new ut(1,1),.34,.32,.92),this.composer.addPass(this.bloom),this.composer.addPass(new ox),this.grade=new nu(px),this.grade.renderToScreen=!0,this.composer.addPass(this.grade)}setQuality(t){const e=nc[Math.max(0,Math.min(3,t))];this.targetScale=e.scale,this.renderScale=e.scale,this.bloomOn=e.bloom,this.bloom.enabled=e.bloom,this.bloom.strength=t===0?0:t===1?.24:t===2?.34:.42,this.bloom.radius=.32,this.bloom.threshold=.92;const i=t===0?.6:t===3?1:.85;this.grade.uniforms.uAmount.value=i,this.resize(this.w,this.h)}setAdaptive(t){this.adaptiveOn=t,t||(this.renderScale=this.targetScale,this.resize(this.w,this.h))}resize(t,e){this.w=t,this.h=e;const i=Math.min(window.devicePixelRatio||1,2),n=Math.max(320,Math.floor(t*i*this.renderScale)),r=Math.max(240,Math.floor(e*i*this.renderScale));this.renderer.setSize(n,r,!1),this.composer.setPixelRatio(1),this.composer.setSize(n,r),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}autoScale(t){return this.adaptiveOn?t>20&&this.renderScale>.55?(this.renderScale=Math.max(.55,this.renderScale-.08),this.resize(this.w,this.h),"down"):t<13.5&&this.renderScale<this.targetScale?(this.renderScale=Math.min(this.targetScale,this.renderScale+.04),this.resize(this.w,this.h),"up"):null:null}setPostFX(t,e,i,n=0,r=0,a=0){const o=this.grade.uniforms;o.uTime.value=t,o.uSpeed.value=e,o.uDrift.value=i,o.uBoost.value=n,o.uOverdrive.value=r,o.uPulse.value=a}render(){this.composer.render()}}function Ke(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Me;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=sh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const p=sh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function sh(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ve(a,e,i);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const so=Math.PI*2;function xt(s,t,e){return s<t?t:s>e?e:s}function he(s){return xt(s,0,1)}function gx(s,t,e){return s+(t-s)*e}function Xi(s,t,e,i){return gx(s,t,1-Math.exp(-e*i))}function tt(s,t){return s+Math.random()*(t-s)}function Ye(s,t){return Math.floor(tt(s,t+1))}function ro(s){return s[Math.floor(Math.random()*s.length)]}function ne(s){return s=s%so,s>Math.PI&&(s-=so),s<-Math.PI&&(s+=so),s}function xx(s,t,e,i){const n=s-e,r=t-i;return n*n+r*r}function Yt(s,t,e,i){return Math.sqrt(xx(s,t,e,i))}function Dt(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function oi(s,t){return Math.atan2(s,t)}function vx(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Si(s){s<0&&(s=0);const t=Math.floor(s/60),e=s-t*60;return t>0?`${t}:${e<10?"0":""}${e.toFixed(2)}`:e.toFixed(2)}class sr{constructor(t){S(this,"cell");S(this,"cells",new Map);this.cell=t}key(t,e){return(t+4096)*8192+(e+4096)}clear(){this.cells.clear()}insert(t,e){const i=this.cell,n=Math.floor((t.x-e)/i),r=Math.floor((t.x+e)/i),a=Math.floor((t.z-e)/i),o=Math.floor((t.z+e)/i);for(let l=n;l<=r;l++)for(let c=a;c<=o;c++){const h=this.key(l,c);let u=this.cells.get(h);u||(u=[],this.cells.set(h,u)),u.push(t)}}query(t,e,i,n){n.length=0;const r=this.cell,a=Math.floor((t-i)/r),o=Math.floor((t+i)/r),l=Math.floor((e-i)/r),c=Math.floor((e+i)/r);for(let h=a;h<=o;h++)for(let u=l;u<=c;u++){const f=this.cells.get(this.key(h,u));if(f)for(let d=0;d<f.length;d++){const p=f[d];n.indexOf(p)===-1&&n.push(p)}}return n}}class Mx{constructor(){S(this,"n",Et*2+1);S(this,"half",Et);S(this,"rand",Math.random)}nodeX(t){return(t%this.n-this.half)*N}nodeZ(t){return(Math.floor(t/this.n)-this.half)*N}nodeIdx(t,e){const i=Math.max(-this.half,Math.min(this.half,t));return(Math.max(-this.half,Math.min(this.half,e))+this.half)*this.n+(i+this.half)}nearestNode(t,e){return this.nodeIdx(Math.round(t/N),Math.round(e/N))}nextHop(t,e,i){const n=t%this.n-this.half,r=Math.floor(t/this.n)-this.half,a=Math.round(e/N),o=Math.round(i/N);if(n===a&&r===o)return null;let l=null,c=1/0;const h=[[n+1,r],[n-1,r],[n,r+1],[n,r-1]];for(let u=0;u<4;u++){const f=Math.max(-this.half,Math.min(this.half,h[u][0])),d=Math.max(-this.half,Math.min(this.half,h[u][1]));if(f===n&&d===r)continue;const p=f*N,x=d*N,g=(Math.abs(f-a)+Math.abs(d-o))*N,m=Math.hypot(p-e,x-i)*.15,M=this.rand()*6,v=g+m+M;v<c&&(c=v,l={x:p,z:x})}return l}randomNode(){return Math.floor(this.rand()*this.n*this.n)}nodeNear(t,e,i,n){for(let r=0;r<40;r++){const a=this.randomNode(),o=Math.hypot(this.nodeX(a)-t,this.nodeZ(a)-e);if(o>=i&&o<=n)return a}return null}isOnRoad(t,e){const i=Math.round(t/N),n=Math.round(e/N),r=Math.abs(t-i*N),a=Math.abs(e-n*N);return r<=se+1.5||a<=se+1.5}snap(t,e){const i=Math.round(t/N),n=Math.round(e/N),r=Math.abs(t-i*N),a=Math.abs(e-n*N);return r<a?{x:i*N,z:e}:{x:t,z:n*N}}roadHeadingAt(t,e){const i=Math.round(t/N),n=Math.round(e/N),r=Math.abs(t-i*N);return Math.abs(e-n*N)<r?Math.PI/2:0}}class _x{constructor(){S(this,"group",new Ui);S(this,"graph",new Mx);S(this,"ramps",[]);S(this,"bridges",[]);S(this,"barriers",[]);S(this,"repairBays",[]);S(this,"speedTraps",[]);S(this,"coveredZones",[]);S(this,"jungleRiverX",10.5*N);S(this,"jungleRiverHalfW",20);S(this,"harborWaterZ",-13*N);S(this,"staticHash");S(this,"barrierHash");S(this,"buildings",[]);S(this,"billboardMats",[]);S(this,"archMats",[]);S(this,"sunMat");S(this,"tunnelLights",[]);S(this,"rainMat");S(this,"rainMesh");S(this,"beaconMesh",null);S(this,"repairPadMesh",null);S(this,"repairBeamMesh",null);S(this,"trapStripMesh",null);S(this,"trapBarMesh",null);S(this,"animM4",new Wt);S(this,"animQ",new pe);S(this,"animV",new I);S(this,"animS",new I(1,1,1));S(this,"animAxis",new I);S(this,"qOut",[]);S(this,"bOut",[]);this.staticHash=new sr(48),this.barrierHash=new sr(24)}build(t,e){t.add(this.group),this.buildEnvironment(t,e),this.buildSky(),this.buildDistantSkyline(),this.buildGround(),this.buildBiomeGrounds(),this.buildRoadMarkings(),this.buildRoadStuds(),this.buildJungleBridges();const i=this.buildBuildings();this.buildJungle(),this.buildSuburbanHouses(),this.buildWaterfront(),this.buildIndustrial(),this.buildSidewalks(),this.buildStreetlights(),this.buildTrafficLights(),this.buildTrees(),this.buildShopSigns(i),this.buildRooftops(i),this.buildPerimeter(),this.buildTunnels(),this.buildExpressway(),this.buildArches(),this.buildRamps(),this.buildBarriers(),this.buildRepairBays(),this.buildSpeedTraps(),this.buildRain()}biomeAt(t,e){return Math.abs(t)<=520&&Math.abs(e)<=520?"downtown":e<=-520?"waterfront":t>520?"jungle":t<-520?"suburbs":"industrial"}districtAt(t,e){const i=this.biomeAt(t,e);return i==="downtown"?{id:"downtown",name:"DOWNTOWN METRO",color:"#00f0ff"}:i==="jungle"?{id:"jungle",name:"EMERALD JUNGLE",color:"#2ee88a"}:i==="suburbs"?{id:"suburbs",name:"PALM SUBURBS",color:"#ffb85c"}:i==="waterfront"?{id:"waterfront",name:"COASTAL HARBOR",color:"#4cb8ff"}:{id:"industrial",name:"STUNT CANYON",color:"#ff6b4a"}}isOnAnyBridgeCorridor(t,e,i=16){for(let n=0;n<this.bridges.length;n++){const r=this.bridges[n];if(t>=r.x0-16&&t<=r.x1+16&&Math.abs(e-r.z)<=r.halfW+i)return!0}return!1}buildEnvironment(t,e){const i=new qh,n=new it(new oa(160,16,12),new At({color:1451074,side:Ze}));i.add(n);const r=new it(new Fe(300,300),new At({color:856605}));r.rotation.x=-Math.PI/2,r.position.y=-5,i.add(r);const a=new Fe(55,14),o=(u,f,d,p,x,g)=>{const m=new it(a,new At({color:u}));m.position.set(f,d,p),m.rotation.y=x,m.scale.setScalar(g),i.add(m)},l=new it(new bs(14,24),new At({color:13623551}));l.position.set(45,75,-110),l.lookAt(0,0,0),i.add(l),o(4942494,0,30,-90,0,2.2),o(7032376,-75,12,-25,Math.PI/2.2,2),o(4215928,75,14,-20,-Math.PI/2.2,2),o(6047286,0,10,95,Math.PI,2.4);const c=new $o(e),h=c.fromScene(i,.05).texture;t.environment=h,c.dispose()}buildSky(){const t=new it(new oa(2700,24,16),new De({side:Ze,depthWrite:!1,fog:!1,vertexShader:`
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          varying vec3 vDir;
          void main() {
            float h = vDir.y;
            vec3 zenith = vec3(0.024, 0.048, 0.115);
            vec3 mid = vec3(0.068, 0.115, 0.225);
            vec3 horizon = vec3(0.145, 0.165, 0.255);
            vec3 col = mix(horizon, mid, smoothstep(0.0, 0.16, h));
            col = mix(col, zenith, smoothstep(0.14, 0.65, h));
            // soft warm urban light pollution & dusk glow near the horizon
            float hBand = exp(-pow((h - 0.02) * 11.0, 2.0));
            float duskSide = 0.5 + 0.5 * smoothstep(-0.8, 0.8, -vDir.x);
            col += vec3(0.11, 0.068, 0.055) * hBand * duskSide;
            col += vec3(0.04, 0.065, 0.11) * hBand * (1.0 - duskSide);
            // subtle midnight cloud wisps catching city glow
            float cl = sin(vDir.x * 7.0 + vDir.z * 5.0) * sin(vDir.z * 11.0 - vDir.x * 3.0);
            float cloudBand = smoothstep(0.03, 0.25, h) * (1.0 - smoothstep(0.25, 0.58, h));
            col += vec3(0.045, 0.052, 0.075) * max(0.0, cl) * cloudBand;
            if (h < 0.0) col = vec3(0.035, 0.045, 0.075);
            gl_FragColor = vec4(col, 1.0);
          }`}));t.frustumCulled=!1,this.group.add(t),this.sunMat=new At({color:15134719,fog:!1,transparent:!0,opacity:.92});const e=new Ui,i=new it(new bs(42,40),this.sunMat),n=new it(new Fe(240,240),new At({map:this.radialTexture("rgba(180,210,255,0.28)","rgba(90,130,210,0)"),fog:!1,transparent:!0,depthWrite:!1,blending:Se}));n.position.z=-2,e.add(n,i),e.position.set(480,660,-2100),e.lookAt(0,60,0),this.group.add(e);const r=580,a=new Float32Array(r*3);for(let c=0;c<r;c++){const h=tt(0,Math.PI*2),u=tt(.26,.96),f=Math.sqrt(1-u*u);a[c*3]=Math.cos(h)*f*2450,a[c*3+1]=u*2450,a[c*3+2]=Math.sin(h)*f*2450}const o=new Me;o.setAttribute("position",new ve(a,3));const l=new aa(o,new Jo({color:13952767,size:1.4,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.65}));l.frustumCulled=!1,this.group.add(l)}buildDistantSkyline(){const e=new It({color:1450038,metalness:.3,roughness:.85,envMapIntensity:.3}),i=new Lt(new at(1,1,1),e,110),n=new Wt,r=new pe,a=new I,o=new I;for(let f=0;f<110;f++){const d=f/110*Math.PI*2+tt(-.02,.02),p=tt(1840,2200),x=tt(46,115),g=tt(46,115),m=tt(95,290);a.set(Math.sin(d)*p,m/2-4,Math.cos(d)*p),r.setFromAxisAngle(new I(0,1,0),d),o.set(x,m,g),n.compose(a,r,o),i.setMatrixAt(f,n)}i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,this.group.add(i);const l=480,c=new Float32Array(l*3);for(let f=0;f<l;f++){const d=tt(0,Math.PI*2),p=tt(1810,2140);c[f*3]=Math.sin(d)*p,c[f*3+1]=tt(14,195),c[f*3+2]=Math.cos(d)*p}const h=new Me;h.setAttribute("position",new ve(c,3));const u=new aa(h,new Jo({color:16767134,size:1.8,sizeAttenuation:!1,transparent:!0,opacity:.55}));u.frustumCulled=!1,this.group.add(u)}buildRoadStuds(){const t=[];for(let c=-10;c<=10;c+=2)for(let h=-12;h<12;h++)for(let u=22;u<=N-22;u+=18)t.push({x:h*N+u,z:c*N}),t.push({x:c*N,z:h*N+u});if(t.length===0)return;const e=new at(.18,.04,.24),i=new At({color:16036936}),n=new Lt(e,i,t.length),r=new Wt,a=new pe,o=new I,l=new I(1,1,1);for(let c=0;c<t.length;c++)r.compose(o.set(t[c].x,.035,t[c].z),a,l),n.setMatrixAt(c,r);n.instanceMatrix.needsUpdate=!0,n.frustumCulled=!1,this.group.add(n)}makeAsphaltTextures(){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d");i.fillStyle="#1b1f27",i.fillRect(0,0,512,512);const n=document.createElement("canvas");n.width=n.height=512;const r=n.getContext("2d");r.fillStyle="#c8c8c8",r.fillRect(0,0,512,512);const a=i.getImageData(0,0,512,512),o=r.getImageData(0,0,512,512),l=a.data,c=o.data;for(let d=0;d<512*512;d++){const p=(Dt(d*1.137+17)-.5)*18,x=d*4;l[x]=Math.max(12,Math.min(58,28+p)),l[x+1]=Math.max(14,Math.min(62,32+p)),l[x+2]=Math.max(18,Math.min(72,40+p));const g=Math.max(170,Math.min(230,202+p*1.1));c[x]=c[x+1]=c[x+2]=g}i.putImageData(a,0,0),r.putImageData(o,0,0);for(let d=0;d<22;d++){const p=Dt(d*19.3)*512,x=Dt(d*41.7)*512,g=26+Dt(d*7.1)*58;for(const m of[-512,0,512])for(const M of[-512,0,512]){const v=r.createRadialGradient(p+m,x+M,4,p+m,x+M,g);v.addColorStop(0,"rgba(72,72,72,0.72)"),v.addColorStop(1,"rgba(200,200,200,0)"),r.fillStyle=v,r.beginPath(),r.arc(p+m,x+M,g,0,Math.PI*2),r.fill();const _=i.createRadialGradient(p+m,x+M,4,p+m,x+M,g);_.addColorStop(0,"rgba(14,17,23,0.45)"),_.addColorStop(1,"rgba(27,31,39,0)"),i.fillStyle=_,i.beginPath(),i.arc(p+m,x+M,g,0,Math.PI*2),i.fill()}}const h=cx/28,u=new ui(e);u.colorSpace=Le,u.wrapS=u.wrapT=pn,u.repeat.set(h,h),u.anisotropy=8;const f=new ui(n);return f.wrapS=f.wrapT=pn,f.repeat.set(h,h),f.anisotropy=8,{map:u,roughnessMap:f}}makeSidewalkTexture(){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d");i.fillStyle="#384050",i.fillRect(0,0,256,256);for(let r=0;r<1200;r++){const a=48+Math.floor(Dt(r*3.1)*20);i.fillStyle=`rgb(${a},${a+6},${a+14})`,i.fillRect(Dt(r*7.3)*256,Dt(r*11.9)*256,3,3)}i.strokeStyle="#252b36",i.lineWidth=2;for(let r=0;r<256;r+=64)i.beginPath(),i.moveTo(r,0),i.lineTo(r,256),i.stroke(),i.beginPath(),i.moveTo(0,r),i.lineTo(256,r),i.stroke();const n=new ui(e);return n.colorSpace=Le,n.wrapS=n.wrapT=pn,n.anisotropy=4,n}makeFacadeTextures(t){const n=document.createElement("canvas");n.width=512,n.height=1024;const r=n.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=1024;const o=a.getContext("2d");r.fillStyle=t===0?"#182436":t===1?"#222834":"#252328",r.fillRect(0,0,512,1024),o.fillStyle="#000000",o.fillRect(0,0,512,1024);const l=t===0?12:t===1?10:8,c=t===0?32:t===1?26:20,h=512/l,u=1024/c,f=t===0?4:7,d=t===0?5:8;for(let g=0;g<c;g++){if(t===0&&(g===10||g===22)){r.fillStyle="#111824",r.fillRect(0,g*u,512,u);continue}const m=g>=c-2,M=Dt(g*17.3+t*91);for(let v=0;v<l;v++){const _=v*h+f,E=g*u+d,T=h-f*2,b=u-d*2;if(r.fillStyle=t===0?"#24364e":"#1b212d",r.fillRect(_,E,T,b),Dt(g*43.1+v*19.7+t*211)<(m?.85:t===0?.42:t===1?.34:.38)){const y=Dt(g*7.7+v*31.3+t*53);let P;if(m?P=y<.7?"#f7cf92":"#d2e4ff":t===2||y<.56+M*.2?P=y<.3?"#f4be74":"#e6cfa3":y<.92?P="#bcd8f4":P="#8fd0df",r.fillStyle=P,r.fillRect(_+1,E+1,T-2,b-2),o.fillStyle=P,o.fillRect(_+1,E+1,T-2,b-2),!m&&Dt(g*11+v*5)<.45){const F=b*(.25+Dt(g+v*9)*.35);r.fillStyle="rgba(18,24,34,0.65)",r.fillRect(_+1,E+1,T-2,F),o.fillStyle="rgba(0,0,0,0.72)",o.fillRect(_+1,E+1,T-2,F)}}else r.fillStyle=t===0?"#1d2d44":"#161d29",r.fillRect(_+1,E+1,T-2,b-2)}r.fillStyle="rgba(8,10,16,0.45)",r.fillRect(0,g*u,512,2)}const p=new ui(n);p.colorSpace=Le,p.wrapS=p.wrapT=pn,p.anisotropy=4;const x=new ui(a);return x.colorSpace=Le,x.wrapS=x.wrapT=pn,x.anisotropy=4,{map:p,emissiveMap:x}}buildGround(){const{map:t,roughnessMap:e}=this.makeAsphaltTextures(),i=new it(new Fe(ue*2+40,ue*2+40),new It({color:16777215,map:t,roughnessMap:e,metalness:.14,roughness:1,envMapIntensity:.65}));i.rotation.x=-Math.PI/2,i.receiveShadow=!1,this.group.add(i)}buildBiomeGrounds(){const t=N-se*2-.2,e=new Fe(t,t);e.rotateX(-Math.PI/2);const i=[],n=[],r=[],a=[],o=[];for(let p=-Et;p<Et;p++)for(let x=-Et;x<Et;x++){const g=(p+.5)*N,m=(x+.5)*N,M=this.biomeAt(g,m);M==="jungle"?i.push([g,m]):M==="suburbs"?n.push([g,m]):M==="waterfront"?m<this.harborWaterZ?r.push([g,m]):a.push([g,m]):M==="industrial"&&o.push([g,m])}const l=(p,x,g)=>{if(p.length===0)return;const m=new Lt(e,x,p.length),M=new Wt,v=new pe,_=new I,E=new I(1,1,1);for(let T=0;T<p.length;T++)M.compose(_.set(p[T][0],g,p[T][1]),v,E),m.setMatrixAt(T,M);m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,this.group.add(m)};l(i,new It({color:992536,metalness:.05,roughness:.92,envMapIntensity:.25}),.02),l(n,new It({color:1453342,metalness:.05,roughness:.9,envMapIntensity:.25}),.02),l(a,new It({color:2238774,metalness:.14,roughness:.78,envMapIntensity:.4}),.02),l(o,new It({color:1843241,metalness:.18,roughness:.82,envMapIntensity:.35}),.02);const c=new It({color:865874,emissive:400172,emissiveIntensity:.55,metalness:.78,roughness:.14,envMapIntensity:1.35});l(r,c,.032);const h=Be- -520+12,u=(-520+Be)*.5,f=new it(new Fe(this.jungleRiverHalfW*2,h),c);f.rotation.x=-Math.PI/2,f.position.set(this.jungleRiverX,.032,u),f.frustumCulled=!1,this.group.add(f);const d=new It({color:2372390,metalness:.05,roughness:.95});for(const p of[-1,1]){const x=new it(new Fe(5.5,h),d);x.rotation.x=-Math.PI/2,x.position.set(this.jungleRiverX+p*(this.jungleRiverHalfW+2.5),.025,u),x.frustumCulled=!1,this.group.add(x)}}buildJungleBridges(){this.bridges=[{x0:5*N,x1:15*N,z:3*N,halfW:12.2,deckY:13.5,rampLen:120,jumpGapX0:this.jungleRiverX-16,jumpGapX1:this.jungleRiverX+16,kickerLen:48,kickerBoostH:4},{x0:5*N,x1:15*N,z:-2*N,halfW:12.2,deckY:13.5,rampLen:120}];const t=new It({color:2304566,metalness:.22,roughness:.64,envMapIntensity:.55}),e=new It({color:3291980,metalness:.25,roughness:.78}),i=new It({color:4542566,metalness:.6,roughness:.38}),n=new At({color:15446088}),r=new At({color:5038335}),a=new At({color:9416912}),o=(l,c,h,u,f,d,p)=>{const x=h-l,g=u-c,m=Math.hypot(x,g),M=Math.atan2(g,x),v=1.2,_=new it(new at(m,v,d*2),t);_.position.set((l+h)*.5,(c+u)*.5-v*.5,f),_.rotation.z=M,this.group.add(_);const E=new it(new at(m*.96,.08,.42),p??n);E.position.set((l+h)*.5,(c+u)*.5+.04,f),E.rotation.z=M,this.group.add(E);for(const T of[-1,1]){const b=new it(new at(m,.85,.42),i);b.position.set((l+h)*.5,(c+u)*.5+.42,f+T*(d-.22)),b.rotation.z=M,this.group.add(b);const R=new it(new at(m,.16,.12),n);R.position.set((l+h)*.5,(c+u)*.5+.86,f+T*(d-.12)),R.rotation.z=M,this.group.add(R)}};for(let l=0;l<this.bridges.length;l++){const c=this.bridges[l],h=c.x0+c.rampLen,u=c.x1-c.rampLen;if(this.coveredZones.push({minX:h,maxX:u,minZ:c.z-c.halfW,maxZ:c.z+c.halfW}),o(c.x0,0,h,c.deckY,c.z,c.halfW),o(u,c.deckY,c.x1,0,c.z,c.halfW),c.jumpGapX0!==void 0&&c.jumpGapX1!==void 0&&c.kickerLen&&c.kickerBoostH){const x=c.jumpGapX0-c.kickerLen,g=c.jumpGapX1+c.kickerLen;o(h,c.deckY,x,c.deckY,c.z,c.halfW),o(x,c.deckY,c.jumpGapX0,c.deckY+c.kickerBoostH,c.z,c.halfW,r),o(c.jumpGapX1,c.deckY+c.kickerBoostH,g,c.deckY,c.z,c.halfW,r),o(g,c.deckY,u,c.deckY,c.z,c.halfW);for(const m of[c.jumpGapX0,c.jumpGapX1]){const M=new it(new at(.65,.24,c.halfW*2),r);M.position.set(m,c.deckY+c.kickerBoostH+.12,c.z),this.group.add(M)}}else o(h,c.deckY,u,c.deckY,c.z,c.halfW);for(let x=h+48;x<=u-48;x+=N)if(!(Math.abs(x-this.jungleRiverX)<28))for(const g of[-1,1]){const m=c.z+g*(c.halfW-2),M=new it(new at(2.6,c.deckY-.6,2.6),e);M.position.set(x,(c.deckY-.6)*.5,m),this.group.add(M),Math.abs(x-Math.round(x/N)*N)<se+3||this.staticHash.insert({x,z:m,aabb:{minX:x-1.4,maxX:x+1.4,minZ:m-1.4,maxZ:m+1.4}},2.4)}const f=[this.jungleRiverX-96,this.jungleRiverX+96];for(const x of f){for(const v of[-1,1]){const _=new it(new at(2.8,42,2.8),e);_.position.set(x,42*.5,c.z+v*(c.halfW+1.8)),this.group.add(_);const E=new it(new at(1.4,.7,1.4),n);E.position.set(x,42+.35,c.z+v*(c.halfW+1.8)),this.group.add(E)}const m=new it(new at(2.2,2.4,(c.halfW+2.5)*2),e);m.position.set(x,42-3.5,c.z),this.group.add(m);const M=new it(new at(.45,.45,(c.halfW+2.2)*2),l===0?r:n);M.position.set(x,42-5.1,c.z),this.group.add(M);for(const v of[-1,1])for(const _ of[26,52,78]){const E=x+v*_;if(c.jumpGapX0!==void 0&&E>c.jumpGapX0-4&&E<c.jumpGapX1+4)continue;const T=_*v,b=c.deckY-(42-3.5),R=Math.hypot(T,b),w=Math.atan2(b,T);for(const y of[-1,1]){const P=new it(new at(R,.16,.16),a);P.position.set(x+T*.5,42-3.5+b*.5,c.z+y*(c.halfW+.4)),P.rotation.z=w,this.group.add(P)}}}const d=new at(.24,5.2,.24),p=new at(.42,.18,1.1);for(let x=h+16;x<=u-16;x+=64){if(c.jumpGapX0!==void 0&&x>=c.jumpGapX0-12&&x<=c.jumpGapX1+12)continue;const g=this.bridgeHeightAt(c,x).h;for(const m of[-1,1]){const M=new it(d,i);M.position.set(x,g+2.6,c.z+m*(c.halfW-.5)),this.group.add(M);const v=new it(p,n);v.position.set(x,g+5.2,c.z+m*(c.halfW-1.1)),this.group.add(v)}}}}bridgeHeightAt(t,e){if(e<t.x0||e>t.x1)return{h:0,isRamp:!1};const i=t.x0+t.rampLen,n=t.x1-t.rampLen;if(e<i)return{h:(e-t.x0)/t.rampLen*t.deckY,isRamp:!1};if(e>n)return{h:(t.x1-e)/t.rampLen*t.deckY,isRamp:!1};if(t.jumpGapX0!==void 0&&t.jumpGapX1!==void 0&&t.kickerLen&&t.kickerBoostH){if(e>t.jumpGapX0&&e<t.jumpGapX1)return{h:0,isRamp:!1};if(e>=t.jumpGapX0-t.kickerLen&&e<=t.jumpGapX0){const r=(e-(t.jumpGapX0-t.kickerLen))/t.kickerLen;return{h:t.deckY+r*t.kickerBoostH,isRamp:!0}}if(e>=t.jumpGapX1&&e<=t.jumpGapX1+t.kickerLen){const r=(t.jumpGapX1+t.kickerLen-e)/t.kickerLen;return{h:t.deckY+r*t.kickerBoostH,isRamp:!0}}}return{h:t.deckY,isRamp:!1}}buildRoadMarkings(){const t=[],e=[],i=[.8,.58,.18],n=[.58,.62,.68],r=[.7,.73,.78],a=(h,u,f,d,p,x)=>{const g=x?d/2:f/2,m=x?f/2:d/2,M=.042;t.push(h-g,M,u-m,h+g,M,u-m,h+g,M,u+m,h-g,M,u-m,h+g,M,u+m,h-g,M,u+m);for(let v=0;v<6;v++)e.push(p[0],p[1],p[2])},o=N-se*2-2;for(let h=-Et;h<=Et;h++)for(let u=-Et;u<Et;u++){const f=(u+.5)*N;for(let d=-3;d<=3;d++)a(f+d*9.5,h*N,.34,4,i,!0);a(f,h*N+se-.65,.24,o,n,!0),a(f,h*N-se+.65,.24,o,n,!0);for(let d=-3;d<=3;d++)a(h*N,f+d*9.5,.34,4,i,!1);a(h*N+se-.65,f,.24,o,n,!1),a(h*N-se+.65,f,.24,o,n,!1)}for(let h=-Et;h<=Et;h++)for(let u=-Et;u<=Et;u++){const f=h*N,d=u*N;for(let p=-3;p<=3;p++)u<Et&&a(f+p*2,d+se+1.5,.65,2.4,n,!1),u>-Et&&a(f+p*2,d-se-1.5,.65,2.4,n,!1),h<Et&&a(f+se+1.5,d+p*2,2.4,.65,n,!1),h>-Et&&a(f-se-1.5,d+p*2,2.4,.65,n,!1)}for(let h=-Et;h<=Et;h++)for(let u=-Et;u<=Et;u++){const f=h*N,d=u*N;a(f,d,se*2+2.4,se*2+2.4,[.065,.072,.088],!0)}for(let h=0;h<110;h++){const u=Ye(-Et,Et),f=Ye(-Et,Et-1);Math.random()<.5?a(u*N,(f+.5)*N+4.4,.28,3.2,r,!0):a((f+.5)*N+4.4,u*N,3.2,.28,r,!1)}const l=new Me;l.setAttribute("position",new ae(t,3)),l.setAttribute("color",new ae(e,3));const c=new it(l,new At({vertexColors:!0,side:Te}));c.frustumCulled=!1,this.group.add(c)}addBuildingBox(t,e,i,n,r,a){this.buildings.push({x:t,z:e,w:i,d:n,h:r});const o=Math.hypot(i,n)/2;this.staticHash.insert({x:t,z:e,aabb:{minX:t-i/2,maxX:t+i/2,minZ:e-n/2,maxZ:e+n/2}},o)}buildBuildings(){const t=new Wt,e=new pe,i=new I,n=new I,r=new mt,a=[];for(let d=-Et;d<Et;d++)for(let p=-Et;p<Et;p++){const x=(d+.5)*N,g=(p+.5)*N;if(this.biomeAt(x,g)!=="downtown")continue;const m=Math.hypot(x,g),M=m<260?0:m<420?1:2;if(Dt(d*57+p*131+7)<.08)continue;const _=(N-se*2)/2-3.5;if(Dt(d*31+p*17+3)<.58){const E=tt(22,_*2-6),T=tt(22,_*2-6),b=M===0?tt(50,140):M===1?tt(28,76):tt(16,44);a.push({x,z:g,w:E,d:T,h:b,district:M})}else{const E=[[-1,-1],[1,-1],[-1,1],[1,1]],T=Ye(2,4);for(let b=0;b<T;b++){const[R,w]=E[b],y=tt(12,22),P=tt(12,22),F=M===0?tt(26,74):M===1?tt(18,50):tt(12,32),B=x+R*(y/2+tt(4,9)),W=g+w*(P/2+tt(4,9));a.push({x:B,z:W,w:y,d:P,h:F,district:M})}}}for(;a.length>1400;)a.splice(Math.floor(Math.random()*a.length),1);const o=[[],[],[]];for(let d=0;d<a.length;d++){const p=a[d];this.addBuildingBox(p.x,p.z,p.w,p.d,p.h,p.district);const x=p.h>=46?0:p.h>=24?1:2;o[x].push(p)}const l=new at(1,1,1),c=new It({color:2501949,metalness:.2,roughness:.88,envMapIntensity:.35}),h=[],u=[],f=[];for(let d=0;d<3;d++){const p=o[d];if(p.length===0)continue;const{map:x,emissiveMap:g}=this.makeFacadeTextures(d),m=new It({color:14213358,map:x,emissiveMap:g,emissive:16777215,emissiveIntensity:d===0?.85:.78,metalness:d===0?.55:d===1?.3:.16,roughness:d===0?.32:d===1?.52:.68,envMapIntensity:d===0?.85:.45}),M=[m,m,c,c,m,m],v=new Lt(l,M,p.length);v.frustumCulled=!1;for(let _=0;_<p.length;_++){const E=p[_];i.set(E.x,E.h/2,E.z),n.set(E.w,E.h,E.d),e.identity(),t.compose(i,e,n),v.setMatrixAt(_,t);const T=.86+Dt(_*3.7+d*17)*.22;if(r.setRGB(T,T*.99,T*(d===0?1.05:1)),v.setColorAt(_,r),E.h>55&&Dt(_*5.9+d*41)<.72){const b=E.h*tt(.14,.24),R=E.w*tt(.58,.76),w=E.d*tt(.58,.76);h.push({x:E.x,y:E.h+b/2,z:E.z,w:R,h:b,d:w}),E.h>85&&Dt(_*11.3)<.5&&f.push({x:E.x,y:E.h+b,z:E.z,h:tt(10,22)})}E.h>62&&Dt(_*17.1+d)<.6&&u.push({x:E.x,y:E.h-.65,z:E.z,w:E.w+.16,d:E.d+.16,col:_%3})}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),this.group.add(v)}if(h.length>0){const d=new It({color:2437706,metalness:.55,roughness:.36,envMapIntensity:.7}),p=new Lt(l,d,h.length);p.frustumCulled=!1;for(let x=0;x<h.length;x++){const g=h[x];i.set(g.x,g.y,g.z),n.set(g.w,g.h,g.d),e.identity(),t.compose(i,e,n),p.setMatrixAt(x,t)}p.instanceMatrix.needsUpdate=!0,this.group.add(p)}if(f.length>0){const d=new xe(.12,.45,1,6);d.translate(0,.5,0);const p=new It({color:6451338,metalness:.8,roughness:.3}),x=new Lt(d,p,f.length);x.frustumCulled=!1;for(let g=0;g<f.length;g++){const m=f[g];i.set(m.x,m.y,m.z),n.set(1,m.h,1),e.identity(),t.compose(i,e,n),x.setMatrixAt(g,t)}x.instanceMatrix.needsUpdate=!0,this.group.add(x)}if(u.length>0){const d=new Lt(l,new At({color:16777215}),u.length);d.frustumCulled=!1;const p=[new mt(.38,.78,.92),new mt(.92,.68,.34),new mt(.68,.48,.9)];for(let x=0;x<u.length;x++){const g=u[x];t.compose(i.set(g.x,g.y,g.z),e.identity(),n.set(g.w,.42,g.d)),d.setMatrixAt(x,t),d.setColorAt(x,p[g.col])}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),this.group.add(d)}return this.buildBillboards(a),a}buildBillboards(t){const e=["NO ESCAPE","HEAT INFINITY","HIGHWAY 7","NEW KOWLOON","EXPRESS","MIDNIGHT"],i=["#8ad8f0","#f5c16c","#d8e4f5","#ff9472"],n=[];for(let a=0;a<e.length;a++){const o=document.createElement("canvas");o.width=512,o.height=128;const l=o.getContext("2d");l.fillStyle="#0e131e",l.fillRect(0,0,512,128),l.strokeStyle=i[a%i.length],l.lineWidth=4,l.strokeRect(4,4,504,120),l.font="800 58px Orbitron, Arial Black, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=i[a%i.length],l.shadowColor=i[a%i.length],l.shadowBlur=10,l.fillText(e[a],256,66);const c=new ui(o);c.colorSpace=Le,n.push(c)}t.filter(a=>a.h>40).sort(()=>Math.random()-.5).slice(0,18).forEach((a,o)=>{const l=new At({map:n[o%n.length],transparent:!0,opacity:.92});this.billboardMats.push(l);const c=new it(new Fe(16,4),l),h=Ye(0,3);h===0?c.position.set(a.x,a.h*.72,a.z+a.d/2+.3):h===1?(c.position.set(a.x,a.h*.72,a.z-a.d/2-.3),c.rotation.y=Math.PI):h===2?(c.position.set(a.x+a.w/2+.3,a.h*.72,a.z),c.rotation.y=Math.PI/2):(c.position.set(a.x-a.w/2-.3,a.h*.72,a.z),c.rotation.y=-Math.PI/2),this.group.add(c)})}buildJungle(){const t=[],e=[],i=[],n=[],r=(N-se*2)*.5-3.5;for(let f=-Et;f<Et;f++)for(let d=-Et;d<Et;d++){const p=(f+.5)*N,x=(d+.5)*N;if(this.biomeAt(p,x)!=="jungle")continue;const g=7+Math.floor(Dt(f*41+d*83)*5);for(let m=0;m<g;m++){const M=(Dt(f*101+d*37+m*13)-.5)*2*r,v=(Dt(f*59+d*127+m*19)-.5)*2*r,_=p+M,E=x+v;if(Math.abs(_-this.jungleRiverX)<this.jungleRiverHalfW+4.5||this.isOnAnyBridgeCorridor(_,E,7.5))continue;const T=Dt(_*.31+E*.17)*Math.PI*2;Dt(f*17+d*23+m*7)<.48?t.push({x:_,z:E,s:.85+Dt(_+m)*.55,rot:T}):e.push({x:_,z:E,s:.8+Dt(E+m*3)*.65,rot:T}),Math.abs(M)<r-3&&Math.abs(v)<r-3&&this.staticHash.insert({x:_,z:E,aabb:{minX:_-1,maxX:_+1,minZ:E-1,maxZ:E+1}},1.5)}for(let m=0;m<5;m++){const M=p+(Dt(f*71+d*19+m*29)-.5)*2*r,v=x+(Dt(f*23+d*97+m*43)-.5)*2*r;Math.abs(M-this.jungleRiverX)<this.jungleRiverHalfW+3||this.isOnAnyBridgeCorridor(M,v,6)||(m<4?i.push({x:M,z:v,s:.8+Dt(M*.7)*.9,rot:Dt(v)*Math.PI*2}):n.push({x:M,z:v,sx:1.5+Dt(M)*2.2,sy:.9+Dt(v)*1.4,sz:1.5+Dt(M+v)*2,rot:Dt(M*3)*Math.PI*2}))}}const a=new Wt,o=new pe,l=new I,c=new I,h=new mt,u=new I(0,1,0);if(t.length>0){const f=new xe(.32,.48,4.2,6);f.translate(0,2.1,0);const d=new xe(.24,.32,4.4,6);d.rotateZ(-.12),d.translate(.26,6.2,0);const p=new xe(.18,.24,4,6);p.rotateZ(-.22),p.translate(.95,10.1,0);const x=Ke([f,d,p]),g=new It({color:4995627,metalness:.05,roughness:.92}),m=new Lt(x,g,t.length),M=[];for(let T=0;T<6;T++){const b=T/6*Math.PI*2,R=new at(.78,.12,4.8);R.rotateX(.32),R.translate(0,-.45,2.25),R.rotateY(b),R.translate(1.38,12,0),M.push(R)}const v=Ke(M),_=new It({color:16777215,metalness:.05,roughness:.84}),E=new Lt(v,_,t.length);for(let T=0;T<t.length;T++){const b=t[T];o.setFromAxisAngle(u,b.rot),c.set(b.s,b.s,b.s),a.compose(l.set(b.x,0,b.z),o,c),m.setMatrixAt(T,a),E.setMatrixAt(T,a);const R=.72+Dt(T*4.3)*.45;E.setColorAt(T,h.setRGB(.12*R,.36*R,.19*R))}m.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),m.frustumCulled=E.frustumCulled=!1,this.group.add(m,E)}if(e.length>0){const f=new xe(.38,.76,8.8,6);f.translate(0,4.4,0);const d=new It({color:3878178,metalness:.04,roughness:.94}),p=new Lt(f,d,e.length),x=new _i(3.8,0);x.translate(0,10,0);const g=new _i(2.8,0);g.translate(2,9.2,1.2);const m=new _i(2.7,0);m.translate(-1.8,9.4,-1.4);const M=new _i(2.4,0);M.translate(.2,12.6,-.3);const v=Ke([x,g,m,M]),_=new It({color:16777215,metalness:.05,roughness:.88,envMapIntensity:.3}),E=new Lt(v,_,e.length);for(let T=0;T<e.length;T++){const b=e[T];o.setFromAxisAngle(u,b.rot),c.set(b.s,b.s*1.08,b.s),a.compose(l.set(b.x,0,b.z),o,c),p.setMatrixAt(T,a),E.setMatrixAt(T,a);const R=.68+Dt(T*7.1)*.48;E.setColorAt(T,h.setRGB(.09*R,.31*R,.16*R))}p.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),p.frustumCulled=E.frustumCulled=!1,this.group.add(p,E)}if(i.length>0){const f=new _i(1.75,0);f.scale(1.25,.68,1.25),f.translate(0,.72,0);const d=new Lt(f,new It({color:1458726,metalness:.04,roughness:.92}),i.length);for(let p=0;p<i.length;p++){const x=i[p];o.setFromAxisAngle(u,x.rot),a.compose(l.set(x.x,0,x.z),o,c.set(x.s,x.s,x.s)),d.setMatrixAt(p,a)}d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.group.add(d)}if(n.length>0){const f=new _i(1,0),d=new Lt(f,new It({color:3160374,metalness:.1,roughness:.9}),n.length);for(let p=0;p<n.length;p++){const x=n[p];o.setFromAxisAngle(u,x.rot),a.compose(l.set(x.x,x.sy*.42,x.z),o,c.set(x.sx,x.sy,x.sz)),d.setMatrixAt(p,a)}d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.group.add(d)}}makeHouseWallTextures(){const i=document.createElement("canvas");i.width=256,i.height=256;const n=i.getContext("2d"),r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d");n.fillStyle="#c8beae",n.fillRect(0,0,256,256),a.fillStyle="#000000",a.fillRect(0,0,256,256),n.fillStyle="rgba(20,24,30,0.14)";for(let u=0;u<256;u+=16)n.fillRect(0,u,256,2);n.fillStyle="#565c66",n.fillRect(0,226,256,30);const o=3,l=2;for(let u=0;u<l;u++)for(let f=0;f<o;f++){if(u===1&&f===1){n.fillStyle="#4e3528",n.fillRect(104,148,48,80),n.fillStyle="#ffdf9e",n.fillRect(112,156,32,16),a.fillStyle="#f5c268",a.fillRect(112,156,32,16);continue}const d=24+f*82,p=32+u*114;n.fillStyle="#323844",n.fillRect(d-4,p-4,52,56);const x=(u+f)%2===0||f===2,g=x?"#f6cf84":"#263447";n.fillStyle=g,n.fillRect(d,p,44,48),x&&(a.fillStyle="#f2be64",a.fillRect(d,p,44,48)),n.fillStyle="#323844",n.fillRect(d+20,p,4,48),n.fillRect(d,p+22,44,4),a.fillStyle="#000000",a.fillRect(d+20,p,4,48),a.fillRect(d,p+22,44,4)}const c=new ui(i);c.colorSpace=Le;const h=new ui(r);return h.colorSpace=Le,{map:c,emissiveMap:h}}buildSuburbanHouses(){const t=[],e=[],i=[9209211,7767444,10061426,7306354,9402734,10656654],n=[7222828,3555407,5193010,2896703,6045234];for(let T=-Et;T<Et;T++)for(let b=-Et;b<Et;b++){const R=(T+.5)*N,w=(b+.5)*N;if(this.biomeAt(R,w)!=="suburbs")continue;const y=[[-1,-1],[1,-1],[-1,1],[1,1]];for(let P=0;P<y.length;P++){const[F,B]=y[P];if(Dt(T*73+b*41+P*19)<.08)continue;const D=R+F*16.5+(Dt(T+P*7)-.5)*3.5,k=w+B*16.5+(Dt(b+P*11)-.5)*3.5,z=11.5+Dt(T*13+P)*5.5,O=10+Dt(b*17+P)*4.5,q=5.4+(Dt(T*29+b*31+P)<.45?3.2:.8),J=T+b+P&1?Math.PI/2:0;t.push({x:D,z:k,w:z,h:q,d:O,rot:J,wallTint:i[Math.floor(Dt(T*5+b*9+P)*i.length)],roofTint:n[Math.floor(Dt(T*11+b*3+P*2)*n.length)]});const nt=J===0?z*.5:O*.5,Rt=J===0?O*.5:z*.5;this.staticHash.insert({x:D,z:k,aabb:{minX:D-nt,maxX:D+nt,minZ:k-Rt,maxZ:k+Rt}},Math.hypot(nt,Rt)),e.push({x:D+F*(nt+3.2),z:k+B*(Rt+2.8),s:.75+Dt(D*.1+k*.1)*.45})}}if(t.length===0)return;const{map:r,emissiveMap:a}=this.makeHouseWallTextures(),o=new It({color:16777215,map:r,emissiveMap:a,emissive:16765578,emissiveIntensity:.78,metalness:.08,roughness:.82}),l=new at(1,1,1),c=new Lt(l,o,t.length),h=new Tc;h.moveTo(-.57,0),h.lineTo(.57,0),h.lineTo(0,.48),h.closePath();const u=new fa(h,{depth:1.1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1});u.translate(0,0,-.55);const f=new It({color:16777215,metalness:.12,roughness:.84}),d=new Lt(u,f,t.length),p=new at(.95,2.6,.95),x=new Lt(p,new It({color:6043182,metalness:.06,roughness:.9}),t.length),g=new Wt,m=new pe,M=new I,v=new I,_=new mt,E=new I(0,1,0);for(let T=0;T<t.length;T++){const b=t[T];m.setFromAxisAngle(E,b.rot),g.compose(M.set(b.x,b.h*.5,b.z),m,v.set(b.w,b.h,b.d)),c.setMatrixAt(T,g),c.setColorAt(T,_.setHex(b.wallTint));const R=b.w*.54;g.compose(M.set(b.x,b.h-.12,b.z),m,v.set(b.w,R,b.d)),d.setMatrixAt(T,g),d.setColorAt(T,_.setHex(b.roofTint));const w=Math.cos(b.rot)*(b.w*.24),y=-Math.sin(b.rot)*(b.w*.24);g.compose(M.set(b.x+w,b.h+R*.34,b.z+y),m,v.set(1,1,1)),x.setMatrixAt(T,g)}for(const T of[c,d,x])T.instanceMatrix.needsUpdate=!0,T.frustumCulled=!1,this.group.add(T);if(c.instanceColor&&(c.instanceColor.needsUpdate=!0),d.instanceColor&&(d.instanceColor.needsUpdate=!0),e.length>0){const T=new xe(.18,.28,2.8,6);T.translate(0,1.4,0);const b=new Lt(T,new It({color:4338730,roughness:.9}),e.length),R=new _i(1.85,0);R.translate(0,3.6,0);const w=new Lt(R,new It({color:16777215,roughness:.88}),e.length);for(let y=0;y<e.length;y++){const P=e[y];m.setFromAxisAngle(E,Dt(y*6.3)*Math.PI*2),g.compose(M.set(P.x,0,P.z),m,v.set(P.s,P.s,P.s)),b.setMatrixAt(y,g),w.setMatrixAt(y,g);const F=.78+Dt(y*11.7)*.38;w.setColorAt(y,_.setRGB(.14*F,.33*F,.19*F))}b.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),b.frustumCulled=w.frustumCulled=!1,this.group.add(b,w)}}buildWaterfront(){const t=[],e=[],i=[9187119,2509688,10054952,2252888,4345180,7551528];for(let g=-Et;g<Et;g++)for(let m=-Et;m<Et;m++){const M=(g+.5)*N,v=(m+.5)*N;if(this.biomeAt(M,v)!=="waterfront"||v<this.harborWaterZ)continue;m===-13&&Math.abs(g)%2===0&&e.push({x:M,z:v,rot:0});const _=(g+m&1)===0,E=_?0:Math.PI/2;for(let T=-1;T<=1;T++)for(let b=-1;b<=1;b++){if(Dt(g*31+m*67+T*7+b*13)<.25)continue;const R=M+(_?b*15:T*12),w=v+(_?T*12:b*15),y=1+Math.floor(Dt(R*.1+w*.2)*3);for(let B=0;B<y;B++)t.push({x:R,y:1.65+B*3.3,z:w,rot:E,col:i[Math.floor(Dt(R+w+B*17)*i.length)]});const P=_?6:1.7,F=_?1.7:6;this.staticHash.insert({x:R,z:w,aabb:{minX:R-P,maxX:R+P,minZ:w-F,maxZ:w+F}},Math.hypot(P,F))}}const n=new Wt,r=new pe,a=new I,o=new I(1,1,1),l=new mt,c=new I(0,1,0);if(t.length>0){const g=new at(11.6,3.2,3.1),m=new Lt(g,new It({color:16777215,metalness:.45,roughness:.58}),t.length);for(let M=0;M<t.length;M++){const v=t[M];r.setFromAxisAngle(c,v.rot),n.compose(a.set(v.x,v.y,v.z),r,o),m.setMatrixAt(M,n),m.setColorAt(M,l.setHex(v.col))}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.frustumCulled=!1,this.group.add(m)}if(e.length>0){const g=new at(1.6,32,1.6);g.translate(-12,16,-6);const m=new at(1.6,32,1.6);m.translate(12,16,-6);const M=new at(1.6,32,1.6);M.translate(-12,16,6);const v=new at(1.6,32,1.6);v.translate(12,16,6);const _=new at(36,2.2,4.2);_.translate(0,32,-8);const E=Ke([g,m,M,v,_]),T=new Lt(E,new It({color:9386030,metalness:.55,roughness:.48}),e.length);for(let b=0;b<e.length;b++)r.setFromAxisAngle(c,e[b].rot),n.compose(a.set(e[b].x,0,e[b].z),r,o),T.setMatrixAt(b,n);T.instanceMatrix.needsUpdate=!0,T.frustumCulled=!1,this.group.add(T)}const h=.5*N,u=-13.5*N,f=new it(new xe(3.8,5.4,38,14),new It({color:14081768,metalness:.15,roughness:.65}));f.position.set(h,19,u);const d=new it(new xe(4.25,4.65,10,14),new It({color:11021876,metalness:.15,roughness:.6}));d.position.set(h,22,u);const p=new it(new xe(2.8,2.8,4.2,12),new At({color:16768918}));p.position.set(h,40,u);const x=new it(new tr(3.5,4.5,12),new It({color:2239032,metalness:.6,roughness:.4}));x.position.set(h,44.2,u),this.group.add(f,d,p,x),this.staticHash.insert({x:h,z:u,aabb:{minX:h-5.5,maxX:h+5.5,minZ:u-5.5,maxZ:u+5.5}},6.5)}buildIndustrial(){const t=[],e=[];for(let o=-Et;o<Et;o++)for(let l=-Et;l<Et;l++){const c=(o+.5)*N,h=(l+.5)*N;if(this.biomeAt(c,h)!=="industrial"||Math.abs(o)<=2&&l>=6&&l<=10)continue;if(Dt(o*43+l*89)<.42){const f=2+Math.floor(Dt(o+l*7)*2);for(let d=0;d<f;d++){const p=c+(d-(f-1)*.5)*16,x=h+(Dt(o*7+d*13)-.5)*14,g=5.4+Dt(p+x)*2.4,m=16+Dt(p*2+d)*14;e.push({x:p,z:x,r:g,h:m}),this.staticHash.insert({x:p,z:x,aabb:{minX:p-g,maxX:p+g,minZ:x-g,maxZ:x+g}},g*1.2)}}else{const f=26+Dt(o*19+l)*22,d=18+Dt(l*23+o)*18,p=11+Dt(o*7+l*11)*8;t.push({x:c,z:h,w:f,h:p,d}),this.staticHash.insert({x:c,z:h,aabb:{minX:c-f*.5,maxX:c+f*.5,minZ:h-d*.5,maxZ:h+d*.5}},Math.hypot(f,d)*.5)}}const i=new Wt,n=new pe,r=new I,a=new I;if(t.length>0){const o=new It({color:2830912,metalness:.48,roughness:.58,envMapIntensity:.6}),l=new Lt(new at(1,1,1),o,t.length),c=new Lt(new at(1,.55,1),new At({color:15112254}),t.length);for(let h=0;h<t.length;h++){const u=t[h];i.compose(r.set(u.x,u.h*.5,u.z),n,a.set(u.w,u.h,u.d)),l.setMatrixAt(h,i),i.compose(r.set(u.x,u.h-.8,u.z),n,a.set(u.w+.16,1,u.d+.16)),c.setMatrixAt(h,i)}l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,l.frustumCulled=c.frustumCulled=!1,this.group.add(l,c)}if(e.length>0){const o=new xe(1,1,1,14),l=new Lt(o,new It({color:7306382,metalness:.72,roughness:.34,envMapIntensity:1}),e.length),c=new Lt(new xe(1.03,1.03,.9,14),new At({color:14243384}),e.length);for(let h=0;h<e.length;h++){const u=e[h];i.compose(r.set(u.x,u.h*.5,u.z),n,a.set(u.r,u.h,u.r)),l.setMatrixAt(h,i),i.compose(r.set(u.x,u.h*.82,u.z),n,a.set(u.r,1,u.r)),c.setMatrixAt(h,i)}l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,l.frustumCulled=c.frustumCulled=!1,this.group.add(l,c)}}buildSidewalks(){const t=[],e=[],i=(M,v,_,E,T)=>{t.push(M,T,v,_,T,v,_,T,E,M,T,v,_,T,E,M,T,E),e.push(M/6,v/6,_/6,v/6,_/6,E/6,M/6,v/6,_/6,E/6,M/6,E/6)};for(let M=-Et;M<=Et;M++){const v=M*N;if(!(v<this.harborWaterZ)){for(const _ of[-1,1])i(-Be,v+_*(se+.02),520,v+_*(se+3.4),.024);if(v<=520)for(const _ of[-1,1])i(v+_*(se+.02),this.harborWaterZ,v+_*(se+3.4),Be,.031)}}const r=new Me;r.setAttribute("position",new ae(t,3)),r.setAttribute("uv",new ae(e,2)),r.computeVertexNormals();const a=this.makeSidewalkTexture(),o=new it(r,new It({color:14213096,map:a,metalness:.06,roughness:.86,envMapIntensity:.28}));o.frustumCulled=!1,this.group.add(o);const l=N-se*2-2,c=new at(.42,.28,l),h=new It({color:4739426,metalness:.1,roughness:.78}),u=(Et*2+1)*(Et*2)*2*2,f=new Lt(c,h,u),d=new Wt,p=new pe,x=new I,g=new I(1,1,1);let m=0;for(let M=-Et;M<=Et;M++)for(let v=-Et;v<Et;v++){const _=(v+.5)*N,E=M*N;for(const T of[-1,1]){const b=E+T*(se+.21);b>=this.harborWaterZ&&!this.isOnAnyBridgeCorridor(_,b,2)&&Math.abs(_-this.jungleRiverX)>this.jungleRiverHalfW+8&&(x.set(_,.14,b),p.setFromAxisAngle(new I(0,1,0),Math.PI/2),d.compose(x,p,g),f.setMatrixAt(m++,d));const R=E+T*(se+.21);_>=this.harborWaterZ&&!this.isOnAnyBridgeCorridor(R,_,2)&&Math.abs(R-this.jungleRiverX)>this.jungleRiverHalfW+4&&(x.set(R,.14,_),p.setFromAxisAngle(new I(0,1,0),0),d.compose(x,p,g),f.setMatrixAt(m++,d))}}f.count=m,f.instanceMatrix.needsUpdate=!0,f.frustumCulled=!1,this.group.add(f)}buildStreetlights(){const t=[];for(let m=-12;m<=12;m+=2)for(let M=-Et;M<Et;M++){const v=(M+.5)*N+tt(-4,4),_=M%2===0?1:-1,E=m*N+_*(se+1.5);Math.hypot(v,E)<1380&&E>this.harborWaterZ&&!this.isOnAnyBridgeCorridor(v,E,4)&&Math.abs(v-this.jungleRiverX)>this.jungleRiverHalfW+6&&t.push({x:v,z:E,rot:_>0?0:Math.PI});const T=m*N+_*(se+1.5);Math.hypot(T,v)<1380&&v>this.harborWaterZ&&!this.isOnAnyBridgeCorridor(T,v,4)&&Math.abs(T-this.jungleRiverX)>this.jungleRiverHalfW+6&&t.push({x:T,z:v,rot:_>0?Math.PI/2:-Math.PI/2})}if(t.length===0)return;const e=new xe(.11,.18,5.4,6);e.translate(0,2.7,0);const i=new at(.14,.11,1.9);i.translate(0,5.32,-.95);const n=Ke([e,i]),r=new It({color:3884118,metalness:.65,roughness:.4,envMapIntensity:.8}),a=new Lt(n,r,t.length),o=new at(.5,.12,.28),l=new Lt(o,new At({color:16777215}),t.length),c=this.radialTexture("rgba(255,220,175,0.45)","rgba(200,190,170,0)"),h=new Fe(7.2,7.2);h.rotateX(-Math.PI/2);const u=new Lt(h,new At({map:c,transparent:!0,opacity:.24,blending:Se,depthWrite:!1}),t.length),f=new Wt,d=new pe,p=new I,x=new I(1,1,1),g=new mt;for(let m=0;m<t.length;m++){const M=t[m];d.setFromAxisAngle(new I(0,1,0),M.rot),p.set(M.x,0,M.z),f.compose(p,d,x),a.setMatrixAt(m,f);const v=M.x+Math.sin(M.rot+Math.PI)*1.8,_=M.z+Math.cos(M.rot+Math.PI)*1.8;f.compose(p.set(v,5.28,_),d.identity(),x),l.setMatrixAt(m,f),u.setMatrixAt(m,f.compose(p.set(v,.045,_),d.identity(),x));const E=Math.random()<.65;l.setColorAt(m,g.setRGB(E?1.12:.96,E?.88:1,E?.52:1.1)),u.setColorAt(m,g.setRGB(E?.95:.72,E?.74:.85,E?.45:1))}a.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.renderOrder=1;for(const m of[a,l,u])m.frustumCulled=!1,this.group.add(m)}buildTrafficLights(){const t=[];for(let x=-5;x<=5;x+=2)for(let g=-5;g<=5;g+=2){const m=x*N,M=g*N,v=(x+g&1)===0;t.push({x:m+se+1.2,z:M+se+1.2,rot:Math.PI,red:v}),t.push({x:m-se-1.2,z:M-se-1.2,rot:0,red:!v})}if(t.length===0)return;const e=new xe(.12,.16,6,6);e.translate(0,3,0);const i=new at(.14,.14,4.4);i.translate(0,5.85,2.1);const n=new at(.32,.82,.28);n.translate(0,5.42,3.7);const r=Ke([e,i,n]),a=new It({color:2238516,metalness:.7,roughness:.4}),o=new Lt(r,a,t.length),l=new at(.18,.18,.34),c=new Lt(l,new At({color:16777215}),t.length),h=new Wt,u=new pe,f=new I,d=new I(1,1,1),p=new mt;for(let x=0;x<t.length;x++){const g=t[x];u.setFromAxisAngle(new I(0,1,0),g.rot),f.set(g.x,0,g.z),h.compose(f,u,d),o.setMatrixAt(x,h);const m=g.red?5.64:5.22,M=g.x+Math.sin(g.rot)*3.7,v=g.z+Math.cos(g.rot)*3.7;h.compose(f.set(M,m,v),u,d),c.setMatrixAt(x,h),c.setColorAt(x,g.red?p.setRGB(1.12,.24,.22):p.setRGB(.24,1.08,.48))}o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),o.frustumCulled=c.frustumCulled=!1,this.group.add(o,c)}buildTrees(){const t=[];for(let m=-5;m<=5;m++)for(let M=-5;M<5;M++){if(Dt(m*73+M*29)<.38)continue;const v=(M+.5)*N+(Dt(m*13+M*5)-.5)*18;if(Math.abs(v-Math.round(v/N)*N)<se+5)continue;const _=m+M&1?-1:1;if((m+M)%2===0){const E=v,T=m*N+_*(se+2.5);this.biomeAt(E,T)==="downtown"&&t.push({x:E,z:T,s:.85+Dt(m*19+M)*.4})}else{const E=m*N+_*(se+2.5),T=v;this.biomeAt(E,T)==="downtown"&&t.push({x:E,z:T,s:.85+Dt(M*19+m)*.4})}}if(t.length===0)return;const e=new at(1.5,.42,1.5);e.translate(0,.21,0);const i=new xe(.16,.24,2.2,6);i.translate(0,1.3,0);const n=Ke([e,i]),r=new It({color:3879210,metalness:.05,roughness:.9}),a=new Lt(n,r,t.length),o=new _i(1.45,0);o.translate(0,3.1,0);const l=new _i(1.05,0);l.translate(.35,4.15,-.2);const c=Ke([o,l]),h=new It({color:16777215,metalness:.05,roughness:.86,envMapIntensity:.35}),u=new Lt(c,h,t.length),f=new Wt,d=new pe,p=new I,x=new I,g=new mt;for(let m=0;m<t.length;m++){const M=t[m];d.setFromAxisAngle(new I(0,1,0),Dt(m*9.7)*Math.PI*2),x.set(M.s,M.s,M.s),f.compose(p.set(M.x,0,M.z),d,x),a.setMatrixAt(m,f),u.setMatrixAt(m,f);const v=.75+Dt(m*5.3)*.45;u.setColorAt(m,g.setRGB(.12*v,.26*v,.19*v))}a.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),a.frustumCulled=u.frustumCulled=!1,this.group.add(a,u)}radialTexture(t,e){const i=document.createElement("canvas");i.width=i.height=64;const n=i.getContext("2d"),r=n.createRadialGradient(32,32,2,32,32,31);return r.addColorStop(0,t),r.addColorStop(1,e),n.fillStyle=r,n.fillRect(0,0,64,64),new ui(i)}buildShopSigns(t){const e=t.filter(p=>p.h>13&&p.h<90&&Math.hypot(p.x,p.z)<680&&Math.random()<.16);if(e.length===0)return;const i=document.createElement("canvas");i.width=128,i.height=64;const n=i.getContext("2d");n.fillStyle="#0f141e",n.fillRect(0,0,128,64),n.strokeStyle="#ffffff",n.lineWidth=4,n.strokeRect(6,6,116,52),n.fillStyle="#ffffff";for(let p=0;p<3;p++){const x=16+Math.random()*80;n.fillRect(x,16+p*14,20+Math.random()*60,5)}n.fillRect(14,46,100,4);const r=new ui(i);r.colorSpace=Le;const a=new Fe(3.4,1.4),o=new Lt(a,new At({map:r,transparent:!0,opacity:.92,side:Te}),e.length),l=new Wt,c=new pe,h=new I,u=new I(1,1,1),f=new mt,d=[[.62,.92,.98],[.98,.76,.42],[.85,.88,.96],[.95,.56,.48]];for(let p=0;p<e.length;p++){const x=e[p],g=Ye(0,3);let m=x.x,M=x.z,v=0;const _=tt(4.5,13);g===0?(M+=x.d/2+.16,v=0):g===1?(M-=x.d/2+.16,v=Math.PI):g===2?(m+=x.w/2+.16,v=Math.PI/2):(m-=x.w/2+.16,v=-Math.PI/2),c.setFromAxisAngle(new I(0,1,0),v),h.set(m,_,M),l.compose(h,c,u),o.setMatrixAt(p,l);const E=d[Ye(0,3)];o.setColorAt(p,f.setRGB(E[0],E[1],E[2]))}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.frustumCulled=!1,this.group.add(o)}buildRooftops(t){const e=t.filter(r=>r.h>52);if(e.length>0){const r=new at(.42,.5,.42);this.beaconMesh=new Lt(r,new At({color:new mt(1.15,.22,.25)}),e.length);const a=new Wt,o=new I,l=new pe,c=new I(1,1,1);for(let h=0;h<e.length;h++){const u=e[h];o.set(u.x+tt(-u.w/4,u.w/4),u.h+.3,u.z+tt(-u.d/4,u.d/4)),a.compose(o,l,c),this.beaconMesh.setMatrixAt(h,a)}this.beaconMesh.instanceMatrix.needsUpdate=!0,this.beaconMesh.frustumCulled=!1,this.group.add(this.beaconMesh)}const i=t.filter(r=>r.h>18),n=Math.min(900,i.length*2);if(n>0){const r=new at(1.8,.9,1.2),a=new Lt(r,new It({color:2501948,metalness:.35,roughness:.72}),n),o=new Wt,l=new I,c=new pe,h=new I(1,1,1);for(let u=0;u<n;u++){const f=i[u%i.length];l.set(f.x+tt(-f.w/3,f.w/3),f.h+.45,f.z+tt(-f.d/3,f.d/3)),o.compose(l,c,h),a.setMatrixAt(u,o)}a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,this.group.add(a)}}buildPerimeter(){const e=new It({color:1448742,metalness:.35,roughness:.72}),i=new At({color:10046026}),n=(r,a,o,l)=>{const c=new it(new at(o,14,l),e);c.position.set(r,14/2,a),this.group.add(c);const h=new it(new at(o===6?.2:o,.25,l===6?.2:l),i);h.position.set(r,14-.4,a),this.group.add(h),this.staticHash.insert({x:r,z:a,aabb:{minX:r-o/2,maxX:r+o/2,minZ:a-l/2,maxZ:a+l/2}},Math.hypot(o,l)/2)};n(0,ue,ue*2,6),n(0,-ue,ue*2,6),n(ue,0,6,ue*2),n(-ue,0,6,ue*2)}buildTunnels(){const t=[{x:2.5*N,z:-4*N},{x:-3.5*N,z:4*N}];for(const n of t){const r=N,a=28;this.coveredZones.push({minX:n.x-r/2,maxX:n.x+r/2,minZ:n.z-a/2-1,maxZ:n.z+a/2+1})}const e=new It({color:1975346,metalness:.3,roughness:.65}),i=new At({color:15120504});for(const n of t){const r=N,a=28,o=9;for(const c of[-1,1]){const h=new it(new at(r,o,1.6),e);h.position.set(n.x,o/2,n.z+c*(a/2)),this.group.add(h),this.staticHash.insert({x:h.position.x,z:h.position.z,aabb:{minX:n.x-r/2,maxX:n.x+r/2,minZ:n.z+c*a/2-.8,maxZ:n.z+c*a/2+.8}},r/2);const u=new it(new at(r*.92,.2,.12),i);u.position.set(n.x,5.2,n.z+c*(a/2-.9)),this.group.add(u)}const l=new it(new at(r,1.4,a+2),e);l.position.set(n.x,o+.7,n.z),this.group.add(l);for(const c of[-1,1]){const h=new it(new at(1.2,o+2,a+2),new It({color:2501949,metalness:.35,roughness:.65}));h.position.set(n.x+c*(r/2),(o+2)/2,n.z),this.group.add(h);const u=new it(new at(.24,.24,a),new At({color:14858352}));u.position.set(n.x+c*(r/2+.1),o,n.z),this.group.add(u)}for(const c of[-.3,.3]){const h=new Ec(16763784,16,46,1.8);h.position.set(n.x+c*r,6.2,n.z),this.group.add(h),this.tunnelLights.push(h)}}}buildExpressway(){const t=8*N;this.coveredZones.push({minX:-420,maxX:420,minZ:t-13,maxZ:t+13});const e=new It({color:2436154,metalness:.3,roughness:.72}),i=new At({color:13933650}),n=new it(new at(840,1.6,22),e);n.position.set(0,10.6,t),this.group.add(n);for(const o of[-1,1]){const l=new it(new at(840,.22,.22),i);l.position.set(0,11.5,t+o*11),this.group.add(l)}const r=new It({color:2831172,metalness:.2,roughness:.8});for(let o=-384;o<=384;o+=N){const l=o+N*.5;if(!(l>410))for(const c of[-1,1]){const h=new it(new at(2.4,10.6,2.4),r);h.position.set(l,5.3,t+c*14.2),this.group.add(h),this.staticHash.insert({x:l,z:t+c*14.2,aabb:{minX:l-1.4,maxX:l+1.4,minZ:t+c*14.2-1.4,maxZ:t+c*14.2+1.4}},3)}}const a=new At({color:8173784});for(let o=-400;o<=400;o+=112){const l=new it(new at(.28,2.6,.28),a);l.position.set(o,9,t),this.group.add(l)}}buildArches(){const t=new At({color:8110816}),e=new At({color:14854232}),i=new It({color:2831172,metalness:.55,roughness:.48}),n=[];for(let r=0;r<9;r++){const a=Ye(-Et+2,Et-2),o=Ye(-Et+2,Et-2);n.push([a*N,o*N])}for(let r=0;r<n.length;r++){const[a,o]=n[r],l=r%2===0,c=r%3===0?e:t;this.archMats.push(c);const h=se+2.4,u=(d,p)=>{const x=new it(new at(1,9,1),i);x.position.set(d,4.5,p),this.group.add(x),this.staticHash.insert({x:d,z:p,aabb:{minX:d-.8,maxX:d+.8,minZ:p-.8,maxZ:p+.8}},2);const g=new it(new at(.38,1.2,.38),c);g.position.set(d,9.4,p),this.group.add(g)},f=h*2+1;if(l){u(a,o-h),u(a,o+h);const d=new it(new at(.45,.45,f),c);d.position.set(a,9.2,o),this.group.add(d)}else{u(a-h,o),u(a+h,o);const d=new it(new at(f,.45,.45),c);d.position.set(a,9.2,o),this.group.add(d)}}}buildRamps(){const t=[],e=[],i=[],n=(c,h,u,f,d,p,x)=>{if(this.isOnAnyBridgeCorridor(c,h,8))return;const g=c-u*d*.5,m=h-f*d*.5,M=g+u*d,v=m+f*d,_={x:g,z:m,dx:u,dz:f,len:d,w:p,h:x,minX:Math.min(g,M)-(u?0:p*.5),maxX:Math.max(g,M)+(u?0:p*.5),minZ:Math.min(m,v)-(f?0:p*.5),maxZ:Math.max(m,v)+(f?0:p*.5)};this.ramps.push(_);const E=p*.5,T=(R,w,y)=>t.push(g+u*R+f*y,w,m+f*R+u*-y);T(0,0,-E),T(0,0,E),T(d,x,E),T(0,0,-E),T(d,x,E),T(d,x,-E),T(d,0,E),T(d,0,-E),T(d,x,-E),T(d,0,E),T(d,x,-E),T(d,x,E),T(0,0,-E),T(d,0,-E),T(d,x,-E),T(0,0,E),T(d,x,E),T(d,0,E);const b=new at(u?.36:p,.22,u?p:.36);b.translate(M,x+.09,v),e.push(b);for(const R of[.22,.52,.82]){const w=new at(u?.48:p*.76,.14,u?p*.76:.48);w.translate(g+u*d*R,x*R+.08,m+f*d*R),i.push(w)}},r=(c,h,u,f=20,d=9,p=3.9)=>{u?(n(c,h+5.6,1,0,f,d,p),n(c,h-5.6,-1,0,f,d,p)):(n(c+5.6,h,0,1,f,d,p),n(c-5.6,h,0,-1,f,d,p))};n(0,.52*N,0,1,20,10.5,4),r(0,-1.5*N,!1,20,9.2,4),r(0,2.5*N,!1,20,9.2,4),r(0,4.5*N,!1,20,9.2,4.1),r(1.5*N,0,!0,20,9.2,4),r(-1.5*N,0,!0,20,9.2,4),r(3.5*N,0,!0,20,9.2,4.1),r(-3.5*N,0,!0,20,9.2,4.1),n(2*N,1.5*N,0,1,20,10.5,3.9),n(-2*N,-2.5*N,0,-1,20,10.5,3.9),n(2.5*N,-2*N,1,0,20,10.5,3.9),n(-2.5*N,2*N,-1,0,20,10.5,3.9),r(7.5*N,0,!0,21,9.2,4.2),r(12.5*N,0,!0,21,9.2,4.2),n(this.jungleRiverX-32,0,1,0,20,10.5,4.5),n(this.jungleRiverX+32,0,-1,0,20,10.5,4.5),n(this.jungleRiverX-32,6*N,1,0,20,10.5,4.5),n(this.jungleRiverX+32,6*N,-1,0,20,10.5,4.5),n(8*N,5.5*N,0,1,20,10.5,4.1),n(12*N,5.5*N,0,-1,20,10.5,4.1),n(8*N,-4.5*N,0,-1,20,10.5,4.1),n(12*N,9.5*N,0,1,20,10.5,4.1),r(-7.5*N,0,!0,20,9.2,4.1),r(-11.5*N,3*N,!0,20,9.2,4.1),r(-8*N,-2.5*N,!1,20,9.2,4.1),n(-10*N,5.5*N,0,1,20,10.5,4.2),n(-13*N,-1.5*N,0,-1,20,10.5,4.2),n(-7.5*N,6*N,-1,0,20,10.5,4.2),n(-11.5*N,-3*N,1,0,20,10.5,4.2),r(0,-8.5*N,!1,21,9.2,4.3),r(4.5*N,-9*N,!0,21,9.2,4.2),r(-4.5*N,-9*N,!0,21,9.2,4.2),n(0,-11.5*N,0,-1,22,11,4.8),n(6*N,-11.5*N,0,-1,22,11,4.6),n(-6*N,-11.5*N,0,-1,22,11,4.6),n(8.5*N,-12*N,1,0,21,10.5,4.4),r(0,7.5*N,!1,24,10,5.6),r(0,10.5*N,!1,24,10,5.6),r(-2.5*N,9*N,!0,24,10,5.6),r(2.5*N,9*N,!0,24,10,5.6),n(-1.5*N,7.5*N,0,1,24,12,5.8),n(1.5*N,7.5*N,0,-1,24,12,5.8),n(-1.5*N,9.5*N,1,0,24,12,5.8),n(1.5*N,9.5*N,-1,0,24,12,5.8),n(-4.5*N,12*N,1,0,22,11,5.2),n(4.5*N,12*N,-1,0,22,11,5.2);const a=new Me;a.setAttribute("position",new ae(t,3)),a.computeVertexNormals();const o=new It({color:2765637,metalness:.42,roughness:.56,envMapIntensity:.55,side:Te}),l=new it(a,o);if(l.frustumCulled=!1,this.group.add(l),e.length>0){const c=new it(Ke(e),new At({color:16098851}));c.frustumCulled=!1,this.group.add(c)}if(i.length>0){const c=new it(Ke(i),new At({color:5038335}));c.frustumCulled=!1,this.group.add(c)}}buildBarriers(){const t=new at(6.4,1,.5),e=new It({color:1316900,metalness:.4,roughness:.5,emissive:2759680,emissiveIntensity:.7}),i=new At({color:16756779}),n=88,r=new Lt(t,e,n),a=new Lt(new at(6,.16,.12),i,n),o=new Wt,l=new pe,c=new I,h=new I(1,1,1);let u=0;for(let f=0;f<n*3&&u<n;f++){const d=f%2===0,p=Ye(-Et+1,Et-1),x=Ye(-Et+1,Et-2),g=tt(.35,.75),m=Math.random()<.5?1:-1;let M,v,_;d?(M=(x+g)*N,v=p*N+m*(se-1.2),_=Math.PI/2):(M=p*N+m*(se-1.2),v=(x+g)*N,_=0),!this.isOnAnyBridgeCorridor(M,v,6)&&(v<this.harborWaterZ||(l.setFromAxisAngle(new I(0,1,0),_),c.set(M,.5,v),o.compose(c,l,h),r.setMatrixAt(u,o),c.set(M,1.05,v),o.compose(c,l,h),a.setMatrixAt(u,o),this.barriers.push({active:!0,x:M,z:v,heading:_,idx:u}),this.barrierHash.insert(this.barriers[this.barriers.length-1],4),u++))}r.count=a.count=u,r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,a.frustumCulled=!1,this.group.add(r,a),this.barrierMeshes=[r,a],this.buildBreakers()}buildBreakers(){const t=pa.count,e=new It({color:2502206,metalness:.45,roughness:.5,emissive:3350538,emissiveIntensity:.55}),i=new At({color:15049274}),n=new Lt(new at(2.6,7.4,2.6),e,t),r=new Lt(new at(3.5,.55,3.5),i,t),a=new At({color:15253102}),o=new Lt(new at(3.1,.3,3.1),a,t),l=new xe(.55,1.35,38,8,1,!0);l.translate(0,19,0);const c=new At({color:15772220,transparent:!0,opacity:.09,blending:Se,depthWrite:!1,side:Te}),h=new Lt(l,c,t),u=new Wt,f=new pe,d=new I,p=new I(1,1,1),x=[-11,-4,4,11];for(let g=0;g<t;g++){const m=x[g%4],M=x[Math.floor(g/4)];let v=m+Ye(-1,1),_=M+Ye(-1,1);v===0&&_===0&&(v=2);const E=Math.random()<.5?1:-1,T=Math.random()<.5?1:-1,b=v*N+E*(se+2.4),R=_*N+T*(se+2.4);f.setFromAxisAngle(new I(0,1,0),0),d.set(b,3.7,R),u.compose(d,f,p),n.setMatrixAt(g,u),d.set(b,7.6,R),u.compose(d,f,p),r.setMatrixAt(g,u),d.set(b,4.6,R),u.compose(d,f,p),o.setMatrixAt(g,u),d.set(b,0,R),u.compose(d,f,p),h.setMatrixAt(g,u),this.barriers.push({active:!0,x:b,z:R,heading:0,idx:g,breaker:!0,fallT:0,fallDirX:0,fallDirZ:1}),this.barrierHash.insert(this.barriers[this.barriers.length-1],6)}for(const g of[n,r,o,h])g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,this.group.add(g);this.breakerMeshes=[n,r,o,h]}buildRepairBays(){const t=[{x:3.5*N,z:2*N,alongX:!0},{x:-3.5*N,z:-2*N,alongX:!0},{x:8.5*N,z:1*N,alongX:!0},{x:-8.5*N,z:4*N,alongX:!0},{x:2*N,z:8.5*N,alongX:!1},{x:-2*N,z:-8.5*N,alongX:!1},{x:7*N,z:-7.5*N,alongX:!1},{x:-7*N,z:8.5*N,alongX:!1}],e=Math.min(js.count,t.length),i=new at(.9,6.6,.9),n=new at(15.2,.55,1.1),r=new It({color:660504,metalness:.7,roughness:.35}),a=new At({color:65458}),o=new Fe(13.2,12.5);o.rotateX(-Math.PI/2);const l=new At({color:65458,transparent:!0,opacity:.24,blending:Se,depthWrite:!1,side:Te}),c=new xe(.45,1.15,28,8,1,!0);c.translate(0,14,0);const h=new At({color:65458,transparent:!0,opacity:.14,blending:Se,depthWrite:!1,side:Te}),u=new Lt(i,r,e*2),f=new Lt(n,a,e);this.repairPadMesh=new Lt(o,l,e),this.repairBeamMesh=new Lt(c,h,e);const d=new Wt,p=new pe,x=new I,g=new I(1,1,1);for(let m=0;m<e;m++){const M=t[m],v=M.alongX?Math.PI/2:0;p.setFromAxisAngle(new I(0,1,0),v);const _=Math.cos(v),E=-Math.sin(v);x.set(M.x+_*7.2,3.3,M.z+E*7.2),d.compose(x,p,g),u.setMatrixAt(m*2,d),x.set(M.x-_*7.2,3.3,M.z-E*7.2),d.compose(x,p,g),u.setMatrixAt(m*2+1,d),x.set(M.x,6.6,M.z),d.compose(x,p,g),f.setMatrixAt(m,d),x.set(M.x,.06,M.z),d.compose(x,p,g),this.repairPadMesh.setMatrixAt(m,d),x.set(M.x,0,M.z),d.compose(x,p,g),this.repairBeamMesh.setMatrixAt(m,d),this.repairBays.push({x:M.x,z:M.z,heading:v,cooldown:0,idx:m})}for(const m of[u,f,this.repairPadMesh,this.repairBeamMesh])m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,this.group.add(m)}buildSpeedTraps(){const t=[{x:2.5*N,z:0,alongX:!0},{x:-2.5*N,z:0,alongX:!0},{x:4.5*N,z:3*N,alongX:!0},{x:-4.5*N,z:-3*N,alongX:!0},{x:2.5*N,z:5*N,alongX:!0},{x:-2.5*N,z:-5*N,alongX:!0},{x:0,z:1.5*N,alongX:!1},{x:0,z:-2.5*N,alongX:!1},{x:4*N,z:-1.5*N,alongX:!1},{x:-4*N,z:2.5*N,alongX:!1},{x:8.5*N,z:0,alongX:!0},{x:-8.5*N,z:2*N,alongX:!0},{x:0,z:-9.5*N,alongX:!1},{x:0,z:9.5*N,alongX:!1},{x:8*N,z:6.5*N,alongX:!1},{x:-8*N,z:-8.5*N,alongX:!1}],e=Math.min(ds.count,t.length),i=new at(.45,7.6,.45),n=new at(25.8,.42,.45),r=new Fe(24,1.5);r.rotateX(-Math.PI/2);const a=new It({color:2238776,metalness:.7,roughness:.35}),o=new At({color:3725567}),l=new At({color:3725567,transparent:!0,opacity:.26,blending:Se,depthWrite:!1,side:Te}),c=new Lt(i,a,e*2);this.trapBarMesh=new Lt(n,o,e),this.trapStripMesh=new Lt(r,l,e);const h=new Wt,u=new pe,f=new I,d=new I(1,1,1);for(let p=0;p<e;p++){const x=t[p],g=x.alongX?Math.PI/2:0;u.setFromAxisAngle(new I(0,1,0),g);const m=Math.cos(g),M=-Math.sin(g);f.set(x.x+m*12.6,3.8,x.z+M*12.6),h.compose(f,u,d),c.setMatrixAt(p*2,h),f.set(x.x-m*12.6,3.8,x.z-M*12.6),h.compose(f,u,d),c.setMatrixAt(p*2+1,h),f.set(x.x,7.5,x.z),h.compose(f,u,d),this.trapBarMesh.setMatrixAt(p,h),f.set(x.x,.055,x.z),h.compose(f,u,d),this.trapStripMesh.setMatrixAt(p,h),this.speedTraps.push({x:x.x,z:x.z,heading:g,cooldown:0,bestKmh:0,idx:p})}for(const p of[c,this.trapBarMesh,this.trapStripMesh])p.instanceMatrix.needsUpdate=!0,p.frustumCulled=!1,this.group.add(p)}sampleSpeedTrap(t,e){for(let i=0;i<this.speedTraps.length;i++){const n=this.speedTraps[i];if(!(n.cooldown>0)&&Math.hypot(t-n.x,e-n.z)<=ds.radius)return n}return null}sampleRepairBay(t,e){for(let i=0;i<this.repairBays.length;i++){const n=this.repairBays[i];if(!(n.cooldown>0)&&Math.hypot(t-n.x,e-n.z)<=js.radius)return n}return null}breakBarrier(t,e=0,i=1){t.active=!1;const n=t.breaker?this.breakerMeshes:this.barrierMeshes;if(t.breaker){const r=Math.hypot(e,i);if(t.fallDirX=r>.01?e/r:0,t.fallDirZ=r>.01?i/r:1,t.fallT=.001,n&&n[3]){const a=new Wt().makeScale(1e-4,1e-4,1e-4);a.setPosition(t.x,-50,t.z),n[3].setMatrixAt(t.idx,a),n[3].instanceMatrix.needsUpdate=!0}return}if(n){const r=new Wt;r.makeScale(1e-4,1e-4,1e-4),r.setPosition(t.x,-50,t.z);for(const a of n)a.setMatrixAt(t.idx,r),a.instanceMatrix.needsUpdate=!0}}reset(){const t=this.barrierMeshes,e=this.breakerMeshes,i=new Wt,n=new pe,r=new I,a=new I(1,1,1),o=new I(0,1,0);for(const l of this.barriers)l.active&&!l.fallT||(l.active=!0,l.fallT=0,l.breaker&&e?(n.setFromAxisAngle(o,0),r.set(l.x,3.7,l.z),i.compose(r,n,a),e[0].setMatrixAt(l.idx,i),r.set(l.x,7.6,l.z),i.compose(r,n,a),e[1].setMatrixAt(l.idx,i),r.set(l.x,4.6,l.z),i.compose(r,n,a),e[2].setMatrixAt(l.idx,i),e[3]&&(r.set(l.x,0,l.z),i.compose(r,n,a),e[3].setMatrixAt(l.idx,i))):!l.breaker&&t&&(n.setFromAxisAngle(o,l.heading),r.set(l.x,.5,l.z),i.compose(r,n,a),t[0].setMatrixAt(l.idx,i),r.set(l.x,1.05,l.z),i.compose(r,n,a),t[1].setMatrixAt(l.idx,i)));if(t)for(const l of t)l.instanceMatrix.needsUpdate=!0;if(e)for(const l of e)l.instanceMatrix.needsUpdate=!0;for(const l of this.repairBays)l.cooldown=0,this.repairPadMesh&&this.repairBeamMesh&&(n.setFromAxisAngle(o,l.heading),r.set(l.x,.06,l.z),i.compose(r,n,a),this.repairPadMesh.setMatrixAt(l.idx,i),r.set(l.x,0,l.z),i.compose(r,n,a),this.repairBeamMesh.setMatrixAt(l.idx,i));this.repairPadMesh&&(this.repairPadMesh.instanceMatrix.needsUpdate=!0),this.repairBeamMesh&&(this.repairBeamMesh.instanceMatrix.needsUpdate=!0);for(const l of this.speedTraps)l.cooldown=0,l.bestKmh=0,this.trapStripMesh&&this.trapBarMesh&&(n.setFromAxisAngle(o,l.heading),i.compose(r.set(l.x,.055,l.z),n,a),this.trapStripMesh.setMatrixAt(l.idx,i),i.compose(r.set(l.x,7.1,l.z),n,a),this.trapBarMesh.setMatrixAt(l.idx,i));this.trapStripMesh&&(this.trapStripMesh.instanceMatrix.needsUpdate=!0),this.trapBarMesh&&(this.trapBarMesh.instanceMatrix.needsUpdate=!0)}buildRain(){const n=new Float32Array(1920),r=new Float32Array(320*2),a=new Float32Array(320*2);for(let l=0;l<320;l++){const c=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*66,u=Math.cos(c)*h,f=Math.sin(c)*h,d=Math.random();for(let p=0;p<2;p++){const x=(l*2+p)*3;n[x]=u,n[x+1]=0,n[x+2]=f,r[l*2+p]=p,a[l*2+p]=d}}const o=new Me;o.setAttribute("position",new ve(n,3)),o.setAttribute("aEnd",new ve(r,1)),o.setAttribute("aSeed",new ve(a,1)),this.rainMat=new De({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0}},vertexShader:`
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
          gl_FragColor = vec4(0.62, 0.76, 0.94, 0.13 * vFade);
        }`}),this.rainMesh=new fg(o,this.rainMat),this.rainMesh.frustumCulled=!1,this.rainMesh.renderOrder=3,this.group.add(this.rainMesh)}isCovered(t,e){for(const i of this.coveredZones)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return!0;return!1}resolveCircle(t,e,i,n){n.length=0,this.staticHash.query(t,e,i+1,this.qOut);for(let r=0;r<this.qOut.length&&n.length<4;r++){const a=this.qOut[r].aabb,o=Math.max(a.minX,Math.min(t,a.maxX)),l=Math.max(a.minZ,Math.min(e,a.maxZ));let c=t-o,h=e-l,u=Math.hypot(c,h);if(u>=i)continue;if(u<1e-6){const p=Math.min(t-a.minX,a.maxX-t),x=Math.min(e-a.minZ,a.maxZ-e);p<x?(c=t-a.minX<a.maxX-t?-1:1,h=0,u=.001):(c=0,h=e-a.minZ<a.maxZ-e?-1:1,u=.001)}const f=c/u,d=h/u;n.push({nx:f,nz:d,pen:i-u})}return n}sampleBarrier(t,e,i){this.barrierHash.query(t,e,i+3,this.bOut);for(let n=0;n<this.bOut.length;n++){const r=this.bOut[n];if(r.active&&Math.hypot(r.x-t,r.z-e)<i+2.5)return r}return null}groundInfoAt(t,e,i){let n=0,r=!1;for(let a=0;a<this.bridges.length;a++){const o=this.bridges[a];if(t<o.x0||t>o.x1||Math.abs(e-o.z)>o.halfW+.4)continue;const l=this.bridgeHeightAt(o,t);l.h<=0||i!==void 0&&l.h>i+3.6||l.h>n&&(n=l.h,r=l.isRamp)}for(let a=0;a<this.ramps.length;a++){const o=this.ramps[a];if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;const l=t-o.x,c=e-o.z,h=(l*o.dx+c*o.dz)/o.len,u=Math.max(0,Math.min(1,h))*o.h;i!==void 0&&u>i+3.2||u>n&&(n=u,r=!0)}return{h:n,isRamp:r}}groundHeightAt(t,e,i){return this.groundInfoAt(t,e,i).h}update(t,e,i,n=0,r=0){this.rainMesh.position.set(n,0,r),this.rainMat.uniforms.uTime.value=t,this.beaconMesh&&(this.beaconMesh.visible=t%1.5<.14);for(let l=0;l<this.billboardMats.length;l++)if(Dt(l)<.3){const c=.82+.18*Math.sin(t*(7+l)+l*3);this.billboardMats[l].opacity=c}const a=i?.85:.78+.16*Math.sin(t*1.6);for(let l=0;l<this.archMats.length;l++){const c=l%3===0?[.89,.66,.34]:[.48,.76,.88];this.archMats[l].color.setRGB(c[0]*a,c[1]*a,c[2]*a)}this.sunMat.opacity=.9+.04*Math.sin(t*.5);for(let l=0;l<this.tunnelLights.length;l++)this.tunnelLights[l].intensity=15+1.5*Math.sin(t*2.2+l*2.4);const o=this.breakerMeshes;if(o&&e>0){let l=!1;for(let c=0;c<this.barriers.length;c++){const h=this.barriers[c];if(!(!h.breaker||!h.fallT||h.fallT<=0)){if(l=!0,h.fallT+=e/.85,h.fallT<=1.05){const u=Math.min(1,h.fallT),f=u*u*(Math.PI*.48);this.animAxis.set(h.fallDirZ??1,0,-(h.fallDirX??0)).normalize(),this.animQ.setFromAxisAngle(this.animAxis,f);const d=[3.7,7.6,4.6];for(let p=0;p<3;p++)this.animV.set(0,d[p],0).applyQuaternion(this.animQ),this.animV.x+=h.x,this.animV.z+=h.z,this.animM4.compose(this.animV,this.animQ,this.animS),o[p].setMatrixAt(h.idx,this.animM4)}else if(h.fallT>5.5){h.fallT=0,this.animM4.makeScale(1e-4,1e-4,1e-4),this.animM4.setPosition(h.x,-50,h.z);for(let u=0;u<3;u++)o[u].setMatrixAt(h.idx,this.animM4)}}}if(l)for(let c=0;c<3;c++)o[c].instanceMatrix.needsUpdate=!0}if(this.repairPadMesh&&this.repairBeamMesh&&e>0){let l=!1;for(let c=0;c<this.repairBays.length;c++){const h=this.repairBays[c];h.cooldown>0&&(h.cooldown=Math.max(0,h.cooldown-e),h.cooldown===0?(this.animQ.setFromAxisAngle(this.animAxis.set(0,1,0),h.heading),this.animV.set(h.x,.06,h.z),this.animM4.compose(this.animV,this.animQ,this.animS),this.repairPadMesh.setMatrixAt(h.idx,this.animM4),this.animV.set(h.x,0,h.z),this.animM4.compose(this.animV,this.animQ,this.animS),this.repairBeamMesh.setMatrixAt(h.idx,this.animM4),l=!0):(this.animM4.makeScale(1e-4,1e-4,1e-4),this.animM4.setPosition(h.x,-50,h.z),this.repairPadMesh.setMatrixAt(h.idx,this.animM4),this.repairBeamMesh.setMatrixAt(h.idx,this.animM4),l=!0))}l&&(this.repairPadMesh.instanceMatrix.needsUpdate=!0,this.repairBeamMesh.instanceMatrix.needsUpdate=!0),this.repairPadMesh.material.opacity=.18+.09*Math.sin(t*4.5)}if(this.trapStripMesh&&e>0){let l=!1;for(let c=0;c<this.speedTraps.length;c++){const h=this.speedTraps[c];h.cooldown>0&&(h.cooldown=Math.max(0,h.cooldown-e),this.animQ.setFromAxisAngle(this.animAxis.set(0,1,0),h.heading),h.cooldown===0?(this.animV.set(h.x,.055,h.z),this.animM4.compose(this.animV,this.animQ,this.animS)):(this.animM4.makeScale(1e-4,1e-4,1e-4),this.animM4.setPosition(h.x,-50,h.z)),this.trapStripMesh.setMatrixAt(h.idx,this.animM4),l=!0)}l&&(this.trapStripMesh.instanceMatrix.needsUpdate=!0),this.trapStripMesh.material.opacity=.22+.08*Math.sin(t*5)}}}const un=1400,wi=700,os=48,Hr=10,Gr=420,Vs=64,Je=24,rh=2*(Je-1)*6;class Sx{constructor(t){S(this,"scene");S(this,"rings",[]);S(this,"ringLife",[]);S(this,"ringMax",[]);S(this,"ringSize",[]);S(this,"ringHead",0);S(this,"boomLights",[]);S(this,"boomLife",[]);S(this,"boomHead",0);S(this,"strikeGroups",[]);S(this,"empBeams",[]);S(this,"empBeamTargetRing");S(this,"empVecA",new I);S(this,"empVecB",new I);S(this,"empDir",new I);S(this,"sparkGeo");S(this,"sparkPos");S(this,"sparkCol");S(this,"sparkData",[]);S(this,"sparkCount",0);S(this,"sparkHead",0);S(this,"smokeGeo");S(this,"smokePos");S(this,"smokeCol");S(this,"smokeData",[]);S(this,"smokeCount",0);S(this,"smokeHead",0);S(this,"debrisMesh");S(this,"debrisData",[]);S(this,"debrisHead",0);S(this,"flashMeshes",[]);S(this,"flashLife",[]);S(this,"flashHead",0);S(this,"skidGeo");S(this,"skidPos");S(this,"skidAlpha");S(this,"skidHead",0);S(this,"skidPosDirty",!1);S(this,"lastSkid",null);S(this,"streakMesh");S(this,"streakData",[]);S(this,"streakHead",0);S(this,"tailTrailGeo");S(this,"tailTrailPos");S(this,"tailTrailCol");S(this,"tailPts",[]);S(this,"nitroTrailGeo");S(this,"nitroTrailPos");S(this,"nitroTrailCol");S(this,"nitroPts",[]);S(this,"trailTimer",0);S(this,"lastTrailX",0);S(this,"lastTrailZ",0);S(this,"trailInit",!1);S(this,"tmpM4",new Wt);S(this,"tmpQ",new pe);S(this,"tmpE",new pi);S(this,"tmpP",new I);S(this,"tmpS",new I);S(this,"up",new I(0,1,0));S(this,"budget",1);S(this,"streaksEnabled",!0);this.scene=t,this.buildSparks(),this.buildSmoke(),this.buildDebris(),this.buildFlashes(),this.buildSkids(),this.buildStreaks(),this.buildRibbons(),this.buildShock(),this.buildStrikeRings(),this.buildEmpBeams()}buildSparks(){this.sparkPos=new Float32Array(un*3),this.sparkCol=new Float32Array(un*3),this.sparkGeo=new Me,this.sparkGeo.setAttribute("position",new ve(this.sparkPos,3).setUsage(bi)),this.sparkGeo.setAttribute("color",new ve(this.sparkCol,3).setUsage(bi));for(let i=0;i<un;i++)this.sparkData.push({vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.8,b:.4,size:1});const t=new De({transparent:!0,depthWrite:!1,blending:Se,uniforms:{px:{value:1}},vertexShader:`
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
        }`});this.sparkGeo.setAttribute("psize",new ve(new Float32Array(un),1).setUsage(bi)),this.sparkGeo.setDrawRange(0,0);const e=new aa(this.sparkGeo,t);e.frustumCulled=!1,this.scene.add(e)}buildSmoke(){this.smokePos=new Float32Array(wi*3),this.smokeCol=new Float32Array(wi*3),this.smokeGeo=new Me,this.smokeGeo.setAttribute("position",new ve(this.smokePos,3).setUsage(bi)),this.smokeGeo.setAttribute("color",new ve(this.smokeCol,3).setUsage(bi)),this.smokeGeo.setAttribute("psize",new ve(new Float32Array(wi),1).setUsage(bi));for(let i=0;i<wi;i++)this.smokeData.push({vx:0,vy:0,vz:0,life:0,maxLife:1,size:1,white:0});const t=new De({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:`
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
        }`});this.smokeGeo.setDrawRange(0,0);const e=new aa(this.smokeGeo,t);e.frustumCulled=!1,this.scene.add(e)}buildDebris(){const t=new at(.3,.14,.2),e=new It({color:1119260,metalness:.6,roughness:.5,emissive:3348992,emissiveIntensity:.4});this.debrisMesh=new Lt(t,e,os),this.debrisMesh.frustumCulled=!1,this.debrisMesh.count=os,this.debrisMesh.matrixAutoUpdate=!1;for(let i=0;i<os;i++)this.debrisData.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,life:0}),this.tmpM4.makeScale(.001,.001,.001),this.tmpM4.setPosition(0,-100,0),this.debrisMesh.setMatrixAt(i,this.tmpM4);this.scene.add(this.debrisMesh)}buildFlashes(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,200,120,0.85)"),i.addColorStop(1,"rgba(255,80,40,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new ui(t);for(let r=0;r<Hr;r++){const a=new Kh(new Mc({map:n,transparent:!0,blending:Se,depthWrite:!1}));a.visible=!1,this.scene.add(a),this.flashMeshes.push(a),this.flashLife.push(0)}}buildSkids(){this.skidPos=new Float32Array(Gr*6*3),this.skidAlpha=new Float32Array(Gr*6),this.skidGeo=new Me,this.skidGeo.setAttribute("position",new ve(this.skidPos,3).setUsage(bi)),this.skidGeo.setAttribute("alpha",new ve(this.skidAlpha,1).setUsage(bi));const t=new De({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`
        attribute float alpha; varying float vA;
        void main() {
          vA = alpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying float vA;
        void main() { gl_FragColor = vec4(0.02, 0.024, 0.03, vA); }`});this.skidGeo.setDrawRange(0,Gr*6);const e=new it(this.skidGeo,t);e.frustumCulled=!1,e.renderOrder=2,this.scene.add(e),this.skidMat=t}buildStreaks(){const t=new Fe(.055,5.4);t.rotateX(Math.PI/2);const e=new At({color:9099519,transparent:!0,opacity:.26,blending:Se,depthWrite:!1});this.streakMesh=new Lt(t,e,Vs),this.streakMesh.frustumCulled=!1,this.streakMesh.count=0,this.streakMesh.matrixAutoUpdate=!1,this.scene.add(this.streakMesh);for(let i=0;i<Vs;i++)this.streakData.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,life:0})}buildRibbons(){const t=()=>{const n=new Float32Array(rh*3),r=new Float32Array(rh*4),a=new Me;a.setAttribute("position",new ve(n,3).setUsage(bi)),a.setAttribute("aCol",new ve(r,4).setUsage(bi));const o=new De({transparent:!0,depthWrite:!1,blending:Se,side:Te,vertexShader:`
          attribute vec4 aCol; varying vec4 vC;
          void main() {
            vC = aCol;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          varying vec4 vC;
          void main() {
            if (vC.a <= 0.004) discard;
            gl_FragColor = vC;
          }`}),l=new it(a,o);return l.frustumCulled=!1,l.renderOrder=3,this.scene.add(l),{geo:a,pos:n,col:r}},e=t();this.tailTrailGeo=e.geo,this.tailTrailPos=e.pos,this.tailTrailCol=e.col;const i=t();this.nitroTrailGeo=i.geo,this.nitroTrailPos=i.pos,this.nitroTrailCol=i.col;for(let n=0;n<Je;n++)this.tailPts.push({lx:0,ly:-50,lz:0,rx:0,ry:-50,rz:0,a:0}),this.nitroPts.push({lx:0,ly:-50,lz:0,rx:0,ry:-50,rz:0,r:.3,g:.9,b:1,a:0})}updatePlayerTrails(t,e,i,n,r,a,o,l,c,h,u=.95){const f=Math.sin(r),d=Math.cos(r),p=d,x=-f,g=!this.trailInit||Math.hypot(e-this.lastTrailX,n-this.lastTrailZ)>16;if(this.lastTrailX=e,this.lastTrailZ=n,g){this.trailInit=!0,this.trailTimer=0;for(let dt=0;dt<Je;dt++)this.tailPts[dt].a=0,this.nitroPts[dt].a=0}const m=e-f*2.52+p*u,M=n-d*2.52+x*u,v=i+.6,_=e-f*2.52-p*u,E=n-d*2.52-x*u,T=i+.6,b=e-f*2.56+p*.56,R=n-d*2.56+x*.56,w=i+.32,y=e-f*2.56-p*.56,P=n-d*2.56-x*.56,F=i+.32,B=o?.62:a>36?Math.min(.42,(a-36)/65*.42):0,W=l||c||h,D=c?.65:h?.58:l?.52:0,k=c||h?1:.25,z=c||h?.72:.88,O=c||h?.22:1;if(this.trailTimer+=t,this.trailTimer>=.015){this.trailTimer=0;for(let dt=Je-1;dt>0;dt--){const Y=this.tailPts[dt],Q=this.tailPts[dt-1];Y.lx=Q.lx,Y.ly=Q.ly,Y.lz=Q.lz,Y.rx=Q.rx,Y.ry=Q.ry,Y.rz=Q.rz,Y.a=Q.a*.88;const ft=this.nitroPts[dt],lt=this.nitroPts[dt-1];ft.lx=lt.lx,ft.ly=lt.ly,ft.lz=lt.lz,ft.rx=lt.rx,ft.ry=lt.ry,ft.rz=lt.rz,ft.r=lt.r,ft.g=lt.g,ft.b=lt.b,ft.a=lt.a*.85}}const q=this.tailPts[0];q.lx=m,q.ly=v,q.lz=M,q.rx=_,q.ry=T,q.rz=E,q.a=B;const J=this.nitroPts[0];J.lx=b,J.ly=w,J.lz=R,J.rx=y,J.ry=F,J.rz=P,J.r=k,J.g=z,J.b=O,J.a=D;let nt=0;for(let dt=0;dt<2;dt++)for(let Y=0;Y<Je-1;Y++){const Q=this.tailPts[Y],ft=this.tailPts[Y+1],lt=dt===0?Q.lx:Q.rx,Ot=dt===0?Q.ly:Q.ry,Xt=dt===0?Q.lz:Q.rz,Gt=dt===0?ft.lx:ft.rx,jt=dt===0?ft.ly:ft.ry,st=dt===0?ft.lz:ft.rz,pt=.048*(1-Y/Je),U=.048*(1-(Y+1)/Je),Nt=Q.a*(1-Y/Je),ht=ft.a*(1-(Y+1)/Je);this.writeTrailQuad(this.tailTrailPos,this.tailTrailCol,nt,lt,Ot,Xt,Gt,jt,st,pt,U,1,.16,.22,Nt,ht),nt+=6}this.tailTrailGeo.attributes.position.needsUpdate=!0,this.tailTrailGeo.attributes.aCol.needsUpdate=!0;let Rt=0;for(let dt=0;dt<2;dt++)for(let Y=0;Y<Je-1;Y++){const Q=this.nitroPts[Y],ft=this.nitroPts[Y+1],lt=dt===0?Q.lx:Q.rx,Ot=dt===0?Q.ly:Q.ry,Xt=dt===0?Q.lz:Q.rz,Gt=dt===0?ft.lx:ft.rx,jt=dt===0?ft.ly:ft.ry,st=dt===0?ft.lz:ft.rz,pt=(W?.11:.06)*(1-Y/Je),U=(W?.11:.06)*(1-(Y+1)/Je),Nt=Q.a*(1-Y/Je),ht=ft.a*(1-(Y+1)/Je);this.writeTrailQuad(this.nitroTrailPos,this.nitroTrailCol,Rt,lt,Ot,Xt,Gt,jt,st,pt,U,Q.r,Q.g,Q.b,Nt,ht),Rt+=6}this.nitroTrailGeo.attributes.position.needsUpdate=!0,this.nitroTrailGeo.attributes.aCol.needsUpdate=!0}writeTrailQuad(t,e,i,n,r,a,o,l,c,h,u,f,d,p,x,g){const m=i*3;t[m]=n,t[m+1]=r-h,t[m+2]=a,t[m+3]=n,t[m+4]=r+h,t[m+5]=a,t[m+6]=o,t[m+7]=l+u,t[m+8]=c,t[m+9]=n,t[m+10]=r-h,t[m+11]=a,t[m+12]=o,t[m+13]=l+u,t[m+14]=c,t[m+15]=o,t[m+16]=l-u,t[m+17]=c;const M=i*4;e[M]=f,e[M+1]=d,e[M+2]=p,e[M+3]=x,e[M+4]=f,e[M+5]=d,e[M+6]=p,e[M+7]=x,e[M+8]=f,e[M+9]=d,e[M+10]=p,e[M+11]=g,e[M+12]=f,e[M+13]=d,e[M+14]=p,e[M+15]=x,e[M+16]=f,e[M+17]=d,e[M+18]=p,e[M+19]=g,e[M+20]=f,e[M+21]=d,e[M+22]=p,e[M+23]=g}spawnSpray(t,e,i,n,r){if(this.budget<.35)return;const a=this.smokeHead;this.smokeHead=(this.smokeHead+1)%wi;const o=this.smokeData[a];o.vx=n*.15+tt(-1.4,1.4),o.vz=r*.15+tt(-1.4,1.4),o.vy=tt(1.4,3.2),o.life=o.maxLife=tt(.18,.34),o.size=tt(.7,1.35),o.white=.65,this.smokePos[a*3]=t+tt(-.2,.2),this.smokePos[a*3+1]=e,this.smokePos[a*3+2]=i+tt(-.2,.2)}spawnSpark(t,e,i,n,r,a,o=!0){const l=Math.floor(n*this.budget);for(let c=0;c<l;c++){const h=this.sparkHead;this.sparkHead=(this.sparkHead+1)%un;const u=this.sparkData[h];u.vx=tt(-1,1)*r,u.vz=tt(-1,1)*r,u.vy=tt(.2,1.4)*a*.5;const f=Math.hypot(u.vx,u.vz);f>.01&&(u.vx=u.vx/f*a*tt(.4,1),u.vz=u.vz/f*a*tt(.4,1)),u.life=u.maxLife=tt(.25,.6),this.sparkPos[h*3]=t,this.sparkPos[h*3+1]=e,this.sparkPos[h*3+2]=i,o?(u.r=1,u.g=tt(.5,.85),u.b=tt(.1,.3)):(u.r=.2,u.g=.7,u.b=1),u.size=tt(.5,1.1)}}spawnSmoke(t,e,i,n,r=!1,a=0){const o=Math.max(1,Math.floor(n*this.budget));for(let l=0;l<o;l++){const c=this.smokeHead;this.smokeHead=(this.smokeHead+1)%wi;const h=this.smokeData[c];h.vx=tt(-1.2,1.2),h.vz=tt(-1.2,1.2),h.vy=tt(1.2,3),h.life=h.maxLife=tt(.8,1.6),h.size=tt(1.2,2.6),h.white=r?-.1:a,this.smokePos[c*3]=t+tt(-.5,.5),this.smokePos[c*3+1]=e,this.smokePos[c*3+2]=i+tt(-.5,.5)}}spawnDebris(t,e,i,n,r){const a=Math.floor(n*this.budget);for(let o=0;o<a;o++){const l=this.debrisHead;this.debrisHead=(this.debrisHead+1)%os;const c=this.debrisData[l];c.x=t,c.y=e+.3,c.z=i;const h=tt(0,Math.PI*2),u=r*tt(.3,.8);c.vx=Math.cos(h)*u,c.vz=Math.sin(h)*u,c.vy=tt(3,8),c.rx=tt(0,6),c.ry=tt(0,6),c.life=tt(1.4,2.4)}}buildShock(){const t=new zn(.92,1,40);t.rotateX(-Math.PI/2);for(let e=0;e<7;e++){const i=new it(t,new At({color:16761469,transparent:!0,opacity:0,blending:Se,depthWrite:!1,side:Te}));i.visible=!1,i.frustumCulled=!1,this.scene.add(i),this.rings.push(i),this.ringLife.push(0),this.ringMax.push(1),this.ringSize.push(12)}for(let e=0;e<3;e++){const i=new Ec(16752720,0,60,1.6);i.visible=!1,this.scene.add(i),this.boomLights.push(i),this.boomLife.push(0)}}buildStrikeRings(){const t=new zn(.92,1,48);t.rotateX(-Math.PI/2);const e=new zn(.84,1,40);e.rotateX(-Math.PI/2);const i=new bs(1,32);i.rotateX(-Math.PI/2);const n=new xe(.18,.35,60,8,1,!0);n.translate(0,30,0);for(let r=0;r<3;r++){const a=new Ui,o=new it(t,new At({color:16722762,transparent:!0,opacity:.9,blending:Se,depthWrite:!1,side:Te})),l=new it(e,new At({color:16756779,transparent:!0,opacity:.9,blending:Se,depthWrite:!1,side:Te})),c=new it(i,new At({color:16719434,transparent:!0,opacity:.14,blending:Se,depthWrite:!1,side:Te})),h=new it(n,new At({color:16722762,transparent:!0,opacity:.35,blending:Se,depthWrite:!1,side:Te}));o.position.y=.12,l.position.y=.14,c.position.y=.1,a.add(o,l,c,h),a.visible=!1,this.scene.add(a),this.strikeGroups.push({group:a,inner:l,disc:c,laser:h})}}syncStrikes(t,e){let i=0;for(let n=0;n<t.length;n++){const r=t[n];if(!r.active||i>=this.strikeGroups.length)continue;const a=this.strikeGroups[i++];a.group.visible=!0,a.group.position.set(r.x,0,r.z),a.group.scale.set(r.radius,1,r.radius);const o=Math.max(0,Math.min(1,1-r.t/Math.max(.01,r.maxT))),l=Math.max(.05,1-o);a.inner.scale.setScalar(l),a.disc.material.opacity=.1+o*.28,a.laser.material.opacity=.25+.25*Math.sin(e*22),a.laser.scale.set(1/Math.max(1,r.radius),1,1/Math.max(1,r.radius))}for(let n=i;n<this.strikeGroups.length;n++)this.strikeGroups[n].group.visible=!1}buildEmpBeams(){const t=new xe(.055,.055,1,6,1,!0);for(let i=0;i<3;i++){const n=new it(t,new At({color:16722762,transparent:!0,opacity:.85,blending:Se,depthWrite:!1,side:Te}));n.visible=!1,n.frustumCulled=!1,this.scene.add(n),this.empBeams.push(n)}const e=new zn(1.8,2.3,28);e.rotateX(-Math.PI/2),this.empBeamTargetRing=new it(e,new At({color:16722762,transparent:!0,opacity:.72,blending:Se,depthWrite:!1,side:Te})),this.empBeamTargetRing.visible=!1,this.empBeamTargetRing.frustumCulled=!1,this.scene.add(this.empBeamTargetRing)}syncEmpBeams(t,e){let i=0,n=0,r=0,a=0;for(let o=0;o<this.empBeams.length;o++){const l=this.empBeams[o];if(o>=t.length){l.visible=!1;continue}const c=t[o];this.empVecA.set(c.sx,c.sy+.9,c.sz),this.empVecB.set(c.tx,c.ty+.8,c.tz),this.empDir.subVectors(this.empVecB,this.empVecA);const h=this.empDir.length();if(h<.5){l.visible=!1;continue}l.visible=!0,l.position.copy(this.empVecA).addScaledVector(this.empDir,.5),this.empDir.divideScalar(h),l.quaternion.setFromUnitVectors(this.up,this.empDir);const u=1+.45*c.prog+.25*Math.sin(e*(14+c.prog*22));l.scale.set(u,h,u);const f=l.material;f.color.setRGB(1,.18+c.prog*.72,.28+c.prog*.62),f.opacity=.55+c.prog*.4,c.prog>i&&(i=c.prog,n=c.tx,r=c.ty,a=c.tz)}if(i>.05){this.empBeamTargetRing.visible=!0,this.empBeamTargetRing.position.set(n,r+.22,a);const o=1.45-i*.65;this.empBeamTargetRing.scale.setScalar(o),this.empBeamTargetRing.rotation.y=e*4;const l=this.empBeamTargetRing.material;l.color.setRGB(1,.2+i*.65,.25+i*.55),l.opacity=.42+i*.45}else this.empBeamTargetRing.visible=!1}revivalWave(t,e,i,n=36){this.spawnSpark(t,e+.9,i,110,10,26,!1),this.spawnSpark(t,e+1.1,i,70,9,22,!0),this.spawnFlash(t,e+1.4,i,15);for(let o=0;o<2;o++){const l=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const c=this.rings[l];c.position.set(t,e+.4+o*.35,i),c.scale.setScalar(.6),c.visible=!0;const h=c.material;h.color.setHex(o===0?16765516:61695),h.opacity=.88,this.ringLife[l]=.85+o*.2,this.ringMax[l]=.85+o*.2,this.ringSize[l]=n*(o===0?.82:1.05)}const r=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const a=this.boomLights[r];a.position.set(t,e+2.6,i),a.color.setHex(16765544),a.intensity=90,a.distance=62,a.visible=!0,this.boomLife[r]=.55}spawnRotorDust(t,e){if(!(this.budget<.35))for(let i=0;i<4;i++){const n=this.smokeHead;this.smokeHead=(this.smokeHead+1)%wi;const r=this.smokeData[n],a=tt(0,Math.PI*2),o=tt(4.5,9.5);r.vx=Math.cos(a)*o,r.vz=Math.sin(a)*o,r.vy=tt(.9,2.6),r.life=r.maxLife=tt(.55,1.15),r.size=tt(2,3.6),r.white=.45,this.smokePos[n*3]=t+Math.cos(a)*tt(1.5,4.5),this.smokePos[n*3+1]=.35,this.smokePos[n*3+2]=e+Math.sin(a)*tt(1.5,4.5)}}spawnFlash(t,e,i,n){const r=this.flashHead;this.flashHead=(this.flashHead+1)%Hr;const a=this.flashMeshes[r];a.position.set(t,e,i),a.scale.setScalar(n),a.material.opacity=.55,a.visible=!0,this.flashLife[r]=.16}explosion(t,e,i,n=!1){this.spawnSpark(t,e+.6,i,n?120:70,6,n?20:15,!0),this.spawnSmoke(t,e+.8,i,n?22:14,!1,.1),this.spawnFlash(t,e+.7,i,n?14:10),this.spawnDebris(t,e,i,n?18:9,n?13:8);const r=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const a=this.rings[r];a.position.set(t,.25,i),a.scale.setScalar(.4),a.visible=!0;const o=a.material;o.color.setHex(16761469),o.opacity=n?.75:.55,this.ringLife[r]=n?.85:.55,this.ringMax[r]=n?.85:.55,this.ringSize[r]=n?17:12;const l=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const c=this.boomLights[l];c.position.set(t,e+1.5,i),c.color.setHex(16752720),c.intensity=n?85:48,c.distance=n?55:40,c.visible=!0,this.boomLife[l]=.45}empWave(t,e,i){this.spawnSpark(t,.8,e,48,8,22,!1),this.spawnFlash(t,1,e,12);const n=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const r=this.rings[n];r.position.set(t,.35,e),r.scale.setScalar(.5),r.visible=!0;const a=r.material;a.color.setHex(61695),a.opacity=.8,this.ringLife[n]=.65,this.ringMax[n]=.65,this.ringSize[n]=i;const o=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const l=this.boomLights[o];l.position.set(t,2,e),l.color.setHex(59647),l.intensity=75,l.distance=50,l.visible=!0,this.boomLife[o]=.42}overdriveWave(t,e){this.spawnSpark(t,.8,e,40,7,19,!0),this.spawnFlash(t,1,e,13);const i=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const n=this.rings[i];n.position.set(t,.35,e),n.scale.setScalar(.5),n.visible=!0;const r=n.material;r.color.setHex(16762936),r.opacity=.8,this.ringLife[i]=.7,this.ringMax[i]=.7,this.ringSize[i]=18;const a=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const o=this.boomLights[a];o.position.set(t,2,e),o.color.setHex(16758832),o.intensity=80,o.distance=52,o.visible=!0,this.boomLife[a]=.45}repairWave(t,e){this.spawnSpark(t,.9,e,36,6,16,!1),this.spawnFlash(t,1.2,e,11);const i=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const n=this.rings[i];n.position.set(t,.35,e),n.scale.setScalar(.5),n.visible=!0;const r=n.material;r.color.setHex(65458),r.opacity=.78,this.ringLife[i]=.65,this.ringMax[i]=.65,this.ringSize[i]=14;const a=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const o=this.boomLights[a];o.position.set(t,2.2,e),o.color.setHex(65458),o.intensity=70,o.distance=48,o.visible=!0,this.boomLife[a]=.45}strikeBlast(t,e,i){this.spawnSpark(t,.8,e,90,8,24,!0),this.spawnSmoke(t,1,e,16,!0,0),this.spawnFlash(t,1.4,e,15),this.spawnDebris(t,.5,e,14,14);const n=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const r=this.rings[n];r.position.set(t,.35,e),r.scale.setScalar(.6),r.visible=!0;const a=r.material;a.color.setHex(16719434),a.opacity=.82,this.ringLife[n]=.75,this.ringMax[n]=.75,this.ringSize[n]=i*1.2;const o=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const l=this.boomLights[o];l.position.set(t,2.5,e),l.color.setHex(16719434),l.intensity=95,l.distance=60,l.visible=!0,this.boomLife[o]=.5}addSkid(t,e,i,n,r,a){const o=this.lastSkid;if(o){const l=Math.hypot(t-o.lx,e-o.lz);if(l>.35&&l<8)for(let c=0;c<2;c++){const h=c===0?o.lx:o.rx,u=c===0?o.lz:o.rz,f=c===0?t:i,d=c===0?e:n,p=f-h,x=d-u,g=Math.hypot(p,x)||1,m=.17+Math.min(1,r)*.12,M=-x/g*m,v=p/g*m,_=this.skidHead;this.skidHead=(this.skidHead+1)%Gr;const E=_*18,T=.065,b=this.skidPos;b[E]=h-M,b[E+1]=T,b[E+2]=u-v,b[E+3]=h+M,b[E+4]=T,b[E+5]=u+v,b[E+6]=f+M,b[E+7]=T,b[E+8]=d+v,b[E+9]=h-M,b[E+10]=T,b[E+11]=u-v,b[E+12]=f+M,b[E+13]=T,b[E+14]=d+v,b[E+15]=f-M,b[E+16]=T,b[E+17]=d-v;const R=Math.min(.8,r*.4),w=_*6;for(let y=0;y<6;y++)this.skidAlpha[w+y]=R;this.skidPosDirty=!0}}this.lastSkid={lx:t,lz:e,rx:i,rz:n}}endSkid(){this.lastSkid=null}spawnStreak(t,e,i,n,r,a,o=.22){if(!this.streaksEnabled)return;const l=this.streakHead;this.streakHead=(this.streakHead+1)%Vs;const c=this.streakData[l];c.x=t,c.y=e,c.z=i,c.vx=n,c.vy=r,c.vz=a,c.life=o}update(t,e){let i=0;for(let l=0;l<un;l++){const c=this.sparkData[l];if(c.life<=0){this.sparkPos[l*3+1]=-1e3;continue}c.life-=t,c.vy-=14*t,this.sparkPos[l*3]+=c.vx*t,this.sparkPos[l*3+1]+=c.vy*t,this.sparkPos[l*3+2]+=c.vz*t,this.sparkPos[l*3+1]<.05&&(this.sparkPos[l*3+1]=.05,c.vy*=-.35,c.vx*=.6,c.vz*=.6);const h=Math.max(0,c.life/c.maxLife);this.sparkCol[l*3]=c.r*h,this.sparkCol[l*3+1]=c.g*h,this.sparkCol[l*3+2]=c.b*h,this.sparkGeo.attributes.psize.array[l]=c.size*h,i++}this.sparkGeo.setDrawRange(0,i>0?un:0),i>0&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0,this.sparkGeo.attributes.psize.needsUpdate=!0);let n=0;for(let l=0;l<wi;l++){const c=this.smokeData[l];if(c.life<=0){this.smokePos[l*3+1]=-1e3;continue}c.life-=t,this.smokePos[l*3]+=c.vx*t,this.smokePos[l*3+1]+=c.vy*t,this.smokePos[l*3+2]+=c.vz*t;const h=Math.max(0,c.life/c.maxLife),u=c.white;this.smokeCol[l*3]=Math.max(.02,(.16+u*.44)*h+.03),this.smokeCol[l*3+1]=Math.max(.02,(.17+u*.46)*h+.03),this.smokeCol[l*3+2]=Math.max(.02,(.2+u*.44)*h+.035),this.smokeGeo.attributes.psize.array[l]=c.size*(1.4-h*.7),n++}this.smokeGeo.setDrawRange(0,n>0?wi:0),n>0&&(this.smokeGeo.attributes.position.needsUpdate=!0,this.smokeGeo.attributes.color.needsUpdate=!0,this.smokeGeo.attributes.psize.needsUpdate=!0);for(let l=0;l<os;l++){const c=this.debrisData[l];c.life<=0||(c.life-=t,c.vy-=16*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.rx+=t*9,c.ry+=t*7,c.y<.1&&(c.y=.1,c.vy*=-.4,c.vx*=.7,c.vz*=.7),this.tmpE.set(c.rx,c.ry,0),this.tmpQ.setFromEuler(this.tmpE),this.tmpP.set(c.x,c.y,c.z),this.tmpS.setScalar(c.life>0?1:.001),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.debrisMesh.setMatrixAt(l,this.tmpM4))}this.debrisMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<Hr;l++)if(this.flashLife[l]>0){this.flashLife[l]-=t;const c=this.flashMeshes[l];c.material.opacity=Math.max(0,this.flashLife[l]/.16*.55),this.flashLife[l]<=0&&(c.visible=!1)}for(let l=0;l<this.rings.length;l++){if(this.ringLife[l]<=0)continue;this.ringLife[l]-=t;const c=this.rings[l],h=this.ringMax[l],u=1-Math.max(0,this.ringLife[l])/h;c.scale.setScalar(.4+u*this.ringSize[l]),c.material.opacity=Math.max(0,this.ringLife[l]/h)*.7,this.ringLife[l]<=0&&(c.visible=!1)}for(let l=0;l<this.boomLights.length;l++){if(this.boomLife[l]<=0)continue;this.boomLife[l]-=t;const c=this.boomLights[l];c.intensity*=Math.exp(-7*t),(this.boomLife[l]<=0||c.intensity<1)&&(c.visible=!1,c.intensity=0,this.boomLife[l]=0)}const r=this.skidMat;r&&(r.uniforms.uTime.value=e);let a=!1;for(let l=0;l<this.skidAlpha.length;l++)this.skidAlpha[l]>0&&(this.skidAlpha[l]-=t*.045,a=!0);a&&(this.skidGeo.attributes.alpha.needsUpdate=!0),this.skidPosDirty&&(this.skidGeo.attributes.position.needsUpdate=!0,this.skidPosDirty=!1);let o=0;for(let l=0;l<Vs;l++){const c=this.streakData[l];if(c.life<=0)continue;c.life-=t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t;const h=Math.atan2(c.vx,c.vz);this.tmpQ.setFromAxisAngle(this.up,h),this.tmpP.set(c.x,c.y,c.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.streakMesh.setMatrixAt(o,this.tmpM4),o++}this.streakMesh.count=o,o>0&&(this.streakMesh.instanceMatrix.needsUpdate=!0)}clear(){for(let t=0;t<un;t++)this.sparkData[t].life=0;for(let t=0;t<wi;t++)this.smokeData[t].life=0;for(let t=0;t<os;t++)this.debrisData[t].life=0;for(let t=0;t<Hr;t++)this.flashLife[t]=0,this.flashMeshes[t].visible=!1;for(let t=0;t<Vs;t++)this.streakData[t].life=0;for(let t=0;t<this.rings.length;t++)this.ringLife[t]=0,this.rings[t].visible=!1;for(let t=0;t<this.boomLights.length;t++)this.boomLife[t]=0,this.boomLights[t].visible=!1,this.boomLights[t].intensity=0;for(let t=0;t<this.skidAlpha.length;t++)this.skidAlpha[t]=0;this.skidGeo.attributes.alpha.needsUpdate=!0,this.lastSkid=null,this.trailInit=!1;for(let t=0;t<Je;t++)this.tailPts[t].a=0,this.nitroPts[t].a=0;this.tailTrailCol.fill(0),this.nitroTrailCol.fill(0),this.tailTrailGeo.attributes.aCol.needsUpdate=!0,this.nitroTrailGeo.attributes.aCol.needsUpdate=!0}}const Tx=new mt(1580068),yx={SEDAN:new mt(2043206),INTERCEPTOR:new mt(2890537),SUV:new mt(2766150),SUPER:new mt(3091258),TRUCK:new mt(3422786)},bx={SEDAN:new mt(.84,.88,.94),INTERCEPTOR:new mt(.85,.26,.22),SUV:new mt(.32,.58,.88),SUPER:new mt(.92,.72,.28),TRUCK:new mt(.88,.54,.22)},ao=new mt(1.15,.18,.22),wx=new mt(.2,.56,1.22),Ex=new mt(1.18,.85,.28),Ax=new mt(1.1,.25,.95),Cx=new mt(1.25,.68,.2),dn=new mt(.12,.14,.18),Vr=new mt,Wr=new mt,Rx=new mt(16721989),Px=new mt(2655487),Ix=[new mt(8029590),new mt(3820907),new mt(6169648),new mt(7033656),new mt(2249825),new mt(3949133)],Lx=new mt(10266034),Dx=new mt(1711396),Nx=new mt(.55,.08,.1),Ux=new mt(1.18,.16,.18),zx=new mt(.08,.07,.07),Ox=new mt(.1,.12,.15),kx={SEDAN:[.42,.19],INTERCEPTOR:[.42,.19],SUV:[.56,.22],SUPER:[.42,.18],TRUCK:[.62,.26]};function qi(s,t,e,i,n,r,a,o,l){const c=new at(s,t,e),h=c.attributes.position.count,u=new Float32Array(h*3);for(let f=0;f<h;f++)u[f*3]=a,u[f*3+1]=o,u[f*3+2]=l;return c.setAttribute("color",new ve(u,3)),c.translate(i,n,r),c}function cs(s,t,e=!0){const i=new Tc;i.moveTo(s[0][0],s[0][1]);for(let a=1;a<s.length;a++)i.lineTo(s[a][0],s[a][1]);i.closePath();const n=Math.max(.2,t-(e?.14:0)),r=new fa(i,{depth:n,bevelEnabled:e,bevelThickness:e?.07:0,bevelSize:e?.05:0,bevelSegments:e?2:1});return r.rotateY(-Math.PI/2),r.translate(n/2,0,0),r}class Fx{constructor(t){S(this,"bodies",new Map);S(this,"cabins",new Map);S(this,"barsL",new Map);S(this,"barsR",new Map);S(this,"pushes",new Map);S(this,"bands",new Map);S(this,"lights",new Map);S(this,"wheelsMesh");S(this,"freeSlots",new Map);S(this,"tmpE",new pi(0,0,0,"YXZ"));S(this,"sirenLights",[]);S(this,"nearSirenCops",[null,null,null,null]);S(this,"nearSirenDists",[1/0,1/0,1/0,1/0]);S(this,"sirenLightsEnabled",!0);S(this,"drones");S(this,"shadows");S(this,"shadowM4",new Wt);S(this,"tmpM4",new Wt);S(this,"tmpQ",new pe);S(this,"tmpP",new I);S(this,"tmpS",new I(1,1,1));S(this,"tmpQ2",new pe);S(this,"up",new I(0,1,0));S(this,"flat",new I(0,0,1));S(this,"axisX",new I(1,0,0));S(this,"axisZ",new I(0,0,1));S(this,"playerGroup");S(this,"curCarProfile","wedge");S(this,"customPaintHex",1713206);S(this,"customNeonHex",61695);S(this,"customFlameHex",6743807);S(this,"pWheels",[]);S(this,"pHeadSpots",[]);S(this,"pShellMat");S(this,"pBrakeMat");S(this,"pHeadMat");S(this,"pStripMat");S(this,"pNitroMat");S(this,"pUnderMat");S(this,"pDiscMat");S(this,"pBrakeGlow");S(this,"pFlames",[]);S(this,"cpGroup");S(this,"cpInner");S(this,"cpBeam");S(this,"heliUnits",[]);S(this,"heliLightOn",!1);S(this,"spikeMesh");S(this,"freeSpikeSlots",[]);S(this,"spikeQ",new pe);S(this,"civBody");S(this,"civCabin");S(this,"civTail");S(this,"civHead");S(this,"civWheelSpin",0);this.buildPolice(t),this.buildDrones(t),this.buildShadows(t),this.buildSpikes(t),this.buildTraffic(t),this.playerGroup=this.buildPlayer(t),this.heliUnits.push(this.buildHeli(t),this.buildHeli(t)),this.buildCheckpoint(t)}buildPolice(t){const e=["SEDAN","INTERCEPTOR","SUV","SUPER","TRUCK"],i=new Br({color:16777215,metalness:.62,roughness:.28,clearcoat:.72,clearcoatRoughness:.18,envMapIntensity:1.05}),n=new It({color:791325,metalness:.9,roughness:.12,envMapIntensity:1.35}),r=new At({color:16777215}),a=new At({color:16777215,vertexColors:!0}),o=new It({color:1448998,metalness:.75,roughness:.42}),l=new It({color:16777215,metalness:.35,roughness:.4}),c={SEDAN:{body:[[-2.45,.34],[2.42,.34],[2.48,.66],[1.28,.92],[.68,1.52],[-.88,1.52],[-1.72,1.02],[-2.45,.92]],cab:[[-1.62,1.02],[1.15,.94],[.62,1.48],[-.82,1.48]],roofY:1.52,barZ:-.1,pushY:.62,hlY:.74},INTERCEPTOR:{body:[[-2.52,.3],[2.52,.3],[2.58,.56],[1.22,.84],[.55,1.38],[-.95,1.38],[-2.12,.98],[-2.54,.9]],cab:[[-1.78,.98],[1.08,.86],[.5,1.34],[-.88,1.34]],roofY:1.38,barZ:-.18,pushY:.55,hlY:.66},SUV:{body:[[-2.75,.46],[2.72,.46],[2.76,.96],[1.55,1.18],[.95,2.02],[-2.35,2.02],[-2.75,1.52]],cab:[[-2.25,1.24],[1.38,1.2],[.88,1.96],[-2.22,1.96]],roofY:2.02,barZ:-.05,pushY:.86,hlY:1.02},SUPER:{body:[[-2.45,.24],[2.45,.24],[2.52,.42],[1.25,.68],[.45,1.18],[-.72,1.2],[-2.05,.88],[-2.45,.82]],cab:[[-1.65,.86],[1.08,.7],[.4,1.14],[-.68,1.16]],roofY:1.2,barZ:-.15,pushY:.45,hlY:.56},TRUCK:{body:[[-3.95,.54],[3.85,.54],[3.95,1.48],[2.45,1.72],[1.75,2.75],[-3.9,2.75]],cab:[[.4,1.76],[2.25,1.76],[1.68,2.66],[.4,2.66]],roofY:2.75,barZ:1.1,pushY:1.08,hlY:1.32}};for(const f of e){const d=gn[f],p=lx[f],x=c[f],g=cs(x.body,d.w,!0),m=new Lt(g,i.clone(),p),M=cs(x.cab,d.w*.82,!0),v=new Lt(M,n,p),_=d.w*.36,E=d.w*.19,T=new at(_,.14,.34);T.translate(-E,x.roofY+.1,x.barZ);const b=new Lt(T,r,p),R=new at(_,.14,.34);R.translate(E,x.roofY+.1,x.barZ);const w=new Lt(R,r,p),y=f==="TRUCK"?d.w*.92:d.w*.64,P=f==="TRUCK"?.68:.32,F=Ke([new at(y,P,f==="TRUCK"?.4:.2).translate(0,x.pushY,d.l/2+.1),new at(d.w*.08,.13,.36).translate(0,x.roofY+.095,x.barZ)]),B=new Lt(F,o,p),W=[new at(d.w+.04,.12,d.l*.5).translate(0,x.pushY+.14,-d.l*.06)];f==="SUPER"&&W.push(new at(d.w*.94,.06,.34).translate(0,x.roofY+.02,-d.l*.43));const D=W.length===1?W[0]:Ke(W),k=new Lt(D,l,p);m.instanceColor=new fn(new Float32Array(p*3),3),b.instanceColor=new fn(new Float32Array(p*3),3),w.instanceColor=new fn(new Float32Array(p*3),3),k.instanceColor=new fn(new Float32Array(p*3),3);const z=f==="TRUCK"?1.22:1.05,O=f==="TRUCK"?.88:.98,q=f==="TRUCK"?.38:.86,J=Ke([qi(.4,.12,.08,-d.w*.32,x.hlY,d.l/2+.03,z,O,q),qi(.4,.12,.08,d.w*.32,x.hlY,d.l/2+.03,z,O,q),qi(.32,.1,.06,-d.w*.32,x.hlY+.04,-d.l/2-.02,1.12,.14,.16),qi(.32,.1,.06,d.w*.32,x.hlY+.04,-d.l/2-.02,1.12,.14,.16)]),nt=new Lt(J,a,p);nt.frustumCulled=!1,nt.matrixAutoUpdate=!1,t.add(nt),this.lights.set(f,nt);for(const dt of[m,v,b,w,B,k])dt.frustumCulled=!1,dt.matrixAutoUpdate=!1,t.add(dt);this.bodies.set(f,m),this.cabins.set(f,v),this.barsL.set(f,b),this.barsR.set(f,w),this.pushes.set(f,B),this.bands.set(f,k);const Rt=[];for(let dt=0;dt<p;dt++)Rt.push(dt);this.freeSlots.set(f,Rt)}const h=new xe(1,1,1,10);h.rotateZ(Math.PI/2);const u=new It({color:3686221,metalness:.55,roughness:.48,envMapIntensity:.9});this.wheelsMesh=new Lt(h,u,1100),this.wheelsMesh.frustumCulled=!1,this.wheelsMesh.count=0,this.wheelsMesh.matrixAutoUpdate=!1,t.add(this.wheelsMesh);for(let f=0;f<4;f++){const d=new Ec(16721989,0,26,2);d.position.set(0,-20,0),t.add(d),this.sirenLights.push(d)}}allocSlot(t){const e=this.freeSlots.get(t);return e.length===0?-1:e.pop()}freeSlot(t,e){this.freeSlots.get(t).push(e)}buildSpikes(t){const i=[];i.push(qi(1,.035,24,0,.02,0,.16,.14,.2));for(let a=0;a<20;a++){const o=-11.4+a*1.2,l=a%2===0?-.3:.3;i.push(qi(.1,.17,.1,l,.1,o,1.5,1,.22)),i.push(qi(.07,.1,.07,-l,.06,o+.45,1.15,.8,.18))}const n=Ke(i),r=new At({vertexColors:!0});this.spikeMesh=new Lt(n,r,8),this.spikeMesh.frustumCulled=!1,this.spikeMesh.matrixAutoUpdate=!1,this.spikeMesh.count=0,t.add(this.spikeMesh);for(let a=0;a<8;a++)this.freeSpikeSlots.push(a)}allocSpikeSlot(){return this.freeSpikeSlots.length===0?-1:this.freeSpikeSlots.pop()}freeSpikeSlot(t){t>=0&&t<8&&!this.freeSpikeSlots.includes(t)&&this.freeSpikeSlots.push(t)}syncSpikes(t){let e=0;for(const i of t)!i.active||e>=8||(this.spikeQ.setFromAxisAngle(this.up,i.heading===0?0:Math.PI/2),this.tmpP.set(i.x,0,i.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.spikeQ,this.tmpS),this.spikeMesh.setMatrixAt(e++,this.tmpM4));this.spikeMesh.count=e,this.spikeMesh.instanceMatrix.needsUpdate=!0}syncPolice(t,e,i,n,r=0,a=0){const o=new Map;for(const h of this.bodies.keys())o.set(h,0);let l=0;const c=this.sirenLights.length;for(let h=0;h<c;h++)this.nearSirenCops[h]=null,this.nearSirenDists[h]=65;for(const h of t){if(!h.active||h.state==="GONE")continue;const u=this.bodies.get(h.type),f=this.cabins.get(h.type),d=this.barsL.get(h.type),p=this.barsR.get(h.type),x=this.pushes.get(h.type),g=this.bands.get(h.type),m=this.lights.get(h.type),M=o.get(h.type);if(M>=u.instanceMatrix.count)continue;if(o.set(h.type,M+1),h.hidden){const T=this.tmpM4.makeScale(1e-4,1e-4,1e-4);u.setMatrixAt(M,T),f.setMatrixAt(M,T),d.setMatrixAt(M,T),p.setMatrixAt(M,T),x.setMatrixAt(M,T),g.setMatrixAt(M,T),m.setMatrixAt(M,T);continue}const v=h.state==="WRECK",_=v?.16:0;this.tmpQ.setFromAxisAngle(this.up,h.heading),this.tmpQ2.setFromAxisAngle(this.flat,_),this.tmpQ.multiply(this.tmpQ2),this.tmpP.set(h.x,h.y,h.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),u.setMatrixAt(M,this.tmpM4),f.setMatrixAt(M,this.tmpM4),d.setMatrixAt(M,this.tmpM4),p.setMatrixAt(M,this.tmpM4),x.setMatrixAt(M,this.tmpM4),g.setMatrixAt(M,this.tmpM4),m.setMatrixAt(M,v?this.tmpM4.makeScale(1e-4,1e-4,1e-4):this.tmpM4);const E=Math.hypot(h.x-r,h.z-a);if(!v&&E<175&&l<1096){const[T,b]=kx[h.type],R=gn[h.type].w/2+.02,w=gn[h.type].l*.33;h.wheelSpin+=h.speed/T*i;const y=Math.sin(h.heading),P=Math.cos(h.heading);let F=0;if(E<70){let B=h.targetHeading-h.heading;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;F=Math.max(-.55,Math.min(.55,B))}for(let B=0;B<4;B++){const W=B<2,D=B%2===0?-R:R,k=W?w:-w,z=h.x+y*k+P*D,O=h.z+P*k-y*D;this.tmpE.set(h.wheelSpin,h.heading+(W?F:0),0),this.tmpQ.setFromEuler(this.tmpE),this.tmpP.set(z,h.y+T,O),this.tmpS.set(b*2,T,T),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.wheelsMesh.setMatrixAt(l++,this.tmpM4)}}if(v)u.setColorAt(M,Tx),d.setColorAt(M,dn),p.setColorAt(M,dn),g.setColorAt(M,Ox);else{u.setColorAt(M,yx[h.type]);const b=.5+.5*Math.sin(e*(n?1.8:4.2)+h.flashPhase);if(h.role==="RHINO"?(Vr.lerpColors(dn,Cx,b),Wr.lerpColors(dn,ao,1-b)):h.type==="SUPER"?(Vr.lerpColors(dn,Ex,b),Wr.lerpColors(dn,Ax,1-b)):(Vr.lerpColors(dn,ao,b),Wr.lerpColors(dn,wx,1-b)),d.setColorAt(M,Vr),p.setColorAt(M,Wr),g.setColorAt(M,bx[h.type]),this.sirenLightsEnabled&&E<this.nearSirenDists[c-1]){let R=c-1;for(;R>0&&E<this.nearSirenDists[R-1];)this.nearSirenDists[R]=this.nearSirenDists[R-1],this.nearSirenCops[R]=this.nearSirenCops[R-1],R--;this.nearSirenDists[R]=E,this.nearSirenCops[R]=h}}}for(let h=0;h<c;h++){const u=this.sirenLights[h],f=this.nearSirenCops[h];if(!this.sirenLightsEnabled||!f){u.intensity=0;continue}const p=.5+.5*Math.sin(e*(n?1.8:3.6)+f.flashPhase);u.position.set(f.x,f.y+2.4,f.z),u.color.lerpColors(Px,Rx,p);const x=1-this.nearSirenDists[h]/65;u.intensity=x*(n?9:16)}this.wheelsMesh.count=l,this.wheelsMesh.instanceMatrix.needsUpdate=!0;for(const[h,u]of this.bodies){const f=this.cabins.get(h),d=this.barsL.get(h),p=this.barsR.get(h),x=this.pushes.get(h),g=this.bands.get(h),m=this.lights.get(h),M=o.get(h);u.count=M,f.count=M,d.count=M,p.count=M,x.count=M,g.count=M,m.count=M,u.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),d.instanceColor&&(d.instanceColor.needsUpdate=!0),p.instanceColor&&(p.instanceColor.needsUpdate=!0),g.instanceColor&&(g.instanceColor.needsUpdate=!0)}}buildTraffic(t){const i=new Br({color:16777215,metalness:.6,roughness:.3,clearcoat:.65,clearcoatRoughness:.16,envMapIntensity:.95}),n=new It({color:725532,metalness:.9,roughness:.12,envMapIntensity:1.35}),r=cs([[-2.2,.28],[2.2,.28],[2.26,.58],[1.2,.78],[.6,1.32],[-.82,1.34],[-1.64,.92],[-2.22,.82]],1.96,!0);this.civBody=new Lt(r,i,64);const a=cs([[-1.48,.92],[1.08,.82],[.54,1.28],[-.78,1.3]],1.66,!0);this.civCabin=new Lt(a,n,64);const o=Ke([new at(.46,.1,.06).translate(-.62,.7,-2.24),new at(.46,.1,.06).translate(.62,.7,-2.24)]);this.civTail=new Lt(o,new At({color:16777215}),64);const l=Ke([qi(.36,.1,.06,-.64,.62,2.24,1.04,.96,.82),qi(.36,.1,.06,.64,.62,2.24,1.04,.96,.82)]);this.civHead=new Lt(l,new At({color:16777215,vertexColors:!0}),64),this.civBody.instanceColor=new fn(new Float32Array(64*3),3),this.civTail.instanceColor=new fn(new Float32Array(64*3),3);for(const c of[this.civBody,this.civCabin,this.civTail,this.civHead])c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.count=0,t.add(c)}syncTraffic(t,e=0,i=0,n=.05){const r=Ix;this.civWheelSpin+=18/.36*n;let a=0,o=this.wheelsMesh.count;for(const l of t){if(!l.active||a>=64)continue;if(this.tmpQ.setFromAxisAngle(this.up,l.heading),this.tmpP.set(l.x,0,l.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.civBody.setMatrixAt(a,this.tmpM4),this.civCabin.setMatrixAt(a,this.tmpM4),l.wrecked){const h=this.tmpM4.makeScale(1e-4,1e-4,1e-4);this.civTail.setMatrixAt(a,h),this.civHead.setMatrixAt(a,h)}else this.civTail.setMatrixAt(a,this.tmpM4),this.civHead.setMatrixAt(a,this.tmpM4);this.civBody.setColorAt(a,l.wrecked?Dx:l.undercover?Lx:r[l.colorIdx]),this.civTail.setColorAt(a,l.wrecked?zx:l.brake||l.panic>.5?Ux:Nx);const c=Math.hypot(l.x-e,l.z-i);if(!l.wrecked&&c<140&&o<1090){const h=Math.sin(l.heading),u=Math.cos(l.heading),f=1.02;for(let d=0;d<4;d++){const p=d<2,x=d%2===0?-f:f,g=p?1.45:-1.45,m=l.x+h*g+u*x,M=l.z+u*g-h*x;this.tmpE.set(this.civWheelSpin,l.heading,0),this.tmpQ.setFromEuler(this.tmpE),this.tmpP.set(m,.36,M),this.tmpS.set(.34,.36,.36),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.wheelsMesh.setMatrixAt(o++,this.tmpM4)}}a++}this.civBody.count=a,this.civCabin.count=a,this.civTail.count=a,this.civHead.count=a,this.civBody.instanceMatrix.needsUpdate=!0,this.civCabin.instanceMatrix.needsUpdate=!0,this.civTail.instanceMatrix.needsUpdate=!0,this.civHead.instanceMatrix.needsUpdate=!0,this.civBody.instanceColor&&(this.civBody.instanceColor.needsUpdate=!0),this.civTail.instanceColor&&(this.civTail.instanceColor.needsUpdate=!0),this.wheelsMesh.count=o,this.wheelsMesh.instanceMatrix.needsUpdate=!0}buildDrones(t){const e=new yc(.85,0),i=new It({color:1706512,emissive:16722762,emissiveIntensity:2.2,metalness:.8,roughness:.3});this.drones=new Lt(e,i,14),this.drones.frustumCulled=!1,this.drones.count=0,this.drones.matrixAutoUpdate=!1,t.add(this.drones)}syncDrones(t){let e=0;for(const i of t)i.active&&(this.tmpQ.setFromAxisAngle(this.up,Math.atan2(i.vx,i.vz)),this.tmpQ2.setFromAxisAngle(this.axisX,.6),this.tmpQ.multiply(this.tmpQ2),this.tmpP.set(i.x,i.y,i.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.drones.setMatrixAt(e,this.tmpM4),e++);this.drones.count=e,this.drones.instanceMatrix.needsUpdate=!0}buildShadows(t){const e=new bs(1,12);e.rotateX(-Math.PI/2);const i=new At({color:0,transparent:!0,opacity:.5,depthWrite:!1});this.shadows=new Lt(e,i,300),this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadows.matrixAutoUpdate=!1,t.add(this.shadows)}syncShadows(t){let e=0;for(const i of t)if(this.tmpM4.makeScale(i.s,1,i.s),this.tmpM4.setPosition(i.x,(i.y??0)+.06,i.z),this.shadows.setMatrixAt(e,this.tmpM4),e++,e>=300)break;this.shadows.count=e,this.shadows.instanceMatrix.needsUpdate=!0}buildPlayer(t){const e=new Ui;return this.populatePlayerGroup(e,this.curCarProfile),t.add(e),e}applyPlayerStyle(t,e,i,n){this.customPaintHex=e,this.customNeonHex=i,this.customFlameHex=n,t.profile!==this.curCarProfile&&(this.curCarProfile=t.profile,this.populatePlayerGroup(this.playerGroup,t.profile)),this.pShellMat.color.setHex(e),this.pStripMat.color.setHex(i),this.pUnderMat.color.setHex(i),this.pNitroMat.color.setHex(n)}populatePlayerGroup(t,e){t.clear(),this.pWheels.length=0,this.pHeadSpots.length=0,this.pFlames.length=0,this.pStripMat=new At({color:this.customNeonHex}),this.pShellMat=new Br({color:this.customPaintHex,metalness:.68,roughness:.2,clearcoat:.95,clearcoatRoughness:.08,envMapIntensity:1.55});const i=this.pShellMat,n=new It({color:1053724,metalness:.55,roughness:.48}),r=new Br({color:594203,metalness:.9,roughness:.08,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.6}),a=e==="widebody",o=e==="muscle",l=e==="hyper",c=e==="stealth",h=a?1.24:o?1.18:1.1,u=l?2.75:c?2.68:2.5;let f,d;o?(f=[[-2.55,.22],[2.45,.22],[2.55,.68],[1,.78],[.45,1.18],[-.95,1.18],[-1.85,.92],[-2.55,.9]],d=[[-1.65,.94],[.95,.82],[.42,1.17],[-.9,1.17]]):l?(f=[[-2.55,.14],[2.45,.14],[2.75,.22],[1.3,.46],[.45,.9],[-.7,.95],[-2,.78],[-2.55,.76]],d=[[-1.55,.82],[1.18,.5],[.42,.89],[-.66,.94]]):c?(f=[[-2.55,.16],[2.4,.16],[2.68,.28],[1.2,.52],[.45,.96],[-.65,1.02],[-2.15,.84],[-2.55,.74]],d=[[-1.6,.88],[1.1,.56],[.42,.95],[-.6,1.01]]):(f=[[-2.5,.16],[2.3,.16],[2.5,.26],[1.2,.55],[.5,.98],[-.6,1.06],[-1.8,.9],[-2.5,.84]],d=[[-1.55,.92],[1.12,.58],[.46,.97],[-.56,1.05]]);const p=cs(f,h*2,!0);t.add(new it(p,i));const x=cs(d,h*1.62,!0);t.add(new it(x,r));const g=new it(new at(h*2.02,.08,.56),n);g.position.set(0,.16,u-.15),t.add(g);const m=new it(new at(h*1.84,.22,.5),n);m.position.set(0,.22,-2.32),t.add(m);for(const z of[-1,0,1]){const O=new it(new at(.06,.18,.48),n);O.position.set(z*.55,.22,-2.32),t.add(O)}for(const z of[-1,1]){const O=new it(new at(.16,.12,3.15),n);O.position.set(z*(h+.04),.17,-.05),t.add(O);const q=new it(new at(.05,.05,2.95),this.pStripMat);q.position.set(z*(h+.08),.2,-.05),t.add(q);const J=new it(new at(a?.34:.24,.18,1.25),i);J.position.set(z*(h+(a?.05:-.02)),.62,-1.6),t.add(J);const nt=new it(new at(.26,.08,.12),n);nt.position.set(z*(h+.12),o?.96:.86,.55),t.add(nt)}if(o){const z=new it(new at(.68,.24,.92),n);z.position.set(0,.88,1.28),t.add(z);const O=new it(new at(h*1.9,.44,.28),n);O.position.set(0,.46,2.64),t.add(O);const q=new it(new at(h*1.92,.16,.34),i);q.position.set(0,.98,-2.42),q.rotation.x=.25,t.add(q)}else if(c)for(const z of[-1,1]){const O=new it(new at(.06,.54,.85),n);O.position.set(z*.78,1.02,-2.1),O.rotation.z=z*-.28,t.add(O);const q=new it(new at(.04,.48,.06),this.pStripMat);q.position.set(z*.78,1.02,-2.52),q.rotation.z=z*-.28,t.add(q)}else{const z=new it(new at(.54,.08,.88),n);if(z.position.set(0,l?.46:.52,1.35),t.add(z),l){const nt=new it(new at(.08,.22,1.45),n);nt.position.set(0,.96,-1.5),t.add(nt)}const O=a?1.24:1.04,q=a?.52:.3;for(const nt of[-1,1]){const Rt=new it(new at(.08,q,.16),n);Rt.position.set(nt*.72,O-q*.5,-2.12),t.add(Rt);const dt=new it(new at(.04,.2,.54),n);dt.position.set(nt*(h*.96),O,-2.12),t.add(dt)}const J=new it(new at(h*1.98,.06,.46),n);J.position.set(0,O,-2.12),J.rotation.x=-.14,t.add(J)}for(const z of[-1,1]){const O=new it(new at(.06,.09,4.45),this.pStripMat);O.position.set(z*(h+.02),.44,0),t.add(O)}const M=new it(new at(h*1.82,.07,.06),this.pStripMat);M.position.set(0,.4,u),t.add(M),this.pHeadMat=new It({color:2237998,emissive:16774110,emissiveIntensity:1.15});const v=new it(new at(h*1.12,.16,.08),n);v.position.set(0,.3,u-.02),t.add(v);for(const z of[-1,1]){const O=new it(new at(.58,.09,.06),this.pHeadMat);O.position.set(z*(h*.67),.5,u-.01),t.add(O);const q=new it(new at(.54,.035,.07),this.pStripMat);q.position.set(z*(h*.67),.43,u),t.add(q)}this.pBrakeMat=new It({color:2623500,emissive:16722746,emissiveIntensity:.55});const _=new it(new at(h*1.88,.11,.07),this.pBrakeMat);_.position.set(0,.62,-2.55),t.add(_);for(const z of[-1,1]){const O=new it(new at(.06,.09,.9),this.pBrakeMat);O.position.set(z*(h+.02),.56,-2),t.add(O)}{const z=document.createElement("canvas");z.width=z.height=64;const O=z.getContext("2d"),q=O.createRadialGradient(32,32,2,32,32,30);q.addColorStop(0,"rgba(255,90,110,0.9)"),q.addColorStop(1,"rgba(255,20,60,0)"),O.fillStyle=q,O.fillRect(0,0,64,64);const J=new ui(z);this.pBrakeGlow=new Kh(new Mc({map:J,transparent:!0,blending:Se,depthWrite:!1,opacity:0})),this.pBrakeGlow.position.set(0,.6,-2.7),this.pBrakeGlow.scale.set(3.2,1.4,1),t.add(this.pBrakeGlow)}this.pUnderMat=new At({color:this.customNeonHex,transparent:!0,opacity:.22,depthWrite:!1,blending:Se});const E=new it(new Fe(h*2.65,5.7),this.pUnderMat);E.rotation.x=-Math.PI/2,E.position.y=.07,t.add(E);const T=o?.5:.46,b=a||o?.4:.34,R=new xe(T,T,b,14);R.rotateZ(Math.PI/2);const w=new It({color:2830396,metalness:.4,roughness:.7,envMapIntensity:1.1}),y=new It({color:7174802,metalness:.95,roughness:.25,envMapIntensity:1.5});this.pDiscMat=new At({color:2494988});const P=new At({color:this.customNeonHex}),F=h-.02,B=[[-F,1.72],[F,1.72],[-F,-1.66],[F,-1.66]];for(const[z,O]of B){const q=new it(R,w);q.position.set(z,T,O);const J=new it(new xe(T*.65,T*.65,b+.1,10),y);J.rotation.z=Math.PI/2,q.add(J);const nt=new it(new xe(T*.46,T*.46,b+.14,10),this.pDiscMat);nt.rotation.z=Math.PI/2,q.add(nt);const Rt=new it(new xe(.08,.08,b+.22,8),P);Rt.rotation.z=Math.PI/2,q.add(Rt),t.add(q),this.pWheels.push(q)}const W=new It({color:10134708,emissive:16740384,emissiveIntensity:.35,metalness:.95,roughness:.18}),D=l?.24:.58;for(const z of[-1,1]){const O=new it(new xe(.1,.12,.3,10),W);O.rotation.x=Math.PI/2,O.position.set(z*D,l?.42:.28,-2.52),t.add(O)}for(const z of[-1,1]){const O=new Kl(16774368,36,78,.48,.8,1.4);O.position.set(z*.55,.52,u-.15);const q=new Re;q.position.set(z*.9,.05,26),t.add(q),O.target=q,t.add(O),this.pHeadSpots.push(O);const J=new xe(.22,2.5,16,10,1,!0);J.rotateX(-Math.PI/2),J.translate(0,0,8);const nt=new it(J,new At({color:16772818,transparent:!0,opacity:.022,blending:Se,depthWrite:!1,side:Te}));nt.position.set(z*.55,.52,u-.25),t.add(nt)}this.pNitroMat=new At({color:this.customFlameHex,transparent:!0,opacity:.9,blending:Se,depthWrite:!1});const k=new tr(.2,1.7,8);k.rotateX(Math.PI/2),k.translate(0,0,.95);for(const z of[-1,1]){const O=new it(k,this.pNitroMat);O.position.set(z*D,l?.42:.28,-2.57),O.rotation.y=Math.PI,O.visible=!1,t.add(O),this.pFlames.push(O)}}syncPlayer(t,e,i,n,r,a,o,l,c,h,u,f,d=!1,p=0,x=!1){this.playerGroup.position.set(t,e,i),this.tmpQ.setFromAxisAngle(this.up,n),this.tmpQ2.setFromAxisAngle(this.axisZ,r),this.tmpQ.multiply(this.tmpQ2),this.tmpQ2.setFromAxisAngle(this.axisX,a),this.tmpQ.multiply(this.tmpQ2),this.playerGroup.quaternion.copy(this.tmpQ);for(let v=0;v<this.pWheels.length;v++){const _=this.pWheels[v];_.rotation.order="YXZ",_.rotation.y=v<2?l:0,_.rotation.x=o}this.pDiscMat.color.setRGB(c?1.15:.14,c?.38:.07,c?.12:.05),this.pBrakeMat.emissiveIntensity=c?1.5:.55;const g=this.pBrakeGlow.material,m=c?.2:0;if(g.opacity+=(m-g.opacity)*.35,this.pBrakeGlow.visible=g.opacity>.02,this.pHeadMat.emissiveIntensity=1.15,d){const v=.5+.5*Math.sin(u*12);this.pStripMat.color.setRGB(.95,.78*v+.35*(1-v),.2*v+.9*(1-v)),this.pUnderMat.opacity=.26,this.pUnderMat.color.setRGB(.95,.62,.2+.6*(1-v))}else if(x)this.pStripMat.color.setRGB(1,.75,.28),this.pUnderMat.opacity=.22,this.pUnderMat.color.setRGB(1,.72,.25);else{this.pStripMat.color.setHex(this.customNeonHex);const v=.1+.02*Math.sin(u*4)+f*.04;this.pUnderMat.opacity=Math.min(.16,v),this.pUnderMat.color.setHex(this.customNeonHex).lerp(ao,f*.35)}const M=h||d||x||p>0;d||x?this.pNitroMat.color.setHex(16765542):p>0&&!h?this.pNitroMat.color.setHex(16751164):this.pNitroMat.color.setHex(this.customFlameHex);for(const v of this.pFlames)if(v.visible=M,M){const E=(d?1.65:x?1.35:p>0&&!h?1.25:.9)+Math.random()*.5;v.scale.set(E,E,E*(1.1+.4*Math.sin(u*40)))}}buildHeli(t){const e=new Ui,i=new It({color:659228,metalness:.7,roughness:.35,emissive:1054760,emissiveIntensity:.5}),n=new it(new at(2.6,1.8,5.4),i);e.add(n);const r=new it(new at(2,1.2,1.6),i);r.position.set(0,-.1,3.2),e.add(r);const a=new it(new at(.5,.5,4.4),i);a.position.set(0,.2,-4.4),e.add(a);const o=new it(new at(2.7,.18,.5),new At({color:new mt(1.2,.2,.28)}));o.position.set(0,1,0),e.add(o);const l=new it(new at(11,.06,1.1),new At({color:2766160}));l.position.y=1.15,e.add(l);const c=new it(new at(.06,2.2,.3),new At({color:2766160}));c.position.set(.35,.2,-6.5),e.add(c);const h=new Kl(14215423,110,60,.42,.65,1.5);h.position.set(0,-.5,0);const u=new Re;u.position.set(0,-20,0),e.add(u),h.target=u,e.add(h);const f=new tr(6.5,20,16,1,!0);f.translate(0,-10,0);const d=new it(f,new At({color:10469631,transparent:!0,opacity:.06,blending:Se,depthWrite:!1,side:Te}));return d.position.y=-.6,e.add(d),e.visible=!1,t.add(e),{group:e,rotor:l,tailRotor:c,strip:o,spot:h,cone:d}}syncHelis(t,e,i){let n=0,r=!1;for(const a of t){if(!a.active||n>=this.heliUnits.length)continue;const o=this.heliUnits[n++];r=!0,o.group.visible=!0,o.group.position.set(a.x,a.y,a.z),o.group.rotation.y=Math.atan2(o.group.position.x-a.tx,o.group.position.z-a.tz),o.group.rotation.z=Math.sin(e*.9+n)*.06,o.rotor.rotation.y=e*26+n,o.tailRotor.rotation.x=e*30;const l=i?.6+.4*Math.sin(e*2):.5+.5*Math.sin(e*3.6+n*1.7);o.strip.visible=l>.3,o.cone.material.opacity=.05+.02*Math.sin(e*1.4)}for(let a=n;a<this.heliUnits.length;a++)this.heliUnits[a].group.visible=!1;this.heliLightOn=r}buildCheckpoint(t){const e=new Ui,i=new zn(.92,1,48);i.rotateX(-Math.PI/2);const n=new it(i,new At({color:61695,transparent:!0,opacity:.9,blending:Se,depthWrite:!1,side:Te}));n.position.y=.14,e.add(n),this.cpInner=new it(new bc(.55,.035,8,32),new At({color:16765483,transparent:!0,opacity:.85,blending:Se})),this.cpInner.position.y=2.6,e.add(this.cpInner);const r=new xe(.14,.32,120,12,1,!0);r.translate(0,60,0),this.cpBeam=new it(r,new At({color:61695,transparent:!0,opacity:.22,blending:Se,depthWrite:!1,side:Te})),e.add(this.cpBeam),e.visible=!1,t.add(e),this.cpGroup=e}syncCheckpoint(t,e){if(!t||!t.active){this.cpGroup.visible=!1;return}this.cpGroup.visible=!0,this.cpGroup.position.set(t.x,0,t.z);const i=1+.06*Math.sin(e*5);this.cpGroup.scale.set(t.radius*i,1,t.radius*i),this.cpInner.rotation.y=e*2.2,this.cpInner.rotation.x=Math.sin(e*1.4)*.3,this.cpBeam.scale.set(1/Math.max(1,t.radius),1,1/Math.max(1,t.radius))}}class Bx{constructor(t){S(this,"canvas");S(this,"ctx");S(this,"bg");S(this,"view",290);this.canvas=t,this.ctx=t.getContext("2d"),this.bg=document.createElement("canvas"),this.renderBg()}renderBg(){const t=this.canvas.width,e=this.bg.getContext("2d");e.clearRect(0,0,t,t),e.fillStyle="rgba(3,5,10,0.85)",e.fillRect(0,0,t,t)}draw(t,e,i,n,r,a,o,l,c=[],h=[],u=[],f=[],d=[],p=[],x=!0,g=null,m=[],M=[]){const v=this.ctx,_=this.canvas.width,E=_/(this.view*2);v.clearRect(0,0,_,_),v.save(),v.beginPath(),v.arc(_/2,_/2,_/2-2,0,Math.PI*2),v.clip(),x&&(v.save(),v.translate(_/2,_/2),v.rotate(i),v.translate(-_/2,-_/2));const T=D=>_/2-(D-t)*E,b=D=>_/2-(D-e)*E,R=(D,k,z,O,q)=>{const J=T(k),nt=b(O),Rt=(k-D)*E,dt=(O-z)*E;J+Rt<-4||J>_+4||nt+dt<-4||nt>_+4||(v.fillStyle=q,v.fillRect(J,nt,Rt,dt))};R(520,Be,-520,Be,"rgba(18,74,42,0.42)"),R(-Be,-520,-520,Be,"rgba(54,84,58,0.28)"),R(-Be,Be,-Be,-520,"rgba(20,52,82,0.30)"),R(-Be,Be,-Be,-13*N,"rgba(18,86,142,0.52)"),R(-520,520,520,Be,"rgba(72,46,36,0.26)"),R(10.5*N-20,10.5*N+20,-520,Be,"rgba(22,124,184,0.62)"),v.strokeStyle="rgba(0,240,255,0.34)",v.lineWidth=Math.max(2,24*E),v.beginPath();const w=Math.max(-Et,Math.floor((t-this.view)/N)),y=Math.min(Et,Math.ceil((t+this.view)/N)),P=Math.max(-Et,Math.floor((e-this.view)/N)),F=Math.min(Et,Math.ceil((e+this.view)/N));for(let D=w;D<=y;D++)v.moveTo(T(D*N),b(P*N)),v.lineTo(T(D*N),b(F*N));for(let D=P;D<=F;D++)v.moveTo(T(w*N),b(D*N)),v.lineTo(T(y*N),b(D*N));v.stroke();for(const D of M)v.strokeStyle="rgba(255,196,76,0.85)",v.lineWidth=Math.max(3,D.halfW*2*E),v.beginPath(),D.jumpGapX0!==void 0&&D.jumpGapX1!==void 0?(v.moveTo(T(D.x0),b(D.z)),v.lineTo(T(D.jumpGapX0),b(D.z)),v.moveTo(T(D.jumpGapX1),b(D.z)),v.lineTo(T(D.x1),b(D.z))):(v.moveTo(T(D.x0),b(D.z)),v.lineTo(T(D.x1),b(D.z))),v.stroke();for(const D of h){const k=T(D.maxX),z=b(D.maxZ),O=(D.maxX-D.minX)*E,q=(D.maxZ-D.minZ)*E;k+O<0||k>_||z+q<0||z>_||(v.fillStyle="rgba(0,240,255,0.14)",v.fillRect(k,z,O,q),v.strokeStyle="rgba(0,240,255,0.40)",v.lineWidth=1,v.strokeRect(k,z,O,q))}v.strokeStyle="#ffbe42",v.lineWidth=2.4,v.beginPath();for(const D of p){const k=T(D.x),z=b(D.z),O=T(D.x+D.dx*D.len),q=b(D.z+D.dz*D.len);Math.max(k,O)<-10||Math.min(k,O)>_+10||(v.moveTo(k,z),v.lineTo(O,q))}v.stroke();for(const D of f){const k=T(D.x),z=b(D.z);k<-10||k>_+10||z<-10||z>_+10||(v.strokeStyle=D.cooldown<=0?"#00ffb2":"rgba(0,160,120,0.35)",v.lineWidth=2,v.beginPath(),v.moveTo(k-4,z),v.lineTo(k+4,z),v.moveTo(k,z-4),v.lineTo(k,z+4),v.stroke())}for(const D of m){const k=T(D.x),z=b(D.z);k<-10||k>_+10||z<-10||z>_+10||(v.strokeStyle=D.cooldown<=0?"#38d8ff":"rgba(90,140,165,0.35)",v.lineWidth=1.6,v.beginPath(),v.moveTo(k,z-4),v.lineTo(k+3.5,z),v.lineTo(k,z+4),v.lineTo(k-3.5,z),v.closePath(),v.stroke())}for(const D of d){if(!D.active)continue;const k=T(D.x),z=b(D.z),O=D.radius*E;if(k<-O||k>_+O||z<-O||z>_+O)continue;v.fillStyle="rgba(255,43,74,0.28)",v.beginPath(),v.arc(k,z,O,0,Math.PI*2),v.fill(),v.strokeStyle="#ff2b4a",v.lineWidth=1.5,v.stroke();const q=Math.max(.05,D.t/Math.max(.01,D.maxT));v.beginPath(),v.arc(k,z,O*q,0,Math.PI*2),v.stroke()}for(const D of c){if(!D.active||!D.breaker)continue;const k=T(D.x),z=b(D.z);if(k<-10||k>_+10||z<-10||z>_+10)continue;const O=3.6+Math.sin(l*5)*.9;v.fillStyle="#ffb02b",v.beginPath(),v.moveTo(k,z-O),v.lineTo(k+O,z),v.lineTo(k,z+O),v.lineTo(k-O,z),v.closePath(),v.fill(),v.fillStyle="#fff5d6",v.fillRect(k-1,z-1,2,2)}v.strokeStyle="#ff6a2b",v.lineWidth=2.2,v.beginPath();for(const D of u){if(!D.active)continue;const k=T(D.x),z=b(D.z);if(k<-12||k>_+12||z<-12||z>_+12)continue;const O=D.len*.5*E;D.heading===0?(v.moveTo(k,z-O),v.lineTo(k,z+O)):(v.moveTo(k-O,z),v.lineTo(k+O,z))}v.stroke(),v.strokeStyle="rgba(255,160,43,0.4)",v.lineWidth=1.2,v.beginPath();for(const D of n){if(!D.active||D.state!=="DRIVE"||D.hidden||D.role!=="INTERCEPT"&&D.role!=="ROLLBLOCK")continue;const k=T(D.x),z=b(D.z),O=T(D.targetX),q=b(D.targetZ);k<-30||k>_+30||z<-30||z>_+30||(v.moveTo(k,z),v.lineTo(O,q))}v.stroke();for(const D of n){if(!D.active||D.hidden||D.state==="GONE")continue;const k=T(D.x),z=b(D.z);if(k<-10||k>_+10||z<-10||z>_+10)continue;if(D.state==="WRECK"){v.fillStyle="rgba(90,90,100,0.5)",v.fillRect(k-2,z-2,4,4);continue}if(D.role==="RHINO"){v.fillStyle="#ff6a1f",v.fillRect(k-3,z-3,6,6);continue}if(D.type==="SUPER"){v.fillStyle="#ffd22b",v.beginPath(),v.arc(k,z,3.1,0,Math.PI*2),v.fill();continue}const O=Math.sin(l*8+D.flashPhase)>0;v.fillStyle=O?"#ff2b4a":"#2b6bff",v.beginPath(),v.arc(k,z,2.6,0,Math.PI*2),v.fill()}v.fillStyle="#ff5560";for(const D of a){if(!D.active)continue;const k=T(D.x),z=b(D.z);v.fillRect(k-1.5,z-1.5,3,3)}for(const D of r){if(!D.active)continue;const k=T(D.x),z=b(D.z);v.fillStyle="#ff2bd6",v.beginPath(),v.moveTo(k,z-5),v.lineTo(k+4.5,z+3.5),v.lineTo(k-4.5,z+3.5),v.closePath(),v.fill()}if(g&&g.active){let D=T(g.x),k=b(g.z);const z=D-_/2,O=k-_/2,q=Math.hypot(z,O),J=_/2-9;q>J&&(D=_/2+z/q*J,k=_/2+O/q*J);const nt=5.5+Math.sin(l*6)*1.4;v.strokeStyle="#ffd22b",v.lineWidth=2,v.beginPath(),v.arc(D,k,nt,0,Math.PI*2),v.stroke(),v.fillStyle="#00f0ff",v.beginPath(),v.arc(D,k,3.2,0,Math.PI*2),v.fill()}x&&v.restore();const B=_/2,W=_/2;v.save(),v.translate(B,W),v.rotate(x?0:-i),v.fillStyle="#00f0ff",v.shadowColor="#00f0ff",v.shadowBlur=6,v.beginPath(),v.moveTo(0,-7),v.lineTo(5,6),v.lineTo(0,3),v.lineTo(-5,6),v.closePath(),v.fill(),v.restore(),v.restore(),v.strokeStyle="rgba(0,240,255,0.5)",v.lineWidth=1.5,v.beginPath(),v.arc(_/2,_/2,_/2-1,0,Math.PI*2),v.stroke()}}class Hx{constructor(){S(this,"x",0);S(this,"z",0);S(this,"y",0);S(this,"vx",0);S(this,"vz",0);S(this,"vy",0);S(this,"airborne",!1);S(this,"heading",0);S(this,"speed",0);S(this,"vF",0);S(this,"vL",0);S(this,"slip",0);S(this,"offroad",!1);S(this,"spinT",0);S(this,"pitSide",0);S(this,"tireShredT",0);S(this,"revivalArmorT",0);S(this,"wasOnRamp",!1);S(this,"jumpLaunchEvent",!1);S(this,"adrenaline",0);S(this,"overdriveT",0);S(this,"empCd",0);S(this,"gearShiftEvent",0);S(this,"prevGear",1);S(this,"driftAngle",0);S(this,"drifting",!1);S(this,"driftT",0);S(this,"driftMeters",0);S(this,"driftNitroPool",0);S(this,"driftCharge",0);S(this,"driftBoostT",0);S(this,"driftBoostEvent",!1);S(this,"nitroKickT",0);S(this,"slipstreaming",!1);S(this,"grip",be.grip);S(this,"steerSmooth",0);S(this,"prevHandbrake",0);S(this,"prevNitroIn",0);S(this,"health",be.health);S(this,"maxHealth",be.health);S(this,"mass",be.mass);S(this,"nitro",be.nitroMax);S(this,"r",be.r);S(this,"carId","vex01");S(this,"topMul",1);S(this,"accelMul",1);S(this,"driftNitroMul",1);S(this,"driftGripMul",1);S(this,"empCdMul",1);S(this,"adrenalineMul",1);S(this,"enginePitch",1);S(this,"nitroActive",!1);S(this,"braking",!1);S(this,"reversing",!1);S(this,"gear",1);S(this,"rpm",0);S(this,"wheelSpin",0);S(this,"steerAngle",0);S(this,"roll",0);S(this,"pitch",0);S(this,"distance",0);S(this,"maxSpeedSeen",0);S(this,"inThrottle",0);S(this,"inBrake",0);S(this,"inSteer",0);S(this,"inHandbrake",0);S(this,"inNitro",0);S(this,"landedHard",!1);S(this,"sinceHit",0)}reset(t,e,i){this.x=t,this.z=e,this.y=0,this.vx=0,this.vz=0,this.vy=0,this.airborne=!1,this.heading=i,this.speed=this.vF=this.vL=0,this.slip=0,this.driftAngle=0,this.drifting=!1,this.driftT=0,this.driftMeters=0,this.driftNitroPool=0,this.driftCharge=0,this.driftBoostT=0,this.driftBoostEvent=!1,this.nitroKickT=0,this.slipstreaming=!1,this.grip=be.grip,this.steerSmooth=0,this.prevHandbrake=0,this.prevNitroIn=0,this.spinT=0,this.pitSide=0,this.tireShredT=0,this.revivalArmorT=0,this.wasOnRamp=!1,this.jumpLaunchEvent=!1,this.health=this.maxHealth,this.nitro=be.nitroMax,this.nitroActive=!1,this.gear=1,this.rpm=0,this.prevGear=1,this.gearShiftEvent=0,this.adrenaline=0,this.overdriveT=0,this.empCd=0,this.distance=0,this.maxSpeedSeen=0,this.sinceHit=0,this.landedHard=!1,this.braking=!1,this.reversing=!1,this.roll=this.pitch=0}applyCarSpec(t){this.carId=t.id,this.maxHealth=t.maxHealth,this.health=t.maxHealth,this.mass=t.mass,this.topMul=t.topMul,this.accelMul=t.accelMul,this.driftNitroMul=t.driftNitroMul,this.driftGripMul=t.driftGripMul,this.empCdMul=t.empCdMul,this.adrenalineMul=t.adrenalineMul,this.enginePitch=t.enginePitch}get wrecked(){return this.health<=0}get overdriveActive(){return this.overdriveT>0&&this.health>0}addAdrenaline(t){this.overdriveActive||t<=0||(this.adrenaline=xt(this.adrenaline+t*this.adrenalineMul,0,100))}applyDamage(t){t<=0||this.revivalArmorT>0||(this.overdriveActive&&(t*=ii.selfDmgMul),t>=1&&(this.sinceHit=0),this.health=Math.max(0,this.health-t))}applyPitSpin(t,e){this.revivalArmorT>0||this.overdriveActive||(this.spinT=Pi.playerSpinTime,this.pitSide=t,this.heading=ne(this.heading+t*xt(Pi.playerYawKick+e*.012,.4,1.35)),this.vL-=t*xt(2.5+e*.22,3,9),this.grip=Math.min(this.grip,be.grip*.22))}update(t,e){const i=be;this.landedHard=!1,this.driftBoostEvent=!1,this.jumpLaunchEvent=!1;const n=Math.sin(this.heading),r=Math.cos(this.heading),a=r,o=-n;this.vF=this.vx*n+this.vz*r,this.vL=this.vx*a+this.vz*o,this.speed=Math.hypot(this.vx,this.vz),this.reversing=this.vF<-.5&&this.inThrottle<=0,this.braking=this.inBrake>0&&this.vF>1&&!this.airborne,this.offroad=!e.isOnRoad(this.x,this.z)&&!this.airborne;const l=this.health<this.maxHealth*.25,c=this.overdriveActive,h=c||this.revivalArmorT>0?1:l?.65:this.tireShredT>0?$s.topMul:1;this.spinT=Math.max(0,this.spinT-t),this.tireShredT=Math.max(0,this.tireShredT-t),this.revivalArmorT=Math.max(0,this.revivalArmorT-t),this.overdriveT=Math.max(0,this.overdriveT-t),this.empCd=Math.max(0,this.empCd-t),this.driftBoostT=Math.max(0,this.driftBoostT-t),this.nitroKickT=Math.max(0,this.nitroKickT-t),this.sinceHit+=t;const u=this.maxHealth*.6;this.sinceHit>5&&this.health>0&&this.health<u&&(this.health=Math.min(u,this.health+2.2*t)),this.nitroActive=!c&&this.inNitro>.5&&this.nitro>0&&(!this.reversing||this.inThrottle>0)&&this.health>0,this.nitroActive?(this.prevNitroIn<=.5&&this.nitro>10&&!this.airborne&&(this.nitroKickT=.25,this.vx+=n*6,this.vz+=r*6,this.vF=this.vx*n+this.vz*r),this.nitro=Math.max(0,this.nitro-i.nitroDrain*t)):this.nitro=Math.min(i.nitroMax,this.nitro+i.nitroRegen*t),this.prevNitroIn=this.nitroActive?1:0;const f=Math.max(c?ii.topSpeed:this.nitroActive?98:76,this.driftBoostT>0?92:0)*this.topMul*h,d=(c?ii.accel:this.nitroActive?i.nitroAccel:i.accel)*this.accelMul,p=c?ii.drag:this.nitroActive?i.nitroDrag:i.drag,x=this.offroad?.72:1;if(this.airborne)this.vF*=1-.015*t;else{if(this.inThrottle>0||c||this.nitroActive){const St=c||this.nitroActive?Math.max(.9,this.inThrottle):this.inThrottle;if(this.vF<0)this.vF+=(i.brake+d*1.45)*St*t;else{const L=this.vF<28?1+(1-he(this.vF/28))*.45:1;this.vF+=d*L*St*x*t,this.drifting&&(this.vF+=i.accel*this.accelMul*.3*St*t),this.slipstreaming&&(this.vF+=9*t,this.nitro=Math.min(i.nitroMax,this.nitro+12*t))}}this.driftBoostT>0&&(this.vF+=18*t),this.inBrake>0&&this.inThrottle<=0?this.vF>.5?this.vF-=i.brake*this.inBrake*t:(this.vF-=i.reverseAccel*this.inBrake*t,this.vF=Math.max(this.vF,-18)):this.inBrake>0&&this.vF>.5&&(this.vF-=i.brake*.75*this.inBrake*t);const rt=this.drifting?.62:1,qt=p*this.vF*Math.abs(this.vF)*rt+i.rolling*(this.offroad?i.offroadDrag:1)*Math.sign(this.vF)*rt;this.vF-=qt*t,Math.abs(this.vF)<.4&&this.inThrottle===0&&!c&&!this.nitroActive&&(this.vF=0)}this.vF=xt(this.vF,-18,f);const g=xt(this.inSteer,-1,1),m=Math.abs(g)>Math.abs(this.steerSmooth)?10.5:15;this.steerSmooth+=xt(g-this.steerSmooth,-m*t,m*t);const M=this.steerSmooth,v=Math.abs(this.vL),_=Math.abs(this.vF),E=he(v/12),b=1+(this.inHandbrake>.5?.5:0)+E*i.driftYawBoost,R=3.25/(1+_*.022),y=this.inThrottle>0||this.inBrake>0||this.nitroActive||c?Math.max(.88,xt(_/3,0,1)):xt(_/3,0,1),P=this.vF<-.35&&this.inThrottle<=0&&!this.nitroActive?-1:1;let F=0;if(this.airborne?F=-M*.85:F=-M*R*b*y*P,this.inHandbrake>.5&&this.prevHandbrake<=.5&&this.vF>9&&Math.abs(M)>.15&&!this.airborne){const rt=xt(.08+this.vF*.0018,.08,.15)*(i.kickGain/.14);this.heading=ne(this.heading-Math.sign(M)*rt),this.grip=Math.min(this.grip,i.driftGrip*.85)}this.prevHandbrake=this.inHandbrake,this.heading=ne(this.heading+F*t);const B=this.drifting?.42:xt(.5-_*.007,.14,.5);this.steerAngle=-M*B;const W=Math.sin(this.heading),D=Math.cos(this.heading),k=D,z=-W,O=this.vF;let q=n*O+a*this.vL,J=r*O+o*this.vL;this.vF=q*W+J*D,this.vL=q*k+J*z,this.inHandbrake>.5&&this.vF>7&&!this.airborne&&(this.vF*=1-i.driftScrub*t),this.vF=xt(this.vF,-18,f);const nt=Math.abs(this.vL),Rt=this.inThrottle>.5&&Math.abs(M)>.42&&this.vF>20&&!this.airborne;let dt=i.grip;if(this.inHandbrake>.5?dt=i.driftGrip*this.driftGripMul:Rt&&(dt=Math.min(dt,i.grip*i.powerSlideGrip*this.driftGripMul)),this.inBrake>.5&&this.vF>12&&!this.airborne&&(dt=Math.min(dt,i.grip*i.brakeGrip)),this.drifting&&(dt=Math.min(dt,i.driftHoldGrip*this.driftGripMul)),this.offroad&&(dt=Math.min(dt,i.offroadGrip)),this.airborne&&(dt=Math.min(dt,.4)),this.spinT>0){const rt=this.steerSmooth*this.pitSide>.12;dt=Math.min(dt,i.grip*(rt?.42:.2)),rt&&(this.spinT-=t*Pi.counterAssist)}this.tireShredT>0&&(dt=Math.min(dt,i.grip*$s.gripMul)),!this.drifting&&nt>i.driftEnter&&this.speed>9&&this.vF>4&&(this.drifting=!0);const Y=this.drifting;this.drifting&&(nt<2.8||this.speed<7||this.vF<2)&&(this.drifting=!1);const Q=dt<this.grip?i.gripBreakRate:i.gripRecoverRate;this.grip+=(dt-this.grip)*Math.min(1,Q*t);const ft=Math.exp(-this.grip*t);this.vL*=ft;const lt=Math.max(4.5,Math.abs(this.vF)*.72);if(this.vL=xt(this.vL,-lt,lt),this.vx=W*this.vF+k*this.vL,this.vz=D*this.vF+z*this.vL,this.speed=Math.hypot(this.vx,this.vz),this.driftAngle=this.speed>4&&this.vF>1?Math.atan2(this.vL,Math.abs(this.vF)+2):0,!this.airborne&&this.vF>5&&this.speed>7){const rt=Math.abs(this.driftAngle);if(rt>.65){const qt=Math.atan2(this.vx,this.vz),St=ne(qt-this.heading)*he((rt-.65)/.55);this.heading=ne(this.heading+xt(St,-1.2,1.2)*1.15*t),this.vL*=Math.exp(-1.1*t);const L=Math.sin(this.heading),A=Math.cos(this.heading),X=A,j=-L;this.vx=L*this.vF+X*this.vL,this.vz=A*this.vF+j*this.vL}}if(this.drifting&&this.speed>14&&!this.airborne){this.driftT+=t;const rt=Math.abs(this.driftAngle);this.driftMeters+=this.speed*t*(.5+he(rt/.6)),this.driftNitroPool+=i.driftNitroRate*this.driftNitroMul*t*(.35+he(rt/.5)),this.driftCharge=he(this.driftCharge+t*.82*(.65+he(rt/.55)*.65))}else if(this.driftT=0,Y&&!this.drifting&&this.driftCharge>=.45&&this.vF>14&&!this.airborne){this.driftBoostT=.75+this.driftCharge*.65;const rt=Math.max(f,92*this.topMul*h);this.vF=Math.min(rt,this.vF+10+this.driftCharge*6),this.vx=W*this.vF+k*this.vL,this.vz=D*this.vF+z*this.vL,this.driftBoostEvent=!0,this.driftCharge=0}else!this.drifting&&this.driftCharge>0&&(this.driftCharge=Math.max(0,this.driftCharge-t*1.4));const Ot=e.groundInfoAt?e.groundInfoAt(this.x,this.z,this.y):{h:e.groundHeightAt(this.x,this.z,this.y),isRamp:!1},Xt=Ot.h;if(!this.airborne){const rt=this.y;this.y=Xt,rt>.85&&Xt<rt-.45&&(this.wasOnRamp||rt>4)&&this.vF>10&&(this.airborne=!0,this.y=rt,this.vy=xt(this.vF*.28,9,25),this.jumpLaunchEvent=!0),this.wasOnRamp=Ot.isRamp}if(this.airborne){const rt=this.vy>0?17.5:22;this.vy-=rt*t,this.y+=this.vy*t,this.y<=Xt&&(this.y=Xt,this.landedHard=this.vy<-10,this.airborne=!1,this.wasOnRamp=Ot.isRamp,this.vy=0,this.vF*=.98)}this.speed=Math.hypot(this.vx,this.vz),this.slip=he(Math.abs(this.driftAngle)/.85),this.distance+=this.speed*t,this.maxSpeedSeen=Math.max(this.maxSpeedSeen,this.speed);const Gt=[0,14,28,43,59,75,92,118];let jt=1;for(let rt=1;rt<Gt.length;rt++){if(this.vF>=Gt[rt-1]&&this.vF<Gt[rt]){jt=rt;break}jt=7}this.gear=this.reversing?0:jt,this.gearShiftEvent=this.gear>this.prevGear&&this.gear>1?1:this.gear<this.prevGear&&this.prevGear>2&&this.vF>12?-1:0,this.prevGear=this.gear;const st=Gt[this.gear===0?0:this.gear-1],pt=Gt[this.gear===0?1:this.gear];this.rpm=xt((this.vF-st)/Math.max(1,pt-st),0,1),this.wheelSpin+=(this.vF/.46+(this.drifting?9:0))*t;const U=xt(-this.vL*.015,-.18,.18),Nt=xt(U-M*xt(this.vF/40,0,1)*.08,-.22,.22),ht=this.inBrake>0&&this.vF>4?.065:this.inThrottle>0&&(this.nitroActive||this.driftBoostT>0||this.vF<30)?-.048:this.inThrottle>0?-.028:0,Ct=xt(ht+(this.airborne?xt(this.vy*.012,-.16,.22):0),-.2,.2);this.roll+=(Nt-this.roll)*Math.min(1,8*t),this.pitch+=(Ct-this.pitch)*Math.min(1,6*t),this.x+=this.vx*t,this.z+=this.vz*t}}const Gx=36,ah=54,Vx=150,oo=[],co=[];function Wx(s,t,e){if(s.state==="GONE")return;if(s.state==="WRECK"){s.vx*=Math.exp(-2.4*t),s.vz*=Math.exp(-2.4*t),s.heading+=s.wreckSpin*t,s.wreckSpin*=Math.exp(-1.5*t),s.x+=s.vx*t,s.z+=s.vz*t,s.stateT-=t,s.stateT<=0&&(s.state="GONE");return}const i=Math.sin(s.heading),n=Math.cos(s.heading),r=n,a=-i;let o=s.vx*i+s.vz*n,l=s.vx*r+s.vz*a;if(s.state==="STAGGER"){s.stateT-=t;const h=Math.hypot(s.vx,s.vz)>3?oi(s.vx,s.vz):s.heading,u=ne(h-s.heading);s.heading=ne(s.heading+xt(u,-1,1)*(.9+s.skill)*t),o*=Math.exp(-1.6*t),l*=Math.exp(-1.1*t),(s.stateT<=0||Math.abs(u)<.35&&Math.abs(o)>2)&&(s.state="DRIVE")}else if(s.state==="SPAWN")s.stateT-=t,o+=s.accel*1.4*t,s.stateT<=0&&(s.state="DRIVE");else{const h=ne(s.targetHeading-s.heading),u=Math.abs(h)>.45&&o>16,f=s.recoilT>0?1.5:u?2.6-s.skill*.7:5.2;if(l*=Math.exp(-f*t),s.blocked)o*=Math.exp(-6*t);else{const x=s.desiredSpeed-o;x>0?o+=Math.min(s.accel*t,x):o-=Math.min(gn[s.type].accel*2.2*t,-x),o=xt(o,-7,s.top)}const d=s.turn*xt(1.9/(1+Math.abs(o)*.055),.55,1.9),p=s.role==="PIT"&&s.pitPhase==="EXECUTE"?1.35:1;s.heading=ne(s.heading+xt(h,-d*t*p,d*t*p)),u&&(o*=Math.exp(-.22*t))}s.speed=o,s.vx=i*o+r*l,s.vz=n*o+a*l,s.x+=s.vx*t,s.z+=s.vz*t;const c=e.groundHeightAt(s.x,s.z,s.y);s.y=c<s.y?Math.max(c,s.y-24*t):c,s.hitCd-=t,s.pitT-=t,s.ramT-=t,s.holdOffT=Math.max(0,s.holdOffT-t),s.recoilT=Math.max(0,s.recoilT-t),s.lastPlayerHitT=Math.max(0,s.lastPlayerHitT-t),s.empLockCd=Math.max(0,s.empLockCd-t),s.health<s.maxHealth*.35&&(s.smokeT-=t,s.smokeT<=0&&(s.smokeT=.12,s.smokeEmit=!0))}function Xx(s,t,e){if(s.state==="GONE"||s.state==="WRECK"||s.state==="STAGGER")return;const{player:i,city:n,graph:r}=t;if(s.role==="PATROL"){if(s.pathT-=t.dt,s.pathT<=0||s.wpReached){const d=r.randomNode();s.targetX=r.nodeX(d),s.targetZ=r.nodeZ(d),s.pathT=4,s.wpReached=!1}ti(s,s.targetX,s.targetZ),lh(s,t,!1);return}if(s.role==="BLOCK"){if(s.hidden)if(Yt(s.x,s.z,i.x,i.z)<85)s.hidden=!1,s.role="INTERCEPT",s.desiredSpeed=s.top;else{s.desiredSpeed=0;return}const d=Yt(s.x,s.z,i.x,i.z),p=Math.sin(i.heading),x=Math.cos(i.heading),m=(s.x-i.x)*p+(s.z-i.z)*x<-14&&d<120,M=s.health<s.maxHealth*.95,v=d<16&&i.speed<8;if(!m&&!M&&!v){s.targetHeading=s.blockHeading,s.desiredSpeed=0,s.blocked=!0;return}s.blocked=!1,s.role="CHASE",s.laneOffset=Ki(s.id);return}const a=Yt(s.x,s.z,i.x,i.z),o=Math.sin(i.heading),l=Math.cos(i.heading),c=l,h=-o;let u=!1,f=!1;if(s.recoilT>0){const d=oi(s.x-i.x,s.z-i.z);s.targetHeading=ne(i.heading+ne(d-i.heading)*.55),s.desiredSpeed=xt(i.speed*.82,6,s.top*.78),s.pathT=.2,oh(s,t),ch(s,n);return}if(s.role==="ROLLBLOCK")if((s.x-i.x)*o+(s.z-i.z)*l<-9||a>360)s.role="CHASE",s.laneOffset=Ki(s.id);else{const p=a<qe.squeezeDist;p?s.wallT+=t.dt:s.wallT=Math.max(0,s.wallT-t.dt);const x=Math.max(10,Math.min(s.wallLead,a+34)),g=i.x+o*x+c*s.wallLane,m=i.z+l*x+h*s.wallLane;ti(s,g,m);const M=xt(i.speed*(p?qe.squeezeMul:qe.speedMul),6,s.top*.82);s.desiredSpeed=Math.max(M,i.speed*.3),s.pathT=.2,u=!0}else if(s.role==="RHINO")if((s.x-i.x)*o+(s.z-i.z)*l<-14||a>360)s.role="RAM",s.ramT=gs.burstTime;else{const p=xt(a/80,.05,.65),x=i.x+i.vx*p,g=i.z+i.vz*p;ti(s,x,g),s.desiredSpeed=Math.max(s.top,Ai.chargeSpeed),s.pathT=.1,u=!0,f=!0}else if(s.role==="PIT")qx(s,t,a),s.pitPhase==="EXECUTE"&&(u=!0,f=!0);else if(s.role==="PINCER")if(a>95||i.speed<xn.triggerSpeed)s.role="CHASE",s.laneOffset=Ki(s.id);else{const d=s.pincerSide>=0?1:-1,p=(s.x-i.x)*o+(s.z-i.z)*l,x=Math.abs(p)<8,g=x?sc.squeezeOffset:sc.flankOffset,m=i.x+o*2.4+c*d*g+i.vx*.22,M=i.z+l*2.4+h*d*g+i.vz*.22;ti(s,m,M),x&&a<12&&(s.targetHeading=ne(i.heading-d*.14)),s.desiredSpeed=xt(i.speed+(p<1.5?7.5:1.5),12,s.top),s.pathT=.1,u=!0,f=!0}else if(s.role==="BOX")if(i.speed>xn.escapeSpeed||a>90)s.role="CHASE",s.laneOffset=Ki(s.id);else{let d,p;if(s.boxSlot===0)d=i.x+o*6+i.vx*.2,p=i.z+l*6+i.vz*.2;else if(s.boxSlot===1)d=i.x-o*6,p=i.z-l*6;else if(s.boxSlot===2||s.boxSlot===3){const g=s.boxSlot===2?1:-1;d=i.x+c*g*4.6+i.vx*.15,p=i.z+h*g*4.6+i.vz*.15}else{const g=xt(a-3.5,xn.ringMin,xn.ringStart),m=Math.sin(s.slotAngle),M=Math.cos(s.slotAngle);d=i.x+m*g+i.vx*.2,p=i.z+M*g+i.vz*.2}ti(s,d,p);const x=oi(i.x-s.x,i.z-s.z);a<13&&(s.targetHeading=ne(s.targetHeading+ne(x-s.targetHeading)*.55)),s.desiredSpeed=xt(i.speed+3.2,3,18)*(1+s.skill*.1),s.pathT=.1,u=!0,f=!0}else if(s.role==="RAM")if(a>260||i.speed>s.top+12)s.role="CHASE",s.laneOffset=Ki(s.id);else{s.ramT<=-3.5&&(s.ramT=gs.burstTime);const d=s.ramT>0,p=s.id%2===0?1:-1;if(d){const x=xt(a/Math.max(12,s.top),.05,1.1),g=i.x+i.vx*x*.35-o*1.2+c*p*.9,m=i.z+i.vz*x*.35-l*1.2+h*p*.9;ti(s,g,m),s.desiredSpeed=s.top}else{const x=i.x-o*14+c*p*5.2,g=i.z-l*14+h*p*5.2;ti(s,x,g),s.desiredSpeed=xt(i.speed*.9,6,s.top*.85)}s.pathT=.1,d&&a<16&&(f=!0)}else if(s.role==="INTERCEPT"&&a<ah*3.2){let d=i.x,p=i.z;if(t.blind&&a>60)d=t.lx,p=t.lz,ti(s,d,p),s.desiredSpeed=s.top,s.pathT=.35;else{for(let m=0;m<2;m++){const M=Yt(s.x,s.z,d,p),v=Math.max(6,s.top-i.speed*.4),_=xt(M/v,.1,3.2);d=i.x+i.vx*_,p=i.z+i.vz*_}ti(s,d,p),s.desiredSpeed=s.top*(1+t.aggro*.06);const x=(s.x-i.x)*o+(s.z-i.z)*l,g=(s.x-i.x)*c+(s.z-i.z)*h;t.heat>=2&&x>.5&&x<18&&Math.abs(g)<3.8&&i.speed>14?(s.desiredSpeed=Math.max(6,i.speed*.45),s.pathT=.1):s.pathT=.35,t.heat>=2&&a<Gx&&Math.abs(ne(s.heading-i.heading))<.8&&i.speed>8&&(s.role="RAM",s.ramT=gs.burstTime)}}else if(s.holdOffT>0&&a<Zi.ringRadius+12){const d=s.id*2.399963,p=i.x+Math.sin(d)*Zi.ringRadius,x=i.z+Math.cos(d)*Zi.ringRadius;ti(s,p,x),s.desiredSpeed=xt(Yt(s.x,s.z,p,x)*.8,2,Math.max(10,i.speed+2)),s.pathT=.3}else if(s.laneT-=t.dt,s.laneT<=0&&(s.laneT=tt(4,9),s.laneOffset=Ki(s.id)),i.speed<8)ti(s,i.x+c*s.laneOffset*.5,i.z+h*s.laneOffset*.5),s.desiredSpeed=xt(a*.6,3,14),s.pathT=.2;else{const d=t.blind&&a>60,p=d?t.lx:i.x,x=d?t.lz:i.z,g=d?0:i.vx,m=d?0:i.vz,M=xt(a*.55,9,30),v=xt(M/Math.max(10,i.speed+8),.2,1.4),_=p+g*v+c*s.laneOffset,E=x+m*v+h*s.laneOffset;if(s.targetX=_,s.targetZ=E,a<ah){ti(s,_,E);let T=1;a>200?T=1.22:a>120?T=1.1:a<18&&(T=.98);const b=i.speed*T+(a-M)*.25;s.desiredSpeed=xt(b,0,s.top)*(1+t.aggro*.05),s.pathT=.4}else lh(s,t,!0,_,E);a<55&&s.speed>i.speed*.9&&i.speed>6&&(s.type==="INTERCEPTOR"||s.type==="SUPER"||s.skill>.55)&&(s.laneOffset=Ki(s.id+Math.floor(t.time)))}if(s.state==="DRIVE"&&Math.abs(s.speed)<1.6&&!s.blocked?(s.stuckT+=s.thinkInterval,s.stuckT>1.2&&(s.revT=.8,s.stuckT=0,s.pathT=0)):s.state==="DRIVE"&&(s.stuckT=0),s.revT>0){s.revT-=s.thinkInterval,s.desiredSpeed=-6,s.targetHeading=ne(s.targetHeading+.6);return}if(!u){const d=Math.abs(ne(s.targetHeading-s.heading));if(d>.5&&Math.abs(s.speed)>14){const p=Yt(s.x,s.z,s.targetX,s.targetZ),x=he(1-p/40);s.desiredSpeed*=1-.55*he((d-.5)/1.1)*(.45+.55*x)}}f||oh(s,t),(s.role==="CHASE"||s.role==="INTERCEPT"||s.role==="RAM"&&s.ramT<=0)&&Yx(s,i,a),ch(s,n)}function qx(s,t,e){const i=t.player,n=Math.sin(i.heading),r=Math.cos(i.heading),a=r,o=-n,l=s.pitSide;if(e>Vx||s.pitT<-3){s.role="CHASE",s.laneOffset=Ki(s.id),s.pitT=Math.min(s.pitT,-7.5+tt(0,2));return}const c=(s.x-i.x)*n+(s.z-i.z)*r,h=(s.x-i.x)*a+(s.z-i.z)*o,u=Math.abs(h-Pi.sideOffset*l);if(s.pitPhase==="APPROACH"){const f=i.x-n*5+a*l*(Pi.sideOffset+2.2)+i.vx*.25,d=i.z-r*5+o*l*(Pi.sideOffset+2.2)+i.vz*.25;ti(s,f,d),s.desiredSpeed=xt(i.speed+Math.max(3,i.speed*.22),8,s.top),e<22&&u<3.4&&(s.pitPhase="ALIGN")}else if(s.pitPhase==="ALIGN"){const f=i.x+a*l*Pi.sideOffset-n*.9,d=i.z+o*l*Pi.sideOffset-r*.9;ti(s,f,d),Yt(s.x,s.z,f,d)<6&&(s.targetHeading=ne(i.heading+ne(s.targetHeading-i.heading)*.3)),s.desiredSpeed=xt(i.speed+.8,6,s.top);const p=u<Pi.alignWindow&&Math.abs(c+1.4)<3.2,x=Math.abs(s.speed-i.speed)<6,g=Math.abs(ne(s.heading-i.heading))<.85;p&&x&&g&&i.speed>9?(s.pitPhase="EXECUTE",s.pitT=.75):e>30&&(s.pitPhase="APPROACH")}else s.pitPhase==="EXECUTE"&&(s.targetHeading=ne(i.heading-l*.95),s.desiredSpeed=xt(i.speed+Pi.executeSpeedBoost,8,s.top),s.pitT<=0&&(s.pitPhase="DONE",s.role="CHASE",s.laneOffset=Ki(s.id),s.pitT=-7.5))}function Ki(s){const t=s*2654435761%1e3/1e3;return(Math.floor(t*3)-1)*3.4}function ti(s,t,e){s.targetHeading=oi(t-s.x,e-s.z),s.targetX=t,s.targetZ=e}function oh(s,t){if(Math.abs(s.speed)<4.5)return;co.length=0;const e=t.neighbors(s.x,s.z,16,co);if(e===0)return;const i=Math.sin(s.heading),n=Math.cos(s.heading);let r=0,a=0;for(let o=0;o<e;o++){const l=co[o],c=l.x-s.x,h=l.z-s.z,u=Math.hypot(c,h)||1,f=(c*i+h*n)/u;if(f<.2)continue;const p=c*n-h*i>0?-1:1,x=he(f)*(1-he(u/16))*he(1.6-u/10);r+=p*x,f>.75&&u<s.r+l.r+2.5&&a++}r!==0&&(s.targetHeading=ne(s.targetHeading+xt(r,-.6,.6)*.55)),a>0&&(s.desiredSpeed*=1-.18*a,a>1&&(s.pathT=0))}function Yx(s,t,e){const i=s.r+t.r+3.4;if(t.speed<=5||e>=i)return;const n=oi(s.x-t.x,s.z-t.z),r=ne(n-s.targetHeading),a=he((i-e)/3.4);s.targetHeading=ne(s.targetHeading+xt(r,-1.1,1.1)*.45*a),s.desiredSpeed=Math.min(s.desiredSpeed,t.speed*.92)}function ch(s,t){const e=Math.abs(s.speed);if(e<10)return;const i=xt(6+e*.42,6,26),n=s.heading;let r=0,a=0;for(const o of[-.32,0,.32]){const l=n+o,c=s.x+Math.sin(l)*i,h=s.z+Math.cos(l)*i;if(t.resolveCircle(c,h,1.8,oo),oo.length>0){const u=oo[0],f=oi(u.nx,u.nz),d=o===0?1.6:1;a+=ne(f-n)*d,r=Math.max(r,d)}}r>0&&(s.targetHeading=ne(s.targetHeading+xt(a,-1.1,1.1)*.4),r>1.2&&(s.desiredSpeed*=.72))}function lh(s,t,e,i,n){const{graph:r,player:a}=t;s.pathT-=s.thinkInterval;const o=i!==void 0&&n!==void 0;if(s.pathT<=0){s.pathT=.4+Math.random()*.25;const f=r.nearestNode(s.x,s.z),d=o?i:a.x,p=o?n:a.z,x=r.nextHop(f,d,p);x?(s.wpX=x.x,s.wpZ=x.z,s.wpReached=!1):(s.wpX=d,s.wpZ=p,s.wpReached=!0)}!s.wpReached&&Yt(s.x,s.z,s.wpX,s.wpZ)<15&&(s.pathT=0),ti(s,s.wpX,s.wpZ);const l=oi(s.wpX-s.x,s.wpZ-s.z),c=Yt(s.x,s.z,s.wpX,s.wpZ);let h=0;if(c<42){const f=oi((o?i:a.x)-s.wpX,(o?n:a.z)-s.wpZ);h=Math.abs(ne(f-l))}const u=Math.max(h,Math.abs(ne(s.targetHeading-s.heading)));s.desiredSpeed=s.top*(e?1:.6)*(u>.55&&c<60?he(1-(u-.55)*.55)*.75+.25:1)}const Kx=8;class Zx{constructor(t,e){S(this,"police",[]);S(this,"helis",[]);S(this,"drones",[]);S(this,"spikes",[]);S(this,"strikes",[]);S(this,"events",[]);S(this,"activeEmpBeams",[]);S(this,"heat",1);S(this,"heatName","PURSUIT");S(this,"targetCount",15);S(this,"aggro",0);S(this,"lead",.6);S(this,"waveT",10);S(this,"roadblockT",20);S(this,"ambushT",26);S(this,"droneT",4);S(this,"trickleT",1);S(this,"biasT",0);S(this,"tacticsT",.8);S(this,"spikeT",16);S(this,"chatterT",12);S(this,"boxT",0);S(this,"boxing",!1);S(this,"rollingT",qe.firstT);S(this,"rhinoT",Ai.firstT);S(this,"apexSpawned",!1);S(this,"strikeT",8);S(this,"heliSwoopT",18);S(this,"heliSwoopActiveT",0);S(this,"headingBuckets",new Array(8).fill(.01));S(this,"routeMem",new Map);S(this,"blind",!1);S(this,"blindT",0);S(this,"lastKnownX",0);S(this,"lastKnownZ",0);S(this,"noSightT",0);S(this,"lostT",0);S(this,"pinnedT",0);S(this,"holdOffT",0);S(this,"nextId",1);S(this,"freeEnts",[]);S(this,"meshes");S(this,"fx");S(this,"thinkFrame",0);S(this,"neighborHash",new sr(22));S(this,"neighborScratch",[]);S(this,"stats",{activeCount:0,wreckedCount:0,maxSimultaneous:0,totalWrecked:0,boxesEscaped:0,routesLearned:0,blindTime:0,evades:0,breakers:0});S(this,"ctxCache",null);this.meshes=t,this.fx=e}reset(){for(const t of this.police)t.active&&(t.state="GONE",t.active=!1,this.meshes.freeSlot(t.type,t.slot));this.police.length=0,this.freeEnts.length=0;for(const t of this.helis)t.active=!1;for(const t of this.drones)t.active=!1;for(const t of this.spikes)t.active=!1,this.meshes.freeSpikeSlot(t.mesh);this.spikes.length=0,this.strikes.length=0,this.heat=1,this.heatName=Ri[0].name,this.targetCount=Ri[0].min,this.aggro=0,this.lead=.6,this.waveT=10,this.roadblockT=20,this.ambushT=26,this.droneT=4,this.trickleT=1,this.tacticsT=.8,this.spikeT=16,this.chatterT=12,this.boxT=0,this.boxing=!1,this.headingBuckets.fill(.01),this.routeMem.clear(),this.blind=!1,this.blindT=0,this.lastKnownX=0,this.lastKnownZ=0,this.noSightT=0,this.lostT=0,this.pinnedT=0,this.holdOffT=0,this.rollingT=qe.firstT,this.rhinoT=Ai.firstT,this.apexSpawned=!1,this.strikeT=8,this.heliSwoopT=18,this.heliSwoopActiveT=0,this.activeEmpBeams.length=0,this.stats={activeCount:0,wreckedCount:0,maxSimultaneous:0,totalWrecked:0,boxesEscaped:0,routesLearned:0,blindTime:0,evades:0,breakers:0},this.events.length=0}get evadeProgress(){return xt(this.noSightT/this.evadeNeed,0,1)}get evadeNeed(){return qs.baseNeed+(this.heat-1)*qs.perHeat}breakerBlast(t,e){let i=0;for(const n of this.police)!n.active||n.state==="GONE"||n.state==="WRECK"||n.hidden||Yt(n.x,n.z,t,e)>pa.radius||(this.wreck(n,!1,this.fx,!0),i++);return this.stats.breakers++,i>0&&this.chatter(`STRUCTURE DOWN AT THE INTERSECTION. ${i} UNITS DISABLED.`),i}triggerEmp(t,e){let i=0,n=0;for(const r of this.police){if(!r.active||r.state==="GONE"||r.state==="WRECK"||r.hidden)continue;const a=Yt(r.x,r.z,t,e);if(a>xs.radius)continue;r.state="STAGGER",r.stateT=xs.staggerTime,r.blocked=!1,r.role="CHASE",r.pitPhase="DONE",r.pitT=-7.5;const o=(r.x-t)/Math.max(.5,a),l=(r.z-e)/Math.max(.5,a);r.vx+=o*10,r.vz+=l*10,this.fx.spawnSpark(r.x,1,r.z,12,3,7,!1),i++}for(const r of this.drones)r.active&&(Yt(r.x,r.z,t,e)>xs.droneRadius||(r.active=!1,this.fx.spawnSpark(r.x,r.y,r.z,26,4,10,!1),this.fx.spawnFlash(r.x,r.y,r.z,6),this.fx.spawnSmoke(r.x,r.y,r.z,4),n++));return i+n>0&&this.chatter("WARNING — ELECTROMAGNETIC PULSE DETECTED. MULTIPLE UNITS STALLED."),{hits:i,drones:n}}overdriveBlast(t,e){let i=0;for(const n of this.police){if(!n.active||n.state==="GONE"||n.state==="WRECK"||n.hidden)continue;const r=Yt(n.x,n.z,t,e);if(r>ii.shockRadius)continue;n.state="STAGGER",n.stateT=1.6,n.blocked=!1,n.role="CHASE";const a=(n.x-t)/Math.max(.5,r),o=(n.z-e)/Math.max(.5,r);n.vx+=a*18,n.vz+=o*18,n.lastPlayerHitT=2.5,n.lastHitKind="OVERDRIVE",this.fx.spawnSpark(n.x,.9,n.z,14,4,8,!0),i++}return i>0&&this.chatter("SUSPECT VEHICLE SURGING — ALL UNITS CLEAR THE CORRIDOR!"),i}revivalBlast(t,e){let i=0,n=0;this.boxing=!1,this.boxT=0,this.pinnedT=0,this.activeEmpBeams.length=0;for(const r of this.police){if(!r.active||r.state==="GONE"||r.state==="WRECK"||r.hidden)continue;r.empLockT=0;const a=Yt(r.x,r.z,t,e);if(a>Ei.shockRadius)continue;const o=(r.x-t)/Math.max(.5,a),l=(r.z-e)/Math.max(.5,a);r.blocked=!1,r.role="CHASE",r.pitPhase="DONE",r.pitT=-7.5,r.recoilT=2,a<14&&n<6?(r.vx=o*30,r.vz=l*30,r.lastHitKind="OVERDRIVE",this.wreck(r,!0,this.fx,!0),n++):(r.state="STAGGER",r.stateT=2.8,r.vx=o*34,r.vz=l*34,this.fx.spawnSpark(r.x,r.y+.9,r.z,18,5,11,!1)),i++}for(const r of this.drones)r.active&&Yt(r.x,r.z,t,e)<=55&&(r.active=!1,this.fx.spawnSpark(r.x,r.y,r.z,24,4,10,!1),this.fx.spawnFlash(r.x,r.y,r.z,7));return{pushed:i,wrecked:n}}update(t,e,i,n,r,a){this.thinkFrame++;const o=this.heat;this.updateHeat(i),a&&this.heat>o&&this.chatter(`ESCALATING TO ${this.heatName}. ALL AVAILABLE UNITS RESPOND.`),n.isCovered(e.x,e.z)?(this.blindT+=t,this.stats.blindTime+=t):(this.blindT=0,this.lastKnownX=e.x,this.lastKnownZ=e.z),this.lostT>0&&(this.lostT-=t);const c=this.blind;if(this.blind=this.blindT>nh.blindDelay||this.lostT>0,this.blind&&!c&&this.lostT<=0&&(this.events.push({t:"blind"}),this.chatter("WE LOST THE LIGHT. HE IS UNDER COVER. CONVERGE ON THE LAST KNOWN.")),!this.blind&&c&&(this.events.push({t:"reacquire"}),this.chatter("VISUAL REACQUIRED. HE IS BACK ON OPEN ROAD.")),a&&this.lostT<=0){let d=1/0;for(const g of this.police){if(!g.active||g.state==="GONE"||g.state==="WRECK")continue;const m=Yt(g.x,g.z,e.x,e.z);m<d&&(d=m)}const p=this.helis.some(g=>g.active);let x;this.blindT>nh.blindDelay?x=d>20:x=d>qs.sightRadius&&!p,x?(this.noSightT+=t,this.noSightT>=this.evadeNeed&&(this.noSightT=0,this.lostT=qs.grace,this.stats.evades++,this.lastKnownX=e.x,this.lastKnownZ=e.z,this.blind=!0,this.events.push({t:"evaded"}),this.chatter("ALL UNITS: SUSPECT LOST. CONVERGE ON THE LAST KNOWN POSITION."))):this.noSightT=0}else a||(this.noSightT=0);if(this.biasT-=t,this.biasT<=0){this.biasT=1.2;for(let x=0;x<8;x++)this.headingBuckets[x]*=.92;const d=(e.heading%(Math.PI*2)+Math.PI*2)%(Math.PI*2),p=Math.floor(d/(Math.PI/4))%8;this.headingBuckets[p]+=1,this.headingBuckets[(p+1)%8]+=.4,this.recordRoute(e,n)}const h=this.pickBiasedDirection();this.neighborHash.clear();for(const d of this.police)!d.active||d.state==="GONE"||d.hidden||Math.abs(d.x-e.x)>240||Math.abs(d.z-e.z)>240||this.neighborHash.insert({x:d.x,z:d.z,r:d.r,heading:d.heading},d.r);if(a){if(this.trickleT-=t,this.trickleT<=0&&this.stats.activeCount<Math.min(this.targetCount,r)){this.trickleT=Math.max(.25,1.4-this.aggro*.5-this.heat*.08);const d=Math.min(this.targetCount,r)-this.stats.activeCount,p=Math.min(Math.ceil(d/3),8);this.spawnWave(p,e,n,h,!1)}if(this.waveT-=t,this.waveT<=0&&(this.waveT=tt(13,19)-this.aggro*4-this.heat*.6,this.stats.activeCount<r)){const d=6+this.heat*2;this.spawnWave(d,e,n,h,!0),this.events.push({t:"warn"}),this.chatter(`REINFORCEMENTS EN ROUTE. ${Math.round(d)} UNITS JOINING THE PURSUIT.`)}if(this.tacticsT-=t,this.tacticsT<=0&&(this.tacticsT=.9,this.runTactics(e,i)),this.heat>=2&&!this.blind&&(this.roadblockT-=t,this.roadblockT<=0&&(this.roadblockT=tt(20,32)-this.aggro*8-this.heat,this.spawnRoadblock(e,n))),this.heat>=3&&!this.blind&&(this.ambushT-=t,this.ambushT<=0&&(this.ambushT=tt(16,26),this.spawnAmbush(e,n))),this.heat>=qe.deployHeat&&!this.blind&&(this.rollingT-=t,this.rollingT<=0&&(this.rollingT=tt(qe.interval[0],qe.interval[1])-this.heat,this.deployRollingBlock(e,n))),this.heat>=Ai.deployHeat&&!this.blind&&(this.rhinoT-=t,this.rhinoT<=0&&(this.rhinoT=tt(Ai.interval[0],Ai.interval[1]),this.deployRhinoCharge(e,n))),this.heat>=5&&!this.apexSpawned&&(this.apexSpawned=!0,this.deployApexSquad(e,n)),this.heat>=Ci.deployHeat&&!this.blind&&this.helis.some(d=>d.active)&&(this.strikeT-=t,this.strikeT<=0&&this.strikes.filter(d=>d.active).length<2&&(this.strikeT=tt(Ci.interval[0],Ci.interval[1]),this.deployStrikeZone(e))),this.updateStrikes(t,e),this.updateHelis(t,e,i,n),this.heat>=3&&this.helis.filter(d=>d.active).length<(this.heat>=5?2:1)&&(this.spawnHeli(e),this.events.push({t:"heli"})),this.updateCopEmp(t,e),this.heat>=4){this.updateDrones(t,e,n);const d=this.heat>=5?10:6;this.droneT-=t,this.droneT<=0&&this.drones.filter(p=>p.active).length<d&&(this.droneT=tt(4,7),this.spawnDrone(e,n))}this.heat>=4&&!this.blind&&(this.spikeT-=t,this.spikeT<=0&&this.spikes.filter(d=>d.active).length<3&&(this.spikeT=tt(14,24)-this.heat,this.deploySpikeTrap(e,n))),this.updateSpikes(t,e,a),this.chatterT-=t,this.chatterT<=0&&(this.chatterT=tt(16,26),this.chatterFlavor(e,n))}let u=0,f=0;for(let d=this.police.length-1;d>=0;d--){const p=this.police[d];if(!p.active)continue;if(p.state==="GONE"){this.meshes.freeSlot(p.type,p.slot),p.active=!1,this.freeEnts.push(p),this.police.splice(d,1);continue}const x=Yt(p.x,p.z,e.x,e.z);if(x>940&&i-p.lastSeen>14&&p.state!=="WRECK"){p.state="GONE";continue}if(x<460&&(p.lastSeen=i),p.smokeEmit&&(p.smokeEmit=!1,this.fx.spawnSmoke(p.x,1.2,p.z,1,!0)),p.state==="WRECK")f++,p.smokeT-=t,p.smokeT<=0&&(p.smokeT=.15,this.fx.spawnSmoke(p.x,1,p.z,1,!0),Math.random()<.2&&this.fx.spawnSpark(p.x,.8,p.z,2,1.5,3));else{u++;const g=p.role==="PIT"||p.role==="PINCER"||p.role==="BOX"||p.role==="RAM";let m=x<70?0:x<150?.06:x<300?.14:.24;if(g&&x<220&&(m=Math.min(m,.05)),p.thinkInterval=Math.max(m,.033),p.thinkT-=t,p.thinkT<=0){p.thinkT=p.thinkInterval;const M=this.getCtx(e,n,t,i);Xx(p,M)}}Wx(p,t,n)}this.stats.activeCount=u,this.stats.wreckedCount=f,u>this.stats.maxSimultaneous&&(this.stats.maxSimultaneous=u),this.meshes.syncSpikes(this.spikes)}getCtx(t,e,i,n){return this.ctxCache||(this.ctxCache={player:t,city:e,graph:e.graph,dt:i,time:n,lead:this.lead,aggro:this.aggro,heat:this.heat,blind:!1,lx:0,lz:0,neighbors:(r,a,o,l)=>{l.length=0;const c=this.neighborHash.query(r,a,o,this.neighborScratch);for(let h=0;h<c.length;h++){const u=c[h];u.x===r&&u.z===a||l.push(u)}return l.length}}),this.ctxCache.dt=i,this.ctxCache.time=n,this.ctxCache.lead=this.lead,this.ctxCache.aggro=this.aggro,this.ctxCache.heat=this.heat,this.ctxCache.blind=this.blind,this.ctxCache.lx=this.lastKnownX,this.ctxCache.lz=this.lastKnownZ,this.ctxCache}runTactics(t,e){t.speed<xn.triggerSpeed||t.spinT>.25?this.boxT+=.9:this.boxT=Math.max(0,this.boxT-.6),!this.boxing&&this.boxT>1.2&&t.speed<xn.slowSpeed&&this.heat>=2&&this.deployBoxIn(t),this.boxing&&t.speed>xn.escapeSpeed&&(this.boxing=!1,this.stats.boxesEscaped++,this.chatter("SUSPECT IS MOBILE AGAIN. ALL UNITS, RESUME PURSUIT.")),this.runAntiPileUp(t,e);const n=this.blind?0:this.heat>=5?4:this.heat>=4?3:this.heat>=3?2:this.heat>=2?1:0,r=this.police.filter(l=>l.active&&l.role==="PIT").length;if(r<n&&t.speed>12){const l=this.police.filter(c=>c.active&&c.state==="DRIVE"&&c.role==="CHASE"&&c.pitT<=-1.5&&c.speed>12&&(c.type==="INTERCEPTOR"||c.type==="SUPER"||c.type==="SEDAN")).sort((c,h)=>Yt(c.x,c.z,t.x,t.z)-Yt(h.x,h.z,t.x,t.z)).slice(0,n-r);for(const c of l)c.role="PIT",c.pitPhase="APPROACH",c.pitSide=Math.random()<.5?1:-1,c.pitT=12,c.laneOffset=0;l.length>0&&(this.chatter("ALL UNITS, MOVE TO PIT MANEUVER. TAKE OUT HIS REAR QUARTER."),this.events.push({t:"pitwarn",side:l[0].pitSide}))}if(!this.blind&&this.heat>=sc.deployHeat&&t.speed>18&&this.police.filter(c=>c.active&&c.role==="PINCER").length===0){const c=this.police.filter(h=>h.active&&h.state==="DRIVE"&&h.role==="CHASE"&&Yt(h.x,h.z,t.x,t.z)<75&&(h.type==="INTERCEPTOR"||h.type==="SUPER"||h.type==="SEDAN")).sort((h,u)=>Yt(h.x,h.z,t.x,t.z)-Yt(u.x,u.z,t.x,t.z)).slice(0,2);c.length===2&&(c[0].role="PINCER",c[0].pincerSide=1,c[1].role="PINCER",c[1].pincerSide=-1)}const a=this.heat>=5?6:this.heat>=4?4:this.heat>=3?2:this.heat>=2?1:0,o=this.police.filter(l=>l.active&&l.role==="RAM").length;if(o<a&&t.speed>8){const l=this.police.filter(h=>h.active&&h.state==="DRIVE"&&(h.role==="CHASE"||h.role==="INTERCEPT")).sort((h,u)=>Yt(h.x,h.z,t.x,t.z)-Yt(u.x,u.z,t.x,t.z)).slice(0,a-o);let c=[];for(const h of l)(h.type==="TRUCK"||h.type==="SUV"||this.heat>=4||Yt(h.x,h.z,t.x,t.z)<120)&&(h.role="RAM",h.ramT=gs.burstTime,c.push(h.id));c.length>0&&this.chatter(`UNITS ${c.slice(0,3).join(", ")}: HEAVY CONTACT AUTHORIZED. RAM THE SUSPECT.`)}}runAntiPileUp(t,e){let i=0;for(const r of this.police)!r.active||r.state!=="DRIVE"||r.hidden||Yt(r.x,r.z,t.x,t.z)<Zi.pinnedRadius&&i++;const n=t.speed<Zi.pinnedSpeed&&i>=Zi.pinnedCars&&t.health>35;if(this.pinnedT=n?this.pinnedT+.9:Math.max(0,this.pinnedT-.9),this.pinnedT>Zi.pinnedTime){this.pinnedT=0,this.holdOffT=Zi.holdSeconds,this.events.push({t:"holdoff"}),this.chatter("HOLD THE PERIMETER. BACK OFF AND SEAL THE BLOCK. DO NOT PILE ON HIM.");for(const r of this.police)!r.active||r.state!=="DRIVE"||r.role==="RAM"||r.role==="PIT"||r.role==="BOX"||Yt(r.x,r.z,t.x,t.z)<45&&(r.holdOffT=Zi.holdSeconds)}t.speed>8&&(this.holdOffT=0),this.holdOffT>0&&(this.holdOffT-=.9)}recordRoute(t,e){const i=t.vx,n=t.vz;if(Math.hypot(i,n)<4)return;const r=e.graph.nearestNode(t.x,t.z),a=Math.abs(i)>Math.abs(n)?i>0?0:1:n>0?2:3;let o=this.routeMem.get(r);if(!o){if(this.routeMem.size>=eo.maxNodes){let l=null,c=1/0;for(const[h,u]of this.routeMem){const f=u[0]+u[1]+u[2]+u[3];f<c&&(c=f,l=h)}l!==null&&this.routeMem.delete(l)}o=[0,0,0,0],this.routeMem.set(r,o)}for(let l=0;l<4;l++)o[l]*=eo.decay;o[a]=Math.min(24,o[a]+1)}predictNode(t,e,i,n){const r=e.graph;let a=Math.round(t.x/N),o=Math.round(t.z/N),l=t.vx,c=t.vz;Math.hypot(l,c)<3&&(l=Math.sin(t.heading),c=Math.cos(t.heading));let h=Math.abs(l)>Math.abs(c)?0:1,u=h===0?l>=0?1:-1:c>=0?1:-1,f=0,d=!1;for(;f<i&&f<20*N;){const p=[];h===0?(p.push({dk:u,dm:0,score:.22+Math.abs(l)*.006,axis:0,sign:u,memW:0}),p.push({dk:0,dm:1,score:.02,axis:1,sign:1,memW:0}),p.push({dk:0,dm:-1,score:.02,axis:1,sign:-1,memW:0})):(p.push({dk:0,dm:u,score:.22+Math.abs(c)*.006,axis:1,sign:u,memW:0}),p.push({dk:1,dm:0,score:.02,axis:0,sign:1,memW:0}),p.push({dk:-1,dm:0,score:.02,axis:0,sign:-1,memW:0}));const x=r.nodeIdx(a,o),g=this.routeMem.get(x);for(const M of p){const v=M.dk===1?0:M.dk===-1?1:M.dm===1?2:3;if(g){const T=g[v]/4;M.score+=eo.weight*T,M.memW=g[v]}M.score+=Math.random()*.25;const _=xt(a+M.dk,-r.half,r.half),E=xt(o+M.dm,-r.half,r.half);_===a&&E===o&&(M.score=-1)}let m=p[0];for(const M of p)M.score>m.score&&(m=M);m.memW>=2&&m.axis!==h&&(d=!0),a=xt(a+m.dk,-r.half,r.half),o=xt(o+m.dm,-r.half,r.half),h=m.axis,u=m.sign,f+=N}return d&&this.stats.routesLearned++,{x:a*N,z:o*N,axis:h}}deployRollingBlock(t,e){if(t.speed<14)return;const i=this.predictNode(t,e,qe.spawnMin,qe.spawnMax),n=i.axis===0,r=n?t.vx>=0?1:-1:t.vz>=0?1:-1,a=n?r>0?Math.PI/2:-Math.PI/2:r>0?0:Math.PI;for(let o=0;o<qe.layers;o++)for(let l=0;l<qe.units;l++){const c=(l-(qe.units-1)/2)*qe.spread,h=o*qe.layerGap*r,u=n?i.x+h:i.x+c,f=n?i.z+c:i.z+h,d=this.heat>=5&&l===1?"SUV":"SEDAN",p=this.acquire(d,ke(u),ke(f),a,"ROLLBLOCK");p&&(p.state="DRIVE",p.stateT=0,p.wallLane=c,p.wallLead=Yt(u,f,t.x,t.z),p.wallT=0,p.speed=Math.max(10,t.speed*qe.speedMul),p.vx=Math.sin(a)*p.speed,p.vz=Math.cos(a)*p.speed)}this.events.push({t:"rollingblock"}),this.chatter("ROLLING ROADBLOCK FORMING ON HIS LINE. SLOW HIM DOWN NOW.")}flipUndercover(t,e,i){const n=this.acquire("SEDAN",ke(t),ke(e),i,"CHASE");n&&(n.state="DRIVE",n.speed=14,n.vx=Math.sin(i)*14,n.vz=Math.cos(i)*14,n.top=gn.SEDAN.top*1.06),this.events.push({t:"undercover"}),this.chatter("UNDERCOVER UNIT IN CONTACT. LIGHTS ON. DO NOT LOSE HIM.")}deployBoxIn(t){const e=this.police.filter(n=>n.active&&n.state==="DRIVE"&&n.role!=="BLOCK"&&!n.hidden&&Yt(n.x,n.z,t.x,t.z)<120).sort((n,r)=>Yt(n.x,n.z,t.x,t.z)-Yt(r.x,r.z,t.x,t.z)).slice(0,xn.units);if(e.length<4)return;this.boxing=!0;const i=oi(t.vx,t.vz);for(let n=0;n<e.length;n++){const r=e[n];r.role="BOX",r.boxSlot=n,r.slotAngle=i+n/e.length*Math.PI*2+tt(-.12,.12),r.pathT=0,r.pitT=Math.max(r.pitT,2)}this.events.push({t:"box"}),this.chatter("HE IS STOPPING. BOX HIM IN — SEAL EVERY EXIT.")}updateHeat(t){this.aggro=xt((t-45)/120,0,1),this.lead=.55+xt(t/60,0,1)*.75+this.aggro*.5;let e=0;for(let o=Ri.length-1;o>=0;o--)if(t>=Ri[o].t){e=o;break}const i=Ri[e],n=Ri[Math.min(e+1,Ri.length-1)],r=Math.max(1,n.t-i.t),a=e===Ri.length-1?xt((t-i.t)/60,0,1):xt((t-i.t)/r,0,1);this.heat=e+1,this.heatName=i.name,this.targetCount=Math.round(i.min+(i.max-i.min)*a),this.targetCount=Math.min(this.targetCount,Ql)}pickBiasedDirection(){let t=0,e=-1;for(let i=0;i<8;i++)this.headingBuckets[i]>e&&(e=this.headingBuckets[i],t=i);return t*(Math.PI/4)+Math.PI/8}deployRhinoCharge(t,e){const i=this.predictNode(t,e,Ai.spawnDist-30,Ai.spawnDist+30),n=i.axis===0,r=n?t.vx>=0?1:-1:t.vz>=0?1:-1,a=n?r>0?-Math.PI/2:Math.PI/2:r>0?Math.PI:0,o=this.heat>=5?3:Ai.units;let l=0;for(let c=0;c<o;c++){const h=(c-(o-1)/2)*5.2,u=n?i.x:i.x+h,f=n?i.z+h:i.z,d=this.acquire("TRUCK",ke(u),ke(f),a,"RHINO");d&&(d.state="DRIVE",d.top=Ai.chargeSpeed,d.speed=34,d.vx=Math.sin(a)*34,d.vz=Math.cos(a)*34,l++)}return l>0&&(this.events.push({t:"rhino"}),this.chatter("RHINO ARMORED SQUADRON CHARGING HEAD-ON! CLEAR THE LANE!")),l}deployApexSquad(t,e){const i=Math.abs(t.speed)>4?oi(t.vx,t.vz):t.heading;for(const n of[-.45,.45]){const r=this.nodeAround(t.x,t.z,i+n,160,220,.25),a=oi(t.x-r.x,t.z-r.z),o=this.acquire("SUPER",ke(r.x),ke(r.z),a,"INTERCEPT");o&&(o.state="DRIVE",o.top=gn.SUPER.top*1.06,o.skill=.96,o.speed=46,o.vx=Math.sin(a)*46,o.vz=Math.cos(a)*46)}this.events.push({t:"apex"}),this.chatter("APEX HYPER-INTERCEPTORS AUTHORIZED. NO ONE OUTRUNS THEM.")}deployStrikeZone(t){const e=ke(t.x+t.vx*1.25),i=ke(t.z+t.vz*1.25),n={active:!0,x:e,z:i,t:Ci.delay,maxT:Ci.delay,radius:Ci.radius};if(this.strikes.push(n),this.strikes.length>4){const r=this.strikes.findIndex(a=>!a.active);r!==-1&&this.strikes.splice(r,1)}return this.events.push({t:"strike_warn",x:e,z:i}),this.chatter("AIR ONE LOCKED TARGET CORRIDOR — ORBITAL EMP STRIKE INBOUND!"),n}updateStrikes(t,e){for(let i=this.strikes.length-1;i>=0;i--){const n=this.strikes[i];if(!n.active){this.strikes.splice(i,1);continue}if(n.t-=t,n.t<=0){n.active=!1;const r=Yt(e.x,e.z,n.x,n.z),a=r<n.radius&&e.y<3.5;if(a){e.applyDamage(Ci.damage),e.tireShredT=Math.max(e.tireShredT,Ci.shredTime);const c=(e.x-n.x)/Math.max(.5,r),h=(e.z-n.z)/Math.max(.5,r);e.vx+=c*12,e.vz+=h*12}const o=!a&&r<Ci.dodgeRadius;let l=0;for(const c of this.police)!c.active||c.state==="GONE"||c.state==="WRECK"||c.hidden||Yt(c.x,c.z,n.x,n.z)<=n.radius&&(this.wreck(c,!1,this.fx,!0),l++);this.events.push({t:"strike_boom",x:n.x,z:n.z,hitPlayer:a,dodged:o,copsWrecked:l}),this.strikes.splice(i,1)}}}chatter(t){this.events.push({t:"dispatch",text:t})}chatterFlavor(t,e){const i=e.districtAt(t.x,t.z).name,n=[`SUSPECT ${t.speed>40?"STILL AT SPEED":"SLOWING DOWN"} — ${Math.round(t.speed*3.6)} KM/H.`,"AIR ONE HAS THE EYE ON HIM. DO NOT LOSE THE LIGHT.","HE IS DRIVING LIKE A MAN WHO KNOWS THIS ENDS BADLY.","ALL UNITS MAINTAIN. WEAR HIM DOWN. HE CANNOT RUN FOREVER.",`SUSPECT ENTERING ${i}. CONVERGE ON HIS LINE.`,`DISPATCH: BACKUP UNITS STAGING THREE BLOCKS OUT OF ${i}.`];this.chatter(ro(n))}pickType(){const t=this.heat,e=[["SEDAN",1],["INTERCEPTOR",t>=2?.7:0],["SUV",t>=2?.45:0],["SUPER",t>=4?.35:0],["TRUCK",t>=5?.18:0]];let i=0;for(const[,r]of e)i+=r;let n=Math.random()*i;for(const[r,a]of e)if(n-=a,n<=0)return r;return"SEDAN"}acquire(t,e,i,n,r,a=!1){let o=this.freeEnts.pop(),l=t,c=-1;if(o){if(c=this.meshes.allocSlot(l),c===-1&&(l="SEDAN",c=this.meshes.allocSlot(l),c===-1))return this.freeEnts.push(o),null}else{if(this.police.length>=Ql||(l=t,c=this.meshes.allocSlot(l),c===-1&&(l="SEDAN",c=this.meshes.allocSlot(l),c===-1)))return null;o=this.makeEnt(l,c)}const h=gn[l];return o.type=l,o.slot=c,o.active=!0,o.x=e,o.z=i,o.y=0,o.vx=Math.sin(n)*6,o.vz=Math.cos(n)*6,o.heading=n,o.role=r,o.state="SPAWN",o.stateT=.55,o.health=h.health,o.maxHealth=h.health,o.r=h.r,o.mass=h.mass,o.accel=h.accel,o.turn=h.turn,o.top=h.top*(1+(this.heat-1)*.03),o.stuckT=0,o.revT=0,o.thinkT=tt(0,.1),o.thinkInterval=.1,o.desiredSpeed=o.top,o.targetHeading=n,o.blocked=!1,o.wpX=e,o.wpZ=i,o.wpReached=!0,o.pathT=0,o.slotAngle=0,o.hidden=a,o.flashPhase=tt(0,Math.PI*2),o.hitCd=.5,o.nearMissCd=1,o.lastSeen=0,o.smokeT=0,o.smokeEmit=!1,o.wreckSpin=0,o.wheelSpin=0,o.wheelVis=!1,o.speed=6,o.laneOffset=$x(o.id),o.laneT=tt(3,8),o.pitSide=Math.random()<.5?1:-1,o.pitPhase="DONE",o.pitT=-tt(1,6),o.ramT=0,o.boxSlot=0,o.skill=xt(.3+(this.heat-1)*.08+Math.random()*.25,.3,.95),o.spinT=0,o.wallLane=0,o.wallLead=0,o.wallT=0,o.holdOffT=0,o.recoilT=0,o.lastPlayerHitT=0,o.lastHitKind="SLAM",o.pincerSide=Math.random()<.5?1:-1,o.empLockT=0,o.empLockCd=tt(2,6),o.id=this.nextId++,this.police.push(o),o}makeEnt(t,e){const i=gn[t];return{active:!0,id:this.nextId++,type:t,role:"CHASE",state:"SPAWN",x:0,z:0,y:0,vx:0,vz:0,heading:0,speed:0,health:i.health,maxHealth:i.health,r:i.r,mass:i.mass,accel:i.accel,top:i.top,turn:i.turn,stateT:.5,stuckT:0,revT:0,thinkT:0,thinkInterval:.1,desiredSpeed:0,targetHeading:0,blocked:!1,wpX:0,wpZ:0,wpReached:!0,targetX:0,targetZ:0,pathT:0,node:0,slotAngle:0,hidden:!1,flashPhase:tt(0,6.28),hitCd:0,nearMissCd:1,blockX:0,blockZ:0,blockHeading:0,lastSeen:0,smokeT:0,smokeEmit:!1,wreckSpin:0,slot:e,wheelSpin:0,wheelVis:!1,laneOffset:0,laneT:5,pitSide:1,pitPhase:"DONE",pitT:0,ramT:0,boxSlot:0,skill:.5,spinT:0,wallLane:0,wallLead:0,wallT:0,holdOffT:0,recoilT:0,lastPlayerHitT:0,lastHitKind:"SLAM",pincerSide:1,empLockT:0,empLockCd:3}}nodeAround(t,e,i,n,r,a=.6){const o=i+tt(-a,a),l=tt(n,r);let c=t+Math.sin(o)*l,h=e+Math.cos(o)*l;return c=xt(c,-ue+8,ue-8),h=xt(h,-ue+8,ue-8),{x:Math.round(c/N)*N,z:Math.round(h/N)*N}}spawnWave(t,e,i,n,r){const a=Ye(1,3);let o=0;const l=Math.abs(e.speed)>4?oi(e.vx,e.vz):e.heading;for(let c=0;c<a&&o<t;c++){const h=Math.random();let u="behind",f,d,p;h<.45?(u="ahead",f=Math.random()<.55?l:n,d=200,p=420):h<.7?(u="behind",f=l+Math.PI,d=170,p=340):(u="side",f=l+(Math.random()<.5?1:-1)*Math.PI/2,d=160,p=320);const x=this.nodeAround(e.x,e.z,f,d,p,u==="ahead"?.5:.8),g=x.x,m=x.z;if(Yt(g,m,e.x,e.z)<130)continue;const M=i.graph.roadHeadingAt(g,m),v=M===0?Math.random()<.5?0:Math.PI:Math.random()<.5?Math.PI/2:-Math.PI/2,_=Math.min(Ye(3,5),t-o);for(let E=0;E<_;E++){const T=-E*9,b=g-Math.sin(v)*T+(M===0?tt(-3.5,3.5):0),R=m-Math.cos(v)*T+(M===0?0:tt(-3.5,3.5)),w=u==="ahead"?"INTERCEPT":"CHASE",y=ke(b),P=ke(R),F=this.acquire(this.pickType(),y,P,v,w);F&&(F.y=i.groundHeightAt(y,P)),o++}}}deploySpikeTrap(t,e){const i=this.predictNode(t,e,150,280),n=i.x,r=i.z;if(Yt(n,r,t.x,t.z)<120)return;const a=i.axis===0;this.placeSpike(n,r,a),this.chatter("SPIKE STRIP DEPLOYED ON HIS LINE. WATCH YOUR TIRES.")}placeSpike(t,e,i){const n=this.meshes.allocSpikeSlot();if(n===-1)return null;const r={active:!0,x:t,z:e,heading:i?0:Math.PI/2,len:24,life:$s.life,mesh:n};if(this.spikes.push(r),this.spikes.length>Kx){const a=this.spikes.findIndex(o=>!o.active);a!==-1&&(this.meshes.freeSpikeSlot(this.spikes[a].mesh),this.spikes.splice(a,1))}return r}updateSpikes(t,e,i){for(const n of this.spikes){if(!n.active)continue;if(n.life-=t,n.life<=0){n.active=!1;continue}if(!i)continue;const r=e.x-n.x,a=e.z-n.z,o=n.heading===0?r:a,l=n.heading===0?a:r;Math.abs(o)<1.15&&Math.abs(l)<n.len/2&&!e.airborne&&(n.active=!1,e.applyDamage($s.damage),e.tireShredT=$s.shredTime,this.events.push({t:"spike",x:e.x,z:e.z}),this.chatter("DIRECT HIT ON THE SPIKES. HIS TIRES ARE GONE."))}for(let n=this.spikes.length-1;n>=0;n--)this.spikes[n].active||(this.meshes.freeSpikeSlot(this.spikes[n].mesh),this.spikes.splice(n,1))}spawnRoadblock(t,e){const i=this.predictNode(t,e,220,380),n=i.x,r=i.z;if(!(Yt(n,r,t.x,t.z)<170)){const a=i.axis===0,o=6,l=Ye(1,o-2),c=this.heat<5||Math.random()<.55;for(let h=0;h<o;h++){if(c&&h===l)continue;const u=-11+h*(22/(o-1)),f=a?n:n+u,d=a?r+u:r,p=a?0:Math.PI/2;let x="SEDAN";h!==l&&(this.heat>=5&&(h===0||h===o-1)?x="TRUCK":this.heat>=3&&(x="SUV"));const g=this.acquire(x,ke(f),ke(d),p,"BLOCK");g&&(g.blockX=f,g.blockZ=d,g.blockHeading=p,g.y=e.groundHeightAt(f,d),g.vx=0,g.vz=0,g.state="DRIVE")}if(this.heat>=3){const h=Math.sign(a?t.x-n||1:t.z-r||1),u=a?n+h*14:n,f=a?r:r+h*14;this.placeSpike(u,f,a),this.chatter("ROADBLOCK ESTABLISHED AHEAD. SPIKES OUT FRONT.")}this.events.push({t:"roadblock"})}}spawnAmbush(t,e){const i=this.predictNode(t,e,180,340),n=i.x,r=i.z;if(!(Yt(n,r,t.x,t.z)<140)){const a=i.axis===0?0:Math.PI/2,o=i.axis===0,l=6.5;for(let c=0;c<2;c++){const h=o?n:n+(c===0?-l:l),u=o?r+(c===0?-l:l):r,f=this.acquire("INTERCEPTOR",ke(h),ke(u),a===0?Math.PI/2:0,"BLOCK",!0);f&&(f.blockX=h,f.blockZ=u,f.blockHeading=f.heading,f.state="DRIVE")}this.events.push({t:"ambush"})}}spawnHeli(t){if(this.helis.length<2)this.helis.push({x:t.x+60,z:t.z+60,y:18,tx:t.x,tz:t.z,rotor:0,active:!0});else{const e=this.helis.find(i=>!i.active);e&&(e.active=!0,e.x=t.x+60,e.z=t.z+60,e.y=18)}}updateCopEmp(t,e){if(this.activeEmpBeams.length=0,this.heat<Cn.deployHeat||this.blind||e.wrecked){for(const a of this.police)a.empLockT=0;return}const i=this.heat>=6?2:1;let n=0;const r=e.airborne||Math.abs(e.driftAngle)>.42||e.overdriveActive||e.revivalArmorT>0;for(const a of this.police){if(!a.active||a.state!=="DRIVE"||a.hidden){a.empLockT=0;continue}if(!(a.type==="INTERCEPTOR"||a.type==="SUPER")||a.empLockCd>0){a.empLockT=0;continue}const l=Yt(a.x,a.z,e.x,e.z);if(l>6&&l<=Cn.range&&Math.abs(a.y-e.y)<4.5&&!r&&(a.empLockT>0||n<i)){n++,a.empLockT+=t;const h=xt(a.empLockT/Cn.lockTime,0,1);this.activeEmpBeams.push({sx:a.x+Math.sin(a.heading)*2.2,sy:a.y,sz:a.z+Math.cos(a.heading)*2.2,tx:e.x,ty:e.y,tz:e.z,prog:h}),a.empLockT>=Cn.lockTime&&(a.empLockT=0,a.empLockCd=Cn.cooldown,e.vx*=Cn.speedMul,e.vz*=Cn.speedMul,e.applyDamage(6),this.fx.spawnSpark(e.x,e.y+.9,e.z,34,6,15,!1),this.fx.spawnFlash(e.x,e.y+1,e.z,9),this.events.push({t:"cop_emp_hit",x:e.x,z:e.z}))}else a.empLockT=Math.max(0,a.empLockT-t*2.4)}}updateHelis(t,e,i,n){if(this.heat>=3&&!this.blind&&e.speed>18&&this.helis.some(r=>r.active)){if(this.heliSwoopActiveT>0)this.heliSwoopActiveT=Math.max(0,this.heliSwoopActiveT-t);else if(this.heliSwoopT-=t,this.heliSwoopT<=0){this.heliSwoopT=tt(18,26),this.heliSwoopActiveT=3.2;const r=ke(e.x+e.vx*2.1),a=ke(e.z+e.vz*2.1),o=n.graph.snap(r,a);if(n.groundHeightAt(o.x,o.z)<.5&&Yt(o.x,o.z,e.x,e.z)>48){const l=n.graph.roadHeadingAt(o.x,o.z)!==0;this.placeSpike(o.x,o.z,l)&&this.events.push({t:"heli_spike",x:o.x,z:o.z})}}}for(let r=0;r<this.helis.length;r++){const a=this.helis[r];if(!a.active)continue;const o=r===0&&this.heliSwoopActiveT>0&&!this.blind,l=this.blind?this.lastKnownX:e.x,c=this.blind?this.lastKnownZ:e.z,h=this.blind?0:e.vx,u=this.blind?0:e.vz,f=o?1.55:.9,d=l+h*f+Math.sin(i*.5+r)*(o?3:8),p=c+u*f+Math.cos(i*.4+r)*(o?3:8);a.tx=d,a.tz=p,a.x+=(d-a.x)*Math.min(1,(o?2.8:1.6)*t),a.z+=(p-a.z)*Math.min(1,(o?2.8:1.6)*t);const x=(o?7.8:16)+Math.max(0,e.y*.85)+Math.sin(i*.8+r)*1.1;a.y+=(x-a.y)*Math.min(1,3.2*t),a.rotor+=t*26,o&&Math.random()<.65&&this.fx.spawnRotorDust(a.x,a.z)}}spawnDrone(t,e){const i=oi(t.vx,t.vz)+tt(-.6,.6),n=tt(120,170);let r=t.x+Math.sin(i)*n,a=t.z+Math.cos(i)*n;r=xt(r,-ue+10,ue-10),a=xt(a,-ue+10,ue-10);const o={active:!0,x:r,z:a,y:16,vx:0,vz:0,life:9,armed:!0};if(this.drones.push(o),this.drones.length>14){const l=this.drones.findIndex(c=>!c.active);l!==-1&&this.drones.splice(l,1)}}updateDrones(t,e,i){for(const n of this.drones){if(!n.active)continue;n.life-=t;const r=e.x+e.vx*.7,a=e.z+e.vz*.7,o=r-n.x,l=a-n.z,c=Math.hypot(o,l)||1,h=58;n.vx=o/c*h,n.vz=l/c*h,n.x+=n.vx*t,n.z+=n.vz*t;const u=c<14?1.1:Math.min(16,1.1+c*.12);if(n.y+=(u-n.y)*Math.min(1,3*t),c<2.6&&Math.abs(n.y-e.y)<2.5){n.active=!1,this.fx.spawnSpark(n.x,1,n.z,40,5,12),this.fx.spawnFlash(n.x,1,n.z,6),this.fx.spawnSmoke(n.x,1,n.z,6),e.applyDamage(9),e.vx+=o/c*-10,e.vz+=l/c*-10,this.events.push({t:"dronehit"});continue}n.life<=0&&(n.active=!1)}}wreck(t,e,i,n=!1){t.state==="WRECK"||t.state==="GONE"||(t.state="WRECK",t.stateT=6,t.hidden=!1,t.wreckSpin=tt(-3,3),t.vx*=.5,t.vz*=.5,i.explosion(t.x,.6,t.z,t.type==="TRUCK"||t.type==="SUV"),this.stats.totalWrecked++,e&&!n&&this.events.push({t:"takedown",x:t.x,z:t.z,kind:t.lastHitKind}),n||this.events.push({t:"wreck",x:t.x,z:t.z,byPlayer:e}))}spawnPatrols(t,e,i){for(let n=0;n<e;n++){const r=t.graph.randomNode(),a=t.graph.nodeX(r),o=t.graph.nodeZ(r);if(Yt(a,o,i.x,i.z)<60)continue;const l=t.graph.roadHeadingAt(a,o)===0?ro([0,Math.PI]):ro([Math.PI/2,-Math.PI/2]),c=this.acquire("SEDAN",a,o,l,"PATROL");c&&(c.state="DRIVE",c.desiredSpeed=14)}}}function ke(s){return xt(s,-ue+4,ue-4)}function $x(s){const t=s*2654435761%1e3/1e3;return(Math.floor(t*3)-1)*3.4}class jx{constructor(){S(this,"hash",new sr(26));S(this,"qout",[]);S(this,"contacts",[]);S(this,"events",[]);S(this,"playerWallHits",0)}step(t,e,i,n,r,a){const o=this.events;this.hash.clear(),this.hash.insert({x:e.x,z:e.z,vx:e.vx,vz:e.vz,r:e.r,mass:e.mass,id:0,isPlayer:!0},e.r);for(const l of i)!l.active||l.state==="GONE"||l.hidden||this.hash.insert({x:l.x,z:l.z,vx:l.vx,vz:l.vz,r:l.r,mass:l.mass,id:l.id,ent:l},l.r);this.hash.query(e.x,e.z,e.r+4,this.qout);for(const l of this.qout){if(!l.ent)continue;const c=l.ent,h=e.vx,u=e.vz,f=this.collide(e,c.r,c.mass,c,t);if(f>0){const d=f;d>3&&(c.lastPlayerHitT=2.8);const p=c.role==="RAM"&&c.ramT>0,x=.38+c.mass*.38*(p?1.6:1),g=Math.sin(e.heading),m=Math.cos(e.heading),M=m,v=-g,_=c.x-e.x,E=c.z-e.z,T=_*g+E*m,b=_*M+E*v,R=Math.abs(ne(c.heading-e.heading))<.85,w=T<-.8&&T>-4.4&&Math.abs(b)>1.1&&Math.abs(b)<4.6,y=c.role==="PIT"&&c.pitPhase==="EXECUTE",P=c.role==="BLOCK"||c.role==="ROLLBLOCK",F=P&&R&&T>0,B=P&&!F;if(e.overdriveActive||e.revivalArmorT>0){e.vx=h*.88+e.vx*.12,e.vz=u*.88+e.vz*.12;const W=c.x-e.x,D=c.z-e.z,k=Math.hypot(W,D)||1;c.vx+=W/k*26,c.vz+=D/k*26,c.state="STAGGER",c.stateT=1.6;const z=Math.max(55,(d-4)*2.4*ii.ramDmgMul);c.health-=z,c.lastHitKind="OVERDRIVE",c.lastPlayerHitT=3}else if((y||w&&R)&&d>2.2&&b!==0){const W=Math.sign(b);e.applyPitSpin(W,d),e.applyDamage(2.5),c.state="STAGGER",c.stateT=.45+c.skill*.3,c.role="CHASE",c.pitPhase="DONE",c.pitT=-7.5,c.laneOffset=0,o.push({t:"pit",x:(e.x+c.x)/2,z:(e.z+c.z)/2,side:W,impact:d}),r.spawnFlash((e.x+c.x)/2,.9,(e.z+c.z)/2,4+d*.15)}else{const W=Math.sin(c.heading),D=Math.cos(c.heading),k=D,z=-W,O=e.x-c.x,q=e.z-c.z,J=O*W+q*D,nt=O*k+q*z,Rt=Math.abs(ne(e.heading-c.heading))<1.05;if(d>4&&e.speed>18&&Rt&&J<-.5&&J>-4.6&&Math.abs(nt)>.85){const Y=Math.sign(nt)||1;c.state="STAGGER",c.stateT=1.65,c.heading=ne(c.heading+Y*1.15),c.vx-=Y*k*11,c.vz-=Y*z*11,c.health-=28+d*1.4,c.lastHitKind="COUNTER_PIT",c.lastPlayerHitT=3.2,o.push({t:"counterpit",x:(e.x+c.x)/2,z:(e.z+c.z)/2}),r.spawnSpark((e.x+c.x)/2,.7,(e.z+c.z)/2,28,4,9)}if(d>6&&c.hitCd<=0&&(e.applyDamage((d-6)*.85*x*(F?.62:B?1.25:1)),c.hitCd=p?.9:.6,p)){const Y=c.x-e.x,Q=c.z-e.z,ft=Math.hypot(Y,Q)||1;e.vx-=Y/ft*d*.22*gs.knockMul,e.vz-=Q/ft*d*.22*gs.knockMul}const dt=(d-8)*2.1*(1+Math.min(e.speed,40)/45)*(F?1.5:1);d>8&&(c.health-=dt,c.lastHitKind!=="COUNTER_PIT"&&(c.lastHitKind=F||P?"ROADBLOCK":"SLAM"))}if(c.role==="RAM"&&d>6&&(c.ramT=-3.5),o.push({t:"crash",x:(e.x+c.x)/2,z:(e.z+c.z)/2,impact:d,player:!0}),d>10&&!e.overdriveActive&&e.revivalArmorT<=0){const W=(c.x-e.x)*e.vz-(c.z-e.z)*e.vx;e.heading+=Math.max(-.3,Math.min(.3,W*d*.004))}r.spawnSpark((e.x+c.x)/2,.7,(e.z+c.z)/2,Math.min(26,4+d),3,2+d*.2),d>14&&r.spawnFlash((e.x+c.x)/2,.9,(e.z+c.z)/2,3+d*.1)}}for(const l of i)if(!(!l.active||l.state==="GONE"||l.hidden)){this.hash.query(l.x,l.z,l.r+3.4,this.qout);for(const c of this.qout){const h=c.ent;!h||h.id<=l.id||this.collideSoft(l,h)}}this.collideStatic(e,n,r,o,!0,t);for(const l of i)!l.active||l.state==="GONE"||l.hidden||this.collideStatic(l,n,r,o,!1,t);this.hitBarriers(e,i,n,r,o);for(const l of i){if(!l.active||l.state==="GONE"||(l.nearMissCd-=t,l.nearMissCd>0))continue;const c=Math.hypot(l.x-e.x,l.z-e.z);if(c<e.r+l.r+2.2&&c>e.r+l.r+.2){const h=Math.hypot(l.vx-e.vx,l.vz-e.vz);h>20&&e.speed>14&&(l.nearMissCd=1.6,o.push({t:"nearmiss",impact:h}))}}}collide(t,e,i,n,r){const a=t.mass,o=n.x-t.x,l=n.z-t.z,c=t.r+e,h=o*o+l*l;if(h>c*c)return 0;let u=Math.sqrt(h),f,d;u<1e-4?(f=1,d=0,u=.001):(f=o/u,d=l/u);const x=c-u+.1,g=a+i,m=Math.min(.42,i/g*.65),M=1-m;t.x-=f*x*m,t.z-=d*x*m,n.x+=f*x*M,n.z+=d*x*M;const v=n.vx-t.vx,_=n.vz-t.vz,E=v*f+_*d;let T=.5;if(E<0){const w=-1.5*E/g,y=f*w*i,P=d*w*i,F=f*w*a,B=d*w*a,W=i>=1.8?1:.65;t.vx-=y*W,t.vz-=P*W,n.vx+=F*1.15,n.vz+=B*1.15,T=-E}const b=(n.vx-t.vx)*f+(n.vz-t.vz)*d,R=7;if(b<R){const w=R-b;n.vx+=f*w*.85,n.vz+=d*w*.85,!t.overdriveActive&&t.revivalArmorT<=0&&(t.vx-=f*w*.15,t.vz-=d*w*.15)}return n.recoilT=Math.max(n.recoilT,T>7?1.15:.65),T>6&&(n.stateT=Math.max(n.stateT,0),n.stuckT=0,T>7.5&&n.state==="DRIVE"&&(n.state="STAGGER",n.stateT=.38+T*.015)),T}collideSoft(t,e){const i=e.x-t.x,n=e.z-t.z,r=t.r+e.r,a=i*i+n*n;if(a>r*r||a<1e-6)return;const o=Math.sqrt(a),l=i/o,c=n/o,h=(r-o)*.55;t.x-=l*h,t.z-=c*h,e.x+=l*h,e.z+=c*h;const u=e.vx-t.vx,f=e.vz-t.vz,d=u*l+f*c;if(d<0){const p=-d*.5;if(t.vx-=l*p,t.vz-=c*p,e.vx+=l*p,e.vz+=c*p,d<-9&&(t.lastPlayerHitT>0||e.lastPlayerHitT>0)){const x=(-d-8)*2.6;t.health-=x,e.health-=x,t.lastPlayerHitT>0&&e.lastPlayerHitT<=0?e.lastHitKind="DOMINO":e.lastPlayerHitT>0&&t.lastPlayerHitT<=0&&(t.lastHitKind="DOMINO");const g=Math.max(t.lastPlayerHitT,e.lastPlayerHitT,2.2);t.lastPlayerHitT=g,e.lastPlayerHitT=g}}}collideStatic(t,e,i,n,r,a){e.resolveCircle(t.x,t.z,t.r+.6,this.contacts);for(const o of this.contacts){t.x+=o.nx*o.pen,t.z+=o.nz*o.pen;const l=t.vx*o.nx+t.vz*o.nz;if(l<0){const c=-l;if(r){const p=Math.min(c*.22,4.2);t.vx-=o.nx*(l-p),t.vz-=o.nz*(l-p)}else t.vx-=o.nx*l*1.4,t.vz-=o.nz*l*1.4;const h=-o.nz,u=o.nx,f=t.vx*h+t.vz*u,d=r?Math.min(.06,a*.7+(c>20?.03:0)):Math.min(.18,a*3+(c>14?.08:0));if(t.vx-=h*f*d,t.vz-=u*f*d,r&&t.heading!==void 0){const p=t,x=Math.atan2(h,u),g=Math.atan2(-h,-u),m=ne(x-t.heading),M=ne(g-t.heading);let v;p.inSteer>.1?v=m<=0?m:M:p.inSteer<-.1?v=m>=0?m:M:v=Math.abs(m)<=Math.abs(M)?m:M,c>8?t.heading=ne(t.heading+v*.32):Math.abs(p.inSteer)>.1&&(p.inThrottle>0||p.nitroActive)&&(t.heading=ne(t.heading+Math.sign(v)*Math.min(Math.abs(v),3.2*a)))}c>7&&(i.spawnSpark(t.x+o.nx*t.r,.6,t.z+o.nz*t.r,Math.min(20,3+c),2.4,1.5+c*.15),c>12&&i.spawnFlash(t.x,.8,t.z,2.5),r?Jx(t,c):c>14&&t.health!==void 0&&t.state==="DRIVE"&&((t.lastPlayerHitT??0)>0?(t.health-=(c-11)*2.6,t.lastHitKind!=="COUNTER_PIT"&&t.lastHitKind!=="OVERDRIVE"&&(t.lastHitKind="WALL_SHUNT")):t.health-=(c-12)*2),n.push({t:"crash",x:t.x,z:t.z,impact:c,player:r}))}}}hitBarriers(t,e,i,n,r){{const a=i.sampleBarrier(t.x,t.z,t.r);if(a){const o=Math.hypot(t.vx,t.vz),l=!!a.breaker,c=l?pa.minSpeed:9;if(o>c)i.breakBarrier(a,t.vx,t.vz),n.spawnSpark(a.x,.8,a.z,26,4,9),n.spawnDebris(a.x,.5,a.z,5,6),l?(r.push({t:"breaker",x:a.x,z:a.z}),n.spawnFlash(a.x,3.5,a.z,12),n.spawnDebris(a.x,3,a.z,14,9)):r.push({t:"barrier",x:a.x,z:a.z}),t.vx*=.92,t.vz*=.92,t.applyDamage(l?2.5:1.5);else{const h=t.x-a.x,u=t.z-a.z,f=Math.hypot(h,u)||1,d=h/f,p=u/f;t.x+=d*.3,t.z+=p*.3;const x=t.vx*d+t.vz*p;x<0&&(t.vx-=d*x*1.3,t.vz-=p*x*1.3)}}}for(const a of e){if(!a.active||a.state==="GONE"||a.hidden||a.state==="WRECK")continue;const o=i.sampleBarrier(a.x,a.z,a.r);if(o){const l=Math.hypot(a.vx,a.vz);if(!o.breaker&&l>8)i.breakBarrier(o),n.spawnSpark(o.x,.8,o.z,14,3,6),r.push({t:"barrier",x:o.x,z:o.z});else{const c=a.x-o.x,h=a.z-o.z,u=Math.hypot(c,h)||1;a.x+=c/u*.3,a.z+=h/u*.3}}}}}function Jx(s,t){s.applyDamage(Math.max(0,(t-11)*.8))}class Qx{constructor(){S(this,"list",[]);S(this,"onUndercover",null);S(this,"hash",new sr(14));S(this,"qout",[]);S(this,"time",0);S(this,"undercoverRespawnT",0);S(this,"nextRespawn",0)}reset(t){this.list.length=0,this.undercoverRespawnT=0,this.time=0;let e=0;for(let i=0;i<Xe.count;i++){const n=this.makeEnt(i),r=e<io.count&&(i===7||i===19||i===33);r&&e++,n.undercover=r,this.placeOnRing(n,t,tt(120,420)),this.list.push(n)}}makeEnt(t){return{active:!0,x:0,z:0,heading:0,speed:0,axis:0,dir:1,lane:Xe.lane,cruise:tt(Xe.cruiseMin,Xe.cruiseMax),panic:0,sway:tt(0,Math.PI*2),turnCd:tt(0,3),willTurn:0,turnDir:0,wrecked:!1,wreckT:0,undercover:!1,colorIdx:Ye(0,5),slot:t,brake:!1,hitCd:0,nearMissCd:0,respawnT:0}}placeOnRing(t,e,i,n=480){const r=e.heading+Math.PI+tt(-1.15,1.15),a=Math.random()<.55?r:e.heading+tt(-1.5,1.5),o=tt(i,n);let l=e.x+Math.sin(a)*o,c=e.z+Math.cos(a)*o;l=xt(l,-ue+12,ue-12),c=xt(c,-ue+12,ue-12);const h=Math.round(l/N),u=Math.round(c/N),f=Math.abs(c-u*N)<Math.abs(l-h*N);return t.axis=f?0:Math.PI/2,t.dir=Math.random()<.5?1:-1,t.lane=this.laneFor(t.axis,t.dir),f?c=u*N+t.lane:l=h*N+t.lane,Math.abs(l)>ue-10||Math.abs(c)>ue-10?!1:(t.x=l,t.z=c,t.heading=this.baseHeading(t.axis,t.dir),t.speed=t.cruise*.7,t.wrecked=!1,t.wreckT=0,t.panic=0,t.turnCd=tt(.5,3),t.willTurn=0,t.hitCd=.3,t.nearMissCd=0,t.brake=!1,!0)}laneFor(t,e){return t===0?e*Xe.lane:-e*Xe.lane}baseHeading(t,e){return t===0?e>0?Math.PI/2:-Math.PI/2:e>0?0:Math.PI}update(t,e,i,n,r,a,o){this.time+=t;const l=e.x,c=e.z;this.hash.clear(),this.hash.insert({x:l,z:c,player:!0},2.6);for(const h of this.list)h.active&&this.hash.insert({x:h.x,z:h.z,ent:h},2.2);for(const h of i)!h.active||h.state==="GONE"||h.state==="WRECK"||h.hidden||Math.abs(h.x-l)>150||Math.abs(h.z-c)>150||this.hash.insert({x:h.x,z:h.z,pol:h},h.r);this.undercoverRespawnT>0&&(this.undercoverRespawnT-=t);for(const h of this.list){if(!h.active){h.respawnT-=t,h.respawnT<=0&&(this.placeOnRing(h,e,Xe.spawnMin,Xe.spawnMax)?(h.active=!0,this.undercoverRespawnT<=0&&!this.list.some(F=>F.active&&F.undercover&&F!==h)?h.undercover=!0:h.undercover&&this.list.some(F=>F.active&&F.undercover&&F!==h)&&(h.undercover=!1)):h.respawnT=.4);continue}const u=Yt(h.x,h.z,l,c);if(u>Xe.respawnDist){h.active=!1,h.respawnT=tt(.1,.5);continue}if(h.hitCd=Math.max(0,h.hitCd-t),h.nearMissCd=Math.max(0,h.nearMissCd-t),h.turnCd=Math.max(0,h.turnCd-t),h.wrecked){h.wreckT-=t,h.speed*=Math.exp(-3*t),h.panic=Math.min(1,h.panic+t*.5),h.wreckT<=0&&(h.active=!1,h.respawnT=tt(.3,.8));continue}let f=h.cruise;n&&u<Xe.panicRadius&&e.speed>Xe.panicSpeed&&(h.panic=Math.min(1,h.panic+t*4.5));const d=h.axis===0?h.x:h.z,p=(h.dir>0?Math.ceil(d/N):Math.floor(d/N))*N,x=(p-d)*h.dir;h.willTurn===0&&x<24&&x>2&&h.turnCd<=0&&h.panic<.35&&(Math.random()<Xe.turnChance?(h.willTurn=1,h.turnDir=Math.random()<.5?1:-1):h.willTurn=-1),h.willTurn===1&&x<14&&(f=Math.min(f,7));const g=h.axis===0?h.dir:0,m=h.axis===Math.PI/2?h.dir:0,M=this.hash.query(h.x,h.z,10,this.qout);for(const F of M){if(F.ent===h)continue;const B=F.x-h.x,W=F.z-h.z,D=Math.hypot(B,W)||1;if(!((B*g+W*m)/D<.55))if(F.ent&&!F.ent.wrecked&&D<9.5)F.ent.speed<h.speed&&(f=Math.min(f,Math.max(0,F.ent.speed-1.5)));else if(F.pol&&D<12){if(F.pol.speed>22&&(h.panic=Math.min(1,h.panic+t*3.2)),f=Math.min(f,6),D<F.pol.r+2.2){const z=B/D,O=W/D,q=F.pol.r+2.2-D;h.x-=z*q*1.2,h.z-=O*q*1.2,h.panic=1,h.speed*=.55,F.pol.speed>26&&h.speed>3&&(h.wrecked=!0,h.wreckT=Xe.wreckLife,h.heading+=tt(-.8,.8),a.spawnSpark(h.x,.6,h.z,8,2.5,3),a.spawnDebris(h.x,.4,h.z,3,4),o.push({t:"crash",x:h.x,z:h.z,impact:8,player:!1}))}}else F.player&&D<9&&(f=Math.min(f,5),e.speed>14&&(h.panic=Math.min(1,h.panic+t*5)))}h.panic>.55?(f=Math.min(f,3.5),h.brake=!0):h.brake=f<h.cruise-3,h.willTurn===1&&x<=1.4?(h.axis===0?h.x=p:h.z=p,h.axis=h.axis===0?Math.PI/2:0,h.dir=h.turnDir,h.lane=this.laneFor(h.axis,h.dir),h.willTurn=-1,h.turnCd=tt(3,7),f=6):x<-2&&(h.willTurn=0),h.speed+=xt(f-h.speed,-14*t,8*t),h.speed=xt(h.speed,0,h.cruise+3);const v=h.axis===0?Math.round(h.z/N)*N:Math.round(h.x/N)*N,_=h.axis===0?h.z-v:h.x-v,E=h.axis===0?h.dir:-h.dir,b=h.lane+h.panic*E*3.1-_,R=xt(b*1.6,-3.4,3.4),w=h.axis===0?h.dir*h.speed:R,y=h.axis===Math.PI/2?h.dir*h.speed:R;h.x+=w*t,h.z+=y*t;const P=Math.sin(this.time*9+h.sway)*.28*h.panic;if(h.heading=(h.speed>.5?Math.atan2(w,y):this.baseHeading(h.axis,h.dir))+P,h.x=xt(h.x,-ue+6,ue-6),h.z=xt(h.z,-ue+6,ue-6),Math.abs(_)>se+4&&(h.active=!1,h.respawnT=tt(.2,.6)),n){const F=Yt(h.x,h.z,l,c);if(h.undercover&&F<io.flipDist){h.active=!1,h.respawnT=tt(1,3),this.undercoverRespawnT=io.respawnT,this.onUndercover&&this.onUndercover(h.x,h.z,h.heading);continue}if(F<4.1&&h.hitCd<=0&&!e.airborne){const B=h.x-l,W=h.z-c,D=Math.hypot(B,W)||1,k=B/D,z=W/D;h.x+=k*(4.1-D)*1.18,h.z+=z*(4.1-D)*1.18;const O=Math.sin(h.heading)*h.speed,q=Math.cos(h.heading)*h.speed,J=(e.vx-O)*k+(e.vz-q)*z,nt=Math.max(0,J);nt>7?(h.wrecked=!0,h.wreckT=Xe.wreckLife,h.heading+=tt(-1.2,1.2),h.panic=1,a.spawnSpark(h.x,.6,h.z,Math.min(18,5+nt),3,2+nt*.1),nt>10&&a.spawnDebris(h.x,.4,h.z,4,5),e.applyDamage((nt-7)*Xe.hitDamage),e.vx-=k*nt*.22,e.vz-=z*nt*.22,o.push({t:"crash",x:h.x,z:h.z,impact:Math.min(22,nt*.8),player:!0})):(h.panic=1,h.hitCd=.4)}else if(F<7.2&&h.nearMissCd<=0){const B=Math.sin(h.heading)*h.speed,W=Math.cos(h.heading)*h.speed,D=Math.hypot(e.vx-B,e.vz-W);D>Xe.nearMissSpeed&&e.speed>14&&(h.nearMissCd=1.6,h.panic=Math.min(1,h.panic+.6),o.push({t:"nearmiss",impact:D}))}}}}smokeNear(t,e,i){for(const n of this.list)!n.active||!n.wrecked||Math.abs(n.x-t)>90||Math.abs(n.z-e)>90||Math.random()<.3&&i.spawnSmoke(n.x,.8,n.z,1,!1,.2)}}class tv{constructor(){S(this,"ctx",null);S(this,"out",null);S(this,"duckGain",null);S(this,"layers",[]);S(this,"fileNames",["pursuit","tension","nightmare","final-stand"]);S(this,"tier",0);S(this,"filesOk",!1);S(this,"started",!1);S(this,"procTimer",null);S(this,"nextNoteTime",0);S(this,"step",0);S(this,"bpm",132);S(this,"overdriveBoost",!1);S(this,"hatBuf",null);S(this,"snareBuf",null);S(this,"procTargetTier",0)}async init(t,e){this.ctx=t,this.out=e,this.duckGain=t.createGain(),this.duckGain.gain.value=1,this.duckGain.connect(e),this.buildDrumBuffers();const i=await Promise.all(this.fileNames.map(n=>this.loadFile(`audio/${n}.mp3`)));this.filesOk=i.every(n=>n!==null);for(let n=0;n<4;n++){const r=this.ctx.createGain();r.gain.value=0,r.connect(this.duckGain),this.layers.push({src:null,gain:r,buffer:i[n]})}this.started=!0,this.filesOk?this.playLayer(0):this.startProcedural()}async loadFile(t){if(!this.ctx)return null;try{const e=await fetch(t);if(!e.ok)return null;const i=await e.arrayBuffer();return await this.ctx.decodeAudioData(i)}catch{return null}}playLayer(t){if(!this.ctx)return;const e=this.layers[t];if(!e||!e.buffer)return;if(e.src){try{e.src.stop()}catch{}e.src=null}const i=this.ctx.createBufferSource();i.buffer=e.buffer,i.loop=!0,i.connect(e.gain),i.start(),e.src=i}setTier(t){if(t=Math.max(0,Math.min(3,t)),!this.ctx||t===this.tier)return;this.tier=t;const e=this.ctx.currentTime;for(let i=0;i<this.layers.length;i++){const n=this.layers[i].gain,r=i===t?1:0;r>0&&!this.layers[i].src&&this.playLayer(i),n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(r,e,1.2)}this.filesOk||(this.procTargetTier=t)}setOverdrive(t){this.overdriveBoost=t}duck(t=.5){if(!this.ctx||!this.duckGain)return;const e=this.ctx.currentTime;this.duckGain.gain.cancelScheduledValues(e),this.duckGain.gain.setValueAtTime(this.duckGain.gain.value,e),this.duckGain.gain.linearRampToValueAtTime(t,e+.12),this.duckGain.gain.linearRampToValueAtTime(1,e+1.4)}stop(){this.procTimer!==null&&(clearInterval(this.procTimer),this.procTimer=null);for(const t of this.layers){if(t.src){try{t.src.stop()}catch{}t.src=null}t.gain&&(t.gain.gain.value=0)}this.started=!1}startProcedural(){!this.ctx||!this.out||(this.nextNoteTime=this.ctx.currentTime+.1,this.step=0,this.procTimer=window.setInterval(()=>this.scheduler(),40))}buildDrumBuffers(){const t=this.ctx,e=Math.floor(t.sampleRate*.045);this.hatBuf=t.createBuffer(1,e,t.sampleRate);const i=this.hatBuf.getChannelData(0);for(let a=0;a<e;a++)i[a]=(Math.random()*2-1)*Math.exp(-a/(e*.3));const n=Math.floor(t.sampleRate*.14);this.snareBuf=t.createBuffer(1,n,t.sampleRate);const r=this.snareBuf.getChannelData(0);for(let a=0;a<n;a++)r[a]=(Math.random()*2-1)*Math.exp(-a/(n*.4))}scheduler(){if(!this.ctx)return;this.bpm=132+this.procTargetTier*8+(this.overdriveBoost?10:0);const t=60/this.bpm/4;for(;this.nextNoteTime<this.ctx.currentTime+.18;)this.playStep(this.step,this.nextNoteTime,t),this.nextNoteTime+=t,this.step=(this.step+1)%64}playStep(t,e,i){const n=this.procTargetTier,r=Math.floor(t/16),a=t%16,o=[55,58.27,61.74,65.41,73.42,77.78,82.41],l=o[0],c=r%2===1?1.122:1;if(a%2===0){const h=n>=1&&a%4===2?2:1;this.bass(e,l*c*h,i*1.9,.24+n*.04)}if((a===0||a===8||n>=1&&a===4||n>=2&&(a===10||a===14)||n>=3&&a===11)&&this.kick(e,.42+n*.04),a%4===2?this.hat(e,.08+n*.015):n>=1&&a%2===1&&this.hat(e,.055),(n===0&&a===12||n>=1&&(a===4||a===12))&&this.snare(e,n===0?.18:.32),a%2===0&&(n>=1||a%4===0)){const u=o[[0,2,4,3,5,4,2,6][t/2%8|0]%o.length];this.pluck(e,u*8,i*1.6,.065+n*.025)}t===0&&this.pad(e,i*16*4,l*4),(n>=2||this.overdriveBoost)&&(a===6||a===14)&&(r%2===1||this.overdriveBoost)&&this.pluck(e,o[6]*(this.overdriveBoost?16:8),i*2.8,this.overdriveBoost?.12:.09)}bass(t,e,i,n){const r=this.ctx,a=r.createOscillator();a.type="sawtooth",a.frequency.value=e;const o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(140,t+i);const l=r.createGain();l.gain.setValueAtTime(n,t),l.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(o).connect(l).connect(this.duckGain??this.out),a.start(t),a.stop(t+i+.05)}kick(t,e){const i=this.ctx,n=i.createOscillator();n.type="sine",n.frequency.setValueAtTime(120,t),n.frequency.exponentialRampToValueAtTime(38,t+.12);const r=i.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(r).connect(this.duckGain??this.out),n.start(t),n.stop(t+.3)}hat(t,e){if(!this.hatBuf)return;const i=this.ctx,n=i.createBufferSource();n.buffer=this.hatBuf;const r=i.createBiquadFilter();r.type="highpass",r.frequency.value=7e3;const a=i.createGain();a.gain.value=e,n.connect(r).connect(a).connect(this.duckGain??this.out),n.start(t)}snare(t,e){if(!this.snareBuf)return;const i=this.ctx,n=i.createBufferSource();n.buffer=this.snareBuf;const r=i.createBiquadFilter();r.type="bandpass",r.frequency.value=1800;const a=i.createGain();a.gain.value=e,n.connect(r).connect(a).connect(this.duckGain??this.out),n.start(t)}pluck(t,e,i,n){const r=this.ctx,a=r.createOscillator();a.type="square",a.frequency.value=e;const o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,t),o.frequency.exponentialRampToValueAtTime(500,t+i);const l=r.createGain();l.gain.setValueAtTime(n,t),l.gain.exponentialRampToValueAtTime(.001,t+i),a.connect(o).connect(l).connect(this.duckGain??this.out),a.start(t),a.stop(t+i+.05)}pad(t,e,i){const n=this.ctx;for(const[r,a]of[[1,.045],[1.5,.03],[2,.02]]){const o=n.createOscillator();o.type="sawtooth",o.frequency.value=i*r,o.detune.value=(Math.random()*2-1)*8;const l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=300;const c=n.createGain();c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(a,t+e*.3),c.gain.linearRampToValueAtTime(.001,t+e),o.connect(l).connect(c).connect(this.duckGain??this.out),o.start(t),o.stop(t+e)}}}class ev{constructor(){S(this,"ctx",null);S(this,"master");S(this,"musicBus");S(this,"sfxBus");S(this,"engineBus");S(this,"music",new tv);S(this,"engOsc1",null);S(this,"engOsc2",null);S(this,"engOsc3",null);S(this,"turboOsc",null);S(this,"engNoise",null);S(this,"engNoiseFilter",null);S(this,"engGain1");S(this,"engGain2");S(this,"engGain3");S(this,"turboGain");S(this,"engGainN");S(this,"engOut");S(this,"skidSrc",null);S(this,"skidGain");S(this,"skidFilter");S(this,"rimSrc",null);S(this,"rimGain");S(this,"windSrc",null);S(this,"windGain");S(this,"sirens",[]);S(this,"nearEnts",new Array(to).fill(null));S(this,"nearDists",new Array(to).fill(1/0));S(this,"noiseBuffer",null);S(this,"heartT",0);S(this,"heliSrc",null);S(this,"heliGain");S(this,"heliPanner",null);S(this,"heliLfo",null);S(this,"heliLfoGain");S(this,"masterFilter",null);S(this,"volumes",{music:.8,sfx:.9,engine:.75});S(this,"ready",!1)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.master=e.createGain(),this.masterFilter=e.createBiquadFilter(),this.masterFilter.type="lowpass",this.masterFilter.frequency.value=2e4,this.master.connect(this.masterFilter).connect(e.destination),this.musicBus=e.createGain(),this.sfxBus=e.createGain(),this.engineBus=e.createGain();const i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6;const n=e.createWaveShaper();n.curve=this.distortionCurve(18),n.oversample="2x",this.engOut=n,n.connect(this.engineBus),this.musicBus.connect(i),this.sfxBus.connect(i),this.engineBus.connect(i),i.connect(this.master),this.applyVolumes(),this.buildEngine(),this.buildSkid(),this.buildWind(),this.buildSirens(),this.buildHeli(),this.ready=!0,this.music.init(e,this.musicBus)}noise(){const t=this.ctx;if(this.noiseBuffer)return this.noiseBuffer;const e=t.sampleRate*1.2,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;return this.noiseBuffer=i,i}distortionCurve(t){const i=new Float32Array(256),n=t;for(let r=0;r<256;r++){const a=r*2/256-1;i[r]=(3+n)*a*20*(Math.PI/180)/(Math.PI+n*Math.abs(a))}return i}applyVolumes(){this.ctx&&(this.musicBus.gain.value=this.volumes.music,this.sfxBus.gain.value=this.volumes.sfx,this.engineBus.gain.value=this.volumes.engine)}setVolumes(t,e,i){this.volumes={music:t,sfx:e,engine:i},this.applyVolumes()}buildEngine(){const t=this.ctx;this.engOsc1=t.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc2=t.createOscillator(),this.engOsc2.type="square",this.engOsc3=t.createOscillator(),this.engOsc3.type="sawtooth",this.turboOsc=t.createOscillator(),this.turboOsc.type="sine",this.engGain1=t.createGain(),this.engGain1.gain.value=0,this.engGain2=t.createGain(),this.engGain2.gain.value=0,this.engGain3=t.createGain(),this.engGain3.gain.value=0,this.turboGain=t.createGain(),this.turboGain.gain.value=0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=1100,this.engOsc1.connect(this.engGain1).connect(e).connect(this.engOut),this.engOsc2.connect(this.engGain2).connect(this.engOut),this.engOsc3.connect(this.engGain3).connect(e),this.turboOsc.connect(this.turboGain).connect(this.engineBus),this.engOsc1.start(),this.engOsc2.start(),this.engOsc3.start(),this.turboOsc.start(),this.engNoise=t.createBufferSource(),this.engNoise.buffer=this.noise(),this.engNoise.loop=!0,this.engNoiseFilter=t.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.frequency.value=500,this.engNoiseFilter.Q.value=.6,this.engGainN=t.createGain(),this.engGainN.gain.value=0,this.engNoise.connect(this.engNoiseFilter).connect(this.engGainN).connect(this.engOut),this.engNoise.start()}buildSkid(){const t=this.ctx;this.skidSrc=t.createBufferSource(),this.skidSrc.buffer=this.noise(),this.skidSrc.loop=!0,this.skidFilter=t.createBiquadFilter(),this.skidFilter.type="bandpass",this.skidFilter.frequency.value=950,this.skidFilter.Q.value=2.2,this.skidGain=t.createGain(),this.skidGain.gain.value=0,this.skidSrc.connect(this.skidFilter).connect(this.skidGain).connect(this.sfxBus),this.skidSrc.start(),this.rimSrc=t.createBufferSource(),this.rimSrc.buffer=this.noise(),this.rimSrc.loop=!0;const e=t.createBiquadFilter();e.type="bandpass",e.frequency.value=2600,e.Q.value=4,this.rimGain=t.createGain(),this.rimGain.gain.value=0,this.rimSrc.connect(e).connect(this.rimGain).connect(this.sfxBus),this.rimSrc.start()}buildWind(){const t=this.ctx;this.windSrc=t.createBufferSource(),this.windSrc.buffer=this.noise(),this.windSrc.loop=!0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=420,this.windGain=t.createGain(),this.windGain.gain.value=0,this.windSrc.connect(e).connect(this.windGain).connect(this.sfxBus),this.windSrc.start()}buildSirens(){const t=this.ctx;for(let e=0;e<to;e++){const i=t.createOscillator();i.type="triangle",i.frequency.value=720;const n=t.createOscillator();n.type="sine",n.frequency.value=.62+e*.07;const r=t.createGain();r.gain.value=165,n.connect(r).connect(i.frequency);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=2400;const o=t.createGain();o.gain.value=0;const l=t.createPanner();l.panningModel="equalpower",l.distanceModel="exponential",l.refDistance=14,l.maxDistance=320,l.rolloffFactor=1.6,i.connect(a).connect(o).connect(l).connect(this.sfxBus),i.start(),n.start(),this.sirens.push({osc:i,lfo:n,lfoGain:r,gain:o,panner:l,filter:a,phase:Math.random()*6})}}buildHeli(){const t=this.ctx;this.heliSrc=t.createBufferSource(),this.heliSrc.buffer=this.noise(),this.heliSrc.loop=!0;const e=t.createBiquadFilter();e.type="bandpass",e.frequency.value=220,e.Q.value=.8,this.heliLfo=t.createOscillator(),this.heliLfo.type="square",this.heliLfo.frequency.value=13,this.heliLfoGain=t.createGain(),this.heliLfoGain.gain.value=.5;const i=t.createGain();i.gain.value=.5,this.heliLfo.connect(this.heliLfoGain).connect(i.gain),this.heliPanner=t.createPanner(),this.heliPanner.panningModel="equalpower",this.heliPanner.distanceModel="exponential",this.heliPanner.refDistance=20,this.heliPanner.maxDistance=260,this.heliGain=t.createGain(),this.heliGain.gain.value=0,this.heliSrc.connect(e).connect(i).connect(this.heliGain).connect(this.heliPanner).connect(this.sfxBus),this.heliSrc.start(),this.heliLfo.start()}update(t,e,i,n,r,a,o,l,c,h=0,u=-.4,f=1){if(!this.ready||!this.ctx)return;const d=this.ctx,p=d.currentTime,x=d.listener;x.positionX?(x.positionX.value=r,x.positionY.value=a,x.positionZ.value=o,x.forwardX.value=h,x.forwardY.value=u,x.forwardZ.value=f,x.upX.value=0,x.upY.value=1,x.upZ.value=0):(x.setPosition(r,a,o),x.setOrientation&&x.setOrientation(h,u,f,0,1,0));const g=!l&&e.health>0,m=e.rpm,M=44+m*92,v=xt(e.speed/112,0,1)*44,_=e.nitroActive||e.overdriveActive||e.driftBoostT>0;if(this.engOsc1){const w=(M+v+(e.overdriveActive?38:_?26:0))*e.enginePitch;this.engOsc1.frequency.setTargetAtTime(w,p,.03),this.engOsc2.frequency.setTargetAtTime(w*.5,p,.03),this.engOsc3.frequency.setTargetAtTime(w*1.498,p,.03);const y=g?.14+e.inThrottle*.19+(_?.16:0):0;this.engGain1.gain.setTargetAtTime(y,p,.08),this.engGain2.gain.setTargetAtTime(y*.4,p,.08),this.engGain3.gain.setTargetAtTime(y*.3,p,.08);const P=900+m*2800+(_?950:0);this.turboOsc.frequency.setTargetAtTime(P,p,.06);const F=g?.014+e.inThrottle*m*.032+(_?.042:0):0;this.turboGain.gain.setTargetAtTime(F,p,.08),this.engNoiseFilter.frequency.setTargetAtTime(340+e.speed*10,p,.1),this.engGainN.gain.setTargetAtTime(g?.022+e.inThrottle*.055:0,p,.1)}const E=g?he(e.slip*(e.speed>6?1:0)):0;this.skidGain.gain.setTargetAtTime(E*.3,p,.05),this.skidFilter.frequency.setTargetAtTime(650+E*1e3,p,.1);const T=g&&e.tireShredT>0&&e.speed>10&&!e.airborne?he(e.speed/35)*.18:0;this.rimGain.gain.setTargetAtTime(T,p,.05),this.windGain.gain.setTargetAtTime(g?he((e.speed-18)/60)*.16:0,p,.15);const b=this.sirens.length;for(let w=0;w<b;w++)this.nearEnts[w]=null,this.nearDists[w]=1/0;if(!l)for(let w=0;w<i.length;w++){const y=i[w];if(!y.active||y.state!=="DRIVE"&&y.state!=="SPAWN"&&y.state!=="STAGGER")continue;const P=Yt(y.x,y.z,e.x,e.z);if(P>=this.nearDists[b-1])continue;let F=b-1;for(;F>0&&P<this.nearDists[F-1];)this.nearDists[F]=this.nearDists[F-1],this.nearEnts[F]=this.nearEnts[F-1],F--;this.nearDists[F]=P,this.nearEnts[F]=y}for(let w=0;w<b;w++){const y=this.sirens[w],P=this.nearEnts[w];if(P&&!l){y.panner.positionX?y.panner.positionX.value=P.x:y.panner.setPosition(P.x,1,P.z),y.panner.positionZ&&(y.panner.positionZ.value=P.z),y.panner.positionY&&(y.panner.positionY.value=1);const F=Math.max(1,this.nearDists[w]),B=((P.vx-e.vx)*(P.x-e.x)+(P.vz-e.vz)*(P.z-e.z))/F,W=xt(1-B/200,.8,1.25);y.osc.frequency.setTargetAtTime(720*W,p,.06);const D=1-he(F/300);y.gain.gain.setTargetAtTime(.045+D*.16,p,.2)}else y.gain.gain.setTargetAtTime(0,p,.3)}const R=n.find(w=>w.active);if(R&&this.heliPanner&&!l?(this.heliPanner.positionX?this.heliPanner.positionX.value=R.x:this.heliPanner.setPosition(R.x,R.y,R.z),this.heliPanner.positionZ&&(this.heliPanner.positionZ.value=R.z),this.heliPanner.positionY&&(this.heliPanner.positionY.value=R.y),this.heliGain.gain.setTargetAtTime(.34,p,.4),this.heliLfo.frequency.setTargetAtTime(12.5,p,.5)):this.heliGain&&this.heliGain.gain.setTargetAtTime(0,p,.5),g&&e.health<30&&!l&&(this.heartT-=t,this.heartT<=0)){const w=.38+he(e.health/30)*.52;this.heartT=w,this.heartbeat()}this.masterFilter&&this.masterFilter.frequency.setTargetAtTime(c?900:2e4,p,.1)}burst(t,e,i,n="lowpass"){if(!this.ready)return;const r=this.ctx,a=r.sampleRate*t,o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let f=0;f<a;f++)l[f]=(Math.random()*2-1)*Math.exp(-f/(a*.35));const c=r.createBufferSource();c.buffer=o;const h=r.createBiquadFilter();h.type=n,h.frequency.value=e;const u=r.createGain();u.gain.value=i,c.connect(h).connect(u).connect(this.sfxBus),c.start()}thump(t,e,i,n){if(!this.ready)return;const r=this.ctx,a=r.createOscillator();a.type="sine",a.frequency.setValueAtTime(t,r.currentTime),a.frequency.exponentialRampToValueAtTime(e,r.currentTime+i);const o=r.createGain();o.gain.setValueAtTime(n,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+i),a.connect(o).connect(this.sfxBus),a.start(),a.stop(r.currentTime+i+.05)}crash(t){const e=he(t/26);this.burst(.22+e*.25,900+e*2200,.24+e*.5),this.thump(90,32,.22+e*.2,.5+e*.4)}barrierBreak(){this.burst(.3,2600,.4,"bandpass"),this.burst(.12,700,.3)}wreckBoom(){this.burst(.5,500,.5),this.thump(70,26,.4,.7),this.burst(.7,1400,.2,"bandpass")}droneBoom(){this.burst(.35,1800,.45,"bandpass"),this.thump(120,40,.3,.55)}landHard(){this.thump(70,30,.25,.6),this.burst(.15,500,.3)}nitroWhoosh(){if(!this.ready)return;const t=this.ctx,e=t.sampleRate*.7,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=(Math.random()*2-1)*Math.pow(1-l/e,.6);const r=t.createBufferSource();r.buffer=i;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(300,t.currentTime),a.frequency.exponentialRampToValueAtTime(3600,t.currentTime+.5),a.Q.value=1.4;const o=t.createGain();o.gain.value=.5,r.connect(a).connect(o).connect(this.sfxBus),r.start()}heartbeat(){this.thump(62,40,.14,.5),setTimeout(()=>this.thump(56,36,.12,.38),170)}warnKlaxon(){if(!this.ready)return;const t=this.ctx;for(let e=0;e<3;e++){const i=t.createOscillator();i.type="square",i.frequency.value=e%2===0?440:330;const n=t.createGain(),r=t.currentTime+e*.13;n.gain.setValueAtTime(1e-4,r),n.gain.linearRampToValueAtTime(.12,r+.01),n.gain.linearRampToValueAtTime(1e-4,r+.11),i.connect(n).connect(this.sfxBus),i.start(r),i.stop(r+.13)}}uiMove(){this.ready&&this.thump(880,660,.05,.08)}radioBlip(){if(!this.ready)return;const t=this.ctx;this.burst(.06,2400,.18,"bandpass"),this.thump(1100,700,.04,.05);const e=t.createOscillator();e.type="square",e.frequency.setValueAtTime(1800,t.currentTime),e.frequency.exponentialRampToValueAtTime(300,t.currentTime+.05);const i=t.createGain();i.gain.setValueAtTime(1e-4,t.currentTime),i.gain.linearRampToValueAtTime(.06,t.currentTime+.008),i.gain.linearRampToValueAtTime(1e-4,t.currentTime+.05),e.connect(i).connect(this.sfxBus),e.start(),e.stop(t.currentTime+.07)}uiSelect(){this.ready&&this.thump(660,990,.09,.14)}uiBack(){this.ready&&this.thump(440,220,.12,.12)}gearPop(t=!0){this.ready&&(this.burst(.09,1400,.35,"bandpass"),this.thump(t?140:110,48,.08,.35),this.burst(.16,4200,.14,"highpass"))}comboChime(t){if(!this.ready)return;const e=this.ctx,i=440*Math.pow(2,Math.min(t,12)/12),n=e.createOscillator();n.type="triangle",n.frequency.setValueAtTime(i,e.currentTime),n.frequency.exponentialRampToValueAtTime(i*1.25,e.currentTime+.1);const r=e.createGain();r.gain.setValueAtTime(.001,e.currentTime),r.gain.linearRampToValueAtTime(.11,e.currentTime+.012),r.gain.exponentialRampToValueAtTime(.001,e.currentTime+.12),n.connect(r).connect(this.sfxBus),n.start(),n.stop(e.currentTime+.14)}takedownHit(){if(!this.ready)return;this.thump(110,30,.28,.72),this.burst(.24,1800,.38,"bandpass");const t=this.ctx;for(const[e,i]of[[523.25,0],[783.99,.045]]){const n=t.createOscillator();n.type="triangle",n.frequency.value=e;const r=t.currentTime+i,a=t.createGain();a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.14,r+.015),a.gain.exponentialRampToValueAtTime(.001,r+.2),n.connect(a).connect(this.sfxBus),n.start(r),n.stop(r+.22)}}overdriveRoar(){if(!this.ready)return;const t=this.ctx;this.thump(85,24,.65,.85);const e=Math.floor(t.sampleRate*.9),i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=(Math.random()*2-1)*Math.pow(1-l/e,.45);const r=t.createBufferSource();r.buffer=i;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(220,t.currentTime),a.frequency.exponentialRampToValueAtTime(4400,t.currentTime+.7),a.Q.value=1.6;const o=t.createGain();o.gain.value=.6,r.connect(a).connect(o).connect(this.sfxBus),r.start();for(const l of[220,329.6,440]){const c=t.createOscillator();c.type="sawtooth",c.frequency.value=l;const h=t.createGain();h.gain.setValueAtTime(.001,t.currentTime),h.gain.linearRampToValueAtTime(.08,t.currentTime+.06),h.gain.exponentialRampToValueAtTime(.001,t.currentTime+.75),c.connect(h).connect(this.sfxBus),c.start(),c.stop(t.currentTime+.8)}}empBlast(){if(!this.ready)return;const t=this.ctx;this.thump(140,28,.4,.75),this.burst(.32,3200,.42,"highpass");const e=t.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(2200,t.currentTime),e.frequency.exponentialRampToValueAtTime(42,t.currentTime+.55);const i=t.createGain();i.gain.setValueAtTime(.24,t.currentTime),i.gain.exponentialRampToValueAtTime(.001,t.currentTime+.56),e.connect(i).connect(this.sfxBus),e.start(),e.stop(t.currentTime+.6)}rhinoHorn(){if(!this.ready)return;const t=this.ctx,e=t.currentTime;for(const i of[118,148]){const n=t.createOscillator();n.type="sawtooth",n.frequency.value=i;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=650;const a=t.createGain();a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.22,e+.05),a.gain.setValueAtTime(.22,e+.6),a.gain.exponentialRampToValueAtTime(.001,e+.86),n.connect(r).connect(a).connect(this.sfxBus),n.start(e),n.stop(e+.88)}}lockTone(){if(!this.ready)return;const t=this.ctx,e=t.currentTime;for(let i=0;i<3;i++){const n=t.createOscillator();n.type="sine";const r=e+i*.11;n.frequency.setValueAtTime(1320+i*220,r);const a=t.createGain();a.gain.setValueAtTime(.001,r),a.gain.linearRampToValueAtTime(.14,r+.012),a.gain.exponentialRampToValueAtTime(.001,r+.09),n.connect(a).connect(this.sfxBus),n.start(r),n.stop(r+.1)}}repairChime(){if(!this.ready)return;const t=this.ctx,e=t.currentTime,i=[523.25,659.25,783.99,1046.5];for(let n=0;n<i.length;n++){const r=t.createOscillator();r.type="triangle";const a=e+n*.055;r.frequency.value=i[n];const o=t.createGain();o.gain.setValueAtTime(.001,a),o.gain.linearRampToValueAtTime(.14,a+.015),o.gain.exponentialRampToValueAtTime(.001,a+.24),r.connect(o).connect(this.sfxBus),r.start(a),r.stop(a+.26)}}checkpointChime(){if(!this.ready)return;const t=this.ctx,e=t.currentTime,i=[440,554.37,659.25,880];for(let n=0;n<i.length;n++){const r=t.createOscillator();r.type="sine";const a=e+n*.045;r.frequency.value=i[n];const o=t.createGain();o.gain.setValueAtTime(.001,a),o.gain.linearRampToValueAtTime(.15,a+.012),o.gain.exponentialRampToValueAtTime(.001,a+.28),r.connect(o).connect(this.sfxBus),r.start(a),r.stop(a+.3)}}nearMissWhoosh(t){if(!this.ready)return;const e=this.ctx,i=he((t-20)/55),n=.22,r=Math.floor(e.sampleRate*n),a=e.createBuffer(1,r,e.sampleRate),o=a.getChannelData(0);for(let f=0;f<r;f++){const d=Math.sin(f/r*Math.PI);o[f]=(Math.random()*2-1)*d}const l=e.createBufferSource();l.buffer=a;const c=e.createBiquadFilter();c.type="bandpass";const h=e.currentTime;c.frequency.setValueAtTime(1400+i*1200,h),c.frequency.exponentialRampToValueAtTime(280,h+n),c.Q.value=1.8;const u=e.createGain();u.gain.value=.22+i*.28,l.connect(c).connect(u).connect(this.sfxBus),l.start(h)}driftBoostRoar(){if(!this.ready)return;const t=this.ctx;this.thump(92,28,.34,.65),this.burst(.28,2200,.35,"bandpass");const e=t.createOscillator();e.type="sawtooth";const i=t.currentTime;e.frequency.setValueAtTime(260,i),e.frequency.exponentialRampToValueAtTime(520,i+.32);const n=t.createGain();n.gain.setValueAtTime(.001,i),n.gain.linearRampToValueAtTime(.1,i+.04),n.gain.exponentialRampToValueAtTime(.001,i+.36),e.connect(n).connect(this.sfxBus),e.start(i),e.stop(i+.38)}speedTrapFlash(t){if(!this.ready)return;const e=this.ctx;this.burst(.055,3600,.25,"highpass");const i=e.currentTime,n=[587.33,739.99,987.77],r=Math.max(1,Math.min(3,t));for(let a=0;a<r;a++){const o=e.createOscillator();o.type="triangle";const l=i+a*.065;o.frequency.value=n[a];const c=e.createGain();c.gain.setValueAtTime(.001,l),c.gain.linearRampToValueAtTime(.14,l+.012),c.gain.exponentialRampToValueAtTime(.001,l+.22),o.connect(c).connect(this.sfxBus),o.start(l),o.stop(l+.24)}}musicTier(t){this.music.setTier(t)}duckMusic(){this.music.duck(.55)}}class ru{constructor(){S(this,"el",{});S(this,"warnings",[]);S(this,"warnCooldown",0);S(this,"lastHeatStars",0);S(this,"threatEls",[]);S(this,"threatLabels",[]);S(this,"threatArrows",[]);S(this,"onAction",null);S(this,"onSettingChanged",null);S(this,"onModeChange",null);S(this,"onSelectCar",null);S(this,"onUnlockCar",null);S(this,"onCustomChange",null);S(this,"uiMove",()=>{});S(this,"uiSelect",()=>{});S(this,"lastRevivals",-1);const t=["loading","loading-fill","loading-text","menu","menu-best","menu-rep","menu-nav","mode-selector","mode-desc","panel-garage","garage-rep","garage-cars","garage-paints","garage-neons","garage-flames","panel-records","panel-controls","panel-settings","records-body","records-history","hud","hud-time","hud-best","hud-score","hud-combo-mini","hud-dist","hud-contracts","hud-mode-badge","hud-count","hud-kills","hud-nearmiss","hud-heat-stars","hud-heat-name","hud-speed","hud-gear","speedo","rpm-fill","hud-slipstream","hud-drift","hud-drift-val","hud-drift-fill","drift-boost-lbl","drift-boost-fill","bar-health","bar-nitro","bar-overdrive","overdrive-tag","hud-revivals","hud-emp","hud-shred","hud-combo","combo-mult","combo-pts","combo-action","combo-fill","hud-district","district-name","minimap","fps","busted","busted-arc","evade-row","bar-evade","warnings","toasts","hud-hint","dispatch","dispatch-text","pause","pause-time","gameover","go-reason","go-sub","go-newbest","go-rep","go-time","go-grid","go-retry","go-menu","fatal","fatal-msg","fx-flash","fx-damage","fx-slowmo","set-quality","set-adaptive","set-density","set-shake","set-flash","set-music","set-sfx","set-engine","set-minimap","set-maprot","set-fps","val-shake","val-music","val-sfx","val-engine"];for(const e of t)this.el[e]=document.getElementById(e);this.bindMenu(),this.bindSettings(),this.buildThreats()}buildThreats(){const t=document.getElementById("threats");if(t)for(let e=0;e<6;e++){const i=document.createElement("div");i.className="threat",i.style.display="none";const n=document.createElement("div");n.className="t-arrow";const r=document.createElement("div");r.className="t-label",i.appendChild(n),i.appendChild(r),t.appendChild(i),this.threatEls.push(i),this.threatArrows.push(n),this.threatLabels.push(r)}}updateThreats(t){const e=t.filter(i=>i.kind==="CHECKPOINT");for(let i=0;i<this.threatEls.length;i++){const n=this.threatEls[i];if(i>=e.length){n.style.display!=="none"&&(n.style.display="none");continue}const r=e[i];n.style.display="block",n.dataset.kind=r.kind,n.classList.toggle("marker",r.marker===!0),n.style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px)`,this.threatArrows[i].style.transform=`rotate(${r.angle.toFixed(3)}rad)`,this.threatLabels[i].textContent="",n.style.opacity="0.9"}}bindMenu(){document.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.action;this.onAction&&this.onAction(e)}),t.addEventListener("mouseenter",()=>this.uiMove())}),document.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>{this.hidePanels(),this.onAction&&this.onAction("close-panel")})}),this.el["go-retry"].addEventListener("click",()=>{this.uiSelect(),this.onAction&&this.onAction("start")}),this.el["go-menu"].addEventListener("click",()=>{this.uiSelect(),this.onAction&&this.onAction("quit")}),this.el["mode-selector"].querySelectorAll("button").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.mode;this.setMode(e),this.uiSelect(),this.onModeChange&&this.onModeChange(e)})})}setMode(t){this.el["mode-selector"].querySelectorAll("button").forEach(e=>{e.classList.toggle("on",e.dataset.mode===t)}),this.el["mode-desc"].textContent=su[t].sub}bindSettings(){const t=(i,n,r)=>{this.el[i].querySelectorAll("button").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.v;this.setSeg(i,l);const c=r(l);this.onSettingChanged&&this.onSettingChanged(n,c),this.uiSelect()})})};t("set-quality","quality",Number),t("set-adaptive","adaptive",i=>i==="1"),t("set-density","density",Number),t("set-flash","reducedFlash",i=>i==="1"),t("set-minimap","minimap",i=>i==="1"),t("set-maprot","minimapRotate",i=>i==="1"),t("set-fps","showFps",i=>i==="1");const e=(i,n,r)=>{const a=this.el[i];a.addEventListener("input",()=>{const o=Number(a.value);this.el[r].textContent=o+"%",this.onSettingChanged&&this.onSettingChanged(n,o)}),a.addEventListener("change",()=>this.uiSelect())};e("set-shake","shake","val-shake"),e("set-music","musicVol","val-music"),e("set-sfx","sfxVol","val-sfx"),e("set-engine","engineVol","val-engine")}reflectSettings(t){this.setSeg("set-quality",String(t.quality)),this.setSeg("set-adaptive",t.adaptive?"1":"0"),this.setSeg("set-density",String(t.density)),this.setSeg("set-flash",t.reducedFlash?"1":"0"),this.setSeg("set-minimap",t.minimap?"1":"0"),this.setSeg("set-maprot",t.minimapRotate?"1":"0"),this.setSeg("set-fps",t.showFps?"1":"0"),this.el["set-shake"].value=String(t.shake),this.el["val-shake"].textContent=t.shake+"%",this.el["set-music"].value=String(t.musicVol),this.el["val-music"].textContent=t.musicVol+"%",this.el["set-sfx"].value=String(t.sfxVol),this.el["val-sfx"].textContent=t.sfxVol+"%",this.el["set-engine"].value=String(t.engineVol),this.el["val-engine"].textContent=t.engineVol+"%"}setSeg(t,e){this.el[t].querySelectorAll("button").forEach(i=>{const n=i.dataset.v===e;i.classList.toggle("on",n)})}loadingProgress(t,e){this.el["loading-fill"].style.transform=`scaleX(${t})`,this.el["loading-text"].textContent=e}hideLoading(){this.el.loading.classList.add("hidden")}showMenu(){this.hideAll(),this.el.menu.classList.remove("hidden")}hidePanels(){this.el["panel-garage"].classList.add("hidden"),this.el["panel-records"].classList.add("hidden"),this.el["panel-controls"].classList.add("hidden"),this.el["panel-settings"].classList.add("hidden")}showPanel(t){this.hidePanels();const e=t==="garage"?"panel-garage":t==="records"?"panel-records":t==="controls"?"panel-controls":"panel-settings";this.el[e].classList.remove("hidden")}isPanelOpen(){return!this.el["panel-garage"].classList.contains("hidden")||!this.el["panel-records"].classList.contains("hidden")||!this.el["panel-controls"].classList.contains("hidden")||!this.el["panel-settings"].classList.contains("hidden")}setMenuBest(t){const e=$i.find(i=>i.id===t.selectedCar)??$i[0];this.el["menu-rep"].textContent=`${e.name}  ·  ${Math.round(t.rep).toLocaleString()} REP`,this.el["menu-best"].textContent=t.bestTime>0?`BEST SURVIVAL: ${Si(t.bestTime)}s  |  RUNS: ${t.runs}`:"NO SURVIVAL DATA ON RECORD"}renderGarage(t){this.el["garage-rep"].textContent=`${Math.round(t.rep).toLocaleString()} REP`;const e=this.el["garage-cars"];e.innerHTML="";for(const n of $i){const r=t.unlockedCars.includes(n.id),a=t.selectedCar===n.id,o=t.rep>=n.cost,l=document.createElement("div");l.className="gar-card"+(a?" sel":"");const c=document.createElement("div");c.className="gar-top",c.innerHTML=`<span class="gar-name">${n.name}</span><span class="gar-tag">${n.tag}</span>`,l.appendChild(c);const h=document.createElement("div");h.className="gar-stats";const u=["SPD","ACC","DRF","ARM"];for(let p=0;p<4;p++){const x=document.createElement("div");x.className="gar-stat",x.innerHTML=`<span>${u[p]}</span><div class="gbar"><i style="width:${n.stats[p]}%"></i></div>`,h.appendChild(x)}l.appendChild(h);const f=document.createElement("div");f.className="gar-act";const d=document.createElement("button");if(a?(d.className="gar-btn eq",d.textContent="EQUIPPED"):r?(d.className="gar-btn",d.textContent="SELECT",d.addEventListener("click",()=>{this.uiSelect(),this.onSelectCar&&this.onSelectCar(n.id)})):(d.className=o?"gar-btn locked":"gar-btn cant",d.textContent=`UNLOCK ${n.cost.toLocaleString()} REP`,o&&d.addEventListener("click",()=>{this.uiSelect(),this.onUnlockCar&&this.onUnlockCar(n.id)})),f.appendChild(d),!r&&n.heat6Free){const p=document.createElement("span");p.className="gar-note",p.textContent="OR REACH HEAT 6",f.appendChild(p)}l.appendChild(f),e.appendChild(l)}const i=(n,r,a,o)=>{const l=this.el[n];l.innerHTML="",r.forEach((c,h)=>{const u=document.createElement("button");u.className="swatch"+(h===a?" on":""),u.style.background=c.css,u.title=c.name,u.addEventListener("click",()=>{this.uiSelect(),this.onCustomChange&&this.onCustomChange(o,h)}),l.appendChild(u)})};i("garage-paints",jr,t.paintIdx,"paint"),i("garage-neons",Jr,t.neonIdx,"neon"),i("garage-flames",Qr,t.flameIdx,"flame")}renderHistory(t){const e=this.el["records-history"];if(e.innerHTML="",t.length===0){e.innerHTML='<div class="rec-row"><span class="rk">NO RUNS LOGGED YET</span></div>';return}t.forEach((i,n)=>{const r=$i.find(o=>o.id===i.carId)?.name??i.carId.toUpperCase(),a=document.createElement("div");a.className="hist-row",a.innerHTML=`<span class="hist-rank">#${n+1}</span><div><div class="hist-meta">${r} · ${i.mode} · ${i.reason}</div><div class="hist-sub">${Si(i.time)}s · ${i.kills} WRECKS · x${i.bestCombo} · ${i.date}</div></div><span class="hist-score">${Math.round(i.score).toLocaleString()}</span>`,e.appendChild(a)})}updateContracts(t){const e=this.el["hud-contracts"];e.innerHTML="";for(const i of t){const n=document.createElement("div");n.className="ct-row"+(i.done?" done":"");const r=document.createElement("span");r.textContent=i.label;const a=document.createElement("span");a.className="ct-prog",a.textContent=i.done?"✓":`${Math.min(i.target,Math.floor(i.progress))}/${i.target}`,n.appendChild(r),n.appendChild(a),e.appendChild(n)}}setModeBadge(t,e=!1){const i=this.el["hud-mode-badge"];if(!t){i.classList.add("hidden");return}i.classList.remove("hidden"),i.classList.toggle("urgent",e),i.textContent=t}showHUD(){this.hideAll(),this.el.hud.classList.remove("hidden")}hideAll(){for(const t of["menu","hud","pause","gameover"])this.el[t].classList.add("hidden");this.el["hud-drift"].classList.add("hidden"),this.el["hud-combo"].classList.add("hidden"),this.el["hud-combo-mini"].classList.add("hidden"),this.el["hud-shred"].classList.add("hidden"),this.el["hud-slipstream"].classList.add("hidden"),this.el["hud-district"].classList.remove("on"),this.hidePanels(),this.el.busted.classList.add("hidden"),this.clearWarnings(),this.updateThreats([])}updateHUD(t){this.el["hud-time"].textContent=Si(t.time),this.el["hud-best"].textContent=Si(t.best),this.el["hud-score"].textContent=Math.round(t.score).toLocaleString();const e=this.el["hud-combo-mini"];t.comboMult>1?(e.classList.remove("hidden"),e.textContent="x"+t.comboMult):e.classList.add("hidden"),this.el["hud-dist"].textContent=t.dist>=1e3?(t.dist/1e3).toFixed(2)+" km":Math.round(t.dist)+" m",this.el["hud-count"].textContent=String(t.count),this.el["hud-kills"].textContent=String(t.kills),this.el["hud-nearmiss"].textContent=String(t.nearMiss);const i=this.el["hud-speed"],n=Math.round(t.speed);i.textContent=String(n),i.classList.toggle("fast",n>=250&&n<320),i.classList.toggle("hyper",n>=320&&n<380),i.classList.toggle("mach",n>=380),this.el["hud-gear"].textContent=t.gear===0?"R":"D"+t.gear;const r=this.el["rpm-fill"];r.style.strokeDashoffset=String(245*(1-he(t.rpm)));const a=this.el.speedo;a.classList.toggle("redline",t.rpm>.86),a.classList.toggle("boost",t.overdriveActive||t.driftBoostActive),this.el["hud-slipstream"].classList.toggle("hidden",!t.slipstreaming);const o=this.el["bar-health"];o.style.transform=`scaleX(${t.health/100})`,o.classList.toggle("low",t.health<35),this.el["bar-nitro"].style.transform=`scaleX(${t.nitro/100})`;const l=this.el["bar-overdrive"],c=this.el["overdrive-tag"],h=t.overdriveActive?t.overdriveFrac:t.adrenaline/100;l.style.transform=`scaleX(${he(h)})`;const u=!t.overdriveActive&&t.adrenaline>=100;if(l.classList.toggle("ready",u),l.classList.toggle("active",t.overdriveActive),t.overdriveActive?(c.classList.remove("hidden"),c.textContent="OVERDRIVE"):u?(c.classList.remove("hidden"),c.textContent="[E] READY"):c.classList.add("hidden"),t.revivals!==this.lastRevivals){this.lastRevivals=t.revivals;const g=this.el["hud-revivals"];g&&g.querySelectorAll(".rp").forEach((M,v)=>M.classList.toggle("on",v<t.revivals))}const f=this.el["hud-emp"];t.empCd<=0?(f.classList.add("ready"),f.textContent="EMP [Q] READY"):(f.classList.remove("ready"),f.textContent=`EMP ${Math.ceil(t.empCd)}S`);const d=this.el["hud-shred"];t.tireShredT>0?(d.classList.remove("hidden"),d.textContent=`TIRES SHREDDED ${t.tireShredT.toFixed(1)}S`):d.classList.add("hidden");const p=this.el["evade-row"],x=this.el["bar-evade"];if(t.evade>.02?(p.classList.remove("hidden"),x.style.transform=`scaleX(${Math.min(1,t.evade)})`):p.classList.add("hidden"),t.heat!==this.lastHeatStars){this.lastHeatStars=t.heat;const g=this.el["hud-heat-stars"];g.innerHTML="";for(let m=0;m<6;m++){const M=document.createElement("div");M.className="hs"+(m<t.heat?" on":""),g.appendChild(M)}this.el["hud-heat-name"].textContent=t.heatName}}showMinimap(t){this.el.minimap.style.display=t?"block":"none"}setFps(t){if(t===null){this.el.fps.classList.add("hidden");return}this.el.fps.classList.remove("hidden"),this.el.fps.textContent=t}driftMeter(t,e,i,n=0){this.el["hud-drift"].classList.add("hidden")}updateCombo(t,e,i,n,r){this.el["hud-combo"].classList.add("hidden")}showDistrict(t,e){this.el["hud-district"].classList.remove("on")}hideHint(){this.el["hud-hint"].classList.add("hidden")}showBusted(){this.el.busted.classList.remove("hidden")}hideBusted(){this.el.busted.classList.add("hidden")}bustedProgress(t){this.el["busted-arc"].style.strokeDashoffset=String(326.7*(1-t))}warning(t,e,i=!1,n=!1){}clearWarnings(){for(const t of this.warnings)t.remove();this.warnings.length=0,this.el.warnings.innerHTML=""}tickWarnCooldown(t){this.warnCooldown=Math.max(0,this.warnCooldown-t)}toast(t,e=""){}dispatch(t){}hideDispatch(){this.el.dispatch.style.opacity="0"}redFlash(t){const e=this.el["fx-flash"];e.style.opacity=String(Math.min(.14,t*.4)),setTimeout(()=>{e.style.opacity="0"},90)}damageVignette(t){this.el["fx-damage"].style.opacity=String(t)}slowmoTint(t){this.el["fx-slowmo"].style.opacity=t?"1":"0"}showPause(t){this.el.pause.classList.remove("hidden"),this.el["pause-time"].textContent=`SURVIVED ${Si(t)}s`}hidePause(){this.el.pause.classList.add("hidden")}showPauseSettings(){this.el.pause.classList.add("hidden"),this.el.hud.classList.remove("hidden"),this.showPanel("settings")}showGameOver(t,e){this.hideAll();const i=this.el.gameover,n=t==="ESCAPED!"||t==="RAMPAGE COMPLETE";i.classList.toggle("victory",n),i.classList.remove("hidden"),this.el["go-reason"].textContent=t,this.el["go-sub"].textContent=t==="ESCAPED!"?`${e.carName} BROKE THE LOCKDOWN IN ${e.modeName}.`:t==="RAMPAGE COMPLETE"?`BLITZ COMPLETE IN ${e.carName} — ${e.kills} UNITS WRECKED.`:t==="WRECKED"?"THE CITY CLAIMED ANOTHER CAR.":"THEY TOOK YOU ALIVE. THERE WAS NO WAY OUT.",this.el["go-rep"].textContent=`+${Math.round(e.repEarned).toLocaleString()} REP EARNED  ·  TOTAL: ${Math.round(e.totalRep).toLocaleString()} REP`,this.el["go-time"].textContent=Si(e.finalTime)+"s";const r=e.finalTime>e.bestTime&&e.finalTime>0;this.el["go-newbest"].classList.toggle("hidden",!r);const a=[[Math.round(e.score).toLocaleString(),"FINAL SCORE"],[`x${e.bestCombo}`,"PEAK COMBO"],[Si(e.time)+"s","SURVIVAL TIME"],[e.penalties>0?`-${e.penalties.toFixed(1)}s`:"0.0s","TIME PENALTIES"],[String(e.maxPursuers),"MAX PURSUERS"],[String(e.kills),"UNITS DISABLED"],[String(e.nearMiss),"NEAR MISSES"],[Math.round(e.maxSpeed*3.6)+" km/h","TOP SPEED"],[e.driftMeters>=1e3?(e.driftMeters/1e3).toFixed(2)+" km":Math.round(e.driftMeters)+" m","DISTANCE DRIFTED"],[e.distance>=1e3?(e.distance/1e3).toFixed(2)+" km":Math.round(e.distance)+" m","DISTANCE"],[String(e.pitsSurvived),"PIT MANEUVERS SURVIVED"],[String(e.counterPits),"COUNTER-PITS"],[String(e.empCount),"EMP PULSES"],[String(e.boxesEscaped),"BOX-INS ESCAPED"],[String(e.evades),"TIMES EVADED"],[String(e.breakers),"PURSUIT BREAKERS"],[String(e.routesLearned),"THEY LEARNED YOUR ROUTES"],[Si(Math.max(e.bestTime,e.finalTime))+"s","PERSONAL BEST"]],o=this.el["go-grid"];o.innerHTML="";for(const[l,c]of a){const h=document.createElement("div");h.className="go-cell";const u=document.createElement("div");u.className="gv",u.textContent=l;const f=document.createElement("div");f.className="gk",f.textContent=c,h.appendChild(u),h.appendChild(f),o.appendChild(h)}}fatal(t){this.el.fatal.classList.remove("hidden"),this.el["fatal-msg"].textContent=t}updateCamLabel(t){}}S(ru,"CAM_MODES",ls);class iv{constructor(){S(this,"keys",new Set);S(this,"pressedThisFrame",new Set);S(this,"edgeKeys",new Set);S(this,"throttle",0);S(this,"brake",0);S(this,"steer",0);S(this,"handbrake",0);S(this,"nitro",0);S(this,"lookBack",!1);S(this,"gamepadIndex",-1);S(this,"gpCache",null);S(this,"gpPrev",[]);S(this,"lastShiftT",0);S(this,"shiftDoubleTap",!1);S(this,"enabled",!0);S(this,"onAnyInput",null);S(this,"keydown",t=>{if(t.repeat){hh.includes(t.code)&&t.preventDefault();return}if(hh.includes(t.code)&&t.preventDefault(),this.keys.add(t.code),this.edgeKeys.add(t.code),t.code==="ShiftLeft"||t.code==="ShiftRight"){const e=performance.now()/1e3;e-this.lastShiftT<=.28?(this.shiftDoubleTap=!0,this.lastShiftT=0):this.lastShiftT=e}this.onAnyInput&&this.onAnyInput()});S(this,"keyup",t=>{this.keys.delete(t.code)})}attach(){window.addEventListener("keydown",this.keydown,{passive:!1}),window.addEventListener("keyup",this.keyup,{passive:!1}),window.addEventListener("blur",()=>{this.keys.clear(),this.gpCache=null})}setEnabled(t){this.enabled=t}kdown(t){return this.keys.has(t)}kedge(t){return this.edgeKeys.has(t)}poll(){let t=this.kdown("KeyW")||this.kdown("ArrowUp")?1:0,e=this.kdown("KeyS")||this.kdown("ArrowDown")?1:0,i=0;(this.kdown("KeyA")||this.kdown("ArrowLeft"))&&(i-=1),(this.kdown("KeyD")||this.kdown("ArrowRight"))&&(i+=1);let n=this.kdown("Space")?1:0,r=this.kdown("ShiftLeft")||this.kdown("ShiftRight")?1:0,a=this.kdown("KeyV");this.pollGamepad();const o=this.gpCache;if(o){const l=o.axes[0]??0;Math.abs(l)>.12&&(i=l);const c=o.buttons[7]?.value??0,h=o.buttons[6]?.value??0;c>.05&&(t=Math.max(t,c)),h>.05&&(e=Math.max(e,h)),o.buttons[0]?.pressed&&(n=1),o.buttons[2]?.pressed&&(r=1),o.buttons[11]?.pressed&&(a=!0)}this.throttle=t,this.brake=e,this.steer=i,this.handbrake=n,this.nitro=r,this.lookBack=a}pollGamepad(){if(!navigator.getGamepads)return;const t=navigator.getGamepads();let e=null;for(const i of t)if(i&&i.connected){e=i;break}if(this.gpCache=e,e){this.gamepadIndex=e.index;for(let i=0;i<e.buttons.length;i++){const n=e.buttons[i].pressed,r=this.gpPrev[i]??!1;n&&!r&&this.edgeKeys.add("GP"+i),this.gpPrev[i]=n}}}cameraPressed(){return this.kedge("KeyC")||this.edgeKeys.has("GP3")}resetPressed(){return this.kedge("KeyR")||this.edgeKeys.has("GP1")}pausePressed(){return this.kedge("Escape")||this.edgeKeys.has("GP9")}overdrivePressed(){return this.kedge("KeyE")||this.edgeKeys.has("GP5")||this.shiftDoubleTap}empPressed(){return this.kedge("KeyQ")||this.edgeKeys.has("GP4")}quickRestartPressed(){return this.kedge("Tab")}confirmPressed(){return this.kedge("Enter")||this.kedge("Space")||this.edgeKeys.has("GP0")}navUp(){return this.kedge("KeyW")||this.kedge("ArrowUp")||this.edgeKeys.has("GP12")}navDown(){return this.kedge("KeyS")||this.kedge("ArrowDown")||this.edgeKeys.has("GP13")}navLeft(){return this.kedge("KeyA")||this.kedge("ArrowLeft")||this.edgeKeys.has("GP14")}navRight(){return this.kedge("KeyD")||this.kedge("ArrowRight")||this.edgeKeys.has("GP15")}anyEdge(){return this.edgeKeys.size>0}endFrame(){this.edgeKeys.clear(),this.pressedThisFrame.clear(),this.shiftDoubleTap=!1}}const hh=["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","Escape","Tab"],au="noescape.settings.v1",ou="noescape.records.v1",lo={bestTime:0,bestMaxPursuers:0,bestKills:0,bestDistance:0,bestNearMiss:0,bestScore:0,bestCombo:0,rep:0,totalRep:0,unlockedCars:["vex01"],selectedCar:"vex01",paintIdx:0,neonIdx:0,flameIdx:0,heat6Unlocked:!1,history:[],runs:0,lastTime:0};function nv(){try{const s=localStorage.getItem(au);if(!s)return{...Qa};const t=JSON.parse(s);return{...Qa,...t}}catch{return{...Qa}}}function sv(s){try{localStorage.setItem(au,JSON.stringify(s))}catch{}}function rv(){try{const s=localStorage.getItem(ou);if(!s)return{...lo,unlockedCars:["vex01"],history:[]};const t=JSON.parse(s),e={...lo,...t};return e.unlockedCars=Array.isArray(e.unlockedCars)&&e.unlockedCars.length>0?Array.from(new Set(["vex01",...e.unlockedCars])):["vex01"],e.unlockedCars.includes(e.selectedCar)||(e.selectedCar="vex01"),e.history=Array.isArray(e.history)?e.history.slice(0,10):[],e}catch{return{...lo,unlockedCars:["vex01"],history:[]}}}function Dn(s){try{localStorage.setItem(ou,JSON.stringify(s))}catch{}}class av{constructor(t){S(this,"renderer");S(this,"city");S(this,"effects");S(this,"meshes");S(this,"minimap");S(this,"player",new Hx);S(this,"director");S(this,"physics",new jx);S(this,"traffic",new Qx);S(this,"audio",new ev);S(this,"ui",new ru);S(this,"input",new iv);S(this,"settings");S(this,"records");S(this,"mode","boot");S(this,"time",0);S(this,"penalties",0);S(this,"kills",0);S(this,"nearMiss",0);S(this,"bustT",0);S(this,"revivals",Ei.startCount);S(this,"revivalKillsAcc",0);S(this,"pitsSurvived",0);S(this,"score",0);S(this,"comboPts",0);S(this,"comboMult",0);S(this,"comboT",0);S(this,"comboAction","");S(this,"bestCombo",0);S(this,"empCount",0);S(this,"empTotalHits",0);S(this,"counterPits",0);S(this,"gameMode","endless");S(this,"contracts",[]);S(this,"contractRep",0);S(this,"checkpoint",null);S(this,"heatTimeOffset",0);S(this,"rampageLimit",120);S(this,"runRng",Math.random);S(this,"backfireT",0);S(this,"fxPulse",0);S(this,"overdriveBlend",0);S(this,"driftComboAcc",0);S(this,"lastDistrictId","core");S(this,"airStartX",0);S(this,"airStartZ",0);S(this,"airClearedCops",!1);S(this,"airClearedSpike",!1);S(this,"pitActive",!1);S(this,"hintT",0);S(this,"goTimer",null);S(this,"hitStopT",0);S(this,"fovPulse",0);S(this,"menuAngle",0);S(this,"goAngle",0);S(this,"goConfirmT",0);S(this,"camModeIdx",0);S(this,"camPos",new I(0,6,-14));S(this,"camLook",new I);S(this,"trauma",0);S(this,"fov",64);S(this,"timeScale",1);S(this,"slowmoT",0);S(this,"slowmoCd",0);S(this,"warned100",!1);S(this,"surroundedCd",0);S(this,"critCd",0);S(this,"noWayOutCd",0);S(this,"lastHeatTier",0);S(this,"prevAirborne",!1);S(this,"prevNitro",!1);S(this,"driftToastStage",0);S(this,"wreckSmokeT",0);S(this,"speedMilestone",0);S(this,"slipstreamT",0);S(this,"frameAcc",0);S(this,"frameN",0);S(this,"fpsTimer",0);S(this,"avgMs",16);S(this,"hudT",0);S(this,"mapT",0);S(this,"threatScratch",[]);S(this,"threatCands",[null,null,null,null,null,null]);S(this,"threatDists",[1/0,1/0,1/0,1/0,1/0,1/0]);S(this,"tmpV",new I);S(this,"tmpV2",new I);S(this,"tmpCamDir",new I);S(this,"shadowScratch",[]);this.settings=nv(),this.records=rv(),this.renderer=new mx(t),this.renderer.setQuality(this.settings.quality),this.renderer.setAdaptive(this.settings.adaptive),this.city=new _x,this.city.build(this.renderer.scene,this.renderer.renderer),this.effects=new Sx(this.renderer.scene);const e=nc[xt(this.settings.quality,0,3)];this.effects.budget=e.particles,this.effects.streaksEnabled=e.streaks,this.meshes=new Fx(this.renderer.scene),this.meshes.sirenLightsEnabled=this.settings.quality>=1,this.director=new Zx(this.meshes,this.effects),this.minimap=new Bx(document.getElementById("minimap")),this.wireUI(),this.input.attach(),this.input.onAnyInput=()=>this.audio.init(),this.player.reset(0,0,0),this.meshes.syncTraffic([],0,0,.016),this.audio.volumes={music:this.settings.musicVol/100,sfx:this.settings.sfxVol/100,engine:this.settings.engineVol/100},this.ui.reflectSettings(this.settings),this.ui.showMinimap(this.settings.minimap),this.ui.setMode(this.gameMode),this.applySelectedCar(),this.ui.setMenuBest(this.records),this.director.spawnPatrols(this.city,12,this.player),this.mode="menu",this.ui.showMenu(),this.resize()}wireUI(){this.ui.uiMove=()=>this.audio.uiMove(),this.ui.uiSelect=()=>this.audio.uiSelect(),this.ui.onAction=t=>{switch(this.audio.init(),t){case"start":this.audio.uiSelect(),this.startRun();break;case"garage":this.ui.renderGarage(this.records),this.ui.showPanel("garage");break;case"records":this.ui.showPanel("records"),this.renderRecords();break;case"controls":this.ui.showPanel("controls");break;case"settings":this.ui.showPanel("settings");break;case"close-panel":this.audio.uiBack(),this.mode==="paused"&&this.ui.showPause(this.time);break;case"resume":this.resume();break;case"restart":this.audio.uiSelect(),this.startRun();break;case"pause-settings":this.ui.showPauseSettings();break;case"quit":this.audio.uiBack(),this.toMenu();break}},this.ui.onModeChange=t=>{this.gameMode=t},this.ui.onSelectCar=t=>{this.records.unlockedCars.includes(t)&&(this.records.selectedCar=t,Dn(this.records),this.applySelectedCar(),this.ui.renderGarage(this.records),this.ui.setMenuBest(this.records))},this.ui.onUnlockCar=t=>{const e=$i.find(i=>i.id===t);!e||this.records.unlockedCars.includes(t)||this.records.rep<e.cost||(this.records.rep-=e.cost,this.records.unlockedCars.push(t),this.records.selectedCar=t,Dn(this.records),this.applySelectedCar(),this.ui.renderGarage(this.records),this.ui.setMenuBest(this.records),this.audio.checkpointChime())},this.ui.onCustomChange=(t,e)=>{t==="paint"?this.records.paintIdx=xt(e,0,jr.length-1):t==="neon"?this.records.neonIdx=xt(e,0,Jr.length-1):this.records.flameIdx=xt(e,0,Qr.length-1),Dn(this.records),this.applySelectedCar(),this.ui.renderGarage(this.records)},this.ui.onSettingChanged=(t,e)=>{const i=this.settings;i[t]=e,sv(this.settings),this.applySettings(t)}}applySettings(t){const e=this.settings;switch(t){case"quality":{this.renderer.setQuality(e.quality);const i=nc[xt(e.quality,0,3)];this.effects.budget=i.particles,this.effects.streaksEnabled=i.streaks,this.meshes.sirenLightsEnabled=e.quality>=1;break}case"adaptive":this.renderer.setAdaptive(e.adaptive);break;case"musicVol":case"sfxVol":case"engineVol":this.audio.setVolumes(e.musicVol/100,e.sfxVol/100,e.engineVol/100);break;case"minimap":this.ui.showMinimap(e.minimap);break;case"showFps":e.showFps||this.ui.setFps(null);break}}applySelectedCar(){const t=$i.find(r=>r.id===this.records.selectedCar)??$i[0],e=jr[xt(this.records.paintIdx,0,jr.length-1)].hex,i=Jr[xt(this.records.neonIdx,0,Jr.length-1)].hex,n=Qr[xt(this.records.flameIdx,0,Qr.length-1)].hex;return this.player.applyCarSpec(t),this.meshes.applyPlayerStyle(t,e,i,n),t}renderRecords(){const t=this.records,e=[["BEST SURVIVAL",t.bestTime>0?Si(t.bestTime)+"s":"---",!0],["BEST SCORE",t.bestScore>0?Math.round(t.bestScore).toLocaleString():"---",!0],["TOTAL REP EARNED",Math.round(t.totalRep).toLocaleString()+" REP",!1],["PEAK COMBO",t.bestCombo>0?"x"+t.bestCombo:"---",!1],["LAST RUN",t.lastTime>0?Si(t.lastTime)+"s":"---",!1],["TOTAL PURSUITS",String(t.runs),!1],["MAX PURSUERS",t.bestMaxPursuers>0?String(t.bestMaxPursuers):"---",!1],["UNITS DISABLED",t.bestKills>0?String(t.bestKills):"---",!1],["NEAR MISSES",t.bestNearMiss>0?String(t.bestNearMiss):"---",!1],["BEST DISTANCE",t.bestDistance>0?t.bestDistance>=1e3?(t.bestDistance/1e3).toFixed(2)+" km":Math.round(t.bestDistance)+" m":"---",!1]],i=document.getElementById("records-body");i.innerHTML="";for(const[n,r,a]of e){const o=document.createElement("div");o.className="rec-row";const l=document.createElement("span");l.className="rk",l.textContent=n;const c=document.createElement("span");c.className="rv"+(a?" gold":""),c.textContent=r,o.appendChild(l),o.appendChild(c),i.appendChild(o)}this.ui.renderHistory(t.history)}resize(){this.renderer.resize(window.innerWidth,window.innerHeight)}startRun(){if(document.activeElement?.blur?.(),this.goTimer!==null&&(clearTimeout(this.goTimer),this.goTimer=null),this.mode="playing",this.time=0,this.penalties=0,this.kills=0,this.nearMiss=0,this.bustT=0,this.revivals=Ei.startCount,this.revivalKillsAcc=0,this.trauma=0,this.timeScale=1,this.slowmoT=0,this.slowmoCd=0,this.warned100=!1,this.surroundedCd=0,this.critCd=0,this.noWayOutCd=0,this.lastHeatTier=0,this.driftToastStage=0,this.speedMilestone=0,this.slipstreamT=0,this.pitsSurvived=0,this.score=0,this.comboPts=0,this.comboMult=0,this.comboT=0,this.comboAction="",this.bestCombo=0,this.empCount=0,this.empTotalHits=0,this.counterPits=0,this.contractRep=0,this.backfireT=0,this.fxPulse=0,this.overdriveBlend=0,this.driftComboAcc=0,this.lastDistrictId="core",this.airStartX=0,this.airStartZ=0,this.airClearedCops=!1,this.airClearedSpike=!1,this.pitActive=!1,this.hintT=8,this.hitStopT=0,this.fovPulse=0,this.physics.events.length=0,this.gameMode==="daily"){const e=new Date,i=e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate();this.runRng=vx(i)}else this.runRng=Math.random;this.heatTimeOffset=this.gameMode==="rampage"?30:this.gameMode==="gauntlet"?60:0,this.applySelectedCar(),this.player.reset(0,0,0),this.city.reset(),this.director.reset(),this.meshes.syncTraffic([],0,0,.016),this.effects.clear(),this.ui.hideAll(),this.ui.hideDispatch(),this.ui.showHUD(),this.ui.showMinimap(this.settings.minimap),this.ui.lastHeatStars=-1,this.dealContracts(),this.ui.updateContracts(this.contracts),this.gameMode==="gauntlet"?(this.checkpoint=this.makeCheckpoint(1),this.ui.setModeBadge("GAUNTLET CP 1/10"),this.ui.warning("GAUNTLET PROTOCOL","REACH ALL 10 BEACONS UNDER HEAT 4+ LOCKDOWN",!0,!0)):this.gameMode==="rampage"?(this.checkpoint=null,this.ui.setModeBadge("RAMPAGE 2:00.00"),this.ui.warning("RAMPAGE BLITZ","2 MINUTES — WRECK EVERYTHING IN SIGHT",!1,!0)):this.gameMode==="daily"?(this.checkpoint=null,this.ui.setModeBadge("DAILY RUN"),this.ui.warning("DAILY PURSUIT","TODAY'S CONTRACTS ARE LIVE.",!0,!0)):(this.checkpoint=null,this.ui.setModeBadge(null),this.ui.warning("THEY ARE COMING.","SURVIVE.",!1,!0)),this.audio.init(),this.audio.music.setOverdrive(!1),this.audio.musicTier(0),this.audio.duckMusic();const t=th.CHASE;this.camPos.set(this.player.x,t.height,this.player.z-t.dist),this.camLook.set(this.player.x,1,this.player.z+t.look)}toMenu(){this.goTimer!==null&&(clearTimeout(this.goTimer),this.goTimer=null),this.mode="menu",this.city.reset(),this.director.reset(),this.effects.clear(),this.player.reset(0,0,0),this.meshes.syncTraffic([],0,0,.016),this.director.spawnPatrols(this.city,12,this.player),this.ui.hideAll(),this.ui.hideDispatch(),this.ui.showMenu(),this.ui.setMenuBest(this.records),this.ui.hidePanels(),this.audio.music.setOverdrive(!1),this.audio.musicTier(0)}resume(){this.mode==="paused"&&(document.activeElement?.blur?.(),this.mode="playing",this.ui.hidePause(),this.audio.init())}pause(){this.mode==="playing"&&(this.mode="paused",this.ui.showPause(this.time),this.audio.uiBack())}frame(t){const e=Math.min(t/1e3,.06666666666666667);this.input.poll(),this.hitStopT=0;const i=this.slowmoT>0?.55:1;this.timeScale=Xi(this.timeScale,i,16,e),this.slowmoT>0&&(this.slowmoT-=e),this.slowmoCd=Math.max(0,this.slowmoCd-e);const n=e*this.timeScale;switch(this.mode){case"boot":this.renderer.render();break;case"menu":this.updateMenu(e);break;case"playing":this.updatePlaying(n,e);break;case"paused":this.updatePaused(e);break;case"gameover":this.updateGameOver(e);break}if(this.input.endFrame(),this.ui.tickWarnCooldown(e),this.frameAcc+=t,this.frameN++,this.fpsTimer+=e,this.fpsTimer>=1){this.avgMs=this.frameAcc/Math.max(1,this.frameN);const r=Math.round(1e3/Math.max(1,this.avgMs));this.settings.showFps&&this.ui.setFps(`${r} FPS`),this.mode==="playing"&&this.renderer.autoScale(this.avgMs)==="down"&&this.ui.toast("RESOLUTION SCALED FOR PERFORMANCE","bad"),this.frameAcc=0,this.frameN=0,this.fpsTimer=0}}updateMenu(t){if(this.input.confirmPressed()&&!this.ui.isPanelOpen()&&!(document.activeElement instanceof HTMLButtonElement)){this.audio.init(),this.audio.uiSelect(),this.startRun();return}this.menuAngle+=t*.16;const e=17;this.camPos.set(this.player.x+Math.sin(this.menuAngle)*e,4.6+Math.sin(this.menuAngle*.6)*1.2,this.player.z+Math.cos(this.menuAngle)*e),this.camLook.set(this.player.x,1,this.player.z),this.renderer.camera.position.copy(this.camPos),this.renderer.camera.lookAt(this.camLook),this.renderer.camera.fov=Xi(this.renderer.camera.fov,52,4,t),this.renderer.camera.updateProjectionMatrix(),this.renderer.setPostFX(performance.now()/1e3,.12,0),this.director.update(t,this.player,0,this.city,0,!1),this.syncVisuals(t,0,!1),this.effects.update(t,performance.now()/1e3),this.city.update(performance.now()/1e3,t,this.settings.reducedFlash,this.camPos.x,this.camPos.z),this.renderer.camera.getWorldDirection(this.tmpCamDir),this.audio.update(t,this.player,this.director.police,this.director.helis,this.camPos.x,this.camPos.y,this.camPos.z,!1,!1,this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z),this.renderer.render()}updatePaused(t){if(this.input.quickRestartPressed()){this.audio.uiSelect(),this.startRun();return}if(this.input.pausePressed()){this.ui.isPanelOpen()?(this.ui.hidePanels(),this.ui.showPause(this.time)):this.resume();return}this.renderer.camera.getWorldDirection(this.tmpCamDir),this.audio.update(t,this.player,this.director.police,this.director.helis,this.renderer.camera.position.x,this.renderer.camera.position.y,this.renderer.camera.position.z,!0,!1,this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z),this.renderer.render()}updatePlaying(t,e){const i=this.input;if(i.pausePressed()){this.pause();return}if(i.quickRestartPressed()){this.audio.uiSelect(),this.startRun();return}i.cameraPressed()&&(this.camModeIdx=(this.camModeIdx+1)%ls.length,this.audio.uiSelect(),this.ui.toast("CAMERA: "+ls[this.camModeIdx])),i.resetPressed()&&this.resetVehicle();const n=this.player;if(this.bustT>.35&&this.revivals>0&&(i.handbrake>.5||i.nitro>.5||i.overdrivePressed())&&this.triggerRevival(),i.overdrivePressed()&&n.adrenaline>=100&&!n.overdriveActive&&this.activateOverdrive(),i.empPressed()&&n.empCd<=0&&this.activateEmp(),n.inThrottle=i.throttle,n.inBrake=i.brake,n.inSteer=xt(i.steer,-1,1),n.inHandbrake=i.handbrake,n.inNitro=i.nitro,this.time+=t,this.score+=t*12*this.director.heat,this.comboT>0&&(this.comboT-=e,this.comboT<=0&&this.comboPts>0)){const c=Math.round(this.comboPts*this.comboMult);this.score+=c,this.comboMult>=3&&this.ui.toast(`COMBO BANKED +${c.toLocaleString()}`,"gold"),this.comboPts=0,this.comboMult=0,this.comboAction=""}if(n.slipstreaming=!1,n.speed>30&&n.inThrottle>.3&&!n.airborne&&!n.reversing){const c=Math.sin(n.heading),h=Math.cos(n.heading);for(let u=0;u<this.director.police.length;u++){const f=this.director.police[u];if(!f.active||f.hidden||f.state==="WRECK"||f.state==="GONE")continue;const d=f.x-n.x,p=f.z-n.z,x=d*c+p*h;if(x<6||x>28)continue;if(Math.abs(d*h-p*c)<3&&Math.abs(ne(f.heading-n.heading))<.45){n.slipstreaming=!0;break}}}n.slipstreaming?(this.slipstreamT+=e,this.slipstreamT>=1.2&&(this.slipstreamT=0,this.addCombo(80,"SLIPSTREAM",5,0))):this.slipstreamT=0,n.update(t,{groundHeightAt:(c,h,u)=>this.city.groundHeightAt(c,h,u),groundInfoAt:(c,h,u)=>this.city.groundInfoAt(c,h,u),isOnRoad:(c,h)=>this.city.graph.isOnRoad(c,h)}),n.driftBoostEvent&&(n.nitro=Math.min(be.nitroMax,n.nitro+16),this.audio.driftBoostRoar(),this.fovPulse=Math.max(this.fovPulse,7.5),this.fxPulse=Math.max(this.fxPulse,.35),this.trauma=Math.min(1,this.trauma+.1),this.addCombo(320,"DRIFT SLINGSHOT!",16),this.ui.toast("DRIFT SLINGSHOT!  +SPEED +NITRO","gold"));const r=n.speed*3.6,a=r>=400?4:r>=350?3:r>=300?2:r>=250?1:0;a>this.speedMilestone&&(this.speedMilestone=a,a===1?(n.addAdrenaline(6),this.ui.toast("250 KM/H! OVERDRIVE CHARGING")):a===2?(n.addAdrenaline(10),this.ui.toast("300 KM/H! HYPER VELOCITY","gold")):a===3?(n.addAdrenaline(14),this.ui.toast("350 KM/H! INSANE SPEED","gold")):a===4&&(n.addAdrenaline(20),this.ui.toast("400 KM/H! MACH STREET!","gold"))),this.director.update(t,n,this.time+this.heatTimeOffset,this.city,this.settings.density,!0),this.physics.step(t,n,this.director.police,this.city,this.effects,this.slowmoT>0),this.processEvents(),this.processDirectorEvents();for(const c of this.director.police)if(c.active&&c.state!=="WRECK"&&c.state!=="GONE"&&c.health<=0){const h=Yt(c.x,c.z,n.x,n.z)<9||c.lastPlayerHitT>0;this.director.wreck(c,h,this.effects)}if(n.wrecked)if(this.revivals>0)this.triggerRevival();else{this.effects.explosion(n.x,n.y+.8,n.z,!0),this.audio.wreckBoom(),this.gameOver("WRECKED");return}if(this.updateBusted(t),n.airborne&&!this.prevAirborne&&n.vy>3&&(this.trauma=Math.min(1,this.trauma+.18),this.ui.toast("AIRBORNE"),this.audio.nitroWhoosh(),this.addCombo(200,"AIRBORNE",ii.gainJump),this.airStartX=n.x,this.airStartZ=n.z,this.airClearedCops=!1,this.airClearedSpike=!1),n.airborne&&n.y>1.2){if(!this.airClearedCops){for(const c of this.director.police)if(!(!c.active||c.state==="GONE"||c.state==="WRECK"||c.hidden)&&Yt(n.x,n.z,c.x,c.z)<7.5){this.airClearedCops=!0;break}}if(!this.airClearedSpike){for(const c of this.director.spikes)if(c.active&&Yt(n.x,n.z,c.x,c.z)<8.5){this.airClearedSpike=!0;break}}}if(!n.airborne&&this.prevAirborne){const c=Yt(n.x,n.z,this.airStartX,this.airStartZ);this.airClearedSpike?(this.addCombo(450,"JUMPED THE SPIKES!",20),n.nitro=Math.min(be.nitroMax,n.nitro+22),this.ui.toast("JUMPED THE SPIKES!  +NITRO","gold")):this.airClearedCops&&(this.addCombo(400,"CLEARED THE BLOCK!",18),n.nitro=Math.min(be.nitroMax,n.nitro+20),this.ui.toast("AIRBORNE ESCAPE!  +NITRO","gold")),c>22&&(this.addCombo(Math.round(c*12),`MEGA JUMP ${Math.round(c)}M`,16),n.nitro=Math.min(be.nitroMax,n.nitro+18),this.effects.spawnSpark(n.x,n.y+.25,n.z,22,4,8,!1)),n.landedHard&&(this.trauma=Math.min(1,this.trauma+.22),this.audio.landHard(),this.effects.spawnSmoke(n.x,n.y+.35,n.z,5,!1,.45))}this.prevAirborne=n.airborne;const o=this.city.sampleRepairBay(n.x,n.z);o&&(o.cooldown=js.cooldown,n.health=Math.min(n.maxHealth,n.health+js.heal),n.tireShredT=0,n.spinT=0,n.nitro=Math.min(be.nitroMax,n.nitro+js.nitro),this.effects.repairWave(o.x,o.z),this.audio.repairChime(),this.fxPulse=Math.max(this.fxPulse,.5),this.addCombo(250,"PIT STOP REPAIR",14),this.ui.toast("REPAIR BAY — HULL +45 · FRESH TIRES","gold"));const l=this.city.sampleSpeedTrap(n.x,n.z);if(l){const c=Math.round(n.speed*3.6),h=c>=ds.star3?3:c>=ds.star2?2:c>=ds.star1?1:0;l.cooldown=ds.cooldown,l.bestKmh=Math.max(l.bestKmh,c);const u=h>0?" "+"★".repeat(h):"";n.nitro=Math.min(be.nitroMax,n.nitro+16+h*8),this.audio.speedTrapFlash(Math.max(1,h)),this.effects.empWave(l.x,l.z,12),this.fovPulse=Math.max(this.fovPulse,6.5),this.fxPulse=Math.max(this.fxPulse,.35),this.addCombo(250+h*250,`SPEED TRAP ${c} KM/H${u}`,12+h*6),this.ui.toast(`SPEED TRAP: ${c} KM/H${u}  +NITRO`,h>=2?"gold":"")}if(this.director.heat>=6&&!this.records.heat6Unlocked&&(this.records.heat6Unlocked=!0,this.records.unlockedCars.includes("wraith")||(this.records.unlockedCars.push("wraith"),this.ui.toast("HEAT 6 REACHED — WRAITH ∞ UNLOCKED IN GARAGE!","gold")),Dn(this.records)),this.gameMode==="rampage"){const c=Math.max(0,this.rampageLimit-this.time);if(this.ui.setModeBadge(`RAMPAGE ${Si(c)}`,c<=15),c<=0){this.score+=1500,this.audio.checkpointChime(),this.gameOver("RAMPAGE COMPLETE");return}}else if(this.gameMode==="gauntlet"&&this.checkpoint&&this.checkpoint.active){const c=this.checkpoint;if(this.ui.setModeBadge(`GAUNTLET CP ${c.index}/${c.total}`),Yt(n.x,n.z,c.x,c.z)<=c.radius)if(this.audio.checkpointChime(),this.effects.repairWave(c.x,c.z),n.health=Math.min(n.maxHealth,n.health+20),n.nitro=Math.min(be.nitroMax,n.nitro+35),this.fxPulse=Math.max(this.fxPulse,.55),this.addCombo(500,`CHECKPOINT ${c.index}/${c.total}`,20),c.index>=c.total){this.score+=3e3,this.checkpoint.active=!1,this.gameOver("ESCAPED!");return}else this.checkpoint=this.makeCheckpoint(c.index+1),this.ui.toast(`CHECKPOINT ${c.index}/${c.total} CLEARED!`,"gold")}if(this.time>2){const c=this.city.districtAt(n.x,n.z);c.id!==this.lastDistrictId&&(this.lastDistrictId=c.id,this.ui.showDistrict(c.name,c.color))}if(this.backfireT=Math.max(0,this.backfireT-e),n.gearShiftEvent===1){this.backfireT=.14,this.audio.gearPop(!0),this.trauma=Math.min(1,this.trauma+.04);const c=Math.sin(n.heading),h=Math.cos(n.heading);this.effects.spawnSpark(n.x-c*2.5,.32,n.z-h*2.5,6,1.5,5,!0)}if(n.tireShredT>0&&n.speed>10&&!n.airborne){const c=Math.sin(n.heading),h=Math.cos(n.heading),u=h,f=-c;Math.random()<.5&&this.effects.spawnSpark(n.x-c*1.66+u*1.04,.2,n.z-h*1.66+f*1.04,2,1.4,4,!0),Math.random()<.5&&this.effects.spawnSpark(n.x-c*1.66-u*1.04,.2,n.z-h*1.66-f*1.04,2,1.4,4,!0)}if(n.nitroActive&&!this.prevNitro&&(this.audio.nitroWhoosh(),this.trauma=Math.min(1,this.trauma+.12)),this.prevNitro=n.nitroActive,n.slip>.22&&n.speed>8&&!n.airborne){const c=Math.sin(n.heading),h=Math.cos(n.heading),u=h,f=-c,d=n.x-c*1.66+u*1.04,p=n.z-h*1.66+f*1.04,x=n.x-c*1.66-u*1.04,g=n.z-h*1.66-f*1.04;this.effects.addSkid(d,p,x,g,n.slip,performance.now()/1e3);const m=n.drifting?2:1,M=.35+he(Math.abs(n.driftAngle)/.6)*.5;Math.random()<.65&&this.effects.spawnSmoke(d,.28,p,m,!1,M),Math.random()<.65&&this.effects.spawnSmoke(x,.28,g,m,!1,M)}else this.effects.endSkid();if(n.drifting&&n.speed>10?(this.driftComboAcc+=e,this.driftComboAcc>=1.2&&(this.driftComboAcc=0,this.addCombo(160,"SIDEWAYS DRIFT",ii.gainDriftSec*1.2))):this.driftComboAcc=0,n.driftNitroPool>=1){const c=Math.floor(n.driftNitroPool);n.driftNitroPool-=c,n.nitro=Math.min(be.nitroMax,n.nitro+c)}if(n.driftT>1.6&&this.driftToastStage===0&&(this.driftToastStage=1,this.ui.toast("SIDEWAYS. +NITRO","gold")),n.driftMeters>500&&this.driftToastStage===1&&(this.driftToastStage=2,this.ui.toast("500M DRIFTED. STYLE POINTS","gold")),n.driftMeters>2e3&&this.driftToastStage===2&&(this.driftToastStage=3,this.ui.toast("GHOST OF KOWLOON. 2KM SIDEWAYS","gold")),this.effects.updatePlayerTrails(e,n.x,n.y,n.z,n.heading,n.speed,n.braking,n.nitroActive,n.overdriveActive,n.driftBoostT>0),n.speed>48&&!n.airborne&&this.effects.budget>=.4){const c=Math.sin(n.heading),h=Math.cos(n.heading),u=h,f=-c;Math.random()<.6&&(this.effects.spawnSpray(n.x-c*1.7+u*1,.22,n.z-h*1.7+f*1,n.vx,n.vz),this.effects.spawnSpray(n.x-c*1.7-u*1,.22,n.z-h*1.7-f*1,n.vx,n.vz))}if((n.nitroActive||n.overdriveActive||n.driftBoostT>0)&&this.effects.streaksEnabled){const c=Math.sin(n.heading),h=Math.cos(n.heading),u=h,f=-c;for(const d of[-.58,.58])this.effects.spawnStreak(n.x-c*2.7+u*d,.34,n.z-h*2.7+f*d,-n.vx*.42,0,-n.vz*.42,n.overdriveActive?.5:.38)}if(this.wreckSmokeT-=e,this.wreckSmokeT<=0){this.wreckSmokeT=.09;for(const c of this.director.police)!c.active||c.state!=="WRECK"||Math.abs(c.x-n.x)>110||Math.abs(c.z-n.z)>110||Math.random()<.5&&this.effects.spawnSmoke(c.x,c.y+1,c.z,1,!1,.15)}if(n.health<45){const c=Math.sin(n.heading),h=Math.cos(n.heading);Math.random()<(n.health<25?.5:.22)&&this.effects.spawnSmoke(n.x+c*1.8,.9,n.z+h*1.8,1,n.health<25)}this.hintT>0&&(this.hintT-=e,this.hintT<=0&&this.ui.hideHint()),this.pitActive&&n.spinT<=0&&!n.wrecked&&(this.pitActive=!1,this.pitsSurvived++,this.addCombo(300,"PIT SAVED",16),this.ui.toast("PIT SURVIVED","gold")),this.fxPulse=Xi(this.fxPulse,0,6,e),this.overdriveBlend=Xi(this.overdriveBlend,n.overdriveActive?1:0,6,e),this.audio.music.setOverdrive(n.overdriveActive),this.updateWarnings(e),this.updateCamera(e,n),this.updateAudioTier(),this.syncVisuals(t,this.time,!0),this.effects.update(e,performance.now()/1e3),this.city.update(performance.now()/1e3,e,this.settings.reducedFlash,this.renderer.camera.position.x,this.renderer.camera.position.z),this.renderer.camera.getWorldDirection(this.tmpCamDir),this.audio.update(e,n,this.director.police,this.director.helis,this.renderer.camera.position.x,this.renderer.camera.position.y,this.renderer.camera.position.z,!1,this.timeScale<.9,this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z),this.ui.slowmoTint(this.timeScale<.9),this.hudT-=e,this.hudT<=0&&(this.hudT=.05,this.ui.updateHUD({time:Math.max(0,this.time-this.penalties),best:this.records.bestTime,score:this.score,dist:n.distance,count:this.director.stats.activeCount,kills:this.kills,nearMiss:this.nearMiss,heat:this.director.heat,heatName:this.director.heatName,speed:n.speed*3.6,gear:n.gear,rpm:n.rpm,health:n.health/n.maxHealth*100,nitro:n.nitro,evade:this.director.evadeProgress,adrenaline:n.adrenaline,overdriveActive:n.overdriveActive,overdriveFrac:n.overdriveT/ii.duration,empCd:n.empCd,tireShredT:n.tireShredT,slipstreaming:n.slipstreaming,driftBoostActive:n.driftBoostT>0,revivals:this.revivals,comboMult:this.comboMult}),this.evaluateContracts(),this.ui.updateCombo(this.comboMult,this.comboPts,this.comboT/no.window,this.comboAction,this.comboT>0&&this.comboPts>0),this.ui.driftMeter(Math.round(Math.abs(n.driftAngle)*57.2958),n.drifting&&n.speed>10,he(Math.abs(n.driftAngle)/.7),n.driftCharge)),this.mapT-=e,this.mapT<=0&&this.settings.minimap&&(this.mapT=.033,this.minimap.draw(n.x,n.z,n.heading,this.director.police,this.director.helis,this.director.drones,[],performance.now()/1e3,this.city.barriers,this.city.coveredZones,this.director.spikes,this.city.repairBays,this.director.strikes,this.city.ramps,this.settings.minimapRotate,this.checkpoint,this.city.speedTraps,this.city.bridges)),this.updateThreats(n),this.ui.damageVignette(he((.45-n.health/n.maxHealth)/.45)*.8),this.renderer.render()}updateThreats(t){const e=this.renderer.camera,i=window.innerWidth,n=window.innerHeight,r=this.threatScratch;r.length=0;const a=this.threatCands,o=this.threatDists;for(let c=0;c<6;c++)a[c]=null,o[c]=1/0;const l=this.director.police;for(let c=0;c<l.length;c++){const h=l[c];if(!h.active||h.state!=="DRIVE"||h.hidden||h.role!=="INTERCEPT"&&h.role!=="PIT"&&h.role!=="RAM"&&h.role!=="ROLLBLOCK"&&h.role!=="BOX"&&h.role!=="RHINO")continue;const u=Yt(h.x,h.z,t.x,t.z);if(u>=330||u>=o[5])continue;let f=5;for(;f>0&&u<o[f-1];)o[f]=o[f-1],a[f]=a[f-1],f--;o[f]=u,a[f]=h}for(let c=0;c<6;c++){const h=a[c];if(!h)break;const u=o[c];this.tmpV2.set(h.x,1.1,h.z).applyMatrix4(e.matrixWorldInverse);const f=this.tmpV2.z;this.tmpV.set(h.x,1.1,h.z).project(e);let d=this.tmpV.x,p=this.tmpV.y;f>0&&(d=-d,p=-p);let x,g,m,M=!1;if(Math.abs(d)<.86&&Math.abs(p)<.78&&f<0)g=(d*.5+.5)*i,m=(1-(p*.5+.5))*n,x=0,M=!0;else{const _=.92/Math.max(1e-4,Math.abs(d)),E=.84/Math.max(1e-4,Math.abs(p)),T=Math.min(1,_,E),b=d*T,R=p*T;g=(b*.5+.5)*i,m=(1-(R*.5+.5))*n,x=Math.atan2(-R,b)}const v=h.role==="RHINO"?"RHINO":h.role==="PIT"?"PIT":h.role==="RAM"?"RAM":h.role==="ROLLBLOCK"?"WALL":h.role==="BOX"?"BOX":"INTERCEPT";r.push({x:g,y:m,angle:x,kind:v,label:v,d:u,marker:M})}if(this.checkpoint&&this.checkpoint.active){const c=this.checkpoint,h=Yt(c.x,c.z,t.x,t.z);this.tmpV2.set(c.x,3,c.z).applyMatrix4(e.matrixWorldInverse);const u=this.tmpV2.z;this.tmpV.set(c.x,3,c.z).project(e);let f=this.tmpV.x,d=this.tmpV.y;u>0&&(f=-f,d=-d);let p=0,x,g,m=!1;if(Math.abs(f)<.86&&Math.abs(d)<.78&&u<0)x=(f*.5+.5)*i,g=(1-(d*.5+.5))*n,m=!0;else{const M=.92/Math.max(1e-4,Math.abs(f)),v=.84/Math.max(1e-4,Math.abs(d)),_=Math.min(1,M,v),E=f*_,T=d*_;x=(E*.5+.5)*i,g=(1-(T*.5+.5))*n,p=Math.atan2(-T,E)}r.push({x,y:g,angle:p,kind:"CHECKPOINT",label:`CP ${c.index} (${Math.round(h)}M)`,d:10,marker:m})}this.ui.updateThreats(r)}updateGameOver(t){if(this.input.quickRestartPressed()){this.audio.uiSelect(),this.startRun();return}if(this.goConfirmT>0)this.goConfirmT-=t;else if(this.input.confirmPressed()&&!(document.activeElement instanceof HTMLButtonElement)){this.audio.uiSelect(),this.startRun();return}this.goAngle+=t*.3;const e=15;this.camPos.set(this.player.x+Math.sin(this.goAngle)*e,6.5,this.player.z+Math.cos(this.goAngle)*e),this.camLook.set(this.player.x,1,this.player.z),this.renderer.camera.position.copy(this.camPos),this.renderer.camera.lookAt(this.camLook),this.director.update(t,this.player,this.time,this.city,this.settings.density,!1),this.physics.events.length=0,this.syncVisuals(t,this.time,!1),this.effects.update(t,performance.now()/1e3),this.city.update(performance.now()/1e3,t,this.settings.reducedFlash,this.camPos.x,this.camPos.z),this.renderer.camera.getWorldDirection(this.tmpCamDir),this.audio.update(t,this.player,this.director.police,this.director.helis,this.camPos.x,this.camPos.y,this.camPos.z,!1,!1,this.tmpCamDir.x,this.tmpCamDir.y,this.tmpCamDir.z),this.renderer.render()}processEvents(){const t=this.physics.events;for(const e of t)switch(e.t){case"crash":e.impact>5&&(this.audio.crash(e.impact),this.trauma=Math.min(1,this.trauma+e.impact*.011),e.player&&e.impact>16&&this.ui.redFlash(.16),e.player&&e.impact>18&&(this.fxPulse=Math.max(this.fxPulse,.35)));break;case"counterpit":this.counterPits++,this.trauma=Math.min(1,this.trauma+.28),this.fxPulse=Math.max(this.fxPulse,.45),this.audio.takedownHit(),this.addCombo(350,"COUNTER-PIT",ii.gainCounterPit);break;case"pit":{this.trauma=Math.min(1,this.trauma+.42),this.audio.crash(Math.max(10,e.impact)),this.audio.warnKlaxon(),this.ui.redFlash(.24),this.effects.spawnSpark(e.x,.7,e.z,30,4,8),this.pitActive=!0;break}case"takedown":{this.onPlayerTakedown(e.kind);break}case"wreck":this.audio.wreckBoom();break;case"barrier":this.audio.barrierBreak(),this.trauma=Math.min(1,this.trauma+.06);break;case"breaker":{const i=this.director.breakerBlast(e.x,e.z);this.kills+=i,this.checkRevivalRecharge(i),this.trauma=Math.min(1,this.trauma+.38),this.audio.wreckBoom(),this.audio.barrierBreak(),this.effects.spawnFlash(e.x,3,e.z,16),this.effects.spawnDebris(e.x,2,e.z,16,10),this.effects.spawnSpark(e.x,1.2,e.z,40,5,12),this.fxPulse=Math.max(this.fxPulse,.85),this.addCombo(500+i*350,i>1?`BREAKER x${i}`:"PURSUIT BREAKER",ii.gainBreaker),this.player.nitro=Math.min(be.nitroMax,this.player.nitro+pa.nitro+i*be.wreckNitro);break}case"nearmiss":{this.nearMiss++,this.player.nitro=Math.min(be.nitroMax,this.player.nitro+be.nearMissNitro),this.trauma=Math.min(1,this.trauma+.06),this.fovPulse=Math.max(this.fovPulse,6.5),this.audio.nearMissWhoosh(e.impact);const i=this.player.speed*3.6>=260?"HYPER MISS!":"RAZOR MISS";this.addCombo(this.player.speed*3.6>=260?180:120,i,ii.gainNearMiss);break}case"dronehit":this.audio.droneBoom(),this.ui.redFlash(.24),this.trauma=Math.min(1,this.trauma+.28);break;case"warn":this.ui.warning("REINFORCEMENTS INBOUND","MULTIPLE CONTACTS CLOSING",!1),this.audio.warnKlaxon();break;case"roadblock":this.ui.warning("ROADBLOCK DETECTED","BREAK THROUGH OR AVOID",!1),this.audio.warnKlaxon();break;case"ambush":this.ui.warning("AMBUSH","INTERCEPTORS WAITING AHEAD",!1),this.audio.warnKlaxon();break;case"heli":this.ui.warning("AIR SUPPORT INBOUND","SPOTLIGHT ENGAGED",!1),this.audio.warnKlaxon();break}t.length=0}processDirectorEvents(){const t=this.director.events;for(const e of t)switch(e.t){case"takedown":{this.onPlayerTakedown(e.kind);break}case"wreck":this.audio.wreckBoom();break;case"warn":this.ui.warning("REINFORCEMENTS INBOUND","MULTIPLE CONTACTS CLOSING",!1),this.audio.warnKlaxon();break;case"roadblock":this.ui.warning("ROADBLOCK DETECTED","BREAK THROUGH OR AVOID",!1),this.audio.warnKlaxon();break;case"ambush":this.ui.warning("AMBUSH","INTERCEPTORS WAITING AHEAD",!1),this.audio.warnKlaxon();break;case"heli":this.ui.warning("AIR SUPPORT INBOUND","SPOTLIGHT ENGAGED",!1),this.audio.warnKlaxon();break;case"pitwarn":this.ui.warning("PIT TEAM MOVING ON YOUR REAR QUARTER","SIDE-IMPACT INBOUND",!1,!0),this.audio.warnKlaxon();break;case"spike":this.trauma=Math.min(1,this.trauma+.45),this.ui.redFlash(.35),this.ui.warning("TIRES SHREDDED","GRIP AND SPEED DEGRADED — SURVIVE IT",!1,!0),this.audio.droneBoom(),this.effects.spawnSpark(e.x,.3,e.z,36,3,9);break;case"box":this.ui.warning("YOU ARE BEING BOXED IN","DO NOT STOP. DO NOT SLOW DOWN.",!1,!0),this.audio.warnKlaxon();break;case"dispatch":this.ui.dispatch(e.text),this.audio.radioBlip();break;case"rollingblock":this.ui.warning("ROLLING ROADBLOCK","A WALL IS FORMING ON YOUR LINE — FIND A GAP",!1,!0),this.audio.warnKlaxon();break;case"blind":this.ui.warning("THEY LOST THE LIGHT","YOU ARE UNDER COVER — PURSUIT DEGRADED",!0,!0);break;case"evaded":this.player.health=Math.min(this.player.maxHealth,this.player.health+qs.heal),this.player.nitro=be.nitroMax,this.revivals=Math.min(Ei.maxCount,this.revivals+1),this.addCombo(600,"GHOST EVADE",30),this.audio.repairChime();break;case"reacquire":this.ui.warning("VISUAL REACQUIRED","THEY HAVE EYES ON YOU AGAIN",!1,!0),this.audio.warnKlaxon();break;case"undercover":this.ui.warning("UNDERCOVER UNIT","AN UNMARKED CAR JUST BROKE COVER",!1,!0),this.audio.warnKlaxon(),this.ui.redFlash(.15);break;case"holdoff":this.audio.warnKlaxon();break;case"dronehit":this.audio.droneBoom(),this.ui.redFlash(.24),this.trauma=Math.min(1,this.trauma+.28);break;case"cop_emp_hit":this.audio.empBlast(),this.ui.redFlash(.22),this.trauma=Math.min(1,this.trauma+.34),this.fxPulse=Math.max(this.fxPulse,.6);break;case"heli_spike":this.audio.warnKlaxon();break;case"rhino":this.audio.rhinoHorn(),this.ui.warning("RHINO SQUADRON INBOUND","HEAVY ARMOR CHARGING HEAD-ON — DODGE!",!1,!0),this.ui.redFlash(.2);break;case"apex":this.audio.warnKlaxon(),this.ui.warning("APEX INTERCEPTORS","ELITE HYPERCARS ENTERING PURSUIT",!1,!0);break;case"strike_warn":this.audio.lockTone(),this.ui.warning("ORBITAL EMP LOCK","CLEAR THE RED TARGET ZONE!",!1,!0);break;case"strike_boom":this.effects.strikeBlast(e.x,e.z,Ci.radius),this.audio.wreckBoom(),this.trauma=Math.min(1,this.trauma+(e.hitPlayer?.65:.25)),this.fxPulse=Math.max(this.fxPulse,e.hitPlayer?.95:.45),e.hitPlayer?this.ui.redFlash(.32):e.dodged&&this.addCombo(450,"STRIKE DODGED",22),e.copsWrecked>0&&this.ui.toast(`FRIENDLY FIRE — ${e.copsWrecked} UNITS LOST IN BLAST`);break}t.length=0}addCombo(t,e,i,n=1){this.comboMult=xt(this.comboMult+n,1,no.maxMult),this.comboPts+=t,this.comboT=no.window,this.comboAction=e,this.comboMult>this.bestCombo&&(this.bestCombo=this.comboMult),this.player.addAdrenaline(i),this.audio.comboChime(this.comboMult)}takedownLabel(t){switch(t){case"COUNTER_PIT":return"COUNTER-PIT WRECK";case"WALL_SHUNT":return"WALL SHUNT";case"ROADBLOCK":return"ROADBLOCK BREACH";case"OVERDRIVE":return"OVERDRIVE CRUSH";case"DOMINO":return"DOMINO TAKEDOWN";default:return"SLAM TAKEDOWN"}}activateOverdrive(){const t=this.player;t.overdriveActive||t.health<=0||(t.adrenaline=0,t.overdriveT=ii.duration,t.tireShredT=0,t.spinT=0,this.bustT=0,this.director.overdriveBlast(t.x,t.z),this.effects.overdriveWave(t.x,t.z),this.audio.overdriveRoar(),this.audio.music.setOverdrive(!0),this.fxPulse=1,this.fovPulse=10,this.trauma=Math.min(1,this.trauma+.45),this.ui.warning("OVERDRIVE ENGAGED","ARMORED HYPER-BOOST — SMASH THROUGH THE SWARM",!0,!0),this.ui.toast("OVERDRIVE! 300+ KM/H","gold"))}activateEmp(){const t=this.player;if(t.empCd>0||t.health<=0)return;t.empCd=xs.cooldown*t.empCdMul,this.empCount++,this.bustT*=.45;const e=this.director.triggerEmp(t.x,t.z);this.effects.empWave(t.x,t.z,xs.radius),this.audio.empBlast(),this.fxPulse=Math.max(this.fxPulse,.85),this.trauma=Math.min(1,this.trauma+.35),e.hits+e.drones>0?(this.empTotalHits+=e.hits+e.drones,this.addCombo(250+e.hits*80+e.drones*180,"EMP SHOCKWAVE",10),this.ui.toast(`EMP HIT — ${e.hits} STALLED${e.drones?` · ${e.drones} DRONES FRIED`:""}`,"gold")):this.ui.toast("EMP DISCHARGED")}dealContracts(){const t=[...fx];this.contracts=[];for(let e=0;e<3&&t.length>0;e++){const i=Math.floor(this.runRng()*t.length),n=t.splice(i,1)[0];this.contracts.push({id:n.id,kind:n.kind,label:n.label,target:n.target,progress:0,repReward:n.repReward,done:!1})}}evaluateContracts(){let t=!1;for(const e of this.contracts){if(e.done)continue;let i=0;switch(e.kind){case"kills":i=this.kills;break;case"combo":i=this.bestCombo;break;case"breakers":i=this.director.stats.breakers;break;case"nearmiss":i=this.nearMiss;break;case"drift":i=this.player.driftMeters;break;case"pits":i=this.pitsSurvived;break;case"counterpit":i=this.counterPits;break;case"speed":i=this.player.maxSpeedSeen*3.6;break;case"evade":i=this.director.stats.evades;break;case"emp":i=this.empTotalHits;break}i!==e.progress&&(e.progress=i,t=!0),i>=e.target&&(e.done=!0,e.progress=e.target,this.contractRep+=e.repReward,this.score+=500,this.player.nitro=Math.min(be.nitroMax,this.player.nitro+25),this.player.addAdrenaline(20),this.audio.checkpointChime(),this.ui.toast(`CONTRACT COMPLETE: ${e.label}  +${e.repReward} REP`,"gold"),t=!0)}t&&this.ui.updateContracts(this.contracts)}makeCheckpoint(t){const e=this.city.graph;for(let i=0;i<40;i++){const n=this.runRng()*Math.PI*2,r=260+this.runRng()*160,a=xt(this.player.x+Math.sin(n)*r,-N*(e.half-1),N*(e.half-1)),o=xt(this.player.z+Math.cos(n)*r,-N*(e.half-1),N*(e.half-1)),l=Math.round(a/N)*N,c=Math.round(o/N)*N;if(Yt(l,c,this.player.x,this.player.z)>=220)return{active:!0,x:l,z:c,index:t,total:10,radius:13}}return{active:!0,x:0,z:3*N,index:t,total:10,radius:13}}triggerSlowmo(t,e){this.slowmoCd>0||(this.slowmoT=t,this.slowmoCd=t+e)}onPlayerTakedown(t){this.kills++,this.checkRevivalRecharge(1),this.player.nitro=Math.min(be.nitroMax,this.player.nitro+be.wreckNitro),this.player.empCd=Math.max(0,this.player.empCd-xs.killRefund),this.audio.takedownHit(),this.fxPulse=Math.max(this.fxPulse,.65);const e=this.takedownLabel(t),i=t==="COUNTER_PIT"||t==="OVERDRIVE"||t==="DOMINO"?550:400;this.addCombo(i,e,ii.gainTakedown)}checkRevivalRecharge(t){if(!(t<=0))for(this.revivalKillsAcc+=t;this.revivalKillsAcc>=Ei.killsToRecharge;)this.revivalKillsAcc-=Ei.killsToRecharge,this.revivals<Ei.maxCount&&(this.revivals++,this.audio.repairChime())}triggerRevival(){if(this.revivals<=0)return;const t=this.player;this.revivals--,this.bustT=0,this.ui.hideBusted(),t.health=Math.max(t.health,t.maxHealth*Ei.healFrac),t.nitro=be.nitroMax,t.spinT=0,t.tireShredT=0,t.revivalArmorT=Ei.armorTime;const e=this.director.revivalBlast(t.x,t.z);if(e.wrecked>0&&(this.kills+=e.wrecked,this.addCombo(450+e.wrecked*200,"BREAKOUT!",24)),t.speed<8){const n=this.city.graph.snap(t.x,t.z),r=this.city.graph.roadHeadingAt(n.x,n.z),a=Math.abs(ne(r-t.heading)),o=Math.abs(ne(r+Math.PI-t.heading));t.heading=a<=o?r:ne(r+Math.PI)}const i=Math.max(t.speed,38);t.vx=Math.sin(t.heading)*i,t.vz=Math.cos(t.heading)*i,t.vF=i,t.vL=0,this.effects.revivalWave(t.x,t.y,t.z,Ei.shockRadius),this.audio.overdriveRoar(),this.audio.empBlast(),this.fovPulse=Math.max(this.fovPulse,11),this.fxPulse=.92,this.trauma=Math.min(1,this.trauma+.45)}updateBusted(t){const e=this.player;let i=0;for(const r of this.director.police)!r.active||r.state==="WRECK"||r.state==="GONE"||r.hidden||Yt(r.x,r.z,e.x,e.z)<hx&&i++;e.speed<dx&&i>=ux&&!e.airborne&&e.revivalArmorT<=0?this.bustT+=t:this.bustT=Math.max(0,this.bustT-t*1.8),this.bustT>.1?(this.ui.showBusted(),this.ui.bustedProgress(this.bustT/eh),this.bustT>=eh&&(this.revivals>0?this.triggerRevival():this.gameOver("BUSTED"))):this.ui.hideBusted()}updateWarnings(t){const e=this.player,i=this.director.heat;if(i>this.lastHeatTier){this.lastHeatTier=i;const n=Ri[Math.min(i-1,Ri.length-1)].name;this.ui.warning(`HEAT LEVEL: ${n}`,"ESCALATION IN PROGRESS",!1,!0),this.audio.warnKlaxon(),this.ui.redFlash(.12)}!this.warned100&&this.director.stats.activeCount>=100&&(this.warned100=!0,this.ui.warning("100+ HOSTILES DETECTED","ESCAPE PROBABILITY: NEGLIGIBLE",!1,!0),this.audio.warnKlaxon()),this.critCd-=t,e.health<25&&this.critCd<=0&&(this.critCd=16,this.ui.warning("HULL CRITICAL","ENGINE SPUTTERING",!1),this.audio.warnKlaxon()),this.noWayOutCd-=t,this.time>120&&this.noWayOutCd<=0?(this.noWayOutCd=28,this.ui.warning("NO WAY OUT.","THEY WILL NOT STOP.",!1,!0),this.audio.warnKlaxon()):this.time>75&&this.director.heat>=5&&this.noWayOutCd<=0&&(this.noWayOutCd=22,this.ui.warning("ESCAPE PROBABILITY: NEGLIGIBLE","SURRENDER IS STATISTICALLY OPTIMAL",!1,!0))}updateAudioTier(){const t=this.director.heat,e=t<3?0:t<4?1:t<5?2:3;this.audio.musicTier(e)}updateCamera(t,e){const i=this.renderer.camera,n=th[ls[this.camModeIdx]],r=he(Math.abs(e.driftAngle)/.5);let a=e.heading;if(e.vF>6){const D=Math.atan2(e.vx,e.vz);a=e.heading+ne(D-e.heading)*r*.42}const o=this.input.lookBack&&ls[this.camModeIdx]!=="TOP",l=Math.sin(a),c=Math.cos(a),h=o?-l:l,u=o?-c:c,f=u,d=-h,p=xt(e.vL*.035,-.75,.75),x=xt(e.speed/95,0,1)*1.8,g=he((e.speed-45)/55)*.42,m=e.x-h*(n.dist+x)+f*p,M=e.z-u*(n.dist+x)+d*p,v=r*.25,_=e.y*.85+n.height-v-(this.camModeIdx===0?g:0)+(this.camModeIdx===3?0:xt(e.speed*.008,0,.85)),E=ls[this.camModeIdx]==="HOOD"?22:9.5;this.camPos.x=Xi(this.camPos.x,m,E,t),this.camPos.y=Xi(this.camPos.y,_,E,t),this.camPos.z=Xi(this.camPos.z,M,E,t),this.trauma=Math.max(0,this.trauma-t*1.45);const T=xt(e.speed/98,0,1)*.025+r*.02,b=(this.trauma*this.trauma+T)*(this.settings.shake/100)*n.shakeMul,R=performance.now()/1e3,w=Math.sin(R*61)*b*.9,y=Math.sin(R*53+1.7)*b*.7,P=Math.sin(R*47+.5)*b*.45;i.position.set(this.camPos.x+w,this.camPos.y+y,this.camPos.z);const F=n.look;this.camLook.set(e.x+h*F+e.vx*.1,e.y+1.15-v*.4,e.z+u*F+e.vz*.1),i.lookAt(this.camLook),i.rotation.z+=P-Math.sign(e.driftAngle)*r*.02,this.fovPulse=Xi(this.fovPulse,0,7,t);const B=n.fov+xt(e.speed/105,0,1)*20+(e.nitroActive?6.5:0)+(e.driftBoostT>0?5.5:0)+this.overdriveBlend*10+r*2.5+this.fovPulse;this.fov=Xi(this.fov,B,5,t),Math.abs(i.fov-this.fov)>.05&&(i.fov=this.fov,i.updateProjectionMatrix());const W=he((e.speed-55)/48)*(e.nitroActive||e.driftBoostT>0?.9:.48)+this.overdriveBlend*.9;if(this.renderer.setPostFX(R,xt(e.speed/105,0,1),r,he(W),this.overdriveBlend,this.fxPulse),(e.speed>42||e.nitroActive||e.driftBoostT>0||e.overdriveActive)&&this.effects.streaksEnabled){const D=Math.floor(Math.max(0,e.speed-38)/14)+1;for(let k=0;k<D;k++){const z=tt(0,Math.PI*2),O=tt(5,14);this.effects.spawnStreak(e.x+Math.sin(e.heading)*tt(2,10)+Math.sin(z)*O,tt(.5,4.5),e.z+Math.cos(e.heading)*tt(2,10)+Math.cos(z)*O,e.vx*1.4,0,e.vz*1.4)}}}resetVehicle(){const t=this.player,e=this.city.graph.snap(t.x,t.z);t.x=e.x,t.z=e.z,t.heading=this.city.graph.roadHeadingAt(t.x,t.z)===0?0:Math.PI/2,t.vx=0,t.vz=0,t.vy=0,t.airborne=!1,t.spinT=0,t.tireShredT=0,t.applyDamage(0),this.penalties+=ih,this.ui.toast(`-${ih.toFixed(1)}s TIME PENALTY`,"bad"),this.audio.uiBack(),this.ui.redFlash(.15)}syncVisuals(t,e,i){const n=this.player,r=he(Math.abs(n.driftAngle)/.6);this.meshes.syncPlayer(n.x,n.y,n.z,n.heading,n.roll,n.pitch,n.wheelSpin,n.steerAngle,n.inBrake>0&&n.vF>1,n.nitroActive,e,r,n.overdriveActive,this.backfireT,n.driftBoostT>0),this.meshes.syncPolice(this.director.police,e,Math.max(.004,Math.min(.05,t)),this.settings.reducedFlash,n.x,n.z),this.meshes.syncHelis(this.director.helis,e,this.settings.reducedFlash),this.meshes.syncDrones(this.director.drones),this.meshes.syncCheckpoint(this.checkpoint,performance.now()/1e3),this.effects.syncStrikes(this.director.strikes,performance.now()/1e3),this.effects.syncEmpBeams(this.director.activeEmpBeams,performance.now()/1e3);const a=this.shadowScratch;if(a.length=0,this.settings.quality>=1){a.push({x:n.x,z:n.z,s:2.6,y:this.city.groundHeightAt(n.x,n.z,n.y)});for(const o of this.director.police)!o.active||o.state==="GONE"||o.hidden||Math.abs(o.x-n.x)>220||Math.abs(o.z-n.z)>220||a.push({x:o.x,z:o.z,s:o.r*1.35,y:o.y});for(const o of this.director.helis)o.active&&a.push({x:o.x,z:o.z,s:5.5,y:this.city.groundHeightAt(o.x,o.z)})}this.meshes.syncShadows(a)}gameOver(t){if(this.mode==="gameover")return;this.mode="gameover",this.goConfirmT=1.2,this.goAngle=Math.atan2(this.renderer.camera.position.x-this.player.x,this.renderer.camera.position.z-this.player.z),this.ui.hideBusted(),this.ui.slowmoTint(!1),this.ui.damageVignette(0),this.audio.music.setOverdrive(!1),this.comboPts>0&&this.comboMult>0&&(this.score+=Math.round(this.comboPts*this.comboMult),this.comboPts=0,this.comboMult=0);const e=Math.max(0,this.time-this.penalties),i=$i.find(u=>u.id===this.player.carId)??$i[0],n=su[this.gameMode].name,r=t==="ESCAPED!"?2e3:t==="RAMPAGE COMPLETE"?1200:0,a=Math.round(this.score*.45+this.kills*40+this.director.stats.breakers*120+this.director.stats.evades*150+this.contractRep+r),o=this.records;o.rep+=a,o.totalRep+=a,o.runs++,o.lastTime=e,e>o.bestTime&&(o.bestTime=e),o.bestMaxPursuers=Math.max(o.bestMaxPursuers,this.director.stats.maxSimultaneous),o.bestKills=Math.max(o.bestKills,this.kills),o.bestNearMiss=Math.max(o.bestNearMiss,this.nearMiss),o.bestDistance=Math.max(o.bestDistance,this.player.distance),o.bestScore=Math.max(o.bestScore,this.score),o.bestCombo=Math.max(o.bestCombo,this.bestCombo);const l=new Date,c=`${l.getMonth()+1}/${l.getDate()}`;o.history.push({date:c,mode:n,carId:i.id,score:Math.round(this.score),time:e,kills:this.kills,bestCombo:this.bestCombo,reason:t}),o.history.sort((u,f)=>f.score-u.score),o.history.length>10&&(o.history.length=10),Dn(o),this.ui.setMenuBest(o);const h={time:this.time,maxPursuers:this.director.stats.maxSimultaneous,kills:this.kills,nearMiss:this.nearMiss,maxSpeed:this.player.maxSpeedSeen,distance:this.player.distance,driftMeters:this.player.driftMeters,penalties:this.penalties,finalTime:e,bestTime:o.bestTime,pitsSurvived:this.pitsSurvived,boxesEscaped:this.director.stats.boxesEscaped,routesLearned:this.director.stats.routesLearned,evades:this.director.stats.evades,breakers:this.director.stats.breakers,score:this.score,bestCombo:this.bestCombo,counterPits:this.counterPits,empCount:this.empCount,repEarned:a,totalRep:o.rep,carName:i.name,modeName:n};this.goTimer!==null&&clearTimeout(this.goTimer),this.goTimer=window.setTimeout(()=>{this.goTimer=null,this.ui.showGameOver(t,h)},900)}restart(){this.startRun()}getVitals(){const t=this.player;let e=0,i=0,n=0,r=0,a=0;for(const o of this.director.police)!o.active||o.state==="GONE"||o.state==="WRECK"||(o.role==="PIT"?e++:o.role==="RAM"?i++:o.role==="BOX"?n++:o.role==="INTERCEPT"?a++:r++);return JSON.stringify({mode:this.mode,time:+this.time.toFixed(2),speed:+(t.speed*3.6).toFixed(0),health:+t.health.toFixed(1),police:this.director.stats.activeCount,heat:this.director.heat,roles:{chase:r,inter:a,pit:e,ram:i,box:n},spin:+t.spinT.toFixed(2),shredded:+t.tireShredT.toFixed(1),fps:Math.round(1e3/Math.max(1,this.avgMs))})}}function ov(){const s=document.getElementById("gl");let t;try{t=new av(s)}catch(a){console.error("Boot failure:",a),document.getElementById("fatal").classList.remove("hidden"),document.getElementById("fatal-msg").textContent="WebGL could not be initialized: "+(a instanceof Error?a.message:String(a));return}window.game=t;let e=0;const i=setInterval(()=>{e=Math.min(1,e+cv(.18,.4)),t.ui.loadingProgress(e,e<1?"CALIBRATING PURSUIT SYSTEMS...":"CITY ONLINE"),e>=1&&(clearInterval(i),setTimeout(()=>t.ui.hideLoading(),350))},130);window.addEventListener("resize",()=>t.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&t.mode==="playing"&&t.pause()}),window.NE={game:t,start:()=>t.startRun(),restart:()=>t.restart(),vitals:()=>t.getVitals(),mode:()=>t.mode,damage:a=>{t.player.applyDamage(a)},spawnPolice:a=>{const o=t.director;for(let l=0;l<a;l++){const c=Math.random()*Math.PI*2,h=120+Math.random()*150;o.acquire("SEDAN",t.player.x+Math.sin(c)*h,t.player.z+Math.cos(c)*h,Math.random()*Math.PI*2,"CHASE")}},keys:{down:a=>window.dispatchEvent(new KeyboardEvent("keydown",{code:a})),up:a=>window.dispatchEvent(new KeyboardEvent("keyup",{code:a}))},skipTo:a=>{t.time=a},forcePit:()=>{const o=t.director.police.filter(l=>l.active&&l.state==="DRIVE"&&l.role==="CHASE").sort((l,c)=>Math.hypot(l.x-t.player.x,l.z-t.player.z)-Math.hypot(c.x-t.player.x,c.z-t.player.z))[0];return o&&(o.role="PIT",o.pitPhase="APPROACH",o.pitSide=1,o.pitT=12),o?o.id:-1},forceBox:()=>{t.director.deployBoxIn(t.player)},forceBreaker:()=>{const a=t.director,o=t.player;return a.breakerBlast(o.x+Math.sin(o.heading)*40,o.z+Math.cos(o.heading)*40)},evadeInfo:()=>{const a=t.director;return{progress:a.evadeProgress,need:a.evadeNeed,evades:a.stats.evades}},spawnSpikes:()=>{const a=t.director,o=t.player;a.placeSpike(o.x+Math.sin(o.heading)*40,o.z+Math.cos(o.heading)*40,!0)},overdrive:()=>{t.player.adrenaline=100,t.activateOverdrive()},emp:()=>{t.player.empCd=0,t.activateEmp()},combo:()=>({score:Math.round(t.score),comboPts:t.comboPts,comboMult:t.comboMult,adrenaline:Math.round(t.player.adrenaline),overdriveT:+t.player.overdriveT.toFixed(2),empCd:+t.player.empCd.toFixed(2)}),forceRhino:()=>t.director.deployRhinoCharge(t.player,t.city),forceStrike:()=>t.director.deployStrikeZone(t.player),repairInfo:()=>t.city.repairBays.map(a=>({x:Math.round(a.x),z:Math.round(a.z),cd:+a.cooldown.toFixed(1)})),addRep:a=>(t.records.rep+=a,t.records.totalRep+=a,Dn(t.records),t.ui.setMenuBest(t.records),t.records.rep),setMode:a=>{t.gameMode=a,t.ui.setMode(a)},selectCar:a=>(t.records.unlockedCars.includes(a)||t.records.unlockedCars.push(a),t.records.selectedCar=a,Dn(t.records),t.applySelectedCar(),t.ui.setMenuBest(t.records),a),policeDump:()=>t.director.police.slice(0,200).map(o=>({id:o.id,role:o.role,state:o.state,type:o.type,d:Math.round(Math.hypot(o.x-t.player.x,o.z-t.player.z)),spd:Math.round(o.speed*3.6),pit:o.pitPhase}))};let n=performance.now();function r(a){requestAnimationFrame(r);const o=a-n;n=a,t.frame(o)}requestAnimationFrame(r),setTimeout(()=>t.ui.hideLoading(),6e3)}function cv(s,t){return s+Math.random()*(t-s)}ov();
