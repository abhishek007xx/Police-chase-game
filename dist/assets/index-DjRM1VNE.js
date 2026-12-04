var Rh=Object.defineProperty;var Ph=(s,t,e)=>t in s?Rh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var w=(s,t,e)=>Ph(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yo="170",Lh=0,Qo=1,Ih=2,bc=1,Dh=2,An=3,jn=0,He=1,Xe=2,Ln=0,Wi=1,$e=2,tl=3,el=4,Uh=5,hi=100,Nh=101,Fh=102,Oh=103,zh=104,Bh=200,kh=201,Gh=202,Hh=203,Aa=204,Ca=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,Kh=211,Zh=212,$h=213,Jh=214,Ra=0,Pa=1,La=2,Yi=3,Ia=4,Da=5,Ua=6,Na=7,Ac=0,jh=1,Qh=2,Jn=0,Cc=1,Rc=2,Pc=3,To=4,tu=5,Lc=6,Ic=7,Dc=300,Ki=301,Zi=302,Fa=303,Oa=304,Dr=306,za=1e3,fi=1001,Ba=1002,Je=1003,eu=1004,zs=1005,vn=1006,Br=1007,pi=1008,Nn=1009,Uc=1010,Nc=1011,As=1012,Eo=1013,mi=1014,xn=1015,In=1016,wo=1017,bo=1018,$i=1020,Fc=35902,Oc=1021,zc=1022,cn=1023,Bc=1024,kc=1025,Xi=1026,Ji=1027,Ao=1028,Co=1029,Gc=1030,Ro=1031,Po=1033,xr=33776,_r=33777,Mr=33778,Sr=33779,ka=35840,Ga=35841,Ha=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,Ka=37809,Za=37810,$a=37811,Ja=37812,ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,yr=36492,oo=36494,lo=36495,Hc=36283,co=36284,ho=36285,uo=36286,nu=3200,iu=3201,Vc=0,su=1,Kn="",Ge="srgb",ts="srgb-linear",Ur="linear",le="srgb",Mi=7680,nl=519,ru=512,au=513,ou=514,Wc=515,lu=516,cu=517,hu=518,uu=519,fo=35044,zn=35048,il="300 es",Pn=2e3,Er=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kr=Math.PI/180,wr=180/Math.PI;function Dn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function du(s,t){return(s%t+t)%t}function Gr(s,t,e){return(1-e)*s+e*t}function gn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function he(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,i,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],S=i[1],v=i[4],_=i[7],P=i[2],A=i[5],b=i[8];return r[0]=a*x+o*S+l*P,r[3]=a*m+o*v+l*A,r[6]=a*p+o*_+l*b,r[1]=c*x+h*S+u*P,r[4]=c*m+h*v+u*A,r[7]=c*p+h*_+u*b,r[2]=d*x+f*S+g*P,r[5]=d*m+f*v+g*A,r[8]=d*p+f*_+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Hr.makeScale(t,e)),this}rotate(t){return this.premultiply(Hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new Yt;function Xc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fu(){const s=br("canvas");return s.style.display="block",s}const sl={};function xs(s){s in sl||(sl[s]=!0,console.warn(s))}function pu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Ur:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const rl=[.64,.33,.3,.6,.15,.06],al=[.2126,.7152,.0722],ol=[.3127,.329],ll=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[ts]:{primaries:rl,whitePoint:ol,transfer:Ur,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:al,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:rl,whitePoint:ol,transfer:le,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:al,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let Si;class vu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=br("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xu=0;class qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Vr(i[a].image)):r.push(Vr(i[a]))}else r=Vr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _u=0;class ze extends es{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=fi,i=fi,r=vn,a=pi,o=cn,l=Nn,c=ze.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Dn(),this.name="",this.source=new qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Dc;ze.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(f+1)/2,P=(p+1)/2,A=(h+d)/4,b=(u+x)/4,R=(g+m)/4;return v>_&&v>P?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=b/n):_>P?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=R/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=b/r,i=R/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mu extends es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new qc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Mu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yc extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Su extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ie{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const P=Math.sqrt(v),A=Math.atan2(P,p*S);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const _=o*S;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wr.copy(this).projectOnVector(t),this.sub(Wr)}reflect(t){return this.sub(Wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new I,hl=new Ie;class vi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),ks.subVectors(this.max,as),yi.subVectors(t.a,as),Ti.subVectors(t.b,as),Ei.subVectors(t.c,as),Bn.subVectors(Ti,yi),kn.subVectors(Ei,Ti),ei.subVectors(yi,Ei);let e=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-ei.z,ei.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,ei.z,0,-ei.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-ei.y,ei.x,0];return!Xr(e,yi,Ti,Ei,ks)||(e=[1,0,0,0,1,0,0,0,1],!Xr(e,yi,Ti,Ei,ks))?!1:(Gs.crossVectors(Bn,kn),e=[Gs.x,Gs.y,Gs.z],Xr(e,yi,Ti,Ei,ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,Bs=new vi,yi=new I,Ti=new I,Ei=new I,Bn=new I,kn=new I,ei=new I,as=new I,ks=new I,Gs=new I,ni=new I;function Xr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ni.fromArray(s,r);const o=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yu=new vi,os=new I,qr=new I;class xi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(qr)),this.expandByPoint(os.copy(t.center).sub(qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new I,Yr=new I,Hs=new I,Gn=new I,Kr=new I,Vs=new I,Zr=new I;class Lo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yr.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Yr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Hs),o=Gn.dot(this.direction),l=-Gn.dot(Hs),c=Gn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yr).addScaledVector(Hs,d),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,r){Kr.subVectors(e,t),Vs.subVectors(n,t),Zr.crossVectors(Kr,Vs);let a=this.direction.dot(Zr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);const l=o*this.direction.dot(Vs.crossVectors(Gn,Vs));if(l<0)return null;const c=o*this.direction.dot(Kr.cross(Gn));if(c<0||l+c>a)return null;const h=-o*Gn.dot(Zr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,g,x,m){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tu,t,Eu)}lookAt(t,e,n){const i=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Hn.crossVectors(n,Ye),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Hn.crossVectors(n,Ye)),Hn.normalize(),Ws.crossVectors(Ye,Hn),i[0]=Hn.x,i[4]=Ws.x,i[8]=Ye.x,i[1]=Hn.y,i[5]=Ws.y,i[9]=Ye.y,i[2]=Hn.z,i[6]=Ws.z,i[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],v=n[7],_=n[11],P=n[15],A=i[0],b=i[4],R=i[8],y=i[12],M=i[1],L=i[5],U=i[9],z=i[13],X=i[2],Y=i[6],W=i[10],K=i[14],k=i[3],rt=i[7],dt=i[11],_t=i[15];return r[0]=a*A+o*M+l*X+c*k,r[4]=a*b+o*L+l*Y+c*rt,r[8]=a*R+o*U+l*W+c*dt,r[12]=a*y+o*z+l*K+c*_t,r[1]=h*A+u*M+d*X+f*k,r[5]=h*b+u*L+d*Y+f*rt,r[9]=h*R+u*U+d*W+f*dt,r[13]=h*y+u*z+d*K+f*_t,r[2]=g*A+x*M+m*X+p*k,r[6]=g*b+x*L+m*Y+p*rt,r[10]=g*R+x*U+m*W+p*dt,r[14]=g*y+x*z+m*K+p*_t,r[3]=S*A+v*M+_*X+P*k,r[7]=S*b+v*L+_*Y+P*rt,r[11]=S*R+v*U+_*W+P*dt,r[15]=S*y+v*z+_*K+P*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,v=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,P=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=e*S+n*v+i*_+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=S*b,t[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*b,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*b,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*b,t[4]=v*b,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*b,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*b,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*b,t[8]=_*b,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*b,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*b,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*b,t[12]=P*b,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*b,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*b,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,S=l*c,v=l*h,_=l*u,P=n.x,A=n.y,b=n.z;return i[0]=(1-(x+p))*P,i[1]=(f+_)*P,i[2]=(g-v)*P,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+p))*A,i[6]=(m+S)*A,i[7]=0,i[8]=(g+v)*b,i[9]=(m-S)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=wi.set(i[0],i[1],i[2]).length();const a=wi.set(i[4],i[5],i[6]).length(),o=wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/r,h=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Pn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===Pn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Er)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h;let g,x;if(o===Pn)g=(a+r)*u,x=-2*u;else if(o===Er)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new I,on=new Wt,Tu=new I(0,0,0),Eu=new I(1,1,1),Hn=new I,Ws=new I,Ye=new I,ul=new Wt,dl=new Ie;class nn{constructor(t=0,e=0,n=0,i=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class Kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wu=0;const fl=new I,bi=new Ie,En=new Wt,Xs=new I,ls=new I,bu=new I,Au=new Ie,pl=new I(1,0,0),ml=new I(0,1,0),gl=new I(0,0,1),vl={type:"added"},Cu={type:"removed"},Ai={type:"childadded",child:null},$r={type:"childremoved",child:null};class Me extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new I,e=new nn,n=new Ie,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Yt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(pl,t)}rotateY(t){return this.rotateOnAxis(ml,t)}rotateZ(t){return this.rotateOnAxis(gl,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pl,t)}translateY(t){return this.translateOnAxis(ml,t)}translateZ(t){return this.translateOnAxis(gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ls,Xs,this.up):En.lookAt(Xs,ls,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),bi.setFromRotationMatrix(En),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cu),$r.child=t,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Me.DEFAULT_UP=new I(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new I,wn=new I,Jr=new I,bn=new I,Ci=new I,Ri=new I,xl=new I,jr=new I,Qr=new I,ta=new I,ea=new ue,na=new ue,ia=new ue;class en{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),wn.subVectors(n,e),Jr.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(wn),l=ln.dot(Jr),c=wn.dot(wn),h=wn.dot(Jr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ea,r.x),a.addScaledVector(na,r.y),a.addScaledVector(ia,r.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),wn.subVectors(t,e),ln.cross(wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),ln.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ci.subVectors(i,n),Ri.subVectors(r,n),jr.subVectors(t,n);const l=Ci.dot(jr),c=Ri.dot(jr);if(l<=0&&c<=0)return e.copy(n);Qr.subVectors(t,i);const h=Ci.dot(Qr),u=Ri.dot(Qr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ci,a);ta.subVectors(t,r);const f=Ci.dot(ta),g=Ri.dot(ta);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ri,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xl.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(xl,o);const p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(Ci,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function sa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=du(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sa(a,r,t+1/3),this.g=sa(a,r,t),this.b=sa(a,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Zc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return te.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Oe(Ne.r*255,0,255))*65536+Math.round(Oe(Ne.g*255,0,255))*256+Math.round(Oe(Ne.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,r=Ne.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ge){te.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(qs);const n=Gr(Vn.h,qs.h,e),i=Gr(Vn.s,qs.s,e),r=Gr(Vn.l,qs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new It;It.NAMES=Zc;let Ru=0;class Qn extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Dn(),this.name="",this.blending=Wi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $t extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new I,Ys=new tt;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fo,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fo&&(t.usage=this.usage),t}}class $c extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jc extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pu=0;const Qe=new Wt,ra=new Me,Pi=new I,Ke=new vi,cs=new vi,Pe=new I;class fe extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xc(t)?Jc:$c)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Ke.min,cs.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,cs.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(cs.min),Ke.expandByPoint(cs.max))}Ke.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(t,c),Pe.add(Pi)),i=Math.max(i,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;const c=new I,h=new I,u=new I,d=new tt,f=new tt,g=new tt,x=new I,m=new I;function p(R,y,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[R].add(x),o[y].add(x),o[M].add(x),l[R].add(m),l[y].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,y=S.length;R<y;++R){const M=S[R],L=M.start,U=M.count;for(let z=L,X=L+U;z<X;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const v=new I,_=new I,P=new I,A=new I;function b(R){P.fromBufferAttribute(i,R),A.copy(P);const y=o[R];v.copy(y),v.sub(P.multiplyScalar(P.dot(y))).normalize(),_.crossVectors(A,y);const L=_.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,y=S.length;R<y;++R){const M=S[R],L=M.start,U=M.count;for(let z=L,X=L+U;z<X;z+=3)b(t.getX(z+0)),b(t.getX(z+1)),b(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _l=new Wt,ii=new Lo,Ks=new xi,Ml=new I,Zs=new I,$s=new I,Js=new I,aa=new I,js=new I,Sl=new I,Qs=new I;class mt extends Me{constructor(t=new fe,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(aa.fromBufferAttribute(u,t),a?js.addScaledVector(aa,h):js.addScaledVector(aa.sub(e),h))}e.add(js)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(Ks.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Ks,Ml)===null||ii.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(_l.copy(r).invert(),ii.copy(t.ray).applyMatrix4(_l),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,P=v;_<P;_+=3){const A=o.getX(_),b=o.getX(_+1),R=o.getX(_+2);i=tr(this,p,t,n,c,h,u,A,b,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=tr(this,a,t,n,c,h,u,S,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,P=v;_<P;_+=3){const A=_,b=_+1,R=_+2;i=tr(this,p,t,n,c,h,u,A,b,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=m,v=m+1,_=m+2;i=tr(this,a,t,n,c,h,u,S,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Lu(s,t,e,n,i,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===jn,o),l===null)return null;Qs.copy(o),Qs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Qs);return c<e.near||c>e.far?null:{distance:c,point:Qs.clone(),object:s}}function tr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Zs),s.getVertexPosition(l,$s),s.getVertexPosition(c,Js);const h=Lu(s,t,e,n,Zs,$s,Js,Sl);if(h){const u=new I;en.getBarycoord(Sl,Zs,$s,Js,u),i&&(h.uv=en.getInterpolatedAttribute(i,o,l,c,u,new tt)),r&&(h.uv1=en.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=en.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};en.getNormal(Zs,$s,Js,d.normal),h.face=d,h.barycoord=u}return h}class bt extends fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(x,m,p,S,v,_,P,A,b,R,y){const M=_/b,L=P/R,U=_/2,z=P/2,X=A/2,Y=b+1,W=R+1;let K=0,k=0;const rt=new I;for(let dt=0;dt<W;dt++){const _t=dt*L-z;for(let Ot=0;Ot<Y;Ot++){const Jt=Ot*M-U;rt[x]=Jt*S,rt[m]=_t*v,rt[p]=X,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Ot/b),u.push(1-dt/R),K+=1}}for(let dt=0;dt<R;dt++)for(let _t=0;_t<b;_t++){const Ot=d+_t+Y*dt,Jt=d+_t+Y*(dt+1),V=d+(_t+1)+Y*(dt+1),nt=d+(_t+1)+Y*dt;l.push(Ot,Jt,nt),l.push(Jt,V,nt),k+=6}o.addGroup(f,k,y),f+=k,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(s){const t={};for(let e=0;e<s.length;e++){const n=ji(s[e]);for(const i in n)t[i]=n[i]}return t}function Iu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function jc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Cs={clone:ji,merge:ke};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qc extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new I,yl=new tt,Tl=new tt;class We extends Qc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,yl,Tl),e.subVectors(Tl,yl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Ii=1;class Nu extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new We(Li,Ii,t,e);i.layers=this.layers,this.add(i);const r=new We(Li,Ii,t,e);r.layers=this.layers,this.add(r);const a=new We(Li,Ii,t,e);a.layers=this.layers,this.add(a);const o=new We(Li,Ii,t,e);o.layers=this.layers,this.add(o);const l=new We(Li,Ii,t,e);l.layers=this.layers,this.add(l);const c=new We(Li,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class th extends ze{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fu extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new th(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bt(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Ln});r.uniforms.tEquirect.value=e;const a=new mt(i,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=vn),new Nu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const oa=new I,Ou=new I,zu=new Yt;class li{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=oa.subVectors(n,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zu.getNormalMatrix(t),i=this.coplanarPoint(oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new xi,er=new I;class Io{constructor(t=new li,e=new li,n=new li,i=new li,r=new li,a=new li){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],S=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+S).normalize(),n[3].setComponents(l-a,d-h,m-g,_-S).normalize(),n[4].setComponents(l-o,d-u,m-x,_-v).normalize(),e===Pn)n[5].setComponents(l+o,d+u,m+x,_+v).normalize();else if(e===Er)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(er.x=i.normal.x>0?t.max.x:t.min.x,er.y=i.normal.y>0?t.max.y:t.min.y,er.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function eh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class tn extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let v=0;v<c;v++){const _=v*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const v=S+c*p,_=S+c*(p+1),P=S+1+c*(p+1),A=S+1+c*p;f.push(v,_,A),f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}var ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cd=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ld=`uniform bool receiveShadow;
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
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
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
#endif`,zd=`struct PhysicalMaterial {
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
}`,Bd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wf=`float getShadowMask() {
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
}`,bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,Kf=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#define LAMBERT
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define MATCAP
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
}`,rp=`#define MATCAP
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
}`,ap=`#define NORMAL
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
}`,op=`#define NORMAL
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
}`,lp=`#define PHONG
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
}`,cp=`#define PHONG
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
}`,hp=`#define STANDARD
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
}`,up=`#define STANDARD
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
}`,dp=`#define TOON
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
}`,fp=`#define TOON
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
}`,pp=`uniform float size;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,xp=`uniform float rotation;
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
}`,_p=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ku,alphahash_pars_fragment:Gu,alphamap_fragment:Hu,alphamap_pars_fragment:Vu,alphatest_fragment:Wu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:Ku,batching_vertex:Zu,begin_vertex:$u,beginnormal_vertex:Ju,bsdfs:ju,iridescence_fragment:Qu,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:ld,common:cd,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:fd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:vd,envmap_fragment:xd,envmap_common_pars_fragment:_d,envmap_pars_fragment:Md,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Id,envmap_vertex:yd,fog_vertex:Td,fog_pars_vertex:Ed,fog_fragment:wd,fog_pars_fragment:bd,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Cd,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Ld,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ud,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:zd,lights_fragment_begin:Bd,lights_fragment_maps:kd,lights_fragment_end:Gd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:Kd,map_particle_pars_fragment:Zd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Jd,morphinstance_vertex:jd,morphcolor_vertex:Qd,morphnormal_vertex:tf,morphtarget_pars_vertex:ef,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:rf,normal_pars_fragment:af,normal_pars_vertex:of,normal_vertex:lf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:ff,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:vf,dithering_fragment:xf,dithering_pars_fragment:_f,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Tf,shadowmap_vertex:Ef,shadowmask_pars_fragment:wf,skinbase_vertex:bf,skinning_pars_vertex:Af,skinning_vertex:Cf,skinnormal_vertex:Rf,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:If,tonemapping_pars_fragment:Df,transmission_fragment:Uf,transmission_pars_fragment:Nf,uv_pars_fragment:Ff,uv_pars_vertex:Of,uv_vertex:zf,worldpos_vertex:Bf,background_vert:kf,background_frag:Gf,backgroundCube_vert:Hf,backgroundCube_frag:Vf,cube_vert:Wf,cube_frag:Xf,depth_vert:qf,depth_frag:Yf,distanceRGBA_vert:Kf,distanceRGBA_frag:Zf,equirect_vert:$f,equirect_frag:Jf,linedashed_vert:jf,linedashed_frag:Qf,meshbasic_vert:tp,meshbasic_frag:ep,meshlambert_vert:np,meshlambert_frag:ip,meshmatcap_vert:sp,meshmatcap_frag:rp,meshnormal_vert:ap,meshnormal_frag:op,meshphong_vert:lp,meshphong_frag:cp,meshphysical_vert:hp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:fp,points_vert:pp,points_frag:mp,shadow_vert:gp,shadow_frag:vp,sprite_vert:xp,sprite_frag:_p},ht={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},pn={basic:{uniforms:ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ke([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ke([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ke([ht.points,ht.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ke([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ke([ht.common,ht.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ke([ht.sprite,ht.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:ke([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:ke([ht.lights,ht.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};pn.physical={uniforms:ke([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const nr={r:0,b:0,g:0},ri=new nn,Mp=new Wt;function Sp(s,t,e,n,i,r,a){const o=new It(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function x(S){let v=!1;const _=g(S);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===Dr)?(h===void 0&&(h=new mt(new bt(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:ji(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ri.copy(v.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(ri)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==le,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new mt(new tn(2,2),new Ae({name:"BackgroundMaterial",uniforms:ji(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(nr,jc(s)),n.buffers.color.setClear(nr.r,nr.g,nr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:m}}function yp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,L,U,z,X){let Y=!1;const W=u(z,U,L);r!==W&&(r=W,c(r.object)),Y=f(M,z,U,X),Y&&g(M,z,U,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(M,L,U,z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,U){const z=U.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let W=Y[z];return W===void 0&&(W=d(l()),Y[z]=W),W}function d(M){const L=[],U=[],z=[];for(let X=0;X<e;X++)L[X]=0,U[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,L,U,z){const X=r.attributes,Y=L.attributes;let W=0;const K=U.getAttributes();for(const k in K)if(K[k].location>=0){const dt=X[k];let _t=Y[k];if(_t===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(M,L,U,z){const X={},Y=L.attributes;let W=0;const K=U.getAttributes();for(const k in K)if(K[k].location>=0){let dt=Y[k];dt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));const _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),X[k]=_t,W++}r.attributes=X,r.attributesNum=W,r.index=z}function x(){const M=r.newAttributes;for(let L=0,U=M.length;L<U;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const U=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;U[M]=1,z[M]===0&&(s.enableVertexAttribArray(M),z[M]=1),X[M]!==L&&(s.vertexAttribDivisor(M,L),X[M]=L)}function S(){const M=r.newAttributes,L=r.enabledAttributes;for(let U=0,z=L.length;U<z;U++)L[U]!==M[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function v(M,L,U,z,X,Y,W){W===!0?s.vertexAttribIPointer(M,L,U,X,Y):s.vertexAttribPointer(M,L,U,z,X,Y)}function _(M,L,U,z){x();const X=z.attributes,Y=U.getAttributes(),W=L.defaultAttributeValues;for(const K in Y){const k=Y[K];if(k.location>=0){let rt=X[K];if(rt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const dt=rt.normalized,_t=rt.itemSize,Ot=t.get(rt);if(Ot===void 0)continue;const Jt=Ot.buffer,V=Ot.type,nt=Ot.bytesPerElement,yt=V===s.INT||V===s.UNSIGNED_INT||rt.gpuType===Eo;if(rt.isInterleavedBufferAttribute){const lt=rt.data,Ut=lt.stride,Ht=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let kt=0;kt<k.locationSize;kt++)p(k.location+kt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let kt=0;kt<k.locationSize;kt++)m(k.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let kt=0;kt<k.locationSize;kt++)v(k.location+kt,_t/k.locationSize,V,dt,Ut*nt,(Ht+_t/k.locationSize*kt)*nt,yt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<k.locationSize;lt++)m(k.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let lt=0;lt<k.locationSize;lt++)v(k.location+lt,_t/k.locationSize,V,dt,_t*nt,_t/k.locationSize*lt*nt,yt)}}else if(W!==void 0){const dt=W[K];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(k.location,dt);break;case 3:s.vertexAttrib3fv(k.location,dt);break;case 4:s.vertexAttrib4fv(k.location,dt);break;default:s.vertexAttrib1fv(k.location,dt)}}}}S()}function P(){R();for(const M in n){const L=n[M];for(const U in L){const z=L[U];for(const X in z)h(z[X].object),delete z[X];delete L[U]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const U in L){const z=L[U];for(const X in z)h(z[X].object),delete z[X];delete L[U]}delete n[M.id]}function b(M){for(const L in n){const U=n[L];if(U[M.id]===void 0)continue;const z=U[M.id];for(const X in z)h(z[X].object),delete z[X];delete U[M.id]}}function R(){y(),a=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Tp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ep(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==cn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const R=b===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Nn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==xn&&!R)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function wp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new li,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,v=S*4;let _=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let P=0;P!==v;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function bp(s){let t=new WeakMap;function e(a,o){return o===Fa?a.mapping=Ki:o===Oa&&(a.mapping=Zi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fa||o===Oa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Do extends Qc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hi=4,El=[.125,.215,.35,.446,.526,.582],ui=20,la=new Do,wl=new It;let ca=null,ha=0,ua=0,da=!1;const ci=(1+Math.sqrt(5))/2,Di=1/ci,bl=[new I(-ci,Di,0),new I(ci,Di,0),new I(-Di,0,ci),new I(Di,0,ci),new I(0,ci,-Di),new I(0,ci,Di),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class po{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ca,ha,ua),this._renderer.xr.enabled=da,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:In,format:cn,colorSpace:ts,depthBuffer:!1},i=Al(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Al(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ap(r)),this._blurMaterial=Cp(r,t,e)}return i}_compileMaterial(t){const e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,i){const o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wl),h.toneMapping=Jn,h.autoClear=!1;const f=new $t({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new mt(new bt,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(wl),x=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const v=this._cubeSize;ir(i,S*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ki||t.mapping===Zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,la)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bl[(i-r-1)%bl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new mt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ui-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const p=[];let S=0;for(let b=0;b<ui;++b){const R=b/x,y=Math.exp(-R*R/2);p.push(y),b===0?S+=y:b<m&&(S+=2*y)}for(let b=0;b<p.length;b++)p[b]=p[b]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[i],P=3*_*(i>v-Hi?i-v+Hi:0),A=4*(this._cubeSize-_);ir(e,P,A,3*_,2*_),l.setRenderTarget(e),l.render(u,la)}}function Ap(s){const t=[],e=[],n=[];let i=s;const r=s-Hi+1+El.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Hi?l=El[a-s+Hi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const b=A%3*2/3-1,R=A>2?0:-1,y=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];S.set(y,x*g*A),v.set(d,m*g*A);const M=[A,A,A,A,A,A];_.set(M,p*g*A)}const P=new fe;P.setAttribute("position",new ge(S,x)),P.setAttribute("uv",new ge(v,m)),P.setAttribute("faceIndex",new ge(_,p)),t.push(P),i>Hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Al(s,t,e){const n=new hn(s,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Cp(s,t,e){const n=new Float32Array(ui),i=new I(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Cl(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Rl(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function Rp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fa||l===Oa,h=l===Ki||l===Zi;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new po(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new po(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Pp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lp(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let v=0,_=S.length;v<_;v+=3){const P=S[v+0],A=S[v+1],b=S[v+2];d.push(P,A,A,b,b,P)}}else if(g!==void 0){const S=g.array;x=g.version;for(let v=0,_=S.length/3-1;v<_;v+=3){const P=v+0,A=v+1,b=v+2;d.push(P,A,A,b,b,P)}}else return;const m=new(Xc(d)?Jc:$c)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ip(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Up(s,t,e){const n=new WeakMap,i=new ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let P=o.attributes.position.count*_,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const b=new Float32Array(P*A*4*u),R=new Yc(b,P,A,u);R.type=xn,R.needsUpdate=!0;const y=_*4;for(let L=0;L<u;L++){const U=p[L],z=S[L],X=v[L],Y=P*A*4*L;for(let W=0;W<U.count;W++){const K=W*y;g===!0&&(i.fromBufferAttribute(U,W),b[Y+K+0]=i.x,b[Y+K+1]=i.y,b[Y+K+2]=i.z,b[Y+K+3]=0),x===!0&&(i.fromBufferAttribute(z,W),b[Y+K+4]=i.x,b[Y+K+5]=i.y,b[Y+K+6]=i.z,b[Y+K+7]=0),m===!0&&(i.fromBufferAttribute(X,W),b[Y+K+8]=i.x,b[Y+K+9]=i.y,b[Y+K+10]=i.z,b[Y+K+11]=X.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new tt(P,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Np(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class nh extends ze{constructor(t,e,n,i,r,a,o,l,c,h=Xi){if(h!==Xi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=mi),n===void 0&&h===Ji&&(n=$i),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ih=new ze,Pl=new nh(1,1),sh=new Yc,rh=new Su,ah=new th,Ll=[],Il=[],Dl=new Float32Array(16),Ul=new Float32Array(9),Nl=new Float32Array(4);function ns(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ll[i];if(r===void 0&&(r=new Float32Array(i),Ll[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Nr(s,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Fp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function kp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Nl.set(n),s.uniformMatrix2fv(this.addr,!1,Nl),Re(e,n)}}function Gp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Ul.set(n),s.uniformMatrix3fv(this.addr,!1,Ul),Re(e,n)}}function Hp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Dl.set(n),s.uniformMatrix4fv(this.addr,!1,Dl),Re(e,n)}}function Vp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function Yp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Jp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pl.compareFunction=Wc,r=Pl):r=ih,e.setTexture2D(t||r,i)}function jp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rh,i)}function Qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ah,i)}function tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sh,i)}function em(s){switch(s){case 5126:return Fp;case 35664:return Op;case 35665:return zp;case 35666:return Bp;case 35674:return kp;case 35675:return Gp;case 35676:return Hp;case 5124:case 35670:return Vp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return Yp;case 36294:return Kp;case 36295:return Zp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}function nm(s,t){s.uniform1fv(this.addr,t)}function im(s,t){const e=ns(t,this.size,2);s.uniform2fv(this.addr,e)}function sm(s,t){const e=ns(t,this.size,3);s.uniform3fv(this.addr,e)}function rm(s,t){const e=ns(t,this.size,4);s.uniform4fv(this.addr,e)}function am(s,t){const e=ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function om(s,t){const e=ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function lm(s,t){const e=ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function cm(s,t){s.uniform1iv(this.addr,t)}function hm(s,t){s.uniform2iv(this.addr,t)}function um(s,t){s.uniform3iv(this.addr,t)}function dm(s,t){s.uniform4iv(this.addr,t)}function fm(s,t){s.uniform1uiv(this.addr,t)}function pm(s,t){s.uniform2uiv(this.addr,t)}function mm(s,t){s.uniform3uiv(this.addr,t)}function gm(s,t){s.uniform4uiv(this.addr,t)}function vm(s,t,e){const n=this.cache,i=t.length,r=Nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ih,r[a])}function xm(s,t,e){const n=this.cache,i=t.length,r=Nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||rh,r[a])}function _m(s,t,e){const n=this.cache,i=t.length,r=Nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||ah,r[a])}function Mm(s,t,e){const n=this.cache,i=t.length,r=Nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||sh,r[a])}function Sm(s){switch(s){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return am;case 35675:return om;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return Mm}}class ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=em(e.type)}}class Tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}}class Em{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function Fl(s,t){s.seq.push(t),s.map[t.id]=t}function wm(s,t,e){const n=s.name,i=n.length;for(fa.lastIndex=0;;){const r=fa.exec(n),a=fa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Fl(e,c===void 0?new ym(o,s,t):new Tm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Em(o),Fl(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);wm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ol(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const bm=37297;let Am=0;function Cm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const zl=new Yt;function Rm(s){te._getMatrix(zl,te.workingColorSpace,s);const t=`mat3( ${zl.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Ur:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Cm(s.getShaderSource(t),a)}else return i}function Pm(s,t){const e=Rm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lm(s,t){let e;switch(t){case Cc:e="Linear";break;case Rc:e="Reinhard";break;case Pc:e="Cineon";break;case To:e="ACESFilmic";break;case Lc:e="AgX";break;case Ic:e="Neutral";break;case tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new I;function Im(){te.getLuminanceCoefficients(sr);const s=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function Um(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function _s(s){return s!==""}function kl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function mo(s){return s.replace(Fm,zm)}const Om=new Map;function zm(s,t){let e=Zt[t];if(e===void 0){const n=Om.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mo(e)}const Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(s){return s.replace(Bm,km)}function km(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Gm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Hm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ki:case Zi:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function Wm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ac:t="ENVMAP_BLENDING_MULTIPLY";break;case jh:t="ENVMAP_BLENDING_MIX";break;case Qh:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Gm(e),c=Hm(e),h=Vm(e),u=Wm(e),d=Xm(e),f=Dm(e),g=Um(r),x=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),a=mo(a),a=kl(a,e),a=Gl(a,e),o=mo(o),o=kl(o,e),o=Gl(o,e),a=Hl(a),o=Hl(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+a,_=S+p+o,P=Ol(i,i.VERTEX_SHADER,v),A=Ol(i,i.FRAGMENT_SHADER,_);i.attachShader(x,P),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(L){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(P).trim(),X=i.getShaderInfoLog(A).trim();let Y=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,A);else{const K=Bl(i,P,"vertex"),k=Bl(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+K+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||X==="")&&(W=!1);W&&(L.diagnostics={runnable:Y,programLog:U,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(P),i.deleteShader(A),R=new Tr(i,x),y=Nm(i,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,bm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}let Ym=0;class Km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zm(t),e.set(t,n)),n}}class Zm{constructor(t){this.id=Ym++,this.code=t,this.usedTimes=0}}function $m(s,t,e,n,i,r,a){const o=new Kc,l=new Km,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,U,z){const X=U.fog,Y=z.geometry,W=y.isMeshStandardMaterial?U.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),k=K&&K.mapping===Dr?K.image.height:null,rt=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=dt!==void 0?dt.length:0;let Ot=0;Y.morphAttributes.position!==void 0&&(Ot=1),Y.morphAttributes.normal!==void 0&&(Ot=2),Y.morphAttributes.color!==void 0&&(Ot=3);let Jt,V,nt,yt;if(rt){const oe=pn[rt];Jt=oe.vertexShader,V=oe.fragmentShader}else Jt=y.vertexShader,V=y.fragmentShader,l.update(y),nt=l.getVertexShaderID(y),yt=l.getFragmentShaderID(y);const lt=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),Ht=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,ne=!!y.map,j=!!y.matcap,at=!!K,D=!!y.aoMap,Lt=!!y.lightMap,et=!!y.bumpMap,Tt=!!y.normalMap,ct=!!y.displacementMap,zt=!!y.emissiveMap,Mt=!!y.metalnessMap,C=!!y.roughnessMap,T=y.anisotropy>0,B=y.clearcoat>0,Z=y.dispersion>0,Q=y.iridescence>0,$=y.sheen>0,At=y.transmission>0,ft=T&&!!y.anisotropyMap,St=B&&!!y.clearcoatMap,jt=B&&!!y.clearcoatNormalMap,st=B&&!!y.clearcoatRoughnessMap,Et=Q&&!!y.iridescenceMap,Bt=Q&&!!y.iridescenceThicknessMap,Gt=$&&!!y.sheenColorMap,wt=$&&!!y.sheenRoughnessMap,Qt=!!y.specularMap,Kt=!!y.specularColorMap,pe=!!y.specularIntensityMap,N=At&&!!y.transmissionMap,pt=At&&!!y.thicknessMap,q=!!y.gradientMap,J=!!y.alphaMap,xt=y.alphaTest>0,gt=!!y.alphaHash,Xt=!!y.extensions;let Te=Jn;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Te=s.toneMapping);const De={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:V,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&z.instanceColor!==null,instancingMorph:Ht&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ts,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:j,envMap:at,envMapMode:at&&K.mapping,envMapCubeUVHeight:k,aoMap:D,lightMap:Lt,bumpMap:et,normalMap:Tt,displacementMap:d&&ct,emissiveMap:zt,normalMapObjectSpace:Tt&&y.normalMapType===su,normalMapTangentSpace:Tt&&y.normalMapType===Vc,metalnessMap:Mt,roughnessMap:C,anisotropy:T,anisotropyMap:ft,clearcoat:B,clearcoatMap:St,clearcoatNormalMap:jt,clearcoatRoughnessMap:st,dispersion:Z,iridescence:Q,iridescenceMap:Et,iridescenceThicknessMap:Bt,sheen:$,sheenColorMap:Gt,sheenRoughnessMap:wt,specularMap:Qt,specularColorMap:Kt,specularIntensityMap:pe,transmission:At,transmissionMap:N,thicknessMap:pt,gradientMap:q,opaque:y.transparent===!1&&y.blending===Wi&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:xt,alphaHash:gt,combine:y.combine,mapUv:ne&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:Lt&&x(y.lightMap.channel),bumpMapUv:et&&x(y.bumpMap.channel),normalMapUv:Tt&&x(y.normalMap.channel),displacementMapUv:ct&&x(y.displacementMap.channel),emissiveMapUv:zt&&x(y.emissiveMap.channel),metalnessMapUv:Mt&&x(y.metalnessMap.channel),roughnessMapUv:C&&x(y.roughnessMap.channel),anisotropyMapUv:ft&&x(y.anisotropyMap.channel),clearcoatMapUv:St&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(y.sheenRoughnessMap.channel),specularMapUv:Qt&&x(y.specularMap.channel),specularColorMapUv:Kt&&x(y.specularColorMap.channel),specularIntensityMapUv:pe&&x(y.specularIntensityMap.channel),transmissionMapUv:N&&x(y.transmissionMap.channel),thicknessMapUv:pt&&x(y.thicknessMap.channel),alphaMapUv:J&&x(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Tt||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(ne||J),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xe,flipSided:y.side===He,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(S(M,y),v(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const M=g[y.type];let L;if(M){const U=pn[M];L=Cs.clone(U.uniforms)}else L=y.uniforms;return L}function P(y,M){let L;for(let U=0,z=h.length;U<z;U++){const X=h[U];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new qm(s,M,y,r),h.push(L)),L}function A(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function b(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:R}}function Jm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function jm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||jm),n.length>1&&n.sort(d||Wl),i.length>1&&i.sort(d||Wl)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Qm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Xl,s.set(n,[a])):i>=r.length?(a=new Xl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function t0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function e0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let n0=0;function i0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function s0(s){const t=new t0,e=e0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,v=0,_=0,P=0,A=0,b=0;c.sort(i0);for(let y=0,M=c.length;y<M;y++){const L=c[y],U=L.color,z=L.intensity,X=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],z);b++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,k=e.get(L);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(U).multiplyScalar(z),W.distance=X,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;const K=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,K.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=K.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Y,_++}x++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(U).multiplyScalar(z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const K=L.shadow,k=e.get(L);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(z),W.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==P||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=P,R.numLightProbes=b,n.version=n0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const v=c[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function ql(s){const t=new s0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function r0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ql(s),t.set(i,[o])):r>=a.length?(o=new ql(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class a0 extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o0 extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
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
}`;function h0(s,t,e){let n=new Io;const i=new tt,r=new tt,a=new ue,o=new a0({depthPacking:iu}),l=new o0,c={},h=e.maxTextureSize,u={[jn]:He,[He]:jn,[Xe]:Xe},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:l0,fragmentShader:c0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new fe;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let p=this.type;this.render=function(A,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Ln),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==An&&this.type===An,X=p===An&&this.type!==An;for(let Y=0,W=A.length;Y<W;Y++){const K=A[Y],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const rt=k.getFrameExtents();if(i.multiply(rt),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,k.mapSize.y=r.y)),k.map===null||z===!0||X===!0){const _t=this.type!==An?{minFilter:Je,magFilter:Je}:{};k.map!==null&&k.map.dispose(),k.map=new hn(i.x,i.y,_t),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const dt=k.getViewportCount();for(let _t=0;_t<dt;_t++){const Ot=k.getViewport(_t);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),U.viewport(a),k.updateMatrices(K,_t),n=k.getFrustum(),_(b,R,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===An&&S(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,M,L)};function S(A,b){const R=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(b,null,R,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(b,null,R,f,x,null)}function v(A,b,R,y){let M=null;const L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=M.uuid,z=b.uuid;let X=c[U];X===void 0&&(X={},c[U]=X);let Y=X[z];Y===void 0&&(Y=M.clone(),X[z]=Y,b.addEventListener("dispose",P)),M=Y}if(M.visible=b.visible,M.wireframe=b.wireframe,y===An?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=R}return M}function _(A,b,R,y,M){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===An)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const z=t.update(A),X=A.material;if(Array.isArray(X)){const Y=z.groups;for(let W=0,K=Y.length;W<K;W++){const k=Y[W],rt=X[k.materialIndex];if(rt&&rt.visible){const dt=v(A,rt,y,M);A.onBeforeShadow(s,A,b,R,z,dt,k),s.renderBufferDirect(R,null,z,dt,A,k),A.onAfterShadow(s,A,b,R,z,dt,k)}}}else if(X.visible){const Y=v(A,X,y,M);A.onBeforeShadow(s,A,b,R,z,Y,null),s.renderBufferDirect(R,null,z,Y,A,null),A.onAfterShadow(s,A,b,R,z,Y,null)}}const U=A.children;for(let z=0,X=U.length;z<X;z++)_(U[z],b,R,y,M)}function P(A){A.target.removeEventListener("dispose",P);for(const R in c){const y=c[R],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const u0={[Ra]:Pa,[La]:Ua,[Ia]:Na,[Yi]:Da,[Pa]:Ra,[Ua]:La,[Na]:Ia,[Da]:Yi};function d0(s,t){function e(){let N=!1;const pt=new ue;let q=null;const J=new ue(0,0,0,0);return{setMask:function(xt){q!==xt&&!N&&(s.colorMask(xt,xt,xt,xt),q=xt)},setLocked:function(xt){N=xt},setClear:function(xt,gt,Xt,Te,De){De===!0&&(xt*=Te,gt*=Te,Xt*=Te),pt.set(xt,gt,Xt,Te),J.equals(pt)===!1&&(s.clearColor(xt,gt,Xt,Te),J.copy(pt))},reset:function(){N=!1,q=null,J.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,q=null,J=null,xt=null;return{setReversed:function(gt){if(pt!==gt){const Xt=t.get("EXT_clip_control");pt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Te=xt;xt=null,this.setClear(Te)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?lt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(gt){q!==gt&&!N&&(s.depthMask(gt),q=gt)},setFunc:function(gt){if(pt&&(gt=u0[gt]),J!==gt){switch(gt){case Ra:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Ua:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=gt}},setLocked:function(gt){N=gt},setClear:function(gt){xt!==gt&&(pt&&(gt=1-gt),s.clearDepth(gt),xt=gt)},reset:function(){N=!1,q=null,J=null,xt=null,pt=!1}}}function i(){let N=!1,pt=null,q=null,J=null,xt=null,gt=null,Xt=null,Te=null,De=null;return{setTest:function(oe){N||(oe?lt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!N&&(s.stencilMask(oe),pt=oe)},setFunc:function(oe,sn,Mn){(q!==oe||J!==sn||xt!==Mn)&&(s.stencilFunc(oe,sn,Mn),q=oe,J=sn,xt=Mn)},setOp:function(oe,sn,Mn){(gt!==oe||Xt!==sn||Te!==Mn)&&(s.stencilOp(oe,sn,Mn),gt=oe,Xt=sn,Te=Mn)},setLocked:function(oe){N=oe},setClear:function(oe){De!==oe&&(s.clearStencil(oe),De=oe)},reset:function(){N=!1,pt=null,q=null,J=null,xt=null,gt=null,Xt=null,Te=null,De=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,v=null,_=null,P=null,A=null,b=new It(0,0,0),R=0,y=!1,M=null,L=null,U=null,z=null,X=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=K>=2);let rt=null,dt={};const _t=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),Jt=new ue().fromArray(_t),V=new ue().fromArray(Ot);function nt(N,pt,q,J){const xt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(N,gt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<q;Xt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(pt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return gt}const yt={};yt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(Yi),et(!1),Tt(Qo),lt(s.CULL_FACE),D(Ln);function lt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ut(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ht(N,pt){return u[N]!==pt?(s.bindFramebuffer(N,pt),u[N]=pt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function kt(N,pt){let q=f,J=!1;if(N){q=d.get(pt),q===void 0&&(q=[],d.set(pt,q));const xt=N.textures;if(q.length!==xt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Xt=xt.length;gt<Xt;gt++)q[gt]=s.COLOR_ATTACHMENT0+gt;q.length=xt.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function ne(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const j={[hi]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};j[Oh]=s.MIN,j[zh]=s.MAX;const at={[Bh]:s.ZERO,[kh]:s.ONE,[Gh]:s.SRC_COLOR,[Aa]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[Ca]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[Kh]:s.CONSTANT_COLOR,[Zh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Jh]:s.ONE_MINUS_CONSTANT_ALPHA};function D(N,pt,q,J,xt,gt,Xt,Te,De,oe){if(N===Ln){x===!0&&(Ut(s.BLEND),x=!1);return}if(x===!1&&(lt(s.BLEND),x=!0),N!==Uh){if(N!==m||oe!==y){if((p!==hi||_!==hi)&&(s.blendEquation(s.FUNC_ADD),p=hi,_=hi),oe)switch(N){case Wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $e:s.blendFunc(s.ONE,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $e:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case el:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,v=null,P=null,A=null,b.set(0,0,0),R=0,m=N,y=oe}return}xt=xt||pt,gt=gt||q,Xt=Xt||J,(pt!==p||xt!==_)&&(s.blendEquationSeparate(j[pt],j[xt]),p=pt,_=xt),(q!==S||J!==v||gt!==P||Xt!==A)&&(s.blendFuncSeparate(at[q],at[J],at[gt],at[Xt]),S=q,v=J,P=gt,A=Xt),(Te.equals(b)===!1||De!==R)&&(s.blendColor(Te.r,Te.g,Te.b,De),b.copy(Te),R=De),m=N,y=!1}function Lt(N,pt){N.side===Xe?Ut(s.CULL_FACE):lt(s.CULL_FACE);let q=N.side===He;pt&&(q=!q),et(q),N.blending===Wi&&N.transparent===!1?D(Ln):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;o.setTest(J),J&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),zt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function Tt(N){N!==Lh?(lt(s.CULL_FACE),N!==L&&(N===Qo?s.cullFace(s.BACK):N===Ih?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),L=N}function ct(N){N!==U&&(W&&s.lineWidth(N),U=N)}function zt(N,pt,q){N?(lt(s.POLYGON_OFFSET_FILL),(z!==pt||X!==q)&&(s.polygonOffset(pt,q),z=pt,X=q)):Ut(s.POLYGON_OFFSET_FILL)}function Mt(N){N?lt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function C(N){N===void 0&&(N=s.TEXTURE0+Y-1),rt!==N&&(s.activeTexture(N),rt=N)}function T(N,pt,q){q===void 0&&(rt===null?q=s.TEXTURE0+Y-1:q=rt);let J=dt[q];J===void 0&&(J={type:void 0,texture:void 0},dt[q]=J),(J.type!==N||J.texture!==pt)&&(rt!==q&&(s.activeTexture(q),rt=q),s.bindTexture(N,pt||yt[N]),J.type=N,J.texture=pt)}function B(){const N=dt[rt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function jt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(N){Jt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Jt.copy(N))}function wt(N){V.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function Qt(N,pt){let q=c.get(pt);q===void 0&&(q=new WeakMap,c.set(pt,q));let J=q.get(N);J===void 0&&(J=s.getUniformBlockIndex(pt,N.name),q.set(N,J))}function Kt(N,pt){const J=c.get(pt).get(N);l.get(pt)!==J&&(s.uniformBlockBinding(pt,J,N.__bindingPointIndex),l.set(pt,J))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,dt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,v=null,_=null,P=null,A=null,b=new It(0,0,0),R=0,y=!1,M=null,L=null,U=null,z=null,X=null,Jt.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ut,bindFramebuffer:Ht,drawBuffers:kt,useProgram:ne,setBlending:D,setMaterial:Lt,setFlipSided:et,setCullFace:Tt,setLineWidth:ct,setPolygonOffset:zt,setScissorTest:Mt,activeTexture:C,bindTexture:T,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:Et,texImage3D:Bt,updateUBOMapping:Qt,uniformBlockBinding:Kt,texStorage2D:jt,texStorage3D:st,texSubImage2D:$,texSubImage3D:At,compressedTexSubImage2D:ft,compressedTexSubImage3D:St,scissor:Gt,viewport:wt,reset:pe}}function Yl(s,t,e,n){const i=f0(n);switch(e){case Oc:return s*t;case Bc:return s*t;case kc:return s*t*2;case Ao:return s*t/i.components*i.byteLength;case Co:return s*t/i.components*i.byteLength;case Gc:return s*t*2/i.components*i.byteLength;case Ro:return s*t*2/i.components*i.byteLength;case zc:return s*t*3/i.components*i.byteLength;case cn:return s*t*4/i.components*i.byteLength;case Po:return s*t*4/i.components*i.byteLength;case xr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Va:return Math.max(s,16)*Math.max(t,8)/4;case ka:case Ha:return Math.max(s,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case yr:case oo:case lo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hc:case co:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ho:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f0(s){switch(s){case Nn:case Uc:return{byteLength:1,components:1};case As:case Nc:case In:return{byteLength:2,components:1};case wo:case bo:return{byteLength:2,components:4};case mi:case Eo:case xn:return{byteLength:4,components:1};case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function p0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):br("canvas")}function x(C,T,B){let Z=1;const Q=Mt(C);if((Q.width>B||Q.height>B)&&(Z=B/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(Z*Q.width),At=Math.floor(Z*Q.height);u===void 0&&(u=g($,At));const ft=T?g($,At):u;return ft.width=$,ft.height=At,ft.getContext("2d").drawImage(C,0,0,$,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+At+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,T,B,Z,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=T;if(T===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),T===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),T===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),T===s.RGBA){const At=Q?Ur:te.getTransfer(Z);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=At===le?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,T){let B;return C?T===null||T===mi||T===$i?B=s.DEPTH24_STENCIL8:T===xn?B=s.DEPTH32F_STENCIL8:T===As&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===$i?B=s.DEPTH_COMPONENT24:T===xn?B=s.DEPTH_COMPONENT32F:T===As&&(B=s.DEPTH_COMPONENT16),B}function P(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){const T=C.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&h.delete(T)}function b(C){const T=C.target;T.removeEventListener("dispose",b),M(T)}function R(C){const T=n.get(C);if(T.__webglInit===void 0)return;const B=C.source,Z=d.get(B);if(Z){const Q=Z[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(C),Object.keys(Z).length===0&&d.delete(B)}n.remove(C)}function y(C){const T=n.get(C);s.deleteTexture(T.__webglTexture);const B=C.source,Z=d.get(B);delete Z[T.__cacheKey],a.memory.textures--}function M(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let Q=0;Q<T.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[Z]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const B=C.textures;for(let Z=0,Q=B.length;Z<Q;Z++){const $=n.get(B[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(C)}let L=0;function U(){L=0}function z(){const C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function X(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function Y(C,T){const B=n.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(B,C,T);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}function W(C,T){const B=n.get(C);if(C.version>0&&B.__version!==C.version){V(B,C,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)}function K(C,T){const B=n.get(C);if(C.version>0&&B.__version!==C.version){V(B,C,T);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)}function k(C,T){const B=n.get(C);if(C.version>0&&B.__version!==C.version){nt(B,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)}const rt={[za]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},dt={[Je]:s.NEAREST,[eu]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Br]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},_t={[ru]:s.NEVER,[uu]:s.ALWAYS,[au]:s.LESS,[Wc]:s.LEQUAL,[ou]:s.EQUAL,[hu]:s.GEQUAL,[lu]:s.GREATER,[cu]:s.NOTEQUAL};function Ot(C,T){if(T.type===xn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===Br||T.magFilter===zs||T.magFilter===pi||T.minFilter===vn||T.minFilter===Br||T.minFilter===zs||T.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,rt[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,rt[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,rt[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,dt[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==zs&&T.minFilter!==pi||T.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Jt(C,T){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",A));const Z=T.source;let Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));const $=X(T);if($!==C.__cacheKey){Q[$]===void 0&&(Q[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[$].usedTimes++;const At=Q[C.__cacheKey];At!==void 0&&(Q[C.__cacheKey].usedTimes--,At.usedTimes===0&&y(T)),C.__cacheKey=$,C.__webglTexture=Q[$].texture}return B}function V(C,T,B){let Z=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=s.TEXTURE_3D);const Q=Jt(C,T),$=T.source;e.bindTexture(Z,C.__webglTexture,s.TEXTURE0+B);const At=n.get($);if($.version!==At.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);const ft=te.getPrimaries(te.workingColorSpace),St=T.colorSpace===Kn?null:te.getPrimaries(T.colorSpace),jt=T.colorSpace===Kn||ft===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let st=x(T.image,!1,i.maxTextureSize);st=zt(T,st);const Et=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type);let Gt=v(T.internalFormat,Et,Bt,T.colorSpace,T.isVideoTexture);Ot(Z,T);let wt;const Qt=T.mipmaps,Kt=T.isVideoTexture!==!0,pe=At.__version===void 0||Q===!0,N=$.dataReady,pt=P(T,st);if(T.isDepthTexture)Gt=_(T.format===Ji,T.type),pe&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Gt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Gt,st.width,st.height,0,Et,Bt,null));else if(T.isDataTexture)if(Qt.length>0){Kt&&pe&&e.texStorage2D(s.TEXTURE_2D,pt,Gt,Qt[0].width,Qt[0].height);for(let q=0,J=Qt.length;q<J;q++)wt=Qt[q],Kt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,wt.width,wt.height,Et,Bt,wt.data):e.texImage2D(s.TEXTURE_2D,q,Gt,wt.width,wt.height,0,Et,Bt,wt.data);T.generateMipmaps=!1}else Kt?(pe&&e.texStorage2D(s.TEXTURE_2D,pt,Gt,st.width,st.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,Et,Bt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,st.width,st.height,0,Et,Bt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Gt,Qt[0].width,Qt[0].height,st.depth);for(let q=0,J=Qt.length;q<J;q++)if(wt=Qt[q],T.format!==cn)if(Et!==null)if(Kt){if(N)if(T.layerUpdates.size>0){const xt=Yl(wt.width,wt.height,T.format,T.type);for(const gt of T.layerUpdates){const Xt=wt.data.subarray(gt*xt/wt.data.BYTES_PER_ELEMENT,(gt+1)*xt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,gt,wt.width,wt.height,1,Et,Xt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,st.depth,Et,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Gt,wt.width,wt.height,st.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,st.depth,Et,Bt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Gt,wt.width,wt.height,st.depth,0,Et,Bt,wt.data)}else{Kt&&pe&&e.texStorage2D(s.TEXTURE_2D,pt,Gt,Qt[0].width,Qt[0].height);for(let q=0,J=Qt.length;q<J;q++)wt=Qt[q],T.format!==cn?Et!==null?Kt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Gt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,wt.width,wt.height,Et,Bt,wt.data):e.texImage2D(s.TEXTURE_2D,q,Gt,wt.width,wt.height,0,Et,Bt,wt.data)}else if(T.isDataArrayTexture)if(Kt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Gt,st.width,st.height,st.depth),N)if(T.layerUpdates.size>0){const q=Yl(st.width,st.height,T.format,T.type);for(const J of T.layerUpdates){const xt=st.data.subarray(J*q/st.data.BYTES_PER_ELEMENT,(J+1)*q/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,Et,Bt,xt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Et,Bt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,st.width,st.height,st.depth,0,Et,Bt,st.data);else if(T.isData3DTexture)Kt?(pe&&e.texStorage3D(s.TEXTURE_3D,pt,Gt,st.width,st.height,st.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Et,Bt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,st.width,st.height,st.depth,0,Et,Bt,st.data);else if(T.isFramebufferTexture){if(pe)if(Kt)e.texStorage2D(s.TEXTURE_2D,pt,Gt,st.width,st.height);else{let q=st.width,J=st.height;for(let xt=0;xt<pt;xt++)e.texImage2D(s.TEXTURE_2D,xt,Gt,q,J,0,Et,Bt,null),q>>=1,J>>=1}}else if(Qt.length>0){if(Kt&&pe){const q=Mt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,pt,Gt,q.width,q.height)}for(let q=0,J=Qt.length;q<J;q++)wt=Qt[q],Kt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Et,Bt,wt):e.texImage2D(s.TEXTURE_2D,q,Gt,Et,Bt,wt);T.generateMipmaps=!1}else if(Kt){if(pe){const q=Mt(st);e.texStorage2D(s.TEXTURE_2D,pt,Gt,q.width,q.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Bt,st)}else e.texImage2D(s.TEXTURE_2D,0,Gt,Et,Bt,st);m(T)&&p(Z),At.__version=$.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function nt(C,T,B){if(T.image.length!==6)return;const Z=Jt(C,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+B);const $=n.get(Q);if(Q.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+B);const At=te.getPrimaries(te.workingColorSpace),ft=T.colorSpace===Kn?null:te.getPrimaries(T.colorSpace),St=T.colorSpace===Kn||At===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const jt=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,Et=[];for(let J=0;J<6;J++)!jt&&!st?Et[J]=x(T.image[J],!0,i.maxCubemapSize):Et[J]=st?T.image[J].image:T.image[J],Et[J]=zt(T,Et[J]);const Bt=Et[0],Gt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),Qt=v(T.internalFormat,Gt,wt,T.colorSpace),Kt=T.isVideoTexture!==!0,pe=$.__version===void 0||Z===!0,N=Q.dataReady;let pt=P(T,Bt);Ot(s.TEXTURE_CUBE_MAP,T);let q;if(jt){Kt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Qt,Bt.width,Bt.height);for(let J=0;J<6;J++){q=Et[J].mipmaps;for(let xt=0;xt<q.length;xt++){const gt=q[xt];T.format!==cn?Gt!==null?Kt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,gt.width,gt.height,Gt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,Qt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,gt.width,gt.height,Gt,wt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,Qt,gt.width,gt.height,0,Gt,wt,gt.data)}}}else{if(q=T.mipmaps,Kt&&pe){q.length>0&&pt++;const J=Mt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Qt,J.width,J.height)}for(let J=0;J<6;J++)if(st){Kt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Et[J].width,Et[J].height,Gt,wt,Et[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Qt,Et[J].width,Et[J].height,0,Gt,wt,Et[J].data);for(let xt=0;xt<q.length;xt++){const Xt=q[xt].image[J].image;Kt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Xt.width,Xt.height,Gt,wt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,Qt,Xt.width,Xt.height,0,Gt,wt,Xt.data)}}else{Kt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Gt,wt,Et[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Qt,Gt,wt,Et[J]);for(let xt=0;xt<q.length;xt++){const gt=q[xt];Kt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Gt,wt,gt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,Qt,Gt,wt,gt.image[J])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),$.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function yt(C,T,B,Z,Q,$){const At=r.convert(B.format,B.colorSpace),ft=r.convert(B.type),St=v(B.internalFormat,At,ft,B.colorSpace),jt=n.get(T),st=n.get(B);if(st.__renderTarget=T,!jt.__hasExternalTextures){const Et=Math.max(1,T.width>>$),Bt=Math.max(1,T.height>>$);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,St,Et,Bt,T.depth,0,At,ft,null):e.texImage2D(Q,$,St,Et,Bt,0,At,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Tt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,st.__webglTexture,0,et(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,st.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(C,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){const Z=T.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=_(T.stencilBuffer,Q),At=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=et(T);Tt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,$,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,$,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,$,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,C)}else{const Z=T.textures;for(let Q=0;Q<Z.length;Q++){const $=Z[Q],At=r.convert($.format,$.colorSpace),ft=r.convert($.type),St=v($.internalFormat,At,ft,$.colorSpace),jt=et(T);B&&Tt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,St,T.width,T.height):Tt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt,St,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,St,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);const Q=Z.__webglTexture,$=et(T);if(T.depthTexture.format===Xi)Tt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Ji)Tt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ht(C){const T=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=Z}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ut(T.__webglFramebuffer,C)}else if(B){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=s.createRenderbuffer(),lt(T.__webglDepthbuffer[Z],C,!1);else{const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),lt(T.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(C,T,B){const Z=n.get(C);T!==void 0&&yt(Z.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ht(C)}function ne(C){const T=C.texture,B=n.get(C),Z=n.get(T);C.addEventListener("dispose",b);const Q=C.textures,$=C.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=T.version,a.memory.textures++),$){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let St=0;St<T.mipmaps.length;St++)B.__webglFramebuffer[ft][St]=s.createFramebuffer()}else B.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)B.__webglFramebuffer[ft]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(At)for(let ft=0,St=Q.length;ft<St;ft++){const jt=n.get(Q[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&Tt(C)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){const St=Q[ft];B.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const jt=r.convert(St.format,St.colorSpace),st=r.convert(St.type),Et=v(St.internalFormat,jt,st,St.colorSpace,C.isXRRenderTarget===!0),Bt=et(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,Et,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)yt(B.__webglFramebuffer[ft][St],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,St);else yt(B.__webglFramebuffer[ft],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ft=0,St=Q.length;ft<St;ft++){const jt=Q[ft],st=n.get(jt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),Ot(s.TEXTURE_2D,jt),yt(B.__webglFramebuffer,C,jt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Ot(ft,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)yt(B.__webglFramebuffer[St],C,T,s.COLOR_ATTACHMENT0,ft,St);else yt(B.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,ft,0);m(T)&&p(ft),e.unbindTexture()}C.depthBuffer&&Ht(C)}function j(C){const T=C.textures;for(let B=0,Z=T.length;B<Z;B++){const Q=T[B];if(m(Q)){const $=S(C),At=n.get(Q).__webglTexture;e.bindTexture($,At),p($),e.unbindTexture()}}}const at=[],D=[];function Lt(C){if(C.samples>0){if(Tt(C)===!1){const T=C.textures,B=C.width,Z=C.height;let Q=s.COLOR_BUFFER_BIT;const $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(C),ft=T.length>1;if(ft)for(let St=0;St<T.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<T.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const jt=n.get(T[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,jt,0)}s.blitFramebuffer(0,0,B,Z,0,0,B,Z,Q,s.NEAREST),l===!0&&(at.length=0,D.length=0,at.push(s.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push($),D.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let St=0;St<T.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const jt=n.get(T[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function et(C){return Math.min(i.maxSamples,C.samples)}function Tt(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(C){const T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function zt(C,T){const B=C.colorSpace,Z=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ts&&B!==Kn&&(te.getTransfer(B)===le?(Z!==cn||Q!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=kt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Tt}function m0(s,t){function e(n,i=Kn){let r;const a=te.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===wo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===As)return s.UNSIGNED_SHORT;if(n===Eo)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===Oc)return s.ALPHA;if(n===zc)return s.RGB;if(n===cn)return s.RGBA;if(n===Bc)return s.LUMINANCE;if(n===kc)return s.LUMINANCE_ALPHA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===Ao)return s.RED;if(n===Co)return s.RED_INTEGER;if(n===Gc)return s.RG;if(n===Ro)return s.RG_INTEGER;if(n===Po)return s.RGBA_INTEGER;if(n===xr||n===_r||n===Mr||n===Sr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ga||n===Ha||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Ka||n===Za||n===$a||n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yr||n===oo||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===yr)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class g0 extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zn extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v0={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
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

}`;class M0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:x0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S0 extends es{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new M0,m=e.getContextAttributes();let p=null,S=null;const v=[],_=[],P=new tt;let A=null;const b=new We;b.viewport=new ue;const R=new We;R.viewport=new ue;const y=[b,R],M=new g0;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let nt=v[V];return nt===void 0&&(nt=new pa,v[V]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(V){let nt=v[V];return nt===void 0&&(nt=new pa,v[V]=nt),nt.getGripSpace()},this.getHand=function(V){let nt=v[V];return nt===void 0&&(nt=new pa,v[V]=nt),nt.getHandSpace()};function z(V){const nt=_.indexOf(V.inputSource);if(nt===-1)return;const yt=v[nt];yt!==void 0&&(yt.update(V.inputSource,V.frame,c||a),yt.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",Y);for(let V=0;V<v.length;V++){const nt=_[V];nt!==null&&(_[V]=null,v[V].disconnect(nt))}L=null,U=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,S=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new hn(f.framebufferWidth,f.framebufferHeight,{format:cn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,yt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Ji:Xi,yt=m.stencil?$i:mi);const Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new hn(d.textureWidth,d.textureHeight,{format:cn,type:Nn,depthTexture:new nh(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(V){for(let nt=0;nt<V.removed.length;nt++){const yt=V.removed[nt],lt=_.indexOf(yt);lt>=0&&(_[lt]=null,v[lt].disconnect(yt))}for(let nt=0;nt<V.added.length;nt++){const yt=V.added[nt];let lt=_.indexOf(yt);if(lt===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=_.length){_.push(yt),lt=Ht;break}else if(_[Ht]===null){_[Ht]=yt,lt=Ht;break}if(lt===-1)break}const Ut=v[lt];Ut&&Ut.connect(yt)}}const W=new I,K=new I;function k(V,nt,yt){W.setFromMatrixPosition(nt.matrixWorld),K.setFromMatrixPosition(yt.matrixWorld);const lt=W.distanceTo(K),Ut=nt.projectionMatrix.elements,Ht=yt.projectionMatrix.elements,kt=Ut[14]/(Ut[10]-1),ne=Ut[14]/(Ut[10]+1),j=(Ut[9]+1)/Ut[5],at=(Ut[9]-1)/Ut[5],D=(Ut[8]-1)/Ut[0],Lt=(Ht[8]+1)/Ht[0],et=kt*D,Tt=kt*Lt,ct=lt/(-D+Lt),zt=ct*-D;if(nt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(zt),V.translateZ(ct),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ut[10]===-1)V.projectionMatrix.copy(nt.projectionMatrix),V.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Mt=kt+ct,C=ne+ct,T=et-zt,B=Tt+(lt-zt),Z=j*ne/C*Mt,Q=at*ne/C*Mt;V.projectionMatrix.makePerspective(T,B,Z,Q,Mt,C),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function rt(V,nt){nt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(nt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let nt=V.near,yt=V.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),M.near=R.near=b.near=nt,M.far=R.far=b.far=yt,(L!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,U=M.far),b.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,M.layers.mask=b.layers.mask|R.layers.mask;const lt=V.parent,Ut=M.cameras;rt(M,lt);for(let Ht=0;Ht<Ut.length;Ht++)rt(Ut[Ht],lt);Ut.length===2?k(M,b,R):M.projectionMatrix.copy(b.projectionMatrix),dt(V,M,lt)};function dt(V,nt,yt){yt===null?V.matrix.copy(nt.matrixWorld):(V.matrix.copy(yt.matrixWorld),V.matrix.invert(),V.matrix.multiply(nt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(nt.projectionMatrix),V.projectionMatrixInverse.copy(nt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=wr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let _t=null;function Ot(V,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let lt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let Ht=0;Ht<yt.length;Ht++){const kt=yt[Ht];let ne=null;if(f!==null)ne=f.getViewport(kt);else{const at=u.getViewSubImage(d,kt);ne=at.viewport,Ht===0&&(t.setRenderTargetTextures(S,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(S))}let j=y[Ht];j===void 0&&(j=new We,j.layers.enable(Ht),j.viewport=new ue,y[Ht]=j),j.matrix.fromArray(kt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(kt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ne.x,ne.y,ne.width,ne.height),Ht===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(j)}const Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Ht=u.getDepthInformation(yt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,i.renderState)}}for(let yt=0;yt<v.length;yt++){const lt=_[yt],Ut=v[yt];lt!==null&&Ut!==void 0&&Ut.update(lt,nt,c||a)}_t&&_t(V,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Jt=new eh;Jt.setAnimationLoop(Ot),this.setAnimationLoop=function(V){_t=V},this.dispose=function(){}}}const ai=new nn,y0=new Wt;function T0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),v=S.envMap,_=S.envMapRotation;v&&(m.envMap.value=v,ai.copy(_),ai.x*=-1,ai.y*=-1,ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(ai)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function E0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const _=v.program;n.uniformBlockBinding(S,_)}function c(S,v){let _=i[S.id];_===void 0&&(g(S),_=h(S),i[S.id]=_,S.addEventListener("dispose",m));const P=v.program;n.updateUBOMapping(S,P);const A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){const v=u();S.__bindingPointIndex=v;const _=s.createBuffer(),P=S.__size,A=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const v=i[S.id],_=S.uniforms,P=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,b=_.length;A<b;A++){const R=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,M=R.length;y<M;y++){const L=R[y];if(f(L,A,y,P)===!0){const U=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let Y=0;Y<z.length;Y++){const W=z[Y],K=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,U+X,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,v,_,P){const A=S.value,b=v+"_"+_;if(P[b]===void 0)return typeof A=="number"||typeof A=="boolean"?P[b]=A:P[b]=A.clone(),!0;{const R=P[b];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return P[b]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(S){const v=S.uniforms;let _=0;const P=16;for(let b=0,R=v.length;b<R;b++){const y=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,L=y.length;M<L;M++){const U=y[M],z=Array.isArray(U.value)?U.value:[U.value];for(let X=0,Y=z.length;X<Y;X++){const W=z[X],K=x(W),k=_%P,rt=k%K.boundary,dt=k+rt;_+=rt,dt!==0&&P-dt<K.storage&&(_+=P-dt),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=K.storage}}}const A=_%P;return A>0&&(_+=P-A),S.__size=_,S.__cache={},this}function x(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class w0{constructor(t={}){const{canvas:e=fu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Jn,this.toneMappingExposure=1;const _=this;let P=!1,A=0,b=0,R=null,y=-1,M=null;const L=new ue,U=new ue;let z=null;const X=new It(0);let Y=0,W=e.width,K=e.height,k=1,rt=null,dt=null;const _t=new ue(0,0,W,K),Ot=new ue(0,0,W,K);let Jt=!1;const V=new Io;let nt=!1,yt=!1;const lt=new Wt,Ut=new Wt,Ht=new I,kt=new ue,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function at(){return R===null?k:1}let D=n;function Lt(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){const F="webgl2";if(D=Lt(F,E),D===null)throw Lt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let et,Tt,ct,zt,Mt,C,T,B,Z,Q,$,At,ft,St,jt,st,Et,Bt,Gt,wt,Qt,Kt,pe,N;function pt(){et=new Pp(D),et.init(),Kt=new m0(D,et),Tt=new Ep(D,et,t,Kt),ct=new d0(D,et),Tt.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),zt=new Dp(D),Mt=new Jm,C=new p0(D,et,ct,Mt,Tt,Kt,zt),T=new bp(_),B=new Rp(_),Z=new Bu(D),pe=new yp(D,Z),Q=new Lp(D,Z,zt,pe),$=new Np(D,Q,Z,zt),Gt=new Up(D,Tt,C),st=new wp(Mt),At=new $m(_,T,B,et,Tt,pe,st),ft=new T0(_,Mt),St=new Qm,jt=new r0(et),Bt=new Sp(_,T,B,ct,$,f,l),Et=new h0(_,$,Tt),N=new E0(D,zt,Tt,ct),wt=new Tp(D,et,zt),Qt=new Ip(D,et,zt),zt.programs=At.programs,_.capabilities=Tt,_.extensions=et,_.properties=Mt,_.renderLists=St,_.shadowMap=Et,_.state=ct,_.info=zt}pt();const q=new S0(_,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(W,K,!1))},this.getSize=function(E){return E.set(W,K)},this.setSize=function(E,F,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,K=F,e.width=Math.floor(E*k),e.height=Math.floor(F*k),G===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(W*k,K*k).floor()},this.setDrawingBufferSize=function(E,F,G){W=E,K=F,k=G,e.width=Math.floor(E*G),e.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,F,G,H){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,F,G,H),ct.viewport(L.copy(_t).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,F,G,H){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,F,G,H),ct.scissor(U.copy(Ot).multiplyScalar(k).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){ct.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(E=!0,F=!0,G=!0){let H=0;if(E){let O=!1;if(R!==null){const ot=R.texture.format;O=ot===Po||ot===Ro||ot===Co}if(O){const ot=R.texture.type,vt=ot===Nn||ot===mi||ot===As||ot===$i||ot===wo||ot===bo,Ct=Bt.getClearColor(),Rt=Bt.getClearAlpha(),Vt=Ct.r,qt=Ct.g,Pt=Ct.b;vt?(g[0]=Vt,g[1]=qt,g[2]=Pt,g[3]=Rt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Vt,x[1]=qt,x[2]=Pt,x[3]=Rt,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}F&&(H|=D.DEPTH_BUFFER_BIT),G&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),St.dispose(),jt.dispose(),Mt.dispose(),T.dispose(),B.dispose(),$.dispose(),pe.dispose(),N.dispose(),At.dispose(),q.dispose(),q.removeEventListener("sessionstart",Xo),q.removeEventListener("sessionend",qo),ti.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=zt.autoReset,F=Et.enabled,G=Et.autoUpdate,H=Et.needsUpdate,O=Et.type;pt(),zt.autoReset=E,Et.enabled=F,Et.autoUpdate=G,Et.needsUpdate=H,Et.type=O}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const F=E.target;F.removeEventListener("dispose",Xt),Te(F)}function Te(E){De(E),Mt.remove(E)}function De(E){const F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(G){At.releaseProgram(G)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,H,O,ot){F===null&&(F=ne);const vt=O.isMesh&&O.matrixWorld.determinant()<0,Ct=bh(E,F,G,H,O);ct.setMaterial(H,vt);let Rt=G.index,Vt=1;if(H.wireframe===!0){if(Rt=Q.getWireframeAttribute(G),Rt===void 0)return;Vt=2}const qt=G.drawRange,Pt=G.attributes.position;let ie=qt.start*Vt,me=(qt.start+qt.count)*Vt;ot!==null&&(ie=Math.max(ie,ot.start*Vt),me=Math.min(me,(ot.start+ot.count)*Vt)),Rt!==null?(ie=Math.max(ie,0),me=Math.min(me,Rt.count)):Pt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Pt.count));const ve=me-ie;if(ve<0||ve===1/0)return;pe.setup(O,H,Ct,G,Rt);let Ve,re=wt;if(Rt!==null&&(Ve=Z.get(Rt),re=Qt,re.setIndex(Ve)),O.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*at()),re.setMode(D.LINES)):re.setMode(D.TRIANGLES);else if(O.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*at()),O.isLineSegments?re.setMode(D.LINES):O.isLineLoop?re.setMode(D.LINE_LOOP):re.setMode(D.LINE_STRIP)}else O.isPoints?re.setMode(D.POINTS):O.isSprite&&re.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Dt=O._multiDrawStarts,Sn=O._multiDrawCounts,ae=O._multiDrawCount,rn=Rt?Z.get(Rt).bytesPerElement:1,_i=Mt.get(H).currentProgram.getUniforms();for(let qe=0;qe<ae;qe++)_i.setValue(D,"_gl_DrawID",qe),re.render(Dt[qe]/rn,Sn[qe])}else if(O.isInstancedMesh)re.renderInstances(ie,ve,O.count);else if(G.isInstancedBufferGeometry){const Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Sn=Math.min(G.instanceCount,Dt);re.renderInstances(ie,ve,Sn)}else re.render(ie,ve)};function oe(E,F,G){E.transparent===!0&&E.side===Xe&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,Os(E,F,G),E.side=jn,E.needsUpdate=!0,Os(E,F,G),E.side=Xe):Os(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=jt.get(G),p.init(F),v.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){const Ct=ot[vt];oe(Ct,G,O),H.add(Ct)}else oe(ot,G,O),H.add(ot)}),v.pop(),p=null,H},this.compileAsync=function(E,F,G=null){const H=this.compile(E,F,G);return new Promise(O=>{function ot(){if(H.forEach(function(vt){Mt.get(vt).currentProgram.isReady()&&H.delete(vt)}),H.size===0){O(E);return}setTimeout(ot,10)}et.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let sn=null;function Mn(E){sn&&sn(E)}function Xo(){ti.stop()}function qo(){ti.start()}const ti=new eh;ti.setAnimationLoop(Mn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){sn=E,q.setAnimationLoop(E),E===null?ti.stop():ti.start()},q.addEventListener("sessionstart",Xo),q.addEventListener("sessionend",qo),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,R),p=jt.get(E,v.length),p.init(F),v.push(p),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),V.setFromProjectionMatrix(Ut),yt=this.localClippingEnabled,nt=st.init(this.clippingPlanes,yt),m=St.get(E,S.length),m.init(),S.push(m),q.enabled===!0&&q.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&zr(ot,F,-1/0,_.sortObjects)}zr(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,dt),j=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,j&&Bt.addToRenderList(m,E),this.info.render.frame++,nt===!0&&st.beginShadows();const G=p.state.shadowsArray;Et.render(G,E,F),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ot=F.cameras;if(O.length>0)for(let vt=0,Ct=ot.length;vt<Ct;vt++){const Rt=ot[vt];Ko(H,O,E,Rt)}j&&Bt.render(E);for(let vt=0,Ct=ot.length;vt<Ct;vt++){const Rt=ot[vt];Yo(m,E,Rt,Rt.viewport)}}else O.length>0&&Ko(H,O,E,F),j&&Bt.render(E),Yo(m,E,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,F),pe.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],nt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function zr(E,F,G,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){H&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);const vt=$.update(E),Ct=E.material;Ct.visible&&m.push(E,vt,Ct,G,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const vt=$.update(E),Ct=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),kt.copy(vt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ct)){const Rt=vt.groups;for(let Vt=0,qt=Rt.length;Vt<qt;Vt++){const Pt=Rt[Vt],ie=Ct[Pt.materialIndex];ie&&ie.visible&&m.push(E,vt,ie,G,kt.z,Pt)}}else Ct.visible&&m.push(E,vt,Ct,G,kt.z,null)}}const ot=E.children;for(let vt=0,Ct=ot.length;vt<Ct;vt++)zr(ot[vt],F,G,H)}function Yo(E,F,G,H){const O=E.opaque,ot=E.transmissive,vt=E.transparent;p.setupLightsView(G),nt===!0&&st.setGlobalState(_.clippingPlanes,G),H&&ct.viewport(L.copy(H)),O.length>0&&Fs(O,F,G),ot.length>0&&Fs(ot,F,G),vt.length>0&&Fs(vt,F,G),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ko(E,F,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new hn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?In:Nn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ot=p.state.transmissionRenderTarget[H.id],vt=H.viewport||L;ot.setSize(vt.z,vt.w);const Ct=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(X),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),j&&Bt.render(G);const Rt=_.toneMapping;_.toneMapping=Jn;const Vt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),nt===!0&&st.setGlobalState(_.clippingPlanes,H),Fs(E,G,H),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Pt=0,ie=F.length;Pt<ie;Pt++){const me=F[Pt],ve=me.object,Ve=me.geometry,re=me.material,Dt=me.group;if(re.side===Xe&&ve.layers.test(H.layers)){const Sn=re.side;re.side=He,re.needsUpdate=!0,Zo(ve,G,H,Ve,re,Dt),re.side=Sn,re.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}_.setRenderTarget(Ct),_.setClearColor(X,Y),Vt!==void 0&&(H.viewport=Vt),_.toneMapping=Rt}function Fs(E,F,G){const H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ot=E.length;O<ot;O++){const vt=E[O],Ct=vt.object,Rt=vt.geometry,Vt=H===null?vt.material:H,qt=vt.group;Ct.layers.test(G.layers)&&Zo(Ct,F,G,Rt,Vt,qt)}}function Zo(E,F,G,H,O,ot){E.onBeforeRender(_,F,G,H,O,ot),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,F,G,H,E,ot),O.transparent===!0&&O.side===Xe&&O.forceSinglePass===!1?(O.side=He,O.needsUpdate=!0,_.renderBufferDirect(G,F,H,O,E,ot),O.side=jn,O.needsUpdate=!0,_.renderBufferDirect(G,F,H,O,E,ot),O.side=Xe):_.renderBufferDirect(G,F,H,O,E,ot),E.onAfterRender(_,F,G,H,O,ot)}function Os(E,F,G){F.isScene!==!0&&(F=ne);const H=Mt.get(E),O=p.state.lights,ot=p.state.shadowsArray,vt=O.state.version,Ct=At.getParameters(E,O.state,ot,F,G),Rt=At.getProgramCacheKey(Ct);let Vt=H.programs;H.environment=E.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(E.isMeshStandardMaterial?B:T).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Xt),Vt=new Map,H.programs=Vt);let qt=Vt.get(Rt);if(qt!==void 0){if(H.currentProgram===qt&&H.lightsStateVersion===vt)return Jo(E,Ct),qt}else Ct.uniforms=At.getUniforms(E),E.onBeforeCompile(Ct,_),qt=At.acquireProgram(Ct,Rt),Vt.set(Rt,qt),H.uniforms=Ct.uniforms;const Pt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=st.uniform),Jo(E,Ct),H.needsLights=Ch(E),H.lightsStateVersion=vt,H.needsLights&&(Pt.ambientLightColor.value=O.state.ambient,Pt.lightProbe.value=O.state.probe,Pt.directionalLights.value=O.state.directional,Pt.directionalLightShadows.value=O.state.directionalShadow,Pt.spotLights.value=O.state.spot,Pt.spotLightShadows.value=O.state.spotShadow,Pt.rectAreaLights.value=O.state.rectArea,Pt.ltc_1.value=O.state.rectAreaLTC1,Pt.ltc_2.value=O.state.rectAreaLTC2,Pt.pointLights.value=O.state.point,Pt.pointLightShadows.value=O.state.pointShadow,Pt.hemisphereLights.value=O.state.hemi,Pt.directionalShadowMap.value=O.state.directionalShadowMap,Pt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pt.spotShadowMap.value=O.state.spotShadowMap,Pt.spotLightMatrix.value=O.state.spotLightMatrix,Pt.spotLightMap.value=O.state.spotLightMap,Pt.pointShadowMap.value=O.state.pointShadowMap,Pt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=qt,H.uniformsList=null,qt}function $o(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Jo(E,F){const G=Mt.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function bh(E,F,G,H,O){F.isScene!==!0&&(F=ne),C.resetTextureUnits();const ot=F.fog,vt=H.isMeshStandardMaterial?F.environment:null,Ct=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ts,Rt=(H.isMeshStandardMaterial?B:T).get(H.envMap||vt),Vt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!G.morphAttributes.position,ie=!!G.morphAttributes.normal,me=!!G.morphAttributes.color;let ve=Jn;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=_.toneMapping);const Ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Ve!==void 0?Ve.length:0,Dt=Mt.get(H),Sn=p.state.lights;if(nt===!0&&(yt===!0||E!==M)){const je=E===M&&H.id===y;st.setState(H,E,je)}let ae=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Sn.state.version||Dt.outputColorSpace!==Ct||O.isBatchedMesh&&Dt.batching===!1||!O.isBatchedMesh&&Dt.batching===!0||O.isBatchedMesh&&Dt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Dt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Dt.instancing===!1||!O.isInstancedMesh&&Dt.instancing===!0||O.isSkinnedMesh&&Dt.skinning===!1||!O.isSkinnedMesh&&Dt.skinning===!0||O.isInstancedMesh&&Dt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Dt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Dt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Dt.instancingMorph===!1&&O.morphTexture!==null||Dt.envMap!==Rt||H.fog===!0&&Dt.fog!==ot||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==Vt||Dt.vertexTangents!==qt||Dt.morphTargets!==Pt||Dt.morphNormals!==ie||Dt.morphColors!==me||Dt.toneMapping!==ve||Dt.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Dt.__version=H.version);let rn=Dt.currentProgram;ae===!0&&(rn=Os(H,F,O));let _i=!1,qe=!1,ss=!1;const xe=rn.getUniforms(),un=Dt.uniforms;if(ct.useProgram(rn.program)&&(_i=!0,qe=!0,ss=!0),H.id!==y&&(y=H.id,qe=!0),_i||M!==E){ct.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),mu(lt),gu(lt),xe.setValue(D,"projectionMatrix",lt)):xe.setValue(D,"projectionMatrix",E.projectionMatrix),xe.setValue(D,"viewMatrix",E.matrixWorldInverse);const Fn=xe.map.cameraPosition;Fn!==void 0&&Fn.setValue(D,Ht.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,qe=!0,ss=!0)}if(O.isSkinnedMesh){xe.setOptional(D,O,"bindMatrix"),xe.setOptional(D,O,"bindMatrixInverse");const je=O.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),xe.setValue(D,"boneTexture",je.boneTexture,C))}O.isBatchedMesh&&(xe.setOptional(D,O,"batchingTexture"),xe.setValue(D,"batchingTexture",O._matricesTexture,C),xe.setOptional(D,O,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",O._indirectTexture,C),xe.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",O._colorsTexture,C));const rs=G.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Gt.update(O,G,rn),(qe||Dt.receiveShadow!==O.receiveShadow)&&(Dt.receiveShadow=O.receiveShadow,xe.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(un.envMap.value=Rt,un.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),qe&&(xe.setValue(D,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&Ah(un,ss),ot&&H.fog===!0&&ft.refreshFogUniforms(un,ot),ft.refreshMaterialUniforms(un,H,k,K,p.state.transmissionRenderTarget[E.id]),Tr.upload(D,$o(Dt),un,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Tr.upload(D,$o(Dt),un,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(D,"center",O.center),xe.setValue(D,"modelViewMatrix",O.modelViewMatrix),xe.setValue(D,"normalMatrix",O.normalMatrix),xe.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const je=H.uniformsGroups;for(let Fn=0,On=je.length;Fn<On;Fn++){const jo=je[Fn];N.update(jo,rn),N.bind(jo,rn)}}return rn}function Ah(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Ch(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,G){Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=G;const H=Mt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const G=Mt.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){R=E,A=F,b=G;let H=!0,O=null,ot=!1,vt=!1;if(E){const Rt=Mt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Rt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Rt.__hasExternalTextures)C.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pt=E.depthTexture;if(Rt.__boundDepthTexture!==Pt){if(Pt!==null&&Mt.has(Pt)&&(E.width!==Pt.image.width||E.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);const qt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?O=qt[F][G]:O=qt[F],ot=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[G]:O=qt,L.copy(E.viewport),U.copy(E.scissor),z=E.scissorTest}else L.copy(_t).multiplyScalar(k).floor(),U.copy(Ot).multiplyScalar(k).floor(),z=Jt;if(ct.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&ct.drawBuffers(E,O),ct.viewport(L),ct.scissor(U),ct.setScissorTest(z),ot){const Rt=Mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,G)}else if(vt){const Rt=Mt.get(E.texture),Vt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,G||0,Vt)}y=-1},this.readRenderTargetPixels=function(E,F,G,H,O,ot,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){ct.bindFramebuffer(D.FRAMEBUFFER,Ct);try{const Rt=E.texture,Vt=Rt.format,qt=Rt.type;if(!Tt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&G>=0&&G<=E.height-O&&D.readPixels(F,G,H,O,Kt.convert(Vt),Kt.convert(qt),ot)}finally{const Rt=R!==null?Mt.get(R).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,H,O,ot,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){const Rt=E.texture,Vt=Rt.format,qt=Rt.type;if(!Tt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-H&&G>=0&&G<=E.height-O){ct.bindFramebuffer(D.FRAMEBUFFER,Ct);const Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(F,G,H,O,Kt.convert(Vt),Kt.convert(qt),0);const ie=R!==null?Mt.get(R).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,ie);const me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pu(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(Pt),D.deleteSync(me),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-G),O=Math.floor(E.image.width*H),ot=Math.floor(E.image.height*H),vt=F!==null?F.x:0,Ct=F!==null?F.y:0;C.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,vt,Ct,O,ot),ct.unbindTexture()},this.copyTextureToTexture=function(E,F,G=null,H=null,O=0){E.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,G=null);let ot,vt,Ct,Rt,Vt,qt,Pt,ie,me;const ve=E.isCompressedTexture?E.mipmaps[O]:E.image;G!==null?(ot=G.max.x-G.min.x,vt=G.max.y-G.min.y,Ct=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Vt=G.min.y,qt=G.isBox3?G.min.z:0):(ot=ve.width,vt=ve.height,Ct=ve.depth||1,Rt=0,Vt=0,qt=0),H!==null?(Pt=H.x,ie=H.y,me=H.z):(Pt=0,ie=0,me=0);const Ve=Kt.convert(F.format),re=Kt.convert(F.type);let Dt;F.isData3DTexture?(C.setTexture3D(F,0),Dt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Dt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Dt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const Sn=D.getParameter(D.UNPACK_ROW_LENGTH),ae=D.getParameter(D.UNPACK_IMAGE_HEIGHT),rn=D.getParameter(D.UNPACK_SKIP_PIXELS),_i=D.getParameter(D.UNPACK_SKIP_ROWS),qe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);const ss=E.isDataArrayTexture||E.isData3DTexture,xe=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const un=Mt.get(E),rs=Mt.get(F),je=Mt.get(un.__renderTarget),Fn=Mt.get(rs.__renderTarget);ct.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<Ct;On++)ss&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,O,qt+On),E.isDepthTexture?(xe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,O,me+On),D.blitFramebuffer(Rt,Vt,ot,vt,Pt,ie,ot,vt,D.DEPTH_BUFFER_BIT,D.NEAREST)):xe?D.copyTexSubImage3D(Dt,O,Pt,ie,me+On,Rt,Vt,ot,vt):D.copyTexSubImage2D(Dt,O,Pt,ie,me+On,Rt,Vt,ot,vt);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xe?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Dt,O,Pt,ie,me,ot,vt,Ct,Ve,re,ve.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Dt,O,Pt,ie,me,ot,vt,Ct,Ve,ve.data):D.texSubImage3D(Dt,O,Pt,ie,me,ot,vt,Ct,Ve,re,ve):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,Pt,ie,ot,vt,Ve,re,ve.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,Pt,ie,ve.width,ve.height,Ve,ve.data):D.texSubImage2D(D.TEXTURE_2D,O,Pt,ie,ot,vt,Ve,re,ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,Sn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae),D.pixelStorei(D.UNPACK_SKIP_PIXELS,rn),D.pixelStorei(D.UNPACK_SKIP_ROWS,_i),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qe),O===0&&F.generateMipmaps&&D.generateMipmap(Dt),ct.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,H=null,O=0){return E.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,H,O)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){A=0,b=0,R=null,ct.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class No{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new No(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oh extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class b0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fo,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new I;class Ar{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fo extends Qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const hs=new I,Ni=new I,Fi=new I,Oi=new tt,us=new tt,lh=new Wt,rr=new I,ds=new I,ar=new I,Kl=new tt,ma=new tt,Zl=new tt;class ch extends Me{constructor(t=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new b0(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Ar(n,3,0,!1)),Ui.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;or(rr.set(-.5,-.5,0),Fi,a,Ni,i,r),or(ds.set(.5,-.5,0),Fi,a,Ni,i,r),or(ar.set(.5,.5,0),Fi,a,Ni,i,r),Kl.set(0,0),ma.set(1,0),Zl.set(1,1);let o=t.ray.intersectTriangle(rr,ds,ar,!1,hs);if(o===null&&(or(ds.set(-.5,.5,0),Fi,a,Ni,i,r),ma.set(0,1),o=t.ray.intersectTriangle(rr,ar,ds,!1,hs),o===null))return;const l=t.ray.origin.distanceTo(hs);l<t.near||l>t.far||e.push({distance:l,point:hs.clone(),uv:en.getInterpolation(hs,rr,ds,ar,Kl,ma,Zl,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function or(s,t,e,n,i,r){Oi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(us.x=r*Oi.x-i*Oi.y,us.y=i*Oi.x+r*Oi.y):us.copy(Oi),s.copy(t),s.x+=us.x,s.y+=us.y,s.applyMatrix4(lh)}class A0 extends ze{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Je,h=Je,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cr extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new Wt,$l=new Wt,lr=[],Jl=new vi,C0=new Wt,fs=new mt,ps=new xi;class _e extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,C0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Jl.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(Jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),ps.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zi),$l.multiplyMatrices(n,zi),fs.matrixWorld=$l,fs.raycast(t,lr);for(let a=0,o=lr.length;a<o;a++){const l=lr[a];l.instanceId=r,l.object=this,e.push(l)}lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new A0(new Float32Array(i*this.count),i,this.count,Ao,xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class hh extends Qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Rr=new I,Pr=new I,jl=new Wt,ms=new Lo,cr=new xi,ga=new I,Ql=new I;class R0 extends Me{constructor(t=new fe,e=new hh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Rr.fromBufferAttribute(e,i-1),Pr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Rr.distanceTo(Pr);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(i),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;jl.copy(i).invert(),ms.copy(t.ray).applyMatrix4(jl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=h.getX(x),S=h.getX(x+1),v=hr(this,t,ms,l,p,S);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=hr(this,t,ms,l,x,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=hr(this,t,ms,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=hr(this,t,ms,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Rr.fromBufferAttribute(a,i),Pr.fromBufferAttribute(a,r),e.distanceSqToSegment(Rr,Pr,ga,Ql)>n)return;ga.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ga);if(!(l<t.near||l>t.far))return{distance:l,point:Ql.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const tc=new I,ec=new I;class nc extends R0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)tc.fromBufferAttribute(e,i),ec.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tc.distanceTo(ec);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uh extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ic=new Wt,go=new Lo,ur=new xi,dr=new I;class vo extends Me{constructor(t=new fe,e=new uh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(i),ur.radius+=r,t.ray.intersectsSphere(ur)===!1)return;ic.copy(i).invert(),go.copy(t.ray).applyMatrix4(ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);dr.fromBufferAttribute(u,m),sc(dr,m,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)dr.fromBufferAttribute(u,g),sc(dr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sc(s,t,e,n,i,r,a){const o=go.distanceSqToPoint(s);if(o<e){const l=new I;go.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ys extends ze{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new tt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],a=[],o=new I,l=new Wt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Oe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Oe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oo extends _n{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class P0 extends Oo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const fr=new I,va=new zo,xa=new zo,_a=new zo;class L0 extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(fr.subVectors(i[0],i[1]).add(i[0]),c=fr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(fr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),va.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),xa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),_a.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(va.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_a.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(va.calc(l),xa.calc(l),_a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function I0(s,t){const e=1-s;return e*e*t}function D0(s,t){return 2*(1-s)*s*t}function U0(s,t){return s*s*t}function Ts(s,t,e,n){return I0(s,t)+D0(s,e)+U0(s,n)}function N0(s,t){const e=1-s;return e*e*e*t}function F0(s,t){const e=1-s;return 3*e*e*s*t}function O0(s,t){return 3*(1-s)*s*s*t}function z0(s,t){return s*s*s*t}function Es(s,t,e,n,i){return N0(s,t)+F0(s,e)+O0(s,n)+z0(s,i)}class dh extends _n{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,r.x,a.x,o.x),Es(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class B0 extends _n{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,r.x,a.x,o.x),Es(t,i.y,r.y,a.y,o.y),Es(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fh extends _n{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k0 extends _n{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends _n{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,i.x,r.x,a.x),Ts(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G0 extends _n{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,i.x,r.x,a.x),Ts(t,i.y,r.y,a.y),Ts(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(rc(o,l.x,c.x,h.x,u.x),rc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var xo=Object.freeze({__proto__:null,ArcCurve:P0,CatmullRomCurve3:L0,CubicBezierCurve:dh,CubicBezierCurve3:B0,EllipseCurve:Oo,LineCurve:fh,LineCurve3:k0,QuadraticBezierCurve:ph,QuadraticBezierCurve3:G0,SplineCurve:mh});class H0 extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new xo[i.type]().fromJSON(i))}return this}}class ac extends H0{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fh(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ph(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new dh(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new mh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Oo(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rs extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mn extends fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;S(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function S(){const _=new I,P=new I;let A=0;const b=(e-t)/n;for(let R=0;R<=r;R++){const y=[],M=R/r,L=M*(e-t)+t;for(let U=0;U<=i;U++){const z=U/i,X=z*l+o,Y=Math.sin(X),W=Math.cos(X);P.x=L*Y,P.y=-M*n+m,P.z=L*W,u.push(P.x,P.y,P.z),_.set(Y,b,W).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-M),y.push(g++)}x.push(y)}for(let R=0;R<i;R++)for(let y=0;y<r;y++){const M=x[y][R],L=x[y+1][R],U=x[y+1][R+1],z=x[y][R+1];(t>0||y!==0)&&(h.push(M,L,z),A+=3),(e>0||y!==r-1)&&(h.push(L,U,z),A+=3)}c.addGroup(p,A,0),p+=A}function v(_){const P=g,A=new tt,b=new I;let R=0;const y=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let U=0;U<=i;U++){const X=U/i*l+o,Y=Math.cos(X),W=Math.sin(X);b.x=y*W,b.y=m*M,b.z=y*Y,u.push(b.x,b.y,b.z),d.push(0,M,0),A.x=Y*.5+.5,A.y=W*.5*M+.5,f.push(A.x,A.y),g++}for(let U=0;U<i;U++){const z=P+U,X=L+U;_===!0?h.push(X,X+1,z):h.push(X+1,X,z),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends mn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Lr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const v=new I,_=new I,P=new I;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],_),f(e[A+2],P),l(v,_,P,S)}function l(S,v,_,P){const A=P+1,b=[];for(let R=0;R<=A;R++){b[R]=[];const y=S.clone().lerp(_,R/A),M=v.clone().lerp(_,R/A),L=A-R;for(let U=0;U<=L;U++)U===0&&R===A?b[R][U]=y:b[R][U]=y.clone().lerp(M,U/L)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const M=Math.floor(y/2);y%2===0?(d(b[R][M+1]),d(b[R+1][M]),d(b[R][M])):(d(b[R][M+1]),d(b[R+1][M+1]),d(b[R+1][M]))}}function c(S){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(S),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const S=new I;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];const _=m(S)/2/Math.PI+.5,P=p(S)/Math.PI+.5;a.push(_,1-P)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const v=a[S+0],_=a[S+2],P=a[S+4],A=Math.max(v,_,P),b=Math.min(v,_,P);A>.9&&b<.1&&(v<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),P<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,v){const _=S*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const S=new I,v=new I,_=new I,P=new I,A=new tt,b=new tt,R=new tt;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),A.set(a[M+0],a[M+1]),b.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),P.copy(S).add(v).add(_).divideScalar(3);const L=m(P);x(A,M+0,S,L),x(b,M+2,v,L),x(R,M+4,_,L)}}function x(S,v,_,P){P<0&&S.x===1&&(a[v]=S.x-1),_.x===0&&_.z===0&&(a[v]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.vertices,t.indices,t.radius,t.details)}}class gh extends ac{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ac().fromJSON(i))}return this}}const V0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=vh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=K0(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Ps(r,a,e,o,l,f,0),a}};function vh(s,t,e,n,i){let r,a;if(i===rg(s,t,e,n)>0)for(r=t;r<e;r+=n)a=oc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=oc(r,s[r],s[r+1],a);return a&&Fr(a,a.next)&&(Is(a),a=a.next),a}function gi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||Se(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ps(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Q0(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?X0(s,n,i,r):W0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Is(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=q0(gi(s),t,e),Ps(s,t,e,n,i,r,2)):a===2&&Y0(s,t,e,n,i,r):Ps(gi(s),t,e,n,i,r,1);break}}}function W0(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Vi(i,o,r,l,a,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function X0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Se(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=_o(f,g,t,e,n),S=_o(x,m,t,e,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Vi(o,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Vi(o,h,l,u,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Vi(o,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Vi(o,h,l,u,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function q0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Fr(i,r)&&xh(i,n,n.next,r)&&Ls(i,r)&&Ls(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Is(n),Is(n.next),n=s=r),n=n.next}while(n!==s);return gi(n)}function Y0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ng(a,o)){let l=_h(a,o);a=gi(a,a.next),l=gi(l,l.next),Ps(a,t,e,n,i,r,0),Ps(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function K0(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=vh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(eg(c));for(i.sort(Z0),r=0;r<i.length;r++)e=$0(i[r],e);return e}function Z0(s,t){return s.x-t.x}function $0(s,t){const e=J0(s,t);if(!e)return t;const n=_h(e,s);return gi(n,n.next),gi(e,e.next)}function J0(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Vi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Ls(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&j0(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function j0(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Q0(s,t,e,n){let i=s;do i.z===0&&(i.z=_o(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,tg(i)}function tg(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function _o(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function eg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ng(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ig(s,t)&&(Ls(s,t)&&Ls(t,s)&&sg(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Fr(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fr(s,t){return s.x===t.x&&s.y===t.y}function xh(s,t,e,n){const i=mr(Se(s,t,e)),r=mr(Se(s,t,n)),a=mr(Se(e,n,s)),o=mr(Se(e,n,t));return!!(i!==r&&a!==o||i===0&&pr(s,e,t)||r===0&&pr(s,n,t)||a===0&&pr(e,s,n)||o===0&&pr(e,t,n))}function pr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function mr(s){return s>0?1:s<0?-1:0}function ig(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ls(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function sg(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function _h(s,t){const e=new Mo(s.i,s.x,s.y),n=new Mo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oc(s,t,e,n){const i=new Mo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Is(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rg(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ws{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ws.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];lc(t),cc(n,t);let a=t.length;e.forEach(lc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,cc(n,e[l]);const o=V0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function lc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function cc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ko extends fe{constructor(t=new gh([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ee(i,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:ag;let v,_=!1,P,A,b,R;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,P=p.computeFrenetFrames(h,!1),A=new I,b=new I,R=new I),d||(m=0,f=0,g=0,x=0);const y=o.extractPoints(c);let M=y.shape;const L=y.holes;if(!ws.isClockWise(M)){M=M.reverse();for(let j=0,at=L.length;j<at;j++){const D=L[j];ws.isClockWise(D)&&(L[j]=D.reverse())}}const z=ws.triangulateShape(M,L),X=M;for(let j=0,at=L.length;j<at;j++){const D=L[j];M=M.concat(D)}function Y(j,at,D){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(at,D)}const W=M.length,K=z.length;function k(j,at,D){let Lt,et,Tt;const ct=j.x-at.x,zt=j.y-at.y,Mt=D.x-j.x,C=D.y-j.y,T=ct*ct+zt*zt,B=ct*C-zt*Mt;if(Math.abs(B)>Number.EPSILON){const Z=Math.sqrt(T),Q=Math.sqrt(Mt*Mt+C*C),$=at.x-zt/Z,At=at.y+ct/Z,ft=D.x-C/Q,St=D.y+Mt/Q,jt=((ft-$)*C-(St-At)*Mt)/(ct*C-zt*Mt);Lt=$+ct*jt-j.x,et=At+zt*jt-j.y;const st=Lt*Lt+et*et;if(st<=2)return new tt(Lt,et);Tt=Math.sqrt(st/2)}else{let Z=!1;ct>Number.EPSILON?Mt>Number.EPSILON&&(Z=!0):ct<-Number.EPSILON?Mt<-Number.EPSILON&&(Z=!0):Math.sign(zt)===Math.sign(C)&&(Z=!0),Z?(Lt=-zt,et=ct,Tt=Math.sqrt(T)):(Lt=ct,et=zt,Tt=Math.sqrt(T/2))}return new tt(Lt/Tt,et/Tt)}const rt=[];for(let j=0,at=X.length,D=at-1,Lt=j+1;j<at;j++,D++,Lt++)D===at&&(D=0),Lt===at&&(Lt=0),rt[j]=k(X[j],X[D],X[Lt]);const dt=[];let _t,Ot=rt.concat();for(let j=0,at=L.length;j<at;j++){const D=L[j];_t=[];for(let Lt=0,et=D.length,Tt=et-1,ct=Lt+1;Lt<et;Lt++,Tt++,ct++)Tt===et&&(Tt=0),ct===et&&(ct=0),_t[Lt]=k(D[Lt],D[Tt],D[ct]);dt.push(_t),Ot=Ot.concat(_t)}for(let j=0;j<m;j++){const at=j/m,D=f*Math.cos(at*Math.PI/2),Lt=g*Math.sin(at*Math.PI/2)+x;for(let et=0,Tt=X.length;et<Tt;et++){const ct=Y(X[et],rt[et],Lt);lt(ct.x,ct.y,-D)}for(let et=0,Tt=L.length;et<Tt;et++){const ct=L[et];_t=dt[et];for(let zt=0,Mt=ct.length;zt<Mt;zt++){const C=Y(ct[zt],_t[zt],Lt);lt(C.x,C.y,-D)}}}const Jt=g+x;for(let j=0;j<W;j++){const at=d?Y(M[j],Ot[j],Jt):M[j];_?(b.copy(P.normals[0]).multiplyScalar(at.x),A.copy(P.binormals[0]).multiplyScalar(at.y),R.copy(v[0]).add(b).add(A),lt(R.x,R.y,R.z)):lt(at.x,at.y,0)}for(let j=1;j<=h;j++)for(let at=0;at<W;at++){const D=d?Y(M[at],Ot[at],Jt):M[at];_?(b.copy(P.normals[j]).multiplyScalar(D.x),A.copy(P.binormals[j]).multiplyScalar(D.y),R.copy(v[j]).add(b).add(A),lt(R.x,R.y,R.z)):lt(D.x,D.y,u/h*j)}for(let j=m-1;j>=0;j--){const at=j/m,D=f*Math.cos(at*Math.PI/2),Lt=g*Math.sin(at*Math.PI/2)+x;for(let et=0,Tt=X.length;et<Tt;et++){const ct=Y(X[et],rt[et],Lt);lt(ct.x,ct.y,u+D)}for(let et=0,Tt=L.length;et<Tt;et++){const ct=L[et];_t=dt[et];for(let zt=0,Mt=ct.length;zt<Mt;zt++){const C=Y(ct[zt],_t[zt],Lt);_?lt(C.x,C.y+v[h-1].y,v[h-1].x+D):lt(C.x,C.y,u+D)}}}V(),nt();function V(){const j=i.length/3;if(d){let at=0,D=W*at;for(let Lt=0;Lt<K;Lt++){const et=z[Lt];Ut(et[2]+D,et[1]+D,et[0]+D)}at=h+m*2,D=W*at;for(let Lt=0;Lt<K;Lt++){const et=z[Lt];Ut(et[0]+D,et[1]+D,et[2]+D)}}else{for(let at=0;at<K;at++){const D=z[at];Ut(D[2],D[1],D[0])}for(let at=0;at<K;at++){const D=z[at];Ut(D[0]+W*h,D[1]+W*h,D[2]+W*h)}}n.addGroup(j,i.length/3-j,0)}function nt(){const j=i.length/3;let at=0;yt(X,at),at+=X.length;for(let D=0,Lt=L.length;D<Lt;D++){const et=L[D];yt(et,at),at+=et.length}n.addGroup(j,i.length/3-j,1)}function yt(j,at){let D=j.length;for(;--D>=0;){const Lt=D;let et=D-1;et<0&&(et=j.length-1);for(let Tt=0,ct=h+m*2;Tt<ct;Tt++){const zt=W*Tt,Mt=W*(Tt+1),C=at+Lt+zt,T=at+et+zt,B=at+et+Mt,Z=at+Lt+Mt;Ht(C,T,B,Z)}}}function lt(j,at,D){l.push(j),l.push(at),l.push(D)}function Ut(j,at,D){kt(j),kt(at),kt(D);const Lt=i.length/3,et=S.generateTopUV(n,i,Lt-3,Lt-2,Lt-1);ne(et[0]),ne(et[1]),ne(et[2])}function Ht(j,at,D,Lt){kt(j),kt(at),kt(Lt),kt(at),kt(D),kt(Lt);const et=i.length/3,Tt=S.generateSideWallUV(n,i,et-6,et-3,et-2,et-1);ne(Tt[0]),ne(Tt[1]),ne(Tt[3]),ne(Tt[1]),ne(Tt[2]),ne(Tt[3])}function kt(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function ne(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return og(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xo[i.type]().fromJSON(i)),new ko(n,t.options)}}const ag={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(d,1-g),new tt(x,1-p)]:[new tt(o,1-l),new tt(h,1-u),new tt(f,1-g),new tt(m,1-p)]}};function og(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Go extends Bo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Go(t.radius,t.detail)}}class Or extends fe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new I,g=new tt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const S=p+m,v=S,_=S+n+1,P=S+n+2,A=S+1;o.push(v,_,A),o.push(_,P,A)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ho extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const S=[],v=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(i+A*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+A*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const v=h[p][S+1],_=h[p][S],P=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(v,_,A),(p!==n-1||l<Math.PI)&&f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lg extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class se extends Qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ns extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class cg extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ma=new Wt,hc=new I,uc=new I;class Vo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class hg extends Vo{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=wr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class dc extends Ns{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fc=new Wt,gs=new I,Sa=new I;class ug extends Vo{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),i.makeTranslation(-gs.x,-gs.y,-gs.z),fc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc)}}class Mh extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ug}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dg extends Vo{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pc extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new dg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fg extends Ns{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class pg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=mc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function mc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);const Sh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mg=new Do(-1,1,1,-1,0,1);class gg extends fe{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const vg=new gg;class Wo{constructor(t){this._mesh=new mt(vg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class yh extends is{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gc extends is{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class xg extends is{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _g{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yh(Sh),this.copyPass.material.blending=Ln,this.clock=new pg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gc!==void 0&&(a instanceof gc?n=!0:a instanceof xg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mg extends is{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const Sg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Qi extends is{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new hn(r,a,{type:In});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new hn(r,a,{type:In});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Sg;this.highPassUniforms=Cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Sh;this.copyUniforms=Cs.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$e,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new $t,this.fsQuad=new Wo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Qi.BlurDirectionX=new tt(1,0);Qi.BlurDirectionY=new tt(0,1);const yg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tg extends is{constructor(){super();const t=yg;this.uniforms=Cs.clone(t.uniforms),this.material=new lg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===To?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ic&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const it=84,Ft=12,Ms=it*Ft,we=Ms+6,ce=9,dn=[{t:0,name:"PURSUIT",min:15,max:25},{t:15,name:"AGGRESSIVE",min:25,max:45},{t:30,name:"EXTREME",min:45,max:80},{t:60,name:"NIGHTMARE",min:80,max:120},{t:90,name:"CATASTROPHIC",min:120,max:150},{t:120,name:"IMPOSSIBLE",min:150,max:200}],vc=240,Ds={SEDAN:{r:2.1,mass:1,health:55,accel:11.5,top:41,turn:2.05,w:2.3,h:1.35,l:5},INTERCEPTOR:{r:2,mass:1,health:50,accel:14,top:48,turn:2.15,w:2.3,h:1.15,l:5.2},SUV:{r:2.4,mass:1.8,health:115,accel:9,top:36,turn:1.75,w:2.7,h:1.9,l:5.6},SUPER:{r:2,mass:1,health:45,accel:16,top:56,turn:2.3,w:2.4,h:1,l:5},TRUCK:{r:3,mass:3.2,health:210,accel:7.5,top:32,turn:1.45,w:3.2,h:2.6,l:8}},Eg={SEDAN:130,INTERCEPTOR:45,SUV:42,SUPER:20,TRUCK:12},Fe={accel:12,nitroAccel:20,brake:26,reverseAccel:8,drag:.004,nitroDrag:.00372,rolling:1.2,grip:7.5,driftGrip:1.35,driftHoldGrip:2.4,driftEnter:4,driftScrub:.3,kickGain:.25,powerSlideGrip:.5,powerSlideGain:2.8,gripBreakRate:10,gripRecoverRate:3.4,driftYawBoost:.7,driftNitroRate:3.2,offroadGrip:3.2,r:2.15,health:100,nitroMax:100,nitroDrain:24,nitroRegen:7.5,nearMissNitro:12,wreckNitro:22},Ss=["CHASE","HOOD","CINEMATIC","TOP"],xc={CHASE:{dist:9,height:3.6,look:7,fov:64,shakeMul:1},HOOD:{dist:-.5,height:1.5,look:12,fov:72,shakeMul:1.25},CINEMATIC:{dist:13,height:2.2,look:9,fov:58,shakeMul:1.1},TOP:{dist:2,height:16,look:2,fov:55,shakeMul:.6}},ya={quality:2,adaptive:!0,density:200,shake:70,reducedFlash:!1,musicVol:80,sfxVol:90,engineVol:75,minimap:!0,showFps:!1},wg=[{scale:.62,bloom:!1,particles:.4,streaks:!1,shadows:!1},{scale:.8,bloom:!0,particles:.6,streaks:!0,shadows:!0},{scale:1,bloom:!0,particles:1,streaks:!0,shadows:!0},{scale:1,bloom:!0,particles:1.3,streaks:!0,shadows:!0}],_c=2,bg=20,Ag=4,Cg=6.5,Mc=3,Rg=9,fn={sideOffset:2.55,alignWindow:1.35,executeSpeedBoost:2.5,playerSpinTime:1.15,playerYawKick:.85,counterAssist:.65},Us={knockMul:1.55,burstTime:1.6},bs={damage:14,shredTime:9,gripMul:.52,topMul:.66,life:26},$n={ringStart:16,ringMin:7.5,triggerSpeed:10.5,escapeSpeed:13,units:8,slowSpeed:16.5},Pg={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uDrift:{value:0},uAmount:{value:1}},vertexShader:`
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
    }`};class Lg{constructor(t){w(this,"renderer");w(this,"scene");w(this,"camera");w(this,"composer");w(this,"bloom");w(this,"grade");w(this,"renderScale",1);w(this,"targetScale",1);w(this,"adaptiveOn",!0);w(this,"bloomOn",!0);w(this,"w",1);w(this,"h",1);this.renderer=new w0({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ge,this.renderer.toneMapping=To,this.renderer.toneMappingExposure=1.22,this.scene=new oh,this.scene.background=new It(263434),this.scene.fog=new No(658719,.0042),this.camera=new We(64,1,.3,2200),this.camera.position.set(0,6,-12);const e=new cg(1713220,395280,1.75);this.scene.add(e);const n=new fg(1843760,1.05);this.scene.add(n);const i=new pc(4019360,1.05);i.position.set(80,160,60),this.scene.add(i);const r=new pc(2373214,.5);r.position.set(-70,40,-90),this.scene.add(r),this.composer=new _g(this.renderer),this.composer.addPass(new Mg(this.scene,this.camera)),this.bloom=new Qi(new tt(1,1),.9,.55,.55),this.composer.addPass(this.bloom),this.composer.addPass(new Tg),this.grade=new yh(Pg),this.grade.renderToScreen=!0,this.composer.addPass(this.grade)}setQuality(t){const e=wg[Math.max(0,Math.min(3,t))];this.targetScale=e.scale,this.renderScale=e.scale,this.bloomOn=e.bloom,this.bloom.enabled=e.bloom,this.bloom.strength=t===0?0:t===1?.85:t===2?1.05:1.2,this.bloom.radius=t===3?.65:.55;const n=t===0?.7:t===3?1:.85;this.grade.uniforms.uAmount.value=n,this.resize(this.w,this.h)}setAdaptive(t){this.adaptiveOn=t,t||(this.renderScale=this.targetScale,this.resize(this.w,this.h))}resize(t,e){this.w=t,this.h=e;const n=Math.min(window.devicePixelRatio||1,2),i=Math.max(320,Math.floor(t*n*this.renderScale)),r=Math.max(240,Math.floor(e*n*this.renderScale));this.renderer.setSize(i,r,!1),this.composer.setPixelRatio(1),this.composer.setSize(i,r),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}autoScale(t){return this.adaptiveOn?t>20&&this.renderScale>.55?(this.renderScale=Math.max(.55,this.renderScale-.08),this.resize(this.w,this.h),"down"):t<13.5&&this.renderScale<this.targetScale?(this.renderScale=Math.min(this.targetScale,this.renderScale+.04),this.resize(this.w,this.h),"up"):null:null}setPostFX(t,e,n){const i=this.grade.uniforms;i.uTime.value=t,i.uSpeed.value=e,i.uDrift.value=n}render(){this.composer.render()}}function So(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new fe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Sc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);const g=Sc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Sc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ge(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const Ta=Math.PI*2;function Nt(s,t,e){return s<t?t:s>e?e:s}function be(s){return Nt(s,0,1)}function Ig(s,t,e){return s+(t-s)*e}function Bi(s,t,e,n){return Ig(s,t,1-Math.exp(-e*n))}function ut(s,t){return s+Math.random()*(t-s)}function Le(s,t){return Math.floor(ut(s,t+1))}function Ea(s){return s[Math.floor(Math.random()*s.length)]}function ye(s){return s=s%Ta,s>Math.PI&&(s-=Ta),s<-Math.PI&&(s+=Ta),s}function Dg(s,t,e,n){const i=s-e,r=t-n;return i*i+r*r}function de(s,t,e,n){return Math.sqrt(Dg(s,t,e,n))}function Xn(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Ze(s,t){return Math.atan2(s,t)}function Cn(s){s<0&&(s=0);const t=Math.floor(s/60),e=s-t*60;return t>0?`${t}:${e<10?"0":""}${e.toFixed(2)}`:e.toFixed(2)}class Ir{constructor(t){w(this,"cell");w(this,"cells",new Map);this.cell=t}key(t,e){return(t+4096)*8192+(e+4096)}clear(){this.cells.clear()}insert(t,e){const n=this.cell,i=Math.floor((t.x-e)/n),r=Math.floor((t.x+e)/n),a=Math.floor((t.z-e)/n),o=Math.floor((t.z+e)/n);for(let l=i;l<=r;l++)for(let c=a;c<=o;c++){const h=this.key(l,c);let u=this.cells.get(h);u||(u=[],this.cells.set(h,u)),u.push(t)}}query(t,e,n,i){i.length=0;const r=this.cell,a=Math.floor((t-n)/r),o=Math.floor((t+n)/r),l=Math.floor((e-n)/r),c=Math.floor((e+n)/r);for(let h=a;h<=o;h++)for(let u=l;u<=c;u++){const d=this.cells.get(this.key(h,u));if(d)for(let f=0;f<d.length;f++){const g=d[f];i.indexOf(g)===-1&&i.push(g)}}return i}}class Ug{constructor(){w(this,"n",Ft*2+1);w(this,"half",Ft);w(this,"rand",Math.random)}nodeX(t){return(t%this.n-this.half)*it}nodeZ(t){return(Math.floor(t/this.n)-this.half)*it}nodeIdx(t,e){const n=Math.max(-this.half,Math.min(this.half,t)),i=Math.max(-this.half,Math.min(this.half,e));return(n+this.half)*this.n+(i+this.half)}nearestNode(t,e){return this.nodeIdx(Math.round(t/it),Math.round(e/it))}nextHop(t,e,n){const i=t%this.n-this.half,r=Math.floor(t/this.n)-this.half,a=Math.round(e/it),o=Math.round(n/it);if(i===a&&r===o)return null;let l=null,c=1/0;const h=[[i+1,r],[i-1,r],[i,r+1],[i,r-1]];for(let u=0;u<4;u++){const d=Math.max(-this.half,Math.min(this.half,h[u][0])),f=Math.max(-this.half,Math.min(this.half,h[u][1]));if(d===i&&f===r)continue;const g=d*it,x=f*it,m=(Math.abs(d-a)+Math.abs(f-o))*it,p=Math.hypot(g-e,x-n)*.15,S=this.rand()*6,v=m+p+S;v<c&&(c=v,l={x:g,z:x})}return l}randomNode(){return Math.floor(this.rand()*this.n*this.n)}nodeNear(t,e,n,i){for(let r=0;r<40;r++){const a=this.randomNode(),o=Math.hypot(this.nodeX(a)-t,this.nodeZ(a)-e);if(o>=n&&o<=i)return a}return null}isOnRoad(t,e){const n=Math.round(t/it),i=Math.round(e/it),r=Math.abs(t-n*it),a=Math.abs(e-i*it);return r<=ce+1.5||a<=ce+1.5}snap(t,e){const n=Math.round(t/it),i=Math.round(e/it),r=Math.abs(t-n*it),a=Math.abs(e-i*it);return r<a?{x:n*it,z:e}:{x:t,z:i*it}}roadHeadingAt(t,e){const n=Math.round(t/it),i=Math.round(e/it),r=Math.abs(t-n*it);return Math.abs(e-i*it)<r?Math.PI/2:0}}class Ng{constructor(){w(this,"group",new Zn);w(this,"graph",new Ug);w(this,"ramps",[]);w(this,"barriers",[]);w(this,"staticHash");w(this,"barrierHash");w(this,"buildings",[]);w(this,"billboardMats",[]);w(this,"archMats",[]);w(this,"sunMat");w(this,"tunnelLights",[]);w(this,"rainMat");w(this,"rainMesh");w(this,"beaconMesh",null);w(this,"qOut",[]);w(this,"bOut",[]);this.staticHash=new Ir(48),this.barrierHash=new Ir(24)}build(t,e){t.add(this.group),this.buildEnvironment(t,e),this.buildSky(),this.buildGround(),this.buildRoadMarkings();const n=this.buildBuildings();this.buildSidewalks(),this.buildStreetlights(),this.buildShopSigns(n),this.buildRooftops(n),this.buildParkedCars(),this.buildPerimeter(),this.buildTunnels(),this.buildExpressway(),this.buildArches(),this.buildRamps(),this.buildBarriers(),this.buildRain()}buildEnvironment(t,e){const n=new oh,i=new tn(40,8),r=(c,h,u,d,f,g)=>{const x=new mt(i,new $t({color:c}));x.position.set(h,u,d),x.rotation.y=f,x.scale.setScalar(g),n.add(x)},a=new mt(new Rs(26,32),new $t({color:16726998}));a.position.set(0,26,-120),n.add(a),r(57584,0,34,-90,0,3.2),r(57584,-60,18,-40,.6,2.6),r(16722902,55,22,-20,-.8,2.4),r(11816191,-45,14,60,Math.PI/2,2.2),r(2873087,45,10,70,-Math.PI/2,2),r(3145786,-45,20,0,Math.PI/2,2.5),r(1706502,45,12,0,-Math.PI/2,2),r(2060,0,-20,40,Math.PI,4),r(665648,0,4,110,Math.PI,5);const o=new po(e),l=o.fromScene(n,.04).texture;t.environment=l,o.dispose()}buildSky(){const t=new mt(new Ho(1700,24,16),new Ae({side:He,depthWrite:!1,fog:!1,vertexShader:`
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
          }`}));t.frustumCulled=!1,this.group.add(t),this.sunMat=new $t({color:16722902,fog:!1,transparent:!0,opacity:.85});const e=new Zn,n=new mt(new Or(120,132,64),this.sunMat),i=new mt(new Rs(118,48),new $t({color:5573192,fog:!1,transparent:!0,opacity:.55}));e.add(n,i),e.position.set(-260,110,-1400),e.lookAt(0,60,0),this.group.add(e);const r=700,a=new Float32Array(r*3);for(let c=0;c<r;c++){const h=ut(0,Math.PI*2),u=ut(.25,.95),d=Math.sqrt(1-u*u);a[c*3]=Math.cos(h)*d*1600,a[c*3+1]=u*1600,a[c*3+2]=Math.sin(h)*d*1600}const o=new fe;o.setAttribute("position",new ge(a,3));const l=new vo(o,new uh({color:10475775,size:1.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8}));l.frustumCulled=!1,this.group.add(l)}buildGround(){const t=new mt(new tn(we*2+40,we*2+40),new se({color:856345,metalness:.82,roughness:.13,envMapIntensity:1.45}));t.rotation.x=-Math.PI/2,t.receiveShadow=!1,this.group.add(t)}buildRoadMarkings(){const t=[],e=[],n=[0,1,1],i=[.05,.38,.45],r=[.55,.1,.48],a=[.6,.75,.8],o=(u,d,f,g,x,m)=>{const p=m?g/2:f/2,S=m?f/2:g/2,v=.045;t.push(u-p,v,d-S,u+p,v,d-S,u+p,v,d+S,u-p,v,d-S,u+p,v,d+S,u-p,v,d+S);for(let _=0;_<6;_++)e.push(x[0],x[1],x[2])},l=it-ce*2-2;for(let u=-Ft;u<=Ft;u++)for(let d=-Ft;d<Ft;d++){const f=(d+.5)*it;for(let g=-3;g<=3;g++)o(u*it+g*9.5,f,.55,4.2,n,!0);o(u*it,f+ce-.7,.38,l,r,!0),o(u*it,f-ce+.7,.38,l,r,!0);for(let g=-3;g<=3;g++)o(u*it,f+g*9.5,.55,4.2,n,!1);o(u*it+ce-.7,f,.38,l,r,!1),o(u*it-ce+.7,f,.38,l,r,!1);for(let g=-2;g<=2;g++)o(u*it+g*2.4,f+ce+1.6,.7,2.6,i,!0),o(u*it+g*2.4,f-ce-1.6,.7,2.6,i,!0),o(u*it+ce+1.6,f+g*2.4,2.6,.7,i,!1),o(u*it-ce-1.6,f+g*2.4,2.6,.7,i,!1)}for(let u=-Ft;u<=Ft;u++)for(let d=-Ft;d<=Ft;d++){const f=u*it,g=d*it;o(f,g,ce*2+3,ce*2+3,[.008,.02,.028],!0)}for(let u=0;u<140;u++){const d=Le(-Ft,Ft),f=Le(-Ft,Ft-1);Math.random()<.5?o(d*it,(f+.5)*it,.55,5,a,!0):o((f+.5)*it,d*it,5,.55,a,!1)}const c=new fe;c.setAttribute("position",new ee(t,3)),c.setAttribute("color",new ee(e,3));const h=new mt(c,new $t({vertexColors:!0,side:Xe}));h.frustumCulled=!1,this.group.add(h)}addBuildingBox(t,e,n,i,r,a){this.buildings.push({x:t,z:e,w:n,d:i,h:r});const o=Math.hypot(n,i)/2;this.staticHash.insert({x:t,z:e,aabb:{minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2}},o)}buildBuildings(){const t=new Wt,e=new Ie,n=new I,i=new I,r=new It,a=[];for(let S=-Ft;S<Ft;S++)for(let v=-Ft;v<Ft;v++){const _=(S+.5)*it,P=(v+.5)*it,A=Math.hypot(_,P),b=A<300?0:A<620?1:2;if(Xn(S*57+v*131+7)<.07)continue;const y=(it-ce*2)/2-3;if(Xn(S*31+v*17+3)<.62){const M=ut(20,y*2-6),L=ut(20,y*2-6),U=b===0?ut(42,128):b===1?ut(24,62):ut(12,34);a.push({x:_,z:P,w:M,d:L,h:U,district:b})}else{const M=[[-1,-1],[1,-1],[-1,1],[1,1]],L=Le(2,4);for(let U=0;U<L;U++){const[z,X]=M[U],Y=ut(11,22),W=ut(11,22),K=b===0?ut(22,66):b===1?ut(16,44):ut(10,26),k=_+z*(Y/2+ut(4,10)),rt=P+X*(W/2+ut(4,10));a.push({x:k,z:rt,w:Y,d:W,h:K,district:b})}}}for(;a.length>1400;)a.splice(Math.floor(Math.random()*a.length),1);const o=new bt(1,1,1),l=new se({color:16777215,metalness:.55,roughness:.38,envMapIntensity:.55}),c=new _e(o,l,a.length);c.frustumCulled=!1;const h=[],u=[],d=new tn(1,1),f=new $t({color:16777215}),g=[];for(let S=0;S<a.length;S++){const v=a[S];this.addBuildingBox(v.x,v.z,v.w,v.d,v.h,v.district),n.set(v.x,v.h/2,v.z),i.set(v.w,v.h,v.d),e.identity(),t.compose(n,e,i),c.setMatrixAt(S,t);const _=.5+Xn(S*3.7)*.5;v.district===0?r.setRGB(.055*_,.07*_,.125*_):v.district===1?r.setRGB(.068*_,.055*_,.105*_):r.setRGB(.07*_,.065*_,.09*_),c.setColorAt(S,r);const P=v.w/2,A=v.d/2;v.h/2;const b=v.x-P,R=v.x+P,y=v.z-A,M=v.z+A,L=0,U=v.h,z=[[b,L,y,R,L,y],[R,L,y,R,L,M],[R,L,M,b,L,M],[b,L,M,b,L,y],[b,U,y,R,U,y],[R,U,y,R,U,M],[R,U,M,b,U,M],[b,U,M,b,U,y],[b,L,y,b,U,y],[R,L,y,R,U,y],[R,L,M,R,U,M],[b,L,M,b,U,M]];let X,Y,W;const K=(.35+Xn(S*9.1)*.65)*(v.district===0?.9:v.district===1?.6:.35);v.district===0?(X=0*K,Y=.9*K,W=1*K):v.district===1?(X=.62*K,Y=.22*K,W=1*K):(X=.14*K,Y=.34*K,W=1*K);for(const k of z){h.push(k[0],k[1],k[2],k[3],k[4],k[5]);for(let rt=0;rt<2;rt++)u.push(X,Y,W)}if(v.h>22&&Xn(S*5.3)<.75){const k=Math.floor((v.h-10)/5),rt=[{ry:0,ox:0,oz:v.d/2+.14},{ry:Math.PI,ox:0,oz:-v.d/2-.14},{ry:Math.PI/2,ox:v.w/2+.14,oz:0},{ry:-Math.PI/2,ox:-v.w/2-.14,oz:0}],dt=Le(0,3),_t=[rt[dt],rt[(dt+2)%4]];for(const Ot of _t)for(let Jt=0;Jt<k;Jt++){if(Xn(S*13.7+Jt)<.42)continue;const V=8+Jt*5,nt=Math.min(v.w,v.d)*ut(.4,.8),yt=Xn(S*7.9+Jt*2.1),lt=yt<.55?new It(.05,.28,.34):yt<.85?new It(.22,.07,.26):new It(.3,.24,.06);g.push({x:v.x+Ot.ox,y:V,z:v.z+Ot.oz,w:nt,ry:Ot.ry,c:lt})}}}c.instanceMatrix.needsUpdate=!0,this.group.add(c);const x=new fe;x.setAttribute("position",new ee(h,3)),x.setAttribute("color",new ee(u,3));const m=new nc(x,new hh({vertexColors:!0}));m.frustumCulled=!1,this.group.add(m);const p=new _e(d,f,g.length);for(let S=0;S<g.length;S++){const v=g[S];n.set(v.x,v.y,v.z),e.setFromAxisAngle(new I(0,1,0),v.ry),i.set(v.w,.5,1),t.compose(n,e,i),p.setMatrixAt(S,t),p.setColorAt(S,v.c)}return p.instanceMatrix.needsUpdate=!0,p.frustumCulled=!1,this.group.add(p),this.buildBillboards(a),a}buildBillboards(t){const e=["NO ESCAPE","HEAT INFINITY","RUN.","SECTOR 7","NO WAY OUT","DRIVE OR DIE"],n=["#00f0ff","#ff2bd6","#ffb02b","#b44cff"],i=[];for(let a=0;a<e.length;a++){const o=document.createElement("canvas");o.width=512,o.height=128;const l=o.getContext("2d");l.fillStyle="#030408",l.fillRect(0,0,512,128),l.strokeStyle=n[a%n.length],l.lineWidth=6,l.strokeRect(4,4,504,120),l.font="900 64px Orbitron, Arial Black, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=n[a%n.length],l.shadowColor=n[a%n.length],l.shadowBlur=24,l.fillText(e[a],256,66);const c=new ys(o);c.colorSpace=Ge,i.push(c)}t.filter(a=>a.h>40).sort(()=>Math.random()-.5).slice(0,18).forEach((a,o)=>{const l=new $t({map:i[o%i.length],transparent:!0,opacity:.95});this.billboardMats.push(l);const c=new mt(new tn(16,4),l),h=Le(0,3);h===0?c.position.set(a.x,a.h*.72,a.z+a.d/2+.3):h===1?(c.position.set(a.x,a.h*.72,a.z-a.d/2-.3),c.rotation.y=Math.PI):h===2?(c.position.set(a.x+a.w/2+.3,a.h*.72,a.z),c.rotation.y=Math.PI/2):(c.position.set(a.x-a.w/2-.3,a.h*.72,a.z),c.rotation.y=-Math.PI/2),this.group.add(c)})}buildSidewalks(){const t=[],e=(m,p,S,v,_)=>{t.push(m,_,p,S,_,p,S,_,v,m,_,p,S,_,v,m,_,v)};for(let m=-Ft;m<=Ft;m++){const p=m*it;for(const S of[-1,1])e(-Ms,p+S*(ce+.02),Ms,p+S*(ce+3.4),.024);for(const S of[-1,1])e(p+S*(ce+.02),-Ms,p+S*(ce+3.4),Ms,.031)}const i=new fe;i.setAttribute("position",new ee(t,3)),i.computeVertexNormals();const r=new mt(i,new se({color:1053727,metalness:.3,roughness:.55,envMapIntensity:.6}));r.frustumCulled=!1,this.group.add(r);const a=it-ce*2-2,o=new bt(.42,.3,a),l=new se({color:1844278,metalness:.3,roughness:.55}),c=(Ft*2+1)*(Ft*2)*2*2,h=new _e(o,l,c),u=new Wt,d=new Ie,f=new I,g=new I(1,1,1);let x=0;for(let m=-Ft;m<=Ft;m++)for(let p=-Ft;p<Ft;p++){const S=(p+.5)*it;for(const v of[-1,1])f.set(S,.15,m*it+v*(ce+.21)),d.setFromAxisAngle(new I(0,1,0),Math.PI/2),u.compose(f,d,g),h.setMatrixAt(x++,u),f.set(m*it+v*(ce+.21),.15,S),d.setFromAxisAngle(new I(0,1,0),0),u.compose(f,d,g),h.setMatrixAt(x++,u)}h.count=x,h.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,this.group.add(h)}buildStreetlights(){const t=[];for(let S=-6;S<=6;S++)for(let v=-Ft;v<Ft;v++){const _=(v+.5)*it+ut(-5,5),P=v%2===0?1:-1;Math.hypot(_,S*it)<660&&t.push({x:_,z:S*it+P*(ce+1.5),rot:P>0?0:Math.PI}),Math.hypot(S*it,_)<660&&t.push({x:S*it+P*(ce+1.5),z:_,rot:P>0?Math.PI/2:-Math.PI/2})}if(t.length===0)return;const n=new mn(.13,.2,5.4,6);n.translate(0,2.7,0);const i=new bt(.16,.12,2);i.translate(0,5.32,-1);const r=So([n,i]),a=new se({color:5925008,metalness:.7,roughness:.35,envMapIntensity:1.2}),o=new _e(r,a,t.length),l=new bt(.55,.14,.3),c=new _e(l,new $t({color:16777215}),t.length),h=this.radialTexture("rgba(190,225,255,0.5)","rgba(120,180,255,0)"),u=new tn(6.4,6.4);u.rotateX(-Math.PI/2);const d=new _e(u,new $t({map:h,transparent:!0,opacity:.55,blending:$e,depthWrite:!1}),t.length),f=new Wt,g=new Ie,x=new I,m=new I(1,1,1),p=new It;for(let S=0;S<t.length;S++){const v=t[S];g.setFromAxisAngle(new I(0,1,0),v.rot),x.set(v.x,0,v.z),f.compose(x,g,m),o.setMatrixAt(S,f);const _=v.x+Math.sin(v.rot+Math.PI)*1.85,P=v.z+Math.cos(v.rot+Math.PI)*1.85;f.compose(x.set(_,5.28,P),g.identity(),m),c.setMatrixAt(S,f),d.setMatrixAt(S,f.compose(x.set(_,.045,P),g.identity(),m));const A=Math.random()<.5;c.setColorAt(S,p.setRGB(A?2.2:1.1,A?1.9:2,A?1.4:2.6)),d.setColorAt(S,p.setRGB(A?.7:.25,A?.62:.65,A?.5:1))}o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0;for(const S of[d])S.renderOrder=1;for(const S of[o,c,d])S.frustumCulled=!1,this.group.add(S)}radialTexture(t,e){const n=document.createElement("canvas");n.width=n.height=64;const i=n.getContext("2d"),r=i.createRadialGradient(32,32,2,32,32,31);return r.addColorStop(0,t),r.addColorStop(1,e),i.fillStyle=r,i.fillRect(0,0,64,64),new ys(n)}buildShopSigns(t){const e=t.filter(g=>g.h>13&&g.h<90&&Math.hypot(g.x,g.z)<680&&Math.random()<.16);if(e.length===0)return;const n=document.createElement("canvas");n.width=128,n.height=64;const i=n.getContext("2d");i.fillStyle="#05070c",i.fillRect(0,0,128,64),i.strokeStyle="#ffffff",i.lineWidth=5,i.strokeRect(6,6,116,52),i.fillStyle="#ffffff";for(let g=0;g<3;g++){const x=16+Math.random()*80;i.fillRect(x,16+g*14,20+Math.random()*60,6)}i.fillRect(14,46,100,4);const r=new ys(n);r.colorSpace=Ge;const a=new tn(3.4,1.5),o=new _e(a,new $t({map:r,transparent:!0,opacity:.96,side:Xe}),e.length),l=new Wt,c=new Ie,h=new I,u=new I(1,1,1),d=new It,f=[[.2,1.5,1.7],[1.7,.25,1.2],[1,.5,1.8],[1.8,1.2,.3]];for(let g=0;g<e.length;g++){const x=e[g],m=Le(0,3);let p=x.x,S=x.z,v=0;const _=ut(4.5,14);m===0?(S+=x.d/2+.16,v=0):m===1?(S-=x.d/2+.16,v=Math.PI):m===2?(p+=x.w/2+.16,v=Math.PI/2):(p-=x.w/2+.16,v=-Math.PI/2),c.setFromAxisAngle(new I(0,1,0),v),h.set(p,_,S),l.compose(h,c,u),o.setMatrixAt(g,l);const P=f[Le(0,3)];o.setColorAt(g,d.setRGB(P[0],P[1],P[2]))}o.instanceMatrix.needsUpdate=!0,o.frustumCulled=!1,this.group.add(o)}buildRooftops(t){const e=t.filter(r=>r.h>52);if(e.length>0){const r=new bt(.42,.55,.42);this.beaconMesh=new _e(r,new $t({color:new It(2.4,.2,.3)}),e.length);const a=new Wt,o=new I,l=new Ie,c=new I(1,1,1);for(let h=0;h<e.length;h++){const u=e[h];o.set(u.x+ut(-u.w/4,u.w/4),u.h+.3,u.z+ut(-u.d/4,u.d/4)),a.compose(o,l,c),this.beaconMesh.setMatrixAt(h,a)}this.beaconMesh.instanceMatrix.needsUpdate=!0,this.beaconMesh.frustumCulled=!1,this.group.add(this.beaconMesh)}const n=t.filter(r=>r.h>18),i=Math.min(900,n.length*2);if(i>0){const r=new bt(1.7,.85,1.15),a=new _e(r,new se({color:724502,metalness:.4,roughness:.7}),i),o=new Wt,l=new I,c=new Ie,h=new I(1,1,1);for(let u=0;u<i;u++){const d=n[u%n.length];l.set(d.x+ut(-d.w/3,d.w/3),d.h+.42,d.z+ut(-d.d/3,d.d/3)),o.compose(l,c,h),a.setMatrixAt(u,o)}a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,this.group.add(a)}}buildParkedCars(){const e=new bt(1.9,1,4.4);e.translate(0,.62,0);const n=new bt(1.7,.62,2.2);n.translate(0,1.42,-.2);const i=new se({color:16777215,metalness:.55,roughness:.4,envMapIntensity:.8}),r=new _e(e,i,120),a=new _e(n,new se({color:658964,metalness:.2,roughness:.25,envMapIntensity:1.2}),120),o=new Wt,l=new Ie,c=new I,h=new I(1,1,1),u=new It;let d=0;for(let f=0;f<120*3&&d<120;f++){const g=Le(-Ft,Ft),m=(Le(-Ft,Ft-1)+.5)*it+ut(-24,24),p=Math.random()<.5?1:-1,S=Math.random()<.5;let v,_,P;if(S?(v=m,_=g*it+p*(ce-1.9),P=Math.PI/2):(v=g*it+p*(ce-1.9),_=m,P=0),Math.hypot(v,_)>700||Math.abs(v)<30&&Math.abs(_)<30)continue;l.setFromAxisAngle(new I(0,1,0),P),c.set(v,0,_),o.compose(c,l,h),r.setMatrixAt(d,o),a.setMatrixAt(d,o);const A=ut(.5,1),b=Math.random();b<.4?u.setRGB(.09*A,.12*A,.19*A):b<.7?u.setRGB(.16*A,.1*A,.14*A):u.setRGB(.1*A,.16*A,.15*A),r.setColorAt(d,u),this.staticHash.insert({x:v,z:_,aabb:{minX:v-(S?1.1:2.3),maxX:v+(S?1.1:2.3),minZ:_-(S?2.3:1.1),maxZ:_+(S?2.3:1.1)}},2.6),d++}r.count=a.count=d,r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0;for(const f of[r,a])f.frustumCulled=!1,this.group.add(f)}buildPerimeter(){const e=new se({color:329485,metalness:.6,roughness:.5}),n=new $t({color:16722762}),i=(r,a,o,l)=>{const c=new mt(new bt(o,14,l),e);c.position.set(r,14/2,a),this.group.add(c);const h=new mt(new bt(o===6?.2:o,.28,l===6?.2:l),n);h.position.set(r,14-.4,a),this.group.add(h),this.staticHash.insert({x:r,z:a,aabb:{minX:r-o/2,maxX:r+o/2,minZ:a-l/2,maxZ:a+l/2}},Math.hypot(o,l)/2)};i(0,we,we*2,6),i(0,-we,we*2,6),i(we,0,6,we*2),i(-we,0,6,we*2)}buildTunnels(){const t=[{x:2.5*it,z:-5*it},{x:-6.5*it,z:7*it}],e=new se({color:263691,metalness:.7,roughness:.4}),n=new $t({color:51455});for(const i of t){const r=it,a=21,o=8;for(const c of[-1,1]){const h=new mt(new bt(r,o,1.6),e);h.position.set(i.x,o/2,i.z+c*(a/2)),this.group.add(h),this.staticHash.insert({x:h.position.x,z:h.position.z,aabb:{minX:i.x-r/2,maxX:i.x+r/2,minZ:i.z+c*a/2-.8,maxZ:i.z+c*a/2+.8}},r/2);const u=new mt(new bt(r*.92,.22,.12),n);u.position.set(i.x,4.6,i.z+c*(a/2-.9)),this.group.add(u)}const l=new mt(new bt(r,1.4,a+2),e);l.position.set(i.x,o+.7,i.z),this.group.add(l);for(const c of[-1,1]){const h=new mt(new bt(1.2,o+2,a+2),new se({color:461330,metalness:.6,roughness:.5}));h.position.set(i.x+c*(r/2),(o+2)/2,i.z),this.group.add(h);const u=new mt(new bt(.24,.3,a),new $t({color:c<0?16722762:61695}));u.position.set(i.x+c*(r/2+.1),o,i.z),this.group.add(u)}for(const c of[-.3,.3]){const h=new Mh(47328,40,46,1.8);h.position.set(i.x+c*r,5.6,i.z),this.group.add(h),this.tunnelLights.push(h)}}}buildExpressway(){const t=7*it,e=new se({color:329485,metalness:.65,roughness:.45}),n=new $t({color:16722902}),i=new mt(new bt(840,1.6,18),e);i.position.set(0,10.2,t),this.group.add(i);for(const o of[-1,1]){const l=new mt(new bt(840,.25,.22),n);l.position.set(0,11.1,t+o*9),this.group.add(l)}const r=new se({color:263691,metalness:.5,roughness:.6});for(let o=-400;o<=400;o+=56)for(const l of[-1,1]){const c=new mt(new bt(2.4,10.2,2.4),r);c.position.set(o,5.1,t+l*10.6),this.group.add(c),this.staticHash.insert({x:o,z:t+l*10.6,aabb:{minX:o-1.4,maxX:o+1.4,minZ:t+l*10.6-1.4,maxZ:t+l*10.6+1.4}},3)}const a=new $t({color:61695});for(let o=-400;o<=400;o+=112){const l=new mt(new bt(.3,3,.3),a);l.position.set(o,8.6,t),this.group.add(l)}}buildArches(){const t=new $t({color:61695}),e=new $t({color:16722902}),n=new se({color:329485,metalness:.6,roughness:.5}),i=[];for(let r=0;r<9;r++){const a=Le(-Ft+2,Ft-2),o=Le(-Ft+2,Ft-2);i.push([a*it,o*it])}for(let r=0;r<i.length;r++){const[a,o]=i[r],l=r%2===0,c=r%3===0?e:t;this.archMats.push(c);const h=ce+2.4,u=(f,g)=>{const x=new mt(new bt(1.1,9,1.1),n);x.position.set(f,4.5,g),this.group.add(x),this.staticHash.insert({x:f,z:g,aabb:{minX:f-.8,maxX:f+.8,minZ:g-.8,maxZ:g+.8}},2);const m=new mt(new bt(.4,1.4,.4),c);m.position.set(f,9.4,g),this.group.add(m)},d=h*2+1;if(l){u(a,o-h),u(a,o+h);const f=new mt(new bt(.5,.5,d),c);f.position.set(a,9.2,o),this.group.add(f)}else{u(a-h,o),u(a+h,o);const f=new mt(new bt(d,.5,.5),c);f.position.set(a,9.2,o),this.group.add(f)}}}buildRamps(){const t=new se({color:658968,metalness:.7,roughness:.35,envMapIntensity:.6}),e=new $t({color:16756779}),n=new Set;for(let i=0;i<12;i++){const r=i%2===0,a=Le(-Ft,Ft),o=Le(-Ft,Ft-1),l=`${r?"x":"z"}${a}_${o}`;if(n.has(l))continue;n.add(l);const c=ut(.3,.7),h=17,u=7.5,d=3;let f,g,x,m;r?(f=(o+c)*it,g=a*it,x=1,m=0):(f=a*it,g=(o+c)*it,x=0,m=1);const p=f-x*h/2,S=g-m*h/2,v={x:p,z:S,dx:x,dz:m,len:h,w:u,h:d,minX:Math.min(p,p+x*h)-u/2*Math.abs(m)-(x?0:u/2)*0,maxX:0,minZ:0,maxZ:0},_=p+x*h,P=S+m*h;v.minX=Math.min(p,_)-(x?0:u/2),v.maxX=Math.max(p,_)+(x?0:u/2),v.minZ=Math.min(S,P)-(m?0:u/2),v.maxZ=Math.max(S,P)+(m?0:u/2),this.ramps.push(v);const A=new fe,b=u/2,R=[],y=(U,z,X)=>R.push(p+x*U+m*X,z,S+m*U+x*-X);y(0,0,-b),y(0,0,b),y(h,d,b),y(0,0,-b),y(h,d,b),y(h,d,-b),y(h,0,b),y(h,0,-b),y(h,d,-b),y(h,0,b),y(h,d,-b),y(h,d,b),y(0,0,-b),y(h,0,-b),y(h,d,-b),y(0,0,-b),y(h,d,-b),y(0,0,-b),y(0,0,b),y(h,d,b),y(h,0,b),y(0,0,b),y(h,d,b),y(0,0,b),A.setAttribute("position",new ee(R,3)),A.computeVertexNormals();const M=new mt(A,t);this.group.add(M);const L=new mt(new bt(x?h:.24,.16,x?.24:h),e);L.position.set(f+x*h/2,d+.06,g+m*h/2),this.group.add(L)}}buildBarriers(){const t=new bt(6.4,1,.5),e=new se({color:1316900,metalness:.4,roughness:.5,emissive:2759680,emissiveIntensity:.7}),n=new $t({color:16756779}),i=72,r=new _e(t,e,i),a=new _e(new bt(6,.16,.12),n,i),o=new Wt,l=new Ie,c=new I,h=new I(1,1,1);for(let u=0;u<i;u++){const d=u%2===0,f=Le(-Ft,Ft),g=Le(-Ft,Ft-1),x=ut(.35,.75),m=Math.random()<.5?1:-1;let p,S,v;d?(p=(g+x)*it,S=f*it+m*(ce-1.2),v=Math.PI/2):(p=f*it+m*(ce-1.2),S=(g+x)*it,v=0),l.setFromAxisAngle(new I(0,1,0),v),c.set(p,.5,S),o.compose(c,l,h),r.setMatrixAt(u,o),c.set(p,1.05,S),o.compose(c,l,h),a.setMatrixAt(u,o),this.barriers.push({active:!0,x:p,z:S,heading:v,idx:u}),this.barrierHash.insert(this.barriers[u],4)}r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,a.frustumCulled=!1,this.group.add(r,a),this.barrierMeshes=[r,a]}breakBarrier(t){t.active=!1;const e=this.barrierMeshes;if(e){const n=new Wt;n.makeScale(1e-4,1e-4,1e-4),n.setPosition(t.x,-50,t.z);for(const i of e)i.setMatrixAt(t.idx,n),i.instanceMatrix.needsUpdate=!0}}buildRain(){const i=new Float32Array(3720),r=new Float32Array(620*2),a=new Float32Array(620*2);for(let l=0;l<620;l++){const c=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*66,u=Math.cos(c)*h,d=Math.sin(c)*h,f=Math.random();for(let g=0;g<2;g++){const x=(l*2+g)*3;i[x]=u,i[x+1]=0,i[x+2]=d,r[l*2+g]=g,a[l*2+g]=f}}const o=new fe;o.setAttribute("position",new ge(i,3)),o.setAttribute("aEnd",new ge(r,1)),o.setAttribute("aSeed",new ge(a,1)),this.rainMat=new Ae({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0}},vertexShader:`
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
        }`}),this.rainMesh=new nc(o,this.rainMat),this.rainMesh.frustumCulled=!1,this.rainMesh.renderOrder=3,this.group.add(this.rainMesh)}resolveCircle(t,e,n,i){i.length=0,this.staticHash.query(t,e,n+1,this.qOut);for(let r=0;r<this.qOut.length&&i.length<4;r++){const a=this.qOut[r].aabb,o=Math.max(a.minX,Math.min(t,a.maxX)),l=Math.max(a.minZ,Math.min(e,a.maxZ));let c=t-o,h=e-l,u=Math.hypot(c,h);if(u>=n)continue;if(u<1e-6){const g=Math.min(t-a.minX,a.maxX-t),x=Math.min(e-a.minZ,a.maxZ-e);g<x?(c=t-a.minX<a.maxX-t?-1:1,h=0,u=.001):(c=0,h=e-a.minZ<a.maxZ-e?-1:1,u=.001)}const d=c/u,f=h/u;i.push({nx:d,nz:f,pen:n-u})}return i}sampleBarrier(t,e,n){this.barrierHash.query(t,e,n+3,this.bOut);for(let i=0;i<this.bOut.length;i++){const r=this.bOut[i];if(r.active&&Math.hypot(r.x-t,r.z-e)<n+2.5)return r}return null}groundHeightAt(t,e){for(let n=0;n<this.ramps.length;n++){const i=this.ramps[n];if(t<i.minX||t>i.maxX||e<i.minZ||e>i.maxZ)continue;const r=t-i.x,a=e-i.z,o=(r*i.dx+a*i.dz)/i.len;return Math.max(0,Math.min(1,o))*i.h}return 0}update(t,e,n=0,i=0){this.rainMesh.position.set(n,0,i),this.rainMat.uniforms.uTime.value=t,this.beaconMesh&&(this.beaconMesh.visible=t%1.5<.14);for(let a=0;a<this.billboardMats.length;a++)if(Xn(a)<.3){const o=.82+.18*Math.sin(t*(7+a)+a*3);this.billboardMats[a].opacity=o}const r=e?.85:.7+.3*Math.sin(t*2.1);for(const a of this.archMats)a.color.setScalar(0).offsetHSL(0,0,0);for(let a=0;a<this.archMats.length;a++){const o=a%3===0?[1,.17,.84]:[0,.94,1];this.archMats[a].color.setRGB(o[0]*r,o[1]*r,o[2]*r)}this.sunMat.opacity=.78+.1*Math.sin(t*.7);for(let a=0;a<this.tunnelLights.length;a++)this.tunnelLights[a].intensity=36+8*Math.sin(t*11+a*2.4)}}const qn=1400,Yn=700,ki=48,gr=10,vr=420,vs=64;class Fg{constructor(t){w(this,"scene");w(this,"rings",[]);w(this,"ringLife",[]);w(this,"ringMax",[]);w(this,"ringSize",[]);w(this,"ringHead",0);w(this,"boomLights",[]);w(this,"boomLife",[]);w(this,"boomHead",0);w(this,"sparkGeo");w(this,"sparkPos");w(this,"sparkCol");w(this,"sparkData",[]);w(this,"sparkCount",0);w(this,"sparkHead",0);w(this,"smokeGeo");w(this,"smokePos");w(this,"smokeCol");w(this,"smokeData",[]);w(this,"smokeCount",0);w(this,"smokeHead",0);w(this,"debrisMesh");w(this,"debrisData",[]);w(this,"debrisHead",0);w(this,"flashMeshes",[]);w(this,"flashLife",[]);w(this,"flashHead",0);w(this,"skidGeo");w(this,"skidPos");w(this,"skidAlpha");w(this,"skidHead",0);w(this,"lastSkid",null);w(this,"streakMesh");w(this,"streakData",[]);w(this,"streakHead",0);w(this,"tmpM4",new Wt);w(this,"tmpQ",new Ie);w(this,"tmpP",new I);w(this,"tmpS",new I);w(this,"up",new I(0,1,0));w(this,"budget",1);w(this,"streaksEnabled",!0);this.scene=t,this.buildSparks(),this.buildSmoke(),this.buildDebris(),this.buildFlashes(),this.buildSkids(),this.buildStreaks(),this.buildShock()}buildSparks(){this.sparkPos=new Float32Array(qn*3),this.sparkCol=new Float32Array(qn*3),this.sparkGeo=new fe,this.sparkGeo.setAttribute("position",new ge(this.sparkPos,3).setUsage(zn)),this.sparkGeo.setAttribute("color",new ge(this.sparkCol,3).setUsage(zn));for(let n=0;n<qn;n++)this.sparkData.push({vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:.8,b:.4,size:1});const t=new Ae({transparent:!0,depthWrite:!1,blending:$e,uniforms:{px:{value:1}},vertexShader:`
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
        }`});this.sparkGeo.setAttribute("psize",new ge(new Float32Array(qn),1).setUsage(zn)),this.sparkGeo.setDrawRange(0,0);const e=new vo(this.sparkGeo,t);e.frustumCulled=!1,this.scene.add(e)}buildSmoke(){this.smokePos=new Float32Array(Yn*3),this.smokeCol=new Float32Array(Yn*3),this.smokeGeo=new fe,this.smokeGeo.setAttribute("position",new ge(this.smokePos,3).setUsage(zn)),this.smokeGeo.setAttribute("color",new ge(this.smokeCol,3).setUsage(zn)),this.smokeGeo.setAttribute("psize",new ge(new Float32Array(Yn),1).setUsage(zn));for(let n=0;n<Yn;n++)this.smokeData.push({vx:0,vy:0,vz:0,life:0,maxLife:1,size:1,white:0});const t=new Ae({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:`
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
        }`});this.smokeGeo.setDrawRange(0,0);const e=new vo(this.smokeGeo,t);e.frustumCulled=!1,this.scene.add(e)}buildDebris(){const t=new bt(.3,.14,.2),e=new se({color:1119260,metalness:.6,roughness:.5,emissive:3348992,emissiveIntensity:.4});this.debrisMesh=new _e(t,e,ki),this.debrisMesh.frustumCulled=!1,this.debrisMesh.count=ki,this.debrisMesh.matrixAutoUpdate=!1;for(let n=0;n<ki;n++)this.debrisData.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,life:0}),this.tmpM4.makeScale(.001,.001,.001),this.tmpM4.setPosition(0,-100,0),this.debrisMesh.setMatrixAt(n,this.tmpM4);this.scene.add(this.debrisMesh)}buildFlashes(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,200,120,0.85)"),n.addColorStop(1,"rgba(255,80,40,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new ys(t);for(let r=0;r<gr;r++){const a=new ch(new Fo({map:i,transparent:!0,blending:$e,depthWrite:!1}));a.visible=!1,this.scene.add(a),this.flashMeshes.push(a),this.flashLife.push(0)}}buildSkids(){this.skidPos=new Float32Array(vr*6*3),this.skidAlpha=new Float32Array(vr*6),this.skidGeo=new fe,this.skidGeo.setAttribute("position",new ge(this.skidPos,3).setUsage(zn)),this.skidGeo.setAttribute("alpha",new ge(this.skidAlpha,1).setUsage(zn));const t=new Ae({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`
        attribute float alpha; varying float vA;
        void main() {
          vA = alpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying float vA;
        void main() { gl_FragColor = vec4(0.02, 0.024, 0.03, vA); }`});this.skidGeo.setDrawRange(0,vr*6);const e=new mt(this.skidGeo,t);e.frustumCulled=!1,e.renderOrder=2,this.scene.add(e),this.skidMat=t}buildStreaks(){const t=new tn(.07,3.4);t.rotateX(Math.PI/2);const e=new $t({color:6740479,transparent:!0,opacity:.4,blending:$e,depthWrite:!1});this.streakMesh=new _e(t,e,vs),this.streakMesh.frustumCulled=!1,this.streakMesh.count=0,this.streakMesh.matrixAutoUpdate=!1,this.scene.add(this.streakMesh);for(let n=0;n<vs;n++)this.streakData.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,life:0})}spawnSpark(t,e,n,i,r,a,o=!0){const l=Math.floor(i*this.budget);for(let c=0;c<l;c++){const h=this.sparkHead;this.sparkHead=(this.sparkHead+1)%qn;const u=this.sparkData[h];u.vx=ut(-1,1)*r,u.vz=ut(-1,1)*r,u.vy=ut(.2,1.4)*a*.5;const d=Math.hypot(u.vx,u.vz);d>.01&&(u.vx=u.vx/d*a*ut(.4,1),u.vz=u.vz/d*a*ut(.4,1)),u.life=u.maxLife=ut(.25,.6),this.sparkPos[h*3]=t,this.sparkPos[h*3+1]=e,this.sparkPos[h*3+2]=n,o?(u.r=1,u.g=ut(.5,.85),u.b=ut(.1,.3)):(u.r=.2,u.g=.7,u.b=1),u.size=ut(.5,1.1)}}spawnSmoke(t,e,n,i,r=!1,a=0){const o=Math.max(1,Math.floor(i*this.budget));for(let l=0;l<o;l++){const c=this.smokeHead;this.smokeHead=(this.smokeHead+1)%Yn;const h=this.smokeData[c];h.vx=ut(-1.2,1.2),h.vz=ut(-1.2,1.2),h.vy=ut(1.2,3),h.life=h.maxLife=ut(.8,1.6),h.size=ut(1.2,2.6),h.white=a,this.smokePos[c*3]=t+ut(-.5,.5),this.smokePos[c*3+1]=e,this.smokePos[c*3+2]=n+ut(-.5,.5)}}spawnDebris(t,e,n,i,r){const a=Math.floor(i*this.budget);for(let o=0;o<a;o++){const l=this.debrisHead;this.debrisHead=(this.debrisHead+1)%ki;const c=this.debrisData[l];c.x=t,c.y=e+.3,c.z=n;const h=ut(0,Math.PI*2),u=r*ut(.3,.8);c.vx=Math.cos(h)*u,c.vz=Math.sin(h)*u,c.vy=ut(3,8),c.rx=ut(0,6),c.ry=ut(0,6),c.life=ut(1.4,2.4)}}buildShock(){const t=new Or(.92,1,40);t.rotateX(-Math.PI/2);for(let e=0;e<7;e++){const n=new mt(t,new $t({color:16761469,transparent:!0,opacity:0,blending:$e,depthWrite:!1,side:Xe}));n.visible=!1,n.frustumCulled=!1,this.scene.add(n),this.rings.push(n),this.ringLife.push(0),this.ringMax.push(1),this.ringSize.push(12)}for(let e=0;e<3;e++){const n=new Mh(16752720,0,60,1.6);n.visible=!1,this.scene.add(n),this.boomLights.push(n),this.boomLife.push(0)}}spawnFlash(t,e,n,i){const r=this.flashHead;this.flashHead=(this.flashHead+1)%gr;const a=this.flashMeshes[r];a.position.set(t,e,n),a.scale.setScalar(i),a.material.opacity=1,a.visible=!0,this.flashLife[r]=.16}explosion(t,e,n,i=!1){this.spawnSpark(t,e+.6,n,i?120:70,6,i?20:15,!0),this.spawnSmoke(t,e+.8,n,i?22:14,!1,.1),this.spawnFlash(t,e+.7,n,i?18:13),this.spawnDebris(t,e,n,i?18:9,i?13:8);const r=this.ringHead;this.ringHead=(this.ringHead+1)%this.rings.length;const a=this.rings[r];a.position.set(t,.25,n),a.scale.setScalar(.4),a.visible=!0,a.material.opacity=i?.9:.65,this.ringLife[r]=i?.85:.55,this.ringMax[r]=i?.85:.55,this.ringSize[r]=i?17:12;const o=this.boomHead;this.boomHead=(this.boomHead+1)%this.boomLights.length;const l=this.boomLights[o];l.position.set(t,e+1.5,n),l.intensity=i?320:160,l.distance=i?70:48,l.visible=!0,this.boomLife[o]=.5}addSkid(t,e,n,i,r,a){const o=this.lastSkid;if(o){const l=Math.hypot(t-o.lx,e-o.lz);if(l>.35&&l<8)for(let c=0;c<2;c++){const h=c===0?o.lx:o.rx,u=c===0?o.lz:o.rz,d=c===0?t:n,f=c===0?e:i,g=d-h,x=f-u,m=Math.hypot(g,x)||1,p=.17+Math.min(1,r)*.12,S=-x/m*p,v=g/m*p,_=this.skidHead;this.skidHead=(this.skidHead+1)%vr;const P=_*18,A=.065,b=this.skidPos;b[P]=h-S,b[P+1]=A,b[P+2]=u-v,b[P+3]=h+S,b[P+4]=A,b[P+5]=u+v,b[P+6]=d+S,b[P+7]=A,b[P+8]=f+v,b[P+9]=h-S,b[P+10]=A,b[P+11]=u-v,b[P+12]=d+S,b[P+13]=A,b[P+14]=f+v,b[P+15]=d-S,b[P+16]=A,b[P+17]=f-v;const R=Math.min(.8,r*.4),y=_*6;for(let M=0;M<6;M++)this.skidAlpha[y+M]=R;this.skidBirth=this.skidBirth||[]}}this.lastSkid={lx:t,lz:e,rx:n,rz:i}}endSkid(){this.lastSkid=null}spawnStreak(t,e,n,i,r,a,o=.22){if(!this.streaksEnabled)return;const l=this.streakHead;this.streakHead=(this.streakHead+1)%vs;const c=this.streakData[l];c.x=t,c.y=e,c.z=n,c.vx=i,c.vy=r,c.vz=a,c.life=o}update(t,e){let n=0;for(let l=0;l<qn;l++){const c=this.sparkData[l];if(c.life<=0){this.sparkPos[l*3+1]=-1e3;continue}c.life-=t,c.vy-=14*t,this.sparkPos[l*3]+=c.vx*t,this.sparkPos[l*3+1]+=c.vy*t,this.sparkPos[l*3+2]+=c.vz*t,this.sparkPos[l*3+1]<.05&&(this.sparkPos[l*3+1]=.05,c.vy*=-.35,c.vx*=.6,c.vz*=.6);const h=Math.max(0,c.life/c.maxLife);this.sparkCol[l*3]=c.r*h,this.sparkCol[l*3+1]=c.g*h,this.sparkCol[l*3+2]=c.b*h,this.sparkGeo.attributes.psize.array[l]=c.size*h,n++}this.sparkGeo.setDrawRange(0,n>0?qn:0),n>0&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0,this.sparkGeo.attributes.psize.needsUpdate=!0);let i=0;for(let l=0;l<Yn;l++){const c=this.smokeData[l];if(c.life<=0){this.smokePos[l*3+1]=-1e3;continue}c.life-=t,this.smokePos[l*3]+=c.vx*t,this.smokePos[l*3+1]+=c.vy*t,this.smokePos[l*3+2]+=c.vz*t;const h=Math.max(0,c.life/c.maxLife),u=c.white;this.smokeCol[l*3]=(.16+u*.44)*h+.03,this.smokeCol[l*3+1]=(.17+u*.46)*h+.03,this.smokeCol[l*3+2]=(.2+u*.44)*h+.035,this.smokeGeo.attributes.psize.array[l]=c.size*(1.4-h*.7),i++}this.smokeGeo.setDrawRange(0,i>0?Yn:0),i>0&&(this.smokeGeo.attributes.position.needsUpdate=!0,this.smokeGeo.attributes.color.needsUpdate=!0,this.smokeGeo.attributes.psize.needsUpdate=!0);for(let l=0;l<ki;l++){const c=this.debrisData[l];c.life<=0||(c.life-=t,c.vy-=16*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.rx+=t*9,c.ry+=t*7,c.y<.1&&(c.y=.1,c.vy*=-.4,c.vx*=.7,c.vz*=.7),this.tmpQ.setFromEuler(new nn(c.rx,c.ry,0)),this.tmpP.set(c.x,c.y,c.z),this.tmpS.setScalar(c.life>0?1:.001),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.debrisMesh.setMatrixAt(l,this.tmpM4))}this.debrisMesh.instanceMatrix.needsUpdate=!0;for(let l=0;l<gr;l++)if(this.flashLife[l]>0){this.flashLife[l]-=t;const c=this.flashMeshes[l];c.material.opacity=Math.max(0,this.flashLife[l]/.16),this.flashLife[l]<=0&&(c.visible=!1)}for(let l=0;l<this.rings.length;l++){if(this.ringLife[l]<=0)continue;this.ringLife[l]-=t;const c=this.rings[l],h=this.ringMax[l],u=1-Math.max(0,this.ringLife[l])/h;c.scale.setScalar(.4+u*this.ringSize[l]),c.material.opacity=Math.max(0,this.ringLife[l]/h)*.7,this.ringLife[l]<=0&&(c.visible=!1)}for(let l=0;l<this.boomLights.length;l++){if(this.boomLife[l]<=0)continue;this.boomLife[l]-=t;const c=this.boomLights[l];c.intensity*=Math.exp(-7*t),(this.boomLife[l]<=0||c.intensity<1)&&(c.visible=!1,c.intensity=0,this.boomLife[l]=0)}const r=this.skidMat;r&&(r.uniforms.uTime.value=e);let a=!1;for(let l=0;l<this.skidAlpha.length;l++)this.skidAlpha[l]>0&&(this.skidAlpha[l]-=t*.045,a=!0);a&&(this.skidGeo.attributes.alpha.needsUpdate=!0),this.skidGeo.attributes.position.needsUpdate=!0;let o=0;for(let l=0;l<vs;l++){const c=this.streakData[l];if(c.life<=0)continue;c.life-=t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t;const h=Math.atan2(c.vx,c.vz);this.tmpQ.setFromAxisAngle(this.up,h),this.tmpP.set(c.x,c.y,c.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.streakMesh.setMatrixAt(o,this.tmpM4),o++}this.streakMesh.count=o,o>0&&(this.streakMesh.instanceMatrix.needsUpdate=!0)}clear(){for(let t=0;t<qn;t++)this.sparkData[t].life=0;for(let t=0;t<Yn;t++)this.smokeData[t].life=0;for(let t=0;t<ki;t++)this.debrisData[t].life=0;for(let t=0;t<gr;t++)this.flashLife[t]=0,this.flashMeshes[t].visible=!1;for(let t=0;t<vs;t++)this.streakData[t].life=0;for(let t=0;t<this.rings.length;t++)this.ringLife[t]=0,this.rings[t].visible=!1;for(let t=0;t<this.boomLights.length;t++)this.boomLife[t]=0,this.boomLights[t].visible=!1,this.boomLights[t].intensity=0;for(let t=0;t<this.skidAlpha.length;t++)this.skidAlpha[t]=0;this.skidGeo.attributes.alpha.needsUpdate=!0,this.lastSkid=null}}const Og=new It(1318195),zg=new It(1119258),Bg=new It(2.6,.25,.45),kg=new It(.35,.95,3.2),Gg=new It(.1,.12,.16),Hg=new It(1.15,1.3,1.5),Vg=new It(.06,.07,.09),Wg={SEDAN:[.42,.19],INTERCEPTOR:[.42,.19],SUV:[.56,.22],SUPER:[.42,.18],TRUCK:[.62,.26]};function oi(s,t,e,n,i,r,a,o,l){const c=new bt(s,t,e),h=c.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=a,u[d*3+1]=o,u[d*3+2]=l;return c.setAttribute("color",new ge(u,3)),c.translate(n,i,r),c}class Xg{constructor(t){w(this,"bodies",new Map);w(this,"cabins",new Map);w(this,"bars",new Map);w(this,"pushes",new Map);w(this,"bands",new Map);w(this,"lights",new Map);w(this,"wheelsMesh");w(this,"freeSlots",new Map);w(this,"lastSyncT",0);w(this,"tmpE",new nn(0,0,0,"YXZ"));w(this,"drones");w(this,"shadows");w(this,"shadowM4",new Wt);w(this,"tmpM4",new Wt);w(this,"tmpQ",new Ie);w(this,"tmpP",new I);w(this,"tmpS",new I(1,1,1));w(this,"tmpQ2",new Ie);w(this,"up",new I(0,1,0));w(this,"flat",new I(0,0,1));w(this,"playerGroup");w(this,"pWheels",[]);w(this,"pHeadSpots",[]);w(this,"pBrakeMat");w(this,"pHeadMat");w(this,"pStripMat");w(this,"pNitroMat");w(this,"pUnderMat");w(this,"pBrakeGlow");w(this,"pFlames",[]);w(this,"heliGroup");w(this,"heliRotor");w(this,"heliTailRotor");w(this,"heliStrip");w(this,"heliSpot");w(this,"heliCone");w(this,"heliLightOn",!1);w(this,"spikeMesh");w(this,"freeSpikeSlots",[]);w(this,"spikeQ",new Ie);this.buildPolice(t),this.buildDrones(t),this.buildShadows(t),this.buildSpikes(t),this.playerGroup=this.buildPlayer(t),this.heliGroup=this.buildHeli(t)}buildPolice(t){const e=["SEDAN","INTERCEPTOR","SUV","SUPER","TRUCK"],n=new se({color:16777215,metalness:.7,roughness:.32,envMapIntensity:.7}),i=new se({color:3818326,metalness:.35,roughness:.5,emissive:1712691,emissiveIntensity:.5}),r=new $t({color:16777215}),a=new $t({color:16777215,vertexColors:!0}),o=new se({color:658708,metalness:.8,roughness:.45}),l=new $t({color:16777215});for(const u of e){const d=Ds[u],f=Eg[u],g=.42,x=new bt(d.w,d.h*.72,d.l);x.translate(0,d.h*.36+g,0);const m=new _e(x,n.clone(),f),p=new bt(d.w*.82,d.h*.45,d.l*.4);p.translate(0,d.h*.72+d.h*.225+g,0);const S=new _e(p,i,f),v=new bt(d.w*.9,.16,.42);v.translate(0,d.h*1.17+.08+g,d.l*.12);const _=new _e(v,r,f),P=new bt(d.w*.68,.34,.24);P.translate(0,d.h*.34+g,d.l/2+.1);const A=new _e(P,o,f),b=new bt(d.w+.07,.1,d.l*.52);b.translate(0,d.h*.42+g,-d.l*.06);const R=new _e(b,l,f);m.instanceColor=new Cr(new Float32Array(f*3),3),R.instanceColor=new Cr(new Float32Array(f*3),3);const y=So([oi(.44,.13,.08,-d.w*.34,d.h*.46+.42,d.l/2+.02,1.7,1.62,1.35),oi(.44,.13,.08,d.w*.34,d.h*.46+.42,d.l/2+.02,1.7,1.62,1.35),oi(.3,.1,.06,-d.w*.34,d.h*.46+.42,-d.l/2-.02,1.9,.18,.25),oi(.3,.1,.06,d.w*.34,d.h*.46+.42,-d.l/2-.02,1.9,.18,.25)]),M=new _e(y,a,f);M.frustumCulled=!1,M.matrixAutoUpdate=!1,t.add(M),this.lights.set(u,M);for(const U of[m,S,_,A,R])U.frustumCulled=!1,U.matrixAutoUpdate=!1,t.add(U);this.bodies.set(u,m),this.cabins.set(u,S),this.bars.set(u,_),this.pushes.set(u,A),this.bands.set(u,R);const L=[];for(let U=0;U<f;U++)L.push(U);this.freeSlots.set(u,L)}const c=new mn(1,1,1,9);c.rotateZ(Math.PI/2);const h=new se({color:6318716,metalness:.75,roughness:.42,envMapIntensity:1.25,emissive:1712176,emissiveIntensity:.55});this.wheelsMesh=new _e(c,h,1100),this.wheelsMesh.frustumCulled=!1,this.wheelsMesh.count=0,this.wheelsMesh.matrixAutoUpdate=!1,t.add(this.wheelsMesh)}allocSlot(t){const e=this.freeSlots.get(t);return e.length===0?-1:e.pop()}freeSlot(t,e){this.freeSlots.get(t).push(e)}buildSpikes(t){const n=[];n.push(oi(1,.035,18,0,.02,0,.16,.14,.2));for(let a=0;a<15;a++){const o=-8.4+a*1.2,l=a%2===0?-.3:.3;n.push(oi(.1,.17,.1,l,.1,o,2.4,1.5,.25)),n.push(oi(.07,.1,.07,-l,.06,o+.45,1.6,1.1,.2))}const i=So(n),r=new $t({vertexColors:!0});this.spikeMesh=new _e(i,r,8),this.spikeMesh.frustumCulled=!1,this.spikeMesh.matrixAutoUpdate=!1,this.spikeMesh.count=0,t.add(this.spikeMesh);for(let a=0;a<8;a++)this.freeSpikeSlots.push(a)}allocSpikeSlot(){return this.freeSpikeSlots.length===0?-1:this.freeSpikeSlots.pop()}freeSpikeSlot(t){t>=0&&t<8&&!this.freeSpikeSlots.includes(t)&&this.freeSpikeSlots.push(t)}syncSpikes(t){let e=0;for(const n of t)!n.active||e>=8||(this.spikeQ.setFromAxisAngle(this.up,n.heading===0?0:Math.PI/2),this.tmpP.set(n.x,0,n.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.spikeQ,this.tmpS),this.spikeMesh.setMatrixAt(e++,this.tmpM4));this.spikeMesh.count=e,this.spikeMesh.instanceMatrix.needsUpdate=!0}syncPolice(t,e,n,i=0,r=0){const a=new Map;for(const c of this.bodies.keys())a.set(c,0);const o=Math.min(.1,Math.max(0,e-this.lastSyncT));this.lastSyncT=e;let l=0;for(const c of t){if(!c.active||c.state==="GONE")continue;const h=this.bodies.get(c.type),u=this.cabins.get(c.type),d=this.bars.get(c.type),f=this.pushes.get(c.type),g=this.bands.get(c.type),x=this.lights.get(c.type),m=a.get(c.type);if(m>=h.instanceMatrix.count)continue;if(a.set(c.type,m+1),c.hidden){const _=this.tmpM4.makeScale(1e-4,1e-4,1e-4);h.setMatrixAt(m,_),u.setMatrixAt(m,_),d.setMatrixAt(m,_),f.setMatrixAt(m,_),g.setMatrixAt(m,_),x.setMatrixAt(m,_);continue}const p=c.state==="WRECK",S=p?.16:0;this.tmpQ.setFromAxisAngle(this.up,c.heading),this.tmpQ2.setFromAxisAngle(this.flat,S),this.tmpQ.multiply(this.tmpQ2),this.tmpP.set(c.x,c.y,c.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),h.setMatrixAt(m,this.tmpM4),u.setMatrixAt(m,this.tmpM4),d.setMatrixAt(m,this.tmpM4),f.setMatrixAt(m,this.tmpM4),g.setMatrixAt(m,this.tmpM4),x.setMatrixAt(m,p?this.tmpM4.makeScale(1e-4,1e-4,1e-4):this.tmpM4);const v=Math.hypot(c.x-i,c.z-r);if(!p&&v<175&&l<1096){const[_,P]=Wg[c.type],A=Ds[c.type].w/2+.02;c.wheelSpin+=c.speed/_*o;const b=Math.sin(c.heading),R=Math.cos(c.heading);let y=0;if(v<70){let M=c.targetHeading-c.heading;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;y=Math.max(-.55,Math.min(.55,M))}for(let M=0;M<4;M++){const L=M<2,U=M%2===0?-A:A,z=L?1.66:-1.66,X=c.x+b*z+R*U,Y=c.z+R*z-b*U;this.tmpE.set(c.wheelSpin,c.heading+(L?y:0),0),this.tmpQ.setFromEuler(this.tmpE),this.tmpP.set(X,c.y+_,Y),this.tmpS.set(P*2,_,_),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.wheelsMesh.setMatrixAt(l++,this.tmpM4)}}if(p)h.setColorAt(m,zg),d.setColorAt(m,Gg),g.setColorAt(m,Vg);else{h.setColorAt(m,Og);const P=Math.sin(e*(n?2.2:7)+c.flashPhase)>0;d.setColorAt(m,P?Bg:kg),g.setColorAt(m,Hg)}}this.wheelsMesh.count=l,this.wheelsMesh.instanceMatrix.needsUpdate=!0;for(const[c,h]of this.bodies){const u=this.cabins.get(c),d=this.bars.get(c),f=this.pushes.get(c),g=this.bands.get(c),x=this.lights.get(c),m=a.get(c);h.count=m,u.count=m,d.count=m,f.count=m,g.count=m,x.count=m,h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),d.instanceColor&&(d.instanceColor.needsUpdate=!0),g.instanceColor&&(g.instanceColor.needsUpdate=!0)}}buildDrones(t){const e=new Go(.85,0),n=new se({color:1706512,emissive:16722762,emissiveIntensity:2.2,metalness:.8,roughness:.3});this.drones=new _e(e,n,14),this.drones.frustumCulled=!1,this.drones.count=0,this.drones.matrixAutoUpdate=!1,t.add(this.drones)}syncDrones(t){let e=0;for(const n of t)n.active&&(this.tmpQ.setFromAxisAngle(this.up,Math.atan2(n.vx,n.vz)),this.tmpQ2.setFromAxisAngle(new I(1,0,0),.6),this.tmpQ.multiply(this.tmpQ2),this.tmpP.set(n.x,n.y,n.z),this.tmpS.set(1,1,1),this.tmpM4.compose(this.tmpP,this.tmpQ,this.tmpS),this.drones.setMatrixAt(e,this.tmpM4),e++);this.drones.count=e,this.drones.instanceMatrix.needsUpdate=!0}buildShadows(t){const e=new Rs(1,12);e.rotateX(-Math.PI/2);const n=new $t({color:0,transparent:!0,opacity:.5,depthWrite:!1});this.shadows=new _e(e,n,300),this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadows.matrixAutoUpdate=!1,t.add(this.shadows)}syncShadows(t){let e=0;for(const n of t)if(this.tmpM4.makeScale(n.s,1,n.s),this.tmpM4.setPosition(n.x,.06,n.z),this.shadows.setMatrixAt(e,this.tmpM4),e++,e>=300)break;this.shadows.count=e,this.shadows.instanceMatrix.needsUpdate=!0}buildPlayer(t){const e=new Zn;this.pStripMat=new $t({color:61695});const n=new se({color:1713206,metalness:.85,roughness:.26,envMapIntensity:1.6}),i=new se({color:461070,metalness:.6,roughness:.55}),r=new gh;r.moveTo(-2.5,.16),r.lineTo(2.3,.16),r.lineTo(2.5,.26),r.lineTo(1.2,.55),r.lineTo(.5,.98),r.lineTo(-.6,1.06),r.lineTo(-1.8,.9),r.lineTo(-2.5,.84),r.closePath();const a=new ko(r,{depth:2.2,bevelEnabled:!1});a.rotateY(-Math.PI/2),a.translate(1.1,0,0);const o=new mt(a,n);e.add(o);const l=new se({color:330258,metalness:1,roughness:.08,envMapIntensity:1.8}),c=new mt(new bt(1.78,.34,1.35),l);c.position.set(0,.94,-.32),e.add(c);const h=new mt(new bt(2.16,.07,.5),i);h.position.set(0,.16,2.32),e.add(h);const u=new mt(new bt(2,.2,.5),i);u.position.set(0,.22,-2.3),e.add(u);for(const R of[-1,0,1]){const y=new mt(new bt(.06,.16,.46),i);y.position.set(R*.55,.22,-2.3),e.add(y)}for(const R of[-1,1]){const y=new mt(new bt(.14,.11,3.1),i);y.position.set(R*1.13,.17,-.05),e.add(y);const M=new mt(new bt(.05,.05,2.9),this.pStripMat);M.position.set(R*1.16,.2,-.05),e.add(M);const L=new mt(new bt(.24,.16,1.15),n);L.position.set(R*1.08,.62,-1.6),e.add(L);const U=new mt(new bt(.26,.08,.12),i);U.position.set(R*1.22,.86,.55),e.add(U)}const d=new mt(new bt(.52,.08,.85),i);d.position.set(0,.52,1.35),e.add(d);for(const R of[-1,1]){const y=new mt(new bt(.08,.3,.16),i);y.position.set(R*.72,.86,-2.12),e.add(y);const M=new mt(new bt(.03,.17,.5),i);M.position.set(R*1.03,1.05,-2.12),e.add(M)}const f=new mt(new bt(2.1,.06,.44),i);f.position.set(0,1.04,-2.12),f.rotation.x=-.13,e.add(f);for(const R of[-1,1]){const y=new mt(new bt(.06,.09,4.4),this.pStripMat);y.position.set(R*1.11,.44,0),e.add(y)}const g=new mt(new bt(2,.07,.06),this.pStripMat);g.position.set(0,.4,2.5),e.add(g),this.pHeadMat=new se({color:1054752,emissive:13626111,emissiveIntensity:1.8});for(const R of[-1,1]){const y=new mt(new bt(.58,.09,.06),this.pHeadMat);y.position.set(R*.74,.5,2.49),e.add(y)}this.pBrakeMat=new se({color:2229770,emissive:16722762,emissiveIntensity:.7});const x=new mt(new bt(2.06,.11,.07),this.pBrakeMat);x.position.set(0,.62,-2.53),e.add(x);for(const R of[-1,1]){const y=new mt(new bt(.06,.09,.9),this.pBrakeMat);y.position.set(R*1.11,.56,-2),e.add(y)}{const R=document.createElement("canvas");R.width=R.height=64;const y=R.getContext("2d"),M=y.createRadialGradient(32,32,2,32,32,30);M.addColorStop(0,"rgba(255,90,110,0.9)"),M.addColorStop(1,"rgba(255,20,60,0)"),y.fillStyle=M,y.fillRect(0,0,64,64);const L=new ys(R);this.pBrakeGlow=new ch(new Fo({map:L,transparent:!0,blending:$e,depthWrite:!1,opacity:0})),this.pBrakeGlow.position.set(0,.6,-2.7),this.pBrakeGlow.scale.set(3.2,1.4,1),e.add(this.pBrakeGlow)}this.pUnderMat=new $t({color:61695,transparent:!0,opacity:.22,depthWrite:!1,blending:$e});const m=new mt(new tn(2.9,5.7),this.pUnderMat);m.rotation.x=-Math.PI/2,m.position.y=.07,e.add(m);const p=new mn(.46,.46,.34,14);p.rotateZ(Math.PI/2);const S=new se({color:2830396,metalness:.4,roughness:.7,envMapIntensity:1.1}),v=new se({color:7174802,metalness:.95,roughness:.25,envMapIntensity:1.5}),_=new $t({color:51455}),P=[[-1.06,1.72],[1.06,1.72],[-1.06,-1.66],[1.06,-1.66]];for(const[R,y]of P){const M=new mt(p,S);M.position.set(R,.46,y);const L=new mt(new mn(.3,.3,.44,10),v);L.rotation.z=Math.PI/2,M.add(L);const U=new mt(new mn(.08,.08,.56,8),_);U.rotation.z=Math.PI/2,M.add(U),e.add(M),this.pWheels.push(M)}const A=new se({color:657936,emissive:16747563,emissiveIntensity:.5,metalness:.9,roughness:.3});for(const R of[-1,1]){const y=new mt(new mn(.1,.12,.3,10),A);y.rotation.x=Math.PI/2,y.position.set(R*.58,.28,-2.5),e.add(y)}this.pHeadSpots=[];for(const R of[-1,1]){const y=new dc(12575999,75,85,.46,.62,1.25);y.position.set(R*.55,.52,2.3);const M=new Me;M.position.set(R*.9,.05,26),e.add(M),y.target=M,e.add(y),this.pHeadSpots.push(y);const L=new mn(.22,2.5,16,10,1,!0);L.rotateX(-Math.PI/2),L.translate(0,0,8);const U=new mt(L,new $t({color:8373503,transparent:!0,opacity:.038,blending:$e,depthWrite:!1,side:Xe}));U.position.set(R*.55,.52,2.2),e.add(U)}this.pNitroMat=new $t({color:6743807,transparent:!0,opacity:.9,blending:$e,depthWrite:!1});const b=new Lr(.2,1.7,8);b.rotateX(Math.PI/2),b.translate(0,0,.95);for(const R of[-1,1]){const y=new mt(b,this.pNitroMat);y.position.set(R*.58,.28,-2.55),y.rotation.y=Math.PI,y.visible=!1,e.add(y),this.pFlames.push(y)}return t.add(e),e}syncPlayer(t,e,n,i,r,a,o,l,c,h,u,d){this.playerGroup.position.set(t,e,n),this.tmpQ.setFromAxisAngle(this.up,i),this.tmpQ2.setFromAxisAngle(new I(0,0,1),r),this.tmpQ.multiply(this.tmpQ2),this.tmpQ2.setFromAxisAngle(new I(1,0,0),a),this.tmpQ.multiply(this.tmpQ2),this.playerGroup.quaternion.copy(this.tmpQ);for(let m=0;m<this.pWheels.length;m++){const p=this.pWheels[m];p.rotation.order="YXZ",p.rotation.y=m<2?l:0,p.rotation.x=o}this.pBrakeMat.emissiveIntensity=c?3.6:.7;const f=this.pBrakeGlow.material,g=c?.5:0;f.opacity+=(g-f.opacity)*.35,this.pBrakeGlow.visible=f.opacity>.02,this.pHeadMat.emissiveIntensity=1.6+.25*Math.sin(u*30);const x=.14+.05*Math.sin(u*8)+d*.08;this.pUnderMat.opacity=Math.min(.34,x),this.pUnderMat.color.setRGB(0/255+d*.9,240/255*(1-d*.55),255/255*(1-d*.45));for(const m of this.pFlames)if(m.visible=h,h){const p=.8+Math.random()*.5;m.scale.set(p,p,p*(1.1+.4*Math.sin(u*40)))}}buildHeli(t){const e=new Zn,n=new se({color:659228,metalness:.7,roughness:.35,emissive:1054760,emissiveIntensity:.5}),i=new mt(new bt(2.6,1.8,5.4),n);e.add(i);const r=new mt(new bt(2,1.2,1.6),n);r.position.set(0,-.1,3.2),e.add(r);const a=new mt(new bt(.5,.5,4.4),n);a.position.set(0,.2,-4.4),e.add(a),this.heliStrip=new mt(new bt(2.7,.18,.5),new $t({color:new It(2.4,.25,.4)})),this.heliStrip.position.set(0,1,0),e.add(this.heliStrip),this.heliRotor=new mt(new bt(11,.06,1.1),new $t({color:2766160})),this.heliRotor.position.y=1.15,e.add(this.heliRotor),this.heliTailRotor=new mt(new bt(.06,2.2,.3),new $t({color:2766160})),this.heliTailRotor.position.set(.35,.2,-6.5),e.add(this.heliTailRotor),this.heliSpot=new dc(12572927,260,60,.42,.55,1.5),this.heliSpot.position.set(0,-.5,0);const o=new Me;o.position.set(0,-20,0),e.add(o),this.heliSpot.target=o,e.add(this.heliSpot);const l=new Lr(6.5,20,16,1,!0);return l.translate(0,-10,0),this.heliCone=new mt(l,new $t({color:10469631,transparent:!0,opacity:.06,blending:$e,depthWrite:!1,side:Xe})),this.heliCone.position.y=-.6,e.add(this.heliCone),this.heliGroup=e,this.heliGroup.visible=!1,t.add(e),e}syncHeli(t,e,n){if(!t||!t.active){this.heliGroup.visible=!1;return}this.heliGroup.visible=!0,this.heliGroup.position.set(t.x,t.y,t.z),this.heliGroup.rotation.y=Math.atan2(this.heliGroup.position.x-t.tx,this.heliGroup.position.z-t.tz),this.heliGroup.rotation.z=Math.sin(e*.9)*.06,this.heliRotor.rotation.y=e*26,this.heliTailRotor.rotation.x=e*30;const i=n?.6+.4*Math.sin(e*3):Math.sin(e*9)>0?1:.15;this.heliStrip.visible=i>.3,this.heliCone.material.opacity=.05+.02*Math.sin(e*1.4),this.heliLightOn=!0}}class qg{constructor(t){w(this,"canvas");w(this,"ctx");w(this,"bg");w(this,"view",230);this.canvas=t,this.ctx=t.getContext("2d"),this.bg=document.createElement("canvas"),this.renderBg()}renderBg(){const t=this.canvas.width,e=this.bg.getContext("2d");e.clearRect(0,0,t,t),e.fillStyle="rgba(3,5,10,0.85)",e.fillRect(0,0,t,t)}draw(t,e,n,i,r,a,o){const l=this.ctx,c=this.canvas.width,h=c/(this.view*2);l.clearRect(0,0,c,c),l.save(),l.beginPath(),l.arc(c/2,c/2,c/2-2,0,Math.PI*2),l.clip();const u=v=>(v-t)*h+c/2,d=v=>(v-e)*h+c/2;l.strokeStyle="rgba(0,240,255,0.35)",l.lineWidth=Math.max(2,18*h),l.beginPath();const f=Math.max(-Ft,Math.floor((t-this.view)/it)),g=Math.min(Ft,Math.ceil((t+this.view)/it)),x=Math.max(-Ft,Math.floor((e-this.view)/it)),m=Math.min(Ft,Math.ceil((e+this.view)/it));for(let v=f;v<=g;v++)l.moveTo(u(v*it),d(x*it)),l.lineTo(u(v*it),d(m*it));for(let v=x;v<=m;v++)l.moveTo(u(f*it),d(v*it)),l.lineTo(u(g*it),d(v*it));l.stroke();for(const v of i){if(!v.active||v.hidden||v.state==="GONE")continue;const _=u(v.x),P=d(v.z);if(_<-10||_>c+10||P<-10||P>c+10)continue;if(v.state==="WRECK"){l.fillStyle="rgba(90,90,100,0.5)",l.fillRect(_-2,P-2,4,4);continue}const A=Math.sin(o*8+v.flashPhase)>0;l.fillStyle=A?"#ff2b4a":"#2b6bff",l.beginPath(),l.arc(_,P,2.6,0,Math.PI*2),l.fill()}l.fillStyle="#ff5560";for(const v of a){if(!v.active)continue;const _=u(v.x),P=d(v.z);l.fillRect(_-1.5,P-1.5,3,3)}if(r&&r.active){const v=u(r.x),_=d(r.z);l.fillStyle="#ff2bd6",l.beginPath(),l.moveTo(v,_-5),l.lineTo(v+4.5,_+3.5),l.lineTo(v-4.5,_+3.5),l.closePath(),l.fill()}const p=c/2,S=c/2;l.save(),l.translate(p,S),l.rotate(n),l.fillStyle="#00f0ff",l.shadowColor="#00f0ff",l.shadowBlur=6,l.beginPath(),l.moveTo(0,-7),l.lineTo(5,6),l.lineTo(0,3),l.lineTo(-5,6),l.closePath(),l.fill(),l.restore(),l.restore(),l.strokeStyle="rgba(0,240,255,0.5)",l.lineWidth=1.5,l.beginPath(),l.arc(c/2,c/2,c/2-1,0,Math.PI*2),l.stroke()}}class Yg{constructor(){w(this,"x",0);w(this,"z",0);w(this,"y",0);w(this,"vx",0);w(this,"vz",0);w(this,"vy",0);w(this,"airborne",!1);w(this,"heading",0);w(this,"speed",0);w(this,"vF",0);w(this,"vL",0);w(this,"slip",0);w(this,"offroad",!1);w(this,"spinT",0);w(this,"pitSide",0);w(this,"tireShredT",0);w(this,"driftAngle",0);w(this,"drifting",!1);w(this,"driftT",0);w(this,"driftMeters",0);w(this,"driftNitroPool",0);w(this,"grip",Fe.grip);w(this,"steerSmooth",0);w(this,"prevHandbrake",0);w(this,"health",Fe.health);w(this,"nitro",Fe.nitroMax);w(this,"r",Fe.r);w(this,"nitroActive",!1);w(this,"braking",!1);w(this,"reversing",!1);w(this,"gear",1);w(this,"rpm",0);w(this,"wheelSpin",0);w(this,"steerAngle",0);w(this,"roll",0);w(this,"pitch",0);w(this,"distance",0);w(this,"maxSpeedSeen",0);w(this,"inThrottle",0);w(this,"inBrake",0);w(this,"inSteer",0);w(this,"inHandbrake",0);w(this,"inNitro",0);w(this,"landedHard",!1);w(this,"sinceHit",0)}reset(t,e,n){this.x=t,this.z=e,this.y=0,this.vx=0,this.vz=0,this.vy=0,this.airborne=!1,this.heading=n,this.speed=this.vF=this.vL=0,this.slip=0,this.driftAngle=0,this.drifting=!1,this.driftT=0,this.driftMeters=0,this.driftNitroPool=0,this.grip=Fe.grip,this.steerSmooth=0,this.prevHandbrake=0,this.spinT=0,this.pitSide=0,this.tireShredT=0,this.health=Fe.health,this.nitro=Fe.nitroMax,this.nitroActive=!1,this.gear=1,this.rpm=0,this.distance=0,this.maxSpeedSeen=0,this.sinceHit=0,this.roll=this.pitch=0}get wrecked(){return this.health<=0}applyDamage(t){t<=0||(t>=1&&(this.sinceHit=0),this.health=Math.max(0,this.health-t))}applyPitSpin(t,e){this.spinT=fn.playerSpinTime,this.pitSide=t,this.heading=ye(this.heading+t*Nt(fn.playerYawKick+e*.012,.4,1.35)),this.vL-=t*Nt(2.5+e*.22,3,9),this.grip=Math.min(this.grip,Fe.grip*.22)}update(t,e){const n=Fe,i=Math.sin(this.heading),r=Math.cos(this.heading),a=r,o=-i;this.vF=this.vx*i+this.vz*r,this.vL=this.vx*a+this.vz*o,this.speed=Math.hypot(this.vx,this.vz),this.reversing=this.vF<-.5,this.offroad=!e.isOnRoad(this.x,this.z)&&!this.airborne;const c=this.health<25?.6:this.tireShredT>0?bs.topMul:1;this.spinT=Math.max(0,this.spinT-t),this.tireShredT=Math.max(0,this.tireShredT-t),this.sinceHit+=t,this.sinceHit>5&&this.health>0&&this.health<60&&(this.health=Math.min(60,this.health+2.2*t)),this.nitroActive=this.inNitro>.5&&this.nitro>0&&!this.reversing&&this.health>0,this.nitroActive?this.nitro=Math.max(0,this.nitro-n.nitroDrain*t):this.nitro=Math.min(n.nitroMax,this.nitro+n.nitroRegen*t);const h=this.nitroActive?n.nitroAccel:n.accel,u=this.nitroActive?n.nitroDrag:n.drag,d=this.offroad?.62:1;if(this.airborne)this.vF*=1-.02*t;else{this.inThrottle>0&&!this.reversing&&(this.vF+=h*this.inThrottle*d*t,this.drifting&&(this.vF+=n.accel*.3*this.inThrottle*t)),this.inBrake>0&&(this.vF>.5?this.vF-=n.brake*this.inBrake*t:(this.vF-=n.reverseAccel*this.inBrake*t,this.vF=Math.max(this.vF,-14)));const V=this.drifting?.62:1,nt=u*this.vF*Math.abs(this.vF)*V+n.rolling*(this.offroad?3:1)*Math.sign(this.vF)*V;this.vF-=nt*t,Math.abs(this.vF)<.4&&this.inThrottle===0&&(this.vF=0)}const f=(this.nitroActive?66:52)*c;this.vF=Nt(this.vF,-14,f);const g=Nt(this.inSteer,-1,1),x=Math.abs(g)>Math.abs(this.steerSmooth)?7.5:11;this.steerSmooth+=Nt(g-this.steerSmooth,-x*t,x*t);const m=this.steerSmooth,p=Math.abs(this.vL),S=this.inThrottle>.5&&Math.abs(m)>.42&&this.vF>20&&!this.airborne;let v=n.grip;if(this.inHandbrake>.5?v=n.driftGrip:S&&(v=Math.min(v,n.grip*n.powerSlideGrip)),this.drifting&&(v=Math.min(v,n.driftHoldGrip)),this.offroad&&(v=Math.min(v,n.offroadGrip)),this.airborne&&(v=Math.min(v,.4)),this.spinT>0){const V=this.steerSmooth*this.pitSide<-.12;v=Math.min(v,n.grip*(V?.42:.2)),V&&(this.spinT-=t*fn.counterAssist)}this.tireShredT>0&&(v=Math.min(v,n.grip*bs.gripMul)),!this.drifting&&p>n.driftEnter&&this.speed>9&&(this.drifting=!0),this.drifting&&(p<3.4||this.speed<7||this.vF<2)&&(this.drifting=!1);const _=v<this.grip?n.gripBreakRate:n.gripRecoverRate;if(this.grip+=(v-this.grip)*Math.min(1,_*t),this.inHandbrake>.5&&this.prevHandbrake<=.5&&this.vF>9){const V=Math.sign(m!==0?m:this.vL||1);this.vL+=V*Math.min(7,this.vF*n.kickGain),this.grip=Math.min(this.grip,n.driftGrip*.7)}if(this.prevHandbrake=this.inHandbrake,this.drifting&&this.inThrottle>.4&&this.vF>10){const V=Math.sign(this.vL||m||1);this.vL+=V*n.powerSlideGain*this.inThrottle*t}this.inHandbrake>.5&&Math.abs(m)>.25&&this.vF>7&&(this.vL+=this.vF*1.05*m*t*1.45,this.vF*=1-n.driftScrub*t);const P=Math.exp(-this.grip*t);this.vL*=P;const A=Math.abs(this.vF),R=1+be(p/12)*n.driftYawBoost,y=2.6/(1+A*.05)*R;let M=0;this.airborne?M=m*.7:M=m*y*Nt(A/8,0,1)*Math.sign(this.vF||1),this.heading=ye(this.heading+M*t);const L=this.drifting?.42:Nt(.5-A*.007,.14,.5);this.steerAngle=m*L;const U=Math.sin(this.heading),z=Math.cos(this.heading),X=z,Y=-U;if(this.vx=U*this.vF+X*this.vL,this.vz=z*this.vF+Y*this.vL,!this.airborne&&this.speed>6){const V=Math.abs(this.driftAngle);if(V>.75){const nt=Math.atan2(this.vx,this.vz),yt=ye(nt-this.heading)*be((V-.75)/.6);this.heading=ye(this.heading+Nt(yt,-1.2,1.2)*1.1*t),this.vL*=Math.exp(-.9*t)}}if(this.driftAngle=this.speed>4?Math.atan2(this.vL,Math.abs(this.vF)+2):0,this.drifting){this.driftT+=t;const V=Math.abs(this.driftAngle);this.driftMeters+=this.speed*t*(.5+be(V/.6)),this.driftNitroPool+=n.driftNitroRate*t*(.35+be(V/.5))}else this.driftT=0;const W=e.groundHeightAt(this.x,this.z);if(!this.airborne){const V=this.y;this.y=W,V-W>1.2&&A>10&&(this.airborne=!0,this.vy=(V-W)/Math.max(.05,Math.abs(this.vF)*t)*this.vF*.5,this.vy=Nt(this.vy,2,12))}this.airborne&&(this.vy-=22*t,this.y+=this.vy*t,this.y<=W&&(this.y=W,this.landedHard=this.vy<-9,this.airborne=!1,this.vy=0,this.vF*=.96)),this.speed=Math.hypot(this.vx,this.vz),this.slip=be(Math.abs(this.driftAngle)/.85),this.distance+=this.speed*t,this.maxSpeedSeen=Math.max(this.maxSpeedSeen,this.speed);const K=[0,10,21,33,45,68];let k=1;for(let V=1;V<K.length;V++){if(this.vF>=K[V-1]&&this.vF<K[V]){k=V;break}k=5}this.gear=this.reversing?0:k;const rt=K[this.gear===0?0:this.gear-1],dt=K[this.gear===0?1:this.gear];this.rpm=Nt((this.vF-rt)/Math.max(1,dt-rt),0,1),this.wheelSpin+=(this.vF/.46+(this.drifting?9:0))*t;const _t=Nt(-this.vL*.022,-.26,.26),Ot=Nt(_t-m*Nt(this.vF/40,0,1)*.1,-.3,.3),Jt=Nt((this.inBrake>0&&this.vF>2?.05:this.inThrottle>0?-.03:0)+(this.airborne?Nt(this.vy*.012,-.16,.22):0),-.2,.2);this.roll+=(Ot-this.roll)*Math.min(1,8*t),this.pitch+=(Jt-this.pitch)*Math.min(1,6*t),this.x+=this.vx*t,this.z+=this.vz*t}}const Kg=36,yc=54,Zg=150,wa=[],Tc=[];function $g(s,t,e){if(s.state==="GONE")return;if(s.state==="WRECK"){s.vx*=Math.exp(-2.4*t),s.vz*=Math.exp(-2.4*t),s.heading+=s.wreckSpin*t,s.wreckSpin*=Math.exp(-1.5*t),s.x+=s.vx*t,s.z+=s.vz*t,s.stateT-=t,s.stateT<=0&&(s.state="GONE");return}const n=Math.sin(s.heading),i=Math.cos(s.heading),r=i,a=-n;let o=s.vx*n+s.vz*i,l=s.vx*r+s.vz*a;if(s.state==="STAGGER"){s.stateT-=t;const c=Math.hypot(s.vx,s.vz)>3?Ze(s.vx,s.vz):s.heading,h=ye(c-s.heading);s.heading=ye(s.heading+Nt(h,-1,1)*(.9+s.skill)*t),o*=Math.exp(-1.6*t),l*=Math.exp(-1.1*t),(s.stateT<=0||Math.abs(h)<.35&&Math.abs(o)>2)&&(s.state="DRIVE")}else if(s.state==="SPAWN")s.stateT-=t,o+=s.accel*1.4*t,s.stateT<=0&&(s.state="DRIVE");else{const c=ye(s.targetHeading-s.heading),h=Math.abs(c)>.45&&o>16,u=h?2.6-s.skill*.7:5.2;if(l*=Math.exp(-u*t),s.blocked)o*=Math.exp(-6*t);else{const g=s.desiredSpeed-o;g>0?o+=Math.min(s.accel*t,g):o-=Math.min(Ds[s.type].accel*2.2*t,-g),o=Nt(o,-7,s.top)}const d=s.turn*Nt(1.9/(1+Math.abs(o)*.055),.55,1.9),f=s.role==="PIT"&&s.pitPhase==="EXECUTE"?1.35:1;s.heading=ye(s.heading+Nt(c,-d*t*f,d*t*f)),h&&(o*=Math.exp(-.22*t))}s.speed=o,s.vx=n*o+r*l,s.vz=i*o+a*l,s.x+=s.vx*t,s.z+=s.vz*t,s.y=0,s.hitCd-=t,s.pitT-=t,s.ramT-=t,s.health<s.maxHealth*.35&&(s.smokeT-=t,s.smokeT<=0&&(s.smokeT=.12,s.smokeEmit=!0))}function Jg(s,t,e){if(s.state==="GONE"||s.state==="WRECK"||s.state==="STAGGER")return;const{player:n,city:i,graph:r}=t;if(s.role==="PATROL"){if(s.pathT-=t.dt,s.pathT<=0||s.wpReached){const d=r.randomNode();s.targetX=r.nodeX(d),s.targetZ=r.nodeZ(d),s.pathT=4,s.wpReached=!1}Rn(s,s.targetX,s.targetZ),Ec(s,t,!1);return}if(s.role==="BLOCK"){if(s.hidden)if(de(s.x,s.z,n.x,n.z)<85)s.hidden=!1,s.role="INTERCEPT",s.desiredSpeed=s.top;else{s.desiredSpeed=0;return}if(de(s.x,s.z,n.x,n.z)>130){s.targetHeading=s.blockHeading,s.desiredSpeed=0,s.blocked=!0;return}s.blocked=!1,s.role="CHASE",s.laneOffset=di(s.id);return}const a=de(s.x,s.z,n.x,n.z),o=Math.sin(n.heading),l=Math.cos(n.heading),c=l,h=-o;if(s.role==="PIT"){jg(s,t,a);return}if(s.role==="BOX"){if(n.speed>$n.escapeSpeed||a>90){s.role="CHASE",s.laneOffset=di(s.id);return}const d=Nt(a-4,$n.ringMin,$n.ringStart),f=Math.min($n.ringStart,d),g=Math.sin(s.slotAngle),x=Math.cos(s.slotAngle),m=n.x+g*f+n.vx*.25,p=n.z+x*f+n.vz*.25;Rn(s,m,p);const S=Ze(n.x-s.x,n.z-s.z);a<f+6&&(s.targetHeading=ye(s.targetHeading*.4+S*.6)),s.desiredSpeed=Nt(n.speed+2.5,2.5,16)*(1+s.skill*.1),s.pathT=.1;return}if(s.role==="RAM"){if(a>260||n.speed>s.top+12){s.role="CHASE",s.laneOffset=di(s.id);return}s.ramT<=-3.5&&(s.ramT=Us.burstTime);const d=s.ramT>0,f=Nt(a/Math.max(12,s.top),.05,1.1),g=s.id%2===0?1:-1,x=n.x+n.vx*f*.35-o*1.2+c*g*.9,m=n.z+n.vz*f*.35-l*1.2+h*g*.9;Rn(s,x,m),s.desiredSpeed=d?s.top:n.speed+6,s.pathT=.1;return}if(s.role==="INTERCEPT"&&a<yc*3.2){let d=n.x,f=n.z;for(let m=0;m<2;m++){const p=de(s.x,s.z,d,f),S=Math.max(6,s.top-n.speed*.4),v=Nt(p/S,.1,3.2);d=n.x+n.vx*v,f=n.z+n.vz*v}Rn(s,d,f),s.desiredSpeed=s.top*(1+t.aggro*.06);const g=(s.x-n.x)*o+(s.z-n.z)*l,x=(s.x-n.x)*c+(s.z-n.z)*h;t.heat>=2&&g>.5&&g<18&&Math.abs(x)<3.8&&n.speed>14?(s.desiredSpeed=Math.max(6,n.speed*.45),s.pathT=.1):s.pathT=.35,t.heat>=2&&a<Kg&&Math.abs(ye(s.heading-n.heading))<.8&&n.speed>8&&(s.role="RAM",s.ramT=Us.burstTime);return}if(s.laneT-=t.dt,s.laneT<=0&&(s.laneT=ut(4,9),s.laneOffset=di(s.id)),n.speed<8)Rn(s,n.x+c*s.laneOffset*.5,n.z+h*s.laneOffset*.5),s.desiredSpeed=Nt(a*.6,3,14),s.pathT=.2;else{const d=Nt(a*.55,9,30),f=Nt(d/Math.max(10,n.speed+8),.2,1.4),g=n.x+n.vx*f+c*s.laneOffset,x=n.z+n.vz*f+h*s.laneOffset;if(s.targetX=g,s.targetZ=x,a<yc){Rn(s,g,x);let m=1;a>200?m=1.22:a>120?m=1.1:a<18&&(m=.98);const p=n.speed*m+(a-d)*.25;s.desiredSpeed=Nt(p,0,s.top)*(1+t.aggro*.05),s.pathT=.4}else Ec(s,t,!0,g,x);a<55&&s.speed>n.speed*.9&&n.speed>6&&(s.type==="INTERCEPTOR"||s.type==="SUPER"||s.skill>.55)&&(s.laneOffset=di(s.id+Math.floor(t.time)))}if(s.state==="DRIVE"&&Math.abs(s.speed)<1.6&&!s.blocked?(s.stuckT+=s.thinkInterval,s.stuckT>1.2&&(s.revT=.8,s.stuckT=0,s.pathT=0)):s.state==="DRIVE"&&(s.stuckT=0),s.revT>0){s.revT-=s.thinkInterval,s.desiredSpeed=-6,s.targetHeading=ye(s.targetHeading+.6);return}const u=Math.abs(ye(s.targetHeading-s.heading));if(u>.5&&Math.abs(s.speed)>14){const d=de(s.x,s.z,s.targetX,s.targetZ),f=be(1-d/40);s.desiredSpeed*=1-.55*be((u-.5)/1.1)*(.45+.55*f)}Qg(s,t),tv(s,i)}function jg(s,t,e){const n=t.player,i=Math.sin(n.heading),r=Math.cos(n.heading),a=r,o=-i,l=s.pitSide;if(e>Zg||s.pitT<-3){s.role="CHASE",s.laneOffset=di(s.id),s.pitT=Math.min(s.pitT,-7.5+ut(0,2));return}const c=(s.x-n.x)*i+(s.z-n.z)*r,h=(s.x-n.x)*a+(s.z-n.z)*o,u=Math.abs(h-fn.sideOffset*l);if(s.pitPhase==="APPROACH"){const d=n.x-i*5+a*l*(fn.sideOffset+2.2)+n.vx*.25,f=n.z-r*5+o*l*(fn.sideOffset+2.2)+n.vz*.25;Rn(s,d,f),s.desiredSpeed=Nt(n.speed+Math.max(3,n.speed*.22),8,s.top),e<22&&u<3.4&&(s.pitPhase="ALIGN")}else if(s.pitPhase==="ALIGN"){const d=n.x+a*l*fn.sideOffset-i*.9,f=n.z+o*l*fn.sideOffset-r*.9;Rn(s,d,f),de(s.x,s.z,d,f)<6&&(s.targetHeading=ye(n.heading+ye(s.targetHeading-n.heading)*.3)),s.desiredSpeed=Nt(n.speed+.8,6,s.top);const g=u<fn.alignWindow&&Math.abs(c+1.4)<3.2,x=Math.abs(s.speed-n.speed)<6,m=Math.abs(ye(s.heading-n.heading))<.85;g&&x&&m&&n.speed>9?(s.pitPhase="EXECUTE",s.pitT=.75):e>30&&(s.pitPhase="APPROACH")}else s.pitPhase==="EXECUTE"&&(s.targetHeading=ye(n.heading-l*.95),s.desiredSpeed=Nt(n.speed+fn.executeSpeedBoost,8,s.top),s.pitT<=0&&(s.pitPhase="DONE",s.role="CHASE",s.laneOffset=di(s.id),s.pitT=-7.5))}function di(s){const t=s*2654435761%1e3/1e3;return(Math.floor(t*3)-1)*3.4}function Rn(s,t,e){s.targetHeading=Ze(t-s.x,e-s.z),s.targetX=t,s.targetZ=e}function Qg(s,t){if(Math.abs(s.speed)<4.5)return;const e=t.neighbors(s.x,s.z,16,Tc);if(e===0)return;const n=Math.sin(s.heading),i=Math.cos(s.heading);let r=0,a=0;for(let o=0;o<e;o++){const l=Tc[o],c=l.x-s.x,h=l.z-s.z,u=Math.hypot(c,h)||1,d=(c*n+h*i)/u;if(d<.2)continue;const g=c*i-h*n>0?-1:1,x=be(d)*(1-be(u/16))*be(1.6-u/10);r+=g*x,d>.75&&u<s.r+l.r+2.5&&a++}r!==0&&(s.targetHeading=ye(s.targetHeading+Nt(r,-.6,.6)*.55)),a>0&&(s.desiredSpeed*=1-.18*a,a>1&&(s.pathT=0))}function tv(s,t){const e=Math.abs(s.speed);if(e<10)return;const n=Nt(6+e*.42,6,26),i=s.heading;let r=0,a=0;for(const o of[-.32,0,.32]){const l=i+o,c=s.x+Math.sin(l)*n,h=s.z+Math.cos(l)*n;if(t.resolveCircle(c,h,1.8,wa),wa.length>0){const u=wa[0],d=Ze(u.nx,u.nz),f=o===0?1.6:1;a+=ye(d-i)*f,r=Math.max(r,f)}}r>0&&(s.targetHeading=ye(s.targetHeading+Nt(a,-1.1,1.1)*.4),r>1.2&&(s.desiredSpeed*=.72))}function Ec(s,t,e,n,i){const{graph:r,player:a}=t;s.pathT-=s.thinkInterval;const o=n!==void 0&&i!==void 0;if(s.pathT<=0){s.pathT=.4+Math.random()*.25;const d=r.nearestNode(s.x,s.z),f=o?n:a.x,g=o?i:a.z,x=r.nextHop(d,f,g);x?(s.wpX=x.x,s.wpZ=x.z,s.wpReached=!1):(s.wpX=f,s.wpZ=g,s.wpReached=!0)}!s.wpReached&&de(s.x,s.z,s.wpX,s.wpZ)<15&&(s.pathT=0),Rn(s,s.wpX,s.wpZ);const l=Ze(s.wpX-s.x,s.wpZ-s.z),c=de(s.x,s.z,s.wpX,s.wpZ);let h=0;if(c<42){const d=Ze((o?n:a.x)-s.wpX,(o?i:a.z)-s.wpZ);h=Math.abs(ye(d-l))}const u=Math.max(h,Math.abs(ye(s.targetHeading-s.heading)));s.desiredSpeed=s.top*(e?1:.6)*(u>.55&&c<60?be(1-(u-.55)*.55)*.75+.25:1)}const ev=8;class nv{constructor(t,e){w(this,"police",[]);w(this,"helis",[]);w(this,"drones",[]);w(this,"spikes",[]);w(this,"events",[]);w(this,"heat",1);w(this,"heatName","PURSUIT");w(this,"targetCount",15);w(this,"aggro",0);w(this,"lead",.6);w(this,"waveT",10);w(this,"roadblockT",20);w(this,"ambushT",26);w(this,"droneT",4);w(this,"trickleT",1);w(this,"biasT",0);w(this,"tacticsT",.8);w(this,"spikeT",16);w(this,"chatterT",12);w(this,"boxT",0);w(this,"boxing",!1);w(this,"headingBuckets",new Array(8).fill(.01));w(this,"nextId",1);w(this,"freeEnts",[]);w(this,"meshes");w(this,"fx");w(this,"thinkFrame",0);w(this,"neighborHash",new Ir(22));w(this,"neighborScratch",[]);w(this,"stats",{activeCount:0,wreckedCount:0,maxSimultaneous:0,totalWrecked:0});w(this,"ctxCache",null);this.meshes=t,this.fx=e}reset(){for(const t of this.police)t.active&&(t.state="GONE",t.active=!1,this.meshes.freeSlot(t.type,t.slot));this.police.length=0,this.freeEnts.length=0;for(const t of this.helis)t.active=!1;for(const t of this.drones)t.active=!1;for(const t of this.spikes)t.active=!1,this.meshes.freeSpikeSlot(t.mesh);this.spikes.length=0,this.heat=1,this.heatName=dn[0].name,this.targetCount=dn[0].min,this.aggro=0,this.lead=.6,this.waveT=10,this.roadblockT=20,this.ambushT=26,this.droneT=4,this.trickleT=1,this.tacticsT=.8,this.spikeT=16,this.chatterT=12,this.boxT=0,this.boxing=!1,this.headingBuckets.fill(.01),this.stats={activeCount:0,wreckedCount:0,maxSimultaneous:0,totalWrecked:0},this.events.length=0}update(t,e,n,i,r,a){this.thinkFrame++;const o=this.heat;if(this.updateHeat(n),a&&this.heat>o&&this.chatter(`ESCALATING TO ${this.heatName}. ALL AVAILABLE UNITS RESPOND.`),this.biasT-=t,this.biasT<=0){this.biasT=1.2;for(let f=0;f<8;f++)this.headingBuckets[f]*=.92;const u=(e.heading%(Math.PI*2)+Math.PI*2)%(Math.PI*2),d=Math.floor(u/(Math.PI/4))%8;this.headingBuckets[d]+=1,this.headingBuckets[(d+1)%8]+=.4}const l=this.pickBiasedDirection();this.neighborHash.clear();for(const u of this.police)!u.active||u.state==="GONE"||u.hidden||Math.abs(u.x-e.x)>240||Math.abs(u.z-e.z)>240||this.neighborHash.insert({x:u.x,z:u.z,r:u.r,heading:u.heading},u.r);if(a){if(this.trickleT-=t,this.trickleT<=0&&this.stats.activeCount<Math.min(this.targetCount,r)){this.trickleT=Math.max(.25,1.4-this.aggro*.5-this.heat*.08);const u=Math.min(this.targetCount,r)-this.stats.activeCount,d=Math.min(Math.ceil(u/3),8);this.spawnWave(d,e,i,l,!1)}if(this.waveT-=t,this.waveT<=0&&(this.waveT=ut(13,19)-this.aggro*4-this.heat*.6,this.stats.activeCount<r)){const u=6+this.heat*2;this.spawnWave(u,e,i,l,!0),this.events.push({t:"warn"}),this.chatter(`REINFORCEMENTS EN ROUTE. ${Math.round(u)} UNITS JOINING THE PURSUIT.`)}if(this.tacticsT-=t,this.tacticsT<=0&&(this.tacticsT=.9,this.runTactics(e,n)),this.heat>=2&&(this.roadblockT-=t,this.roadblockT<=0&&(this.roadblockT=ut(20,32)-this.aggro*8-this.heat,this.spawnRoadblock(e,i))),this.heat>=3&&(this.ambushT-=t,this.ambushT<=0&&(this.ambushT=ut(16,26),this.spawnAmbush(e,i))),this.updateHelis(t,e,n),this.heat>=3&&this.helis.filter(u=>u.active).length<(this.heat>=5?2:1)&&(this.spawnHeli(e),this.events.push({t:"heli"})),this.heat>=4){this.updateDrones(t,e,i);const u=this.heat>=5?10:6;this.droneT-=t,this.droneT<=0&&this.drones.filter(d=>d.active).length<u&&(this.droneT=ut(4,7),this.spawnDrone(e,i))}this.heat>=4&&(this.spikeT-=t,this.spikeT<=0&&this.spikes.filter(u=>u.active).length<3&&(this.spikeT=ut(14,24)-this.heat,this.deploySpikeTrap(e,i))),this.updateSpikes(t,e,a),this.chatterT-=t,this.chatterT<=0&&(this.chatterT=ut(16,26),this.chatterFlavor(e))}let c=0,h=0;for(let u=this.police.length-1;u>=0;u--){const d=this.police[u];if(!d.active)continue;if(d.state==="GONE"){this.meshes.freeSlot(d.type,d.slot),d.active=!1,this.freeEnts.push(d),this.police.splice(u,1);continue}const f=de(d.x,d.z,e.x,e.z);if(f>760&&n-d.lastSeen>14&&d.state!=="WRECK"){d.state="GONE";continue}if(f<400&&(d.lastSeen=n),d.smokeEmit&&(d.smokeEmit=!1,this.fx.spawnSmoke(d.x,1.2,d.z,1,!0)),d.state==="WRECK")h++,d.smokeT-=t,d.smokeT<=0&&(d.smokeT=.15,this.fx.spawnSmoke(d.x,1,d.z,1,!0),Math.random()<.2&&this.fx.spawnSpark(d.x,.8,d.z,2,1.5,3));else{c++;const g=d.role==="PIT"||d.role==="BOX"||d.role==="RAM";let x=f<70?0:f<150?.06:f<300?.14:.24;if(g&&f<220&&(x=Math.min(x,.05)),d.thinkInterval=Math.max(x,.033),d.thinkT-=t,d.thinkT<=0){d.thinkT=d.thinkInterval;const m=this.getCtx(e,i,t,n);Jg(d,m)}}$g(d,t)}this.stats.activeCount=c,this.stats.wreckedCount=h,c>this.stats.maxSimultaneous&&(this.stats.maxSimultaneous=c),this.meshes.syncSpikes(this.spikes)}getCtx(t,e,n,i){return this.ctxCache||(this.ctxCache={player:t,city:e,graph:e.graph,dt:n,time:i,lead:this.lead,aggro:this.aggro,heat:this.heat,neighbors:(r,a,o,l)=>{const c=this.neighborHash.query(r,a,o,this.neighborScratch);for(let h=0;h<c.length;h++){const u=c[h];u.x===r&&u.z===a||l.push(u)}return l.length}}),this.ctxCache.dt=n,this.ctxCache.time=i,this.ctxCache.lead=this.lead,this.ctxCache.aggro=this.aggro,this.ctxCache.heat=this.heat,this.ctxCache}runTactics(t,e){t.speed<$n.triggerSpeed||t.spinT>.25?this.boxT+=.9:this.boxT=Math.max(0,this.boxT-.6),!this.boxing&&this.boxT>1.2&&t.speed<$n.slowSpeed&&this.heat>=2&&this.deployBoxIn(t),this.boxing&&t.speed>$n.escapeSpeed&&(this.boxing=!1,this.chatter("SUSPECT IS MOBILE AGAIN. ALL UNITS, RESUME PURSUIT."));const i=this.heat>=5?4:this.heat>=4?3:this.heat>=3?2:this.heat>=2?1:0,r=this.police.filter(l=>l.active&&l.role==="PIT").length;if(r<i&&t.speed>12){const l=this.police.filter(c=>c.active&&c.state==="DRIVE"&&c.role==="CHASE"&&c.pitT<=-1.5&&c.speed>12&&(c.type==="INTERCEPTOR"||c.type==="SUPER"||c.type==="SEDAN")).sort((c,h)=>de(c.x,c.z,t.x,t.z)-de(h.x,h.z,t.x,t.z)).slice(0,i-r);for(const c of l)c.role="PIT",c.pitPhase="APPROACH",c.pitSide=Math.random()<.5?1:-1,c.pitT=12,c.laneOffset=0;l.length>0&&(this.chatter("ALL UNITS, MOVE TO PIT MANEUVER. TAKE OUT HIS REAR QUARTER."),this.events.push({t:"pitwarn",side:l[0].pitSide}))}const a=this.heat>=5?6:this.heat>=4?4:this.heat>=3?2:this.heat>=2?1:0,o=this.police.filter(l=>l.active&&l.role==="RAM").length;if(o<a&&t.speed>8){const l=this.police.filter(h=>h.active&&h.state==="DRIVE"&&(h.role==="CHASE"||h.role==="INTERCEPT")).sort((h,u)=>de(h.x,h.z,t.x,t.z)-de(u.x,u.z,t.x,t.z)).slice(0,a-o);let c=[];for(const h of l)(h.type==="TRUCK"||h.type==="SUV"||this.heat>=4||de(h.x,h.z,t.x,t.z)<120)&&(h.role="RAM",h.ramT=Us.burstTime,c.push(h.id));c.length>0&&this.chatter(`UNITS ${c.slice(0,3).join(", ")}: HEAVY CONTACT AUTHORIZED. RAM THE SUSPECT.`)}}deployBoxIn(t){const e=this.police.filter(i=>i.active&&i.state==="DRIVE"&&i.role!=="BLOCK"&&!i.hidden&&de(i.x,i.z,t.x,t.z)<120).sort((i,r)=>de(i.x,i.z,t.x,t.z)-de(r.x,r.z,t.x,t.z)).slice(0,$n.units);if(e.length<4)return;this.boxing=!0;const n=Ze(t.vx,t.vz);for(let i=0;i<e.length;i++){const r=e[i];r.role="BOX",r.boxSlot=i,r.slotAngle=n+i/e.length*Math.PI*2+ut(-.12,.12),r.pathT=0,r.pitT=Math.max(r.pitT,2)}this.events.push({t:"box"}),this.chatter("HE IS STOPPING. BOX HIM IN — SEAL EVERY EXIT.")}updateHeat(t){this.aggro=Nt((t-45)/120,0,1),this.lead=.55+Nt(t/60,0,1)*.75+this.aggro*.5;let e=0;for(let o=dn.length-1;o>=0;o--)if(t>=dn[o].t){e=o;break}const n=dn[e],i=dn[Math.min(e+1,dn.length-1)],r=Math.max(1,i.t-n.t),a=e===dn.length-1?Nt((t-n.t)/60,0,1):Nt((t-n.t)/r,0,1);this.heat=e+1,this.heatName=n.name,this.targetCount=Math.round(n.min+(n.max-n.min)*a),this.targetCount=Math.min(this.targetCount,vc)}pickBiasedDirection(){let t=0,e=-1;for(let n=0;n<8;n++)this.headingBuckets[n]>e&&(e=this.headingBuckets[n],t=n);return t*(Math.PI/4)+Math.PI/8}chatter(t){this.events.push({t:"dispatch",text:t})}chatterFlavor(t){const e=[`SUSPECT ${t.speed>40?"STILL AT SPEED":"SLOWING DOWN"} — ${Math.round(t.speed*3.6)} KM/H.`,"AIR ONE HAS THE EYE ON HIM. DO NOT LOSE THE LIGHT.","HE IS DRIVING LIKE A MAN WHO KNOWS THIS ENDS BADLY.","ALL UNITS MAINTAIN. WEAR HIM DOWN. HE CANNOT RUN FOREVER.",`SUSPECT IS IN THE ${this.quadrant(t)} GRID. CONVERGE.`,"DISPATCH: BACKUP UNITS STAGING THREE BLOCKS OUT."];this.chatter(Ea(e))}quadrant(t){const e=t.z>0?"NORTH":"SOUTH",n=t.x>0?"EAST":"WEST";return`${e}-${n}`}pickType(){const t=this.heat,e=[["SEDAN",1],["INTERCEPTOR",t>=2?.7:0],["SUV",t>=2?.45:0],["SUPER",t>=4?.35:0],["TRUCK",t>=5?.18:0]];let n=0;for(const[,r]of e)n+=r;let i=Math.random()*n;for(const[r,a]of e)if(i-=a,i<=0)return r;return"SEDAN"}acquire(t,e,n,i,r,a=!1){let o=this.freeEnts.pop(),l=t,c=-1;if(o){if(c=this.meshes.allocSlot(l),c===-1&&(l="SEDAN",c=this.meshes.allocSlot(l),c===-1))return this.freeEnts.push(o),null}else{if(this.police.length>=vc||(l=t,c=this.meshes.allocSlot(l),c===-1&&(l="SEDAN",c=this.meshes.allocSlot(l),c===-1)))return null;o=this.makeEnt(l,c)}const h=Ds[l];return o.type=l,o.slot=c,o.active=!0,o.x=e,o.z=n,o.y=0,o.vx=Math.sin(i)*6,o.vz=Math.cos(i)*6,o.heading=i,o.role=r,o.state="SPAWN",o.stateT=.55,o.health=h.health,o.maxHealth=h.health,o.r=h.r,o.mass=h.mass,o.accel=h.accel,o.turn=h.turn,o.top=h.top*(1+(this.heat-1)*.03),o.stuckT=0,o.revT=0,o.thinkT=ut(0,.1),o.thinkInterval=.1,o.desiredSpeed=o.top,o.targetHeading=i,o.blocked=!1,o.wpX=e,o.wpZ=n,o.wpReached=!0,o.pathT=0,o.slotAngle=0,o.hidden=a,o.flashPhase=ut(0,Math.PI*2),o.hitCd=.5,o.nearMissCd=1,o.lastSeen=0,o.smokeT=0,o.smokeEmit=!1,o.wreckSpin=0,o.wheelSpin=0,o.wheelVis=!1,o.speed=6,o.laneOffset=iv(o.id),o.laneT=ut(3,8),o.pitSide=Math.random()<.5?1:-1,o.pitPhase="DONE",o.pitT=-ut(1,6),o.ramT=0,o.boxSlot=0,o.skill=Nt(.3+(this.heat-1)*.08+Math.random()*.25,.3,.95),o.spinT=0,o.id=this.nextId++,this.police.push(o),o}makeEnt(t,e){const n=Ds[t];return{active:!0,id:this.nextId++,type:t,role:"CHASE",state:"SPAWN",x:0,z:0,y:0,vx:0,vz:0,heading:0,speed:0,health:n.health,maxHealth:n.health,r:n.r,mass:n.mass,accel:n.accel,top:n.top,turn:n.turn,stateT:.5,stuckT:0,revT:0,thinkT:0,thinkInterval:.1,desiredSpeed:0,targetHeading:0,blocked:!1,wpX:0,wpZ:0,wpReached:!0,targetX:0,targetZ:0,pathT:0,node:0,slotAngle:0,hidden:!1,flashPhase:ut(0,6.28),hitCd:0,nearMissCd:1,blockX:0,blockZ:0,blockHeading:0,lastSeen:0,smokeT:0,smokeEmit:!1,wreckSpin:0,slot:e,wheelSpin:0,wheelVis:!1,laneOffset:0,laneT:5,pitSide:1,pitPhase:"DONE",pitT:0,ramT:0,boxSlot:0,skill:.5,spinT:0}}nodeAround(t,e,n,i,r,a=.6){const o=n+ut(-a,a),l=ut(i,r);let c=t+Math.sin(o)*l,h=e+Math.cos(o)*l;return c=Nt(c,-we+8,we-8),h=Nt(h,-we+8,we-8),{x:Math.round(c/it)*it,z:Math.round(h/it)*it}}spawnWave(t,e,n,i,r){const a=Le(1,3);let o=0;const l=Math.abs(e.speed)>4?Ze(e.vx,e.vz):e.heading;for(let c=0;c<a&&o<t;c++){const h=Math.random();let u="behind",d,f,g;h<.45?(u="ahead",d=Math.random()<.55?l:i,f=200,g=420):h<.7?(u="behind",d=l+Math.PI,f=170,g=340):(u="side",d=l+(Math.random()<.5?1:-1)*Math.PI/2,f=160,g=320);const x=this.nodeAround(e.x,e.z,d,f,g,u==="ahead"?.5:.8),m=x.x,p=x.z;if(de(m,p,e.x,e.z)<130)continue;const S=n.graph.roadHeadingAt(m,p),v=S===0?Math.random()<.5?0:Math.PI:Math.random()<.5?Math.PI/2:-Math.PI/2,_=Math.min(Le(3,5),t-o);for(let P=0;P<_;P++){const A=-P*9,b=m-Math.sin(v)*A+(S===0?0:ut(-3.5,3.5)),R=p-Math.cos(v)*A+(S===0?ut(-3.5,3.5):0),y=u==="ahead"?"INTERCEPT":"CHASE";this.acquire(this.pickType(),Gi(b),Gi(R),v,y),o++}}}deploySpikeTrap(t,e){const n=Math.abs(t.speed)>4?Ze(t.vx,t.vz):t.heading,i=this.nodeAround(t.x,t.z,n,150,280,.4),r=i.x,a=i.z;if(de(r,a,t.x,t.z)<120)return;const o=e.graph.roadHeadingAt(r,a)===0;this.placeSpike(r,a,o),this.chatter("SPIKE STRIP DEPLOYED ON HIS LINE. WATCH YOUR TIRES.")}placeSpike(t,e,n){const i=this.meshes.allocSpikeSlot();if(i===-1)return null;const r={active:!0,x:t,z:e,heading:n?0:Math.PI/2,len:18,life:bs.life,mesh:i};if(this.spikes.push(r),this.spikes.length>ev){const a=this.spikes.findIndex(o=>!o.active);a!==-1&&(this.meshes.freeSpikeSlot(this.spikes[a].mesh),this.spikes.splice(a,1))}return r}updateSpikes(t,e,n){for(const i of this.spikes){if(!i.active)continue;if(i.life-=t,i.life<=0){i.active=!1;continue}if(!n)continue;const r=e.x-i.x,a=e.z-i.z,o=i.heading===0?r:a,l=i.heading===0?a:r;Math.abs(o)<1.15&&Math.abs(l)<i.len/2&&!e.airborne&&(i.active=!1,e.applyDamage(bs.damage),e.tireShredT=bs.shredTime,this.events.push({t:"spike",x:e.x,z:e.z}),this.chatter("DIRECT HIT ON THE SPIKES. HIS TIRES ARE GONE."))}for(let i=this.spikes.length-1;i>=0;i--)this.spikes[i].active||(this.meshes.freeSpikeSlot(this.spikes[i].mesh),this.spikes.splice(i,1))}spawnRoadblock(t,e){const n=Math.abs(t.speed)>4?Ze(t.vx,t.vz):t.heading,i=this.nodeAround(t.x,t.z,n,220,380,.55),r=i.x,a=i.z;if(!(de(r,a,t.x,t.z)<170)){const o=e.graph.roadHeadingAt(r,a)===0,c=this.heat>=3?6:3+Le(0,1);for(let h=0;h<c;h++){const u=-8.5+h*(17/(c-1)),d=o?r:r+u,f=o?a+u:a,g=o?0:Math.PI/2,x=this.acquire(this.heat>=4&&(h===0||h===c-1)?"SUV":"SEDAN",Gi(d),Gi(f),g,"BLOCK");x&&(x.blockX=d,x.blockZ=f,x.blockHeading=g,x.vx=0,x.vz=0,x.state="DRIVE")}if(this.heat>=3){const h=Ze(t.x-r,t.z-a),u=r+Math.sin(h)*13,d=a+Math.cos(h)*13;this.placeSpike(u,d,o),this.chatter("ROADBLOCK ESTABLISHED AHEAD. SPIKES OUT FRONT.")}this.events.push({t:"roadblock"})}}spawnAmbush(t,e){const n=Math.abs(t.speed)>4?Ze(t.vx,t.vz):t.heading,i=this.nodeAround(t.x,t.z,n,180,340,.9),r=i.x,a=i.z;if(!(de(r,a,t.x,t.z)<140)){const o=e.graph.roadHeadingAt(r,a),l=o===0,c=6.5;for(let h=0;h<2;h++){const u=l?r:r+(h===0?-c:c),d=l?a+(h===0?-c:c):a,f=this.acquire("INTERCEPTOR",Gi(u),Gi(d),o===0?Math.PI/2:0,"BLOCK",!0);f&&(f.blockX=u,f.blockZ=d,f.blockHeading=f.heading,f.state="DRIVE")}this.events.push({t:"ambush"})}}spawnHeli(t){if(this.helis.length<2)this.helis.push({x:t.x+60,z:t.z+60,y:18,tx:t.x,tz:t.z,rotor:0,active:!0});else{const e=this.helis.find(n=>!n.active);e&&(e.active=!0,e.x=t.x+60,e.z=t.z+60,e.y=18)}}updateHelis(t,e,n){for(const i of this.helis){if(!i.active)continue;const r=e.x+e.vx*.9+Math.sin(n*.5)*8,a=e.z+e.vz*.9+Math.cos(n*.4)*8;i.tx=r,i.tz=a,i.x+=(r-i.x)*Math.min(1,1.6*t),i.z+=(a-i.z)*Math.min(1,1.6*t),i.y=15+Math.sin(n*.8)*1.2,i.rotor+=t*26}}spawnDrone(t,e){const n=Ze(t.vx,t.vz)+ut(-.6,.6),i=ut(120,170);let r=t.x+Math.sin(n)*i,a=t.z+Math.cos(n)*i;r=Nt(r,-we+10,we-10),a=Nt(a,-we+10,we-10);const o={active:!0,x:r,z:a,y:16,vx:0,vz:0,life:9,armed:!0};if(this.drones.push(o),this.drones.length>14){const l=this.drones.findIndex(c=>!c.active);l!==-1&&this.drones.splice(l,1)}}updateDrones(t,e,n){for(const i of this.drones){if(!i.active)continue;i.life-=t;const r=e.x+e.vx*.7,a=e.z+e.vz*.7,o=r-i.x,l=a-i.z,c=Math.hypot(o,l)||1,h=58;i.vx=o/c*h,i.vz=l/c*h,i.x+=i.vx*t,i.z+=i.vz*t;const u=c<14?1.1:Math.min(16,1.1+c*.12);if(i.y+=(u-i.y)*Math.min(1,3*t),c<2.6&&Math.abs(i.y-e.y)<2.5){i.active=!1,this.fx.spawnSpark(i.x,1,i.z,40,5,12),this.fx.spawnFlash(i.x,1,i.z,6),this.fx.spawnSmoke(i.x,1,i.z,6),e.applyDamage(9),e.vx+=o/c*-10,e.vz+=l/c*-10,this.events.push({t:"dronehit"});continue}i.life<=0&&(i.active=!1)}}wreck(t,e,n){t.state==="WRECK"||t.state==="GONE"||(t.state="WRECK",t.stateT=6,t.hidden=!1,t.wreckSpin=ut(-3,3),t.vx*=.5,t.vz*=.5,n.explosion(t.x,.6,t.z,t.type==="TRUCK"||t.type==="SUV"),this.stats.totalWrecked++,e?this.events.push({t:"wreck",x:t.x,z:t.z,byPlayer:!0}):this.events.push({t:"wreck",x:t.x,z:t.z,byPlayer:!1}))}spawnPatrols(t,e,n){for(let i=0;i<e;i++){const r=t.graph.randomNode(),a=t.graph.nodeX(r),o=t.graph.nodeZ(r);if(de(a,o,n.x,n.z)<60)continue;const l=t.graph.roadHeadingAt(a,o)===0?Ea([0,Math.PI]):Ea([Math.PI/2,-Math.PI/2]),c=this.acquire("SEDAN",a,o,l,"PATROL");c&&(c.state="DRIVE",c.desiredSpeed=14)}}}function Gi(s){return Nt(s,-we+4,we-4)}function iv(s){const t=s*2654435761%1e3/1e3;return(Math.floor(t*3)-1)*3.4}class sv{constructor(){w(this,"hash",new Ir(26));w(this,"qout",[]);w(this,"contacts",[]);w(this,"events",[]);w(this,"playerWallHits",0)}step(t,e,n,i,r,a){const o=this.events;this.hash.clear(),this.hash.insert({x:e.x,z:e.z,vx:e.vx,vz:e.vz,r:e.r,mass:1,id:0,isPlayer:!0},e.r);for(const l of n)!l.active||l.state==="GONE"||l.hidden||this.hash.insert({x:l.x,z:l.z,vx:l.vx,vz:l.vz,r:l.r,mass:l.mass,id:l.id,ent:l},l.r);this.hash.query(e.x,e.z,e.r+4,this.qout);for(const l of this.qout){if(!l.ent)continue;const c=l.ent,h=this.collide(e,c.r,1,c,t);if(h>0){const u=h,d=c.role==="RAM"&&c.ramT>0,f=.38+c.mass*.38*(d?1.6:1),g=Math.sin(e.heading),x=Math.cos(e.heading),m=x,p=-g,S=c.x-e.x,v=c.z-e.z,_=S*g+v*x,P=S*m+v*p,A=Math.abs(ye(c.heading-e.heading))<.85,b=_<-.8&&_>-4.4&&Math.abs(P)>1.1&&Math.abs(P)<4.6;if((c.role==="PIT"&&c.pitPhase==="EXECUTE"||b&&A)&&u>2.2&&P!==0){const M=Math.sign(P);e.applyPitSpin(M,u),e.applyDamage(2.5),c.state="STAGGER",c.stateT=.45+c.skill*.3,c.role="CHASE",c.pitPhase="DONE",c.pitT=-7.5,c.laneOffset=0,o.push({t:"pit",x:(e.x+c.x)/2,z:(e.z+c.z)/2,side:M,impact:u}),r.spawnFlash((e.x+c.x)/2,.9,(e.z+c.z)/2,4+u*.15)}else if(u>6&&c.hitCd<=0&&(e.applyDamage((u-6)*.85*f),c.hitCd=d?.9:.6,d)){const M=c.x-e.x,L=c.z-e.z,U=Math.hypot(M,L)||1;e.vx-=M/U*u*.22*Us.knockMul,e.vz-=L/U*u*.22*Us.knockMul}const y=(u-8)*2.1*(1+Math.min(e.speed,40)/45);if(u>8&&(c.health-=y),c.role==="RAM"&&u>6&&(c.ramT=-3.5),o.push({t:"crash",x:(e.x+c.x)/2,z:(e.z+c.z)/2,impact:u,player:!0}),u>10){const M=(c.x-e.x)*e.vz-(c.z-e.z)*e.vx;e.heading+=Math.max(-.3,Math.min(.3,M*u*.004))}r.spawnSpark((e.x+c.x)/2,.7,(e.z+c.z)/2,Math.min(26,4+u),3,2+u*.2),u>14&&r.spawnFlash((e.x+c.x)/2,.9,(e.z+c.z)/2,3+u*.1)}}for(const l of n)if(!(!l.active||l.state==="GONE"||l.hidden)){this.hash.query(l.x,l.z,l.r+3.4,this.qout);for(const c of this.qout){const h=c.ent;!h||h.id<=l.id||this.collideSoft(l,h)}}this.collideStatic(e,i,r,o,!0,t);for(const l of n)!l.active||l.state==="GONE"||l.hidden||this.collideStatic(l,i,r,o,!1,t);this.hitBarriers(e,n,i,r,o);for(const l of n){if(!l.active||l.state==="GONE"||(l.nearMissCd-=t,l.nearMissCd>0))continue;const c=Math.hypot(l.x-e.x,l.z-e.z);if(c<e.r+l.r+2.2&&c>e.r+l.r+.2){const h=Math.hypot(l.vx-e.vx,l.vz-e.vz);h>20&&e.speed>14&&(l.nearMissCd=1.6,o.push({t:"nearmiss",impact:h}))}}}collide(t,e,n,i,r){const o=i.x-t.x,l=i.z-t.z,c=t.r+e,h=o*o+l*l;if(h>c*c)return 0;let u=Math.sqrt(h),d,f;u<1e-4?(d=1,f=0,u=.001):(d=o/u,f=l/u);const g=c-u,x=1+n;t.x-=d*g*(n/x)*.8,t.z-=f*g*(n/x)*.8,i.x+=d*g*(1/x)*.8,i.z+=f*g*(1/x)*.8;const m=i.vx-t.vx,p=i.vz-t.vz,S=m*d+p*f;if(S<0){const v=-1.25*S/x,_=d*v*n,P=f*v*n,A=d*v*1,b=f*v*1;t.vx-=_,t.vz-=P,i.vx+=A,i.vz+=b;const R=-S;return R>6&&(i.stateT=Math.max(i.stateT,0),i.stuckT=0,R>12&&i.state==="DRIVE"&&(i.state="STAGGER",i.stateT=.35+R*.012)),R}return .001}collideSoft(t,e){const n=e.x-t.x,i=e.z-t.z,r=t.r+e.r,a=n*n+i*i;if(a>r*r||a<1e-6)return;const o=Math.sqrt(a),l=n/o,c=i/o,h=(r-o)*.5;t.x-=l*h,t.z-=c*h,e.x+=l*h,e.z+=c*h;const u=e.vx-t.vx,d=e.vz-t.vz,f=u*l+d*c;if(f<0){const g=-f*.5;t.vx-=l*g,t.vz-=c*g,e.vx+=l*g,e.vz+=c*g}}collideStatic(t,e,n,i,r,a){e.resolveCircle(t.x,t.z,t.r+.6,this.contacts);for(const o of this.contacts){t.x+=o.nx*o.pen,t.z+=o.nz*o.pen;const l=t.vx*o.nx+t.vz*o.nz;if(l<0){const c=-l;t.vx-=o.nx*l*1.4,t.vz-=o.nz*l*1.4;const h=-o.nz,u=o.nx,d=t.vx*h+t.vz*u;t.vx-=h*d*.18,t.vz-=u*d*.18,c>7&&(n.spawnSpark(t.x+o.nx*t.r,.6,t.z+o.nz*t.r,Math.min(20,3+c),2.4,1.5+c*.15),c>12&&n.spawnFlash(t.x,.8,t.z,2.5),r?rv(t,c):c>14&&t.health!==void 0&&t.state==="DRIVE"&&(t.health-=(c-12)*2),i.push({t:"crash",x:t.x,z:t.z,impact:c,player:r}))}}}hitBarriers(t,e,n,i,r){{const a=n.sampleBarrier(t.x,t.z,t.r);if(a)if(Math.hypot(t.vx,t.vz)>9)n.breakBarrier(a),i.spawnSpark(a.x,.8,a.z,26,4,9),i.spawnDebris(a.x,.5,a.z,5,6),r.push({t:"barrier",x:a.x,z:a.z}),t.vx*=.92,t.vz*=.92,t.applyDamage(1.5);else{const l=t.x-a.x,c=t.z-a.z,h=Math.hypot(l,c)||1,u=l/h,d=c/h;t.x+=u*.3,t.z+=d*.3;const f=t.vx*u+t.vz*d;f<0&&(t.vx-=u*f*1.3,t.vz-=d*f*1.3)}}for(const a of e){if(!a.active||a.state==="GONE"||a.hidden||a.state==="WRECK")continue;const o=n.sampleBarrier(a.x,a.z,a.r);if(o)if(Math.hypot(a.vx,a.vz)>8)n.breakBarrier(o),i.spawnSpark(o.x,.8,o.z,14,3,6),r.push({t:"barrier",x:o.x,z:o.z});else{const c=a.x-o.x,h=a.z-o.z,u=Math.hypot(c,h)||1;a.x+=c/u*.3,a.z+=h/u*.3}}}}function rv(s,t){s.applyDamage(Math.max(0,(t-11)*.8))}class av{constructor(){w(this,"ctx",null);w(this,"out",null);w(this,"layers",[]);w(this,"fileNames",["pursuit","tension","nightmare","final-stand"]);w(this,"tier",0);w(this,"filesOk",!1);w(this,"started",!1);w(this,"procTimer",null);w(this,"nextNoteTime",0);w(this,"step",0);w(this,"bpm",128);w(this,"procTargetTier",0)}async init(t,e){this.ctx=t,this.out=e;const n=await Promise.all(this.fileNames.map(i=>this.loadFile(`audio/${i}.mp3`)));this.filesOk=n.every(i=>i!==null);for(let i=0;i<4;i++){const r=this.ctx.createGain();r.gain.value=0,r.connect(e),this.layers.push({src:null,gain:r,buffer:n[i]})}this.started=!0,this.filesOk?this.playLayer(0):this.startProcedural()}async loadFile(t){if(!this.ctx)return null;try{const e=await fetch(t);if(!e.ok)return null;const n=await e.arrayBuffer();return await this.ctx.decodeAudioData(n)}catch{return null}}playLayer(t){if(!this.ctx)return;const e=this.layers[t];if(!e||!e.buffer)return;if(e.src){try{e.src.stop()}catch{}e.src=null}const n=this.ctx.createBufferSource();n.buffer=e.buffer,n.loop=!0,n.connect(e.gain),n.start(),e.src=n}setTier(t){if(t=Math.max(0,Math.min(3,t)),!this.ctx||t===this.tier)return;this.tier=t;const e=this.ctx.currentTime;for(let n=0;n<this.layers.length;n++){const i=this.layers[n].gain,r=n===t?1:0;r>0&&!this.layers[n].src&&this.playLayer(n),i.gain.cancelScheduledValues(e),i.gain.setTargetAtTime(r,e,1.2)}this.filesOk||(this.procTargetTier=t)}duck(t=.5){if(!this.ctx||!this.out)return;const e=this.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(this.out.gain.value,e),this.out.gain.linearRampToValueAtTime(t,e+.12),this.out.gain.linearRampToValueAtTime(1,e+1.4)}stop(){this.procTimer!==null&&(clearInterval(this.procTimer),this.procTimer=null);for(const t of this.layers){if(t.src){try{t.src.stop()}catch{}t.src=null}t.gain&&(t.gain.gain.value=0)}this.started=!1}startProcedural(){!this.ctx||!this.out||(this.nextNoteTime=this.ctx.currentTime+.1,this.step=0,this.procTimer=window.setInterval(()=>this.scheduler(),40))}scheduler(){if(!this.ctx)return;const t=60/this.bpm/4;for(;this.nextNoteTime<this.ctx.currentTime+.18;)this.playStep(this.step,this.nextNoteTime,t),this.nextNoteTime+=t,this.step=(this.step+1)%64}playStep(t,e,n){this.ctx,this.out;const i=this.procTargetTier,r=Math.floor(t/16),a=t%16,o=[55,58.27,61.74,65.41,73.42,77.78,82.41],l=o[0];if(a%8===0&&this.bass(e,l*(r%2===1?1.122:1),n*7,.3+i*.05),i>=2&&a%4===2&&this.bass(e,l*(r%2===1?1.122:1)*2,n*2.5,.14),i>=1&&(a===0||a===8||i>=3&&a===11)&&this.kick(e,i>=2?.5:.36),i>=1&&a%4===2&&this.hat(e,.08),i>=2&&a%2===1&&this.hat(e,.05),i>=2&&(a===4||a===12)&&this.snare(e,.3),i>=1&&a%2===0){const h=o[[0,2,4,3,5,4,2,6][t/2%8|0]%o.length];this.pluck(e,h*8,n*1.6,.075+i*.02)}t===0&&this.pad(e,n*16*4,l*4),i>=3&&(a===6||a===14)&&r%2===1&&this.pluck(e,o[6]*8,n*3,.1)}bass(t,e,n,i){const r=this.ctx,a=r.createOscillator();a.type="sawtooth",a.frequency.value=e;const o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(140,t+n);const l=r.createGain();l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(.001,t+n),a.connect(o).connect(l).connect(this.out),a.start(t),a.stop(t+n+.05)}kick(t,e){const n=this.ctx,i=n.createOscillator();i.type="sine",i.frequency.setValueAtTime(120,t),i.frequency.exponentialRampToValueAtTime(38,t+.12);const r=n.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(.001,t+.24),i.connect(r).connect(this.out),i.start(t),i.stop(t+.3)}hat(t,e){const n=this.ctx,r=n.createBuffer(1,n.sampleRate*.045,n.sampleRate),a=r.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/(a.length*.3));const o=n.createBufferSource();o.buffer=r;const l=n.createBiquadFilter();l.type="highpass",l.frequency.value=7e3;const c=n.createGain();c.gain.value=e,o.connect(l).connect(c).connect(this.out),o.start(t)}snare(t,e){const n=this.ctx,r=n.createBuffer(1,n.sampleRate*.14,n.sampleRate),a=r.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/(a.length*.4));const o=n.createBufferSource();o.buffer=r;const l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1800;const c=n.createGain();c.gain.value=e,o.connect(l).connect(c).connect(this.out),o.start(t)}pluck(t,e,n,i){const r=this.ctx,a=r.createOscillator();a.type="square",a.frequency.value=e;const o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(3e3,t),o.frequency.exponentialRampToValueAtTime(500,t+n);const l=r.createGain();l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(.001,t+n),a.connect(o).connect(l).connect(this.out),a.start(t),a.stop(t+n+.05)}pad(t,e,n){const i=this.ctx;for(const[r,a]of[[1,.045],[1.5,.03],[2,.02]]){const o=i.createOscillator();o.type="sawtooth",o.frequency.value=n*r,o.detune.value=(Math.random()*2-1)*8;const l=i.createBiquadFilter();l.type="lowpass",l.frequency.value=300;const c=i.createGain();c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(a,t+e*.3),c.gain.linearRampToValueAtTime(.001,t+e),o.connect(l).connect(c).connect(this.out),o.start(t),o.stop(t+e)}}}class ov{constructor(){w(this,"ctx",null);w(this,"master");w(this,"musicBus");w(this,"sfxBus");w(this,"engineBus");w(this,"music",new av);w(this,"engOsc1",null);w(this,"engOsc2",null);w(this,"engNoise",null);w(this,"engNoiseFilter",null);w(this,"engGain1");w(this,"engGain2");w(this,"engGainN");w(this,"skidSrc",null);w(this,"skidGain");w(this,"skidFilter");w(this,"windSrc",null);w(this,"windGain");w(this,"sirens",[]);w(this,"noiseBuffer",null);w(this,"heartT",0);w(this,"heliSrc",null);w(this,"heliGain");w(this,"heliPanner",null);w(this,"heliLfo",null);w(this,"heliLfoGain");w(this,"masterFilter",null);w(this,"volumes",{music:.8,sfx:.9,engine:.75});w(this,"ready",!1)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.master=e.createGain(),this.masterFilter=e.createBiquadFilter(),this.masterFilter.type="lowpass",this.masterFilter.frequency.value=2e4,this.master.connect(this.masterFilter).connect(e.destination),this.musicBus=e.createGain(),this.sfxBus=e.createGain(),this.engineBus=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.musicBus.connect(n),this.sfxBus.connect(n),this.engineBus.connect(n),n.connect(this.master),this.applyVolumes(),this.buildEngine(),this.buildSkid(),this.buildWind(),this.buildSirens(),this.buildHeli(),this.ready=!0,this.music.init(e,this.musicBus)}noise(){const t=this.ctx;if(this.noiseBuffer)return this.noiseBuffer;const e=t.sampleRate*1.2,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return this.noiseBuffer=n,n}applyVolumes(){this.ctx&&(this.musicBus.gain.value=this.volumes.music,this.sfxBus.gain.value=this.volumes.sfx,this.engineBus.gain.value=this.volumes.engine)}setVolumes(t,e,n){this.volumes={music:t,sfx:e,engine:n},this.applyVolumes()}buildEngine(){const t=this.ctx;this.engOsc1=t.createOscillator(),this.engOsc1.type="sawtooth",this.engOsc2=t.createOscillator(),this.engOsc2.type="square",this.engGain1=t.createGain(),this.engGain1.gain.value=0,this.engGain2=t.createGain(),this.engGain2.gain.value=0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=900,this.engOsc1.connect(this.engGain1).connect(e).connect(this.engineBus),this.engOsc2.connect(this.engGain2).connect(this.engineBus),this.engOsc1.start(),this.engOsc2.start(),this.engNoise=t.createBufferSource(),this.engNoise.buffer=this.noise(),this.engNoise.loop=!0,this.engNoiseFilter=t.createBiquadFilter(),this.engNoiseFilter.type="bandpass",this.engNoiseFilter.frequency.value=500,this.engNoiseFilter.Q.value=.6,this.engGainN=t.createGain(),this.engGainN.gain.value=0,this.engNoise.connect(this.engNoiseFilter).connect(this.engGainN).connect(this.engineBus),this.engNoise.start()}buildSkid(){const t=this.ctx;this.skidSrc=t.createBufferSource(),this.skidSrc.buffer=this.noise(),this.skidSrc.loop=!0,this.skidFilter=t.createBiquadFilter(),this.skidFilter.type="bandpass",this.skidFilter.frequency.value=950,this.skidFilter.Q.value=2.2,this.skidGain=t.createGain(),this.skidGain.gain.value=0,this.skidSrc.connect(this.skidFilter).connect(this.skidGain).connect(this.sfxBus),this.skidSrc.start()}buildWind(){const t=this.ctx;this.windSrc=t.createBufferSource(),this.windSrc.buffer=this.noise(),this.windSrc.loop=!0;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=420,this.windGain=t.createGain(),this.windGain.gain.value=0,this.windSrc.connect(e).connect(this.windGain).connect(this.sfxBus),this.windSrc.start()}buildSirens(){const t=this.ctx;for(let e=0;e<Rg;e++){const n=t.createOscillator();n.type="triangle",n.frequency.value=720;const i=t.createOscillator();i.type="sine",i.frequency.value=.62+e*.07;const r=t.createGain();r.gain.value=165,i.connect(r).connect(n.frequency);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=2400;const o=t.createGain();o.gain.value=0;const l=t.createPanner();l.panningModel="equalpower",l.distanceModel="exponential",l.refDistance=14,l.maxDistance=320,l.rolloffFactor=1.6,n.connect(a).connect(o).connect(l).connect(this.sfxBus),n.start(),i.start(),this.sirens.push({osc:n,lfo:i,lfoGain:r,gain:o,panner:l,filter:a,phase:Math.random()*6})}}buildHeli(){const t=this.ctx;this.heliSrc=t.createBufferSource(),this.heliSrc.buffer=this.noise(),this.heliSrc.loop=!0;const e=t.createBiquadFilter();e.type="bandpass",e.frequency.value=220,e.Q.value=.8,this.heliLfo=t.createOscillator(),this.heliLfo.type="square",this.heliLfo.frequency.value=13,this.heliLfoGain=t.createGain(),this.heliLfoGain.gain.value=.5;const n=t.createGain();n.gain.value=.5,this.heliLfo.connect(this.heliLfoGain).connect(n.gain),this.heliPanner=t.createPanner(),this.heliPanner.panningModel="equalpower",this.heliPanner.distanceModel="exponential",this.heliPanner.refDistance=20,this.heliPanner.maxDistance=260,this.heliGain=t.createGain(),this.heliGain.gain.value=0,this.heliSrc.connect(e).connect(n).connect(this.heliGain).connect(this.heliPanner).connect(this.sfxBus),this.heliSrc.start(),this.heliLfo.start()}update(t,e,n,i,r,a,o,l,c){if(!this.ready||!this.ctx)return;const h=this.ctx,u=h.currentTime,d=h.listener;d.positionX?(d.positionX.value=r,d.positionY.value=a,d.positionZ.value=o,d.forwardX.value=0,d.forwardY.value=-.4,d.forwardZ.value=1,d.upX.value=0,d.upY.value=1,d.upZ.value=0):d.setPosition(r,a,o);const f=!l&&e.health>0,x=40+e.rpm*82,m=Nt(e.speed/66,0,1)*30;if(this.engOsc1){const _=x+m+(e.nitroActive?26:0);this.engOsc1.frequency.setTargetAtTime(_,u,.03),this.engOsc2.frequency.setTargetAtTime(_*.5,u,.03);const P=f?.16+e.inThrottle*.2+(e.nitroActive?.14:0):0;this.engGain1.gain.setTargetAtTime(P,u,.08),this.engGain2.gain.setTargetAtTime(P*.4,u,.08),this.engNoiseFilter.frequency.setTargetAtTime(320+e.speed*9,u,.1),this.engGainN.gain.setTargetAtTime(f?.02+e.inThrottle*.05:0,u,.1)}const p=f?be(e.slip*(e.speed>6?1:0)):0;this.skidGain.gain.setTargetAtTime(p*.3,u,.05),this.skidFilter.frequency.setTargetAtTime(650+p*1e3,u,.1),this.windGain.gain.setTargetAtTime(f?be((e.speed-18)/60)*.16:0,u,.15);const S=n.filter(_=>_.active&&(_.state==="DRIVE"||_.state==="SPAWN"||_.state==="STAGGER")).sort((_,P)=>de(_.x,_.z,e.x,e.z)-de(P.x,P.z,e.x,e.z));for(let _=0;_<this.sirens.length;_++){const P=this.sirens[_],A=S[_];if(A&&!l){P.panner.positionX?P.panner.positionX.value=A.x:P.panner.setPosition(A.x,1,A.z),P.panner.positionZ&&(P.panner.positionZ.value=A.z),P.panner.positionY&&(P.panner.positionY.value=1);const b=1-be(de(A.x,A.z,e.x,e.z)/300);P.gain.gain.setTargetAtTime(.045+b*.16,u,.2)}else P.gain.gain.setTargetAtTime(0,u,.3)}const v=i.find(_=>_.active);if(v&&this.heliPanner&&!l?(this.heliPanner.positionX?this.heliPanner.positionX.value=v.x:this.heliPanner.setPosition(v.x,v.y,v.z),this.heliPanner.positionZ&&(this.heliPanner.positionZ.value=v.z),this.heliPanner.positionY&&(this.heliPanner.positionY.value=v.y),this.heliGain.gain.setTargetAtTime(.34,u,.4),this.heliLfo.frequency.setTargetAtTime(12.5,u,.5)):this.heliGain&&this.heliGain.gain.setTargetAtTime(0,u,.5),f&&e.health<30&&!l&&(this.heartT-=t,this.heartT<=0)){const _=.5+(30-e.health)/30*.55;this.heartT=_,this.heartbeat()}this.masterFilter&&this.masterFilter.frequency.setTargetAtTime(c?900:2e4,u,.1)}burst(t,e,n,i="lowpass"){if(!this.ready)return;const r=this.ctx,a=r.sampleRate*t,o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0);for(let d=0;d<a;d++)l[d]=(Math.random()*2-1)*Math.exp(-d/(a*.35));const c=r.createBufferSource();c.buffer=o;const h=r.createBiquadFilter();h.type=i,h.frequency.value=e;const u=r.createGain();u.gain.value=n,c.connect(h).connect(u).connect(this.sfxBus),c.start()}thump(t,e,n,i){if(!this.ready)return;const r=this.ctx,a=r.createOscillator();a.type="sine",a.frequency.setValueAtTime(t,r.currentTime),a.frequency.exponentialRampToValueAtTime(e,r.currentTime+n);const o=r.createGain();o.gain.setValueAtTime(i,r.currentTime),o.gain.exponentialRampToValueAtTime(.001,r.currentTime+n),a.connect(o).connect(this.sfxBus),a.start(),a.stop(r.currentTime+n+.05)}crash(t){const e=be(t/26);this.burst(.22+e*.25,900+e*2200,.24+e*.5),this.thump(90,32,.22+e*.2,.5+e*.4)}barrierBreak(){this.burst(.3,2600,.4,"bandpass"),this.burst(.12,700,.3)}wreckBoom(){this.burst(.5,500,.5),this.thump(70,26,.4,.7),this.burst(.7,1400,.2,"bandpass")}droneBoom(){this.burst(.35,1800,.45,"bandpass"),this.thump(120,40,.3,.55)}landHard(){this.thump(70,30,.25,.6),this.burst(.15,500,.3)}nitroWhoosh(){if(!this.ready)return;const t=this.ctx,e=t.sampleRate*.7,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=(Math.random()*2-1)*Math.pow(1-l/e,.6);const r=t.createBufferSource();r.buffer=n;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(300,t.currentTime),a.frequency.exponentialRampToValueAtTime(3600,t.currentTime+.5),a.Q.value=1.4;const o=t.createGain();o.gain.value=.5,r.connect(a).connect(o).connect(this.sfxBus),r.start()}heartbeat(){this.thump(62,40,.14,.5),setTimeout(()=>this.thump(56,36,.12,.38),170)}warnKlaxon(){if(!this.ready)return;const t=this.ctx;for(let e=0;e<3;e++){const n=t.createOscillator();n.type="square",n.frequency.value=e%2===0?440:330;const i=t.createGain(),r=t.currentTime+e*.13;i.gain.setValueAtTime(1e-4,r),i.gain.linearRampToValueAtTime(.12,r+.01),i.gain.linearRampToValueAtTime(1e-4,r+.11),n.connect(i).connect(this.sfxBus),n.start(r),n.stop(r+.13)}}uiMove(){this.ready&&this.thump(880,660,.05,.08)}uiSelect(){this.ready&&this.thump(660,990,.09,.14)}uiBack(){this.ready&&this.thump(440,220,.12,.12)}musicTier(t){this.music.setTier(t)}duckMusic(){this.music.duck(.55)}}class Th{constructor(){w(this,"el",{});w(this,"warnings",[]);w(this,"warnCooldown",0);w(this,"lastHeatStars",0);w(this,"onAction",null);w(this,"onSettingChanged",null);w(this,"uiMove",()=>{});w(this,"uiSelect",()=>{});w(this,"dispatchTimer");const t=["loading","loading-fill","loading-text","menu","menu-best","menu-nav","panel-records","panel-controls","panel-settings","records-body","hud","hud-time","hud-best","hud-dist","hud-count","hud-kills","hud-nearmiss","hud-heat-stars","hud-heat-name","hud-speed","hud-gear","hud-drift","hud-drift-val","hud-drift-fill","bar-health","bar-nitro","minimap","fps","busted","busted-arc","warnings","toasts","hud-hint","dispatch","dispatch-text","pause","pause-time","gameover","go-reason","go-sub","go-newbest","go-time","go-grid","go-retry","go-menu","fatal","fatal-msg","fx-flash","fx-damage","fx-slowmo","set-quality","set-adaptive","set-density","set-shake","set-flash","set-music","set-sfx","set-engine","set-minimap","set-fps","val-shake","val-music","val-sfx","val-engine"];for(const e of t)this.el[e]=document.getElementById(e);this.bindMenu(),this.bindSettings()}bindMenu(){document.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.action;this.onAction&&this.onAction(e)}),t.addEventListener("mouseenter",()=>this.uiMove())}),document.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>{this.hidePanels(),this.onAction&&this.onAction("close-panel")})}),this.el["go-retry"].addEventListener("click",()=>{this.uiSelect(),this.onAction&&this.onAction("start")}),this.el["go-menu"].addEventListener("click",()=>{this.uiSelect(),this.onAction&&this.onAction("quit")})}bindSettings(){const t=(n,i,r)=>{this.el[n].querySelectorAll("button").forEach(o=>{o.addEventListener("click",()=>{const l=r(o.dataset.v);this.onSettingChanged&&this.onSettingChanged(i,l),this.uiSelect()})})};t("set-quality","quality",Number),t("set-adaptive","adaptive",n=>n==="1"),t("set-density","density",Number),t("set-flash","reducedFlash",n=>n==="1"),t("set-minimap","minimap",n=>n==="1"),t("set-fps","showFps",n=>n==="1");const e=(n,i,r)=>{const a=this.el[n];a.addEventListener("input",()=>{const o=Number(a.value);this.el[r].textContent=o+"%",this.onSettingChanged&&this.onSettingChanged(i,o)}),a.addEventListener("change",()=>this.uiSelect())};e("set-shake","shake","val-shake"),e("set-music","musicVol","val-music"),e("set-sfx","sfxVol","val-sfx"),e("set-engine","engineVol","val-engine")}reflectSettings(t){this.setSeg("set-quality",String(t.quality)),this.setSeg("set-adaptive",t.adaptive?"1":"0"),this.setSeg("set-density",String(t.density)),this.setSeg("set-flash",t.reducedFlash?"1":"0"),this.setSeg("set-minimap",t.minimap?"1":"0"),this.setSeg("set-fps",t.showFps?"1":"0"),this.el["set-shake"].value=String(t.shake),this.el["val-shake"].textContent=t.shake+"%",this.el["set-music"].value=String(t.musicVol),this.el["val-music"].textContent=t.musicVol+"%",this.el["set-sfx"].value=String(t.sfxVol),this.el["val-sfx"].textContent=t.sfxVol+"%",this.el["set-engine"].value=String(t.engineVol),this.el["val-engine"].textContent=t.engineVol+"%"}setSeg(t,e){this.el[t].querySelectorAll("button").forEach(n=>{const i=n.dataset.v===e;n.classList.toggle("on",i)})}loadingProgress(t,e){this.el["loading-fill"].style.transform=`scaleX(${t})`,this.el["loading-text"].textContent=e}hideLoading(){this.el.loading.classList.add("hidden")}showMenu(){this.hideAll(),this.el.menu.classList.remove("hidden")}hidePanels(){this.el["panel-records"].classList.add("hidden"),this.el["panel-controls"].classList.add("hidden"),this.el["panel-settings"].classList.add("hidden")}showPanel(t){this.hidePanels();const e=t==="records"?"panel-records":t==="controls"?"panel-controls":"panel-settings";this.el[e].classList.remove("hidden")}setMenuBest(t){this.el["menu-best"].textContent=t.bestTime>0?`BEST SURVIVAL: ${Cn(t.bestTime)}s  |  RUNS: ${t.runs}`:"NO SURVIVAL DATA ON RECORD"}showHUD(){this.hideAll(),this.el.hud.classList.remove("hidden"),this.el["hud-hint"].classList.remove("hidden")}hideAll(){for(const t of["menu","hud","pause","gameover"])this.el[t].classList.add("hidden");this.el["hud-drift"].classList.add("hidden"),this.hidePanels(),this.el.busted.classList.add("hidden"),this.clearWarnings()}updateHUD(t){this.el["hud-time"].textContent=Cn(t.time),this.el["hud-best"].textContent=Cn(t.best),this.el["hud-dist"].textContent=t.dist>=1e3?(t.dist/1e3).toFixed(2)+" km":Math.round(t.dist)+" m",this.el["hud-count"].textContent=String(t.count),this.el["hud-kills"].textContent=String(t.kills),this.el["hud-nearmiss"].textContent=String(t.nearMiss),this.el["hud-speed"].textContent=String(Math.round(t.speed)),this.el["hud-gear"].textContent=t.gear===0?"R":"D"+t.gear;const e=this.el["bar-health"];if(e.style.transform=`scaleX(${t.health/100})`,e.classList.toggle("low",t.health<35),this.el["bar-nitro"].style.transform=`scaleX(${t.nitro/100})`,t.heat!==this.lastHeatStars){this.lastHeatStars=t.heat;const n=this.el["hud-heat-stars"];n.innerHTML="";for(let i=0;i<6;i++){const r=document.createElement("div");r.className="hs"+(i<t.heat?" on":""),n.appendChild(r)}this.el["hud-heat-name"].textContent=t.heatName}}showMinimap(t){this.el.minimap.style.display=t?"block":"none"}setFps(t){if(t===null){this.el.fps.classList.add("hidden");return}this.el.fps.classList.remove("hidden"),this.el.fps.textContent=t}driftMeter(t,e,n){const i=this.el["hud-drift"];if(!e){i.classList.add("hidden");return}i.classList.remove("hidden"),i.classList.toggle("hot",n>.72),this.el["hud-drift-val"].innerHTML=t+"&deg;",this.el["hud-drift-fill"].style.transform=`scaleX(${Math.min(1,n)})`}hideHint(){this.el["hud-hint"].classList.add("hidden")}showBusted(){this.el.busted.classList.remove("hidden")}hideBusted(){this.el.busted.classList.add("hidden")}bustedProgress(t){this.el["busted-arc"].style.strokeDashoffset=String(326.7*(1-t))}warning(t,e,n=!1,i=!1){if(!i&&this.warnCooldown>0)return;this.warnCooldown=1.2;const r=document.createElement("div");r.className="warning"+(n?" cyan":"");const a=document.createElement("div");a.className="w-main",a.textContent=t;const o=document.createElement("div");for(o.className="w-sub",o.textContent=e,r.appendChild(a),r.appendChild(o),this.el.warnings.appendChild(r),this.warnings.push(r);this.warnings.length>2;)this.warnings.shift().remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>{r.remove();const l=this.warnings.indexOf(r);l!==-1&&this.warnings.splice(l,1)},420)},2600)}clearWarnings(){for(const t of this.warnings)t.remove();this.warnings.length=0,this.el.warnings.innerHTML=""}tickWarnCooldown(t){this.warnCooldown=Math.max(0,this.warnCooldown-t)}toast(t,e=""){const n=document.createElement("div");for(n.className="toast "+e,n.textContent=t,this.el.toasts.appendChild(n),setTimeout(()=>n.remove(),2100);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove()}dispatch(t){const e=this.el.dispatch,n=this.el["dispatch-text"];n.textContent=t.toUpperCase(),e.style.opacity="1",this.dispatchTimer&&window.clearTimeout(this.dispatchTimer),this.dispatchTimer=window.setTimeout(()=>{e.style.opacity="0"},4200)}hideDispatch(){this.el.dispatch.style.opacity="0",this.dispatchTimer&&window.clearTimeout(this.dispatchTimer)}redFlash(t){const e=this.el["fx-flash"];e.style.opacity=String(Math.min(.5,t)),setTimeout(()=>{e.style.opacity="0"},90)}damageVignette(t){this.el["fx-damage"].style.opacity=String(t)}slowmoTint(t){this.el["fx-slowmo"].style.opacity=t?"1":"0"}showPause(t){this.el.pause.classList.remove("hidden"),this.el["pause-time"].textContent=`SURVIVED ${Cn(t)}s`}hidePause(){this.el.pause.classList.add("hidden")}showPauseSettings(){this.el.pause.classList.add("hidden"),this.el.hud.classList.remove("hidden"),this.showPanel("settings")}showGameOver(t,e){this.hideAll(),this.el.gameover.classList.remove("hidden"),this.el["go-reason"].textContent=t,this.el["go-sub"].textContent=t==="WRECKED"?"THE CITY CLAIMED ANOTHER CAR.":"THEY TOOK YOU ALIVE. THERE WAS NO WAY OUT.",this.el["go-time"].textContent=Cn(e.finalTime)+"s";const n=e.finalTime>e.bestTime&&e.finalTime>0;this.el["go-newbest"].classList.toggle("hidden",!n);const i=[[Cn(e.time)+"s","SURVIVAL TIME"],[e.penalties>0?`-${e.penalties.toFixed(1)}s`:"0.0s","TIME PENALTIES"],[String(e.maxPursuers),"MAX PURSUERS"],[String(e.kills),"UNITS DISABLED"],[String(e.nearMiss),"NEAR MISSES"],[Math.round(e.maxSpeed*3.6)+" km/h","TOP SPEED"],[e.driftMeters>=1e3?(e.driftMeters/1e3).toFixed(2)+" km":Math.round(e.driftMeters)+" m","DISTANCE DRIFTED"],[e.distance>=1e3?(e.distance/1e3).toFixed(2)+" km":Math.round(e.distance)+" m","DISTANCE"],[Cn(e.bestTime)+"s","PERSONAL BEST"]],r=this.el["go-grid"];r.innerHTML="";for(const[a,o]of i){const l=document.createElement("div");l.className="go-cell";const c=document.createElement("div");c.className="gv",c.textContent=a;const h=document.createElement("div");h.className="gk",h.textContent=o,l.appendChild(c),l.appendChild(h),r.appendChild(l)}}fatal(t){this.el.fatal.classList.remove("hidden"),this.el["fatal-msg"].textContent=t}updateCamLabel(t){}}w(Th,"CAM_MODES",Ss);class lv{constructor(){w(this,"keys",new Set);w(this,"pressedThisFrame",new Set);w(this,"edgeKeys",new Set);w(this,"throttle",0);w(this,"brake",0);w(this,"steer",0);w(this,"handbrake",0);w(this,"nitro",0);w(this,"gamepadIndex",-1);w(this,"gpCache",null);w(this,"gpPrev",[]);w(this,"enabled",!0);w(this,"onAnyInput",null);w(this,"keydown",t=>{if(t.repeat){wc.includes(t.code)&&t.preventDefault();return}wc.includes(t.code)&&t.preventDefault(),this.keys.add(t.code),this.edgeKeys.add(t.code),this.onAnyInput&&this.onAnyInput()});w(this,"keyup",t=>{this.keys.delete(t.code)})}attach(){window.addEventListener("keydown",this.keydown,{passive:!1}),window.addEventListener("keyup",this.keyup,{passive:!1}),window.addEventListener("blur",()=>{this.keys.clear(),this.gpCache=null})}setEnabled(t){this.enabled=t}kdown(t){return this.keys.has(t)}kedge(t){return this.edgeKeys.has(t)}poll(){let t=this.kdown("KeyW")||this.kdown("ArrowUp")?1:0,e=this.kdown("KeyS")||this.kdown("ArrowDown")?1:0,n=0;(this.kdown("KeyA")||this.kdown("ArrowLeft"))&&(n-=1),(this.kdown("KeyD")||this.kdown("ArrowRight"))&&(n+=1);let i=this.kdown("Space")?1:0,r=this.kdown("ShiftLeft")||this.kdown("ShiftRight")?1:0;this.pollGamepad();const a=this.gpCache;if(a){const o=a.axes[0]??0;Math.abs(o)>.12&&(n=o);const l=a.buttons[7]?.value??0,c=a.buttons[6]?.value??0;l>.05&&(t=Math.max(t,l)),c>.05&&(e=Math.max(e,c)),a.buttons[0]?.pressed&&(i=1),a.buttons[2]?.pressed&&(r=1)}this.throttle=t,this.brake=e,this.steer=n,this.handbrake=i,this.nitro=r}pollGamepad(){if(!navigator.getGamepads)return;const t=navigator.getGamepads();let e=null;for(const n of t)if(n&&n.connected){e=n;break}if(this.gpCache=e,e){this.gamepadIndex=e.index;for(let n=0;n<e.buttons.length;n++){const i=e.buttons[n].pressed,r=this.gpPrev[n]??!1;i&&!r&&this.edgeKeys.add("GP"+n),this.gpPrev[n]=i}}}cameraPressed(){return this.kedge("KeyC")||this.edgeKeys.has("GP3")}resetPressed(){return this.kedge("KeyR")||this.edgeKeys.has("GP1")}pausePressed(){return this.kedge("Escape")||this.edgeKeys.has("GP9")}confirmPressed(){return this.kedge("Enter")||this.kedge("Space")||this.edgeKeys.has("GP0")}navUp(){return this.kedge("KeyW")||this.kedge("ArrowUp")||this.edgeKeys.has("GP12")}navDown(){return this.kedge("KeyS")||this.kedge("ArrowDown")||this.edgeKeys.has("GP13")}navLeft(){return this.kedge("KeyA")||this.kedge("ArrowLeft")||this.edgeKeys.has("GP14")}navRight(){return this.kedge("KeyD")||this.kedge("ArrowRight")||this.edgeKeys.has("GP15")}anyEdge(){return this.edgeKeys.size>0}endFrame(){this.edgeKeys.clear(),this.pressedThisFrame.clear()}}const wc=["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","Escape","Tab"],Eh="noescape.settings.v1",wh="noescape.records.v1",ba={bestTime:0,bestMaxPursuers:0,bestKills:0,bestDistance:0,bestNearMiss:0,runs:0,lastTime:0};function cv(){try{const s=localStorage.getItem(Eh);if(!s)return{...ya};const t=JSON.parse(s);return{...ya,...t}}catch{return{...ya}}}function hv(s){try{localStorage.setItem(Eh,JSON.stringify(s))}catch{}}function uv(){try{const s=localStorage.getItem(wh);return s?{...ba,...JSON.parse(s)}:{...ba}}catch{return{...ba}}}function dv(s){try{localStorage.setItem(wh,JSON.stringify(s))}catch{}}class fv{constructor(t){w(this,"renderer");w(this,"city");w(this,"effects");w(this,"meshes");w(this,"minimap");w(this,"player",new Yg);w(this,"director");w(this,"physics",new sv);w(this,"audio",new ov);w(this,"ui",new Th);w(this,"input",new lv);w(this,"settings");w(this,"records");w(this,"mode","boot");w(this,"time",0);w(this,"penalties",0);w(this,"kills",0);w(this,"nearMiss",0);w(this,"bustT",0);w(this,"menuAngle",0);w(this,"goAngle",0);w(this,"camModeIdx",0);w(this,"camPos",new I(0,6,-14));w(this,"camLook",new I);w(this,"trauma",0);w(this,"fov",64);w(this,"timeScale",1);w(this,"slowmoT",0);w(this,"slowmoCd",0);w(this,"warned100",!1);w(this,"surroundedCd",0);w(this,"critCd",0);w(this,"noWayOutCd",0);w(this,"lastHeatTier",0);w(this,"prevAirborne",!1);w(this,"prevNitro",!1);w(this,"driftToastStage",0);w(this,"wreckSmokeT",0);w(this,"frameAcc",0);w(this,"frameN",0);w(this,"fpsTimer",0);w(this,"avgMs",16);w(this,"hudT",0);w(this,"mapT",0);w(this,"shadowScratch",[]);this.settings=cv(),this.records=uv(),this.renderer=new Lg(t),this.renderer.setQuality(this.settings.quality),this.renderer.setAdaptive(this.settings.adaptive),this.city=new Ng,this.city.build(this.renderer.scene,this.renderer.renderer),this.effects=new Fg(this.renderer.scene),this.meshes=new Xg(this.renderer.scene),this.director=new nv(this.meshes,this.effects),this.minimap=new qg(document.getElementById("minimap")),this.wireUI(),this.input.attach(),this.input.onAnyInput=()=>this.audio.init(),this.player.reset(0,0,0),this.audio.volumes={music:this.settings.musicVol/100,sfx:this.settings.sfxVol/100,engine:this.settings.engineVol/100},this.ui.reflectSettings(this.settings),this.ui.showMinimap(this.settings.minimap),this.ui.setMenuBest(this.records),this.director.spawnPatrols(this.city,12,this.player),this.mode="menu",this.ui.showMenu(),this.resize()}wireUI(){this.ui.uiMove=()=>this.audio.uiMove(),this.ui.uiSelect=()=>this.audio.uiSelect(),this.ui.onAction=t=>{switch(this.audio.init(),t){case"start":this.audio.uiSelect(),this.startRun();break;case"records":this.ui.showPanel("records"),this.renderRecords();break;case"controls":this.ui.showPanel("controls");break;case"settings":this.ui.showPanel("settings");break;case"close-panel":this.audio.uiBack();break;case"resume":this.resume();break;case"restart":this.audio.uiSelect(),this.startRun();break;case"pause-settings":this.ui.showPauseSettings();break;case"quit":this.audio.uiBack(),this.toMenu();break}},this.ui.onSettingChanged=(t,e)=>{const n=this.settings;n[t]=e,hv(this.settings),this.applySettings(t)}}applySettings(t){const e=this.settings;switch(t){case"quality":this.renderer.setQuality(e.quality);break;case"adaptive":this.renderer.setAdaptive(e.adaptive);break;case"musicVol":case"sfxVol":case"engineVol":this.audio.setVolumes(e.musicVol/100,e.sfxVol/100,e.engineVol/100);break;case"minimap":this.ui.showMinimap(e.minimap);break;case"showFps":e.showFps||this.ui.setFps(null);break}}renderRecords(){const t=this.records,e=[["BEST SURVIVAL",t.bestTime>0?Cn(t.bestTime)+"s":"---",!0],["LAST RUN",t.lastTime>0?Cn(t.lastTime)+"s":"---",!1],["TOTAL PURSUITS",String(t.runs),!1],["MAX PURSUERS",t.bestMaxPursuers>0?String(t.bestMaxPursuers):"---",!1],["UNITS DISABLED",t.bestKills>0?String(t.bestKills):"---",!1],["NEAR MISSES",t.bestNearMiss>0?String(t.bestNearMiss):"---",!1],["BEST DISTANCE",t.bestDistance>0?t.bestDistance>=1e3?(t.bestDistance/1e3).toFixed(2)+" km":Math.round(t.bestDistance)+" m":"---",!1]],n=document.getElementById("records-body");n.innerHTML="";for(const[i,r,a]of e){const o=document.createElement("div");o.className="rec-row";const l=document.createElement("span");l.className="rk",l.textContent=i;const c=document.createElement("span");c.className="rv"+(a?" gold":""),c.textContent=r,o.appendChild(l),o.appendChild(c),n.appendChild(o)}}resize(){this.renderer.resize(window.innerWidth,window.innerHeight)}startRun(){this.mode="playing",this.time=0,this.penalties=0,this.kills=0,this.nearMiss=0,this.bustT=0,this.trauma=0,this.timeScale=1,this.slowmoT=0,this.slowmoCd=0,this.warned100=!1,this.surroundedCd=0,this.critCd=0,this.noWayOutCd=0,this.lastHeatTier=0,this.driftToastStage=0,this.physics.events.length=0,this.player.reset(0,0,0),this.director.reset(),this.effects.clear(),this.ui.hideAll(),this.ui.hideDispatch(),this.ui.showHUD(),this.ui.showMinimap(this.settings.minimap),this.ui.hideHint(),this.ui.lastHeatStars=-1,this.ui.warning("THEY ARE COMING.","SURVIVE.",!1,!0),this.audio.init(),this.audio.musicTier(0),this.audio.duckMusic();const t=xc.CHASE;this.camPos.set(this.player.x,t.height,this.player.z-t.dist),this.camLook.set(this.player.x,1,this.player.z+t.look)}toMenu(){this.mode="menu",this.director.reset(),this.effects.clear(),this.player.reset(0,0,0),this.director.spawnPatrols(this.city,12,this.player),this.ui.hideAll(),this.ui.hideDispatch(),this.ui.showMenu(),this.ui.setMenuBest(this.records),this.ui.hidePanels(),this.audio.musicTier(0)}resume(){this.mode==="paused"&&(this.mode="playing",this.ui.hidePause(),this.audio.init())}pause(){this.mode==="playing"&&(this.mode="paused",this.ui.showPause(this.time),this.audio.uiBack())}frame(t){const e=Math.min(t/1e3,.06666666666666667);this.input.poll();const n=this.slowmoT>0?.42:1;this.timeScale=Bi(this.timeScale,n,8,e),this.slowmoT>0&&(this.slowmoT-=e),this.slowmoCd=Math.max(0,this.slowmoCd-e);const i=e*this.timeScale;switch(this.mode){case"boot":this.renderer.render();break;case"menu":this.updateMenu(e);break;case"playing":this.updatePlaying(i,e);break;case"paused":break;case"gameover":this.updateGameOver(e);break}if(this.input.endFrame(),this.ui.tickWarnCooldown(e),this.frameAcc+=t,this.frameN++,this.fpsTimer+=e,this.fpsTimer>=1){this.avgMs=this.frameAcc/Math.max(1,this.frameN);const r=Math.round(1e3/Math.max(1,this.avgMs));this.settings.showFps&&this.ui.setFps(`${r} FPS`),this.mode==="playing"&&this.renderer.autoScale(this.avgMs)==="down"&&this.ui.toast("RESOLUTION SCALED FOR PERFORMANCE","bad"),this.frameAcc=0,this.frameN=0,this.fpsTimer=0}}updateMenu(t){this.menuAngle+=t*.16;const e=17;this.camPos.set(this.player.x+Math.sin(this.menuAngle)*e,4.6+Math.sin(this.menuAngle*.6)*1.2,this.player.z+Math.cos(this.menuAngle)*e),this.camLook.set(this.player.x,1,this.player.z),this.renderer.camera.position.copy(this.camPos),this.renderer.camera.lookAt(this.camLook),this.renderer.camera.fov=Bi(this.renderer.camera.fov,52,4,t),this.renderer.camera.updateProjectionMatrix(),this.renderer.setPostFX(performance.now()/1e3,.12,0),this.director.update(t,this.player,0,this.city,0,!1),this.syncVisuals(t,0,!1),this.effects.update(t,performance.now()/1e3),this.city.update(performance.now()/1e3,this.settings.reducedFlash,this.camPos.x,this.camPos.z),this.audio.update(t,this.player,this.director.police,this.director.helis,this.camPos.x,this.camPos.y,this.camPos.z,!1,!1),this.renderer.render()}updatePlaying(t,e){const n=this.input;if(n.pausePressed()){this.pause();return}n.cameraPressed()&&(this.camModeIdx=(this.camModeIdx+1)%Ss.length,this.audio.uiSelect(),this.ui.toast("CAMERA: "+Ss[this.camModeIdx])),n.resetPressed()&&this.resetVehicle();const i=this.player;i.inThrottle=n.throttle,i.inBrake=n.brake,i.inSteer=Nt(n.steer,-1,1),i.inHandbrake=n.handbrake,i.inNitro=n.nitro,this.time+=t,i.update(t,{groundHeightAt:(r,a)=>this.city.groundHeightAt(r,a),isOnRoad:(r,a)=>this.city.graph.isOnRoad(r,a)}),this.director.update(t,i,this.time,this.city,this.settings.density,!0),this.physics.step(t,i,this.director.police,this.city,this.effects,this.slowmoT>0),this.processEvents(),this.processDirectorEvents();for(const r of this.director.police)if(r.active&&r.state!=="WRECK"&&r.state!=="GONE"&&r.health<=0){const a=de(r.x,r.z,i.x,i.z)<9;this.director.wreck(r,a,this.effects)}if(i.wrecked){this.effects.explosion(i.x,.8,i.z,!0),this.audio.wreckBoom(),this.gameOver("WRECKED");return}if(this.updateBusted(t),i.airborne&&!this.prevAirborne&&i.vy>3&&(this.trauma=Math.min(1,this.trauma+.18),this.ui.toast("AIRBORNE"),this.audio.nitroWhoosh()),!i.airborne&&this.prevAirborne&&i.landedHard&&(i.applyDamage(4),this.trauma=Math.min(1,this.trauma+.3),this.audio.landHard(),this.effects.spawnSmoke(i.x,.4,i.z,4)),this.prevAirborne=i.airborne,i.nitroActive&&!this.prevNitro&&(this.audio.nitroWhoosh(),this.trauma=Math.min(1,this.trauma+.12)),this.prevNitro=i.nitroActive,i.slip>.22&&i.speed>8&&!i.airborne){const r=Math.sin(i.heading),a=Math.cos(i.heading),o=a,l=-r,c=i.x-r*1.66+o*1.04,h=i.z-a*1.66+l*1.04,u=i.x-r*1.66-o*1.04,d=i.z-a*1.66-l*1.04;this.effects.addSkid(c,h,u,d,i.slip,performance.now()/1e3);const f=i.drifting?2:1,g=.35+be(Math.abs(i.driftAngle)/.6)*.5;Math.random()<.65&&this.effects.spawnSmoke(c,.28,h,f,!1,g),Math.random()<.65&&this.effects.spawnSmoke(u,.28,d,f,!1,g)}else this.effects.endSkid();if(i.driftNitroPool>=1){const r=Math.floor(i.driftNitroPool);i.driftNitroPool-=r,i.nitro=Math.min(Fe.nitroMax,i.nitro+r)}if(i.driftT>1.6&&this.driftToastStage===0&&(this.driftToastStage=1,this.ui.toast("SIDEWAYS. +NITRO","gold")),i.driftMeters>500&&this.driftToastStage===1&&(this.driftToastStage=2,this.ui.toast("500M DRIFTED. STYLE POINTS","gold")),i.driftMeters>2e3&&this.driftToastStage===2&&(this.driftToastStage=3,this.ui.toast("GHOST OF KOWLOON. 2KM SIDEWAYS","gold")),i.nitroActive&&this.effects.streaksEnabled){const r=Math.sin(i.heading),a=Math.cos(i.heading),o=a,l=-r;for(const c of[-.58,.58])this.effects.spawnStreak(i.x-r*2.7+o*c,.34,i.z-a*2.7+l*c,-i.vx*.42,0,-i.vz*.42,.38)}if(this.wreckSmokeT-=e,this.wreckSmokeT<=0){this.wreckSmokeT=.09;for(const r of this.director.police)!r.active||r.state!=="WRECK"||Math.abs(r.x-i.x)>110||Math.abs(r.z-i.z)>110||Math.random()<.5&&this.effects.spawnSmoke(r.x,1,r.z,1,!1,.15)}if(i.health<45){const r=Math.sin(i.heading),a=Math.cos(i.heading);Math.random()<(i.health<25?.5:.22)&&this.effects.spawnSmoke(i.x+r*1.8,.9,i.z+a*1.8,1,i.health<25)}this.updateWarnings(),this.updateSlowmoTriggers(),this.updateCamera(e,i),this.updateAudioTier(),this.syncVisuals(t,this.time,!0),this.effects.update(e,performance.now()/1e3),this.city.update(performance.now()/1e3,this.settings.reducedFlash,this.renderer.camera.position.x,this.renderer.camera.position.z),this.audio.update(e,i,this.director.police,this.director.helis,this.renderer.camera.position.x,this.renderer.camera.position.y,this.renderer.camera.position.z,!1,this.timeScale<.9),this.ui.slowmoTint(this.timeScale<.9),this.hudT-=e,this.hudT<=0&&(this.hudT=.05,this.ui.updateHUD({time:Math.max(0,this.time-this.penalties),best:this.records.bestTime,dist:i.distance,count:this.director.stats.activeCount,kills:this.kills,nearMiss:this.nearMiss,heat:this.director.heat,heatName:this.director.heatName,speed:i.speed*3.6,gear:i.gear,health:i.health,nitro:i.nitro}),this.ui.driftMeter(Math.round(Math.abs(i.driftAngle)*57.2958),i.drifting&&i.speed>10,be(Math.abs(i.driftAngle)/.7))),this.mapT-=e,this.mapT<=0&&this.settings.minimap&&(this.mapT=.033,this.minimap.draw(i.x,i.z,i.heading,this.director.police,this.director.helis.find(r=>r.active)??null,this.director.drones,performance.now()/1e3)),this.ui.damageVignette(be((45-i.health)/45)*.8),this.renderer.render()}updateGameOver(t){this.goAngle+=t*.3;const e=15;this.camPos.set(this.player.x+Math.sin(this.goAngle)*e,6.5,this.player.z+Math.cos(this.goAngle)*e),this.camLook.set(this.player.x,1,this.player.z),this.renderer.camera.position.copy(this.camPos),this.renderer.camera.lookAt(this.camLook),this.director.update(t,this.player,this.time,this.city,this.settings.density,!1),this.syncVisuals(t,this.time,!1),this.effects.update(t,performance.now()/1e3),this.city.update(performance.now()/1e3,this.settings.reducedFlash,this.camPos.x,this.camPos.z),this.audio.update(t,this.player,this.director.police,this.director.helis,this.camPos.x,this.camPos.y,this.camPos.z,!1,!1),this.renderer.render()}processEvents(){const t=this.physics.events;for(const e of t)switch(e.t){case"crash":e.impact>5&&(this.audio.crash(e.impact),this.trauma=Math.min(1,this.trauma+e.impact*.012),e.player&&e.impact>14&&this.ui.redFlash(.18));break;case"pit":{this.trauma=Math.min(1,this.trauma+.55),this.triggerSlowmo(.55,3.2),this.audio.crash(Math.max(10,e.impact)),this.audio.warnKlaxon(),this.ui.redFlash(.3),this.ui.warning("PIT MANEUVER","STEER INTO THE SLIDE. DO NOT LIFT.",!1,!0),this.ui.toast("PIT DETECTED — COUNTER-STEER","bad"),this.effects.spawnSpark(e.x,.7,e.z,30,4,8);break}case"wreck":e.byPlayer&&(this.kills++,this.player.nitro=Math.min(Fe.nitroMax,this.player.nitro+Fe.wreckNitro),this.ui.toast("PURSUER DISABLED  +NITRO","gold")),this.audio.wreckBoom();break;case"barrier":this.audio.barrierBreak(),this.trauma=Math.min(1,this.trauma+.06);break;case"nearmiss":{this.nearMiss++,this.player.nitro=Math.min(Fe.nitroMax,this.player.nitro+Fe.nearMissNitro),this.trauma=Math.min(1,this.trauma+.05),e.impact>42&&this.triggerSlowmo(.4,.35),this.nearMiss%5===0&&this.ui.toast(`${this.nearMiss} NEAR MISSES  +NITRO`);break}case"dronehit":this.audio.droneBoom(),this.ui.redFlash(.3),this.trauma=Math.min(1,this.trauma+.3);break;case"warn":this.ui.warning("REINFORCEMENTS INBOUND","MULTIPLE CONTACTS CLOSING",!1),this.audio.warnKlaxon();break;case"roadblock":this.ui.warning("ROADBLOCK DETECTED","BREAK THROUGH OR AVOID",!1),this.audio.warnKlaxon();break;case"ambush":this.ui.warning("AMBUSH","INTERCEPTORS WAITING AHEAD",!1),this.audio.warnKlaxon();break;case"heli":this.ui.warning("AIR SUPPORT INBOUND","SPOTLIGHT ENGAGED",!1),this.audio.warnKlaxon();break}t.length=0}processDirectorEvents(){const t=this.director.events;for(const e of t)switch(e.t){case"wreck":e.byPlayer&&(this.kills++,this.player.nitro=Math.min(Fe.nitroMax,this.player.nitro+Fe.wreckNitro),this.ui.toast("PURSUER DISABLED  +NITRO","gold")),this.audio.wreckBoom();break;case"warn":this.ui.warning("REINFORCEMENTS INBOUND","MULTIPLE CONTACTS CLOSING",!1),this.audio.warnKlaxon();break;case"roadblock":this.ui.warning("ROADBLOCK DETECTED","BREAK THROUGH OR AVOID",!1),this.audio.warnKlaxon();break;case"ambush":this.ui.warning("AMBUSH","INTERCEPTORS WAITING AHEAD",!1),this.audio.warnKlaxon();break;case"heli":this.ui.warning("AIR SUPPORT INBOUND","SPOTLIGHT ENGAGED",!1),this.audio.warnKlaxon();break;case"pitwarn":this.ui.warning("PIT TEAM MOVING ON YOUR REAR QUARTER","SIDE-IMPACT INBOUND",!1,!0),this.audio.warnKlaxon();break;case"spike":this.trauma=Math.min(1,this.trauma+.45),this.ui.redFlash(.35),this.ui.warning("TIRES SHREDDED","GRIP AND SPEED DEGRADED — SURVIVE IT",!1,!0),this.audio.droneBoom(),this.effects.spawnSpark(e.x,.3,e.z,36,3,9);break;case"box":this.ui.warning("YOU ARE BEING BOXED IN","DO NOT STOP. DO NOT SLOW DOWN.",!1,!0),this.audio.warnKlaxon();break;case"dispatch":this.ui.dispatch(e.text);break;case"dronehit":this.audio.droneBoom(),this.ui.redFlash(.3),this.trauma=Math.min(1,this.trauma+.3);break}t.length=0}triggerSlowmo(t,e){this.slowmoCd>0||(this.slowmoT=t,this.slowmoCd=t+e)}updateSlowmoTriggers(){for(const t of this.physics.events)t.t==="crash"&&t.player&&t.impact>24&&(this.triggerSlowmo(.45,5),this.ui.warning("CRITICAL IMPACT","HULL INTEGRITY FAILING",!1))}updateBusted(t){const e=this.player;let n=0;for(const r of this.director.police)!r.active||r.state==="WRECK"||r.state==="GONE"||r.hidden||de(r.x,r.z,e.x,e.z)<bg&&n++;e.speed<Cg&&n>=Ag&&!e.airborne?this.bustT+=t:this.bustT=Math.max(0,this.bustT-t*1.8),this.bustT>.1?(this.ui.showBusted(),this.ui.bustedProgress(this.bustT/_c),this.bustT>=_c&&this.gameOver("BUSTED")):this.ui.hideBusted(),this.surroundedCd-=t,n>=8&&e.speed<16&&this.surroundedCd<=0&&(this.surroundedCd=14,this.ui.warning("YOU ARE SURROUNDED","NO CLEAN EXIT VECTOR",!1,!0),this.audio.warnKlaxon())}updateWarnings(){const t=this.player,e=this.director.heat;if(e>this.lastHeatTier){this.lastHeatTier=e;const n=dn[Math.min(e-1,dn.length-1)].name;this.ui.warning(`HEAT LEVEL: ${n}`,"ESCALATION IN PROGRESS",!1,!0),this.audio.warnKlaxon(),this.ui.redFlash(.12)}!this.warned100&&this.director.stats.activeCount>=100&&(this.warned100=!0,this.ui.warning("100+ HOSTILES DETECTED","ESCAPE PROBABILITY: NEGLIGIBLE",!1,!0),this.audio.warnKlaxon()),this.critCd-=.05,t.health<25&&this.critCd<=0&&(this.critCd=16,this.ui.warning("HULL CRITICAL","ENGINE SPUTTERING",!1),this.audio.warnKlaxon()),this.noWayOutCd-=.05,this.time>120&&this.noWayOutCd<=0?(this.noWayOutCd=28,this.ui.warning("NO WAY OUT.","THEY WILL NOT STOP.",!1,!0),this.audio.warnKlaxon()):this.time>75&&this.director.heat>=5&&this.noWayOutCd<=0&&(this.noWayOutCd=22,this.ui.warning("ESCAPE PROBABILITY: NEGLIGIBLE","SURRENDER IS STATISTICALLY OPTIMAL",!1,!0))}updateAudioTier(){const t=this.director.heat,e=t<3?0:t<4?1:t<5?2:3;this.audio.musicTier(e)}updateCamera(t,e){const n=this.renderer.camera,i=xc[Ss[this.camModeIdx]],r=be(Math.abs(e.driftAngle)/.5);let a=e.heading;if(e.speed>10){const M=Math.atan2(e.vx,e.vz);a=e.heading+ye(M-e.heading)*r*.8}const o=Math.sin(a),l=Math.cos(a),c=l,h=-o,u=Nt(e.vL*.08,-1.4,1.4),d=Nt(e.speed/60,0,1)*1.8,f=e.x-o*(i.dist+d)+c*u,g=e.z-l*(i.dist+d)+h*u,x=r*.55,m=e.y*.6+i.height-x+(this.camModeIdx===3?0:Nt(e.speed*.012,0,1.4)),p=Ss[this.camModeIdx]==="HOOD"?22:7.5;this.camPos.x=Bi(this.camPos.x,f,p,t),this.camPos.y=Bi(this.camPos.y,m,p,t),this.camPos.z=Bi(this.camPos.z,g,p,t),this.trauma=Math.max(0,this.trauma-t*1.35);const S=Nt(e.speed/66,0,1)*.06+r*.05,v=(this.trauma*this.trauma+S)*(this.settings.shake/100)*i.shakeMul,_=performance.now()/1e3,P=Math.sin(_*61)*v*.9,A=Math.sin(_*53+1.7)*v*.7,b=Math.sin(_*47+.5)*v*.5;n.position.set(this.camPos.x+P,this.camPos.y+A,this.camPos.z);const R=i.look;this.camLook.set(e.x+o*R+e.vx*.12,e.y+1.1-x*.5,e.z+l*R+e.vz*.12),n.lookAt(this.camLook),n.rotation.z+=b-r*.045;const y=i.fov+Nt(e.speed/66,0,1)*20+(e.nitroActive?9:0)+r*5;if(this.fov=Bi(this.fov,y,5,t),Math.abs(n.fov-this.fov)>.05&&(n.fov=this.fov,n.updateProjectionMatrix()),this.renderer.setPostFX(_,Nt(e.speed/66,0,1),r),e.speed>30&&this.effects.streaksEnabled){const M=Math.floor((e.speed-30)/12)+1;for(let L=0;L<M;L++){const U=ut(0,Math.PI*2),z=ut(5,14);this.effects.spawnStreak(e.x+Math.sin(e.heading)*ut(2,10)+Math.sin(U)*z,ut(.5,4.5),e.z+Math.cos(e.heading)*ut(2,10)+Math.cos(U)*z,e.vx*1.4,0,e.vz*1.4)}}}resetVehicle(){const t=this.player,e=this.city.graph.snap(t.x,t.z);t.x=e.x,t.z=e.z,t.heading=this.city.graph.roadHeadingAt(t.x,t.z)===0?0:Math.PI/2,t.vx=0,t.vz=0,t.vy=0,t.airborne=!1,t.spinT=0,t.tireShredT=0,t.applyDamage(0),this.penalties+=Mc,this.ui.toast(`-${Mc.toFixed(1)}s TIME PENALTY`,"bad"),this.audio.uiBack(),this.ui.redFlash(.15)}syncVisuals(t,e,n){const i=this.player,r=be(Math.abs(i.driftAngle)/.6);this.meshes.syncPlayer(i.x,i.y,i.z,i.heading,i.roll,i.pitch,i.wheelSpin,i.steerAngle,i.inBrake>0&&i.vF>1,i.nitroActive,e,r),this.meshes.syncPolice(this.director.police,e,this.settings.reducedFlash,i.x,i.z),this.meshes.syncHeli(this.director.helis.find(o=>o.active)??null,e,this.settings.reducedFlash),this.meshes.syncDrones(this.director.drones);const a=this.shadowScratch;if(a.length=0,this.settings.quality>=1){a.push({x:i.x,z:i.z,s:2.6});for(const o of this.director.police)!o.active||o.state==="GONE"||o.hidden||Math.abs(o.x-i.x)>220||Math.abs(o.z-i.z)>220||a.push({x:o.x,z:o.z,s:o.r*1.35});for(const o of this.director.helis)o.active&&a.push({x:o.x,z:o.z,s:5.5})}this.meshes.syncShadows(a)}gameOver(t){if(this.mode==="gameover")return;this.mode="gameover",this.goAngle=Math.atan2(this.renderer.camera.position.x-this.player.x,this.renderer.camera.position.z-this.player.z),this.ui.hideBusted(),this.ui.slowmoTint(!1),this.ui.damageVignette(0);const e=Math.max(0,this.time-this.penalties),n={time:this.time,maxPursuers:this.director.stats.maxSimultaneous,kills:this.kills,nearMiss:this.nearMiss,maxSpeed:this.player.maxSpeedSeen,distance:this.player.distance,driftMeters:this.player.driftMeters,penalties:this.penalties,finalTime:e,bestTime:this.records.bestTime},i=this.records;i.runs++,i.lastTime=e,e>i.bestTime&&(i.bestTime=e),i.bestMaxPursuers=Math.max(i.bestMaxPursuers,n.maxPursuers),i.bestKills=Math.max(i.bestKills,n.kills),i.bestNearMiss=Math.max(i.bestNearMiss,n.nearMiss),i.bestDistance=Math.max(i.bestDistance,n.distance),dv(i),this.ui.setMenuBest(i),setTimeout(()=>{this.ui.showGameOver(t,n)},900)}restart(){this.startRun()}getVitals(){const t=this.player;let e=0,n=0,i=0,r=0,a=0;for(const o of this.director.police)!o.active||o.state==="GONE"||o.state==="WRECK"||(o.role==="PIT"?e++:o.role==="RAM"?n++:o.role==="BOX"?i++:o.role==="INTERCEPT"?a++:r++);return JSON.stringify({mode:this.mode,time:+this.time.toFixed(2),speed:+(t.speed*3.6).toFixed(0),health:+t.health.toFixed(1),police:this.director.stats.activeCount,heat:this.director.heat,roles:{chase:r,inter:a,pit:e,ram:n,box:i},spin:+t.spinT.toFixed(2),shredded:+t.tireShredT.toFixed(1),fps:Math.round(1e3/Math.max(1,this.avgMs))})}}function pv(){const s=document.getElementById("gl");let t;try{t=new fv(s)}catch(a){console.error("Boot failure:",a),document.getElementById("fatal").classList.remove("hidden"),document.getElementById("fatal-msg").textContent="WebGL could not be initialized: "+(a instanceof Error?a.message:String(a));return}window.game=t;let e=0;const n=setInterval(()=>{e=Math.min(1,e+mv(.18,.4)),t.ui.loadingProgress(e,e<1?"CALIBRATING PURSUIT SYSTEMS...":"CITY ONLINE"),e>=1&&(clearInterval(n),setTimeout(()=>t.ui.hideLoading(),350))},130);window.addEventListener("resize",()=>t.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&t.mode==="playing"&&t.pause()}),window.NE={game:t,start:()=>t.startRun(),restart:()=>t.restart(),vitals:()=>t.getVitals(),mode:()=>t.mode,damage:a=>{t.player.applyDamage(a)},spawnPolice:a=>{const o=t.director;for(let l=0;l<a;l++){const c=Math.random()*Math.PI*2,h=120+Math.random()*150;o.acquire("SEDAN",t.player.x+Math.sin(c)*h,t.player.z+Math.cos(c)*h,Math.random()*Math.PI*2,"CHASE")}},keys:{down:a=>window.dispatchEvent(new KeyboardEvent("keydown",{code:a})),up:a=>window.dispatchEvent(new KeyboardEvent("keyup",{code:a}))},skipTo:a=>{t.time=a},forcePit:()=>{const o=t.director.police.filter(l=>l.active&&l.state==="DRIVE"&&l.role==="CHASE").sort((l,c)=>Math.hypot(l.x-t.player.x,l.z-t.player.z)-Math.hypot(c.x-t.player.x,c.z-t.player.z))[0];return o&&(o.role="PIT",o.pitPhase="APPROACH",o.pitSide=1,o.pitT=12),o?o.id:-1},forceBox:()=>{t.director.deployBoxIn(t.player)},spawnSpikes:()=>{const a=t.director,o=t.player;a.placeSpike(o.x+Math.sin(o.heading)*40,o.z+Math.cos(o.heading)*40,!0)},policeDump:()=>t.director.police.slice(0,200).map(o=>({id:o.id,role:o.role,state:o.state,type:o.type,d:Math.round(Math.hypot(o.x-t.player.x,o.z-t.player.z)),spd:Math.round(o.speed*3.6),pit:o.pitPhase}))};let i=performance.now();function r(a){requestAnimationFrame(r);const o=a-i;i=a,t.frame(o)}requestAnimationFrame(r),setTimeout(()=>t.ui.hideLoading(),6e3)}function mv(s,t){return s+Math.random()*(t-s)}pv();
