var _u="170";var Z0=0,Ef=1,J0=2;var jp=1,Mu=2,Ci=3,Gn=0,hn=1,Mt=2,Gt=0,mr=1,ss=2,Af=3,Rf=4,Co=5,bn=100,Q0=101,$0=102,eg=103,tg=104,xs=200,Po=201,ng=202,ig=203,sh=204,yr=205,Sl=206,sg=207,wl=208,rg=209,og=210,ag=211,lg=212,cg=213,hg=214,rh=0,oh=1,ah=2,_r=3,lh=4,ch=5,hh=6,uh=7,Kp=0,ug=1,dg=2,is=0,fg=1,pg=2,mg=3,Su=4,gg=5,xg=6,vg=7,Cf="attached",yg="detached",Zp=300,Mr=301,Sr=302,dh=303,fh=304,bl=306,kt=1e3,Pi=1001,mo=1002,It=1003,wu=1004;var fr=1005;var Xe=1006,lo=1007;var vn=1008;var ai=1009,Jp=1010,Qp=1011,go=1012,bu=1013,Di=1014,ri=1015,qt=1016,Tu=1017,Eu=1018,rs=1020,$p=35902,em=1021,tm=1022,cn=1023,nm=1024,im=1025,gr=1026,os=1027,Au=1028,Ru=1029,sm=1030,Cu=1031;var Pu=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,ph=35840,mh=35841,gh=35842,xh=35843,vh=36196,yh=37492,_h=37496,Mh=37808,Sh=37809,wh=37810,bh=37811,Th=37812,Eh=37813,Ah=37814,Rh=37815,Ch=37816,Ph=37817,Lh=37818,Ih=37819,Dh=37820,Nh=37821,Ya=36492,Uh=36494,Oh=36495,rm=36283,Fh=36284,kh=36285,zh=36286;var wr=2300,br=2301,Sc=2302,Pf=2400,Lf=2401,If=2402,_g=2500;var om=0,Tl=1,Lo=2,Mg=3200,Sg=3201;var Lu=0,wg=1,ii="",it="srgb",dn="srgb-linear",El="linear",yt="srgb";var js=7680;var Df=519,bg=512,Tg=513,Eg=514,am=515,Ag=516,Rg=517,Cg=518,Pg=519,Bh=35044,lm=35048;var Nf="300 es",Li=2e3,ja=2001,as=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,co=Math.PI/180,Tr=180/Math.PI;function oi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Vt(r,e,t){return Math.max(e,Math.min(t,r))}function Iu(r,e){return(r%e+e)%e}function Lg(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ig(r,e,t){return r!==e?(t-r)/(e-r):0}function ho(r,e,t){return(1-t)*r+t*e}function Dg(r,e,t,n){return ho(r,e,1-Math.exp(-t*n))}function Ng(r,e=1){return e-Math.abs(Iu(r,e*2)-e)}function Ug(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Og(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Fg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function kg(r,e){return r+Math.random()*(e-r)}function zg(r){return r*(.5-Math.random())}function Bg(r){r!==void 0&&(Uf=r);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hg(r){return r*co}function Vg(r){return r*Tr}function Gg(r){return(r&r-1)===0&&r!==0}function Wg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Xg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function qg(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function xt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Nr={DEG2RAD:co,RAD2DEG:Tr,generateUUID:oi,clamp:Vt,euclideanModulo:Iu,mapLinear:Lg,inverseLerp:Ig,lerp:ho,damp:Dg,pingpong:Ng,smoothstep:Ug,smootherstep:Og,randInt:Fg,randFloat:kg,randFloatSpread:zg,seededRandom:Bg,degToRad:Hg,radToDeg:Vg,isPowerOfTwo:Gg,ceilPowerOfTwo:Wg,floorPowerOfTwo:Xg,setQuaternionFromProperEuler:qg,normalize:xt,denormalize:si},$=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],_=i[4],v=i[7],w=i[2],b=i[5],T=i[8];return s[0]=o*x+a*y+l*w,s[3]=o*g+a*_+l*b,s[6]=o*m+a*v+l*T,s[1]=c*x+h*y+u*w,s[4]=c*g+h*_+u*b,s[7]=c*m+h*v+u*T,s[2]=d*x+f*y+p*w,s[5]=d*g+f*_+p*b,s[8]=d*m+f*v+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wc.makeScale(e,t)),this}rotate(e){return this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new We;function cm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function xo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yg(){let r=xo("canvas");return r.style.display="block",r}var Of={};function oo(r){r in Of||(Of[r]=!0,console.warn(r))}function jg(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Kg(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zg(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ii?El:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ii(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ff=[.64,.33,.3,.6,.15,.06],kf=[.2126,.7152,.0722],zf=[.3127,.329],Bf=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[dn]:{primaries:Ff,whitePoint:zf,transfer:El,toXYZ:Bf,fromXYZ:Hf,luminanceCoefficients:kf,workingColorSpaceConfig:{unpackColorSpace:it},outputColorSpaceConfig:{drawingBufferColorSpace:it}},[it]:{primaries:Ff,whitePoint:zf,transfer:yt,toXYZ:Bf,fromXYZ:Hf,luminanceCoefficients:kf,outputColorSpaceConfig:{drawingBufferColorSpace:it}}});var Ks,Hh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=xo("canvas")),Ks.width=e.width,Ks.height=e.height;let n=Ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ii(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,Ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(bc(i[o].image)):s.push(bc(i[o]))}else s=bc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function bc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,Dt=class r extends as{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Pi,i=Pi,s=Xe,o=vn,a=cn,l=ai,c=r.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=oi(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Zp;Dt.DEFAULT_ANISOTROPY=1;var Ye=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,w=(m+1)/2,b=(h+d)/4,T=(u+x)/4,E=(p+g)/4;return _>v&&_>w?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=T/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=E/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=E/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vh=class extends as{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Dt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends Vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Za=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=It,this.minFilter=It,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=It,this.minFilter=It,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var st=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),b=Math.atan2(w,m*y);g=Math.sin(g*b)/w,a=Math.sin(a*b)/w}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new R,Vf=new st,Tn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),fa.subVectors(this.max,Kr),Zs.subVectors(e.a,Kr),Js.subVectors(e.b,Kr),Qs.subVectors(e.c,Kr),Ki.subVectors(Js,Zs),Zi.subVectors(Qs,Js),Rs.subVectors(Zs,Qs);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-Rs.z,Rs.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,Rs.z,0,-Rs.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-Rs.y,Rs.x,0];return!Ec(t,Zs,Js,Qs,fa)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Zs,Js,Qs,fa))?!1:(pa.crossVectors(Ki,Zi),t=[pa.x,pa.y,pa.z],Ec(t,Zs,Js,Qs,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new R,new R,new R,new R,new R,new R,new R,new R],$n=new R,da=new Tn,Zs=new R,Js=new R,Qs=new R,Ki=new R,Zi=new R,Rs=new R,Kr=new R,fa=new R,pa=new R,Cs=new R;function Ec(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Cs.fromArray(r,s);let a=i.x*Math.abs(Cs.x)+i.y*Math.abs(Cs.y)+i.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $g=new Tn,Zr=new R,Ac=new R,en=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$g.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Ac)),this.expandByPoint(Zr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new R,Rc=new R,ma=new R,Ji=new R,Cc=new R,ga=new R,Pc=new R,Er=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rc.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Rc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=Ji.dot(this.direction),l=-Ji.dot(ma),c=Ji.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Rc).addScaledVector(ma,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,s){Cc.subVectors(t,e),ga.subVectors(n,e),Pc.crossVectors(Cc,ga);let o=this.direction.dot(Pc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let l=a*this.direction.dot(ga.crossVectors(Ji,ga));if(l<0)return null;let c=a*this.direction.dot(Cc.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(Pc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,d,f,p,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,d,f,p,x,g)}set(e,t,n,i,s,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ex,e,tx)}lookAt(e,t,n){let i=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Qi.crossVectors(n,Ln),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Qi.crossVectors(n,Ln)),Qi.normalize(),xa.crossVectors(Ln,Qi),i[0]=Qi.x,i[4]=xa.x,i[8]=Ln.x,i[1]=Qi.y,i[5]=xa.y,i[9]=Ln.y,i[2]=Qi.z,i[6]=xa.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],w=n[15],b=i[0],T=i[4],E=i[8],M=i[12],S=i[1],P=i[5],I=i[9],D=i[13],k=i[2],W=i[6],B=i[10],Z=i[14],H=i[3],ee=i[7],ae=i[11],ye=i[15];return s[0]=o*b+a*S+l*k+c*H,s[4]=o*T+a*P+l*W+c*ee,s[8]=o*E+a*I+l*B+c*ae,s[12]=o*M+a*D+l*Z+c*ye,s[1]=h*b+u*S+d*k+f*H,s[5]=h*T+u*P+d*W+f*ee,s[9]=h*E+u*I+d*B+f*ae,s[13]=h*M+u*D+d*Z+f*ye,s[2]=p*b+x*S+g*k+m*H,s[6]=p*T+x*P+g*W+m*ee,s[10]=p*E+x*I+g*B+m*ae,s[14]=p*M+x*D+g*Z+m*ye,s[3]=y*b+_*S+v*k+w*H,s[7]=y*T+_*P+v*W+w*ee,s[11]=y*E+_*I+v*B+w*ae,s[15]=y*M+_*D+v*Z+w*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+g*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,_=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,v=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,w=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,b=t*y+n*_+i*v+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=y*T,e[1]=(x*d*s-u*g*s-x*i*f+n*g*f+u*i*m-n*d*m)*T,e[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*m+n*l*m)*T,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=_*T,e[5]=(h*g*s-p*d*s+p*i*f-t*g*f-h*i*m+t*d*m)*T,e[6]=(p*l*s-o*g*s-p*i*c+t*g*c+o*i*m-t*l*m)*T,e[7]=(o*d*s-h*l*s+h*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=v*T,e[9]=(p*u*s-h*x*s-p*n*f+t*x*f+h*n*m-t*u*m)*T,e[10]=(o*x*s-p*a*s+p*n*c-t*x*c-o*n*m+t*a*m)*T,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=w*T,e[13]=(h*x*i-p*u*i+p*n*d-t*x*d-h*n*g+t*u*g)*T,e[14]=(p*a*i-o*x*i-p*n*l+t*x*l+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,g=o*u,m=a*u,y=l*c,_=l*h,v=l*u,w=n.x,b=n.y,T=n.z;return i[0]=(1-(x+m))*w,i[1]=(f+v)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+m))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(p+_)*T,i[9]=(g-y)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=$s.set(i[0],i[1],i[2]).length(),o=$s.set(i[4],i[5],i[6]).length(),a=$s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let c=1/s,h=1/o,u=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Li){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,p;if(a===Li)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===ja)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Li){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-s),d=(t+e)*c,f=(n+i)*h,p,x;if(a===Li)p=(o+s)*u,x=-2*u;else if(a===ja)p=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new R,ei=new ue,ex=new R(0,0,0),tx=new R(1,1,1),Qi=new R,xa=new R,Ln=new R,Gf=new ue,Wf=new st,un=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nx=0,Xf=new R,er=new st,Ti=new ue,va=new R,Jr=new R,ix=new R,sx=new st,qf=new R(1,0,0),Yf=new R(0,1,0),jf=new R(0,0,1),Kf={type:"added"},rx={type:"removed"},tr={type:"childadded",child:null},Lc={type:"childremoved",child:null},Et=class r extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new un,n=new st,i=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new We}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Jr,va,this.up):Ti.lookAt(va,Jr,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),er.setFromRotationMatrix(Ti),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,sx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Et.DEFAULT_UP=new R(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new R,Ei=new R,Ic=new R,Ai=new R,nr=new R,ir=new R,Zf=new R,Dc=new R,Nc=new R,Uc=new R,Oc=new Ye,Fc=new Ye,kc=new Ye,ts=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ti.subVectors(i,t),Ei.subVectors(n,t),Ic.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ei),l=ti.dot(Ic),c=Ei.dot(Ei),h=Ei.dot(Ic),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Oc.setScalar(0),Fc.setScalar(0),kc.setScalar(0),Oc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Oc,s.x),o.addScaledVector(Fc,s.y),o.addScaledVector(kc,s.z),o}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Ei.subVectors(e,t),ti.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;nr.subVectors(i,n),ir.subVectors(s,n),Dc.subVectors(e,n);let l=nr.dot(Dc),c=ir.dot(Dc);if(l<=0&&c<=0)return t.copy(n);Nc.subVectors(e,i);let h=nr.dot(Nc),u=ir.dot(Nc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(nr,o);Uc.subVectors(e,s);let f=nr.dot(Uc),p=ir.dot(Uc);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ir,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Zf.subVectors(s,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Zf,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ya={h:0,s:0,l:0};function zc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Iu(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=zc(o,s,e+1/3),this.g=zc(o,s,e),this.b=zc(o,s,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=it){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let n=hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return tt.fromWorkingColorSpace(ln.copy(this),e),Math.round(Vt(ln.r*255,0,255))*65536+Math.round(Vt(ln.g*255,0,255))*256+Math.round(Vt(ln.b*255,0,255))}getHexString(e=it){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,s=ln.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=it){tt.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==it?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ya);let n=ho($i.h,ya.h,t),i=ho($i.s,ya.s,t),s=ho($i.l,ya.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new oe;oe.NAMES=hm;var ox=0,yn=class extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=oi(),this.name="",this.blending=mr,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=yr,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sh&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zt=class extends yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new R,_a=new $,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bh&&(e.usage=this.usage),e}};var Qa=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $a=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},ax=0,Vn=new ue,Bc=new Et,sr=new R,In=new Tn,Qr=new Tn,Kt=new R,_t=class r extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cm(e)?$a:Qa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(In.min,Qr.min),In.expandByPoint(Kt),Kt.addVectors(In.max,Qr.max),In.expandByPoint(Kt)):(In.expandByPoint(Qr.min),In.expandByPoint(Qr.max))}In.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Kt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(e,c),Kt.add(sr)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new R,l[E]=new R;let c=new R,h=new R,u=new R,d=new $,f=new $,p=new $,x=new R,g=new R;function m(E,M,S){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,E),f.fromBufferAttribute(s,M),p.fromBufferAttribute(s,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),a[E].add(x),a[M].add(x),a[S].add(x),l[E].add(g),l[M].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){let S=y[E],P=S.start,I=S.count;for(let D=P,k=P+I;D<k;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new R,v=new R,w=new R,b=new R;function T(E){w.fromBufferAttribute(i,E),b.copy(w);let M=a[E];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(b,M);let P=v.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,P)}for(let E=0,M=y.length;E<M;++E){let S=y[E],P=S.start,I=S.count;for(let D=P,k=P+I;D<k;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new ue,Ps=new Er,Ma=new en,Qf=new R,Sa=new R,wa=new R,ba=new R,Hc=new R,Ta=new R,$f=new R,Ea=new R,Ie=class extends Et{constructor(e=new _t,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ta.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Hc.fromBufferAttribute(u,e),o?Ta.addScaledVector(Hc,h):Ta.addScaledVector(Hc.sub(t),h))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ps.copy(e.ray).recast(e.near),!(Ma.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ma,Qf)===null||Ps.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(Jf.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let b=a.getX(v),T=a.getX(v+1),E=a.getX(v+2);i=Aa(this,m,e,n,c,h,u,b,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);i=Aa(this,o,e,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let b=v,T=v+1,E=v+2;i=Aa(this,m,e,n,c,h,u,b,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;i=Aa(this,o,e,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function lx(r,e,t,n,i,s,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Gn,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:r}}function Aa(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Sa),r.getVertexPosition(l,wa),r.getVertexPosition(c,ba);let h=lx(r,e,t,n,Sa,wa,ba,$f);if(h){let u=new R;ts.getBarycoord($f,Sa,wa,ba,u),i&&(h.uv=ts.getInterpolatedAttribute(i,a,l,c,u,new $)),s&&(h.uv1=ts.getInterpolatedAttribute(s,a,l,c,u,new $)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};ts.getNormal(Sa,wa,ba,d.normal),h.face=d,h.barycoord=u}return h}var Dn=class r extends _t{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(x,g,m,y,_,v,w,b,T,E,M){let S=v/T,P=w/E,I=v/2,D=w/2,k=b/2,W=T+1,B=E+1,Z=0,H=0,ee=new R;for(let ae=0;ae<B;ae++){let ye=ae*P-D;for(let Ee=0;Ee<W;Ee++){let Be=Ee*S-I;ee[x]=Be*y,ee[g]=ye*_,ee[m]=k,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[m]=b>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Ee/T),u.push(1-ae/E),Z+=1}}for(let ae=0;ae<E;ae++)for(let ye=0;ye<T;ye++){let Ee=d+ye+W*ae,Be=d+ye+W*(ae+1),Y=d+(ye+1)+W*(ae+1),ne=d+(ye+1)+W*ae;l.push(Ee,Be,ne),l.push(Be,Y,ne),H+=6}a.addGroup(f,H,M),f+=H,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ar(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function xn(r){let e={};for(let t=0;t<r.length;t++){let n=Ar(r[t]);for(let i in n)e[i]=n[i]}return e}function cx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function um(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Un={clone:Ar,merge:xn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=cx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},el=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new R,ep=new $,tp=new $,Lt=class extends el{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=-90,or=1,Gh=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(rr,or,e,t);i.layers=this.layers,this.add(i);let s=new Lt(rr,or,e,t);s.layers=this.layers,this.add(s);let o=new Lt(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new Lt(rr,or,e,t);a.layers=this.layers,this.add(a);let l=new Lt(rr,or,e,t);l.layers=this.layers,this.add(l);let c=new Lt(rr,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tl=class extends Dt{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wh=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xe}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Gt});s.uniforms.tEquirect.value=t;let o=new Ie(i,s),a=t.minFilter;return t.minFilter===vn&&(t.minFilter=Xe),new Gh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Vc=new R,dx=new R,fx=new We,ni=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vc.subVectors(n,t).cross(dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fx.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new en,Ra=new R,Os=class{constructor(e=new ni,t=new ni,n=new ni,i=new ni,s=new ni,o=new ni){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],y=i[13],_=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,g-f,v-m).normalize(),n[1].setComponents(l+s,d+c,g+f,v+m).normalize(),n[2].setComponents(l+o,d+h,g+p,v+y).normalize(),n[3].setComponents(l-o,d-h,g-p,v-y).normalize(),n[4].setComponents(l-a,d-u,g-x,v-_).normalize(),t===Li)n[5].setComponents(l+a,d+u,g+x,v+_).normalize();else if(t===ja)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function px(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var fi=class r extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let _=0;_<c;_++){let v=_*u-s;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),b=y+1+c*m;f.push(_,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gx=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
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
#endif`,Cx=`#ifdef USE_BUMPMAP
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nv=`#ifdef USE_GRADIENTMAP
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
}`,iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ov=`uniform bool receiveShadow;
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
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dv=`PhysicalMaterial material;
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
#endif`,fv=`struct PhysicalMaterial {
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
}`,pv=`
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
#endif`,mv=`#if defined( RE_IndirectDiffuse )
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`#ifdef USE_MORPHTARGETS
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
#endif`,Lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fv=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,Fy=`#define PHONG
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
}`,ky=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,By=`#define TOON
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
}`,Hy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:mx,alphahash_pars_fragment:gx,alphamap_fragment:xx,alphamap_pars_fragment:vx,alphatest_fragment:yx,alphatest_pars_fragment:_x,aomap_fragment:Mx,aomap_pars_fragment:Sx,batching_pars_vertex:wx,batching_vertex:bx,begin_vertex:Tx,beginnormal_vertex:Ex,bsdfs:Ax,iridescence_fragment:Rx,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Dx,color_fragment:Nx,color_pars_fragment:Ux,color_pars_vertex:Ox,color_vertex:Fx,common:kx,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Vx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:qx,envmap_fragment:Yx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Kx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:av,envmap_vertex:Jx,fog_vertex:Qx,fog_pars_vertex:$x,fog_fragment:ev,fog_pars_fragment:tv,gradientmap_pars_fragment:nv,lightmap_pars_fragment:iv,lights_lambert_fragment:sv,lights_lambert_pars_fragment:rv,lights_pars_begin:ov,lights_toon_fragment:lv,lights_toon_pars_fragment:cv,lights_phong_fragment:hv,lights_phong_pars_fragment:uv,lights_physical_fragment:dv,lights_physical_pars_fragment:fv,lights_fragment_begin:pv,lights_fragment_maps:mv,lights_fragment_end:gv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:vv,logdepthbuf_pars_vertex:yv,logdepthbuf_vertex:_v,map_fragment:Mv,map_pars_fragment:Sv,map_particle_fragment:wv,map_particle_pars_fragment:bv,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:Ev,morphinstance_vertex:Av,morphcolor_vertex:Rv,morphnormal_vertex:Cv,morphtarget_pars_vertex:Pv,morphtarget_vertex:Lv,normal_fragment_begin:Iv,normal_fragment_maps:Dv,normal_pars_fragment:Nv,normal_pars_vertex:Uv,normal_vertex:Ov,normalmap_pars_fragment:Fv,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:zv,clearcoat_pars_fragment:Bv,iridescence_pars_fragment:Hv,opaque_fragment:Vv,packing:Gv,premultiplied_alpha_fragment:Wv,project_vertex:Xv,dithering_fragment:qv,dithering_pars_fragment:Yv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:Jv,shadowmap_vertex:Qv,shadowmask_pars_fragment:$v,skinbase_vertex:ey,skinning_pars_vertex:ty,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:hy,uv_pars_vertex:uy,uv_vertex:dy,worldpos_vertex:fy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:xy,cube_vert:vy,cube_frag:yy,depth_vert:_y,depth_frag:My,distanceRGBA_vert:Sy,distanceRGBA_frag:wy,equirect_vert:by,equirect_frag:Ty,linedashed_vert:Ey,linedashed_frag:Ay,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Py,meshlambert_frag:Ly,meshmatcap_vert:Iy,meshmatcap_frag:Dy,meshnormal_vert:Ny,meshnormal_frag:Uy,meshphong_vert:Oy,meshphong_frag:Fy,meshphysical_vert:ky,meshphysical_frag:zy,meshtoon_vert:By,meshtoon_frag:Hy,points_vert:Vy,points_frag:Gy,shadow_vert:Wy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy},he={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},di={basic:{uniforms:xn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:xn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new oe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:xn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:xn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:xn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new oe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:xn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:xn([he.points,he.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:xn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:xn([he.common,he.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:xn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:xn([he.sprite,he.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:xn([he.common,he.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:xn([he.lights,he.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};di.physical={uniforms:xn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Ca={r:0,b:0,g:0},Is=new un,jy=new ue;function Ky(r,e,t,n,i,s,o){let a=new oe(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,v=p(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),_=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===bl)?(h===void 0&&(h=new Ie(new Dn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Ar(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Is.copy(_.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(Is)),h.material.toneMapped=tt.getTransfer(v.colorSpace)!==yt,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ie(new fi(2,2),new At({name:"BackgroundMaterial",uniforms:Ar(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=tt.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Ca,um(r)),n.buffers.color.setClear(Ca.r,Ca.g,Ca.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g}}function Zy(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(S,P,I,D,k){let W=!1,B=u(D,I,P);s!==B&&(s=B,c(s.object)),W=f(S,D,I,k),W&&p(S,D,I,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,P,I,D),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,P,I){let D=I.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let W=k[P.id];W===void 0&&(W={},k[P.id]=W);let B=W[D];return B===void 0&&(B=d(l()),W[D]=B),B}function d(S){let P=[],I=[],D=[];for(let k=0;k<t;k++)P[k]=0,I[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,P,I,D){let k=s.attributes,W=P.attributes,B=0,Z=I.getAttributes();for(let H in Z)if(Z[H].location>=0){let ae=k[H],ye=W[H];if(ye===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ae===void 0||ae.attribute!==ye||ye&&ae.data!==ye.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function p(S,P,I,D){let k={},W=P.attributes,B=0,Z=I.getAttributes();for(let H in Z)if(Z[H].location>=0){let ae=W[H];ae===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor));let ye={};ye.attribute=ae,ae&&ae.data&&(ye.data=ae.data),k[H]=ye,B++}s.attributes=k,s.attributesNum=B,s.index=D}function x(){let S=s.newAttributes;for(let P=0,I=S.length;P<I;P++)S[P]=0}function g(S){m(S,0)}function m(S,P){let I=s.newAttributes,D=s.enabledAttributes,k=s.attributeDivisors;I[S]=1,D[S]===0&&(r.enableVertexAttribArray(S),D[S]=1),k[S]!==P&&(r.vertexAttribDivisor(S,P),k[S]=P)}function y(){let S=s.newAttributes,P=s.enabledAttributes;for(let I=0,D=P.length;I<D;I++)P[I]!==S[I]&&(r.disableVertexAttribArray(I),P[I]=0)}function _(S,P,I,D,k,W,B){B===!0?r.vertexAttribIPointer(S,P,I,k,W):r.vertexAttribPointer(S,P,I,D,k,W)}function v(S,P,I,D){x();let k=D.attributes,W=I.getAttributes(),B=P.defaultAttributeValues;for(let Z in W){let H=W[Z];if(H.location>=0){let ee=k[Z];if(ee===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){let ae=ee.normalized,ye=ee.itemSize,Ee=e.get(ee);if(Ee===void 0)continue;let Be=Ee.buffer,Y=Ee.type,ne=Ee.bytesPerElement,_e=Y===r.INT||Y===r.UNSIGNED_INT||ee.gpuType===bu;if(ee.isInterleavedBufferAttribute){let re=ee.data,Ae=re.stride,Le=ee.offset;if(re.isInstancedInterleavedBuffer){for(let Oe=0;Oe<H.locationSize;Oe++)m(H.location+Oe,re.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Oe=0;Oe<H.locationSize;Oe++)g(H.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,Be);for(let Oe=0;Oe<H.locationSize;Oe++)_(H.location+Oe,ye/H.locationSize,Y,ae,Ae*ne,(Le+ye/H.locationSize*Oe)*ne,_e)}else{if(ee.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)m(H.location+re,ee.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let re=0;re<H.locationSize;re++)g(H.location+re);r.bindBuffer(r.ARRAY_BUFFER,Be);for(let re=0;re<H.locationSize;re++)_(H.location+re,ye/H.locationSize,Y,ae,ye*ne,ye/H.locationSize*re*ne,_e)}}else if(B!==void 0){let ae=B[Z];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(H.location,ae);break;case 3:r.vertexAttrib3fv(H.location,ae);break;case 4:r.vertexAttrib4fv(H.location,ae);break;default:r.vertexAttrib1fv(H.location,ae)}}}}y()}function w(){E();for(let S in n){let P=n[S];for(let I in P){let D=P[I];for(let k in D)h(D[k].object),delete D[k];delete P[I]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let I in P){let D=P[I];for(let k in D)h(D[k].object),delete D[k];delete P[I]}delete n[S.id]}function T(S){for(let P in n){let I=n[P];if(I[S.id]===void 0)continue;let D=I[S.id];for(let k in D)h(D[k].object),delete D[k];delete I[S.id]}}function E(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Jy(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qy(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==cn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ai&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!E)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function $y(r){let e=this,t=null,n=0,i=!1,s=!1,o=new ni,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let y=s?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=h(p,d,_,f);for(let w=0;w!==_;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function e_(r){let e=new WeakMap;function t(o,a){return a===dh?o.mapping=Mr:a===fh&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dh||a===fh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wh(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ls=class extends el{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pr=4,np=[.125,.215,.35,.446,.526,.582],Us=20,Gc=new ls,ip=new oe,Wc=null,Xc=0,qc=0,Yc=!1,Ns=(1+Math.sqrt(5))/2,ar=1/Ns,sp=[new R(-Ns,ar,0),new R(Ns,ar,0),new R(-ar,0,Ns),new R(ar,0,Ns),new R(0,Ns,-ar),new R(0,Ns,ar),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=Yc,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:qt,format:cn,colorSpace:dn,depthBuffer:!1},i=rp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t_(s)),this._blurMaterial=n_(s,e,t)}return i}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,Gc)}_sceneToCubeUV(e,t,n,i){let a=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ip),h.toneMapping=is,h.autoClear=!1;let f=new Zt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new Ie(new Dn,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(ip),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Pa(i,y*_,m>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Mr||e.mapping===Sr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Pa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=sp[(i-s-1)%sp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Us-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):Us;g>Us&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);let m=[],y=0;for(let T=0;T<Us;++T){let E=T/x,M=Math.exp(-E*E/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let v=this._sizeLods[i],w=3*v*(i>_-pr?i-_+pr:0),b=4*(this._cubeSize-v);Pa(t,w,b,3*v,2*v),l.setRenderTarget(t),l.render(u,Gc)}};function t_(r){let e=[],t=[],n=[],i=r,s=r-pr+1+np.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-pr?l=np[o-r+pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){let T=b%3*2/3-1,E=b>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(M,x*p*b),_.set(d,g*p*b);let S=[b,b,b,b,b,b];v.set(S,m*p*b)}let w=new _t;w.setAttribute("position",new Qe(y,x)),w.setAttribute("uv",new Qe(_,g)),w.setAttribute("faceIndex",new Qe(v,m)),e.push(w),i>pr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rp(r,e,t){let n=new Nt(r,e,t);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pa(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function n_(r,e,t){let n=new Float32Array(Us),i=new R(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function op(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function ap(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gt,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function i_(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===dh||l===fh,h=l===Mr||l===Sr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Rr(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Rr(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function s_(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function r_(r,e,t,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],b=y[_+1],T=y[_+2];d.push(w,b,b,T,T,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,b=_+1,T=_+2;d.push(w,b,b,T,T,w)}}else return;let g=new(cm(d)?$a:Qa)(d,1);g.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function o_(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function a_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function l_(r,e,t){let n=new WeakMap,i=new Ye;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*w*4*u),T=new Za(b,v,w,u);T.type=ri,T.needsUpdate=!0;let E=_*4;for(let S=0;S<u;S++){let P=g[S],I=m[S],D=y[S],k=v*w*4*S;for(let W=0;W<P.count;W++){let B=W*E;f===!0&&(i.fromBufferAttribute(P,W),b[k+B+0]=i.x,b[k+B+1]=i.y,b[k+B+2]=i.z,b[k+B+3]=0),p===!0&&(i.fromBufferAttribute(I,W),b[k+B+4]=i.x,b[k+B+5]=i.y,b[k+B+6]=i.z,b[k+B+7]=0),x===!0&&(i.fromBufferAttribute(D,W),b[k+B+8]=i.x,b[k+B+9]=i.y,b[k+B+10]=i.z,b[k+B+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new $(v,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function c_(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var cs=class extends Dt{constructor(e,t,n,i,s,o,a,l,c,h=gr){if(h!==gr&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gr&&(n=Di),n===void 0&&h===os&&(n=rs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:It,this.minFilter=l!==void 0?l:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fm=new Dt,lp=new cs(1,1),pm=new Za,mm=new vo,gm=new tl,cp=[],hp=[],up=new Float32Array(16),dp=new Float32Array(9),fp=new Float32Array(4);function Ur(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=cp[i];if(s===void 0&&(s=new Float32Array(i),cp[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Wt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Xt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Al(r,e){let t=hp[e];t===void 0&&(t=new Int32Array(e),hp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function h_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function u_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2fv(this.addr,e),Xt(t,e)}}function d_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;r.uniform3fv(this.addr,e),Xt(t,e)}}function f_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4fv(this.addr,e),Xt(t,e)}}function p_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;fp.set(n),r.uniformMatrix2fv(this.addr,!1,fp),Xt(t,n)}}function m_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;dp.set(n),r.uniformMatrix3fv(this.addr,!1,dp),Xt(t,n)}}function g_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;up.set(n),r.uniformMatrix4fv(this.addr,!1,up),Xt(t,n)}}function x_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function v_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2iv(this.addr,e),Xt(t,e)}}function y_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;r.uniform3iv(this.addr,e),Xt(t,e)}}function __(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4iv(this.addr,e),Xt(t,e)}}function M_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function S_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2uiv(this.addr,e),Xt(t,e)}}function w_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;r.uniform3uiv(this.addr,e),Xt(t,e)}}function b_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4uiv(this.addr,e),Xt(t,e)}}function T_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(lp.compareFunction=am,s=lp):s=fm,t.setTexture2D(e||s,i)}function E_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mm,i)}function A_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||gm,i)}function R_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||pm,i)}function C_(r){switch(r){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return M_;case 36294:return S_;case 36295:return w_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(r,e){r.uniform1fv(this.addr,e)}function L_(r,e){let t=Ur(e,this.size,2);r.uniform2fv(this.addr,t)}function I_(r,e){let t=Ur(e,this.size,3);r.uniform3fv(this.addr,t)}function D_(r,e){let t=Ur(e,this.size,4);r.uniform4fv(this.addr,t)}function N_(r,e){let t=Ur(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function U_(r,e){let t=Ur(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function O_(r,e){let t=Ur(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function F_(r,e){r.uniform1iv(this.addr,e)}function k_(r,e){r.uniform2iv(this.addr,e)}function z_(r,e){r.uniform3iv(this.addr,e)}function B_(r,e){r.uniform4iv(this.addr,e)}function H_(r,e){r.uniform1uiv(this.addr,e)}function V_(r,e){r.uniform2uiv(this.addr,e)}function G_(r,e){r.uniform3uiv(this.addr,e)}function W_(r,e){r.uniform4uiv(this.addr,e)}function X_(r,e,t){let n=this.cache,i=e.length,s=Al(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||fm,s[o])}function q_(r,e,t){let n=this.cache,i=e.length,s=Al(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||mm,s[o])}function Y_(r,e,t){let n=this.cache,i=e.length,s=Al(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||gm,s[o])}function j_(r,e,t){let n=this.cache,i=e.length,s=Al(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||pm,s[o])}function K_(r){switch(r){case 5126:return P_;case 35664:return L_;case 35665:return I_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return F_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return B_;case 5125:return H_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return j_}}var Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C_(t.type)}},qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},Yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function pp(r,e){r.seq.push(e),r.map[e.id]=e}function Z_(r,e,t){let n=r.name,i=n.length;for(jc.lastIndex=0;;){let s=jc.exec(n),o=jc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){pp(t,c===void 0?new Xh(a,r,e):new qh(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Yh(a),pp(t,u)),t=u}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Z_(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function mp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var J_=37297,Q_=0;function $_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gp=new We;function eM(r){tt._getMatrix(gp,tt.workingColorSpace,r);let e=`mat3( ${gp.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(r)){case El:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function xp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+$_(r.getShaderSource(e),o)}else return i}function tM(r,e){let t=eM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nM(r,e){let t;switch(e){case fg:t="Linear";break;case pg:t="Reinhard";break;case mg:t="Cineon";break;case Su:t="ACESFilmic";break;case xg:t="AgX";break;case vg:t="Neutral";break;case gg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var La=new R;function iM(){tt.getLuminanceCoefficients(La);let r=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function rM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oM(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function ao(r){return r!==""}function vp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(r){return r.replace(aM,cM)}var lM=new Map;function cM(r,e){let t=ke[e];if(t===void 0){let n=lM.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jh(t)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(r){return r.replace(hM,uM)}function uM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Mp(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===jp?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Mu?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function fM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Mr:case Sr:e="ENVMAP_TYPE_CUBE";break;case bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Sr:e="ENVMAP_MODE_REFRACTION";break}return e}function mM(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Kp:e="ENVMAP_BLENDING_MULTIPLY";break;case ug:e="ENVMAP_BLENDING_MIX";break;case dg:e="ENVMAP_BLENDING_ADD";break}return e}function gM(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function xM(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dM(t),c=fM(t),h=pM(t),u=mM(t),d=gM(t),f=sM(t),p=rM(s),x=i.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ao).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(g=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?ke.tonemapping_pars_fragment:"",t.toneMapping!==is?nM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,tM("linearToOutputTexel",t.outputColorSpace),iM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=jh(o),o=vp(o,t),o=yp(o,t),a=jh(a),a=vp(a,t),a=yp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,v=y+m+a,w=mp(i,i.VERTEX_SHADER,_),b=mp(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(P){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(w).trim(),k=i.getShaderInfoLog(b).trim(),W=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,w,b);else{let Z=xp(i,w,"vertex"),H=xp(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Z+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||k==="")&&(B=!1);B&&(P.diagnostics={runnable:W,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:k,prefix:m}})}i.deleteShader(w),i.deleteShader(b),E=new vr(i,x),M=oM(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,J_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var vM=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zh(e),t.set(e,n)),n}},Zh=class{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}};function yM(r,e,t,n,i,s,o){let a=new Ja,l=new Kh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,P,I,D){let k=I.fog,W=D.geometry,B=M.isMeshStandardMaterial?I.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),H=Z&&Z.mapping===bl?Z.image.height:null,ee=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ye=ae!==void 0?ae.length:0,Ee=0;W.morphAttributes.position!==void 0&&(Ee=1),W.morphAttributes.normal!==void 0&&(Ee=2),W.morphAttributes.color!==void 0&&(Ee=3);let Be,Y,ne,_e;if(ee){let gt=di[ee];Be=gt.vertexShader,Y=gt.fragmentShader}else Be=M.vertexShader,Y=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),_e=l.getFragmentShaderID(M);let re=r.getRenderTarget(),Ae=r.state.buffers.depth.getReversed(),Le=D.isInstancedMesh===!0,Oe=D.isBatchedMesh===!0,wt=!!M.map,Je=!!M.matcap,Rt=!!Z,U=!!M.aoMap,rn=!!M.lightMap,je=!!M.bumpMap,Ke=!!M.normalMap,Pe=!!M.displacementMap,mt=!!M.emissiveMap,Ce=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,z=M.clearcoat>0,K=M.dispersion>0,Q=M.iridescence>0,j=M.sheen>0,Me=M.transmission>0,ce=A&&!!M.anisotropyMap,de=z&&!!M.clearcoatMap,qe=z&&!!M.clearcoatNormalMap,ie=z&&!!M.clearcoatRoughnessMap,xe=Q&&!!M.iridescenceMap,De=Q&&!!M.iridescenceThicknessMap,Ue=j&&!!M.sheenColorMap,ve=j&&!!M.sheenRoughnessMap,et=!!M.specularMap,Fe=!!M.specularColorMap,at=!!M.specularIntensityMap,N=Me&&!!M.transmissionMap,le=Me&&!!M.thicknessMap,X=!!M.gradientMap,J=!!M.alphaMap,me=M.alphaTest>0,fe=!!M.alphaHash,Ve=!!M.extensions,Ft=is;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ft=r.toneMapping);let on={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Be,fragmentShader:Y,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&D._colorsTexture!==null,instancing:Le,instancingColor:Le&&D.instanceColor!==null,instancingMorph:Le&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?r.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:wt,matcap:Je,envMap:Rt,envMapMode:Rt&&Z.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:rn,bumpMap:je,normalMap:Ke,displacementMap:d&&Pe,emissiveMap:mt,normalMapObjectSpace:Ke&&M.normalMapType===wg,normalMapTangentSpace:Ke&&M.normalMapType===Lu,metalnessMap:Ce,roughnessMap:L,anisotropy:A,anisotropyMap:ce,clearcoat:z,clearcoatMap:de,clearcoatNormalMap:qe,clearcoatRoughnessMap:ie,dispersion:K,iridescence:Q,iridescenceMap:xe,iridescenceThicknessMap:De,sheen:j,sheenColorMap:Ue,sheenRoughnessMap:ve,specularMap:et,specularColorMap:Fe,specularIntensityMap:at,transmission:Me,transmissionMap:N,thicknessMap:le,gradientMap:X,opaque:M.transparent===!1&&M.blending===mr&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:me,alphaHash:fe,combine:M.combine,mapUv:wt&&x(M.map.channel),aoMapUv:U&&x(M.aoMap.channel),lightMapUv:rn&&x(M.lightMap.channel),bumpMapUv:je&&x(M.bumpMap.channel),normalMapUv:Ke&&x(M.normalMap.channel),displacementMapUv:Pe&&x(M.displacementMap.channel),emissiveMapUv:mt&&x(M.emissiveMap.channel),metalnessMapUv:Ce&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:ce&&x(M.anisotropyMap.channel),clearcoatMapUv:de&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:De&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(M.sheenRoughnessMap.channel),specularMapUv:et&&x(M.specularMap.channel),specularColorMapUv:Fe&&x(M.specularColorMap.channel),specularIntensityMapUv:at&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:le&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ke||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(wt||J),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ft,decodeVideoTexture:wt&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Mt,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(S,M),_(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=p[M.type],P;if(S){let I=di[S];P=Un.clone(I.uniforms)}else P=M.uniforms;return P}function w(M,S){let P;for(let I=0,D=h.length;I<D;I++){let k=h[I];if(k.cacheKey===S){P=k,++P.usedTimes;break}}return P===void 0&&(P=new xM(r,S,M,s),h.push(P)),P}function b(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:E}}function _M(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function MM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Sp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function wp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,p,x,g){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},r[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||MM),n.length>1&&n.sort(d||Sp),i.length>1&&i.sort(d||Sp)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function SM(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new wp,r.set(n,[o])):i>=s.length?(o=new wp,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function wM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new oe};break;case"SpotLight":t={position:new R,direction:new R,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function bM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var TM=0;function EM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function AM(r){let e=new wM,t=bM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let i=new R,s=new ue,o=new ue;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,w=0,b=0,T=0;c.sort(EM);for(let M=0,S=c.length;M<S;M++){let P=c[M],I=P.color,D=P.intensity,k=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],D);T++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,H=t.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=B,f++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=k,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[x]=B;let Z=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Z.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=W,v++}x++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=B,g++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let Z=P.shadow,H=t.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=P.shadow.matrix,_++}n.point[p]=B,p++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(D),B.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[m]=B,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==w||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,E.directionalLength=f,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=w,E.numLightProbes=T,n.version=TM++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function bp(r){let e=new AM(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function RM(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new bp(r),e.set(i,[a])):s>=o.length?(a=new bp(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jh=class extends yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qh=class extends yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`;function LM(r,e,t){let n=new Os,i=new $,s=new $,o=new Ye,a=new Jh({depthPacking:Sg}),l=new Qh,c={},h=t.maxTextureSize,u={[Gn]:hn,[hn]:Gn,[Mt]:Mt},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:CM,fragmentShader:PM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jp;let m=this.type;this.render=function(b,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=r.getRenderTarget(),S=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Gt),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==Ci&&this.type===Ci,k=m===Ci&&this.type!==Ci;for(let W=0,B=b.length;W<B;W++){let Z=b[W],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ee=H.getFrameExtents();if(i.multiply(ee),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ee.x),i.x=s.x*ee.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ee.y),i.y=s.y*ee.y,H.mapSize.y=s.y)),H.map===null||D===!0||k===!0){let ye=this.type!==Ci?{minFilter:It,magFilter:It}:{};H.map!==null&&H.map.dispose(),H.map=new Nt(i.x,i.y,ye),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let ae=H.getViewportCount();for(let ye=0;ye<ae;ye++){let Ee=H.getViewport(ye);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),I.viewport(o),H.updateMatrices(Z,ye),n=H.getFrustum(),v(T,E,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Ci&&y(H,E),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(M,S,P)};function y(b,T){let E=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Nt(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,E,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,E,f,x,null)}function _(b,T,E,M){let S=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=E.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=S.uuid,D=T.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let W=k[D];W===void 0&&(W=S.clone(),k[D]=W,T.addEventListener("dispose",w)),S=W}if(S.visible=T.visible,S.wireframe=T.wireframe,M===Ci?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=r.properties.get(S);I.light=E}return S}function v(b,T,E,M,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let D=e.update(b),k=b.material;if(Array.isArray(k)){let W=D.groups;for(let B=0,Z=W.length;B<Z;B++){let H=W[B],ee=k[H.materialIndex];if(ee&&ee.visible){let ae=_(b,ee,M,S);b.onBeforeShadow(r,b,T,E,D,ae,H),r.renderBufferDirect(E,null,D,ae,b,H),b.onAfterShadow(r,b,T,E,D,ae,H)}}}else if(k.visible){let W=_(b,k,M,S);b.onBeforeShadow(r,b,T,E,D,W,null),r.renderBufferDirect(E,null,D,W,b,null),b.onAfterShadow(r,b,T,E,D,W,null)}}let I=b.children;for(let D=0,k=I.length;D<k;D++)v(I[D],T,E,M,S)}function w(b){b.target.removeEventListener("dispose",w);for(let E in c){let M=c[E],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var IM={[rh]:oh,[ah]:hh,[lh]:uh,[_r]:ch,[oh]:rh,[hh]:ah,[uh]:lh,[ch]:_r};function DM(r,e){function t(){let N=!1,le=new Ye,X=null,J=new Ye(0,0,0,0);return{setMask:function(me){X!==me&&!N&&(r.colorMask(me,me,me,me),X=me)},setLocked:function(me){N=me},setClear:function(me,fe,Ve,Ft,on){on===!0&&(me*=Ft,fe*=Ft,Ve*=Ft),le.set(me,fe,Ve,Ft),J.equals(le)===!1&&(r.clearColor(me,fe,Ve,Ft),J.copy(le))},reset:function(){N=!1,X=null,J.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,X=null,J=null,me=null;return{setReversed:function(fe){if(le!==fe){let Ve=e.get("EXT_clip_control");le?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let Ft=me;me=null,this.setClear(Ft)}le=fe},getReversed:function(){return le},setTest:function(fe){fe?re(r.DEPTH_TEST):Ae(r.DEPTH_TEST)},setMask:function(fe){X!==fe&&!N&&(r.depthMask(fe),X=fe)},setFunc:function(fe){if(le&&(fe=IM[fe]),J!==fe){switch(fe){case rh:r.depthFunc(r.NEVER);break;case oh:r.depthFunc(r.ALWAYS);break;case ah:r.depthFunc(r.LESS);break;case _r:r.depthFunc(r.LEQUAL);break;case lh:r.depthFunc(r.EQUAL);break;case ch:r.depthFunc(r.GEQUAL);break;case hh:r.depthFunc(r.GREATER);break;case uh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=fe}},setLocked:function(fe){N=fe},setClear:function(fe){me!==fe&&(le&&(fe=1-fe),r.clearDepth(fe),me=fe)},reset:function(){N=!1,X=null,J=null,me=null,le=!1}}}function i(){let N=!1,le=null,X=null,J=null,me=null,fe=null,Ve=null,Ft=null,on=null;return{setTest:function(gt){N||(gt?re(r.STENCIL_TEST):Ae(r.STENCIL_TEST))},setMask:function(gt){le!==gt&&!N&&(r.stencilMask(gt),le=gt)},setFunc:function(gt,Jn,Mi){(X!==gt||J!==Jn||me!==Mi)&&(r.stencilFunc(gt,Jn,Mi),X=gt,J=Jn,me=Mi)},setOp:function(gt,Jn,Mi){(fe!==gt||Ve!==Jn||Ft!==Mi)&&(r.stencilOp(gt,Jn,Mi),fe=gt,Ve=Jn,Ft=Mi)},setLocked:function(gt){N=gt},setClear:function(gt){on!==gt&&(r.clearStencil(gt),on=gt)},reset:function(){N=!1,le=null,X=null,J=null,me=null,fe=null,Ve=null,Ft=null,on=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,b=null,T=new oe(0,0,0),E=0,M=!1,S=null,P=null,I=null,D=null,k=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Z>=2);let ee=null,ae={},ye=r.getParameter(r.SCISSOR_BOX),Ee=r.getParameter(r.VIEWPORT),Be=new Ye().fromArray(ye),Y=new Ye().fromArray(Ee);function ne(N,le,X,J){let me=new Uint8Array(4),fe=r.createTexture();r.bindTexture(N,fe),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ve=0;Ve<X;Ve++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,me):r.texImage2D(le+Ve,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,me);return fe}let _e={};_e[r.TEXTURE_2D]=ne(r.TEXTURE_2D,r.TEXTURE_2D,1),_e[r.TEXTURE_CUBE_MAP]=ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[r.TEXTURE_2D_ARRAY]=ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_e[r.TEXTURE_3D]=ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(r.DEPTH_TEST),o.setFunc(_r),je(!1),Ke(Ef),re(r.CULL_FACE),U(Gt);function re(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Ae(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Le(N,le){return u[N]!==le?(r.bindFramebuffer(N,le),u[N]=le,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=le),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=le),!0):!1}function Oe(N,le){let X=f,J=!1;if(N){X=d.get(le),X===void 0&&(X=[],d.set(le,X));let me=N.textures;if(X.length!==me.length||X[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,Ve=me.length;fe<Ve;fe++)X[fe]=r.COLOR_ATTACHMENT0+fe;X.length=me.length,J=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,J=!0);J&&r.drawBuffers(X)}function wt(N){return p!==N?(r.useProgram(N),p=N,!0):!1}let Je={[bn]:r.FUNC_ADD,[Q0]:r.FUNC_SUBTRACT,[$0]:r.FUNC_REVERSE_SUBTRACT};Je[eg]=r.MIN,Je[tg]=r.MAX;let Rt={[xs]:r.ZERO,[Po]:r.ONE,[ng]:r.SRC_COLOR,[sh]:r.SRC_ALPHA,[og]:r.SRC_ALPHA_SATURATE,[wl]:r.DST_COLOR,[Sl]:r.DST_ALPHA,[ig]:r.ONE_MINUS_SRC_COLOR,[yr]:r.ONE_MINUS_SRC_ALPHA,[rg]:r.ONE_MINUS_DST_COLOR,[sg]:r.ONE_MINUS_DST_ALPHA,[ag]:r.CONSTANT_COLOR,[lg]:r.ONE_MINUS_CONSTANT_COLOR,[cg]:r.CONSTANT_ALPHA,[hg]:r.ONE_MINUS_CONSTANT_ALPHA};function U(N,le,X,J,me,fe,Ve,Ft,on,gt){if(N===Gt){x===!0&&(Ae(r.BLEND),x=!1);return}if(x===!1&&(re(r.BLEND),x=!0),N!==Co){if(N!==g||gt!==M){if((m!==bn||v!==bn)&&(r.blendEquation(r.FUNC_ADD),m=bn,v=bn),gt)switch(N){case mr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ss:r.blendFunc(r.ONE,r.ONE);break;case Af:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case mr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ss:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Af:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,w=null,b=null,T.set(0,0,0),E=0,g=N,M=gt}return}me=me||le,fe=fe||X,Ve=Ve||J,(le!==m||me!==v)&&(r.blendEquationSeparate(Je[le],Je[me]),m=le,v=me),(X!==y||J!==_||fe!==w||Ve!==b)&&(r.blendFuncSeparate(Rt[X],Rt[J],Rt[fe],Rt[Ve]),y=X,_=J,w=fe,b=Ve),(Ft.equals(T)===!1||on!==E)&&(r.blendColor(Ft.r,Ft.g,Ft.b,on),T.copy(Ft),E=on),g=N,M=!1}function rn(N,le){N.side===Mt?Ae(r.CULL_FACE):re(r.CULL_FACE);let X=N.side===hn;le&&(X=!X),je(X),N.blending===mr&&N.transparent===!1?U(Gt):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):Ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){S!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),S=N)}function Ke(N){N!==Z0?(re(r.CULL_FACE),N!==P&&(N===Ef?r.cullFace(r.BACK):N===J0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ae(r.CULL_FACE),P=N}function Pe(N){N!==I&&(B&&r.lineWidth(N),I=N)}function mt(N,le,X){N?(re(r.POLYGON_OFFSET_FILL),(D!==le||k!==X)&&(r.polygonOffset(le,X),D=le,k=X)):Ae(r.POLYGON_OFFSET_FILL)}function Ce(N){N?re(r.SCISSOR_TEST):Ae(r.SCISSOR_TEST)}function L(N){N===void 0&&(N=r.TEXTURE0+W-1),ee!==N&&(r.activeTexture(N),ee=N)}function A(N,le,X){X===void 0&&(ee===null?X=r.TEXTURE0+W-1:X=ee);let J=ae[X];J===void 0&&(J={type:void 0,texture:void 0},ae[X]=J),(J.type!==N||J.texture!==le)&&(ee!==X&&(r.activeTexture(X),ee=X),r.bindTexture(N,le||_e[N]),J.type=N,J.texture=le)}function z(){let N=ae[ee];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qe(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(N){Be.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Be.copy(N))}function ve(N){Y.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function et(N,le){let X=c.get(le);X===void 0&&(X=new WeakMap,c.set(le,X));let J=X.get(N);J===void 0&&(J=r.getUniformBlockIndex(le,N.name),X.set(N,J))}function Fe(N,le){let J=c.get(le).get(N);l.get(le)!==J&&(r.uniformBlockBinding(le,J,N.__bindingPointIndex),l.set(le,J))}function at(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ee=null,ae={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,w=null,b=null,T=new oe(0,0,0),E=0,M=!1,S=null,P=null,I=null,D=null,k=null,Be.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:Ae,bindFramebuffer:Le,drawBuffers:Oe,useProgram:wt,setBlending:U,setMaterial:rn,setFlipSided:je,setCullFace:Ke,setLineWidth:Pe,setPolygonOffset:mt,setScissorTest:Ce,activeTexture:L,bindTexture:A,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:xe,texImage3D:De,updateUBOMapping:et,uniformBlockBinding:Fe,texStorage2D:qe,texStorage3D:ie,texSubImage2D:j,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:de,scissor:Ue,viewport:ve,reset:at}}function Tp(r,e,t,n){let i=NM(n);switch(t){case em:return r*e;case nm:return r*e;case im:return r*e*2;case Au:return r*e/i.components*i.byteLength;case Ru:return r*e/i.components*i.byteLength;case sm:return r*e*2/i.components*i.byteLength;case Cu:return r*e*2/i.components*i.byteLength;case tm:return r*e*3/i.components*i.byteLength;case cn:return r*e*4/i.components*i.byteLength;case Pu:return r*e*4/i.components*i.byteLength;case Ga:case Wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case mh:case xh:return Math.max(r,16)*Math.max(e,8)/4;case ph:case gh:return Math.max(r,8)*Math.max(e,8)/2;case vh:case yh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case _h:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case bh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Th:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Uh:case Oh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case rm:case Fh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case kh:case zh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function NM(r){switch(r){case ai:case Jp:return{byteLength:1,components:1};case go:case Qp:case qt:return{byteLength:2,components:1};case Tu:case Eu:return{byteLength:2,components:4};case Di:case bu:case ri:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function UM(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return f?new OffscreenCanvas(L,A):xo("canvas")}function x(L,A,z){let K=1,Q=Ce(L);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let j=Math.floor(K*Q.width),Me=Math.floor(K*Q.height);u===void 0&&(u=p(j,Me));let ce=A?p(j,Me):u;return ce.width=j,ce.height=Me,ce.getContext("2d").drawImage(L,0,0,j,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Me+")."),ce}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){r.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,A,z,K,Q=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=A;if(A===r.RED&&(z===r.FLOAT&&(j=r.R32F),z===r.HALF_FLOAT&&(j=r.R16F),z===r.UNSIGNED_BYTE&&(j=r.R8)),A===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.R8UI),z===r.UNSIGNED_SHORT&&(j=r.R16UI),z===r.UNSIGNED_INT&&(j=r.R32UI),z===r.BYTE&&(j=r.R8I),z===r.SHORT&&(j=r.R16I),z===r.INT&&(j=r.R32I)),A===r.RG&&(z===r.FLOAT&&(j=r.RG32F),z===r.HALF_FLOAT&&(j=r.RG16F),z===r.UNSIGNED_BYTE&&(j=r.RG8)),A===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RG8UI),z===r.UNSIGNED_SHORT&&(j=r.RG16UI),z===r.UNSIGNED_INT&&(j=r.RG32UI),z===r.BYTE&&(j=r.RG8I),z===r.SHORT&&(j=r.RG16I),z===r.INT&&(j=r.RG32I)),A===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGB8UI),z===r.UNSIGNED_SHORT&&(j=r.RGB16UI),z===r.UNSIGNED_INT&&(j=r.RGB32UI),z===r.BYTE&&(j=r.RGB8I),z===r.SHORT&&(j=r.RGB16I),z===r.INT&&(j=r.RGB32I)),A===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),z===r.UNSIGNED_INT&&(j=r.RGBA32UI),z===r.BYTE&&(j=r.RGBA8I),z===r.SHORT&&(j=r.RGBA16I),z===r.INT&&(j=r.RGBA32I)),A===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),A===r.RGBA){let Me=Q?El:tt.getTransfer(K);z===r.FLOAT&&(j=r.RGBA32F),z===r.HALF_FLOAT&&(j=r.RGBA16F),z===r.UNSIGNED_BYTE&&(j=Me===yt?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(L,A){let z;return L?A===null||A===Di||A===rs?z=r.DEPTH24_STENCIL8:A===ri?z=r.DEPTH32F_STENCIL8:A===go&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Di||A===rs?z=r.DEPTH_COMPONENT24:A===ri?z=r.DEPTH_COMPONENT32F:A===go&&(z=r.DEPTH_COMPONENT16),z}function w(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==It&&L.minFilter!==Xe?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function b(L){let A=L.target;A.removeEventListener("dispose",b),E(A),A.isVideoTexture&&h.delete(A)}function T(L){let A=L.target;A.removeEventListener("dispose",T),S(A)}function E(L){let A=n.get(L);if(A.__webglInit===void 0)return;let z=L.source,K=d.get(z);if(K){let Q=K[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(L),Object.keys(K).length===0&&d.delete(z)}n.remove(L)}function M(L){let A=n.get(L);r.deleteTexture(A.__webglTexture);let z=L.source,K=d.get(z);delete K[A.__cacheKey],o.memory.textures--}function S(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let Q=0;Q<A.__webglFramebuffer[K].length;Q++)r.deleteFramebuffer(A.__webglFramebuffer[K][Q]);else r.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)r.deleteFramebuffer(A.__webglFramebuffer[K]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=L.textures;for(let K=0,Q=z.length;K<Q;K++){let j=n.get(z[K]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(L)}let P=0;function I(){P=0}function D(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function k(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function W(L,A){let z=n.get(L);if(L.isVideoTexture&&Pe(L),L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,L,A);return}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+A)}function B(L,A){let z=n.get(L);if(L.version>0&&z.__version!==L.version){Y(z,L,A);return}t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+A)}function Z(L,A){let z=n.get(L);if(L.version>0&&z.__version!==L.version){Y(z,L,A);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+A)}function H(L,A){let z=n.get(L);if(L.version>0&&z.__version!==L.version){ne(z,L,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+A)}let ee={[kt]:r.REPEAT,[Pi]:r.CLAMP_TO_EDGE,[mo]:r.MIRRORED_REPEAT},ae={[It]:r.NEAREST,[wu]:r.NEAREST_MIPMAP_NEAREST,[fr]:r.NEAREST_MIPMAP_LINEAR,[Xe]:r.LINEAR,[lo]:r.LINEAR_MIPMAP_NEAREST,[vn]:r.LINEAR_MIPMAP_LINEAR},ye={[bg]:r.NEVER,[Pg]:r.ALWAYS,[Tg]:r.LESS,[am]:r.LEQUAL,[Eg]:r.EQUAL,[Cg]:r.GEQUAL,[Ag]:r.GREATER,[Rg]:r.NOTEQUAL};function Ee(L,A){if(A.type===ri&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Xe||A.magFilter===lo||A.magFilter===fr||A.magFilter===vn||A.minFilter===Xe||A.minFilter===lo||A.minFilter===fr||A.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,ee[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,ee[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,ee[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ae[A.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,ye[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===It||A.minFilter!==fr&&A.minFilter!==vn||A.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Be(L,A){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",b));let K=A.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let j=k(A);if(j!==L.__cacheKey){Q[j]===void 0&&(Q[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[j].usedTimes++;let Me=Q[L.__cacheKey];Me!==void 0&&(Q[L.__cacheKey].usedTimes--,Me.usedTimes===0&&M(A)),L.__cacheKey=j,L.__webglTexture=Q[j].texture}return z}function Y(L,A,z){let K=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=r.TEXTURE_3D);let Q=Be(L,A),j=A.source;t.bindTexture(K,L.__webglTexture,r.TEXTURE0+z);let Me=n.get(j);if(j.version!==Me.__version||Q===!0){t.activeTexture(r.TEXTURE0+z);let ce=tt.getPrimaries(tt.workingColorSpace),de=A.colorSpace===ii?null:tt.getPrimaries(A.colorSpace),qe=A.colorSpace===ii||ce===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ie=x(A.image,!1,i.maxTextureSize);ie=mt(A,ie);let xe=s.convert(A.format,A.colorSpace),De=s.convert(A.type),Ue=_(A.internalFormat,xe,De,A.colorSpace,A.isVideoTexture);Ee(K,A);let ve,et=A.mipmaps,Fe=A.isVideoTexture!==!0,at=Me.__version===void 0||Q===!0,N=j.dataReady,le=w(A,ie);if(A.isDepthTexture)Ue=v(A.format===os,A.type),at&&(Fe?t.texStorage2D(r.TEXTURE_2D,1,Ue,ie.width,ie.height):t.texImage2D(r.TEXTURE_2D,0,Ue,ie.width,ie.height,0,xe,De,null));else if(A.isDataTexture)if(et.length>0){Fe&&at&&t.texStorage2D(r.TEXTURE_2D,le,Ue,et[0].width,et[0].height);for(let X=0,J=et.length;X<J;X++)ve=et[X],Fe?N&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ve.width,ve.height,xe,De,ve.data):t.texImage2D(r.TEXTURE_2D,X,Ue,ve.width,ve.height,0,xe,De,ve.data);A.generateMipmaps=!1}else Fe?(at&&t.texStorage2D(r.TEXTURE_2D,le,Ue,ie.width,ie.height),N&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ie.width,ie.height,xe,De,ie.data)):t.texImage2D(r.TEXTURE_2D,0,Ue,ie.width,ie.height,0,xe,De,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Fe&&at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,le,Ue,et[0].width,et[0].height,ie.depth);for(let X=0,J=et.length;X<J;X++)if(ve=et[X],A.format!==cn)if(xe!==null)if(Fe){if(N)if(A.layerUpdates.size>0){let me=Tp(ve.width,ve.height,A.format,A.type);for(let fe of A.layerUpdates){let Ve=ve.data.subarray(fe*me/ve.data.BYTES_PER_ELEMENT,(fe+1)*me/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,fe,ve.width,ve.height,1,xe,Ve)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ie.depth,xe,ve.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ue,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?N&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ie.depth,xe,De,ve.data):t.texImage3D(r.TEXTURE_2D_ARRAY,X,Ue,ve.width,ve.height,ie.depth,0,xe,De,ve.data)}else{Fe&&at&&t.texStorage2D(r.TEXTURE_2D,le,Ue,et[0].width,et[0].height);for(let X=0,J=et.length;X<J;X++)ve=et[X],A.format!==cn?xe!==null?Fe?N&&t.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(r.TEXTURE_2D,X,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?N&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ve.width,ve.height,xe,De,ve.data):t.texImage2D(r.TEXTURE_2D,X,Ue,ve.width,ve.height,0,xe,De,ve.data)}else if(A.isDataArrayTexture)if(Fe){if(at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,le,Ue,ie.width,ie.height,ie.depth),N)if(A.layerUpdates.size>0){let X=Tp(ie.width,ie.height,A.format,A.type);for(let J of A.layerUpdates){let me=ie.data.subarray(J*X/ie.data.BYTES_PER_ELEMENT,(J+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,xe,De,me)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,De,ie.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,ie.width,ie.height,ie.depth,0,xe,De,ie.data);else if(A.isData3DTexture)Fe?(at&&t.texStorage3D(r.TEXTURE_3D,le,Ue,ie.width,ie.height,ie.depth),N&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,De,ie.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,ie.width,ie.height,ie.depth,0,xe,De,ie.data);else if(A.isFramebufferTexture){if(at)if(Fe)t.texStorage2D(r.TEXTURE_2D,le,Ue,ie.width,ie.height);else{let X=ie.width,J=ie.height;for(let me=0;me<le;me++)t.texImage2D(r.TEXTURE_2D,me,Ue,X,J,0,xe,De,null),X>>=1,J>>=1}}else if(et.length>0){if(Fe&&at){let X=Ce(et[0]);t.texStorage2D(r.TEXTURE_2D,le,Ue,X.width,X.height)}for(let X=0,J=et.length;X<J;X++)ve=et[X],Fe?N&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,xe,De,ve):t.texImage2D(r.TEXTURE_2D,X,Ue,xe,De,ve);A.generateMipmaps=!1}else if(Fe){if(at){let X=Ce(ie);t.texStorage2D(r.TEXTURE_2D,le,Ue,X.width,X.height)}N&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,xe,De,ie)}else t.texImage2D(r.TEXTURE_2D,0,Ue,xe,De,ie);g(A)&&m(K),Me.__version=j.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ne(L,A,z){if(A.image.length!==6)return;let K=Be(L,A),Q=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+z);let j=n.get(Q);if(Q.version!==j.__version||K===!0){t.activeTexture(r.TEXTURE0+z);let Me=tt.getPrimaries(tt.workingColorSpace),ce=A.colorSpace===ii?null:tt.getPrimaries(A.colorSpace),de=A.colorSpace===ii||Me===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let qe=A.isCompressedTexture||A.image[0].isCompressedTexture,ie=A.image[0]&&A.image[0].isDataTexture,xe=[];for(let J=0;J<6;J++)!qe&&!ie?xe[J]=x(A.image[J],!0,i.maxCubemapSize):xe[J]=ie?A.image[J].image:A.image[J],xe[J]=mt(A,xe[J]);let De=xe[0],Ue=s.convert(A.format,A.colorSpace),ve=s.convert(A.type),et=_(A.internalFormat,Ue,ve,A.colorSpace),Fe=A.isVideoTexture!==!0,at=j.__version===void 0||K===!0,N=Q.dataReady,le=w(A,De);Ee(r.TEXTURE_CUBE_MAP,A);let X;if(qe){Fe&&at&&t.texStorage2D(r.TEXTURE_CUBE_MAP,le,et,De.width,De.height);for(let J=0;J<6;J++){X=xe[J].mipmaps;for(let me=0;me<X.length;me++){let fe=X[me];A.format!==cn?Ue!==null?Fe?N&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,fe.width,fe.height,Ue,fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,et,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,fe.width,fe.height,Ue,ve,fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,et,fe.width,fe.height,0,Ue,ve,fe.data)}}}else{if(X=A.mipmaps,Fe&&at){X.length>0&&le++;let J=Ce(xe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,le,et,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Fe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xe[J].width,xe[J].height,Ue,ve,xe[J].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,et,xe[J].width,xe[J].height,0,Ue,ve,xe[J].data);for(let me=0;me<X.length;me++){let Ve=X[me].image[J].image;Fe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,Ve.width,Ve.height,Ue,ve,Ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,et,Ve.width,Ve.height,0,Ue,ve,Ve.data)}}else{Fe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,ve,xe[J]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,et,Ue,ve,xe[J]);for(let me=0;me<X.length;me++){let fe=X[me];Fe?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,Ue,ve,fe.image[J]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,et,Ue,ve,fe.image[J])}}}g(A)&&m(r.TEXTURE_CUBE_MAP),j.__version=Q.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function _e(L,A,z,K,Q,j){let Me=s.convert(z.format,z.colorSpace),ce=s.convert(z.type),de=_(z.internalFormat,Me,ce,z.colorSpace),qe=n.get(A),ie=n.get(z);if(ie.__renderTarget=A,!qe.__hasExternalTextures){let xe=Math.max(1,A.width>>j),De=Math.max(1,A.height>>j);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,de,xe,De,A.depth,0,Me,ce,null):t.texImage2D(Q,j,de,xe,De,0,Me,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Ke(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,Q,ie.__webglTexture,0,je(A)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,Q,ie.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function re(L,A,z){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){let K=A.depthTexture,Q=K&&K.isDepthTexture?K.type:null,j=v(A.stencilBuffer,Q),Me=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=je(A);Ke(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,j,A.width,A.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,j,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,j,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,L)}else{let K=A.textures;for(let Q=0;Q<K.length;Q++){let j=K[Q],Me=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),de=_(j.internalFormat,Me,ce,j.colorSpace),qe=je(A);z&&Ke(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,de,A.width,A.height):Ke(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe,de,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,de,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ae(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let Q=K.__webglTexture,j=je(A);if(A.depthTexture.format===gr)Ke(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(A.depthTexture.format===os)Ke(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Le(L){let A=n.get(L),z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=K}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ae(A.__webglFramebuffer,L)}else if(z){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=r.createRenderbuffer(),re(A.__webglDepthbuffer[K],L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,j)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),re(A.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,Q)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(L,A,z){let K=n.get(L);A!==void 0&&_e(K.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Le(L)}function wt(L){let A=L.texture,z=n.get(L),K=n.get(A);L.addEventListener("dispose",T);let Q=L.textures,j=L.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=A.version,o.memory.textures++),j){z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[ce]=[];for(let de=0;de<A.mipmaps.length;de++)z.__webglFramebuffer[ce][de]=r.createFramebuffer()}else z.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let ce=0;ce<A.mipmaps.length;ce++)z.__webglFramebuffer[ce]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(Me)for(let ce=0,de=Q.length;ce<de;ce++){let qe=n.get(Q[ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Ke(L)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){let de=Q[ce];z.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let qe=s.convert(de.format,de.colorSpace),ie=s.convert(de.type),xe=_(de.internalFormat,qe,ie,de.colorSpace,L.isXRRenderTarget===!0),De=je(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,xe,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,z.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),re(z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Ee(r.TEXTURE_CUBE_MAP,A);for(let ce=0;ce<6;ce++)if(A.mipmaps&&A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)_e(z.__webglFramebuffer[ce][de],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else _e(z.__webglFramebuffer[ce],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(A)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,de=Q.length;ce<de;ce++){let qe=Q[ce],ie=n.get(qe);t.bindTexture(r.TEXTURE_2D,ie.__webglTexture),Ee(r.TEXTURE_2D,qe),_e(z.__webglFramebuffer,L,qe,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,0),g(qe)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),Ee(ce,A),A.mipmaps&&A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)_e(z.__webglFramebuffer[de],L,A,r.COLOR_ATTACHMENT0,ce,de);else _e(z.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,ce,0);g(A)&&m(ce),t.unbindTexture()}L.depthBuffer&&Le(L)}function Je(L){let A=L.textures;for(let z=0,K=A.length;z<K;z++){let Q=A[z];if(g(Q)){let j=y(L),Me=n.get(Q).__webglTexture;t.bindTexture(j,Me),m(j),t.unbindTexture()}}}let Rt=[],U=[];function rn(L){if(L.samples>0){if(Ke(L)===!1){let A=L.textures,z=L.width,K=L.height,Q=r.COLOR_BUFFER_BIT,j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=n.get(L),ce=A.length>1;if(ce)for(let de=0;de<A.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let de=0;de<A.length;de++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let qe=n.get(A[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qe,0)}r.blitFramebuffer(0,0,z,K,0,0,z,K,Q,r.NEAREST),l===!0&&(Rt.length=0,U.length=0,Rt.push(r.COLOR_ATTACHMENT0+de),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push(j),U.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let de=0;de<A.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let qe=n.get(A[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,qe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function je(L){return Math.min(i.maxSamples,L.samples)}function Ke(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pe(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function mt(L,A){let z=L.colorSpace,K=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==dn&&z!==ii&&(tt.getTransfer(z)===yt?(K!==cn||Q!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Oe,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ke}function OM(r,e){function t(n,i=ii){let s,o=tt.getTransfer(i);if(n===ai)return r.UNSIGNED_BYTE;if(n===Tu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Eu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===$p)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Jp)return r.BYTE;if(n===Qp)return r.SHORT;if(n===go)return r.UNSIGNED_SHORT;if(n===bu)return r.INT;if(n===Di)return r.UNSIGNED_INT;if(n===ri)return r.FLOAT;if(n===qt)return r.HALF_FLOAT;if(n===em)return r.ALPHA;if(n===tm)return r.RGB;if(n===cn)return r.RGBA;if(n===nm)return r.LUMINANCE;if(n===im)return r.LUMINANCE_ALPHA;if(n===gr)return r.DEPTH_COMPONENT;if(n===os)return r.DEPTH_STENCIL;if(n===Au)return r.RED;if(n===Ru)return r.RED_INTEGER;if(n===sm)return r.RG;if(n===Cu)return r.RG_INTEGER;if(n===Pu)return r.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ph||n===mh||n===gh||n===xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ph)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===yh||n===_h)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vh||n===yh)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_h)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mh||n===Sh||n===wh||n===bh||n===Th||n===Eh||n===Ah||n===Rh||n===Ch||n===Ph||n===Lh||n===Ih||n===Dh||n===Nh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Th)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ah)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ch)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ph)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ih)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Uh||n===Oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ya)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rm||n===Fh||n===kh||n===zh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ya)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var $h=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},FM={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(FM)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Dt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:kM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends as{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=new eu,g=t.getContextAttributes(),m=null,y=null,_=[],v=[],w=new $,b=null,T=new Lt;T.viewport=new Ye;let E=new Lt;E.viewport=new Ye;let M=[T,E],S=new $h,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=_[Y];return ne===void 0&&(ne=new uo,_[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=_[Y];return ne===void 0&&(ne=new uo,_[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=_[Y];return ne===void 0&&(ne=new uo,_[Y]=ne),ne.getHandSpace()};function D(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let _e=_[ne];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,c||o),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",W);for(let Y=0;Y<_.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,_[Y].disconnect(ne))}P=null,I=null,x.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",k),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0){let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Nt(f.framebufferWidth,f.framebufferHeight,{format:cn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,_e=null,re=null;g.depth&&(re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?os:gr,_e=g.stencil?rs:Di);let Ae={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ae),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nt(d.textureWidth,d.textureHeight,{format:cn,type:ai,depthTexture:new cs(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Y){for(let ne=0;ne<Y.removed.length;ne++){let _e=Y.removed[ne],re=v.indexOf(_e);re>=0&&(v[re]=null,_[re].disconnect(_e))}for(let ne=0;ne<Y.added.length;ne++){let _e=Y.added[ne],re=v.indexOf(_e);if(re===-1){for(let Le=0;Le<_.length;Le++)if(Le>=v.length){v.push(_e),re=Le;break}else if(v[Le]===null){v[Le]=_e,re=Le;break}if(re===-1)break}let Ae=_[re];Ae&&Ae.connect(_e)}}let B=new R,Z=new R;function H(Y,ne,_e){B.setFromMatrixPosition(ne.matrixWorld),Z.setFromMatrixPosition(_e.matrixWorld);let re=B.distanceTo(Z),Ae=ne.projectionMatrix.elements,Le=_e.projectionMatrix.elements,Oe=Ae[14]/(Ae[10]-1),wt=Ae[14]/(Ae[10]+1),Je=(Ae[9]+1)/Ae[5],Rt=(Ae[9]-1)/Ae[5],U=(Ae[8]-1)/Ae[0],rn=(Le[8]+1)/Le[0],je=Oe*U,Ke=Oe*rn,Pe=re/(-U+rn),mt=Pe*-U;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ce=Oe+Pe,L=wt+Pe,A=je-mt,z=Ke+(re-mt),K=Je*wt/L*Ce,Q=Rt*wt/L*Ce;Y.projectionMatrix.makePerspective(A,z,K,Q,Ce,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ne=Y.near,_e=Y.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),S.near=E.near=T.near=ne,S.far=E.far=T.far=_e,(P!==S.near||I!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,I=S.far),T.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,S.layers.mask=T.layers.mask|E.layers.mask;let re=Y.parent,Ae=S.cameras;ee(S,re);for(let Le=0;Le<Ae.length;Le++)ee(Ae[Le],re);Ae.length===2?H(S,T,E):S.projectionMatrix.copy(T.projectionMatrix),ae(Y,S,re)};function ae(Y,ne,_e){_e===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let ye=null;function Ee(Y,ne){if(h=ne.getViewerPose(c||o),p=ne,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let re=!1;_e.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let Le=0;Le<_e.length;Le++){let Oe=_e[Le],wt=null;if(f!==null)wt=f.getViewport(Oe);else{let Rt=u.getViewSubImage(d,Oe);wt=Rt.viewport,Le===0&&(e.setRenderTargetTextures(y,Rt.colorTexture,d.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(y))}let Je=M[Le];Je===void 0&&(Je=new Lt,Je.layers.enable(Le),Je.viewport=new Ye,M[Le]=Je),Je.matrix.fromArray(Oe.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Oe.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(wt.x,wt.y,wt.width,wt.height),Le===0&&(S.matrix.copy(Je.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(Je)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Le=u.getDepthInformation(_e[0]);Le&&Le.isValid&&Le.texture&&x.init(e,Le,i.renderState)}}for(let _e=0;_e<_.length;_e++){let re=v[_e],Ae=_[_e];re!==null&&Ae!==void 0&&Ae.update(re,ne,c||o)}ye&&ye(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let Be=new dm;Be.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){ye=Y},this.dispose=function(){}}},Ds=new un,BM=new ue;function HM(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,um(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(Ds)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function VM(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=i[y.id];v===void 0&&(p(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let b=e.render.frame;s[y.id]!==b&&(d(y),s[y.id]=b)}function h(y){let _=u();y.__bindingPointIndex=_;let v=r.createBuffer(),w=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=i[y.id],v=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let b=0,T=v.length;b<T;b++){let E=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,S=E.length;M<S;M++){let P=E[M];if(f(P,b,M,w)===!0){let I=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],k=0;for(let W=0;W<D.length;W++){let B=D[W],Z=x(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,I+k,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,_,v,w){let b=y.value,T=_+"_"+v;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{let E=w[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return w[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let T=0,E=_.length;T<E;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,P=M.length;S<P;S++){let I=M[S],D=Array.isArray(I.value)?I.value:[I.value];for(let k=0,W=D.length;k<W;k++){let B=D[k],Z=x(B),H=v%w,ee=H%Z.boundary,ae=H+ee;v+=ee,ae!==0&&w-ae<Z.storage&&(v+=w-ae),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=Z.storage}}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var nl=class{constructor(e={}){let{canvas:t=Yg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=it,this.toneMapping=is,this.toneMappingExposure=1;let v=this,w=!1,b=0,T=0,E=null,M=-1,S=null,P=new Ye,I=new Ye,D=null,k=new oe(0),W=0,B=t.width,Z=t.height,H=1,ee=null,ae=null,ye=new Ye(0,0,B,Z),Ee=new Ye(0,0,B,Z),Be=!1,Y=new Os,ne=!1,_e=!1,re=new ue,Ae=new ue,Le=new R,Oe=new Ye,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Rt(){return E===null?H:1}let U=n;function rn(C,O){return t.getContext(C,O)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_u}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),U===null){let O="webgl2";if(U=rn(O,C),U===null)throw rn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let je,Ke,Pe,mt,Ce,L,A,z,K,Q,j,Me,ce,de,qe,ie,xe,De,Ue,ve,et,Fe,at,N;function le(){je=new s_(U),je.init(),Fe=new OM(U,je),Ke=new Qy(U,je,e,Fe),Pe=new DM(U,je),Ke.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),mt=new a_(U),Ce=new _M,L=new UM(U,je,Pe,Ce,Ke,Fe,mt),A=new e_(v),z=new i_(v),K=new px(U),at=new Zy(U,K),Q=new r_(U,K,mt,at),j=new c_(U,Q,K,mt),Ue=new l_(U,Ke,L),ie=new $y(Ce),Me=new yM(v,A,z,je,Ke,at,ie),ce=new HM(v,Ce),de=new SM,qe=new RM(je),De=new Ky(v,A,z,Pe,j,f,l),xe=new LM(v,j,Ke),N=new VM(U,mt,Ke,Pe),ve=new Jy(U,je,mt),et=new o_(U,je,mt),mt.programs=Me.programs,v.capabilities=Ke,v.extensions=je,v.properties=Ce,v.renderLists=de,v.shadowMap=xe,v.state=Pe,v.info=mt}le();let X=new tu(v,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=je.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=je.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(B,Z,!1))},this.getSize=function(C){return C.set(B,Z)},this.setSize=function(C,O,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,Z=O,t.width=Math.floor(C*H),t.height=Math.floor(O*H),V===!0&&(t.style.width=C+"px",t.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(B*H,Z*H).floor()},this.setDrawingBufferSize=function(C,O,V){B=C,Z=O,H=V,t.width=Math.floor(C*V),t.height=Math.floor(O*V),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(ye)},this.setViewport=function(C,O,V,G){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,O,V,G),Pe.viewport(P.copy(ye).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Ee)},this.setScissor=function(C,O,V,G){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,O,V,G),Pe.scissor(I.copy(Ee).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(C){Pe.setScissorTest(Be=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(C=!0,O=!0,V=!0){let G=0;if(C){let F=!1;if(E!==null){let se=E.texture.format;F=se===Pu||se===Cu||se===Ru}if(F){let se=E.texture.type,pe=se===ai||se===Di||se===go||se===rs||se===Tu||se===Eu,we=De.getClearColor(),be=De.getClearAlpha(),He=we.r,Ge=we.g,Te=we.b;pe?(p[0]=He,p[1]=Ge,p[2]=Te,p[3]=be,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=He,x[1]=Ge,x[2]=Te,x[3]=be,U.clearBufferiv(U.COLOR,0,x))}else G|=U.COLOR_BUFFER_BIT}O&&(G|=U.DEPTH_BUFFER_BIT),V&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),de.dispose(),qe.dispose(),Ce.dispose(),A.dispose(),z.dispose(),j.dispose(),at.dispose(),N.dispose(),Me.dispose(),X.dispose(),X.removeEventListener("sessionstart",vf),X.removeEventListener("sessionend",yf),As.stop()};function J(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=mt.autoReset,O=xe.enabled,V=xe.autoUpdate,G=xe.needsUpdate,F=xe.type;le(),mt.autoReset=C,xe.enabled=O,xe.autoUpdate=V,xe.needsUpdate=G,xe.type=F}function fe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ve(C){let O=C.target;O.removeEventListener("dispose",Ve),Ft(O)}function Ft(C){on(C),Ce.remove(C)}function on(C){let O=Ce.get(C).programs;O!==void 0&&(O.forEach(function(V){Me.releaseProgram(V)}),C.isShaderMaterial&&Me.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,V,G,F,se){O===null&&(O=wt);let pe=F.isMesh&&F.matrixWorld.determinant()<0,we=Y0(C,O,V,G,F);Pe.setMaterial(G,pe);let be=V.index,He=1;if(G.wireframe===!0){if(be=Q.getWireframeAttribute(V),be===void 0)return;He=2}let Ge=V.drawRange,Te=V.attributes.position,lt=Ge.start*He,bt=(Ge.start+Ge.count)*He;se!==null&&(lt=Math.max(lt,se.start*He),bt=Math.min(bt,(se.start+se.count)*He)),be!==null?(lt=Math.max(lt,0),bt=Math.min(bt,be.count)):Te!=null&&(lt=Math.max(lt,0),bt=Math.min(bt,Te.count));let Ct=bt-lt;if(Ct<0||Ct===1/0)return;at.setup(F,G,we,V,be);let wn,ut=ve;if(be!==null&&(wn=K.get(be),ut=et,ut.setIndex(wn)),F.isMesh)G.wireframe===!0?(Pe.setLineWidth(G.wireframeLinewidth*Rt()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(F.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),Pe.setLineWidth(Re*Rt()),F.isLineSegments?ut.setMode(U.LINES):F.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else F.isPoints?ut.setMode(U.POINTS):F.isSprite&&ut.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ut.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))ut.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Re=F._multiDrawStarts,Si=F._multiDrawCounts,dt=F._multiDrawCount,Qn=be?K.get(be).bytesPerElement:1,Ys=Ce.get(G).currentProgram.getUniforms();for(let Pn=0;Pn<dt;Pn++)Ys.setValue(U,"_gl_DrawID",Pn),ut.render(Re[Pn]/Qn,Si[Pn])}else if(F.isInstancedMesh)ut.renderInstances(lt,Ct,F.count);else if(V.isInstancedBufferGeometry){let Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Si=Math.min(V.instanceCount,Re);ut.renderInstances(lt,Ct,Si)}else ut.render(lt,Ct)};function gt(C,O,V){C.transparent===!0&&C.side===Mt&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,ua(C,O,V),C.side=Gn,C.needsUpdate=!0,ua(C,O,V),C.side=Mt):ua(C,O,V)}this.compile=function(C,O,V=null){V===null&&(V=C),m=qe.get(V),m.init(O),_.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),C!==V&&C.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let G=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let se=F.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let we=se[pe];gt(we,V,F),G.add(we)}else gt(se,V,F),G.add(se)}),_.pop(),m=null,G},this.compileAsync=function(C,O,V=null){let G=this.compile(C,O,V);return new Promise(F=>{function se(){if(G.forEach(function(pe){Ce.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){F(C);return}setTimeout(se,10)}je.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Jn=null;function Mi(C){Jn&&Jn(C)}function vf(){As.stop()}function yf(){As.start()}let As=new dm;As.setAnimationLoop(Mi),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(C){Jn=C,X.setAnimationLoop(C),C===null?As.stop():As.start()},X.addEventListener("sessionstart",vf),X.addEventListener("sessionend",yf),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,O,E),m=qe.get(C,_.length),m.init(O),_.push(m),Ae.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(Ae),_e=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,_e),g=de.get(C,y.length),g.init(),y.push(g),X.enabled===!0&&X.isPresenting===!0){let se=v.xr.getDepthSensingMesh();se!==null&&Mc(se,O,-1/0,v.sortObjects)}Mc(C,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ee,ae),Je=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Je&&De.addToRenderList(g,C),this.info.render.frame++,ne===!0&&ie.beginShadows();let V=m.state.shadowsArray;xe.render(V,C,O),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,F=g.transmissive;if(m.setupLights(),O.isArrayCamera){let se=O.cameras;if(F.length>0)for(let pe=0,we=se.length;pe<we;pe++){let be=se[pe];Mf(G,F,C,be)}Je&&De.render(C);for(let pe=0,we=se.length;pe<we;pe++){let be=se[pe];_f(g,C,be,be.viewport)}}else F.length>0&&Mf(G,F,C,O),Je&&De.render(C),_f(g,C,O);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,O),at.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],ne===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Mc(C,O,V,G){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){G&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let pe=j.update(C),we=C.material;we.visible&&g.push(C,pe,we,V,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let pe=j.update(C),we=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Oe.copy(pe.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(we)){let be=pe.groups;for(let He=0,Ge=be.length;He<Ge;He++){let Te=be[He],lt=we[Te.materialIndex];lt&&lt.visible&&g.push(C,pe,lt,V,Oe.z,Te)}}else we.visible&&g.push(C,pe,we,V,Oe.z,null)}}let se=C.children;for(let pe=0,we=se.length;pe<we;pe++)Mc(se[pe],O,V,G)}function _f(C,O,V,G){let F=C.opaque,se=C.transmissive,pe=C.transparent;m.setupLightsView(V),ne===!0&&ie.setGlobalState(v.clippingPlanes,V),G&&Pe.viewport(P.copy(G)),F.length>0&&ha(F,O,V),se.length>0&&ha(se,O,V),pe.length>0&&ha(pe,O,V),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Mf(C,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Nt(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?qt:ai,minFilter:vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let se=m.state.transmissionRenderTarget[G.id],pe=G.viewport||P;se.setSize(pe.z,pe.w);let we=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(k),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Je&&De.render(V);let be=v.toneMapping;v.toneMapping=is;let He=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),ne===!0&&ie.setGlobalState(v.clippingPlanes,G),ha(C,V,G),L.updateMultisampleRenderTarget(se),L.updateRenderTargetMipmap(se),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Te=0,lt=O.length;Te<lt;Te++){let bt=O[Te],Ct=bt.object,wn=bt.geometry,ut=bt.material,Re=bt.group;if(ut.side===Mt&&Ct.layers.test(G.layers)){let Si=ut.side;ut.side=hn,ut.needsUpdate=!0,Sf(Ct,V,G,wn,ut,Re),ut.side=Si,ut.needsUpdate=!0,Ge=!0}}Ge===!0&&(L.updateMultisampleRenderTarget(se),L.updateRenderTargetMipmap(se))}v.setRenderTarget(we),v.setClearColor(k,W),He!==void 0&&(G.viewport=He),v.toneMapping=be}function ha(C,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let F=0,se=C.length;F<se;F++){let pe=C[F],we=pe.object,be=pe.geometry,He=G===null?pe.material:G,Ge=pe.group;we.layers.test(V.layers)&&Sf(we,O,V,be,He,Ge)}}function Sf(C,O,V,G,F,se){C.onBeforeRender(v,O,V,G,F,se),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(v,O,V,G,C,se),F.transparent===!0&&F.side===Mt&&F.forceSinglePass===!1?(F.side=hn,F.needsUpdate=!0,v.renderBufferDirect(V,O,G,F,C,se),F.side=Gn,F.needsUpdate=!0,v.renderBufferDirect(V,O,G,F,C,se),F.side=Mt):v.renderBufferDirect(V,O,G,F,C,se),C.onAfterRender(v,O,V,G,F,se)}function ua(C,O,V){O.isScene!==!0&&(O=wt);let G=Ce.get(C),F=m.state.lights,se=m.state.shadowsArray,pe=F.state.version,we=Me.getParameters(C,F.state,se,O,V),be=Me.getProgramCacheKey(we),He=G.programs;G.environment=C.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(C.isMeshStandardMaterial?z:A).get(C.envMap||G.environment),G.envMapRotation=G.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",Ve),He=new Map,G.programs=He);let Ge=He.get(be);if(Ge!==void 0){if(G.currentProgram===Ge&&G.lightsStateVersion===pe)return bf(C,we),Ge}else we.uniforms=Me.getUniforms(C),C.onBeforeCompile(we,v),Ge=Me.acquireProgram(we,be),He.set(be,Ge),G.uniforms=we.uniforms;let Te=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Te.clippingPlanes=ie.uniform),bf(C,we),G.needsLights=K0(C),G.lightsStateVersion=pe,G.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ge,G.uniformsList=null,Ge}function wf(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=vr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function bf(C,O){let V=Ce.get(C);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Y0(C,O,V,G,F){O.isScene!==!0&&(O=wt),L.resetTextureUnits();let se=O.fog,pe=G.isMeshStandardMaterial?O.environment:null,we=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:dn,be=(G.isMeshStandardMaterial?z:A).get(G.envMap||pe),He=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,bt=!!V.morphAttributes.color,Ct=is;G.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let wn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=wn!==void 0?wn.length:0,Re=Ce.get(G),Si=m.state.lights;if(ne===!0&&(_e===!0||C!==S)){let Hn=C===S&&G.id===M;ie.setState(G,C,Hn)}let dt=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Si.state.version||Re.outputColorSpace!==we||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==be||G.fog===!0&&Re.fog!==se||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==Ge||Re.morphTargets!==Te||Re.morphNormals!==lt||Re.morphColors!==bt||Re.toneMapping!==Ct||Re.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Re.__version=G.version);let Qn=Re.currentProgram;dt===!0&&(Qn=ua(G,O,F));let Ys=!1,Pn=!1,Yr=!1,Pt=Qn.getUniforms(),ui=Re.uniforms;if(Pe.useProgram(Qn.program)&&(Ys=!0,Pn=!0,Yr=!0),G.id!==M&&(M=G.id,Pn=!0),Ys||S!==C){Pe.buffers.depth.getReversed()?(re.copy(C.projectionMatrix),Kg(re),Zg(re),Pt.setValue(U,"projectionMatrix",re)):Pt.setValue(U,"projectionMatrix",C.projectionMatrix),Pt.setValue(U,"viewMatrix",C.matrixWorldInverse);let Yi=Pt.map.cameraPosition;Yi!==void 0&&Yi.setValue(U,Le.setFromMatrixPosition(C.matrixWorld)),Ke.logarithmicDepthBuffer&&Pt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Pt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Pn=!0,Yr=!0)}if(F.isSkinnedMesh){Pt.setOptional(U,F,"bindMatrix"),Pt.setOptional(U,F,"bindMatrixInverse");let Hn=F.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Pt.setValue(U,"boneTexture",Hn.boneTexture,L))}F.isBatchedMesh&&(Pt.setOptional(U,F,"batchingTexture"),Pt.setValue(U,"batchingTexture",F._matricesTexture,L),Pt.setOptional(U,F,"batchingIdTexture"),Pt.setValue(U,"batchingIdTexture",F._indirectTexture,L),Pt.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&Pt.setValue(U,"batchingColorTexture",F._colorsTexture,L));let jr=V.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Ue.update(F,V,Qn),(Pn||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,Pt.setValue(U,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ui.envMap.value=be,ui.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(ui.envMapIntensity.value=O.environmentIntensity),Pn&&(Pt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&j0(ui,Yr),se&&G.fog===!0&&ce.refreshFogUniforms(ui,se),ce.refreshMaterialUniforms(ui,G,H,Z,m.state.transmissionRenderTarget[C.id]),vr.upload(U,wf(Re),ui,L)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vr.upload(U,wf(Re),ui,L),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Pt.setValue(U,"center",F.center),Pt.setValue(U,"modelViewMatrix",F.modelViewMatrix),Pt.setValue(U,"normalMatrix",F.normalMatrix),Pt.setValue(U,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Hn=G.uniformsGroups;for(let Yi=0,ji=Hn.length;Yi<ji;Yi++){let Tf=Hn[Yi];N.update(Tf,Qn),N.bind(Tf,Qn)}}return Qn}function j0(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function K0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,O,V){Ce.get(C.texture).__webglTexture=O,Ce.get(C.depthTexture).__webglTexture=V;let G=Ce.get(C);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){let V=Ce.get(C);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,V=0){E=C,b=O,T=V;let G=!0,F=null,se=!1,pe=!1;if(C){let be=Ce.get(C);if(be.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(be.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(be.__hasExternalTextures)L.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Te=C.depthTexture;if(be.__boundDepthTexture!==Te){if(Te!==null&&Ce.has(Te)&&(C.width!==Te.image.width||C.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(pe=!0);let Ge=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?F=Ge[O][V]:F=Ge[O],se=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?F=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[V]:F=Ge,P.copy(C.viewport),I.copy(C.scissor),D=C.scissorTest}else P.copy(ye).multiplyScalar(H).floor(),I.copy(Ee).multiplyScalar(H).floor(),D=Be;if(Pe.bindFramebuffer(U.FRAMEBUFFER,F)&&G&&Pe.drawBuffers(C,F),Pe.viewport(P),Pe.scissor(I),Pe.setScissorTest(D),se){let be=Ce.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,V)}else if(pe){let be=Ce.get(C.texture),He=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.__webglTexture,V||0,He)}M=-1},this.readRenderTargetPixels=function(C,O,V,G,F,se,pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){Pe.bindFramebuffer(U.FRAMEBUFFER,we);try{let be=C.texture,He=be.format,Ge=be.type;if(!Ke.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-G&&V>=0&&V<=C.height-F&&U.readPixels(O,V,G,F,Fe.convert(He),Fe.convert(Ge),se)}finally{let be=E!==null?Ce.get(E).__webglFramebuffer:null;Pe.bindFramebuffer(U.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(C,O,V,G,F,se,pe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){let be=C.texture,He=be.format,Ge=be.type;if(!Ke.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-G&&V>=0&&V<=C.height-F){Pe.bindFramebuffer(U.FRAMEBUFFER,we);let Te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(O,V,G,F,Fe.convert(He),Fe.convert(Ge),0);let lt=E!==null?Ce.get(E).__webglFramebuffer:null;Pe.bindFramebuffer(U.FRAMEBUFFER,lt);let bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jg(U,bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(Te),U.deleteSync(bt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,V=0){C.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);let G=Math.pow(2,-V),F=Math.floor(C.image.width*G),se=Math.floor(C.image.height*G),pe=O!==null?O.x:0,we=O!==null?O.y:0;L.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,pe,we,F,se),Pe.unbindTexture()},this.copyTextureToTexture=function(C,O,V=null,G=null,F=0){C.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1],O=arguments[2],F=arguments[3]||0,V=null);let se,pe,we,be,He,Ge,Te,lt,bt,Ct=C.isCompressedTexture?C.mipmaps[F]:C.image;V!==null?(se=V.max.x-V.min.x,pe=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,be=V.min.x,He=V.min.y,Ge=V.isBox3?V.min.z:0):(se=Ct.width,pe=Ct.height,we=Ct.depth||1,be=0,He=0,Ge=0),G!==null?(Te=G.x,lt=G.y,bt=G.z):(Te=0,lt=0,bt=0);let wn=Fe.convert(O.format),ut=Fe.convert(O.type),Re;O.isData3DTexture?(L.setTexture3D(O,0),Re=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),Re=U.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Si=U.getParameter(U.UNPACK_ROW_LENGTH),dt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Qn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ys=U.getParameter(U.UNPACK_SKIP_ROWS),Pn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,be),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);let Yr=C.isDataArrayTexture||C.isData3DTexture,Pt=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ui=Ce.get(C),jr=Ce.get(O),Hn=Ce.get(ui.__renderTarget),Yi=Ce.get(jr.__renderTarget);Pe.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let ji=0;ji<we;ji++)Yr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,F,Ge+ji),C.isDepthTexture?(Pt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,F,bt+ji),U.blitFramebuffer(be,He,se,pe,Te,lt,se,pe,U.DEPTH_BUFFER_BIT,U.NEAREST)):Pt?U.copyTexSubImage3D(Re,F,Te,lt,bt+ji,be,He,se,pe):U.copyTexSubImage2D(Re,F,Te,lt,bt+ji,be,He,se,pe);Pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Re,F,Te,lt,bt,se,pe,we,wn,ut,Ct.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,F,Te,lt,bt,se,pe,we,wn,Ct.data):U.texSubImage3D(Re,F,Te,lt,bt,se,pe,we,wn,ut,Ct):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,Te,lt,se,pe,wn,ut,Ct.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,Te,lt,Ct.width,Ct.height,wn,Ct.data):U.texSubImage2D(U.TEXTURE_2D,F,Te,lt,se,pe,wn,ut,Ct);U.pixelStorei(U.UNPACK_ROW_LENGTH,Si),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ys),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pn),F===0&&O.generateMipmaps&&U.generateMipmap(Re),Pe.unbindTexture()},this.copyTextureToTexture3D=function(C,O,V=null,G=null,F=0){return C.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,C=arguments[2],O=arguments[3],F=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,V,G,F)},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){b=0,T=0,E=null,Pe.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var il=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new oe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pi=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new R,Fs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hs=class extends yn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,$r=new R,cr=new R,hr=new R,ur=new $,eo=new $,xm=new ue,Ia=new R,to=new R,Da=new R,Ep=new $,Kc=new $,Ap=new $,ks=class extends Et{constructor(e=new hs){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cr(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Fs(n,3,0,!1)),lr.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=lr,this.material=e,this.center=new $(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),xm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Na(Ia.set(-.5,-.5,0),hr,o,cr,i,s),Na(to.set(.5,-.5,0),hr,o,cr,i,s),Na(Da.set(.5,.5,0),hr,o,cr,i,s),Ep.set(0,0),Kc.set(1,0),Ap.set(1,1);let a=e.ray.intersectTriangle(Ia,to,Da,!1,$r);if(a===null&&(Na(to.set(-.5,.5,0),hr,o,cr,i,s),Kc.set(0,1),a=e.ray.intersectTriangle(Ia,Da,to,!1,$r),a===null))return;let l=e.ray.origin.distanceTo($r);l<e.near||l>e.far||t.push({distance:l,point:$r.clone(),uv:ts.getInterpolation($r,Ia,to,Da,Ep,Kc,Ap,new $),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Na(r,e,t,n,i,s){ur.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(eo.x=s*ur.x-i*ur.y,eo.y=i*ur.x+s*ur.y):eo.copy(ur),r.copy(e),r.x+=eo.x,r.y+=eo.y,r.applyMatrix4(xm)}var Rp=new R,Cp=new Ye,Pp=new Ye,GM=new R,Lp=new ue,Ua=new R,Zc=new en,Ip=new ue,Jc=new Er,sl=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cf,this.bindMatrix=new ue,this.bindMatrixInverse=new ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(i),e.ray.intersectsSphere(Zc)!==!1&&(Ip.copy(i).invert(),Jc.copy(e.ray).applyMatrix4(Ip),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Cp.fromBufferAttribute(i.attributes.skinIndex,e),Pp.fromBufferAttribute(i.attributes.skinWeight,e),Rp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Pp.getComponent(s);if(o!==0){let a=Cp.getComponent(s);Lp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(GM.copy(Rp).applyMatrix4(Lp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jt=class extends Dt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=It,h=It,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dp=new ue,WM=new ue,rl=class r{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:WM;Dp.multiplyMatrices(a,t[s]),Dp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Jt(t,e,e,cn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new yo),this.bones.push(o),this.boneInverses.push(new ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},En=class extends Qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new ue,Np=new ue,Oa=[],Up=new Tn,XM=new ue,no=new Ie,io=new en,Ni=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,XM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Up.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),io.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,dr),Np.multiplyMatrices(n,dr),no.matrixWorld=Np,no.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=s,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jt(new Float32Array(i*this.count),i,this.count,Au,ri));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _o=class extends yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new R,al=new R,Op=new ue,so=new Er,Fa=new en,Qc=new R,Fp=new R,Pr=class extends Et{constructor(e=new _t,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ol.fromBufferAttribute(t,i-1),al.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ol.distanceTo(al);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(i),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;Op.copy(i).invert(),so.copy(e.ray).applyMatrix4(Op);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),_=ka(this,e,so,l,m,y);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=ka(this,e,so,l,x,g);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=ka(this,e,so,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=ka(this,e,so,l,p-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ka(r,e,t,n,i,s){let o=r.geometry.attributes.position;if(ol.fromBufferAttribute(o,i),al.fromBufferAttribute(o,s),t.distanceSqToSegment(ol,al,Qc,Fp)>n)return;Qc.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Qc);if(!(l<e.near||l>e.far))return{distance:l,point:Fp.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var kp=new R,zp=new R,ll=class extends Pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)kp.fromBufferAttribute(t,i),zp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kp.distanceTo(zp);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},cl=class extends Pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bp=new ue,nu=new Er,za=new en,Ba=new R,hl=class extends Et{constructor(e=new _t,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=s,e.ray.intersectsSphere(za)===!1)return;Bp.copy(i).invert(),nu.copy(e.ray).applyMatrix4(Bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Ba.fromBufferAttribute(u,g),Hp(Ba,g,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ba.fromBufferAttribute(u,p),Hp(Ba,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hp(r,e,t,n,i,s,o){let a=nu.distanceSqToPoint(r);if(a<t){let l=new R;nu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Nn=class extends Dt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new $:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],s=[],o=[],a=new R,l=new ue;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Vt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Vt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends Wn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new $){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},iu=class extends So{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Ha=new R,$c=new Nu,eh=new Nu,th=new Nu,su=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ha.subVectors(i[0],i[1]).add(i[0]),c=Ha);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ha.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),$c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),eh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),th.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),eh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),th.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($c.calc(l),eh.calc(l),th.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vp(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function qM(r,e){let t=1-r;return t*t*e}function YM(r,e){return 2*(1-r)*r*e}function jM(r,e){return r*r*e}function fo(r,e,t,n){return qM(r,e)+YM(r,t)+jM(r,n)}function KM(r,e){let t=1-r;return t*t*t*e}function ZM(r,e){let t=1-r;return 3*t*t*r*e}function JM(r,e){return 3*(1-r)*r*r*e}function QM(r,e){return r*r*r*e}function po(r,e,t,n,i){return KM(r,e)+ZM(r,t)+JM(r,n)+QM(r,i)}var ul=class extends Wn{constructor(e=new $,t=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(po(e,i.x,s.x,o.x,a.x),po(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ru=class extends Wn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(po(e,i.x,s.x,o.x,a.x),po(e,i.y,s.y,o.y,a.y),po(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Wn{constructor(e=new $,t=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends Wn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Wn{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(fo(e,i.x,s.x,o.x),fo(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends Wn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(fo(e,i.x,s.x,o.x),fo(e,i.y,s.y,o.y),fo(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Vp(a,l.x,c.x,h.x,u.x),Vp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new $().fromArray(i))}return this}},Gp=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:su,CubicBezierCurve:ul,CubicBezierCurve3:ru,EllipseCurve:So,LineCurve:dl,LineCurve3:ou,QuadraticBezierCurve:fl,QuadraticBezierCurve3:au,SplineCurve:pl}),lu=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Gp[i.type]().fromJSON(i))}return this}},cu=class extends lu{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new $(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new fl(this.currentPoint.clone(),new $(e,t),new $(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new ul(this.currentPoint.clone(),new $(e,t),new $(n,i),new $(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new So(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wo=class r extends _t{constructor(e=[new $(0,-.5),new $(.5,0),new $(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Vt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new $,f=new R,p=new R,x=new R,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let _=n+y*h*i,v=Math.sin(_),w=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let T=l[3*b+0]*v,E=l[3*b+1],M=l[3*b+0]*w;c.push(T,E,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,w=v,b=v+e.length,T=v+e.length+1,E=v+1;s.push(w,b,E),s.push(T,E,b)}this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},bo=class r extends wo{constructor(e=1,t=1,n=4,i=8){let s=new cu;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},To=class r extends _t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new R,h=new $;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class r extends _t{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){let v=new R,w=new R,b=0,T=(t-e)/n;for(let E=0;E<=s;E++){let M=[],S=E/s,P=S*(t-e)+e;for(let I=0;I<=i;I++){let D=I/i,k=D*l+a,W=Math.sin(k),B=Math.cos(k);w.x=P*W,w.y=-S*n+g,w.z=P*B,u.push(w.x,w.y,w.z),v.set(W,T,B).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-S),M.push(p++)}x.push(M)}for(let E=0;E<i;E++)for(let M=0;M<s;M++){let S=x[M][E],P=x[M+1][E],I=x[M+1][E+1],D=x[M][E+1];(e>0||M!==0)&&(h.push(S,P,D),b+=3),(t>0||M!==s-1)&&(h.push(P,I,D),b+=3)}c.addGroup(m,b,0),m+=b}function _(v){let w=p,b=new $,T=new R,E=0,M=v===!0?e:t,S=v===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;let P=p;for(let I=0;I<=i;I++){let k=I/i*l+a,W=Math.cos(k),B=Math.sin(k);T.x=M*B,T.y=g*S,T.z=M*W,u.push(T.x,T.y,T.z),d.push(0,S,0),b.x=W*.5+.5,b.y=B*.5*S+.5,f.push(b.x,b.y),p++}for(let I=0;I<i;I++){let D=w+I,k=P+I;v===!0?h.push(k,k+1,D):h.push(k+1,k,D),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Eo=class r extends _t{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new R,p=new $;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=s+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,v=y+n+1,w=y+n+2,b=y+1;a.push(_,v,b),a.push(v,w,b)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ui=class r extends _t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let b=w/t;u.x=-e*Math.cos(i+b*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+b*s)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],v=h[m][y],w=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&f.push(_,v,b),(m!==n-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ml=class r extends _t{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,y=(i+1)*f+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var rt=class extends yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends rt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends yn{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function Va(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function $M(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function e1(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Wp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function vm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var us=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hu=class extends us{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pf,endingEnd:Pf}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lf:s=e,a=2*t-n;break;case If:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:o=e,l=2*n-t;break;case If:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let w=0;w!==a;++w)s[w]=m*o[h+w]+y*o[c+w]+_*o[l+w]+v*o[u+w];return s}},uu=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},du=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&$M(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=br;var ds=class extends Xn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=wr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Xn{};xl.prototype.ValueTypeName="color";var Oi=class extends Xn{};Oi.prototype.ValueTypeName="number";var fu=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)st.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fi=class extends Xn{InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Xn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=wr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Xn{};ki.prototype.ValueTypeName="vector";var vl=class{constructor(e="",t=-1,n=[],i=_g){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=oi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(n1(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Xn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=e1(l);l=Wp(l,1,h),c=Wp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Oi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,x){if(f.length!==0){let g=[],m=[];vm(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let y=0;y!==d[p].morphTargets.length;++y){let _=d[p];g.push(_.time),m.push(_.morphTarget===x?1:0)}i.push(new Oi(".morphTargetInfluence["+x+"]",g,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(ki,f+".position",d,"pos",i),n(Fi,f+".quaternion",d,"rot",i),n(ki,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function t1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return xl;case"quaternion":return Fi;case"bool":case"boolean":return ds;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function n1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t1(r.type);if(r.times===void 0){let t=[],n=[];vm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var ns={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},pu=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Io=new pu,zi=class{constructor(e){this.manager=e!==void 0?e:Io,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},mu=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends zi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ns.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:i});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:v})=>{if(_)m.close();else{x+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,T=h.length;b<T;b++){let E=h[b];E.onProgress&&E.onProgress(w)}m.enqueue(v),y()}},_=>{m.error(_)})}}});return new Response(g)}else throw new mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ns.add(e,c);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Lr=class extends zi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ns.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=xo("img");function l(){h(),ns.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var yl=class extends zi{constructor(e){super(e)}load(e,t,n,i){let s=new Dt,o=new Lr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ir=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ps=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nh=new ue,Xp=new R,qp=new R,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gu=class extends Ro{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_l=class extends Ir{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yp=new ue,ro=new R,ih=new R,xu=class extends Ro{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(ro),ih.copy(n.position),ih.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ih),n.updateMatrixWorld(),i.makeTranslation(-ro.x,-ro.y,-ro.z),Yp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yp)}},ms=class extends Ir{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vu=class extends Ro{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Dr=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ml=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ns.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ns.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ns.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ns.add(e,l),s.manager.itemStart(e)}};var Uu="\\[\\]\\.:\\/",i1=new RegExp("["+Uu+"]","g"),Ou="[^"+Uu+"]",s1="[^"+Uu.replace("\\.","")+"]",r1=/((?:WC+[\/:])*)/.source.replace("WC",Ou),o1=/(WCOD+)?/.source.replace("WCOD",s1),a1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),l1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),c1=new RegExp("^"+r1+o1+a1+l1+"$"),h1=["material","materials","bones","map"],yu=class{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i1,"")}static parseTrackName(e){let t=c1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);h1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=yu;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_u}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_u);async function u1(r){let e=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function d1(r){let e=document.getElementById(r);if(!e)return null;let t=await fetch("data:application/octet-stream;base64,"+e.textContent.trim());return e.textContent="",t.arrayBuffer()}function ym(r){let e=document.getElementById(r);if(!e)return null;let t=JSON.parse(e.textContent);return e.textContent="",t}async function f1(r,e){let t=await fetch(r);if(!t.ok)throw new Error("\u65E0\u6CD5\u8BFB\u53D6 "+r+"\uFF08"+t.status+"\uFF09");let n=+t.headers.get("content-length")||0;if(!t.body||!n)return t.arrayBuffer();let i=t.body.getReader(),s=[],o=0;for(;;){let{done:a,value:l}=await i.read();if(a)break;s.push(l),o+=l.length,e(o/n)}return new Blob(s).arrayBuffer()}async function _m(r){r("\u8BFB\u53D6\u573A\u666F\u6570\u636E",.02);let e=ym("asset-world-json"),t=ym("asset-nav-json"),n=await d1("asset-world-bin");if(!e){let s="assets/";[e,t]=await Promise.all([fetch(s+"world.json").then(o=>o.json()),fetch(s+"nav.json").then(o=>o.json())]),n=await f1(s+"world.bin.gz",o=>r("\u4E0B\u8F7D\u573A\u666F",.05+.4*o))}r("\u89E3\u538B\u573A\u666F",.5);let i=await u1(n);if(i.byteLength!==e.bytes)throw new Error("\u573A\u666F\u6570\u636E\u4E0D\u5B8C\u6574");return{manifest:e,nav:t,bin:i}}var Rl=class{constructor(e){let[t,n,i,s]=e.extent;this.x0=t,this.y0=n,this.x1=i,this.y1=s,this.nx=Math.ceil((i-t)/16)+1,this.ny=Math.ceil((s-n)/16)+1,this.cells=new Array(this.nx*this.ny),this.segs=[],this.discs=[],this.boxes=[],this.platforms=[];let o=e.walls,a=e.low,l=e.edges,c=e.discs,h=e.boxes,u=e.cars,d=e.platforms||[];for(let f=0;f<o.length;f+=5)this._addSeg(o[f],o[f+1],o[f+2],o[f+3],o[f+4],0);for(let f=0;f<a.length;f+=5)this._addSeg(a[f],a[f+1],a[f+2],a[f+3],a[f+4],1);for(let f=0;f<l.length;f+=4)this._addSeg(l[f],l[f+1],l[f+2],l[f+3],0,2);for(let f=0;f<c.length;f+=5)this._addDisc(c[f],c[f+1],c[f+2],c[f+3],c[f+4]);for(let f=0;f<h.length;f+=6)this._addBox(h[f],h[f+1],h[f+2],h[f+3],h[f+4],h[f+5],!1);for(let f=0;f<u.length;f+=3)this._addBox(u[f],u[f+1],u[f+2],2.26,.9,1.45,!0);for(let f=0;f<d.length;f+=6)this.platforms.push({x:d[f],y:d[f+1],c:Math.cos(d[f+2]),s:Math.sin(d[f+2]),hu:d[f+3],hv:d[f+4],h:d[f+5]});this.road=null}setRoadMask(e,t,n){this.road=e,this.rw=t,this.rh=n}_cell(e,t){let n=t*this.nx+e;return this.cells[n]||(this.cells[n]={segs:[],discs:[],boxes:[]})}_range(e,t,n,i,s){let o=Math.max(0,Math.floor((Math.min(e,n)-this.x0)/16)),a=Math.min(this.nx-1,Math.floor((Math.max(e,n)-this.x0)/16)),l=Math.max(0,Math.floor((Math.min(t,i)-this.y0)/16)),c=Math.min(this.ny-1,Math.floor((Math.max(t,i)-this.y0)/16));for(let h=l;h<=c;h++)for(let u=o;u<=a;u++)s(this._cell(u,h))}_addSeg(e,t,n,i,s,o){let a={x1:e,y1:t,x2:n,y2:i,h:s,type:o,id:this.segs.length};this.segs.push(a),this._range(Math.min(e,n)-.6,Math.min(t,i)-.6,Math.max(e,n)+.6,Math.max(t,i)+.6,l=>l.segs.push(a))}_addDisc(e,t,n,i,s){let o={x:e,y:t,r:n,h:i,kind:s};this.discs.push(o);let a=s===2?1.6:n+.6;this._range(e-a,t-a,e+a,t+a,l=>l.discs.push(o))}_addBox(e,t,n,i,s,o,a){let l={x:e,y:t,c:Math.cos(n),s:Math.sin(n),hu:i,hv:s,h:o,car:a};this.boxes.push(l);let c=Math.hypot(i,s)+.6;this._range(e-c,t-c,e+c,t+c,h=>h.boxes.push(l))}inside(e,t){return e>this.x0+1&&e<this.x1-1&&t>this.y0+1&&t<this.y1-1}groundHeight(e,t){for(let n of this.platforms){let i=e-n.x,s=t-n.y,o=i*n.c+s*n.s,a=-i*n.s+s*n.c;if(Math.abs(o)<=n.hu&&Math.abs(a)<=n.hv)return n.h}if(this.road){let n=Math.floor(e-this.x0),i=Math.floor(t-this.y0);if(n>=0&&i>=0&&n<this.rw&&i<this.rh){let s=i*this.rw+n;if(this.road[s>>3]&128>>(s&7))return-.15}}return 0}resolve(e,t,n){for(let i=0;i<4;i++){let s=!1,o=Math.max(0,Math.floor((e-n-this.x0)/16)),a=Math.min(this.nx-1,Math.floor((e+n-this.x0)/16)),l=Math.max(0,Math.floor((t-n-this.y0)/16)),c=Math.min(this.ny-1,Math.floor((t+n-this.y0)/16));for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let d=this.cells[h*this.nx+u];if(d){for(let f of d.segs){let p=f.x2-f.x1,x=f.y2-f.y1,g=p*p+x*x,m=g>1e-9?((e-f.x1)*p+(t-f.y1)*x)/g:0;m=m<0?0:m>1?1:m;let y=f.x1+p*m,_=f.y1+x*m,v=e-y,w=t-_,b=v*v+w*w;if(b<n*n){let T=Math.sqrt(b);T<1e-6&&(v=-x,w=p,T=Math.hypot(v,w)||1);let E=n-T;e+=v/T*E,t+=w/T*E,s=!0}}for(let f of d.discs){let p=n+f.r,x=e-f.x,g=t-f.y,m=x*x+g*g;if(m<p*p){let y=Math.sqrt(m)||1e-6;e+=x/y*(p-y),t+=g/y*(p-y),s=!0}}for(let f of d.boxes){let p=e-f.x,x=t-f.y,g=p*f.c+x*f.s,m=-p*f.s+x*f.c,y=g<-f.hu?-f.hu:g>f.hu?f.hu:g,_=m<-f.hv?-f.hv:m>f.hv?f.hv:m,v=g-y,w=m-_,b=v*v+w*w;if(b<n*n){let T=Math.sqrt(b),E,M;if(T<1e-6){let S=f.hu-Math.abs(g),P=f.hv-Math.abs(m);S<P?(E=(g<0?-1:1)*(S+n),M=0):(E=0,M=(m<0?-1:1)*(P+n))}else E=v/T*(n-T),M=w/T*(n-T);e+=E*f.c-M*f.s,t+=E*f.s+M*f.c,s=!0}}}}if(!s)break}return[e,t]}move(e,t,n,i,s){let o=Math.hypot(n,i),a=Math.max(1,Math.ceil(o/(s*.7)));for(let l=0;l<a;l++)[e,t]=this.resolve(e+n/a,t+i/a,s);return[e,t]}free(e,t,n){let[i,s]=this.resolve(e,t,n);return Math.abs(i-e)<1e-4&&Math.abs(s-t)<1e-4}raycast(e,t,n,i,s,o,a,l){let c=l&&l.sight,h=a,u=null;if(o<-1e-6){let T=this.groundHeight(e+i*Math.min(a,(0-n)/o),t+s*Math.min(a,(0-n)/o)),E=(T-n)/o;E>0&&E<h&&(h=E,u={t:E,x:e+i*E,y:t+s*E,z:T,nx:0,ny:0,nz:1,kind:"ground"})}if(Math.hypot(i,s)<1e-6)return u;let f=Math.floor((e-this.x0)/16),p=Math.floor((t-this.y0)/16),x=i>0?1:-1,g=s>0?1:-1,m=Math.abs(i)>1e-9?16/Math.abs(i):1/0,y=Math.abs(s)>1e-9?16/Math.abs(s):1/0,_=Math.abs(i)>1e-9?(i>0?(f+1)*16+this.x0-e:e-(f*16+this.x0))/Math.abs(i):1/0,v=Math.abs(s)>1e-9?(s>0?(p+1)*16+this.y0-t:t-(p*16+this.y0))/Math.abs(s):1/0,w=this._stamp=(this._stamp||0)+1,b=0;for(;b<=h&&f>=0&&p>=0&&f<this.nx&&p<this.ny;){let T=this.cells[p*this.nx+f];if(T){for(let E of T.segs){if(E.type===2||E._st===w)continue;E._st=w;let M=E.x2-E.x1,S=E.y2-E.y1,P=i*S-s*M;if(Math.abs(P)<1e-12)continue;let I=((E.x1-e)*S-(E.y1-t)*M)/P;if(I<=1e-6||I>=h)continue;let D=((E.x1-e)*s-(E.y1-t)*i)/P;if(D<0||D>1)continue;let k=n+o*I;if(k>E.h||k<-1)continue;let W=-S,B=M,Z=Math.hypot(W,B)||1;W/=Z,B/=Z,W*i+B*s>0&&(W=-W,B=-B),h=I,u={t:I,x:e+i*I,y:t+s*I,z:k,nx:W,ny:B,nz:0,kind:E.type===0?"wall":"low"}}for(let E of T.discs){if(E._st===w)continue;E._st=w;let M=E.r,S=E.h;if(c){if(E.kind===2)M=1.15,S=7;else if(E.kind!==9)continue}let P=e-E.x,I=t-E.y,D=i*i+s*s,k=2*(P*i+I*s),W=P*P+I*I-M*M,B=k*k-4*D*W;if(B<0)continue;let Z=(-k-Math.sqrt(B))/(2*D);if(Z<=1e-6||Z>=h)continue;let H=n+o*Z;if(H>S||H<-1)continue;let ee=e+i*Z,ae=t+s*Z;h=Z,u={t:Z,x:ee,y:ae,z:H,nx:(ee-E.x)/M,ny:(ae-E.y)/M,nz:0,kind:E.kind===9?"box":"tree"}}for(let E of T.boxes){if(E._st===w)continue;E._st=w;let M=e-E.x,S=t-E.y,P=M*E.c+S*E.s,I=-M*E.s+S*E.c,D=i*E.c+s*E.s,k=-i*E.s+s*E.c,W=-1/0,B=1/0,Z=0,H=0;if(Math.abs(D)<1e-12){if(Math.abs(P)>E.hu)continue}else{let Ee=(-E.hu-P)/D,Be=(E.hu-P)/D,Y=-1;if(Ee>Be){let ne=Ee;Ee=Be,Be=ne,Y=1}Ee>W&&(W=Ee,Z=0,H=Y),Be<B&&(B=Be)}if(Math.abs(k)<1e-12){if(Math.abs(I)>E.hv)continue}else{let Ee=(-E.hv-I)/k,Be=(E.hv-I)/k,Y=-1;if(Ee>Be){let ne=Ee;Ee=Be,Be=ne,Y=1}Ee>W&&(W=Ee,Z=1,H=Y),Be<B&&(B=Be)}if(W>B||W<=1e-6||W>=h)continue;let ee=n+o*W;if(ee>E.h||ee<-1)continue;let ae=Z===0?H:0,ye=Z===1?H:0;h=W,u={t:W,x:e+i*W,y:t+s*W,z:ee,nx:ae*E.c-ye*E.s,ny:ae*E.s+ye*E.c,nz:0,kind:E.car?"car":"box"}}}_<v?(b=_,_+=m,f+=x):(b=v,v+=y,p+=g)}return u}los(e,t,n,i,s,o){let a=i-e,l=s-t,c=o-n,h=Math.hypot(a,l,c);return h<1e-6?!0:!this.raycast(e,t,n,a/h,l/h,c/h,h-.05,{sight:!0})}supportHeight(e,t,n){let i=this.groundHeight(e,t),s=Math.floor((e-this.x0)/16),o=Math.floor((t-this.y0)/16);if(s<0||o<0||s>=this.nx||o>=this.ny)return i;let a=this.cells[o*this.nx+s];if(!a)return i;for(let l of a.boxes){if(l.h>n||l.h<=i)continue;let c=e-l.x,h=t-l.y,u=c*l.c+h*l.s,d=-c*l.s+h*l.c;Math.abs(u)<=l.hu&&Math.abs(d)<=l.hv&&(i=l.h)}for(let l of a.discs)l.kind!==9||l.h>n||l.h<=i||(e-l.x)**2+(t-l.y)**2<=l.r*l.r&&(i=l.h);return i}};async function Mm(r){let e=Uint8Array.from(atob(r.gz),n=>n.charCodeAt(0)),t=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}var Fu=class{constructor(){this.k=[],this.v=[]}get size(){return this.k.length}push(e,t){let n=this.k,i=this.v,s=n.length;for(n.push(e),i.push(t);s>0;){let o=s-1>>1;if(n[o]<=e)break;n[s]=n[o],i[s]=i[o],s=o}n[s]=e,i[s]=t}pop(){let e=this.k,t=this.v,n=t[0],i=e.pop(),s=t.pop(),o=e.length;if(o){let a=0;for(;;){let l=2*a+1;if(l>=o||(l+1<o&&e[l+1]<e[l]&&l++,e[l]>=i))break;e[a]=e[l],t[a]=t[l],a=l}e[a]=i,t[a]=s}return n}},Do=24,Cl=class{constructor(e){let t=e.nodes.length/2;this.n=t,this.x=new Float32Array(t),this.y=new Float32Array(t);for(let n=0;n<t;n++)this.x[n]=e.nodes[2*n],this.y[n]=e.nodes[2*n+1];this.adj=Array.from({length:t},()=>[]);for(let n=0;n<e.edges.length;n+=2){let i=e.edges[n],s=e.edges[n+1],o=Math.hypot(this.x[i]-this.x[s],this.y[i]-this.y[s]);this.adj[i].push(s,o),this.adj[s].push(i,o)}this.grid=new Map;for(let n=0;n<t;n++){let i=Math.floor(this.x[n]/Do)+","+Math.floor(this.y[n]/Do),s=this.grid.get(i);s||this.grid.set(i,s=[]),s.push(n)}this._g=new Float32Array(t),this._from=new Int32Array(t),this._mark=new Uint32Array(t),this._run=0}nearest(e,t,n){let i=Math.floor(e/Do),s=Math.floor(t/Do),o=-1,a=1/0;for(let l=0;l<12;l++){for(let c=s-l;c<=s+l;c++)for(let h=i-l;h<=i+l;h++){if(Math.max(Math.abs(h-i),Math.abs(c-s))!==l)continue;let u=this.grid.get(h+","+c);if(u)for(let d of u){if(n&&!n(d))continue;let f=(this.x[d]-e)**2+(this.y[d]-t)**2;f<a&&(a=f,o=d)}}if(o>=0&&a<=(l*Do)**2)break}return o}path(e,t){if(e<0||t<0)return null;let n=++this._run,i=this._g,s=this._from,o=this._mark,a=this.x,l=this.y,c=new Fu;i[e]=0,s[e]=-1,o[e]=n,c.push(Math.hypot(a[e]-a[t],l[e]-l[t]),e);let h=new Set;for(;c.size;){let u=c.pop();if(u===t){let f=[];for(let p=t;p!==-1;p=s[p])f.push(p);return f.reverse()}if(h.has(u))continue;h.add(u);let d=this.adj[u];for(let f=0;f<d.length;f+=2){let p=d[f],x=i[u]+d[f+1];(o[p]!==n||x<i[p])&&(o[p]=n,i[p]=x,s[p]=u,c.push(x+Math.hypot(a[p]-a[t],l[p]-l[t]),p))}}return null}route(e,t,n,i){let s=this.path(this.nearest(e,t),this.nearest(n,i));if(!s)return[[n,i]];let o=s.map(a=>[this.x[a],this.y[a]]);return o.push([n,i]),o}};var Qt={rifle:{id:"rifle",name:"QR-7 \u6B65\u67AA",slot:1,auto:!0,rpm:600,mag:30,reserve:90,dmg:31,head:4,leg:.75,falloff:[35,110,.72],spread:.0016,moveSpread:.038,crouch:.7,up:.0105,side:.0045,maxUp:.105,recover:6,reload:2.4,speed:5.5,pellets:1,range:500,botRange:[8,60],pen:.9,tag:.35},smg:{id:"smg",name:"\u98CE\u96BC \u51B2\u950B\u67AA",slot:1,auto:!0,rpm:860,mag:28,reserve:112,dmg:21,head:3.2,leg:.8,falloff:[14,55,.55],spread:.0042,moveSpread:.014,crouch:.8,up:.0062,side:.0042,maxUp:.075,recover:7.5,reload:2,speed:6.1,pellets:1,range:300,botRange:[3,30],pen:.6,tag:.2},shotgun:{id:"shotgun",name:"\u9730-12 \u9730\u5F39\u67AA",slot:1,auto:!1,rpm:70,mag:7,reserve:28,dmg:14,head:1.6,leg:.8,falloff:[7,30,.2],spread:.034,moveSpread:.008,crouch:.9,up:.055,side:.012,maxUp:.12,recover:5,reload:3,speed:5.7,pellets:9,range:80,botRange:[2,16],pen:.5,tag:.1},sniper:{id:"sniper",name:"\u82CD\u9E70 \u72D9\u51FB\u67AA",slot:1,auto:!1,rpm:44,mag:5,reserve:20,dmg:108,head:2.5,leg:.8,falloff:[300,600,.9],spread:.032,scoped:35e-5,moveSpread:.09,crouch:.8,up:.05,side:.01,maxUp:.1,recover:4,reload:3.3,speed:5,pellets:1,range:900,scope:!0,botRange:[25,160],pen:.95,tag:.65},pistol:{id:"pistol",name:"P9 \u624B\u67AA",slot:2,auto:!1,rpm:400,mag:12,reserve:48,dmg:27,head:3.5,leg:.75,falloff:[16,60,.6],spread:.0036,moveSpread:.018,crouch:.8,up:.016,side:.006,maxUp:.09,recover:8,reload:1.7,speed:6.2,pellets:1,range:250,botRange:[2,30],pen:.55,tag:.25}},No=["rifle","smg","shotgun","sniper"],Pl=.5,Sm=.65,ku=.35,wm=.05,bm={rifle:[[0,6],[.4,8.5],[-.4,11],[.8,13],[-.8,14],[1.2,13.5],[1.8,11.5],[1.2,9],[-.6,6.5],[4.5,3.5],[6.5,2.5],[7.5,1.5],[6.5,1],[4.5,.5],[1.5,.5],[-2,.5],[-6,0],[-8.5,.5],[-9.5,0],[-8.5,0],[-6.5,0],[-4,.5],[-1,0],[2.5,0],[5.5,0],[7,0],[6,0],[3.5,0],[.5,0],[-3,0]],smg:[[0,4],[-.5,5],[-1,6.5],[-1.5,7.5],[-2,8],[-2.5,8],[-2,7],[-1,6],[1,5],[2.5,4],[4,2.5],[5,2],[5,1.5],[4,1],[2,1],[-1,.5],[-4,.5],[-5.5,0],[-6,.5],[-5,0],[-3,.5],[0,0],[3.5,0],[5.5,.5],[6,0],[4,0],[1,0],[-3,0]]};function Tm(r,e){let t=bm[r];if(!t)return null;let n=e<t.length?t[e]:[(e-t.length)%2?4:-4,0];return[n[0]*.001,n[1]*.001]}var Yn={full:100,wear:.5,tag:.6};function Em(r,e,t,n,i){if(n==="head")return e?{hp:t*i,absorbed:t*(1-i),wear:0,helmet:!0}:{hp:t,absorbed:0,wear:0,helmet:!1};if(n==="leg"||!(r>0))return{hp:t,absorbed:0,wear:0,helmet:!1};let s=t*(1-i),o=s*Yn.wear;return o>r&&(o=r,s=r/Yn.wear),{hp:t-s,absorbed:s,wear:o,helmet:!1}}var On={start:800,overtime:8e3,max:16e3,win:3e3,lossBase:1400,lossStep:500,lossMax:3400,capture:300,pressure:500,pressureAt:.5,kill:{rifle:300,smg:600,shotgun:900,sniper:100,pistol:300,frag:300},teamKill:-300,freeze:12,buyTime:8,buyRadius:15},gi={smoke:1,flash:2,frag:1,total:4},zu=[{id:"smg",kind:"weapon",name:Qt.smg.name,price:1300,desc:"\u5C04\u901F\u5FEB\u3001\u79FB\u52A8\u4E2D\u4E5F\u51C6\uFF0C\u8FD1\u8DDD\u79BB\u538B\u5236\uFF1B\u5BF9\u62A4\u7532\u8F83\u5F31"},{id:"shotgun",kind:"weapon",name:Qt.shotgun.name,price:1700,desc:"\u8D34\u8EAB\u4E00\u53D1\u6DD8\u6C70\uFF0C\u6DD8\u6C70\u5956\u52B1\u6700\u9AD8\uFF1B\u8FDC\u4E86\u51E0\u4E4E\u65E0\u6548"},{id:"rifle",kind:"weapon",name:Qt.rifle.name,price:2700,desc:"\u4E3B\u529B\u6B65\u67AA\uFF0C\u4E2D\u8FDC\u8DDD\u79BB\u7A33\u5B9A\uFF0C\u7206\u5934\u53EF\u7A7F\u900F\u5934\u76D4"},{id:"sniper",kind:"weapon",name:Qt.sniper.name,price:4500,desc:"\u5F00\u955C\u4E00\u53D1\u6DD8\u6C70\uFF0C\u6DD8\u6C70\u5956\u52B1\u6700\u4F4E"},{id:"vest",kind:"armor",name:"\u9632\u62A4\u80CC\u5FC3",price:650,desc:"\u62A4\u7532 100\uFF1A\u8EAF\u5E72\u4E2D\u5F39\u53EA\u627F\u53D7\u90E8\u5206\u4F24\u5BB3"},{id:"vest_helmet",kind:"armor",name:"\u80CC\u5FC3 + \u5934\u76D4",price:1e3,desc:"\u62A4\u7532 100 \u5E76\u9644\u5934\u76D4\uFF1B\u5DF2\u6709\u5B8C\u597D\u80CC\u5FC3\u65F6\u53EA\u8865\u5934\u76D4\uFF08350\uFF09"},{id:"flash",kind:"grenade",name:"\u95EA\u5149\u5F39",price:200,max:gi.flash,desc:"1.5 \u79D2\u540E\u7206\u95EA\uFF0C\u6B63\u5BF9\u5B83\u7684\u4EBA\u77ED\u6682\u5931\u660E"},{id:"smoke",kind:"grenade",name:"\u70DF\u96FE\u5F39",price:300,max:gi.smoke,desc:"\u505C\u7A33\u540E\u653E\u51FA\u7EA6 15 \u79D2\u7684\u70DF\u5E55\uFF0C\u906E\u6321\u89C6\u7EBF"},{id:"frag",kind:"grenade",name:"\u8BAD\u7EC3\u624B\u96F7",price:300,max:gi.frag,desc:"2.2 \u79D2\u540E\u8D77\u7206\uFF0C8.5 \u7C73\u5185\u6309\u8DDD\u79BB\u5224\u5B9A\u4F24\u5BB3"}],An=Object.fromEntries(zu.map(r=>[r.id,r])),p1=An.vest_helmet.price-An.vest.price;function Ll(r){return An[r]&&An[r].name||Qt[r]&&Qt[r].name||r}function Il(r,e=0,t=!1){let n=An[r];return n?r==="vest"?e>=Yn.full?0:n.price:r==="vest_helmet"?e>=Yn.full?t?0:p1:t?An.vest.price:n.price:n.price:0}function Am(r){return Math.min(On.lossMax,On.lossBase+On.lossStep*Math.max(0,r-1))}function Rm(r,{firstOfHalf:e=!1,mustSpend:t=!1}={}){return t?"allin":e&&r<2100?"pistol":r>=3600?"full":r>=2100?"force":"eco"}function Cm(r){let e=[],t=r.rand,n=r.money,i=r.primary,s=r.armor,o=r.helmet,a=Object.assign({smoke:0,flash:0,frag:0},r.nades),l=Object.assign({snipers:0,shotguns:0,smokes:0},r.team),c=x=>{let g=An[x],m=Il(x,s,o);if(!g||m<=0||m>n)return!1;if(g.kind==="grenade"){if(a[x]>=gi[x]||a.smoke+a.flash+a.frag>=gi.total)return!1;a[x]++}else if(g.kind==="weapon"){if(i===x)return!1;i=x}else s=Yn.full,x==="vest_helmet"&&(o=!0);return n-=m,e.push(x),!0},h=x=>{x&&(s<60||!o)&&c("vest_helmet")||s<60&&c("vest")},u=s<60?An.vest.price:0,d=()=>l.shotguns<1&&n>=An.shotgun.price+u&&t()<.28?c("shotgun"):c("smg"),f=r.plan;f==="eco"&&n>=4300&&(f="full");let p=.2+.5*r.skill+(f==="allin"?.2:0);if(f==="pistol"){let x=t();x<.5?c("vest"):x<.8?(c("flash"),l.smokes<2&&c("smoke"),c("frag")):(c("frag"),c("flash"))}else f==="force"?(i||d(),h(!1),t()<p*.6&&c("flash")):(f==="full"||f==="allin")&&(i!=="rifle"&&i!=="sniper"&&(l.snipers<1&&r.skill>=.45&&n>=An.sniper.price+1e3&&t()<.45?c("sniper"):n>=An.rifle.price+u?c("rifle"):!i&&(n>=An.smg.price+u||f==="allin")&&d()),h(!0),l.smokes<2&&t()<p&&c("smoke"),t()<p&&c("flash"),t()<p&&c("frag"),n>=2500&&t()<p*.5&&c("flash"));return e}var Ot={smoke:{id:"smoke",name:"\u70DF\u96FE\u5F39",minFuse:.9,restDelay:.25,maxFuse:4,radius:5.5,life:15,grow:1.2,fade:2,lift:1.4,block:.92},flash:{id:"flash",name:"\u95EA\u5149\u5F39",fuse:1.5,range:45,near:5,maxBlind:4.2,fullAngle:.7,backAngle:2,back:.18,min:.2,fadeTime:1},frag:{id:"frag",name:"\u8BAD\u7EC3\u624B\u96F7",fuse:2.2,radius:8.5,inner:1.5,dmg:105,pen:.6,tag:.4,cover:[0,.5,.8,1]}},nn={windup:.4,recover:.3,speed:23,soft:9,bias:.1,inherit:.5,gravity:15,radius:.07,wallBounce:.45,wallFriction:.8,groundBounce:.4,groundFriction:.72,rollBelow:1,roll:7,restSpeed:.25,tall:4.6},Pm=.03,Uo=(r,e,t)=>r<e?e:r>t?t:r;function Bu(r,e,t){let n=t?nn.soft:nn.speed,i=Math.min(1.45,e+nn.bias),s=Math.cos(i);return[n*s*Math.cos(r),n*s*Math.sin(r),n*Math.sin(i)]}function m1(r,e,t,n=!1){let i=nn.gravity,s=r**4-i*(i*e*e+2*t*r*r);return s<0||e<.001?null:Math.atan((r*r+(n?1:-1)*Math.sqrt(s))/(i*e))-nn.bias}function g1(r,e,t,n,i,s,o,a){let l=r.raycast(e,t,n,i,s,o,a);if(Math.max(n,n+o*a)>nn.tall){let c=Math.hypot(i,s);if(c>1e-6){let h=r.raycast(e,t,nn.tall,i/c,s/c,0,a*c);if(h&&h.kind!=="ground"){let u=h.t/c;(!l||u<l.t)&&(l={t:u,x:e+i*u,y:t+s*u,z:n+o*u,nx:h.nx,ny:h.ny,nz:0,kind:h.kind})}}}return l}function Hu(r,e,t,n){if(e.rest)return;let i=nn,s=t;for(let o=0;o<6&&s>1e-6;o++){let a=e.rolling?0:i.gravity,l=e.vx*s,c=e.vy*s,h=e.rolling?0:e.vz*s-.5*a*s*s,u=Math.hypot(l,c,h),d=e.x,f=e.y,p=e.z,x=null,g=1;u>1e-7&&(x=g1(r,e.x,e.y,e.z,l/u,c/u,h/u,u+Pm),x&&(g=x.kind==="ground"?Uo(x.t/u,0,1):Uo((x.t-Pm)/u,0,1)));let m=g*s;if(e.x+=e.vx*m,e.y+=e.vy*m,e.rolling||(e.z+=e.vz*m-.5*a*m*m,e.vz-=a*m),s-=m,x&&x.kind!=="ground"){let v=e.vx*x.nx+e.vy*x.ny;if(v<0){let w=e.vx-v*x.nx,b=e.vy-v*x.ny;e.vx=w*i.wallFriction-v*i.wallBounce*x.nx,e.vy=b*i.wallFriction-v*i.wallBounce*x.ny,e.vz*=i.wallFriction,-v>1&&n&&n(e,-v,x.kind)}}let y=r.supportHeight(e.x,e.y,Math.max(p,e.z)+.02);if(y>Math.max(p,e.z)+.3){e.x=d,e.y=f,e.vx*=-i.wallBounce,e.vy*=-i.wallBounce,n&&Math.hypot(e.vx,e.vy)>1&&n(e,Math.hypot(e.vx,e.vy),"box");continue}let _=y+i.radius;if(e.z<_){if(e.z=_,!e.rolling){let v=-e.vz;if(v>0){let w=v*i.groundBounce;e.vx*=i.groundFriction,e.vy*=i.groundFriction,w<i.rollBelow?(e.vz=0,e.rolling=!0):e.vz=w,v>1.5&&n&&n(e,v,"ground")}else e.vz<i.rollBelow&&(e.vz=0,e.rolling=!0)}}else e.rolling&&e.z>_+.03&&(e.rolling=!1)}if(e.rolling){let o=Math.hypot(e.vx,e.vy),a=o-i.roll*t;a<=i.restSpeed?(e.vx=e.vy=e.vz=0,e.rest=!0):(e.vx*=a/o,e.vy*=a/o)}r.inside(e.x,e.y)||(e.vx=e.vy=e.vz=0,e.rest=!0)}function x1(r,e,t,n,i,s,o,a,l=1/30){let c=Ot[a],h={x:e,y:t,z:n,vx:i,vy:s,vz:o,rolling:!1,rest:!1,t:0,restT:0},u=a==="smoke"?c.maxFuse:c.fuse;for(;h.t<u-1e-9;)if(Hu(r,h,l),h.t+=l,h.rest){if(a!=="smoke"){h.t=u;break}if(h.restT+=l,h.t>=c.minFuse&&h.restT>=c.restDelay)break}return h}function Lm(r,e,t,n,i,s,o,a){let l=i-e,c=s-t,h=Math.hypot(l,c),u=Math.atan2(c,l);if(h<1)return null;let d=null;for(let f of[!1,!0]){if(f&&h>14)continue;let p=f?nn.soft:nn.speed,x=[];if(a==="flash"){let g=h/Ot.flash.fuse;g<p&&x.push(Math.atan2(Math.sqrt(p*p-g*g),g)-nn.bias)}for(let g of[1,.8,.62,.45])for(let m of[!1,!0]){let y=m1(p,h*g,o-n,m);y!==null&&y<1.3&&y>-1.2&&x.push(y)}for(let g of x){let[m,y,_]=Bu(u,g,f),v=x1(r,e,t,n,m,y,_,a),w=Math.hypot(v.x-i,v.y-s)+(a==="flash"?.35*Math.max(0,v.z-o-3):0);if((!d||w<d.miss)&&(d={yaw:u,pitch:g,soft:f,x:v.x,y:v.y,z:v.z,t:v.t,miss:w}),w<1.2)return d}}return d}function Im(r){let e=Ot.frag;return e.dmg*Uo((e.radius-r)/(e.radius-e.inner),0,1)}function Vu(r,e){let t=Ot.flash;if(r>=t.range)return 0;let n=r<=t.near?1:1-(r-t.near)/(t.range-t.near),i=Math.acos(Uo(e,-1,1)),s=i<=t.fullAngle?1:i>=t.backAngle?t.back:1-(1-t.back)*(i-t.fullAngle)/(t.backAngle-t.fullAngle),o=t.maxBlind*n*s;return o<t.min?0:o}function Dm(r,e,t,n,i,s,o){if(!(r.rad>0))return!1;let a=r.x,l=r.y,c=r.z+Ot.smoke.lift,h=i-e,u=s-t,d=o-n,f=h*h+u*u+d*d,p=f>1e-9?((a-e)*h+(l-t)*u+(c-n)*d)/f:0;p=Uo(p,0,1);let x=e+h*p-a,g=t+u*p-l,m=n+d*p-c;return x*x+g*g+m*m<r.rad*r.rad}var v1={easy:{name:"\u65B0\u5175",skill:.28},normal:{name:"\u666E\u901A",skill:.5},hard:{name:"\u8001\u5175",skill:.72},elite:{name:"\u7CBE\u82F1",skill:.9}},Nm={win:"\u56DE\u5408\u80DC\u5229",loss:"\u56DE\u5408\u5931\u5229\u8865\u52A9",kill:"\u6DD8\u6C70\u5956\u52B1",capture:"\u5360\u9886\u636E\u70B9",pressure:"\u63A8\u8FDB\u636E\u70B9",team_kill:"\u8BEF\u4F24\u961F\u53CB",reset:"\u653B\u9632\u4E92\u6362\uFF0C\u8D44\u91D1\u91CD\u7F6E"},Gu=.32,Dl=1.6,y1=1.05,_1=15,M1=4.8,S1=["\u84DD\u961F","\u7EA2\u961F"],w1=["\u767D\u6768","\u94F6\u674F","\u7D2B\u8346","\u6D77\u68E0","\u4E01\u9999","\u7389\u5170","\u56FD\u69D0","\u6CB9\u677E","\u5782\u67F3","\u4FA7\u67CF","\u8377\u98CE","\u8FD1\u6625","\u6C34\u6728","\u95FB\u4EAD","\u65E5\u6677","\u5B66\u5802"],Or=.5,b1=40,T1={};function E1(r){return function(){r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Bi=(r,e,t)=>r<e?e:r>t?t:r,Oo=(r,e)=>{let t=r-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t},Fo=class{constructor(e,t,n={}){this.navData=e,this.world=new Rl(e),t&&this.world.setRoadMask(t,e.roadmask.w,e.roadmask.h),this.graph=new Cl(e.nav),this.opts=Object.assign({mode:"match",arena:"old",teamSize:5,difficulty:"normal",playerTeam:0,primary:"rifle",winRounds:5,seed:12345,economy:!1,grenades:!1,friendlyFire:!1,tagging:!0,buyTime:On.buyTime,buyRadius:On.buyRadius,startMoney:On.start},n),this.economy=!!this.opts.economy&&this.opts.mode!=="roam",this.nadesOn=this.economy||!!this.opts.grenades,this.freezeTime=this.opts.freezeTime!==void 0?Math.max(0,+this.opts.freezeTime):this.economy?On.freeze:3.5,this.kit=Object.assign({smoke:1,flash:1,frag:1,armor:0,helmet:!1},this.opts.kit),Object.assign(this.opts,{economy:this.economy,grenades:this.nadesOn,freezeTime:this.freezeTime}),this.rand=E1(this.opts.seed),this.arena=e.arenas.find(i=>i.id===this.opts.arena)||e.arenas[0],this.events=[],this.time=0,this.soldiers=[],this.player=null,this.score=[0,0],this.round={n:0,phase:"idle",t:0,attackers:0,capture:0,winner:-1,reason:""},this.over=!1,this.grenades=[],this.smokes=[],this.lossStreak=[0,0],this.plan=["full","full"],this.teamUtil=[{smoke:-99,flash:-99,frag:-99},{smoke:-99,flash:-99,frag:-99}],this._gid=0,this._sid=0,this._dmg=new Map,this._killer=new Map,this._onBounce=(i,s,o)=>{i.bounces++,this.events.push({type:"bounce",gid:i.id,kind:i.kind,x:i.x,y:i.y,z:i.z,speed:s,surface:o})},this.opts.mode==="roam"?this._setupRoam():this._setupMatch()}gauss(){return(this.rand()+this.rand()+this.rand()+this.rand()-2)*.87}_newSoldier(e,t,n){let i={id:this.soldiers.length,team:e,isPlayer:t,name:n,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,hp:100,alive:!0,onGround:!0,crouch:!1,eye:Dl,weapons:[],wi:0,fireCd:0,reloadT:0,switchT:0,recoilP:0,recoilY:0,shots:0,sinceShot:9,scoped:!1,kills:0,deaths:0,stepAcc:0,lastHurtBy:-1,lastShotT:-99,ai:null,deadT:0,speedFrac:0,money:0,armor:0,helmet:!1,nades:{smoke:0,flash:0,frag:0},bought:null,spawnX:0,spawnY:0,throwT:0,throwKind:null,throwSoft:!1,throwHeld:null,blind:0,blindBy:-1,spray:0,tagT:0,tagSlow:0,landT:0,assists:0,damage:0,headshots:0};return this.soldiers.push(i),i}_give(e,t){e.weapons=(t?[t,"pistol"]:["pistol"]).map(n=>({def:Qt[n],mag:Qt[n].mag,reserve:Qt[n].reserve})),e.wi=0}_giveKit(e){let t=this.kit;e.armor=Bi(+t.armor||0,0,Yn.full),e.helmet=!!t.helmet,this.nadesOn&&(e.nades.smoke=t.smoke|0,e.nades.flash=t.flash|0,e.nades.frag=t.frag|0)}_setupRoam(){let e=this._newSoldier(0,!0,"\u4F60");this._give(e,this.opts.primary),this._giveKit(e);let t=this.opts.start||[-146,-232];e.x=t[0],e.y=t[1],e.yaw=Math.PI/2,this.player=e,this.round.phase="roam"}_setupMatch(){let e=this.opts.teamSize,t=v1[this.opts.difficulty].skill,n=w1.slice().sort(()=>this.rand()-.5);for(let i=0;i<2;i++)for(let s=0;s<e;s++){let o=this.opts.playerTeam===i&&s===0,a=this._newSoldier(i,o,o?"\u4F60":n.pop()||"\u961F\u5458"+s);o?this.player=a:a.ai=this._newAI(t*(.85+.3*this.rand()))}this._startRound()}_newAI(e){return{skill:Bi(e,.1,.98),state:"move",path:null,pi:0,goal:null,target:null,lastSeen:null,lostT:99,reactT:0,burst:0,pauseT:0,strafe:0,strafeT:0,thinkT:this.rand()*.2,repathT:0,stuckT:0,sx:0,sy:0,errY:0,errP:0,errT:0,holdT:0,lookYaw:0,scanT:0,wantCrouch:!1,heardT:99,heard:null,buyT:0,bought:!0,nade:null,nadeT:0,sprayT:0,sprayAt:null,panicT:0,engT:0,backT:0,known:new Map,jamT:0}}_startRound(){let e=this.round;e.n+=1,e.phase="freeze",e.t=this.freezeTime,e.capture=0,e.winner=-1,e.reason="",e.live=0,e.code="",e.capturePeak=0,e.cappers=[],e.onPoint=0;let t=this.opts.winRounds-1;e.attackers=Math.floor((e.n-1)/t)%2===0?0:1;let n=t>0?Math.floor((e.n-1)/t):0,i=e.n===1;e.swapped=!i&&n!==e.half,e.half=n,e.freeze=this.freezeTime;let s=this.arena,o=On;for(let a of this.smokes)this.events.push({type:"smoke_end",sid:a.id,x:a.x,y:a.y,z:a.z});this.smokes.length=0,this.grenades.length=0,this._dmg.clear(),this._killer.clear(),e.swapped&&(this.lossStreak=[0,0]);for(let a of this.soldiers){let l=a.alive&&!i&&!e.swapped,c=a.team===0?s.spawnA:s.spawnB,h=this.soldiers.filter(u=>u.team===a.team&&u.id<a.id).length%c.length;if(a.x=c[h][0],a.y=c[h][1],[a.x,a.y]=this.world.resolve(a.x,a.y,Gu),a.spawnX=a.x,a.spawnY=a.y,a.z=this.world.groundHeight(a.x,a.y),a.vx=a.vy=a.vz=0,a.hp=100,a.alive=!0,a.crouch=!1,a.eye=Dl,a.onGround=!0,a.yaw=Math.atan2(s.point[1]-a.y,s.point[0]-a.x),a.pitch=0,a.fireCd=0,a.reloadT=0,a.recoilP=a.recoilY=0,a.shots=0,a.scoped=!1,a.deadT=0,a.switchT=0,a.spray=0,a.tagT=0,a.tagSlow=0,a.landT=0,a.throwT=0,a.throwKind=null,a.throwHeld=null,a.blind=0,a.blindBy=-1,a.bought=null,this.economy){if((i||e.swapped)&&(a.money=n>=2?o.overtime:this.opts.startMoney,e.swapped&&this.events.push({type:"money",id:a.id,amount:0,reason:"reset",text:Nm.reset,money:a.money})),l){for(let u of a.weapons)u.mag=u.def.mag,u.reserve=u.def.reserve;a.wi=0}else this._give(a,null),a.armor=0,a.helmet=!1,a.nades.smoke=a.nades.flash=a.nades.frag=0;a.ai&&(a.ai.bought=!1,a.ai.buyT=Math.min(.4+this.rand()*3,this.freezeTime*.8))}else{if(a.isPlayer)this._give(a,this.opts.primary);else{let u=this.rand();this._give(a,u<.55?"rifle":u<.8?"smg":u<.9?"shotgun":"sniper")}this._giveKit(a)}a.ai&&(Object.assign(a.ai,{state:"move",path:null,target:null,lastSeen:null,lostT:99,goal:null,burst:0,pauseT:0,heardT:99,nade:null,nadeT:2+a.id%5*.3,sprayT:0,sprayAt:null,panicT:0,jamT:0,engT:0,backT:0}),a.ai.known.clear())}if(this.economy){let a=this.opts.winRounds,l=t>0&&e.n%t===0;for(let c=0;c<2;c++){let h=this.soldiers.filter(f=>f.team===c&&f.ai),u=h.reduce((f,p)=>f+p.money,0)/Math.max(1,h.length),d=l||n>=2||this.score[1-c]>=a-1;this.plan[c]=Rm(u,{firstOfHalf:i||e.swapped,mustSpend:d})}}this.events.push({type:"round",phase:"freeze",n:e.n,attackers:e.attackers,freeze:this.freezeTime,swapped:e.swapped})}setPrimary(e){if(this.economy||!Qt[e]||Qt[e].slot!==1)return;this.opts.primary=e;let t=this.player;t&&(this.round.phase==="freeze"||this.round.phase==="roam")&&(this._give(t,e),t.scoped=!1)}step(e,t){this.time+=e;let n=this.round;n.phase!=="roam"&&!this.over&&this._roundLogic(e);let i=n.phase==="freeze",s=n.phase==="live"||n.phase==="roam"||n.phase==="end";for(let o of this.soldiers){if(!o.alive){o.deadT+=e,o.blind>0&&(o.blind=Math.max(0,o.blind-e));continue}let a;o.isPlayer?a=t||{}:a=this._think(o,e),this._weaponTimers(o,e),o.isPlayer&&(a.yaw!==void 0&&(o.yaw=a.yaw,o.pitch=Bi(a.pitch,-1.5,1.5)),a.slot!==void 0&&a.slot!==null&&this._switch(o,a.slot),o.scoped=!!(a.scope&&o.weapons[o.wi].def.scope&&o.reloadT<=0&&o.switchT<=0)),(i||n.phase==="over")&&(a=Object.assign({},a,{mx:0,my:0,jump:!1,fire:!1,firePressed:!1})),this._move(o,a,e),this.nadesOn&&this._throwTick(o,s?a:T1,e),a.reload&&this._reload(o),a.fire&&s?this._tryFire(o,!!a.firePressed):a.fire||(o.shots=0)}this.grenades.length&&this._stepGrenades(e),this.smokes.length&&this._stepSmokes(e)}drainEvents(){let e=this.events;return this.events=[],e}_roundLogic(e){let t=this.round,n=this.arena;if(t.t-=e,t.phase==="freeze"){t.t<=0&&(t.phase="live",t.t=150,this.events.push({type:"round",phase:"live",n:t.n}));return}if(t.phase==="live"){t.live+=e;let i=[0,0],s=[],o=0,a=0;for(let c of this.soldiers)c.alive&&(i[c.team]++,(c.x-n.point[0])**2+(c.y-n.point[1])**2<n.pointRadius**2&&(c.team===t.attackers?(o++,s.push(c.id)):a++));o>0&&a===0?t.capture=Math.min(1,t.capture+e/12*(1+.25*(o-1))):o===0&&(t.capture=Math.max(0,t.capture-e/30)),t.capture>t.capturePeak&&(t.capturePeak=t.capture),t.contest=o>0&&a>0,t.onPoint=o,t.alive=i;let l=1-t.attackers;t.capture>=1?(t.cappers=s,this._endRound(t.attackers,"\u636E\u70B9\u88AB\u5360\u9886","capture")):i[t.attackers]===0?this._endRound(l,"\u8FDB\u653B\u65B9\u5168\u5458\u51FA\u5C40","attackers_out"):i[l]===0?this._endRound(t.attackers,"\u9632\u5B88\u65B9\u5168\u5458\u51FA\u5C40","defenders_out"):t.t<=0&&this._endRound(l,"\u65F6\u95F4\u5230\uFF0C\u636E\u70B9\u5B88\u4F4F\u4E86","time");return}t.phase==="end"&&t.t<=0&&(this.score[0]>=this.opts.winRounds||this.score[1]>=this.opts.winRounds?(t.phase="over",this.over=!0,this.events.push({type:"match",winner:this.score[0]>this.score[1]?0:1,score:this.score.slice()})):this._startRound())}_endRound(e,t,n){let i=this.round;if(i.phase="end",i.t=4.5,i.winner=e,i.reason=t,i.code=n,this.score[e]++,this.events.push({type:"round",phase:"end",n:i.n,winner:e,reason:t,score:this.score.slice(),code:n}),this.economy){let s=1-e,o=On;this.lossStreak[e]=0,this.lossStreak[s]++;let a=Am(this.lossStreak[s]);for(let l of this.soldiers)this._pay(l,l.team===e?o.win:a,l.team===e?"win":"loss");if(n==="capture")for(let l of i.cappers)this._pay(this.soldiers[l],o.capture,"capture");else if(e!==i.attackers&&i.capturePeak>=o.pressureAt)for(let l of this.soldiers)l.team===i.attackers&&this._pay(l,o.pressure,"pressure")}this.player&&this.events.push({type:"damage_report",n:i.n,id:this.player.id,rows:this.damageReport(this.player)})}_pay(e,t,n){let i=e.money;e.money=Bi(e.money+t,0,On.max),this.events.push({type:"money",id:e.id,amount:e.money-i,reason:n,text:Nm[n]||n,money:e.money})}buyBlocked(e){let t=this.round;return this.economy?!e||!e.alive?"\u5DF2\u51FA\u5C40\uFF0C\u4E0B\u4E00\u56DE\u5408\u624D\u80FD\u8D2D\u4E70":t.phase==="freeze"?"":t.phase!=="live"?"\u73B0\u5728\u4E0D\u80FD\u8D2D\u4E70":t.live>this.opts.buyTime?"\u8D2D\u4E70\u65F6\u95F4\u5DF2\u8FC7":Math.hypot(e.x-e.spawnX,e.y-e.spawnY)>this.opts.buyRadius?"\u5DF2\u79BB\u5F00\u51FA\u751F\u533A\uFF0C\u65E0\u6CD5\u8D2D\u4E70":"":"\u672C\u5C40\u672A\u5F00\u542F\u7ECF\u6D4E\u7CFB\u7EDF"}canBuy(e){return this.buyBlocked(e)===""}buyTimeLeft(e){if(!this.canBuy(e))return 0;let t=this.round;return t.phase==="freeze"?Math.max(0,t.t)+this.opts.buyTime:Math.max(0,this.opts.buyTime-t.live)}_primary(e){let t=e.weapons[0];return t&&t.def.slot===1?t:null}quote(e,t){let n=An[t],i=l=>({ok:!1,reason:l,price:n?Il(t,e?e.armor:0,e?e.helmet:!1):0,refund:0,item:n||null}),s=this.buyBlocked(e);if(!n)return i("\u6CA1\u6709\u8FD9\u4EF6\u88C5\u5907");if(s)return i(s);let o=0;if(n.kind==="weapon"){let l=this._primary(e);if(l&&l.def.id===t)return i("\u5DF2\u6301\u6709"+n.name);l&&e.bought&&e.bought.id===l.def.id&&l.mag===l.def.mag&&l.reserve===l.def.reserve&&(o=e.bought.price)}else if(n.kind==="grenade"){if(e.nades[t]>=gi[t])return i(n.name+"\u6700\u591A\u643A\u5E26 "+gi[t]+" \u679A");if(e.nades.smoke+e.nades.flash+e.nades.frag>=gi.total)return i("\u6295\u63B7\u7269\u6700\u591A\u643A\u5E26 "+gi.total+" \u679A")}let a=Il(t,e.armor,e.helmet);return n.kind==="armor"&&a<=0?i(t==="vest"?"\u62A4\u7532\u5B8C\u597D\uFF0C\u65E0\u9700\u66F4\u6362":"\u62A4\u7532\u548C\u5934\u76D4\u5B8C\u597D\uFF0C\u65E0\u9700\u66F4\u6362"):a-o>e.money?{ok:!1,reason:"\u8D44\u91D1\u4E0D\u8DB3\uFF0C\u8FD8\u5DEE \xA5"+(a-o-e.money),price:a,refund:o,item:n}:{ok:!0,reason:"",price:a,refund:o,item:n}}buy(e,t){let n=this.quote(e,t);if(!n.ok)return{ok:!1,reason:n.reason};let i=n.item;if(e.money+=n.refund-n.price,i.kind==="weapon"){let s=e.weapons.find(a=>a.def.slot===2),o=Qt[t];e.weapons=[{def:o,mag:o.mag,reserve:o.reserve},s],e.wi=0,e.reloadT=0,e.scoped=!1,e.spray=0,e.shots=0,e.bought={id:t,price:n.price}}else i.kind==="armor"?(e.armor=Yn.full,t==="vest_helmet"&&(e.helmet=!0)):e.nades[t]++;return this.events.push({type:"buy",id:e.id,item:t,kind:i.kind,name:i.name,price:n.price,refund:n.refund,money:e.money,x:e.x,y:e.y,z:e.z}),{ok:!0,price:n.price,refund:n.refund,money:e.money}}shopFor(e){let t=e&&this._primary(e);return zu.map(n=>{let i=this.quote(e,n.id),s=e?n.kind==="weapon"?t&&t.def.id===n.id?1:0:n.kind==="grenade"?e.nades[n.id]:n.id==="vest"?e.armor>=Yn.full?1:0:e.armor>=Yn.full&&e.helmet?1:0:0;return Object.assign({},n,{price:i.price,ok:i.ok,reason:i.reason,owned:s})})}_botBuy(e){if(!this.canBuy(e))return;let t={snipers:0,shotguns:0,smokes:0};for(let s of this.soldiers){if(s===e||s.team!==e.team)continue;let o=this._primary(s);o&&o.def.id==="sniper"&&t.snipers++,o&&o.def.id==="shotgun"&&t.shotguns++,t.smokes+=s.nades.smoke}let n=this._primary(e),i=Cm({money:e.money,primary:n?n.def.id:null,armor:e.armor,helmet:e.helmet,nades:e.nades,skill:e.ai.skill,plan:this.plan[e.team],team:t,rand:this.rand});for(let s of i)this.buy(e,s)}_move(e,t,n){let i=this.world,s=e.weapons[e.wi].def;if(e.isPlayer&&t.noclip){let S=(t.walk?60:18)*n,P=Math.cos(e.yaw),I=Math.sin(e.yaw),D=Math.cos(e.pitch);e.x+=(P*D*(t.my||0)+I*(t.mx||0))*S,e.y+=(I*D*(t.my||0)-P*(t.mx||0))*S,e.z=Math.max(0,e.z+(Math.sin(e.pitch)*(t.my||0)+(t.jump?1:0)-(t.crouch?1:0))*S),e.x=Bi(e.x,i.x0+2,i.x1-2),e.y=Bi(e.y,i.y0+2,i.y1-2),e.vx=e.vy=e.vz=0,e.onGround=!1,e.eye=Dl,e.speedFrac=0;return}e.crouch=!!t.crouch,e.eye+=((e.crouch?y1:Dl)-e.eye)*Math.min(1,n*12);let o=t.mx||0,a=t.my||0,l=Math.hypot(o,a);l>1&&(o/=l,a/=l);let c=Math.cos(e.yaw),h=Math.sin(e.yaw),u=c*a+h*o,d=h*a-c*o;t.wx!==void 0&&(u=t.wx,d=t.wy);let f=s.speed*(e.crouch?.42:t.walk?.52:1)*(e.scoped?.55:1);e.tagT>0&&(f*=1-e.tagSlow*(e.tagT/Pl));let p=e.onGround?55:6,x=u*f,g=d*f,m=x-e.vx,y=g-e.vy,_=Math.hypot(m,y);if(_>1e-6){let S=Math.min(_,p*n*(e.onGround||Math.hypot(u,d)>.01?1:0));e.vx+=m/_*S,e.vy+=y/_*S}t.jump&&e.onGround&&!e.crouch&&(e.vz=M1,e.onGround=!1,this.events.push({type:"jump",id:e.id}));let v=e.x,w=e.y;[e.x,e.y]=i.move(e.x,e.y,e.vx*n,e.vy*n,Gu);let b=(e.x-v)/n,T=(e.y-w)/n;if(Math.hypot(b,T)<Math.hypot(e.vx,e.vy)&&(e.vx=b,e.vy=T),this.opts.mode==="match"){let S=this.arena,P=e.x-S.center[0],I=e.y-S.center[1],D=Math.hypot(P,I);D>S.radius&&(e.x=S.center[0]+P/D*S.radius,e.y=S.center[1]+I/D*S.radius,e.isPlayer&&this.events.push({type:"boundary"}))}let E=i.groundHeight(e.x,e.y);e.onGround?(e.z+=(E-e.z)*Math.min(1,n*18),Math.abs(E-e.z)<.005&&(e.z=E)):(e.vz-=_1*n,e.z+=e.vz*n,e.z<=E&&(e.z=E,e.vz=0,e.onGround=!0,e.landT=ku,this.events.push({type:"land",id:e.id})));let M=Math.hypot(e.vx,e.vy);e.speedFrac=M/s.speed,e.onGround&&M>1.2&&(e.stepAcc+=M*n,e.stepAcc>(e.crouch||t.walk?99:2.1)&&(e.stepAcc=0,this.events.push({type:"step",id:e.id,x:e.x,y:e.y})))}_weaponTimers(e,t){e.fireCd=Math.max(0,e.fireCd-t),e.switchT=Math.max(0,e.switchT-t),e.sinceShot+=t,e.blind>0&&(e.blind=Math.max(0,e.blind-t)),e.tagT>0&&(e.tagT=Math.max(0,e.tagT-t)),e.landT>0&&(e.landT=Math.max(0,e.landT-t));let n=e.weapons[e.wi];if(e.reloadT>0&&(e.reloadT-=t,e.reloadT<=0)){let i=Math.min(n.def.mag-n.mag,n.reserve);n.mag+=i,n.reserve-=i,this.events.push({type:"reloaded",id:e.id})}if(e.sinceShot>(n.def.auto?Math.max(.09,60/n.def.rpm+.035):.09)){let i=Math.exp(-n.def.recover*t);e.recoilP*=i,e.recoilY*=i,e.spray>0&&(e.spray=Math.max(0,e.spray-(6+5*e.spray)*t)),e.sinceShot>.35&&(e.shots=0)}}_switch(e,t){let n=e.weapons.findIndex(i=>i.def.slot===t);n<0||n===e.wi||(e.wi=n,e.reloadT=0,e.switchT=.45,e.fireCd=Math.max(e.fireCd,.45),e.scoped=!1,e.shots=0,e.spray=0,this.events.push({type:"switch",id:e.id,weapon:e.weapons[n].def.id}))}_reload(e){let t=e.weapons[e.wi];e.reloadT>0||t.mag>=t.def.mag||t.reserve<=0||e.throwT>0||(e.reloadT=t.def.reload,e.scoped=!1,this.events.push({type:"reload",id:e.id,weapon:t.def.id}))}_tryFire(e,t){let n=e.weapons[e.wi],i=n.def;if(e.fireCd>0||e.reloadT>0||e.switchT>0||e.throwT>0||!i.auto&&e.isPlayer&&!t)return;if(n.mag<=0){n.reserve>0?this._reload(e):t&&this.events.push({type:"empty",id:e.id});return}n.mag--,e.fireCd=60/i.rpm,e.sinceShot=0,e.lastShotT=this.time;let s=(e.scoped&&i.scoped!==void 0?i.scoped:i.spread)+Math.min(1.2,e.speedFrac)*i.moveSpread;e.onGround?e.landT>0&&(s+=wm*(e.landT/ku)):s+=.07,e.crouch&&(s*=i.crouch),s+=Math.min(e.shots,12)*i.spread*.12;let o=e.x,a=e.y,l=e.z+e.eye,c=e.yaw+e.recoilY,h=e.pitch+e.recoilP,u=null;for(let p=0;p<i.pellets;p++){let x=c+this.gauss()*s,g=h+this.gauss()*s,m=Math.cos(g),y=this._hitscan(e,o,a,l,m*Math.cos(x),m*Math.sin(x),Math.sin(g),i);(p===0||y.victim&&!u.victim)&&(u=y)}this.events.push({type:"shot",id:e.id,weapon:i.id,ox:o,oy:a,oz:l,hx:u.x,hy:u.y,hz:u.z,nx:u.nx,ny:u.ny,nz:u.nz,kind:u.kind}),e.shots++;let d=e.crouch?.8:1,f=Tm(i.id,Math.floor(e.spray));f?(e.recoilP=Math.min(i.maxUp,e.recoilP+f[1]*d*(.9+.2*this.rand())),e.recoilY+=(f[0]+i.side*.18*(this.rand()*2-1))*d):(e.recoilP=Math.min(i.maxUp,e.recoilP+i.up*d*(.75+.5*this.rand())),e.recoilY+=i.side*d*(this.rand()-.5)*2),e.spray=Math.floor(e.spray)+1;for(let p of this.soldiers)p.ai&&p.alive&&p.team!==e.team&&(p.x-e.x)**2+(p.y-e.y)**2<70*70&&(p.ai.heard=[e.x,e.y],p.ai.heardT=0);n.mag===0&&n.reserve>0&&!e.isPlayer&&this._reload(e)}_hitscan(e,t,n,i,s,o,a,l){let c=this.world.raycast(t,n,i,s,o,a,l.range),h=c?c.t:l.range,u=null,d="";for(let g of this.soldiers){if(!g.alive||g.team===e.team)continue;let m=this._rayVsSoldier(g,t,n,i,s,o,a,h);m&&(h=m.t,u=g,d=m.zone)}let f=t+s*h,p=n+o*h,x=i+a*h;if(u){let[g,m,y]=l.falloff,_=h<=g?1:h>=m?y:1-(1-y)*(h-g)/(m-g),v=l.dmg*_*(d==="head"?l.head:d==="leg"?l.leg:1);return this._damage(u,e,v,d,l.id,s,o),{x:f,y:p,z:x,nx:-s,ny:-o,nz:0,kind:"soldier",victim:u}}return c?{x:f,y:p,z:x,nx:c.nx,ny:c.ny,nz:c.nz,kind:c.kind}:{x:f,y:p,z:x,nx:0,ny:0,nz:0,kind:"none"}}_rayVsSoldier(e,t,n,i,s,o,a,l){let c=e.z+(e.crouch?1.1:1.63),h=t-e.x,u=n-e.y,d=null;{let p=i-c,x=h*s+u*o+p*a,g=h*h+u*u+p*p-.135*.135,m=x*x-g;if(m>=0){let y=-x-Math.sqrt(m);y>0&&y<l&&(d={t:y,zone:"head"},l=y)}}let f=s*s+o*o;if(f>1e-9){let p=e.crouch?[[.5,1,.27,"body"],[0,.5,.25,"leg"]]:[[.82,1.5,.27,"body"],[0,.82,.2,"leg"]];for(let[x,g,m,y]of p){let _=h*s+u*o,v=h*h+u*u-m*m,w=_*_-f*v;if(w<0)continue;let b=Math.sqrt(w),T=(-_-b)/f,E=-_/f;if(T<=0||T>=l)continue;let M=i+a*E-e.z,S=i+a*T-e.z;(M>=x&&M<=g||S>=x&&S<=g)&&(d={t:T,zone:y},l=T)}}return d}_damage(e,t,n,i,s,o,a){let l=Qt[s]||Ot[s]||{},c=n,h=0;if(e.armor>0||e.helmet){let f=Em(e.armor,e.helmet,n,i,l.pen!==void 0?l.pen:1);c=f.hp,h=f.absorbed,h>0&&(e.armor=Math.max(0,e.armor-f.wear),e.armor<.5&&(e.armor=0),this.events.push({type:"armor_hit",id:e.id,by:t.id,zone:i,absorbed:h,armor:e.armor,helmet:f.helmet,weapon:s,x:e.x,y:e.y,z:e.z+(i==="head"?e.crouch?1.1:1.63:e.crouch?.75:1.2)}))}let u=Math.min(c,Math.max(0,e.hp));e.hp-=c,e.lastHurtBy=t.id;let d=t.team!==e.team;if(d){t.damage+=u;let f=t.id*100+e.id,p=this._dmg.get(f);p?(p.dmg+=u,p.hits++):this._dmg.set(f,{dmg:u,hits:1})}if(this.opts.tagging&&l.tag){let f=e.tagT>0?e.tagSlow*(e.tagT/Pl):0;e.tagSlow=Math.min(Sm,f+l.tag*(h>0?Yn.tag:1)),e.tagT=Pl}if(this.events.push({type:"hurt",id:e.id,by:t.id,dmg:c,zone:i,dx:o,dy:a,weapon:s,absorbed:h,armor:e.armor}),e.ai&&e.alive&&t!==e&&(e.ai.heard=[t.x,t.y],e.ai.heardT=0),e.hp<=0&&e.alive){e.alive=!1,e.hp=0,e.deaths++,e.deadT=0,e.scoped=!1,e.throwT=0;let f=t===e,p=!f&&!d;d&&(t.kills++,i==="head"&&t.headshots++),this._killer.set(e.id,t.id);let x=null,g=null;if(d){let y=b1;for(let _ of this.soldiers){if(_===t||_.team!==t.team)continue;let v=this._dmg.get(_.id*100+e.id);v&&v.dmg>=y&&(y=v.dmg,x=_.id,g="damage")}x===null&&e.blind>Or&&e.blindBy>=0&&e.blindBy!==t.id&&this.soldiers[e.blindBy].team===t.team&&(x=e.blindBy,g="flash"),x!==null&&this.soldiers[x].assists++}let m=!!Qt[s];this.events.push({type:"kill",victim:e.id,killer:t.id,weapon:s,head:i==="head",through_smoke:m&&this.smokeBlocked(t.x,t.y,t.z+t.eye,e.x,e.y,e.z+(e.crouch?.75:1.2)),blind:t.blind>Or,victim_blind:e.blind>Or,assist:x,assist_kind:g,self:f,team_kill:p,x:e.x,y:e.y,z:e.z,dist:Math.hypot(t.x-e.x,t.y-e.y)}),this.economy&&(d?this._pay(t,On.kill[s]||300,"kill"):p&&this._pay(t,On.teamKill,"team_kill"))}return c}_throwTick(e,t,n){let i=t.throw||null;i&&i!==e.throwHeld&&e.throwT<=0&&Ot[i]&&e.nades[i]>0&&(e.throwT=nn.windup,e.throwKind=i,e.throwSoft=!!t.throwSoft,e.reloadT=0,e.scoped=!1,this.events.push({type:"throw_start",id:e.id,kind:i,soft:e.throwSoft,x:e.x,y:e.y,z:e.z+e.eye})),e.throwHeld=i,e.throwT>0&&(e.scoped=!1,e.throwT-=n,e.throwT<=0&&(e.throwT=0,this._release(e)))}_release(e){let t=e.throwKind;if(!(e.nades[t]>0))return;this.opts.mode!=="roam"&&e.nades[t]--;let[n,i,s]=Bu(e.yaw,e.pitch,e.throwSoft),o=nn.inherit,a={id:++this._gid,kind:t,x:e.x,y:e.y,z:e.z+e.eye,vx:n+e.vx*o,vy:i+e.vy*o,vz:s+(e.onGround?0:e.vz*o),t:0,owner:e.id,team:e.team,soft:e.throwSoft,rolling:!1,rest:!1,restT:0,bounces:0};this.grenades.push(a),e.fireCd=Math.max(e.fireCd,nn.recover),this.teamUtil[e.team][t]=this.time,this.events.push({type:"throw",id:e.id,gid:a.id,kind:t,soft:a.soft,x:a.x,y:a.y,z:a.z,vx:a.vx,vy:a.vy,vz:a.vz})}_stepGrenades(e){let t=this.grenades;for(let n=0;n<t.length;n++){let i=t[n],s=Ot[i.kind];Hu(this.world,i,e,this._onBounce),i.t+=e,i.kind==="smoke"?(i.rest&&(i.restT+=e),(i.t>=s.maxFuse||i.rest&&i.t>=s.minFuse&&i.restT>=s.restDelay)&&(i.done=!0,this._deploySmoke(i))):i.t>=s.fuse&&(i.done=!0,i.kind==="frag"?this._explode(i):this._flash(i))}for(let n=t.length-1;n>=0;n--)t[n].done&&t.splice(n,1)}_deploySmoke(e){let t=Ot.smoke,n={id:++this._sid,x:e.x,y:e.y,z:e.z-nn.radius,r:t.radius,t:0,life:t.life,k:0,rad:0,owner:e.owner,team:e.team};this.smokes.push(n),this.events.push({type:"smoke_start",sid:n.id,gid:e.id,id:e.owner,x:n.x,y:n.y,z:n.z,r:n.r,life:n.life})}_stepSmokes(e){let t=Ot.smoke,n=this.smokes;for(let i=n.length-1;i>=0;i--){let s=n[i];if(s.t+=e,s.t>=s.life){n.splice(i,1),this.events.push({type:"smoke_end",sid:s.id,x:s.x,y:s.y,z:s.z});continue}let o=Math.min(1,s.t/t.grow),a=s.life-s.t;s.k=o*Math.min(1,a/t.fade),s.rad=a>t.fade*.5?s.r*o*t.block:0}}_explode(e){let t=Ot.frag,n=this.world,i=this.soldiers[e.owner],s=e.x,o=e.y,a=e.z+.3,l=[];for(let c of this.soldiers){if(!c.alive||c.team===e.team&&c!==i&&!this.opts.friendlyFire)continue;let h=c.z+(c.crouch?.6:1),u=c.x-s,d=c.y-o,f=Math.hypot(u,d,h-a),p=Im(f);if(p<=0)continue;let x=0;for(let _ of c.crouch?[.25,.6,1]:[.25,1,1.55])n.los(s,o,a,c.x,c.y,c.z+_)&&x++;let g=p*t.cover[x];if(g<1)continue;let m=Math.hypot(u,d)||1,y=this._damage(c,i,g,"body","frag",u/m,d/m);l.push({id:c.id,dmg:y,eliminated:!c.alive})}this.events.push({type:"explode",gid:e.id,kind:"frag",id:e.owner,x:e.x,y:e.y,z:e.z,radius:t.radius,hits:l})}_flash(e){let t=this.world,n=e.x,i=e.y,s=e.z+.25,o=[];for(let a of this.soldiers){if(!a.alive)continue;let l=a.x,c=a.y,h=a.z+a.eye,u=n-l,d=i-c,f=s-h,p=Math.hypot(u,d,f);if(p>=Ot.flash.range)continue;let x=Math.cos(a.pitch),g=p<.001?1:(u*x*Math.cos(a.yaw)+d*x*Math.sin(a.yaw)+f*Math.sin(a.pitch))/p,m=Vu(p,g);m<=0||!t.los(l,c,h,n,i,s)||(m>a.blind&&(a.blind=m,a.blindBy=e.owner),o.push({id:a.id,t:m,team:a.team}),a.ai&&m>Or&&(a.ai.target&&(a.ai.panicT=this.rand()<.4?.3+this.rand()*.5:0,a.ai.target=null),a.scoped=!1))}this.events.push({type:"flash",gid:e.id,id:e.owner,x:e.x,y:e.y,z:e.z,blinded:o})}smokeBlocked(e,t,n,i,s,o){for(let a of this.smokes)if(Dm(a,e,t,n,i,s,o))return!0;return!1}canSee(e,t){let n=e.z+e.eye,i=t.z+(t.crouch?.9:1.4);return this.world.los(e.x,e.y,n,t.x,t.y,i)&&!this.smokeBlocked(e.x,e.y,n,t.x,t.y,i)}blindAmount(e){return Bi(e.blind/Ot.flash.fadeTime,0,1)}_botTrigger(e,t,n,i){let s=e.ai;n.auto?(s.burst<=0&&s.pauseT<=0&&(s.burst=Math.floor(3+this.rand()*(i<15?9:4))),s.burst>0&&e.fireCd<=0?(t.fire=!0,s.burst--,s.burst===0&&(s.pauseT=.2+this.rand()*.45+i/250)):s.burst>0&&(t.fire=!0)):s.pauseT<=0&&e.fireCd<=0&&(t.fire=!0,t.firePressed=!0,s.pauseT=60/n.rpm+(n.id==="pistol"?.12+this.rand()*.2:.05))}_botNadePlan(e){let t=e.ai,n=this.round,i=this.arena,s=e.nades,o=this.teamUtil[e.team],a=this.time,l=this.world,c=e.x,h=e.y,u=e.z+e.eye,d=t.target,f=d?Math.hypot(d.x-c,d.y-h):1/0,p=i.point[0],x=i.point[1],g=Math.hypot(p-c,x-h),m=e.team===n.attackers||n.capture>.15,y=null,_=0,v=0,w=3.5;if(s.frag>0&&e.team!==n.attackers&&n.capture>.05&&n.onPoint>0&&g>10&&g<32&&f>15&&a-o.frag>3){y="frag",_=p,v=x;for(let[E,M]of t.known)if(a-M[2]<2&&this.soldiers[E].alive&&Math.hypot(M[0]-p,M[1]-x)<i.pointRadius){_=M[0],v=M[1];break}}if(!y&&f>20&&(s.frag>0||s.flash>0)){let E=null,M=35,S=!1,P=0;for(let[I,D]of t.known){let k=a-D[2],W=Math.hypot(D[0]-c,D[1]-h);k>.5&&k<(s.frag>0?7:4)&&W>8&&W<M&&this.soldiers[I].alive&&(E=D,M=W,S=!0,P=k)}if(!E&&!d&&t.heard&&t.heardT<2.5&&(E=t.heard,M=Math.hypot(E[0]-c,E[1]-h)),E&&M>8&&M<34){let I=l.groundHeight(E[0],E[1])+1.2,D=!l.los(c,h,u,E[0],E[1],I)||this.smokeBlocked(c,h,u,E[0],E[1],I),k=this.rand();s.frag>0&&M>10&&a-o.frag>3&&(S||D)&&(k<.6||!(s.flash>0)||!D)?y="frag":s.flash>0&&D&&P<4&&M<28&&a-o.flash>4&&(y="flash",w=6),_=E[0],v=E[1]}}if(!y&&s.frag>0&&d&&f>12&&f<34&&a-o.frag>3){for(let[E,M]of t.known)if(!(E===d.id||a-M[2]>1||!this.soldiers[E].alive||Math.hypot(M[0]-d.x,M[1]-d.y)>6)){y="frag",_=(M[0]+d.x)/2,v=(M[1]+d.y)/2;break}!y&&t.engT>1&&Math.hypot(d.vx,d.vy)<1.5&&(y="frag",_=d.x,v=d.y)}if(!y&&m&&s.smoke>0&&g>16&&a-o.smoke>10&&(f>28&&f<90||!d&&t.heard&&t.heardT<3)){if(g<38){let M=e.team===0?i.spawnB[0]:i.spawnA[0],S=M[0]-p,P=M[1]-x,I=Math.hypot(S,P)||1;_=p+S/I*3,v=x+P/I*3}else{let M=d?d.x:t.heard[0],S=d?d.y:t.heard[1],P=Math.hypot(M-c,S-h)||1,I=Math.min(30,P*.55);_=c+(M-c)/P*I,v=h+(S-h)/P*I}this.smokes.some(M=>Math.hypot(M.x-_,M.y-v)<10)||this.grenades.some(M=>M.kind==="smoke"&&M.team===e.team)||(y="smoke",w=6)}if(!y&&s.flash>0&&a-o.flash>6&&(d&&f>14&&f<36?(y="flash",_=c+(d.x-c)*.8,v=h+(d.y-h)*.8,w=5):!d&&m&&g>14&&g<30&&(y="flash",_=p,v=x,w=6)),!y||(t.nadeT=2.5+this.rand()*2.5,this.rand()>.15+.6*t.skill))return null;let b=Lm(l,c,h,u,_,v,l.groundHeight(_,v)+nn.radius,y);if(!b||b.miss>w)return null;if(y==="frag"){let E=Ot.frag.radius+1;for(let M of this.soldiers)if(M.alive&&M.team===e.team&&Math.hypot(M.x-b.x,M.y-b.y)<E)return null}else if(y==="flash"){let E=b.z+.25;for(let M of this.soldiers){if(!M.alive||M.team!==e.team)continue;if(Math.hypot(b.x-M.x,b.y-M.y,E-(M.z+M.eye))<8)return null;if(M.ai)continue;let S=b.x-M.x,P=b.y-M.y,I=E-(M.z+M.eye),D=Math.hypot(S,P,I),k=Math.cos(M.pitch),W=D<.001?1:(S*k*Math.cos(M.yaw)+P*k*Math.sin(M.yaw)+I*Math.sin(M.pitch))/D;if(Vu(D,W)>.8&&l.los(M.x,M.y,M.z+M.eye,b.x,b.y,E))return null}}o[y]=a;let T=.025*(1.3-t.skill);return{kind:y,yaw:b.yaw+this.gauss()*T,pitch:b.pitch+this.gauss()*T,soft:b.soft,x:b.x,y:b.y,z:b.z,t:0,thrown:!1}}_turn(e,t,n,i){let s=(5+7*e.ai.skill)*i,o=Oo(t,e.yaw);e.yaw+=Bi(o,-s,s),e.pitch+=Bi(n-e.pitch,-s,s)}_flashOut(e){for(let t of this.grenades)if(!(t.kind!=="flash"||t.team!==e.team||t.t<Ot.flash.fuse-.45)&&!(Math.hypot(t.x-e.x,t.y-e.y)>Ot.flash.range))return[Math.atan2(e.y-t.y,e.x-t.x),t.z>e.z+4?-.4:0];return null}_botUtility(e){let t=e.ai,n=e.nades;!this.nadesOn||t.nadeT>0||t.nade||e.throwT>0||n.smoke+n.flash+n.frag<=0||(t.nadeT=.4+this.rand()*.3,t.nade=this._botNadePlan(e))}_think(e,t){let n=e.ai,i=this.world,s=this.round,o=this.arena,a={mx:0,my:0,wx:0,wy:0,jump:!1,crouch:!1,walk:!1,fire:!1,firePressed:!1,reload:!1,throw:null,throwSoft:!1};if(this.economy&&!n.bought&&(s.phase==="freeze"||s.phase==="live")&&(n.buyT-=t,(n.buyT<=0||s.phase==="live")&&(n.bought=!0,this._botBuy(e))),s.phase!=="live"){let p=s.phase==="end"&&this.grenades.length&&!(e.blind>Or)?this._flashOut(e):null;return p&&this._turn(e,p[0],p[1],t),a}n.thinkT-=t,n.lostT+=t,n.heardT+=t,n.reactT-=t,n.pauseT-=t,n.strafeT-=t,n.repathT-=t,n.errT-=t,n.nadeT-=t,n.engT+=t,n.backT-=t;let l=e.weapons[e.wi],c=l.def,h=e.blind>Or;if(n.thinkT<=0){n.thinkT=.11+this.rand()*.05;let p=null,x=1/0,g=null,m=70+90*n.skill;if(!h)for(let y of this.soldiers){if(!y.alive||y.team===e.team)continue;let _=y.x-e.x,v=y.y-e.y,w=Math.hypot(_,v);if(w>m||!(Math.abs(Oo(Math.atan2(v,_),e.yaw))<1.15||w<7||this.time-y.lastShotT<.6&&w<60||n.target===y))continue;let E=y.z+(y.crouch?.9:1.4);if(i.los(e.x,e.y,e.z+e.eye,y.x,y.y,E)){if(this.smokes.length&&this.smokeBlocked(e.x,e.y,e.z+e.eye,y.x,y.y,E)){n.target===y&&(g=y);continue}this.nadesOn&&n.known.set(y.id,[y.x,y.y,this.time]),w<x&&(x=w,p=y)}}p?(n.target!==p&&(n.reactT=(.55-.4*n.skill)*(.7+.6*this.rand())+Math.min(.25,x/400),n.engT=0),n.target=p,n.lastSeen=[p.x,p.y],n.lostT=0):n.target&&(g&&n.skill>.3&&(n.sprayT=.4+n.skill,n.sprayAt=[g.x,g.y,g.z+(g.crouch?.75:1.15)]),n.target=null)}n.target&&!n.target.alive&&(n.target=null,n.lastSeen=null),h&&n.target&&(n.target=null),n.nade&&e.throwT<=0&&(h||!n.nade.thrown&&n.target&&Math.hypot(n.target.x-e.x,n.target.y-e.y)<15)&&(n.nade=null);let u=null,d=0;if(n.nade){let p=n.nade;p.t+=t,u=p.yaw,d=p.pitch,e.scoped=!1,p.thrown?e.throwT<=0&&e.throwHeld===null&&(n.nade=null,n.nadeT=5+this.rand()*4):Math.abs(Oo(p.yaw,e.yaw))<.03&&Math.abs(p.pitch-e.pitch)<.03&&e.switchT<=0&&e.throwT<=0?(a.throw=p.kind,a.throwSoft=p.soft,p.thrown=!0):p.t>2.5&&(n.nade=null),n.path=null}else if(n.target){let p=n.target,x=p.x-e.x,g=p.y-e.y,m=Math.hypot(x,g);if(n.sprayT=0,n.errT<=0){n.errT=.25+this.rand()*.3;let M=(1-n.skill)*.03+.004+Math.min(.012,Math.hypot(p.vx,p.vy)*.0022*(1.2-n.skill));n.errY=this.gauss()*M,n.errP=this.gauss()*M*.7}let y=p.z+(p.crouch?.75:n.skill>.75?1.45:1.15);u=Math.atan2(g,x)+n.errY-e.recoilY*(.2+.7*n.skill),d=Math.atan2(y-(e.z+e.eye),m)+n.errP-e.recoilP*(.35+.6*n.skill);let[_,v]=c.botRange;n.strafeT<=0&&(n.strafeT=.5+this.rand()*.9,n.strafe=this.rand()<.35?0:this.rand()<.5?-1:1,n.wantCrouch=m>18&&this.rand()<.3),n.jamT>.5&&n.strafeT<.4&&(n.strafe=n.strafe?-n.strafe:this.rand()<.5?-1:1,n.strafeT=.8+this.rand()*.6),n.jamT>1.2&&n.backT<=0&&(n.backT=.5+this.rand()*.4);let w=x/(m||1),b=g/(m||1),T=n.backT>0?-.8:m>v?1:m<_?-.8:0;a.wx=w*T+-b*n.strafe*.8,a.wy=b*T+w*n.strafe*.8,a.crouch=n.wantCrouch&&T===0,a.walk=T===0&&c.id==="sniper",e.scoped=!!c.scope&&m>10&&e.throwT<=0;let E=Math.abs(Oo(u,e.yaw))+Math.abs(d-e.pitch);if(l.mag<=0){let M=e.weapons[1-e.wi];M&&M.mag>0&&e.reloadT<=0&&e.switchT<=0&&(l.reserve<=0||m<14&&n.skill>.45&&c.slot===1)?this._switch(e,M.def.slot):a.reload=!0}else n.reactT<=0&&E<.06+.5/Math.max(m,4)&&m<c.range*.6&&this._botTrigger(e,a,c,m);n.path=null,m>15&&this._botUtility(e)}else if(e.scoped=!1,h){let p=n.lastSeen||(n.heardT<4?n.heard:null);if(p){let x=e.x-p[0],g=e.y-p[1],m=Math.hypot(x,g)||1;a.wx=x/m*.7,a.wy=g/m*.7}a.walk=!0,n.panicT>0&&(n.panicT-=t,l.mag>0&&(a.fire=!0)),n.path=null,n.sprayT=0}else if(n.sprayT>0&&n.sprayAt){n.sprayT-=t;let p=n.sprayAt[0]-e.x,x=n.sprayAt[1]-e.y,g=Math.hypot(p,x);u=Math.atan2(x,p)+n.errY*2-e.recoilY*(.2+.7*n.skill),d=Math.atan2(n.sprayAt[2]-(e.z+e.eye),g)+n.errP*2-e.recoilP*(.35+.6*n.skill);let m=Math.abs(Oo(u,e.yaw))+Math.abs(d-e.pitch);l.mag>0&&c.id!=="sniper"&&m<.08&&g<c.range*.6&&this._botTrigger(e,a,c,g),(n.sprayT<=0||l.mag<=0)&&(n.sprayT=0,n.sprayAt=null)}else{c.slot===2&&e.weapons.length>1&&e.switchT<=0&&n.lostT>1.5&&e.weapons[0].mag+e.weapons[0].reserve>0&&this._switch(e,1);let p=null,x=!1;if(n.lastSeen&&n.lostT<5?(p=n.lastSeen,x=!0):n.heard&&n.heardT<3&&Math.hypot(n.heard[0]-e.x,n.heard[1]-e.y)<45&&(p=null,u=Math.atan2(n.heard[1]-e.y,n.heard[0]-e.x)),!p){if(!n.objective||n.objRound!==s.n){n.objRound=s.n;let m=e.team===s.attackers,y=this.rand()*Math.PI*2,_=m?this.rand()*o.pointRadius*.7:6+this.rand()*22,v=o.point[0]+Math.cos(y)*_,w=o.point[1]+Math.sin(y)*_;[v,w]=i.resolve(v,w,Gu+.2),n.objective=[v,w],n.holdT=m?0:3+this.rand()*6}p=n.objective,e.team!==s.attackers&&s.capture>.15&&(p=o.point)}let g=Math.hypot(p[0]-e.x,p[1]-e.y);if(g>1.6){if(!n.path||n.repathT<=0||!n.goal||Math.hypot(n.goal[0]-p[0],n.goal[1]-p[1])>6)for(n.goal=p.slice(),n.repathT=4+this.rand()*3,n.path=g<28&&i.los(e.x,e.y,.6,p[0],p[1],.6)?[p]:this.graph.route(e.x,e.y,p[0],p[1]),n.pi=0;n.pi<n.path.length-1&&Math.hypot(n.path[n.pi][0]-e.x,n.path[n.pi][1]-e.y)<4;)n.pi++;let m=n.path[Math.min(n.pi,n.path.length-1)];for(;n.pi<n.path.length-1&&Math.hypot(m[0]-e.x,m[1]-e.y)<2.2;)m=n.path[++n.pi];let y=m[0]-e.x,_=m[1]-e.y,v=Math.hypot(y,_)||1;if(a.wx=y/v,a.wy=_/v,u===null&&(u=Math.atan2(_,y)),a.walk=!x&&g<14&&e.team!==s.attackers,n.stuckT+=t,n.stuckT>1&&(Math.hypot(e.x-n.sx,e.y-n.sy)<.5&&(n.repathT=0,n.dodge=.6,n.dodgeDir=this.rand()<.5?-1:1),n.stuckT=0,n.sx=e.x,n.sy=e.y),n.dodge>0){n.dodge-=t;let w=-a.wy*n.dodgeDir,b=a.wx*n.dodgeDir;a.wx=a.wx*.3+w,a.wy=a.wy*.3+b}}else{if(n.scanT-=t,n.scanT<=0){n.scanT=1.2+this.rand()*2.5;let m=e.team===0?o.spawnB[0]:o.spawnA[0],y=x?e.yaw:Math.atan2(m[1]-e.y,m[0]-e.x);n.lookYaw=y+(this.rand()-.5)*2.2,x&&(n.lastSeen=null)}u===null&&(u=n.lookYaw),a.crouch=e.team!==s.attackers&&n.skill>.4}l.mag<c.mag*.4&&l.reserve>0&&n.lostT>2.5&&(a.reload=!0),this._botUtility(e)}if(this.grenades.length&&!h&&e.throwT<=0&&!(n.nade&&n.nade.thrown)){let p=this._flashOut(e);p&&(u=p[0],d=p[1])}if(this.grenades.length&&(a.wx||a.wy))for(let p of this.grenades){if(p.kind!=="frag"||p.team!==e.team)continue;let x=p.x-e.x,g=p.y-e.y,m=Math.hypot(x,g),y=Ot.frag.radius+1;if(m<y||m>y+4)continue;let _=x/m,v=g/m,w=a.wx*_+a.wy*v;w>0&&(a.wx-=w*_,a.wy-=w*v)}if(this.grenades.length&&n.skill>.3&&!h)for(let p of this.grenades){if(p.kind!=="frag"||p.team===e.team&&p.owner!==e.id&&!this.opts.friendlyFire||p.t<Ot.frag.fuse-(.3+.8*n.skill))continue;let x=e.x-p.x,g=e.y-p.y,m=x*x+g*g;if(m<90&&m>1e-4&&i.los(e.x,e.y,e.z+e.eye,p.x,p.y,p.z+.2)){let y=Math.sqrt(m);a.wx=x/y,a.wy=g/y,a.crouch=!1,a.walk=!1;break}}for(let p of this.soldiers){if(p===e||!p.alive||p.team!==e.team)continue;let x=e.x-p.x,g=e.y-p.y,m=x*x+g*g;if(m<1.4&&m>1e-6){let y=Math.sqrt(m);a.wx+=x/y*.6,a.wy+=g/y*.6}}let f=Math.hypot(a.wx,a.wy);return f>1&&(a.wx/=f,a.wy/=f),u!==null&&this._turn(e,u,d,t),f>.5&&Math.hypot(e.vx,e.vy)<.35?n.jamT+=t:n.jamT=0,a}aimTarget(e,t=.45){let n=e.weapons[e.wi].def,i=e.yaw+e.recoilY,s=e.pitch+e.recoilP,o=Math.cos(s),a=o*Math.cos(i),l=o*Math.sin(i),c=Math.sin(s),h=e.x,u=e.y,d=e.z+e.eye,f=Math.min(n.range,n.falloff[1]*1.25),p=null,x=f;for(let g of this.soldiers){if(!g.alive||g.team===e.team)continue;let m=g.x-h,y=g.y-u,_=m*a+y*l;if(_<.5||_>x)continue;let v=_/Math.max(1e-6,a*a+l*l),w=h+a*v,b=u+l*v,T=d+c*v,E=Math.hypot(w-g.x,b-g.y),M=T-g.z,S=g.crouch?1.25:1.8;if(E>.27+t||M<-.2-t||M>S+t)continue;let P=g.z+(g.crouch?.75:1.2);if(!this.world.los(h,u,d,g.x,g.y,P)||this.smokes.length&&this.smokeBlocked(h,u,d,g.x,g.y,P))continue;let I=Math.hypot(m,y);x=_,p={soldier:g,dist:I,yaw:Math.atan2(y,m),pitch:Math.atan2(P-d,I)}}return p}scoreboard(){let e=Math.max(1,this.round.n-(this.round.phase==="freeze"?1:0));return this.soldiers.map(t=>{let n=this._primary(t);return{id:t.id,name:t.name,team:t.team,isPlayer:t.isPlayer,alive:t.alive,kills:t.kills,deaths:t.deaths,assists:t.assists,damage:Math.round(t.damage),adr:Math.round(t.damage/e),headshots:t.headshots,money:t.money,hp:Math.max(0,Math.ceil(t.hp)),armor:Math.round(t.armor),helmet:t.helmet,primary:n?n.def.id:null,nades:Object.assign({},t.nades)}}).sort((t,n)=>t.team-n.team||n.kills-t.kills||n.damage-t.damage||t.id-n.id)}damageReport(e=this.player){return e?this.soldiers.filter(t=>t.team!==e.team).map(t=>{let n=this._dmg.get(e.id*100+t.id),i=this._dmg.get(t.id*100+e.id);return{id:t.id,name:t.name,given:n?Math.round(n.dmg):0,givenHits:n?n.hits:0,taken:i?Math.round(i.dmg):0,takenHits:i?i.hits:0,hp:Math.max(0,Math.ceil(t.hp)),alive:t.alive,eliminated:this._killer.get(t.id)===e.id,eliminatedMe:this._killer.get(e.id)===t.id}}):[]}teamName(e){return S1[e]}aliveCount(e){return this.soldiers.filter(t=>t.team===e&&t.alive).length}};var Wu=new ue,ko=class r{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.vertices={near:[new R,new R,new R,new R],far:[new R,new R,new R,new R]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4)}setFromProjectionMatrix(e,t){let n=this.zNear,i=e.elements[2*4+3]===0;return Wu.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(s){s.applyMatrix4(Wu)}),this.vertices.far[0].set(1,1,1),this.vertices.far[1].set(1,-1,1),this.vertices.far[2].set(-1,-1,1),this.vertices.far[3].set(-1,1,1),this.vertices.far.forEach(function(s){s.applyMatrix4(Wu);let o=Math.abs(s.z);i?s.z*=Math.min(t/o,1):s.multiplyScalar(Math.min(t/o,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new r);t.length=e.length;for(let n=0;n<e.length;n++){let i=t[n];if(n===0)for(let s=0;s<4;s++)i.vertices.near[s].copy(this.vertices.near[s]);else for(let s=0;s<4;s++)i.vertices.near[s].lerpVectors(this.vertices.near[s],this.vertices.far[s],e[n-1]);if(n===e.length-1)for(let s=0;s<4;s++)i.vertices.far[s].copy(this.vertices.far[s]);else for(let s=0;s<4;s++)i.vertices.far[s].lerpVectors(this.vertices.near[s],this.vertices.far[s],e[n])}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}};var Xu={lights_fragment_begin:`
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
		// Iridescence F0 approximation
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+ke.lights_pars_begin};var Um=new ue,qu=new ko({webGL:!0}),Hi=new R,zo=new Tn,Yu=[],ju=[],Ku=new ue,Om=new ue,A1=new R(0,1,0),Nl=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new R(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new ko({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this.createLights(),this.updateFrustums(),this.injectInclude()}createLights(){for(let e=0;e<this.cascades;e++){let t=new qn(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let i=this.lights[t].shadow.camera,s=this.frustums[t],o=s.vertices.near,a=s.vertices.far,l=a[0],c;l.distanceTo(a[2])>l.distanceTo(o[2])?c=a[2]:c=o[2];let h=l.distanceTo(c);if(this.fade){let u=this.camera,d=Math.max(u.far,this.maxFar),f=s.vertices.far[0].z/(d-u.near),p=.25*Math.pow(f,2)*(d-u.near);h+=p}i.left=-h/2,i.right=h/2,i.top=h/2,i.bottom=-h/2,i.updateProjectionMatrix()}}getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":n(this.cascades,e.near,t,this.breaks);break;case"logarithmic":i(this.cascades,e.near,t,this.breaks);break;case"practical":s(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function n(o,a,l,c){for(let h=1;h<o;h++)c.push((a+(l-a)*h/o)/l);c.push(1)}function i(o,a,l,c){for(let h=1;h<o;h++)c.push(a*(l/a)**(h/o)/l);c.push(1)}function s(o,a,l,c,h){Yu.length=0,ju.length=0,i(o,a,l,ju),n(o,a,l,Yu);for(let u=1;u<o;u++)h.push(Nr.lerp(Yu[u-1],ju[u-1],c));h.push(1)}}update(){let e=this.camera,t=this.frustums;Ku.lookAt(new R,this.lightDirection,A1),Om.copy(Ku).invert();for(let n=0;n<t.length;n++){let i=this.lights[n],s=i.shadow.camera,o=(s.right-s.left)/this.shadowMapSize,a=(s.top-s.bottom)/this.shadowMapSize;Um.multiplyMatrices(Om,e.matrixWorld),t[n].toSpace(Um,qu);let l=qu.vertices.near,c=qu.vertices.far;zo.makeEmpty();for(let h=0;h<4;h++)zo.expandByPoint(l[h]),zo.expandByPoint(c[h]);zo.getCenter(Hi),Hi.z=zo.max.z+this.lightMargin,Hi.x=Math.floor(Hi.x/o)*o,Hi.y=Math.floor(Hi.y/a)*a,Hi.applyMatrix4(Ku),i.position.copy(Hi),i.target.position.copy(Hi),i.target.position.x+=this.lightDirection.x,i.target.position.y+=this.lightDirection.y,i.target.position.z+=this.lightDirection.z}}injectInclude(){ke.lights_fragment_begin=Xu.lights_fragment_begin,ke.lights_pars_begin=Xu.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");let t=[],n=this,i=this.shaders;e.onBeforeCompile=function(s){let o=Math.min(n.camera.far,n.maxFar);n.getExtendedBreaks(t),s.uniforms.CSM_cascades={value:t},s.uniforms.cameraNear={value:n.camera.near},s.uniforms.shadowFar={value:o},i.set(e,s)},i.set(e,null)}updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(n,i){if(n!==null){let s=n.uniforms;this.getExtendedBreaks(s.CSM_cascades.value),s.cameraNear.value=this.camera.near,s.shadowFar.value=e}!this.fade&&"CSM_FADE"in i.defines?(delete i.defines.CSM_FADE,i.needsUpdate=!0):this.fade&&!("CSM_FADE"in i.defines)&&(i.defines.CSM_FADE="",i.needsUpdate=!0)},this)}getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new $);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],i=this.breaks[t-1]||0;e[t].x=i,e[t].y=n}}updateFrustums(){this.getBreaks(),this.initCascades(),this.updateShadowBounds(),this.updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(t,n){delete n.onBeforeCompile,delete n.defines.USE_CSM,delete n.defines.CSM_CASCADES,delete n.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),n.needsUpdate=!0}),e.clear()}};function Rn(r,e,t,n=e){let i=r.userData;i.hooks||(i.hooks=[],r.onBeforeCompile=(o,a)=>{for(let l of i.hooks)l.fn(o,a)},r.customProgramCacheKey=()=>i.hooks.map(o=>typeof o.key=="function"?o.key():o.key).join("|"));let s=i.hooks.findIndex(o=>o.id===e);return s>=0?i.hooks[s]={id:e,fn:t,key:n}:i.hooks.push({id:e,fn:t,key:n}),r.needsUpdate=!0,r}function Fm(r,e){let t=r.userData;if(!t.hooks)return;let n=t.hooks.findIndex(i=>i.id===e);n>=0&&(t.hooks.splice(n,1),r.needsUpdate=!0)}function vs(r,e){r.defines=r.defines||{};let t=!1;for(let n in e){let i=e[n];i==null||i===!1?n in r.defines&&(delete r.defines[n],t=!0):r.defines[n]!==i&&(r.defines[n]=i,t=!0)}t&&(r.needsUpdate=!0)}var Ju=new Set,Zu=null;function sn(r){return Ju.add(r),Zu&&Zu(r),r}function Bo(r){Ju.delete(r)}function km(r){if(Zu=r,r)for(let e of Ju)r(e)}var Qu={brick:{size:1.4,h:.012,avg:[.563,.407,.324]},panel:{size:1.8,h:.006,avg:[.531,.487,.44]},plaster:{size:2,h:.004,avg:[.691,.659,.613]},concrete:{size:1.6,h:.004,avg:[.556,.534,.467]},granite:{size:2.3,h:.004,avg:[.307,.309,.31]},roof_grey:{size:6,h:.022,avg:[.365,.359,.345]},roof_clay:{size:2.5,h:.035,avg:[.593,.325,.179]},roof_slate:{size:1.8,h:.012,avg:[.477,.485,.483]},metal:{size:1.12,h:.018,avg:[.668,.702,.685]},gravel:{size:2.1,h:.012,avg:[.356,.355,.328]},asphalt:{size:2.1,h:.006,avg:[.271,.276,.277]},pavers:{size:2.5,h:.012,avg:[.441,.411,.374]},grass:{size:2,h:.03,avg:[.601,.523,.359]},forest:{size:2,h:.03,avg:[.577,.536,.381]},dirt:{size:2.07,h:.02,avg:[.718,.551,.395]},track:{size:2,h:.004,avg:[.455,.24,.211]},bark:{size:1,h:.02,avg:[.263,.214,.171]},wood:{size:1.5,h:.006,avg:[.476,.349,.226]}},ot={grime:.22,macro:.1},R1={wall_brick_hist:{t:"brick",c:[.5,.29,.23],...ot},plain_brick_hist:{t:"brick",c:[.5,.29,.23],...ot},wall_brick_red:{t:"brick",c:[.54,.31,.24],...ot},plain_brick_red:{t:"brick",c:[.54,.31,.24],...ot},wall_grey_hist:{t:"brick",c:[.45,.46,.47],desat:1,...ot},plain_grey_hist:{t:"brick",c:[.45,.46,.47],desat:1,...ot},wall_trad:{t:"brick",c:[.44,.45,.46],desat:1,...ot},plain_trad:{t:"brick",c:[.44,.45,.46],desat:1,...ot},wall_bungalow:{t:"brick",c:[.43,.44,.45],desat:1,...ot},plain_bungalow:{t:"brick",c:[.43,.44,.45],desat:1,...ot},wall_dorm_zijing:{t:"brick",c:[.5,.3,.25],desat:.15,...ot},plain_dorm_zijing:{t:"brick",c:[.5,.3,.25],desat:.15,...ot},wall_res_red:{t:"brick",c:[.56,.37,.3],...ot},plain_res_red:{t:"brick",c:[.56,.37,.3],...ot},wall_res_beige:{t:"plaster",c:[.84,.76,.6],...ot},plain_res_beige:{t:"plaster",c:[.84,.76,.6],...ot},wall_soviet:{t:"panel",c:[.6,.58,.54],desat:.4,...ot},plain_soviet:{t:"panel",c:[.6,.58,.54],desat:.4,...ot},wall_stone_modern:{t:"panel",c:[.72,.67,.58],...ot},plain_stone_modern:{t:"panel",c:[.72,.67,.58],...ot},wall_white_modern:{t:"panel",c:[.82,.82,.8],desat:.7,...ot},plain_white_modern:{t:"panel",c:[.82,.82,.8],desat:.7,...ot},wall_sports:{t:"metal",c:[.74,.76,.78],metal:.5,rough:.7,macro:.05},plain_sports:{t:"metal",c:[.74,.76,.78],metal:.5,rough:.7,macro:.05},wall_glass:{c:[.6,.63,.65],rough:.35,metal:.8},plain_glass:{c:[.6,.63,.65],rough:.35,metal:.8},wall_shed:{t:"concrete",c:[.66,.66,.64],desat:1,...ot},plain_shed:{t:"concrete",c:[.66,.66,.64],desat:1,...ot},wall_concrete_modern:{t:"concrete",c:[.62,.62,.6],desat:.8,...ot},plain_concrete_modern:{t:"concrete",c:[.62,.62,.6],desat:.8,...ot},wall_plaster_modern:{t:"plaster",c:[.84,.82,.76],...ot},plain_plaster_modern:{t:"plaster",c:[.84,.82,.76],...ot},wall_tile_modern:{t:"brick",c:[.8,.77,.69],desat:1,rough:.6,...ot},plain_tile_modern:{t:"brick",c:[.8,.77,.69],desat:1,rough:.6,...ot},wall_granite_modern:{t:"granite",c:[.66,.65,.63],...ot},plain_granite_modern:{t:"granite",c:[.66,.65,.63],...ot},wall_context:{t:"plaster",c:[.76,.75,.73],desat:.8,...ot},context_roof:{t:"gravel",c:[.62,.62,.61],desat:1,macro:.1},glass:{c:[.36,.42,.5],rough:.13,env:1.1,metal:.92,glassy:!0,rooms:!0},glass_blue:{c:[.3,.48,.57],rough:.11,env:1.15,metal:.95,glassy:!0,rooms:!0},spandrel:{c:[.2,.3,.36],rough:.12,env:1,metal:.8,glassy:!0},dark_glass:{c:[.26,.3,.36],rough:.12,env:1.1,metal:.9,glassy:!0,rooms:!0},frame_white:{c:[.86,.86,.84],rough:.5},frame_dark:{c:[.09,.09,.1],rough:.4,metal:.4},frame_alu:{c:[.64,.66,.68],rough:.35,metal:.8},frame_wood:{c:[.36,.09,.07],rough:.6},door_wood:{t:"wood",c:[.3,.17,.1]},concrete:{t:"concrete",c:[.64,.63,.6],desat:.6},ac_white:{c:[.84,.84,.82],rough:.5},trad_beam:{c:[.1,.27,.3],rough:.6},ridge:{c:[.2,.2,.21]},trim_light:{t:"plaster",c:[.78,.77,.74],desat:.6},trim_stone:{t:"plaster",c:[.82,.79,.72],desat:.4},stone_white:{t:"plaster",c:[.8,.79,.75],desat:.8,rough:.8},granite:{t:"granite",c:[.5,.5,.48]},bank_stone:{t:"granite",c:[.44,.43,.41]},curb:{t:"concrete",c:[.6,.6,.58],desat:1},roof_flat:{t:"gravel",c:[.4,.4,.39],macro:.12},roof_box:{t:"concrete",c:[.66,.66,.65],desat:1},wood_red:{t:"wood",c:[.42,.1,.08],desat:1},bronze:{c:[.2,.16,.1],rough:.45,metal:.8},gold:{c:[.85,.62,.2],rough:.3,metal:.9},bronze_green:{c:[.22,.32,.28],rough:.45,metal:.6},flag_red:{c:[.82,.06,.05],side:2},fence:{c:[.13,.17,.14],metal:.5,rough:.5,side:2},plinth:{c:[.12,.12,.125]},tile_grey:{t:"roof_grey",c:[.31,.32,.33],desat:.7},tile_red:{t:"roof_clay",c:[.55,.28,.18]},tile_blue:{t:"roof_grey",c:[.24,.3,.38],desat:1},slate:{t:"roof_slate",c:[.33,.31,.36]},metal:{t:"metal",c:[.66,.68,.7],metal:.7,rough:.6},metal_dark:{t:"metal",c:[.21,.22,.23],metal:.6,rough:.55},frame_bronze:{c:[.22,.16,.1],rough:.35,metal:.8},frame_green:{c:[.09,.22,.14],rough:.5},copper:{t:"metal",c:[.26,.34,.3],desat:1,metal:.6,rough:.7},asphalt:{t:"asphalt",c:[.31,.305,.295],macro:.18,rough:1.15,n:1.8},parking:{t:"asphalt",c:[.34,.335,.325],macro:.18,rough:1.15,n:1.8},paving:{t:"pavers",c:[.58,.56,.52],macro:.1},plaza:{t:"panel",c:[.66,.63,.58],macro:.1},rail_bed:{t:"gravel",c:[.34,.32,.3]},grass:{t:"grass",c:[.27,.43,.15],desat:.8,macro:.22,n:1.3},forest_floor:{t:"forest",c:[.33,.4,.2],desat:.45,macro:.2},ground_campus:{t:"forest",c:[.46,.48,.32],desat:.3,macro:.2},ground_context:{t:"concrete",c:[.64,.64,.62],desat:1,macro:.05},dirt:{t:"dirt",c:[.58,.5,.38],macro:.15},track_red:{t:"track",c:[.62,.22,.16]},turf:{t:"grass",c:[.17,.46,.19],desat:1,macro:.08,n:.6},court_green:{t:"track",c:[.14,.4,.28],desat:1},court_blue:{t:"track",c:[.13,.3,.56],desat:1},court_red:{t:"track",c:[.56,.24,.17],desat:.5},line_white:{c:[.92,.92,.9],rough:.7},line_yellow:{c:[.9,.68,.1],rough:.7},water:{c:[.035,.1,.095],rough:.06,metal:.15,env:1.3,water:!0},lotus_leaf:{c:[.12,.36,.12],rough:.6,side:2},lotus_pink:{c:[.94,.56,.72],side:2},bark:{t:"bark",c:[.27,.22,.17],macro:.05,n:1.4,smooth:!0}},Ul=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4,Ol=`varying vec3 vWPos;
#ifdef SMOOTH_N
varying vec3 vWNrm;
#endif
`,Fl=`#include <project_vertex>
  vec4 wPos4 = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wPos4 = instanceMatrix * wPos4;
  #endif
  vWPos = (modelMatrix * wPos4).xyz;
  #ifdef SMOOTH_N
    vec3 nW0 = normal;
    #ifdef USE_INSTANCING
      nW0 = mat3(instanceMatrix) * nW0;
    #endif
    vWNrm = normalize(mat3(modelMatrix) * nW0);
  #endif`,C1=`varying vec3 vWPos;
#ifdef SMOOTH_N
varying vec3 vWNrm;
#endif
uniform vec2 uTexScale; uniform float uDesat; uniform float uMacro; uniform float uGrime; uniform float uRoughMul; uniform float uNormalScale;
uniform sampler2D uNoise; uniform sampler2D uNormalMap; uniform sampler2D uArm; uniform sampler2D uHeight; uniform float uHeightScale;
`,P1=`
#ifdef USE_MAP
  vec3 fnW = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
  vec2 wuv; vec3 tW; vec3 bW;
  if (abs(fnW.y) > 0.985) { wuv = vWPos.xz; tW = vec3(1.0, 0.0, 0.0); bW = vec3(0.0, 0.0, 1.0); }
  else {
    vec2 th = normalize(vec2(-fnW.z, fnW.x));
    wuv = vec2(dot(vWPos.xz, th), vWPos.y / max(0.2, length(fnW.xz)));
    tW = vec3(th.x, 0.0, th.y); bW = normalize(cross(tW, fnW));
  }
  vec2 tuv = wuv * uTexScale;
  vec2 tdx = dFdx(tuv), tdy = dFdy(tuv);
  #ifdef USE_POM
  {
    // parallax occlusion mapping: march the view ray through the height field so joints and tiles have real depth
    vec3 toEye = cameraPosition - vWPos;
    float eyeDist = length(toEye);
    float pfade = 1.0 - smoothstep(24.0, 42.0, eyeDist);
    vec3 vT = vec3(dot(toEye, tW), dot(toEye, bW), dot(toEye, fnW)) / eyeDist;
    if (pfade > 0.0 && vT.z > 0.02 && uHeightScale > 0.0) {
      float layerD = 1.0 / mix(48.0, 10.0, vT.z);
      vec2 dUV = vT.xy / max(vT.z, 0.22) * (uHeightScale * uTexScale.x * pfade) * layerD;
      vec2 cuv = tuv; float cd = 0.0;
      float hd = 1.0 - textureGrad(uHeight, cuv, tdx, tdy).r;
      for (int i = 0; i < 48; i++) {
        if (cd >= hd) break;
        cuv -= dUV; cd += layerD;
        hd = 1.0 - textureGrad(uHeight, cuv, tdx, tdy).r;
      }
      vec2 puv = cuv + dUV;
      float after = hd - cd, before = (1.0 - textureGrad(uHeight, puv, tdx, tdy).r) - cd + layerD;
      tuv = mix(cuv, puv, clamp(after / (after - before - 1e-5), 0.0, 1.0));
    }
  }
  #endif
  vec4 texel = textureGrad(map, tuv, tdx, tdy);
  float lum = dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722));
  texel.rgb = mix(texel.rgb, vec3(lum), uDesat);
  float macro = texture2D(uNoise, wuv * 0.017).r * 0.6 + texture2D(uNoise, wuv * 0.0043 + 0.37).r * 0.4;
  texel.rgb *= 1.0 + (macro - 0.5) * 2.0 * uMacro;
  texel.rgb *= mix(1.0 - uGrime, 1.0, smoothstep(0.0, 1.8, vWPos.y) * (1.0 - step(0.985, abs(fnW.y))) + step(0.985, abs(fnW.y)));
  if (abs(fnW.y) < 0.5 && uGrime > 0.0) {
    // rain streaks: thin dark runs down the walls, strongest under each storey's ledges, in patches
    float sx = texture2D(uNoise, vec2(wuv.x * 0.9, wuv.y * 0.012)).r;
    float runs = smoothstep(0.6, 0.88, sx);
    float storey = fract(vWPos.y / 3.6);
    float patchy = smoothstep(0.35, 0.75, texture2D(uNoise, wuv * 0.025 + 0.5).r);
    texel.rgb *= 1.0 - runs * (0.35 + 0.65 * storey * storey) * uGrime * 0.7 * patchy;
  }
  diffuseColor *= texel;
#endif
`,L1=`#include <roughnessmap_fragment>
#ifdef PBR_MAPS
  vec3 arm = textureGrad(uArm, tuv, tdx, tdy).rgb;
  roughnessFactor = clamp(arm.g * uRoughMul, 0.05, 1.0);
  diffuseColor.rgb *= mix(1.0, arm.r, 0.75);
#endif
`,I1=`#include <normal_fragment_maps>
#ifdef PBR_MAPS
  vec3 mapN = textureGrad(uNormalMap, tuv, tdx, tdy).xyz * 2.0 - 1.0;
  mapN.xy *= uNormalScale;
  #ifdef SMOOTH_N
    vec3 baseN = normalize(vWNrm);
  #else
    vec3 baseN = fnW;
  #endif
  normal = normalize((viewMatrix * vec4(normalize(tW * mapN.x + bW * mapN.y + baseN * mapN.z), 0.0)).xyz);
#endif
`,D1=`#include <normal_fragment_maps>
  {
    vec2 p = vWPos.xz;
    float e = 0.3;
    float h0 = texture2D(uNoise, p * 0.11 + uTime * vec2(0.012, 0.007)).r + texture2D(uNoise, p * 0.31 - uTime * vec2(0.01, 0.016)).r * 0.5;
    float hx = texture2D(uNoise, (p + vec2(e, 0.0)) * 0.11 + uTime * vec2(0.012, 0.007)).r + texture2D(uNoise, (p + vec2(e, 0.0)) * 0.31 - uTime * vec2(0.01, 0.016)).r * 0.5;
    float hz = texture2D(uNoise, (p + vec2(0.0, e)) * 0.11 + uTime * vec2(0.012, 0.007)).r + texture2D(uNoise, (p + vec2(0.0, e)) * 0.31 - uTime * vec2(0.01, 0.016)).r * 0.5;
    nWater = normalize(vec3((h0 - hx) * 0.16, 1.0, (h0 - hz) * 0.16));
    normal = normalize((viewMatrix * vec4(nWater, 0.0)).xyz);
  }
`,N1=`
#ifdef USE_PLANAR
  {
    vec4 rc = uReflMatrix * vec4(vWPos + vec3(nWater.x, 0.0, nWater.z) * 9.0, 1.0);
    vec3 mirror = texture2D(uRefl, clamp(rc.xy / rc.w, 0.001, 0.999)).rgb;
    float fres = 0.03 + 0.97 * pow(1.0 - max(dot(normalize(vViewPosition), normal), 0.0), 4.0);
    outgoingLight = mix(outgoingLight, mirror, clamp(fres, 0.0, 0.95));
  }
#endif
#include <opaque_fragment>`,U1=`#include <color_fragment>
  {
    // the pane's normal, derived on the camera-relative position (precise)
    vec3 fnG = normalize(cross(dFdx(vRelC), dFdy(vRelC)));
    vec2 thG = normalize(vec2(-fnG.z, fnG.x) + 1e-5);
    vec2 g = vec2(dot(vWPos.xz, thG), vWPos.y);
    // a gentle variation from pane to pane (dust, tint, angle), not within a pane
    float n = texture2D(uNoise, g * vec2(0.031, 0.047)).r;
    diffuseColor.rgb *= 0.78 + 0.44 * smoothstep(0.3, 0.7, n);
  }
`,O1=`
  #ifdef ROOMS
  {
    // facade direction from the pixel's neighbours, taken on the camera-relative position (small numbers: precise to about
    // 1e-4 rad). Positions along a wall are hundreds of metres from the origin, so any wobble of the direction moves the
    // room grid; the meshes' vertex normals cannot be used, they are averaged round the corners of buildings.
    vec3 fnR = normalize(cross(dFdx(vRelC), dFdy(vRelC)));
    vec3 V = normalize(vRelC);
    if (abs(fnR.y) < 0.35) {
      fnR = normalize(vec3(fnR.x, 0.0, fnR.z));
      vec3 T = vec3(-fnR.z, 0.0, fnR.x);
      vec3 d = vec3(dot(V, T), V.y, -dot(V, fnR));
      const vec3 R = vec3(3.6, 3.5, 4.5);
      // position along the wall in small numbers: the camera-relative position (made in the vertex shader, where the
      // subtraction is exact) plus the camera's offset modulo ten rooms. Interpolated world positions hundreds of metres
      // from the origin are only good to about a centimetre, and the room's corners then flicker from pixel to pixel.
      vec2 q = vec2(dot(vRelC, T) + dot(cameraPosition, T), vRelC.y + cameraPosition.y + 0.25);   // = position on the wall
      vec2 cell = floor(q / R.xy);
      vec2 p = q - cell * R.xy;
      d.z = max(d.z, 1e-3);
      vec3 ad = max(abs(d), vec3(1e-4));
      float tx = (d.x > 0.0 ? R.x - p.x : p.x) / ad.x, ty = (d.y > 0.0 ? R.y - p.y : p.y) / ad.y, tz = R.z / ad.z;
      // which surface the ray meets first (an index: exact float comparisons with the minimum are not reliable on GPUs)
      int face = tx < ty ? (tx < tz ? 0 : 2) : (ty < tz ? 1 : 2);
      float t = face == 0 ? tx : face == 1 ? ty : tz;
      vec3 h = vec3(p, 0.0) + d * t;
      // per-room random numbers, from the room's cell only (anything derived from the per-pixel normal can flip between
      // neighbouring pixels and would turn into a different room every few pixels)
      float r1 = fract(sin(dot(mod(cell, 97.0), vec2(12.9898, 78.233))) * 43758.5453);
      float r2 = fract(r1 * 17.31 + 0.13), r3 = fract(r1 * 41.7 + 0.71);
      vec3 wall = mix(vec3(0.66, 0.63, 0.58), vec3(0.78, 0.74, 0.66), r2);
      vec3 c;
      if (face == 2) {                                       // back wall: a door, a board or shelves, a skirting line
        c = wall * 0.9;
        float x = h.x / R.x;
        if (r3 < 0.35 && abs(x - 0.3) < 0.12 && h.y < 2.1) c = vec3(0.42, 0.3, 0.2);
        else if (r3 > 0.6 && abs(x - 0.55) < 0.25 && h.y > 0.9 && h.y < 2.0) c = mix(vec3(0.2, 0.22, 0.2), vec3(0.85), step(0.8, r3));
        if (h.y < 0.12) c *= 0.5;
      } else if (face == 0) c = wall * 0.78;
      else if (d.y < 0.0) c = mix(vec3(0.3, 0.29, 0.27), vec3(0.42, 0.32, 0.22), r1);
      else c = vec3(0.86);
      // a desk or a cabinet against a side wall, and the room's light
      if (face == 0 && h.z > 1.0 && h.z < 3.2 && h.y < 0.78) c = mix(vec3(0.45, 0.34, 0.24), vec3(0.55), r2) * 0.8;
      float on = step(0.6, r1), far = smoothstep(12.0, 40.0, length(vRelC));   // fine detail fades with distance
      float depthK = 1.0 - 0.6 * (h.z / R.z);
      vec3 inside = c * (0.16 * depthK + on * (0.3 + 0.25 * smoothstep(1.5, 3.4, h.y)));
      // ceiling light strips and blind slats are thin stripes: they fade out once a pixel covers much of a stripe
      float stripeAA = 1.0 - smoothstep(0.08, 0.3, fwidth(h.z) * 0.6 + fwidth(h.x) / 1.8);
      if (on > 0.5 && face == 1 && d.y > 0.0) inside += vec3(1.6, 1.62, 1.55) * (1.0 - far) * stripeAA * step(0.85, fract(h.z * 0.6)) * step(abs(fract(h.x / 1.8) - 0.5), 0.08);
      // blinds pulled down part of the way in some rooms
      float bl = step(0.55, r2) * (0.25 + 0.6 * r3);
      if (p.y > R.y - 0.75 - bl * 1.8) inside = mix(inside, vec3(0.55, 0.54, 0.5) * (0.35 + 0.65 * on) * (0.8 + 0.2 * (1.0 - far) * (1.0 - smoothstep(0.5, 1.5, fwidth(p.y) * 70.0)) * sin(p.y * 70.0)), step(0.3, bl));
      // where a pixel spans a good part of a room (far away, or at a glancing angle) the pattern would only alias:
      // fade to the rooms' average look
      float span = max(fwidth(q.x), fwidth(q.y));
      inside = mix(inside, vec3(0.11, 0.105, 0.095) + vec3(0.08) * on, smoothstep(0.12, 0.5, span));
      inside *= mix(vec3(1.0), diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), max(diffuseColor.b, 1e-3)), 0.45);   // seen through tinted glass
      float cosT = clamp(-dot(V, fnR), 0.0, 1.0);
      float F = 0.04 + 0.96 * pow(1.0 - cosT, 5.0);
      // glass reflects more and more towards grazing angles: the room fades out there
      outgoingLight = mix(inside, outgoingLight, clamp(F + 0.38 + (1.0 - smoothstep(0.22, 0.5, cosT)) * 0.62, 0.0, 1.0));
    }
  }
  #endif
  #include <opaque_fragment>
`;function F1(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=t.createImageData(256,256),i=n.data,s=(l,c)=>{let h=new Float32Array(l*l),u=c;for(let d=0;d<h.length;d++)u=u*1664525+1013904223>>>0,h[d]=u/4294967296;return h},o=[[8,s(8,11)],[16,s(16,23)],[32,s(32,37)],[64,s(64,51)]];for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=0,u=.5,d=0;for(let[x,g]of o){let m=c/256*x,y=l/256*x,_=Math.floor(m),v=Math.floor(y),w=m-_,b=y-v;w=w*w*(3-2*w),b=b*b*(3-2*b);let T=(E,M)=>g[(M+x)%x*x+(E+x)%x];h+=u*((T(_,v)*(1-w)+T(_+1,v)*w)*(1-b)+(T(_,v+1)*(1-w)+T(_+1,v+1)*w)*b),d+=u,u*=.5}let f=Math.round(255*h/d),p=(l*256+c)*4;i[p]=i[p+1]=i[p+2]=f,i[p+3]=255}t.putImageData(n,0,0);let a=new Nn(e);return a.wrapS=a.wrapT=kt,a}var $u=null;function zm(r){if($u===null){let e=document.getElementById("asset-tex");$u=e?JSON.parse(e.textContent):{},e&&(e.textContent="")}return $u[r]||"assets/tex/"+r}var kl=class{constructor(e,t){this.aniso=Math.min(t>=2?16:4,e.capabilities.getMaxAnisotropy()),this.level=t,this.loader=new Lr,this.tex={},this.cache={},this.noise=F1(),this.time={value:0},this.flat=new Jt(new Uint8Array([128,128,255,255]),1,1),this.flat.needsUpdate=!0,this.pom=!1,this.sunDir={value:new R(0,1,0)},this.reflect={tex:{value:null},matrix:{value:new ue}}}setPom(e){if(e!==this.pom){this.pom=e;for(let t of Object.values(this.cache))t.userData.uniforms&&this._bind(t)}}setPlanar(e){let t=this.cache.water;t&&(vs(t,{USE_PLANAR:e?"":null}),t.envMapIntensity=e?.25:t.userData.look.env)}_load(e,t,n){if(!this.tex[e]){let i=document.createElement("canvas");i.width=i.height=1;let s=i.getContext("2d");s.fillStyle=`rgb(${n.map(a=>Math.round(a*255)).join(",")})`,s.fillRect(0,0,1,1);let o=new Dt(i);o.wrapS=o.wrapT=kt,o.colorSpace=t?it:ii,o.anisotropy=this.aniso,o.needsUpdate=!0,o.userData.loaded=!1,this.loader.load(zm(e),a=>{o.dispose(),o.image=a,o.needsUpdate=!0,o.userData.loaded=!0}),this.tex[e]=o}return this.tex[e]}setLevel(e){if(e===this.level)return;this.level=e;let t=Object.values(this.cache).filter(i=>i.userData.uniforms);for(let i of t)this._bind(i);let n=new Set;for(let i of t){let s=i.userData.uniforms;n.add(i.map),n.add(s.uNormalMap.value),n.add(s.uArm.value),n.add(s.uHeight.value)}for(let[i,s]of Object.entries(this.tex))n.has(s)||(s.dispose(),delete this.tex[i])}_bind(e){let t=e.userData.look,n=this.level;if(!t.t)return;e.map=this._load(t.t+(n===0?"_s.jpg":"_c.jpg"),!0,Qu[t.t].avg);let i=n>=2,s=e.userData.uniforms;s.uNormalMap.value=i?this._load(t.t+"_n.jpg",!1,[.5,.5,1]):this.flat,s.uArm.value=i?this._load(t.t+"_a.jpg",!1,[1,.85,0]):this.flat;let o=i&&this.pom&&Qu[t.t].h>0;s.uHeight.value=o?this._load(t.t+"_h.jpg",!1,[.5,.5,.5]):this.flat,e.userData.pbr=i,e.userData.pom=o,vs(e,{PBR_MAPS:i?"":null,USE_POM:o?"":null})}get(e,t){if(this.cache[e])return this.cache[e];let n=e.indexOf("@"),i=n>0?[0,2,4].map(l=>parseInt(e.slice(n+1+l,n+3+l),16)/128):null,s=R1[n>0?e.slice(0,n):e]||{c:t},o=s.c||[1,1,1],a=new rt({roughness:s.t?1:s.rough!==void 0?s.rough:.85,metalness:s.metal||0,flatShading:!0,side:s.side===2?Mt:Gn,envMapIntensity:s.env!==void 0?s.env:.55});if(a.name=e,a.userData.look=s,s.t){let l=Qu[s.t],c=s.desat||0,h=l.avg.map(Ul),u=.2126*h[0]+.7152*h[1]+.0722*h[2],d=h.map(p=>p+(u-p)*c);a.color.setRGB(Math.min(3,Ul(o[0])/d[0]),Math.min(3,Ul(o[1])/d[1]),Math.min(3,Ul(o[2])/d[2]));let f=a.userData.uniforms={uTexScale:{value:new $(1/l.size,1/l.size)},uDesat:{value:c},uMacro:{value:s.macro||0},uGrime:{value:s.grime||0},uRoughMul:{value:s.rough||1},uNormalScale:{value:s.n||1},uNoise:{value:this.noise},uNormalMap:{value:this.flat},uArm:{value:this.flat},uHeight:{value:this.flat},uHeightScale:{value:(s.hs!==void 0?s.hs:1)*l.h}};s.smooth&&(a.flatShading=!1,vs(a,{SMOOTH_N:""})),Rn(a,"world",p=>{Object.assign(p.uniforms,f),p.vertexShader=Ol+p.vertexShader.replace("#include <project_vertex>",Fl),p.fragmentShader=C1+p.fragmentShader.replace("#include <map_fragment>",P1).replace("#include <roughnessmap_fragment>",L1).replace("#include <normal_fragment_maps>",I1)}),this._bind(a)}else{if(a.color.setRGB(o[0],o[1],o[2],it),s.glassy){let l={uNoise:{value:this.noise}};Rn(a,"glass",c=>{Object.assign(c.uniforms,l),c.vertexShader=Ol+`varying vec3 vRelC;
`+c.vertexShader.replace("#include <project_vertex>",Fl+`
  vRelC = vWPos - cameraPosition;`),c.fragmentShader=`varying vec3 vWPos;
varying vec3 vRelC;
uniform sampler2D uNoise;
`+c.fragmentShader.replace("#include <color_fragment>",U1).replace("#include <opaque_fragment>",O1)}),s.rooms&&vs(a,{ROOMS:""})}if(s.water){let l={uNoise:{value:this.noise},uTime:this.time,uRefl:this.reflect.tex,uReflMatrix:this.reflect.matrix};Rn(a,"water",c=>{Object.assign(c.uniforms,l),c.vertexShader=Ol+c.vertexShader.replace("#include <project_vertex>",Fl),c.fragmentShader=`varying vec3 vWPos;
uniform sampler2D uNoise; uniform float uTime; uniform sampler2D uRefl; uniform mat4 uReflMatrix;
vec3 nWater = vec3(0.0, 1.0, 0.0);
`+c.fragmentShader.replace("#include <normal_fragment_maps>",D1).replace("#include <opaque_fragment>",N1)})}}return i&&i.every(Number.isFinite)&&a.color.setRGB(a.color.r*i[0],a.color.g*i[1],a.color.b*i[2]),this.cache[e]=sn(a),a}};function k1(){let t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d"),i=7,s=()=>(i=i*1664525+1013904223>>>0,i/4294967296),o=(c,h,u,d,f,p)=>{n.save(),n.translate(c,h),n.rotate(f);let x=n.createLinearGradient(0,-d,0,d),g=Math.round(255*p),m=Math.round(255*p*.72);x.addColorStop(0,`rgb(${g},${g},${g})`),x.addColorStop(1,`rgb(${m},${m},${m})`),n.fillStyle=x,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(u*.5,-d,u,0),n.quadraticCurveTo(u*.5,d,0,0),n.fill(),n.strokeStyle=`rgba(${m-30},${m-30},${m-30},0.9)`,n.lineWidth=1.5,n.beginPath(),n.moveTo(0,0),n.lineTo(u,0),n.stroke(),n.restore()},a=(c,h)=>{n.save(),n.beginPath(),n.rect(c%2*512,(1-Math.floor(c/2))*512,512,512),n.clip(),n.translate(c%2*512,(1-Math.floor(c/2))*512),h(),n.restore()};a(0,()=>{for(let c=0;c<7;c++){let h=-Math.PI/2+(c-3)*.26+(s()-.5)*.14,u=(350+s()*110)*(1-Math.abs(c-3)*.07),d=(s()-.5)*8e-4,f=512/2+(c-3)*6,p=506,x=h,g=1;n.strokeStyle="rgb(105,105,105)",n.lineWidth=3,n.beginPath(),n.moveTo(f,p);let m=[];for(let y=0;y<u;y+=6)f+=Math.cos(x)*6,p+=Math.sin(x)*6,x+=d*6,n.lineTo(f,p),y>40&&y%30===0&&m.push([f,p,x]);n.stroke();for(let[y,_,v]of m)g=-g,o(y,_,62+s()*34,19+s()*9,v+g*(.55+s()*.5),.6+s()*.4),s()<.55&&o(y,_,54+s()*30,17+s()*8,v-g*(.5+s()*.5),.55+s()*.4);o(f,p,70+s()*20,22,x,.9)}}),a(1,()=>{n.lineCap="round";for(let c=0;c<7;c++){let h=-Math.PI/2+(c-3)*.3+(s()-.5)*.16,u=250+s()*190,d=(s()-.5)*.0016,f=512/2+(c-3)*9,p=504,x=h;for(let g=0;g<u;g+=4.5){f+=Math.cos(x)*4.5,p+=Math.sin(x)*4.5,x+=d*4.5;let m=.55+.45*Math.min(1,(u-g)/90);for(let y of[-1,1]){let _=x+y*(.45+s()*.5),v=(40+s()*30)*m,w=Math.round(255*(.5+s()*.5));n.strokeStyle=`rgb(${w},${w},${w})`,n.lineWidth=1.9+s()*1.1,n.beginPath(),n.moveTo(f,p),n.lineTo(f+Math.cos(_)*v,p+Math.sin(_)*v),n.stroke()}}}}),a(2,()=>{for(let c=0;c<7;c++){let h=40+c*72+(s()-.5)*30;for(let u=0;u<26;u++){let d=502-u*19-s()*8,f=u%2?1:-1;o(h+(s()-.5)*8,d,44+s()*18,6+s()*3,-Math.PI/2+f*(.35+s()*.3),.6+s()*.4)}}}),a(3,()=>{for(let c=0;c<14;c++){let h=s()*6.283,u=Math.sqrt(s())*200;o(512/2+Math.cos(h)*u,512/2+Math.sin(h)*u,60+s()*30,16+s()*6,s()*6.283,.38+s()*.2)}for(let c=0;c<150;c++){let h=s()*6.283,u=Math.sqrt(s())*232,d=512/2+Math.cos(h)*u,f=512/2+Math.sin(h)*u,p=.72+s()*.28,x=.9+s()*.5;for(let g=0;g<5;g++){let m=g*1.2566+h,y=Math.round(255*p);n.fillStyle=`rgb(${y},${y},${y})`,n.beginPath(),n.ellipse(d+Math.cos(m)*11*x,f+Math.sin(m)*11*x,12*x,8.5*x,m,0,7),n.fill()}n.fillStyle="rgb(140,140,140)",n.beginPath(),n.arc(d,f,4.5*x,0,7),n.fill()}});let l=new Nn(t);return l.colorSpace=it,l.anisotropy=4,l}function Bm(r,e){let t=new rt({map:k1(),vertexColors:!0,alphaTest:.42,side:Mt,roughness:.75,envMapIntensity:.5});t.color.setRGB(2,2,2),t.alphaToCoverage=!!r;let n={uTime:e.time,uSunDir:e.sunDir};return Rn(t,"leaf",i=>{Object.assign(i.uniforms,n),i.vertexShader=`uniform float uTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        #ifdef USE_INSTANCING
          vec3 ipos = instanceMatrix[3].xyz;
        #else
          vec3 ipos = vec3(0.0);
        #endif
        float wph = uTime * 1.5 + ipos.x * 0.31 + ipos.z * 0.27;
        float sway = smoothstep(1.5, 7.0, position.y);
        transformed.x += (sin(wph + position.y * 0.45) * 0.05 + sin(wph * 2.3 + position.z * 1.7) * 0.016) * sway;
        transformed.z += cos(wph * 0.8 + position.y * 0.4) * 0.04 * sway;
        transformed += normal * (sin(uTime * 4.2 + dot(position, vec3(3.1, 2.3, 4.7))) * 0.012);
      }`),i.fragmentShader=`uniform vec3 uSunDir;
`+i.fragmentShader.replace("#include <alphatest_fragment>",`
        { vec2 px = vMapUv * 1024.0; float lod = max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px))))); diffuseColor.a *= 1.0 + lod * 0.45; }
        #include <alphatest_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
          float back = pow(max(dot(-normalize(vViewPosition), sunV), 0.0), 3.0);
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.93, 0.7) * (back * 1.3); }`)}),sn(t)}function Hm(r){let e=new rt({vertexColors:!0,roughness:.95,envMapIntensity:.35});return e.color.setRGB(.6,.62,.52),Rn(e,"blob",t=>{t.uniforms.uNoise={value:r},t.vertexShader=Ol+t.vertexShader.replace("#include <project_vertex>",Fl),t.fragmentShader=`varying vec3 vWPos;
uniform sampler2D uNoise;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      { float n1 = texture2D(uNoise, vWPos.xz * 0.21 + vWPos.y * 0.13).r, n2 = texture2D(uNoise, vWPos.zy * 0.9 + vWPos.x * 0.7).r;
        diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.3, 0.7, n1 * 0.6 + n2 * 0.4); }`)}),sn(e)}function Vm(){let r=document.getElementById("asset-grassmask");return(r?Promise.resolve(JSON.parse(r.textContent)):fetch("assets/tex/grassmask.json").then(t=>t.json())).then(t=>new Promise((n,i)=>{new Lr().load(zm("grassmask.png"),s=>{let o=new Dt(s);o.colorSpace=ii,o.minFilter=Xe,o.magFilter=Xe,o.generateMipmaps=!1,o.needsUpdate=!0,n(Object.assign({texture:o},t))},void 0,i)}))}function z1(r,e,t){let n=[0,.38,.72,1],i=new Float32Array(7*3);for(let h=0;h<7;h++)i[h*3]=h===6?0:h&1?.5:-.5,i[h*3+1]=n[h===6?3:h>>1];let s=new Float32Array(r*4),o=new Float32Array(r*3),a=t>>>0,l=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let h=0;h<r;h++)s[h*4]=l()*e,s[h*4+1]=l()*e,s[h*4+2]=l()*6.2832,s[h*4+3]=.7+l()*.6,o[h*3]=l(),o[h*3+1]=l(),o[h*3+2]=l();let c=new Dr;return c.setAttribute("position",new Qe(i,3)),c.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]),c.setAttribute("aRoot",new En(s,4)),c.setAttribute("aRnd",new En(o,3)),c.instanceCount=r,c.boundingSphere=new en(new R,1e6),c}var zl=class{constructor(e,t,n){this.scene=e,this.mask=t,this.time=n,this.meshes=[],this.cam={value:new $},this.level=0}configure(e){if(e===this.level)return;this.level=e;for(let n of this.meshes)this.scene.remove(n),n.geometry.dispose(),n.material.dispose();if(this.meshes=[],!e)return;let t=e>=3?[[24,300,.011,.115],[72,70,.021,.125],[200,12,.05,.135]]:e===2?[[22,200,.012,.115],[64,50,.023,.125],[150,9,.05,.135]]:[[20,120,.014,.115],[56,30,.027,.125]];t.forEach((n,i)=>{let[s,o,a,l]=n,c=i===0?0:t[i-1][0]*.42,h=z1(Math.round(s*s*o),s,101+i*31),u=this._material(s,a,l,c),d=new Ie(h,u);d.frustumCulled=!1,d.receiveShadow=!0,d.castShadow=!1,d.matrixAutoUpdate=!1,this.scene.add(d),this.meshes.push(d)})}setVisible(e){for(let t of this.meshes)t.visible=e}update(e){this.cam.value.set(e.x,e.z)}_material(e,t,n,i){let s=this.mask,o=new rt({color:16777215,roughness:.82,metalness:0,side:Mt,envMapIntensity:.45}),a={uCam:this.cam,uTime:this.time,uMask:{value:s.texture},uMaskRect:{value:new Ye(s.x0,s.y0,1/s.w,1/s.h)},uPatch:{value:new Ye(e,t,n,i)}};return Rn(o,"grass",l=>{Object.assign(l.uniforms,a),l.vertexShader=`attribute vec4 aRoot; attribute vec3 aRnd;
        uniform vec2 uCam; uniform float uTime; uniform sampler2D uMask; uniform vec4 uMaskRect; uniform vec4 uPatch;
        varying float vBlade; varying vec3 vRnd;
        `+l.vertexShader.replace("#include <beginnormal_vertex>",`
          float bAng = aRoot.z;
          vec3 objectNormal = normalize(vec3(sin(bAng) * 0.35, 1.0, cos(bAng) * 0.35));
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3(1.0, 0.0, 0.0);
          #endif`).replace("#include <begin_vertex>",`
          // wrap the blade's root around the camera
          vec2 w = mod(aRoot.xy - uCam, uPatch.x) - 0.5 * uPatch.x + uCam;
          float dist = distance(w, uCam);
          vec2 muv = vec2((w.x - uMaskRect.x) * uMaskRect.z, (-w.y - uMaskRect.y) * uMaskRect.w);
          vec2 mk = texture2D(uMask, muv).rg;
          float lawn = mk.r, wood = mk.g;
          float grow = step(aRnd.x, max(lawn, wood * 0.4));                  // thin out at the edges and under trees
          grow *= 1.0 - smoothstep(uPatch.x * 0.40, uPatch.x * 0.49, dist);  // fade out at the rim of the patch
          grow *= smoothstep(uPatch.w * 0.8, uPatch.w + 0.01, dist + 0.02);  // the denser inner ring takes over close up
          float t = position.y;
          float h = uPatch.z * aRoot.w * mix(0.65, 1.0, lawn) * grow;
          float wdt = uPatch.y * (1.0 - t * t * 0.85) * step(0.001, grow);
          vec2 face = vec2(cos(bAng), -sin(bAng));                           // direction across the blade
          vec2 lean = vec2(sin(bAng), cos(bAng));                            // direction the blade bends
          float gust = sin(uTime * 1.3 + w.x * 0.21 + w.y * 0.17) * 0.5 + sin(uTime * 2.9 + w.x * 0.9 - w.y * 0.6) * 0.22;
          float bend = (0.25 + aRnd.y * 0.55) * t * t * h + gust * t * t * h * 0.55;
          vec3 transformed = vec3(w.x + face.x * position.x * wdt + lean.x * bend, t * h, w.y + face.y * position.x * wdt + lean.y * bend + gust * t * t * h * 0.3);
          vBlade = t; vRnd = aRnd;`),l.fragmentShader=`varying float vBlade; varying vec3 vRnd;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec3 rootC = vec3(0.04, 0.10, 0.018), tipC = mix(vec3(0.085, 0.20, 0.034), vec3(0.14, 0.22, 0.05), vRnd.z * vRnd.z);
          diffuseColor.rgb = mix(rootC, tipC, vBlade) * (0.82 + 0.36 * vRnd.y);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize(vNormal);          // both faces of a blade are lit from above`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
  gl_FragColor.a = 0.25;      // occlusion mask for the post pass: blades take little screen-space AO`)}),sn(o)}};var xi=128,Fn=(()=>{let r=222*Math.PI/180,e=40*Math.PI/180;return new R(Math.sin(r)*Math.cos(e),Math.sin(e),-Math.cos(r)*Math.cos(e)).normalize()})(),fn={phone_low:{tex:0,models:!1,name:"\u624B\u673A\xB7\u6D41\u7545",shadow:0,shadowHalf:0,near:30,far:200,shrubs:0,props:110,pixelRatio:1,fog:240,aa:!1},phone:{tex:0,models:!1,name:"\u624B\u673A\xB7\u5747\u8861",shadow:0,shadowHalf:0,near:45,far:300,shrubs:0,props:160,pixelRatio:1.5,fog:360,aa:!1},phone_high:{tex:1,name:"\u624B\u673A\xB7\u7CBE\u7EC6",shadow:1024,shadowHalf:45,near:70,far:480,shrubs:60,props:240,pixelRatio:2,fog:560,aa:!1},low:{tex:1,name:"\u7535\u8111\xB7\u4F4E",shadow:0,shadowHalf:0,near:60,far:700,shrubs:0,props:300,pixelRatio:1,fog:900,aa:!0},medium:{tex:2,name:"\u7535\u8111\xB7\u4E2D",shadow:2048,shadowHalf:90,near:110,far:1200,shrubs:120,props:420,pixelRatio:1,fog:1500,aa:!0},high:{tex:2,name:"\u7535\u8111\xB7\u9AD8",csm:{cascades:3,size:2048,far:420,stagger:!0},post:{msaa:4,ao:1,bloom:!0,smaa:!0,smoke:24},pom:!0,grass:1,near:170,far:2200,shrubs:220,props:420,pixelRatio:1.5,fog:2400,aa:!0},ultra:{tex:2,name:"\u7535\u8111\xB7\u6781\u9AD8",csm:{cascades:4,size:4096,far:700,stagger:!0},post:{msaa:4,ao:2,bloom:!0,smaa:!0,smoke:40},pom:!0,grass:2,reflect:.5,near:260,far:3500,shrubs:320,props:420,pixelRatio:2,fog:3600,aa:!0},extreme:{tex:2,name:"\u7535\u8111\xB7\u6781\u81F4\uFF08RTX 5080 \u7EA7\uFF09",csm:{cascades:4,size:4096,far:1e3,stagger:!1},post:{msaa:8,ao:2,bloom:!0,smaa:!0,smoke:64},pom:!0,grass:3,reflect:1,near:420,far:3500,shrubs:480,props:700,pixelRatio:2,fog:3600,aa:!0}},B1={1:[1],2:[.12,1],3:[.045,.19,1],4:[.02,.07,.24,1]};function H1(r){if(r.attributes.normal)return;let e=r.attributes.position.array,t=r.index.array,n=e.length/3,i=new Float32Array(e.length);for(let o=0;o<t.length;o+=3){let a=t[o]*3,l=t[o+1]*3,c=t[o+2]*3,h=e[l]-e[a],u=e[l+1]-e[a+1],d=e[l+2]-e[a+2],f=e[c]-e[a],p=e[c+1]-e[a+1],x=e[c+2]-e[a+2],g=u*x-d*p,m=d*f-h*x,y=h*p-u*f;i[a]+=g,i[a+1]+=m,i[a+2]+=y,i[l]+=g,i[l+1]+=m,i[l+2]+=y,i[c]+=g,i[c+1]+=m,i[c+2]+=y}let s=new Int8Array(e.length);for(let o=0;o<n;o++){let a=i[o*3],l=i[o*3+1],c=i[o*3+2],h=Math.hypot(a,l,c)||1;s[o*3]=Math.round(a/h*127),s[o*3+1]=Math.round(l/h*127),s[o*3+2]=Math.round(c/h*127)}r.setAttribute("normal",new Qe(s,3,!0))}function V1(r){let e=r|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bl=class{constructor(e,t,n,i,s){this.renderer=e,this.scene=t,this.camera=n,this.man=i.manifest,this.bin=i.bin,this.q=s,this.materials=new kl(e,s.tex),this.materials.sunDir.value.copy(Fn),this.waterMeshes=[],this.waterLevel=0,this.frameNo=0,this.csm=null,this.sun=null,this.grass=null,this.reflectRT=null,this.staticGroup=new ft,t.add(this.staticGroup),this.instGroup=new ft,t.add(this.instGroup),this.cells=[],this.allowShrubs=!0,this.protoGeo={},this._lodT=0,this.stats={tris:0,meshes:0,instances:0}}setupSky(){let e=this.scene,t=this.q,n=new oe(13227746),i=new oe(3829685),s=new At({side:hn,depthWrite:!1,fog:!1,uniforms:{horizon:{value:n},zenith:{value:i},sun:{value:Fn}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vDir; uniform vec3 horizon; uniform vec3 zenith; uniform vec3 sun;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
        void main(){ vec3 d = normalize(vDir); float h = clamp(d.y, 0.0, 1.0);
          vec3 c = mix(horizon, zenith, pow(h, 0.5));
          c = mix(c, horizon * 0.92, smoothstep(0.0, -0.15, d.y));
          float s = max(dot(d, sun), 0.0);
          if (d.y > 0.01) {                       // fair-weather clouds on a flat layer overhead
            vec2 q = d.xz / (d.y + 0.18) * 1.15;
            float cov = smoothstep(0.5, 0.74, fbm(q + 2.7));
            float lit = smoothstep(0.35, 0.8, fbm(q + sun.xz * 0.12 + 2.7));
            vec3 cloud = mix(vec3(1.0, 0.98, 0.95), vec3(0.72, 0.76, 0.84), lit * 0.75) * (1.0 + 0.5 * pow(s, 6.0));
            c = mix(c, cloud, cov * 0.9 * smoothstep(0.01, 0.16, d.y));
          }
          c += vec3(1.0, 0.9, 0.7) * (pow(s, 350.0) * 6.0 + pow(s, 12.0) * 0.18);
          gl_FragColor = vec4(c, 1.0); }`});this.sky=new Ie(new Ui(1,24,12),s),this.sky.scale.setScalar(9e3),this.sky.frustumCulled=!1,this.sky.renderOrder=-1,e.add(this.sky),e.fog=new il(n.clone().multiplyScalar(.98),t.fog*.25,t.fog);let o=new Rr(this.renderer),a=new pi,l=this.sky.clone();l.scale.setScalar(50),a.add(l),e.environment=o.fromScene(a,.02,.1,100,{size:1024}).texture,e.environmentIntensity=1.15,o.dispose(),e.add(new ps(13623551,8354406,1))}setShadows(e){let t=this.scene;if(this.csm){this.csm.remove();for(let n of this.csm.lights)n.shadow.map&&n.shadow.map.dispose(),n.dispose();this.csm=null}if(this.sun&&(t.remove(this.sun),t.remove(this.sun.target),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.sun.dispose(),this.sun=null),e.csm){let n=e.csm;this.csm=new Nl({camera:this.camera,parent:t,cascades:n.cascades,maxFar:n.far,mode:"custom",shadowMapSize:n.size,lightDirection:Fn.clone().negate(),lightIntensity:3.1,lightNear:1,lightFar:2600,lightMargin:320,customSplitsCallback:(i,s,o,a)=>{for(let l of B1[i])a.push(l)}}),this.csm.fade=!0;for(let i of this.csm.lights)i.color.set(16773596);this._projKey="",this._ensureNormals()}else if(this.sun=new qn(16773596,3.1),this.sun.position.copy(Fn).multiplyScalar(400),t.add(this.sun),t.add(this.sun.target),e.shadow){let n=this.sun.shadow,i=e.shadowHalf;this.sun.castShadow=!0,n.mapSize.set(e.shadow,e.shadow),Object.assign(n.camera,{left:-i,right:i,top:i,bottom:-i,near:50,far:900}),n.camera.updateProjectionMatrix(),n.bias=-4e-4,n.normalBias=.06,this.shadowHalf=i,this._ensureNormals()}km(n=>this._shadowSetup(n));for(let n of this.cells)for(let i of n.far||[])i.castShadow=!!e.csm&&i.userData.kind==="tree"}_shadowSetup(e){let t=this.csm;if(t){vs(e,{USE_CSM:1,CSM_CASCADES:t.cascades,CSM_FADE:""});let n=[];Rn(e,"csm",i=>{t.getExtendedBreaks(n),i.uniforms.CSM_cascades={value:n},i.uniforms.cameraNear={value:t.camera.near},i.uniforms.shadowFar={value:Math.min(t.camera.far,t.maxFar)},t.shaders.set(e,i)},"csm"+t.cascades),t.shaders.set(e,null)}else vs(e,{USE_CSM:null,CSM_CASCADES:null,CSM_FADE:null}),Fm(e,"csm")}_csmBias(){let e=this.q.csm.size;for(let t of this.csm.lights){let n=t.shadow.camera,i=(n.right-n.left)/e;t.shadow.bias=-(i*1.2+.012)/(n.far-n.near),t.shadow.normalBias=i*1.8+.004}}_ensureNormals(){for(let e of this.staticGroup.children)H1(e.geometry)}update(e,t){if(this.frameNo++,this.csm){let n=this.csm,i=e.fov+"|"+e.aspect+"|"+e.far;i!==this._projKey&&(this._projKey=i,n.updateFrustums(),this._csmBias()),e.updateMatrixWorld(),n.update();let s=n.lights[n.lights.length-1].shadow;e.getWorldDirection(td);let o=!this._lastDir||td.dot(this._lastDir)<.9995||e.position.distanceToSquared(this._lastPos)>1;this._lastDir||(this._lastDir=new R,this._lastPos=new R),this._lastDir.copy(td),this._lastPos.copy(e.position),s.autoUpdate=!this.q.csm.stagger,this.q.csm.stagger&&(o||!s.map||this.frameNo%2===0)&&(s.needsUpdate=!0)}else this.followShadow(e.position);this.grass&&this.grass.update(e.position),this.updateLOD(e.position,t)}applyQuality(e){this.q=e,this.materials.setLevel(e.tex),this.materials.setPom(!!e.pom),this.setShadows(e),this.grass&&this.grass.configure(e.grass||0),this.setReflection(e.reflect||0);let t=e.post&&e.post.msaa>0||this.renderer.getContextAttributes().antialias;this.matVeg&&this.matVeg[1].alphaToCoverage!==!!t&&(this.matVeg[1].alphaToCoverage=!!t,this.matVeg[1].needsUpdate=!0),this._lodT=0}initGrass(e){this.grass=new zl(this.scene,e,this.materials.time),this.grass.configure(this.q.grass||0)}setReflection(e){if(this.reflectRT&&(this.reflectRT.dispose(),this.reflectRT=null),this.reflectScale=this.waterMeshes.length?e:0,this.materials.setPlanar(!!this.reflectScale),!this.reflectScale)return;let t=this.renderer.getDrawingBufferSize(new $);this.reflectRT=new Nt(Math.max(2,Math.round(t.x*e)),Math.max(2,Math.round(t.y*e)),{type:qt,minFilter:Xe,magFilter:Xe}),this.materials.reflect.tex.value=this.reflectRT.texture,this.mirrorCam||(this.mirrorCam=new Lt)}renderReflection(e){if(!this.reflectRT)return!1;let t=this.waterLevel,n=e.position;if(n.y-t<.05)return!1;e.updateMatrixWorld(),Gm.setFromProjectionMatrix(G1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let i=!1;for(let p of this.waterMeshes)if(Gm.intersectsObject(p)&&(ed.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),ed.distanceTo(n)<520)){i=!0;break}if(!i)return!1;let s=this.mirrorCam,o=W1.extractRotation(e.matrixWorld),a=ed.set(0,0,-1).applyMatrix4(o).add(n);s.position.set(n.x,2*t-n.y,n.z),s.up.set(0,1,0).applyMatrix4(o),s.up.y=-s.up.y,s.lookAt(a.x,2*t-a.y,a.z),s.fov=e.fov,s.aspect=e.aspect,s.near=e.near,s.far=Math.min(e.far,900),s.updateProjectionMatrix(),s.updateMatrixWorld(),this.materials.reflect.matrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),Ho.set(q1,-t).applyMatrix4(s.matrixWorldInverse);let l=s.projectionMatrix.elements,c=X1.set(Ho.normal.x,Ho.normal.y,Ho.normal.z,Ho.constant),h=(Math.sign(c.x)+l[8])/l[0],u=(Math.sign(c.y)+l[9])/l[5],d=(1+l[10])/l[14];c.multiplyScalar(2/(c.x*h+c.y*u-c.z+c.w*d)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1-.003,l[14]=c.w;let f=this.renderer;for(let p of this.waterMeshes)p.visible=!1;this.grass&&this.grass.setVisible(!1),f.setRenderTarget(this.reflectRT),f.clear(),f.render(this.scene,s),f.setRenderTarget(null);for(let p of this.waterMeshes)p.visible=!0;return this.grass&&this.grass.setVisible(!0),!0}followShadow(e){if(!this.q.shadow||!this.sun)return;let t=this.shadowHalf*2/this.q.shadow,n=Math.round(e.x/t/8)*t*8,i=Math.round(e.z/t/8)*t*8;this.sun.target.position.set(n,0,i),this.sun.position.set(n+Fn.x*450,Fn.y*450,i+Fn.z*450),this.sun.target.updateMatrixWorld()}async buildStatic(e,t){let n=this.man,i=this.bin,s=n.span/65535,o=n.yspan/65535,a=new Set(["asphalt","parking","paving","plaza","grass","forest_floor","ground_campus","ground_context","dirt","track_red","turf","court_green","court_blue","court_red","line_white","line_yellow","water","rail_bed","glass","glass_blue","spandrel","lotus_leaf","lotus_pink","plinth"]),l=0;for(let c of n.chunks){l++;let h=n.materials[c.m];if(t&&!c.g){let f=(c.t[0]+.5)*n.tile,p=(c.t[1]+.5)*n.tile;if(Math.hypot(f-t.x,p-t.z)>t.r+n.tile*.75)continue}let u=new _t,d;if(c.g)u.setAttribute("position",new Qe(new Float32Array(i,c.v[0],c.v[1]*3),3)),u.setIndex(new Qe(new Uint32Array(i,c.i[0],c.i[1]),1)),d=new Ie(u,this.materials.get(h.name,h.color));else{let f=new Uint16Array(i,c.v[0],c.v[1]*3),p=new Uint16Array(i,c.i[0],c.i[1]);if(n.delta&&!c._decoded){for(let x=3;x<f.length;x++)f[x]=f[x]+f[x-3]&65535;for(let x=1;x<p.length;x++)p[x]=p[x]+p[x-1]&65535;c._decoded=!0}u.setAttribute("position",new Qe(f,3)),u.setIndex(new Qe(p,1)),d=new Ie(u,this.materials.get(h.name,h.color)),d.position.set(c.t[0]*n.tile-n.margin,n.ymin,c.t[1]*n.tile-n.margin),d.scale.set(s,o,s)}u.computeBoundingSphere(),d.matrixAutoUpdate=!1,d.updateMatrix(),d.receiveShadow=!0,d.castShadow=!a.has(h.name)&&!c.g,h.name==="water"&&(u.computeBoundingBox(),d.updateMatrixWorld(!0),this.waterLevel=Math.max(this.waterMeshes.length?this.waterLevel:-1e9,u.boundingBox.max.y*d.scale.y+d.position.y),this.waterMeshes.push(d)),this.staticGroup.add(d),this.stats.tris+=c.i[1]/3,this.stats.meshes++,l%150===0&&(e(l/n.chunks.length),await new Promise(f=>setTimeout(f,0)))}}_proto(e){if(this.protoGeo[e])return this.protoGeo[e];let t=this.man.protos[e],n=this.bin,i=new _t;i.setAttribute("position",new Qe(new Float32Array(n,t.v[0],t.v[1]*3),3)),i.setAttribute("color",new Qe(new Uint8Array(n,t.c[0],t.c[1]*3),3,!0));let s=new Uint32Array(n,t.i[0],t.i[1]);if(i.setIndex(new Qe(s,1)),e.startsWith("far_"))i.computeVertexNormals();else if(t.wood<t.i[1]){i.setAttribute("uv",new Qe(new Float32Array(n,t.uv[0],t.uv[1]*2),2)),i.addGroup(0,t.wood,0),i.addGroup(t.wood,t.i[1]-t.wood,1),i.computeVertexNormals();let o=i.attributes.position.array,a=i.attributes.normal.array,l=0,c=1/0,h=0;for(let d=t.wood;d<s.length;d+=6){let f=o[s[d]*3+1];l+=f,c=Math.min(c,f),h++}l=h?l/h:0;let u=l-(l-c)*.35;for(let d=t.wood;d<s.length;d+=6){let f=[s[d],s[d+1],s[d+2],s[d+5]],p=0,x=0,g=0;for(let y of f)p+=o[y*3],x+=o[y*3+1],g+=o[y*3+2];p/=4,x=x/4-u,g/=4;let m=Math.hypot(p,x,g)||1;for(let y of f)a[y*3]=p/m,a[y*3+1]=x/m,a[y*3+2]=g/m}i.attributes.normal.needsUpdate=!0}else i.computeVertexNormals();return i.computeBoundingSphere(),this.protoGeo[e]=i}buildInstances(e){let t=this.man,n=this.bin,i=this.q,s=i.post&&i.post.msaa>0||this.renderer.getContextAttributes().antialias;this.matVeg=[this.materials.get("bark"),Bm(s,this.materials)],this.matBlob=Hm(this.materials.noise),this.matProp=sn(new rt({vertexColors:!0,flatShading:!0,roughness:.5,metalness:.25,side:Mt,envMapIntensity:.7}));let o=new Map,a=(y,_)=>{let v=Math.floor(y/xi)+","+Math.floor(_/xi),w=o.get(v);return w||(w={cx:(Math.floor(y/xi)+.5)*xi,cz:(Math.floor(_/xi)+.5)*xi,sets:[]},o.set(v,w)),w},l=V1(2026);for(let y=0;y<t.sets.length;y++){let _=t.sets[y];if(_.kind==="shrub"&&!this.allowShrubs)continue;let v=new Float32Array(n,_.pts[0],_.pts[1]*_.stride),w=_.stride;for(let b=0;b<_.pts[1];b++){let T=v[b*w],E=-v[b*w+1],M=v[b*w+2];if(e&&Math.hypot(T-e.x,E-e.z)>e.r)continue;let S=a(T,E),P=S.sets[y];P||(P=S.sets[y]={set:_,items:[]});let I=_.kind==="tree"||_.kind==="shrub";P.items.push({x:T,y:M,z:E,rot:I?l()*6.283:v[b*w+3],scale:I?v[b*w+3]:v[b*w+4],variant:Math.floor(l()*_.near.length),tint:l()})}}this.cells=[...o.values()];let c=[[.86,.86,.85],[.05,.05,.06],[.55,.56,.58],[.22,.23,.25],[.5,.06,.05],[.06,.14,.38],[.42,.35,.26],[.07,.25,.16]],h=[[.06,.06,.07],[.85,.62,.06],[.08,.34,.66],[.5,.52,.55],[.55,.07,.06],[.08,.44,.25]],u=new ue,d=new st,f=new R(0,1,0),p=new R,x=new R,g=new oe,m=(y,_,v,w,b)=>{let T=w?v.filter(w):v;if(!T.length)return null;let E=new Ni(y,_,T.length);return T.forEach((M,S)=>{d.setFromAxisAngle(f,M.rot),u.compose(p.set(M.x,M.y,M.z),d,x.setScalar(M.scale)),E.setMatrixAt(S,u),E.setColorAt(S,M.color)}),E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere(),E.castShadow=b,E.receiveShadow=!0,E.matrixAutoUpdate=!1,this.instGroup.add(E),this.stats.instances+=T.length,E};for(let y of this.cells){y.far=[],y.near=[],y.nearBuilt=!1,y.props=[];for(let _ of y.sets){if(!_)continue;let v=_.set;for(let w of _.items)if(v.kind==="\u6C7D\u8F66"){let b=c[Math.floor(w.tint*c.length)];w.color=g.setRGB(b[0],b[1],b[2],it).clone()}else if(v.kind==="\u81EA\u884C\u8F66"){let b=h[Math.floor(w.tint*h.length)];w.color=g.setRGB(b[0],b[1],b[2],it).clone()}else{let b=.82+.36*w.tint;w.color=new oe(b*(.95+.1*w.tint),b,b*.95)}if(v.kind==="tree"||v.kind==="shrub"){let w=m(this._proto(v.far),this.matBlob,_.items,null,!1);w&&(w.userData.kind=v.kind,y.far.push(w)),_.cell=y,y.near.push(_)}else{let w=m(this._proto(v.near[0]),this.matProp,_.items,null,v.kind!=="\u81EA\u884C\u8F66");w&&(w.userData.kind=v.kind,y.props.push(w))}}}this._make=m}updateLOD(e,t){if(this.materials.time.value+=t,this._lodT-=t,this._lodT>0)return;this._lodT=.25;let n=this.q;for(let i of this.cells){let s=Math.hypot(i.cx-e.x,i.cz-e.z),o=s<n.near+xi*.5;if(o&&!i.nearBuilt){i.nearMeshes=[];for(let a of i.near)a.set.near.forEach((l,c)=>{let h=this._make(this._proto(l),this.matVeg,a.items,u=>u.variant===c,a.set.kind==="tree");h&&(h.userData.kind=a.set.kind,i.nearMeshes.push(h))});i.nearBuilt=!0}if(i.nearMeshes)for(let a of i.nearMeshes)a.visible=o&&(a.userData.kind!=="shrub"||s<n.shrubs+xi*.5);for(let a of i.far)a.visible=!o&&s<n.far&&(a.userData.kind!=="shrub"||s<n.shrubs+xi);for(let a of i.props)a.visible=s<(a.userData.kind==="\u6C7D\u8F66"?Math.max(n.props,Math.min(n.far,900)):n.props)+xi*.5}}},Gm=new Os,G1=new ue,W1=new ue,ed=new R,X1=new Ye,Ho=new ni,q1=new R(0,1,0),td=new R;var Fr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Y1=new ls(-1,1,1,-1,0,1),nd=class extends _t{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},j1=new nd,ys=class{constructor(e){this._mesh=new Ie(j1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Y1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new $},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ue},cameraProjectionMatrixInverse:{value:new ue},cameraWorldMatrix:{value:new ue},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Go={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Hl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Wm(r=5){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=K1(e),n=t.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new R(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*.5+.5)*255,i[o*4+1]=(c.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}let s=new Jt(i,e,e);return s.wrapS=kt,s.wrapT=kt,s.needsUpdate=!0,s}function K1(r){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),s=e-1;for(let o=1;o<=t;){if(i===-1&&s===e?(s=e-2,i=0):(s===e&&(s=0),i<0&&(i=e-1)),n[i*e+s]!==0){s-=2,i++;continue}else n[i*e+s]=o++;s++,i--}return n}var Wo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:id(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new $},cameraProjectionMatrixInverse:{value:new ue},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function id(r,e,t){let n=Z1(r,e,t),i="vec3[SAMPLES](";for(let s=0;s<r;s++){let o=n[s];i+=`vec3(${o.x}, ${o.y}, ${o.z})${s<r-1?",":")"}`}return i}function Z1(r,e,t){let n=[];for(let i=0;i<r;i++){let s=2*Math.PI*e*i/r,o=Math.pow(i/(r-1),t);n.push(new R(Math.cos(s),Math.sin(s),o))}return n}var Vl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,s){return e[0]*t+e[1]*n+e[2]*i+e[3]*s}noise(e,t){let n,i,s,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,x=t-f,g,m;p>x?(g=1,m=0):(g=0,m=1);let y=p-g+h,_=x-m+h,v=p-1+2*h,w=x-1+2*h,b=l&255,T=c&255,E=this.perm[b+this.perm[T]]%12,M=this.perm[b+g+this.perm[T+m]]%12,S=this.perm[b+1+this.perm[T+1]]%12,P=.5-p*p-x*x;P<0?n=0:(P*=P,n=P*P*this.dot(this.grad3[E],p,x));let I=.5-y*y-_*_;I<0?i=0:(I*=I,i=I*I*this.dot(this.grad3[M],y,_));let D=.5-v*v-w*w;return D<0?s=0:(D*=D,s=D*D*this.dot(this.grad3[S],v,w)),70*(n+i+s)}noise3d(e,t,n){let i,s,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,x=h-p,g=u-p,m=d-p,y=e-x,_=t-g,v=n-m,w,b,T,E,M,S;y>=_?_>=v?(w=1,b=0,T=0,E=1,M=1,S=0):y>=v?(w=1,b=0,T=0,E=1,M=0,S=1):(w=0,b=0,T=1,E=1,M=0,S=1):_<v?(w=0,b=0,T=1,E=0,M=1,S=1):y<v?(w=0,b=1,T=0,E=0,M=1,S=1):(w=0,b=1,T=0,E=1,M=1,S=0);let P=y-w+f,I=_-b+f,D=v-T+f,k=y-E+2*f,W=_-M+2*f,B=v-S+2*f,Z=y-1+3*f,H=_-1+3*f,ee=v-1+3*f,ae=h&255,ye=u&255,Ee=d&255,Be=this.perm[ae+this.perm[ye+this.perm[Ee]]]%12,Y=this.perm[ae+w+this.perm[ye+b+this.perm[Ee+T]]]%12,ne=this.perm[ae+E+this.perm[ye+M+this.perm[Ee+S]]]%12,_e=this.perm[ae+1+this.perm[ye+1+this.perm[Ee+1]]]%12,re=.6-y*y-_*_-v*v;re<0?i=0:(re*=re,i=re*re*this.dot3(this.grad3[Be],y,_,v));let Ae=.6-P*P-I*I-D*D;Ae<0?s=0:(Ae*=Ae,s=Ae*Ae*this.dot3(this.grad3[Y],P,I,D));let Le=.6-k*k-W*W-B*B;Le<0?o=0:(Le*=Le,o=Le*Le*this.dot3(this.grad3[ne],k,W,B));let Oe=.6-Z*Z-H*H-ee*ee;return Oe<0?a=0:(Oe*=Oe,a=Oe*Oe*this.dot3(this.grad3[_e],Z,H,ee)),32*(i+s+o+a)}noise4d(e,t,n,i){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(e+t+n+i)*l,g=Math.floor(e+x),m=Math.floor(t+x),y=Math.floor(n+x),_=Math.floor(i+x),v=(g+m+y+_)*c,w=g-v,b=m-v,T=y-v,E=_-v,M=e-w,S=t-b,P=n-T,I=i-E,D=M>S?32:0,k=M>P?16:0,W=S>P?8:0,B=M>I?4:0,Z=S>I?2:0,H=P>I?1:0,ee=D+k+W+B+Z+H,ae=o[ee][0]>=3?1:0,ye=o[ee][1]>=3?1:0,Ee=o[ee][2]>=3?1:0,Be=o[ee][3]>=3?1:0,Y=o[ee][0]>=2?1:0,ne=o[ee][1]>=2?1:0,_e=o[ee][2]>=2?1:0,re=o[ee][3]>=2?1:0,Ae=o[ee][0]>=1?1:0,Le=o[ee][1]>=1?1:0,Oe=o[ee][2]>=1?1:0,wt=o[ee][3]>=1?1:0,Je=M-ae+c,Rt=S-ye+c,U=P-Ee+c,rn=I-Be+c,je=M-Y+2*c,Ke=S-ne+2*c,Pe=P-_e+2*c,mt=I-re+2*c,Ce=M-Ae+3*c,L=S-Le+3*c,A=P-Oe+3*c,z=I-wt+3*c,K=M-1+4*c,Q=S-1+4*c,j=P-1+4*c,Me=I-1+4*c,ce=g&255,de=m&255,qe=y&255,ie=_&255,xe=a[ce+a[de+a[qe+a[ie]]]]%32,De=a[ce+ae+a[de+ye+a[qe+Ee+a[ie+Be]]]]%32,Ue=a[ce+Y+a[de+ne+a[qe+_e+a[ie+re]]]]%32,ve=a[ce+Ae+a[de+Le+a[qe+Oe+a[ie+wt]]]]%32,et=a[ce+1+a[de+1+a[qe+1+a[ie+1]]]]%32,Fe=.6-M*M-S*S-P*P-I*I;Fe<0?h=0:(Fe*=Fe,h=Fe*Fe*this.dot4(s[xe],M,S,P,I));let at=.6-Je*Je-Rt*Rt-U*U-rn*rn;at<0?u=0:(at*=at,u=at*at*this.dot4(s[De],Je,Rt,U,rn));let N=.6-je*je-Ke*Ke-Pe*Pe-mt*mt;N<0?d=0:(N*=N,d=N*N*this.dot4(s[Ue],je,Ke,Pe,mt));let le=.6-Ce*Ce-L*L-A*A-z*z;le<0?f=0:(le*=le,f=le*le*this.dot4(s[ve],Ce,L,A,z));let X=.6-K*K-Q*Q-j*j-Me*Me;return X<0?p=0:(X*=X,p=X*X*this.dot4(s[et],K,Q,j,Me)),27*(h+u+d+f+p)}};var kr=class r extends Fr{constructor(e,t,n,i,s,o,a){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Wm(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Nt(this.width,this.height,{type:qt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},Vo.defines),uniforms:Un.clone(Vo.uniforms),vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:Gt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new gl,this.normalMaterial.blending=Gt,this.pdMaterial=new At({defines:Object.assign({},Wo.defines),uniforms:Un.clone(Wo.uniforms),vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},Go.defines),uniforms:Un.clone(Go.uniforms),vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,blending:Gt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Un.clone(Vl.uniforms),vertexShader:Vl.vertexShader,fragmentShader:Vl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:wl,blendDst:xs,blendEquation:bn,blendSrcAlpha:Sl,blendDstAlpha:xs,blendEquationAlpha:bn}),this.blendMaterial=new At({uniforms:Un.clone(Hl.uniforms),vertexShader:Hl.vertexShader,fragmentShader:Hl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Co,blendSrc:wl,blendDst:xs,blendEquation:bn,blendSrcAlpha:Sl,blendDstAlpha:xs,blendEquationAlpha:bn}),this.fsQuad=new ys(null),this.originalClearColor=new oe,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new cs,this.depthTexture.format=os,this.depthTexture.type=rs,this.normalRenderTarget=new Nt(this.width,this.height,{minFilter:It,magFilter:It,type:qt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=id(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Gt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Gt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Gt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,i,s){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,i,s){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,s=t.clearAlpha||s,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let i=t.get(n);n.visible=i}),t.clear()}generateNoise(e=64){let t=new Gl,n=e*e*4,i=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;i[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,i[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new Jt(i,e,e,cn,ai);return s.wrapS=kt,s.wrapT=kt,s.needsUpdate=!0,s}};kr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Xo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new $(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},qo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new $(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Wl={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new $(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Xl=class extends Fr{constructor(e,t){super(),this.edgesRT=new Nt(e,t,{depthBuffer:!1,type:qt}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Nt(e,t,{depthBuffer:!1,type:qt}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new Dt,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=Xe,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let s=new Image;s.src=this.getSearchTexture(),s.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new Dt,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=s,this.searchTexture.magFilter=It,this.searchTexture.minFilter=It,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Un.clone(Xo.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new At({defines:Object.assign({},Xo.defines),uniforms:this.uniformsEdges,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this.uniformsWeights=Un.clone(qo.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new At({defines:Object.assign({},qo.defines),uniforms:this.uniformsWeights,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this.uniformsBlend=Un.clone(Wl.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new At({uniforms:this.uniformsBlend,vertexShader:Wl.vertexShader,fragmentShader:Wl.fragmentShader}),this.fsQuad=new ys(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var ql=new R,J1=new R,Xm=new R,Q1="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$1=`
  varying vec2 vUv; uniform sampler2D tScene; uniform sampler2D tAO; uniform float uAO;
  #if defined(SMOKE) || defined(ATMOS)
    uniform sampler2D tDepth; uniform mat4 uProjInv; uniform mat4 uViewInv; uniform vec3 uCam;
    uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uFogCol; uniform vec2 uFog; uniform float uHaze;
  #endif
  #ifdef SMOKE
    // ray-marched smoke clouds: up to 8 spheres of noisy density, lit by sky and sun with a two-tap shadow toward the sun
    uniform sampler3D tNoise; uniform vec4 uSm[8]; uniform vec4 uSmP[8]; uniform int uSmN;
    uniform vec3 uSky; uniform vec3 uGround; uniform float uTime;
    float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
    float dens(vec3 p, vec4 s, vec4 sp){
      vec3 d = p - s.xyz; d.y *= 1.3;
      float r = length(d) / s.w;
      if (r >= 1.0) return 0.0;
      vec3 w = vec3(0.0, -uTime * 0.05, 0.0);                          // the billows drift slowly upwards
      float n = texture(tNoise, p * 0.09 + vec3(sp.y, sp.y * 0.61, 0.0) + w * 0.09).r;     // lumps of about 3 m
      float m = texture(tNoise, p * 0.25 + vec3(sp.y * 0.37, 0.0, sp.y) + w * 0.25).r;     // billows of about 1 m
      float f = texture(tNoise, p * 0.12 + w * 0.3).g;                                     // wisps
      float shape = (1.0 - r) * 2.1 - 0.18 + (n - 0.5) * 1.5 + (m - 0.5) * 0.9 + (f - 0.5) * 0.35;
      return clamp(shape * 1.3, 0.0, 1.0) * sp.x;
    }
    vec4 smoke(vec3 ro, vec3 rd, float tMax){
      vec3 col = vec3(0.0); float T = 1.0;
      float j = ign(gl_FragCoord.xy + fract(uTime * 7.0) * 61.0);
      for (int i = 0; i < 8; i++) {
        if (i >= uSmN) break;
        vec4 s = uSm[i], sp = uSmP[i];
        vec3 oc = ro - s.xyz; float b = dot(oc, rd), c = dot(oc, oc) - s.w * s.w, h = b * b - c;
        if (h <= 0.0) continue;
        h = sqrt(h);
        float t0 = max(-b - h, 0.0), t1 = min(-b + h, tMax);
        if (t1 <= t0) continue;
        float dt = (t1 - t0) / float(SMOKE_STEPS), t = t0 + dt * j;
        vec3 cc = vec3(0.0); float tc = 1.0;
        for (int k = 0; k < SMOKE_STEPS; k++) {
          vec3 p = ro + rd * t;
          float d = dens(p, s, sp);
          if (d > 0.002) {
            float ls = dens(p + uSun * 0.8, s, sp) + 0.8 * dens(p + uSun * 2.2, s, sp);
            float hgt = clamp((p.y - s.y) / s.w * 0.5 + 0.5, 0.0, 1.0);
            vec3 L = mix(uGround, uSky, hgt) * (0.45 + 0.55 * hgt) + uSunCol * exp(-ls * 3.2) * 0.9;
            float a = 1.0 - exp(-d * 3.0 * dt);
            cc += tc * a * 0.62 * L;
            tc *= 1.0 - a;
            if (tc < 0.004) break;
          }
          t += dt;
        }
        float f = smoothstep(uFog.x, uFog.y, t0);
        col += T * mix(cc, uFogCol * (1.0 - tc), f);
        T *= tc;
        if (T < 0.004) break;
      }
      return vec4(col, T);
    }
  #endif
  void main(){
    vec4 c = texture2D(tScene, vUv);
    float ao = texture2D(tAO, vUv).r;
    // occlusion mostly dims ambient light: let strongly lit pixels keep more of their brightness.
    // the scene's alpha channel is an occlusion mask (grass writes a low value, blades would otherwise look dirty)
    float lum = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
    float k = uAO * clamp(c.a, 0.0, 1.0) * (1.0 - 0.45 * smoothstep(0.35, 1.6, lum));
    vec3 col = c.rgb * mix(1.0, ao, k);
    #if defined(SMOKE) || defined(ATMOS)
      float z = texture2D(tDepth, vUv).x;
      vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); v /= v.w;
      vec3 rd = (uViewInv * v).xyz - uCam; float tMax = length(rd); rd /= tMax;
      bool sky = z >= 0.99999;
      #ifdef ATMOS
        // aerial perspective: a thin haze that thickens with distance, brighter and warmer towards the sun
        if (!sky) {
          float T = exp(-tMax * uHaze);
          float toSun = pow(max(dot(rd, uSun), 0.0), 6.0);
          col = col * T + mix(uFogCol, uSunCol * 0.95, toSun * 0.55) * (1.0 - T);
        }
      #endif
      #ifdef SMOKE
        if (uSmN > 0) {
          vec4 sm = smoke(uCam, rd, sky ? 1e5 : tMax);
          col = col * sm.a + sm.rgb;
        }
      #endif
    #endif
    gl_FragColor = vec4(col, 1.0);
  }`,qm=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; uniform float uKnee;
  vec3 s(float x, float y){ return texture2D(tSrc, vUv + vec2(x, y) * uTexel).rgb; }
  void main(){
    vec3 a = s(-2.0, 2.0), b = s(0.0, 2.0), c = s(2.0, 2.0), d = s(-2.0, 0.0), e = s(0.0, 0.0), f = s(2.0, 0.0);
    vec3 g = s(-2.0, -2.0), h = s(0.0, -2.0), i = s(2.0, -2.0), j = s(-1.0, 1.0), k = s(1.0, 1.0), l = s(-1.0, -1.0), m = s(1.0, -1.0);
    vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
    #ifdef PREFILTER
      col = min(col, vec3(24.0));                                   // no fireflies
      float br = max(col.r, max(col.g, col.b));
      col *= smoothstep(uThreshold, uThreshold + uKnee, br);
    #endif
    gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  }`,eS=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uRadius;
  vec3 s(float x, float y){ return texture2D(tSrc, vUv + vec2(x, y) * uTexel * uRadius).rgb; }
  void main(){
    vec3 col = s(0.0, 0.0) * 4.0 + (s(-1.0, 0.0) + s(1.0, 0.0) + s(0.0, -1.0) + s(0.0, 1.0)) * 2.0 + s(-1.0, -1.0) + s(1.0, -1.0) + s(-1.0, 1.0) + s(1.0, 1.0);
    gl_FragColor = vec4(col / 16.0, 1.0);
  }`,tS=`
  varying vec2 vUv; uniform sampler2D tDepth; uniform mat4 uProjInv; uniform mat4 uViewInv; uniform vec3 uCam; uniform vec3 uSun;
  void main(){
    float z = texture2D(tDepth, vUv).x;
    if (z < 0.99999) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
    vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); v /= v.w;
    vec3 rd = normalize((uViewInv * vec4(v.xyz, 1.0)).xyz - uCam);
    float s = max(dot(rd, uSun), 0.0);
    gl_FragColor = vec4(vec3(pow(s, 28.0) * 0.35 + pow(s, 300.0) * 2.5), 1.0);
  }`,nS=`
  varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uSunUv; uniform float uLen;
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  void main(){
    vec2 d = (vUv - uSunUv) * uLen / 40.0;
    vec2 uv = vUv - d * ign(gl_FragCoord.xy);
    float w = 1.0; vec3 acc = vec3(0.0);
    for (int i = 0; i < 40; i++) { acc += texture2D(tSrc, uv).rgb * w; uv -= d; w *= 0.955; }
    gl_FragColor = vec4(acc / 40.0 * 2.5, 1.0);
  }`,iS=`
  varying vec2 vUv; uniform sampler2D tMain; uniform sampler2D tBloom; uniform float uBloom; uniform float uExposure;
  uniform float uContrast; uniform float uSaturation; uniform float uVignette; uniform float uGrain; uniform float uTime; uniform vec2 uTexel; uniform float uSharpen;
  uniform float uFlash; uniform float uHurt; uniform sampler2D tAfter; uniform float uAfter; uniform sampler2D tRays; uniform vec3 uRays;
  vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
  vec3 aces(vec3 color){
    const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
    const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
    color *= uExposure / 0.6;
    return clamp(outM * RRTAndODTFit(inM * color), 0.0, 1.0);
  }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){
    vec3 c = texture2D(tMain, vUv).rgb;
    if (uSharpen > 0.0) {         // contrast-adaptive sharpening, done in scene-linear light before tone mapping
      vec3 n = texture2D(tMain, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tMain, vUv - vec2(0.0, uTexel.y)).rgb
             + texture2D(tMain, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tMain, vUv - vec2(uTexel.x, 0.0)).rgb;
      vec3 d = c - n * 0.25;
      c = max(c + d * uSharpen / (1.0 + 6.0 * dot(abs(d), vec3(0.333))), vec3(0.0));
    }
    c += texture2D(tBloom, vUv).rgb * uBloom;
    c += texture2D(tRays, vUv).rgb * uRays;
    c = aces(c);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, uSaturation);
    c = (c - 0.5) * uContrast + 0.5;
    c = mix(c, c * vec3(1.02, 1.0, 0.97), smoothstep(0.3, 0.9, l));      // slightly warm highlights
    vec2 q = vUv - 0.5;
    c *= 1.0 - dot(q, q) * uVignette;
    if (uAfter > 0.0) c = mix(c, max(c, texture2D(tAfter, vUv).rgb * 1.15), uAfter);   // the burnt-in image of the moment of a flash
    c = mix(c, vec3(1.0), uFlash);                                         // flash grenade white-out
    c = mix(c, c * vec3(1.0, 0.55, 0.5), uHurt * smoothstep(0.1, 0.6, dot(q, q) * 2.2));
    c = clamp(c, 0.0, 1.0);
    c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
    c += (hash(vUv * 1024.0 + fract(uTime) * 17.0) - 0.5) * uGrain;
    gl_FragColor = vec4(c, 1.0);
  }`,sd=class extends kr{setGBuffer(e){this.depthTexture=e,this.normalTexture=void 0,this._renderGBuffer=!1,this.normalRenderTarget={depthTexture:e,dispose(){},setSize(){}};for(let t of[this.gtaoMaterial,this.pdMaterial])t.defines.NORMAL_VECTOR_TYPE=0,t.defines.DEPTH_SWIZZLING="x",t.uniforms.tNormal.value=null,t.uniforms.tDepth.value=e,t.needsUpdate=!0;this.depthRenderMaterial.uniforms.tDepth.value=e}};function _s(r,e,t){return new At({vertexShader:Q1,fragmentShader:r,uniforms:e,defines:t||{},depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Gt})}var Yl=class{constructor(e,t,n,i,s){this.renderer=e,this.scene=t,this.camera=n,this.overlayScene=i,this.overlayCamera=s,this.enabled=!1,this.opts={msaa:4,ao:1,bloom:!0,smaa:!0},this.size=new $(1,1),this.time=0,this.params={exposure:.95,ao:.85,bloom:.5,threshold:.95,knee:.9,contrast:1.03,saturation:1.05,vignette:.45,grain:.01,sharpen:.12,flash:0,hurt:0,after:0,rays:.4},this.smoke={list:[],noise:null,sun:new R(0,1,0),sunCol:new oe(1,1,1),sky:new oe(.5,.55,.6),ground:new oe(.3,.3,.28),steps:40};let o=new _t;o.setAttribute("position",new Qe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),o.setAttribute("uv",new Qe(new Float32Array([0,0,2,0,0,2]),2)),this.compositeMat=_s($1,{tScene:{value:null},tAO:{value:null},uAO:{value:0},tDepth:{value:null},tNoise:{value:null},uProjInv:{value:new ue},uViewInv:{value:new ue},uCam:{value:new R},uSm:{value:Array.from({length:8},()=>new Ye)},uSmP:{value:Array.from({length:8},()=>new Ye)},uSmN:{value:0},uSun:{value:new R},uSunCol:{value:new oe},uSky:{value:new oe},uGround:{value:new oe},uTime:{value:0},uFogCol:{value:new oe},uFog:{value:new $(1e5,1e6)},uHaze:{value:16e-5}}),this.backdrop=new Ie(o,this.compositeMat),this.backdrop.frustumCulled=!1,this.backdrop.renderOrder=-1e3,this.backdrop.visible=!1,i.add(this.backdrop),this.white=new Jt(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0,this.black=new Jt(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0,this.downFirst=_s(qm,{tSrc:{value:null},uTexel:{value:new $},uThreshold:{value:1},uKnee:{value:1}},{PREFILTER:""}),this.down=_s(qm,{tSrc:{value:null},uTexel:{value:new $},uThreshold:{value:1},uKnee:{value:1}}),this.up=_s(eS,{tSrc:{value:null},uTexel:{value:new $},uRadius:{value:1}}),this.up.blending=ss,this.up.transparent=!0,this.finalMat=_s(iS,{tMain:{value:null},tBloom:{value:this.black},uBloom:{value:0},uExposure:{value:1},uContrast:{value:1},uSaturation:{value:1},uVignette:{value:0},uGrain:{value:0},uTime:{value:0},uTexel:{value:new $},uSharpen:{value:0},uFlash:{value:0},uHurt:{value:0},tAfter:{value:this.black},uAfter:{value:0},tRays:{value:this.black},uRays:{value:new R}}),this.rayMask=_s(tS,{tDepth:{value:null},uProjInv:{value:new ue},uViewInv:{value:new ue},uCam:{value:new R},uSun:{value:new R}}),this.rayBlur=_s(nS,{tSrc:{value:null},uSunUv:{value:new $},uLen:{value:.9}}),this.copyMat=_s("varying vec2 vUv; uniform sampler2D tSrc; void main(){ gl_FragColor = vec4(texture2D(tSrc, vUv).rgb, 1.0); }",{tSrc:{value:null}}),this.quad=new ys(this.downFirst),this.bloomMips=[]}dispose(){for(let e of["rtScene","rtMain","rtLDR","rtAfter","rtRayA","rtRayB"])this[e]&&(this[e].dispose(),this[e]=null);for(let e of this.bloomMips)e.dispose();this.bloomMips=[],this.gtao&&(this.gtao.dispose(),this.gtao=null),this.smaa&&(this.smaa.dispose(),this.smaa=null)}configure(e){if(this.dispose(),this.enabled=!!e,this.backdrop.visible=!1,!e)return;this.opts=Object.assign({msaa:4,ao:1,bloom:!0,smaa:!0,smoke:32,atmos:!0,rays:!0},e);let t=this.compositeMat;this.opts.smoke?(t.defines.SMOKE="",t.defines.SMOKE_STEPS=this.opts.smoke):(delete t.defines.SMOKE,delete t.defines.SMOKE_STEPS),this.opts.atmos?t.defines.ATMOS="":delete t.defines.ATMOS,t.needsUpdate=!0;let n=this.renderer;n.getDrawingBufferSize(this.size);let i=Math.max(2,this.size.x),s=Math.max(2,this.size.y),o=this.opts,a=Math.min(o.msaa,n.capabilities.maxSamples||4),l=new cs(i,s);if(l.type=Di,l.minFilter=l.magFilter=It,this.rtScene=new Nt(i,s,{type:qt,samples:a,depthTexture:l,minFilter:Xe,magFilter:Xe}),this.rtMain=new Nt(i,s,{type:qt,samples:a,minFilter:Xe,magFilter:Xe}),o.ao&&(this.gtao=new sd(this.scene,this.camera,i,s,{depthTexture:l},{radius:.9,distanceExponent:1,thickness:1.2,distanceFallOff:1,scale:1.15,samples:o.ao>1?24:12,screenSpaceRadius:!1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:1,rings:2,samples:o.ao>1?16:8}),this.gtao.output=kr.OUTPUT.Off),o.bloom){let c=i>>1,h=s>>1;for(let u=0;u<6&&c>4&&h>4;u++)this.bloomMips.push(new Nt(c,h,{type:qt,depthBuffer:!1,minFilter:Xe,magFilter:Xe})),c>>=1,h>>=1}if(o.rays){let c=Math.max(2,i>>1),h=Math.max(2,s>>1);this.rtRayA=new Nt(c,h,{type:qt,depthBuffer:!1,minFilter:Xe,magFilter:Xe}),this.rtRayB=this.rtRayA.clone()}o.smaa&&(this.rtLDR=new Nt(i,s,{depthBuffer:!1,minFilter:Xe,magFilter:Xe}),this.smaa=new Xl(i,s),this.smaa.renderToScreen=!0)}setOverlay(e,t){if(this.overlayScene===e){this.overlayCamera=t;return}this.overlayScene.remove(this.backdrop),this.overlayScene=e,this.overlayCamera=t,e.add(this.backdrop)}burn(){!this.enabled||!this.rtMain||(this.rtAfter||(this.rtAfter=new Nt(Math.max(2,this.size.x>>1),Math.max(2,this.size.y>>1),{type:qt,depthBuffer:!1,minFilter:Xe,magFilter:Xe})),this.copyMat.uniforms.tSrc.value=this.rtMain.texture,this.quad.material=this.copyMat,this.renderer.setRenderTarget(this.rtAfter),this.quad.render(this.renderer),this.renderer.setRenderTarget(null))}resize(){this.enabled&&this.configure(this.opts)}render(e,t,n){let i=this.renderer,s=this.params,o=this.opts;this.time+=e,i.setRenderTarget(this.rtScene),i.clear(),i.render(this.scene,this.camera),this.gtao&&this.gtao.render(i,null,null);let a=this.compositeMat.uniforms;a.tScene.value=this.rtScene.texture,a.tAO.value=this.gtao?this.gtao.pdRenderTarget.texture:this.white,a.uAO.value=this.gtao?s.ao:0;let l=this.smoke,c=this.opts.smoke?l.list:[],h=this.camera;if(a.uSmN.value=Math.min(8,c.length),this.opts.smoke||this.opts.atmos){a.tDepth.value=this.rtScene.depthTexture,a.uProjInv.value.copy(h.projectionMatrixInverse),a.uViewInv.value.copy(h.matrixWorld),a.uCam.value.setFromMatrixPosition(h.matrixWorld),a.uSun.value.copy(l.sun),a.uSunCol.value.copy(l.sunCol);let x=this.scene.fog;x?(a.uFogCol.value.copy(x.color),a.uFog.value.set(x.near,x.far)):a.uFog.value.set(1e5,1e6)}if(c.length){if(!l.noise)throw new Error("smoke noise texture missing");a.tNoise.value=l.noise;for(let x=0;x<a.uSmN.value;x++){let g=c[x];a.uSm.value[x].set(g.x,g.y,g.z,g.r),a.uSmP.value[x].set(g.k,g.seed,0,0)}a.uSky.value.copy(l.sky),a.uGround.value.copy(l.ground),a.uTime.value=this.time}this.backdrop.visible=!0,n&&(n.visible=t),i.setRenderTarget(this.rtMain),i.clear(),i.render(this.overlayScene,this.overlayCamera),this.backdrop.visible=!1;let u=this.bloomMips,d=this.quad;if(u.length){let x=this.rtMain;for(let g=0;g<u.length;g++){let m=g===0?this.downFirst:this.down;m.uniforms.tSrc.value=x.texture,m.uniforms.uTexel.value.set(1/x.width,1/x.height),m.uniforms.uThreshold.value=s.threshold,m.uniforms.uKnee.value=s.knee,d.material=m,i.setRenderTarget(u[g]),d.render(i),x=u[g]}for(let g=u.length-1;g>0;g--)this.up.uniforms.tSrc.value=u[g].texture,this.up.uniforms.uTexel.value.set(1/u[g].width,1/u[g].height),d.material=this.up,i.setRenderTarget(u[g-1]),d.render(i)}let f=0;if(this.rtRayA){let x=this.camera;ql.copy(this.smoke.sun).multiplyScalar(5e3).add(J1.setFromMatrixPosition(x.matrixWorld)),x.getWorldDirection(Xm);let g=Xm.dot(this.smoke.sun);if(g>.05){ql.project(x);let m=ql.x*.5+.5,y=ql.y*.5+.5,_=Math.max(0,Math.max(Math.abs(m-.5),Math.abs(y-.5))-.5);if(f=Math.min(1,g*3)*Math.max(0,1-_*2.5),f>0){let v=this.rayMask.uniforms;v.tDepth.value=this.rtScene.depthTexture,v.uProjInv.value.copy(x.projectionMatrixInverse),v.uViewInv.value.copy(x.matrixWorld),v.uCam.value.setFromMatrixPosition(x.matrixWorld),v.uSun.value.copy(this.smoke.sun),d.material=this.rayMask,i.setRenderTarget(this.rtRayA),d.render(i);let w=this.rayBlur.uniforms;w.uSunUv.value.set(m,y),w.tSrc.value=this.rtRayA.texture,w.uLen.value=.9,d.material=this.rayBlur,i.setRenderTarget(this.rtRayB),d.render(i),w.tSrc.value=this.rtRayB.texture,w.uLen.value=.35,i.setRenderTarget(this.rtRayA),d.render(i)}}}let p=this.finalMat.uniforms;p.tRays.value=f>0?this.rtRayA.texture:this.black,p.uRays.value.set(1,.9,.74).multiplyScalar(f*s.rays),p.tMain.value=this.rtMain.texture,p.tBloom.value=u.length?u[0].texture:this.black,p.uBloom.value=u.length?s.bloom/u.length*2:0,p.uExposure.value=s.exposure,p.uContrast.value=s.contrast,p.uSaturation.value=s.saturation,p.uVignette.value=s.vignette,p.uGrain.value=s.grain,p.uTime.value=this.time,p.uTexel.value.set(1/this.rtMain.width,1/this.rtMain.height),p.uSharpen.value=s.sharpen,p.uFlash.value=s.flash,p.uHurt.value=s.hurt,p.uAfter.value=this.rtAfter?s.after:0,p.tAfter.value=this.rtAfter?this.rtAfter.texture:this.black,d.material=this.finalMat,this.smaa?(i.setRenderTarget(this.rtLDR),d.render(i),this.smaa.render(i,null,this.rtLDR)):(i.setRenderTarget(null),d.render(i)),i.setRenderTarget(null)}};var Yo=new R;function jn(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Yo.copy(e),Yo[n]=0,Yo.normalize();let c=.5*o/(o+a),h=1-Yo.angleTo(r)/l;return Math.sign(Yo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var jo=class extends Dn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,l=new R,c=new R(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new R,x=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=jn(p,l,"z","y",s,n),d[m+1]=1-jn(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),d[m+0]=1-jn(p,l,"z","y",s,n),d[m+1]=1-jn(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),d[m+0]=1-jn(p,l,"x","z",s,e),d[m+1]=jn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),d[m+0]=1-jn(p,l,"x","z",s,e),d[m+1]=1-jn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),d[m+0]=1-jn(p,l,"x","y",s,e),d[m+1]=1-jn(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),d[m+0]=jn(p,l,"x","y",s,e),d[m+1]=1-jn(p,l,"y","x",s,t);break}}};var jm=[2777024,12859946],sS=[1851258,8004121];function vi(r,e,t,n,i=0,s=0,o=0){let a=new Ie(new jo(r,e,t,2,Math.min(r,e,t)*.28),n);return a.position.set(i,s,o),a.castShadow=!0,a}function zr(r,e,t,n=0,i=0,s=0){let o=new Ie(new bo(r,e,4,10),t);return o.position.set(n,i,s),o.castShadow=!0,o}function Km(r,e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle=r,n.fillRect(0,0,128,128);let i=5,s=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<46;a++)n.fillStyle=e[a%e.length],n.beginPath(),n.ellipse(s()*128,s()*128,6+s()*16,4+s()*10,s()*3,0,7),n.fill();let o=new Nn(t);return o.colorSpace=it,o.wrapS=o.wrapT=kt,o.repeat.set(3,2),o}var Br=null,jl=class{constructor(e,t,n){let i=this.group=new ft;Br||(Br=Km("#5b6052",["#4a4f43","#6a6f5f","#3f4439"]));let s=new rt({color:jm[e],roughness:.75}),o=new rt({color:sS[e],roughness:.6,metalness:.1}),a=new rt({map:Br,roughness:.95}),l=new rt({color:2829610,roughness:.95}),c=new rt({color:2303015,roughness:.45,metalness:.6}),h=new rt({color:1907738,roughness:.8});this.mats=[s,o,a,l,c,h],this.mats.forEach(sn),this.body=new ft,i.add(this.body),this.torso=new ft,this.torso.position.set(0,1.2,0),this.body.add(this.torso);let u=zr(.17,.3,a);u.scale.set(.82,1,1.25),this.torso.add(u);let d=vi(.24,.42,.4,s,.02,.02,0);this.torso.add(d);let f=vi(.13,.34,.3,o,-.15,.04,0);this.torso.add(f);for(let v of[-1,0,1])this.torso.add(vi(.07,.12,.1,o,.15,-.13,v*.125));for(let v of[-1,1])this.torso.add(vi(.2,.05,.07,o,0,.24,v*.15));let p=zr(.15,.08,a,0,.86,0);p.rotation.x=Math.PI/2,this.body.add(p);let x=new Ie(new Ui(.125,16,12),l);x.position.set(.02,1.63,0),x.castShadow=!0,this.body.add(x);let g=new Ie(new Ui(.152,16,12,0,Math.PI*2,0,Math.PI*.56),o);g.position.set(.01,1.65,0),g.castShadow=!0,this.body.add(g);let m=sn(new rt({color:1714739,roughness:.08,metalness:.9,side:Mt}));this.mats.push(m);let y=new Ie(new tn(.128,.128,.06,16,1,!0,Math.PI/2-1,2),m);y.position.set(.02,1.645,0),this.body.add(y),this.arms=new ft,this.arms.position.set(0,1.4,0),this.body.add(this.arms);for(let v of[-1,1]){let w=zr(.055,.24,a,.14,-.08,v*.25);w.rotation.set(0,v*-.35,Math.PI/2),this.arms.add(w);let b=zr(.048,.22,a,.4,-.12,v*.12);b.rotation.set(0,v*.5,Math.PI/2),this.arms.add(b);let T=new Ie(new Ui(.05,8,6),h);T.position.set(.54,-.13,v*.04),this.arms.add(T)}this.gun=new ft,this.gun.position.set(.42,-.1,.02),this.arms.add(this.gun);let _=new Ie(new tn(.014,.014,.34,8),c);_.rotation.z=Math.PI/2,_.position.set(.5,.005,0),this.gun.add(vi(.46,.075,.05,c,.08,0,0),_,vi(.22,.1,.045,c,-.22,-.03,0),vi(.05,.17,.04,c,.08,-.11,0),vi(.1,.03,.03,c,.06,.055,0)),this.muzzle=new Et,this.muzzle.position.set(.68,0,0),this.gun.add(this.muzzle),this.legs=[];for(let v of[-1,1]){let w=new ft;w.position.set(0,.86,v*.1),w.add(zr(.078,.3,a,0,-.22,0));let b=new ft;b.position.set(0,-.44,0),b.add(zr(.062,.3,a,0,-.2,0),vi(.25,.09,.11,h,.05,-.41,0),vi(.09,.08,.1,o,.05,-.02,0)),w.add(b),w.userData.knee=b,this.body.add(w),this.legs.push(w)}if(n){let v=document.createElement("canvas");v.width=256,v.height=64;let w=v.getContext("2d");w.font='600 34px "Microsoft YaHei", "PingFang SC", sans-serif',w.textAlign="center",w.textBaseline="middle",w.lineWidth=6,w.strokeStyle="rgba(0,0,0,0.75)",w.strokeText(t,128,32),w.fillStyle="#9cc4ff",w.fillText(t,128,32);let b=new Nn(v);b.colorSpace=it,this.tag=new ks(new hs({map:b,depthTest:!1,transparent:!0})),this.tag.scale.set(1,.25,1),this.tag.position.set(0,2,0),this.tag.renderOrder=5,i.add(this.tag)}this.phase=Math.random()*6,this.fall=0,this.crouchK=0}update(e,t,n){let i=this.group;if(!e.alive){this.fall=Math.min(1,this.fall+t*2.4),i.visible=n&&e.deadT<9,this.body.rotation.z=-this.fall*1.45,this.body.position.y=-this.fall*.05,this.tag&&(this.tag.visible=!1),i.position.set(e.x,e.z,-e.y),i.rotation.y=e.yaw;return}this.fall=0,this.body.rotation.z=0,this.body.position.y=0,i.visible=n,this.tag&&(this.tag.visible=!0),i.position.set(e.x,e.z,-e.y),i.rotation.y=e.yaw;let s=Math.hypot(e.vx,e.vy);this.phase+=t*s*2.6,this.crouchK+=((e.crouch?1:0)-this.crouchK)*Math.min(1,t*10);let o=this.crouchK,a=Math.min(1,s/4)*.75;this.legs.forEach((l,c)=>{let h=Math.sin(this.phase+c*Math.PI)*a;l.rotation.z=h*(1-o)-o*1.05*(c?1:.4),l.userData.knee.rotation.z=Math.max(0,-h)*.9*(1-o)+o*1.7*(c?1:.9),l.position.y=.86-o*.34}),this.torso.position.y=1.2-o*.38,this.body.children[1].position.y=.86-o*.34,this.body.children[2].position.y=1.63-o*.5,this.body.children[3].position.y=1.65-o*.5,this.body.children[4].position.y=1.645-o*.5,this.arms.position.y=1.4-o*.42,this.arms.rotation.z=e.pitch*.9}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.mats.forEach(e=>{Bo(e),e.dispose()})}},Ym={rifle:[[.5,.075,.055,.02,0,0],[.34,.035,.035,.42,.012,0],[.26,.1,.05,-.34,-.025,0],[.055,.2,.045,.02,-.13,0,.25],[.12,.035,.03,.02,.055,0],[.05,.12,.045,-.16,-.09,0,-.3]],smg:[[.36,.085,.055,0,0,0],[.16,.035,.035,.25,.01,0],[.16,.045,.04,-.26,.01,0],[.045,.24,.04,.04,-.15,0],[.05,.12,.045,-.12,-.09,0,-.3]],shotgun:[[.42,.075,.055,-.05,0,0],[.5,.04,.04,.38,.015,0],[.42,.035,.035,.33,-.03,0],[.16,.055,.06,.26,-.03,0],[.26,.09,.05,-.38,-.035,0]],sniper:[[.5,.075,.055,0,0,0],[.62,.032,.032,.55,.012,0],[.3,.1,.05,-.38,-.03,0],[.26,.06,.06,.04,.08,0],[.05,.14,.045,.04,-.1,0],[.05,.12,.045,-.16,-.09,0,-.3]],pistol:[[.2,.05,.035,.02,.02,0],[.045,.13,.034,-.05,-.06,0,-.2]]},rd={rifle:.6,smg:.34,shotgun:.64,sniper:.87,pistol:.13},Kl=class{constructor(){this.scene=new pi,this.camera=new Lt(52,1,.01,10),this.scene.add(new ps(16777215,7829384,2.4));let e=new qn(16773853,3);e.position.set(-1,2,1),this.scene.add(e),this.root=new ft,this.scene.add(this.root),Br||(Br=Km("#5b6052",["#4a4f43","#6a6f5f","#3f4439"]));let t=new rt({color:3356219,roughness:.38,metalness:.85,envMapIntensity:1.2}),n=new rt({color:4014137,roughness:.7,metalness:.05}),i=new rt({map:Br,roughness:.95}),s=new rt({color:1842204,roughness:.8}),o=new rt({color:1056812,roughness:.05,metalness:.9,envMapIntensity:2});this.guns={};for(let a of Object.keys(Ym)){let l=new ft;Ym[a].forEach((p,x)=>{let g=x===1||a==="sniper"&&x===3||a==="shotgun"&&x===2,m=g?new tn(p[1]/2,p[1]/2,p[0],14).rotateZ(Math.PI/2):new jo(p[0],p[1],p[2],2,Math.min(p[0],p[1],p[2])*.22),y=new Ie(m,x===0||g?t:n);y.position.set(p[3],p[4],p[5]),p[6]&&(y.rotation.z=p[6]),l.add(y)});let c=(p,x,g,m,y,_,v=t)=>{let w=new Ie(new Dn(p,x,g),v);return w.position.set(m,y,_),l.add(w),w};if(a==="sniper"){for(let p of[-.092,.172]){let x=new Ie(new To(.026,14),o);x.position.set(p,.08,0),x.rotation.y=p<0?-Math.PI/2:Math.PI/2,l.add(x)}c(.03,.03,.03,-.04,.045,0),c(.03,.03,.03,.12,.045,0)}else a!=="pistol"?(c(.012,.03,.012,rd[a]-.06,.04,0),c(.02,.028,.03,-.14,.05,0)):(c(.01,.014,.008,.11,.052,0),c(.012,.014,.02,-.07,.052,0));if(a==="rifle"||a==="smg"){let p=new Ie(new tn(.024,.024,.07,12).rotateZ(Math.PI/2),t);p.position.set(rd[a]-.03,a==="rifle"?.012:.01,0),l.add(p)}c(.09,.03,.004,.02,.012,.029,n);let h=(p,x,g,m,y,_,v,w)=>{let b=new Ie(new bo(p,x,4,10).rotateZ(Math.PI/2),g);b.position.set(m,y,_),b.rotation.set(0,v,w),l.add(b)},u=(p,x,g,m=1,y=1.05,_=.85)=>{let v=new Ie(new Ui(.052,12,10),s);v.scale.set(m,y,_),v.position.set(p,x,g),l.add(v)};u(-.15,-.09,0),h(.05,.34,i,-.32,-.19,.06,.25,.45),a!=="pistol"&&(u(.22,-.055,.008,1.15,.6,.8),h(.048,.38,i,.05,-.16,.2,-.9,.3));let d=new Ie(new fi(.26,.26),new Zt({color:16765562,transparent:!0,opacity:0,blending:ss,depthWrite:!1,side:Mt}));d.position.set(rd[a]+.08,.012,0),d.rotation.y=Math.PI/2,l.add(d);let f=d.clone();f.rotation.set(0,0,0),l.add(f),l.userData.flash=[d,f],l.rotation.y=Math.PI/2,l.visible=!1,this.root.add(l),this.guns[a]=l}this.kick=0,this.bob=0,this.swayX=0,this.swayY=0,this.lower=1,this.flashT=0,this.current=null}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}fire(){this.kick=1,this.flashT=.045}update(e,t,n){let i=e.weapons[e.wi].def.id;this.current!==i&&(this.current&&(this.guns[this.current].visible=!1),this.guns[i].visible=!0,this.current=i,this.lower=1);let s=this.guns[i],o=e.reloadT>0||e.switchT>0;this.lower+=((o?e.reloadT>0?.75:1:0)-this.lower)*Math.min(1,t*(o?9:7)),this.kick=Math.max(0,this.kick-t*9);let a=Math.hypot(e.vx,e.vy);this.bob+=t*a*1.9;let l=Math.min(1,a/5)*(e.onGround?1:.2);this.swayX+=(-n.dx*9e-4-this.swayX)*Math.min(1,t*9),this.swayY+=(n.dy*9e-4-this.swayY)*Math.min(1,t*9);let c=i==="pistol"?.16:.2;this.root.position.set(c+.03+this.swayX+Math.cos(this.bob)*.006*l,-.2-this.lower*.3+this.swayY+Math.abs(Math.sin(this.bob))*.008*l,-.56+this.kick*.045),this.root.rotation.set(this.kick*.06-this.lower*.5,this.swayX*1.5-.02,this.lower*.25),this.flashT-=t;for(let h of s.userData.flash){h.material.opacity=this.flashT>0?.95:0,h.rotation.x=Math.random()*3;let u=.7+Math.random()*.6;h.scale.set(u,u,u)}this.root.visible=!e.scoped}},Zl=class{constructor(e){this.group=new ft,e.add(this.group),this.ringMat=new Zt({color:16777215,transparent:!0,opacity:.55,side:Mt,depthWrite:!1,fog:!1}),this.ring=new Ie(new Eo(.94,1,64),this.ringMat),this.ring.rotation.x=-Math.PI/2,this.group.add(this.ring),this.fill=new Ie(new To(1,48),new Zt({color:16777215,transparent:!0,opacity:.1,depthWrite:!1,side:Mt})),this.fill.rotation.x=-Math.PI/2,this.group.add(this.fill),this.beam=new Ie(new tn(.35,.35,60,12,1,!0),new Zt({color:16777215,transparent:!0,opacity:.16,depthWrite:!1,side:Mt,fog:!1})),this.beam.position.y=30,this.group.add(this.beam),this.bound=new Ie(new Eo(.998,1,128),new Zt({color:16763989,transparent:!0,opacity:.5,side:Mt,depthWrite:!1})),this.bound.rotation.x=-Math.PI/2,e.add(this.bound),this.group.visible=this.bound.visible=!1}set(e){this.group.visible=this.bound.visible=!!e,e&&(this.group.position.set(e.point[0],.06,-e.point[1]),this.ring.scale.setScalar(e.pointRadius),this.fill.scale.setScalar(e.pointRadius),this.bound.position.set(e.center[0],.08,-e.center[1]),this.bound.scale.setScalar(e.radius))}update(e,t){let n=e.contest?16769126:e.capture>.01?jm[e.attackers]:16777215;this.ringMat.color.setHex(n),this.fill.material.color.setHex(n),this.beam.material.color.setHex(n),this.fill.material.opacity=.08+.3*e.capture,this.ringMat.opacity=.5+.2*Math.sin(t*4)}};function Zm(r,e){let t=[];for(let n of e){let i=document.createElement("canvas");i.width=512,i.height=96;let s=i.getContext("2d");s.font='700 52px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=9,s.strokeStyle="rgba(40,16,48,0.85)",s.strokeText(n.name,256,48),s.fillStyle="#ffffff",s.fillText(n.name,256,48);let o=new Nn(i);o.colorSpace=it;let a=new ks(new hs({map:o,transparent:!0,depthTest:!1,fog:!1}));a.position.set(n.x,n.z,-n.y),a.renderOrder=4,a.userData.place=n,r.add(a),t.push(a)}return t}function od(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new _t,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Jm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Jm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Jm(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Qe(o,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function ad(r,e){if(e===om)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Lo||e===Tl){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Lo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var te=(r,e)=>r+Math.random()*(e-r),zs=new R,Ko=new st,Jl=new ue,ld=new R,Hr=new un,Qm=new R(0,0,1);function e0(r){let e=new Uint8Array(512),t=r>>>0;for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){t=t*1664525+1013904223>>>0;let o=t%(s+1),a=e[s];e[s]=e[o],e[o]=a}for(let s=0;s<256;s++)e[s+256]=e[s];let n=(s,o)=>e[e[s&255]+o&511]/255,i=(s,o)=>{let a=Math.floor(s),l=Math.floor(o),c=s-a,h=o-l;c=c*c*(3-2*c),h=h*h*(3-2*h);let u=n(a,l),d=n(a+1,l),f=n(a,l+1),p=n(a+1,l+1);return u+(d-u)*c+(f-u)*h+(u-d-f+p)*c*h};return(s,o,a=4)=>{let l=0,c=.5,h=1,u=0;for(let d=0;d<a;d++)l+=c*i(s*h+d*17.3,o*h+d*9.1),u+=c,c*=.5,h*=2.03;return l/u}}function rS(){let t=new Uint8Array(1048576),n=e0(7),i=(l,c,h,u,d,f,p,x)=>{let g=((c*256+u)*512+l*256+h)*4;t[g]=d,t[g+1]=f,t[g+2]=p,t[g+3]=x},s=[];for(let l=0;l<7;l++){let c=l/7*Math.PI*2+te(-.25,.25);s.push([Math.cos(c)*te(.55,.95),Math.sin(c)*te(.55,.95)])}let o=(l,c)=>{let h=!1;for(let u=0,d=s.length-1;u<s.length;d=u++){let[f,p]=s[u],[x,g]=s[d];p>c!=g>c&&l<(x-f)*(c-p)/(g-p)+f&&(h=!h)}return h};for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=(c+.5)/256*2-1,u=(l+.5)/256*2-1,d=Math.hypot(h,u),f=n(h*3.1+5,u*3.1+5,5),p=n(h*7+1,u*7+3,3),x=1-yi(.35,1,d+(f-.5)*.55),g=.72+.28*p-.12*u;i(0,0,c,l,255*Mn(g),255*Mn(g),255*Mn(g),255*Mn(x*(.55+.6*f)));let m=Math.exp(-d*d*9)+.25*Math.exp(-d*d*2.5);i(1,0,c,l,255,255,255,255*Mn(m*(d<1?1:0)));let y=n(h*4+11,u*4+2,5),_=1-yi(.25,.95,d+(y-.5)*.7);i(1,1,c,l,255*Mn(.6+.6*y),255*Mn(.55+.5*y),255*Mn(.5+.4*y),255*Mn(_*(.6+.6*y)));let v=o(h,u),w=.55+.35*(-h*.5-u*.6)+.15*(n(h*9,u*9,2)-.5);i(0,1,c,l,255*Mn(w),255*Mn(w),255*Mn(w),v?255:0)}let a=new Jt(t,512,512);return a.generateMipmaps=!0,a.minFilter=vn,a.magFilter=Xe,a.flipY=!1,a.needsUpdate=!0,a}function yi(r,e,t){let n=Mn((t-r)/(e-r));return n*n*(3-2*n)}function Mn(r){return r<0?0:r>1?1:r}function oS(){let t=new Uint8Array(1048576),n=new Uint8Array(512*512*4),i=new Float32Array(512*512),s=e0(21),o=[];for(let l=0;l<7;l++)o.push([te(0,Math.PI*2),te(.35,.85)]);for(let l=0;l<2;l++)for(let c=0;c<2;c++){let h=l*2+c;for(let u=0;u<256;u++)for(let d=0;d<256;d++){let f=(d+.5)/256*2-1,p=(u+.5)/256*2-1,x=Math.hypot(f,p),g=Math.atan2(p,f),m=s(f*6+h*10,p*6,4),y=0,_=.5,v=0;if(h===0){let b=x+(m-.5)*.28,T=1-yi(.1,.17,b),E=1-yi(.25,.62,b),M=0;for(let[S,P]of o){let I=Math.abs(Math.sin(g-S))*x;Math.cos(g-S)>0&&x<P&&(M=Math.max(M,(1-yi(0,.018,I))*(1-x/P)))}y=-T*1-E*.35*(.6+.4*m)-M*.12,_=.05*T+(1-T)*(.78+.25*m),v=Math.max(T,E*.95,M*.8)*(x<.98?1:0),M>E&&M>T&&(_=.35)}else if(h===1){let b=x+(m-.5)*.08,T=1-yi(.1,.13,b),E=Math.exp(-Math.pow((b-.17)/.045,2)),M=1-yi(.2,.55,b);y=-T+E*.45,_=T?.02:.55*E+.18*(1-E)*(.7+.3*m),T>.5&&(_=.02),v=Math.max(T,E,M*.7)}else if(h===2){let b=Math.hypot(f*1.6,p*.75)+(m-.5)*.3,T=1-yi(.12,.2,b),E=1-yi(.25,.7,b),M=.5+.5*Math.sin(f*60+m*8);y=-T-E*.25*M,_=T>.5?.04:.62+.28*M,v=Math.max(T,E*.9)}else{let b=x+(m-.5)*.45,T=1-yi(.15,.95,b);y=-.1*T*m,_=.06+.1*m,v=T*(.75+.35*m)}let w=(l*256+u)*512+c*256+d;i[w]=y,t[w*4]=t[w*4+1]=t[w*4+2]=Math.round(255*Mn(_)),t[w*4+3]=Math.round(255*Mn(v))}}for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=l*512+c,u=i[l*512+Math.max(0,c-1)],d=i[l*512+Math.min(511,c+1)],f=i[Math.max(0,l-1)*512+c],p=i[Math.min(511,l+1)*512+c],x=(u-d)*6,g=(f-p)*6,m=1,y=Math.hypot(x,g,m);x/=y,g/=y,m/=y,n[h*4]=Math.round((x*.5+.5)*255),n[h*4+1]=Math.round((g*.5+.5)*255),n[h*4+2]=Math.round((m*.5+.5)*255),n[h*4+3]=255}let a=(l,c)=>{let h=new Jt(l,512,512);return h.generateMipmaps=!0,h.minFilter=vn,h.magFilter=Xe,h.anisotropy=4,c&&(h.colorSpace=it),h.needsUpdate=!0,h};return{map:a(t,!0),normalMap:a(n,!1)}}function t0(r=64){let e=r,t=new Uint8Array(e*e*e*4),n=(c,h)=>{let u=new Float32Array(c*c*c),d=h>>>0;for(let f=0;f<u.length;f++)d=d*1664525+1013904223>>>0,u[f]=d/4294967296;return(f,p,x)=>{let g=Math.floor(f),m=Math.floor(p),y=Math.floor(x),_=f-g,v=p-m,w=x-y;_=_*_*(3-2*_),v=v*v*(3-2*v),w=w*w*(3-2*w);let b=(E,M,S)=>u[(S%c+c)%c*c*c+(M%c+c)%c*c+(E%c+c)%c],T=(E,M,S)=>E+(M-E)*S;return T(T(T(b(g,m,y),b(g+1,m,y),_),T(b(g,m+1,y),b(g+1,m+1,y),_),v),T(T(b(g,m,y+1),b(g+1,m,y+1),_),T(b(g,m+1,y+1),b(g+1,m+1,y+1),_),v),w)}},i=n(4,3),s=n(8,5),o=n(16,9),a=n(32,13);for(let c=0;c<e;c++)for(let h=0;h<e;h++)for(let u=0;u<e;u++){let d=u/e,f=h/e,p=c/e,x=((c*e+h)*e+u)*4,g=i(d*4,f*4,p*4)*.55+s(d*8,f*8,p*8)*.3+o(d*16,f*16,p*16)*.15,m=o(d*16,f*16,p*16)*.6+a(d*32,f*32,p*32)*.4;t[x]=Math.round(g*255),t[x+1]=Math.round(m*255),t[x+2]=0,t[x+3]=255}let l=new vo(t,e,e,e);return l.format=cn,l.minFilter=l.magFilter=Xe,l.wrapS=l.wrapT=l.wrapR=kt,l.unpackAlignment=1,l.needsUpdate=!0,l}var aS=`
  attribute vec3 iPos; attribute vec3 iVel; attribute vec4 iSize; attribute vec4 iCol;
  varying vec2 vUv; varying vec2 vQ; varying vec4 vCol;
  #include <fog_pars_vertex>
  void main(){
    vec4 mvPosition = viewMatrix * vec4(iPos, 1.0);
    vec2 q = position.xy;
    if (iSize.z > 0.0) {                         // streak: a ribbon from where the particle was iSize.z seconds ago
      vec3 v = (viewMatrix * vec4(iVel, 0.0)).xyz;
      vec3 a = mvPosition.xyz, b = a - v * iSize.z;
      vec2 sa = a.xy / max(0.05, -a.z), sb = b.xy / max(0.05, -b.z), d = sa - sb;
      float l = length(d);
      vec2 dir = l > 1e-6 ? d / l : vec2(1.0, 0.0);
      vec2 side = vec2(-dir.y, dir.x);
      mvPosition.xyz = mix(b, a, q.x + 0.5);
      mvPosition.xy += side * q.y * iSize.x + dir * q.x * iSize.x * 0.5;
      vQ = vec2(0.0, q.y);
    } else {
      float c = cos(iSize.y), s = sin(iSize.y);
      vec2 r = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
      mvPosition.xy += r * iSize.x;
      vQ = r;
    }
    float cell = iSize.w;
    vUv = (uv + vec2(mod(cell, 2.0), floor(cell / 2.0))) * 0.5;
    vCol = iCol;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`,lS=`
  uniform sampler2D map; varying vec2 vUv; varying vec2 vQ; varying vec4 vCol;
  #include <fog_pars_fragment>
  void main(){
    vec4 t = texture2D(map, vUv);
    vec3 col = vCol.rgb * t.rgb * (t.a * vCol.a);
    #ifdef USE_FOG
      float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
      col *= 1.0 - fogFactor;
    #endif
    gl_FragColor = vec4(col, 0.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,cS=`
  uniform sampler2D map; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uSky; uniform vec3 uGround;
  varying vec2 vUv; varying vec2 vQ; varying vec4 vCol;
  #include <fog_pars_fragment>
  void main(){
    vec4 t = texture2D(map, vUv);
    float a = t.a * vCol.a;
    if (a < 0.003) discard;
    // light it like a ball facing the camera, so a puff has a lit and a shaded side
    vec2 q = vQ * 2.0;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 fwd = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
    vec3 n = normalize(right * q.x + up * q.y + fwd * sqrt(max(0.05, 1.0 - min(dot(q, q), 1.0))));
    float sun = clamp(dot(n, uSun) * 0.55 + 0.45, 0.0, 1.0);
    vec3 amb = mix(uGround, uSky, n.y * 0.5 + 0.5);
    gl_FragColor = vec4(vCol.rgb * t.rgb * (amb + uSunCol * sun), a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
    gl_FragColor.rgb *= gl_FragColor.a;
  }`,Zo=class{constructor(e,t,n,i,s){this.max=t,this.list=[],this.mode=n;let o=new Dr;o.setAttribute("position",new nt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),o.setAttribute("uv",new nt([0,0,1,0,1,1,0,1],2)),o.setIndex([0,1,2,0,2,3]);let a=h=>new En(new Float32Array(t*h),h).setUsage(lm);this.aPos=a(3),this.aVel=a(3),this.aSize=a(4),this.aCol=a(4),o.setAttribute("iPos",this.aPos),o.setAttribute("iVel",this.aVel),o.setAttribute("iSize",this.aSize),o.setAttribute("iCol",this.aCol),o.instanceCount=0,o.boundingSphere=new en(new R,1e7);let l=n==="add",c=new At({vertexShader:aS,fragmentShader:l?lS:cS,fog:!0,transparent:!0,depthWrite:!1,uniforms:Un.merge([he.fog,{map:{value:null},uSun:{value:new R(0,1,0)},uSunCol:{value:new oe(1,1,1)},uSky:{value:new oe(.5,.55,.6)},uGround:{value:new oe(.3,.3,.28)}}]),blending:Co,blendEquation:bn,blendSrc:Po,blendDst:l?Po:yr,blendSrcAlpha:xs,blendDstAlpha:l?Po:yr});c.uniforms.map.value=i,s&&(c.uniforms.uSun.value=s.sun,c.uniforms.uSunCol.value=s.sunCol,c.uniforms.uSky.value=s.sky,c.uniforms.uGround.value=s.ground),this.mesh=new Ie(o,c),this.mesh.frustumCulled=!1,this.mesh.renderOrder=l?6:5,e.add(this.mesh)}spawn(e){this.list.length>=this.max&&this.list.shift();let t=e.vel||zs.set(0,0,0),n={x:e.pos.x,y:e.pos.y,z:e.pos.z,vx:t.x,vy:t.y,vz:t.z,g:e.g||0,drag:e.drag||0,age:0,life:e.life||1,s0:e.size?e.size[0]:.2,s1:e.size?e.size[1]:.2,rot:e.rot!==void 0?e.rot:Math.random()*6.28,spin:e.spin||0,cell:e.cell||0,streak:e.streak||0,c0:e.col||[1,1,1],c1:e.col1||e.col||[1,1,1],a0:e.alpha?e.alpha[0]:1,a1:e.alpha?e.alpha[1]:0,fadeIn:e.fadeIn||0,bounce:e.bounce,rest:!1,ref:e.ref||null,k:e.k||1,ox:0,oy:0,oz:0,onBounce:e.onBounce||null};return this.list.push(n),n}update(e,t){let n=this.list,i=0,s=this.aPos.array,o=this.aVel.array,a=this.aSize.array,l=this.aCol.array;for(let u=0;u<n.length;u++){let d=n[u];d.age+=e;let f=d.ref;if(d.age>=d.life||f&&f.gone)continue;if(!d.rest){d.vy-=d.g*e;let w=Math.exp(-d.drag*e);if(d.vx*=w,d.vy*=w,d.vz*=w,d.x+=d.vx*e,d.y+=d.vy*e,d.z+=d.vz*e,d.bounce!==void 0&&t){let b=t(d.x,d.z)+d.s0*.3;d.y<b&&(d.y=b,d.onBounce&&Math.abs(d.vy)>1.2&&d.onBounce(d),d.vy=-d.vy*d.bounce,d.vx*=.55,d.vz*=.55,d.spin*=.5,Math.abs(d.vy)<.6&&(d.rest=!0,d.vx=d.vy=d.vz=0,d.spin=0))}}d.rot+=d.spin*e;let p=d.age/d.life,x=1-(1-p)*(1-p),g=d.a0+(d.a1-d.a0)*p;if(d.fadeIn>0&&d.age<d.fadeIn&&(g*=d.age/d.fadeIn),f&&(g*=f.k!==void 0?f.k:1),g<=.002)continue;let m=i*3,y=i*4;s[m]=d.x+(f?f.x-d.ox:0),s[m+1]=d.y,s[m+2]=d.z+(f?f.z-d.oz:0),o[m]=d.vx,o[m+1]=d.vy,o[m+2]=d.vz,a[y]=d.s0+(d.s1-d.s0)*x,a[y+1]=d.rot,a[y+2]=d.streak,a[y+3]=d.cell;let _=d.c0,v=d.c1;l[y]=_[0]+(v[0]-_[0])*p,l[y+1]=_[1]+(v[1]-_[1])*p,l[y+2]=_[2]+(v[2]-_[2])*p,l[y+3]=g,i++}let c=0;for(let u=0;u<n.length;u++){let d=n[u];d.age<d.life&&!(d.ref&&d.ref.gone)&&(n[c++]=d)}n.length=c;let h=this.mesh.geometry;h.instanceCount=i;for(let u of[this.aPos,this.aVel,this.aSize,this.aCol])u.clearUpdateRanges(),u.addUpdateRange(0,i*u.itemSize),u.needsUpdate=i>0}clear(){this.list.length=0,this.mesh.geometry.instanceCount=0}};function $l(r,e=20){return new wo(r.map(([t,n])=>new $(t,n)),e)}function pn(r,e){r=r.index?r.toNonIndexed():r;let t=r.attributes.position.count,n=new Float32Array(t*3);for(let i=0;i<t;i++)n[i*3]=e[0],n[i*3+1]=e[1],n[i*3+2]=e[2];return r.setAttribute("color",new Qe(n,3)),r.attributes.uv&&r.deleteAttribute("uv"),r}function hS(r){if(r==="shotgun"){let s=pn($l([[0,0],[.0108,0],[.0108,.002],[.0102,.0025],[.0102,.012],[0,.012]]),[.75,.52,.22]),o=pn($l([[0,.012],[.0101,.012],[.0101,.066],[.0085,.069],[.004,.07],[0,.07]]),[.42,.04,.03]);return od([s,o]).computeVertexNormals()}let e={rifle:.045,smg:.019,pistol:.019,sniper:.051}[r]||.045,t={rifle:.0048,smg:.0049,pistol:.0049,sniper:.006}[r]||.0048,i=r==="rifle"||r==="sniper"?[[0,0],[t,0],[t,.0012],[t*.82,.0018],[t*.82,.0035],[t,.0042],[t*.95,e*.78],[t*.66,e*.86],[t*.64,e],[t*.55,e],[t*.55,e*.9],[0,e*.9]]:[[0,0],[t,0],[t,.0012],[t*.86,.0018],[t*.86,.003],[t,.0036],[t*.97,e],[t*.88,e],[t*.88,e*.85],[0,e*.85]];return pn($l(i,16),[.78,.55,.24]).computeVertexNormals()}function Bs(r){let e=[];if(r==="frag")e.push(pn($l([[0,-.045],[.018,-.043],[.029,-.032],[.033,-.012],[.032,.012],[.026,.03],[.012,.04],[0,.041]],20),[.06,.18,.55])),e.push(pn(new tn(.009,.011,.022,14).translate(0,.05,0),[.35,.36,.37])),e.push(pn(new Dn(.009,.07,.006).translate(.024,.024,0).rotateZ(-.12),[.4,.41,.42])),e.push(pn(new ml(.011,.0015,6,16).rotateY(Math.PI/2).translate(-.014,.058,0),[.6,.6,.62]));else if(r==="smoke")e.push(pn(new tn(.031,.031,.11,20),[.22,.26,.2])),e.push(pn(new tn(.0315,.0315,.012,20).translate(0,.03,0),[.85,.85,.82])),e.push(pn(new tn(.01,.012,.02,12).translate(0,.065,0),[.35,.36,.37])),e.push(pn(new Dn(.008,.09,.006).translate(.034,.02,0),[.4,.41,.42]));else{e.push(pn(new tn(.026,.026,.12,18),[.08,.085,.09]));for(let t=0;t<6;t++)e.push(pn(new tn(.0055,.0055,.003,8).rotateZ(Math.PI/2).translate(.026,-.035+t%2*.05,0).rotateY(t*Math.PI/3),[.01,.01,.01]));e.push(pn(new tn(.0265,.0265,.01,18).translate(0,.045,0),[.75,.72,.3])),e.push(pn(new tn(.01,.012,.02,12).translate(0,.07,0),[.35,.36,.37])),e.push(pn(new Dn(.008,.09,.006).translate(.029,.025,0),[.4,.41,.42]))}return od(e).computeVertexNormals()}var uS={rifle:"rifle",smg:"pistol",pistol:"pistol",sniper:"sniper",shotgun:"shotgun"},Ql=600,$m=160,ec=class{constructor(e,t){this.scene=e,this.audio=t,this.groundAt=null,this.light={sun:new R(0,1,0),sunCol:new oe(.95,.9,.82),sky:new oe(.55,.6,.68),ground:new oe(.28,.27,.24)};let n=rS();this.add=new Zo(e,3e3,"add",n,this.light),this.dust=new Zo(e,3e3,"lit",n,this.light),this.billowSmoke=new Zo(e,1200,"lit",n,this.light),this.billowSmoke.mesh.renderOrder=4;let i=oS();this.decalMat=sn(new rt({map:i.map,normalMap:i.normalMap,normalScale:new $(1.4,1.4),roughness:.92,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),Rn(this.decalMat,"decal-cell",o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float iCell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
  vec2 cellUv = (uv + vec2(mod(iCell, 2.0), floor(iCell / 2.0))) * 0.5;
  vMapUv = cellUv; vNormalMapUv = cellUv;`)});let s=new fi(1,1);this.decalCell=new En(new Float32Array(Ql),1),s.setAttribute("iCell",this.decalCell),this.decals=new Ni(s,this.decalMat,Ql),this.decals.instanceColor=new En(new Float32Array(Ql*3).fill(1),3),this.decals.count=0,this.decals.frustumCulled=!1,this.decals.receiveShadow=!0,this.decals.renderOrder=1,this.decalNext=0,e.add(this.decals),this.caseMat=sn(new rt({vertexColors:!0,metalness:.85,roughness:.32,envMapIntensity:1.4})),this.cases={};for(let o of["rifle","pistol","sniper","shotgun"]){let a=new Ni(hS(o),this.caseMat,$m);a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!0,e.add(a),this.cases[o]={mesh:a,list:[]}}this.nadeMat=sn(new rt({vertexColors:!0,metalness:.35,roughness:.5})),this.nadeGeo={frag:Bs("frag"),smoke:Bs("smoke"),flash:Bs("flash")},this.nades=new Map,this.lights=[];for(let o=0;o<3;o++){let a=new ms(16760944,0,14,2);a.userData.t=0,e.add(a),this.lights.push(a)}this.lightNext=0,this.smokeClouds=new Map,this.volumetric=!1,this.shake=0}setGround(e){this.groundAt=e}setLight(e,t,n,i){this.light.sun.copy(e),t&&this.light.sunCol.copy(t),n&&this.light.sky.copy(n),i&&this.light.ground.copy(i)}_light(e,t,n,i,s){let o=this.lights[this.lightNext];this.lightNext=(this.lightNext+1)%this.lights.length,o.position.copy(e),o.color.setHex(t),o.intensity=n,o.distance=i,o.userData.decay=s,o.userData.peak=n}tracer(e,t,n=1){let i=e.distanceTo(t);if(i<2)return;let s=zs.copy(t).sub(e).divideScalar(i),o=640;this.add.spawn({pos:e.clone().addScaledVector(s,1.2),vel:s.clone().multiplyScalar(o),life:Math.max(.02,(i-1.2)/o),size:[.028,.028],streak:.014,cell:1,col:[14*n,9.5*n,4.5*n],alpha:[1,.9]})}muzzle(e,t,n,i){let s=n==="shotgun"||n==="sniper"?1.5:n==="pistol"?.7:1;if(this._light(e,16758880,40*s,9+6*s,900),!i){this.add.spawn({pos:e,vel:t.clone().multiplyScalar(30*s),life:.05,size:[.11*s,.06*s],streak:.012,cell:2,col:[16,9,3.5],alpha:[1,.2]});for(let o=0;o<2;o++)this.add.spawn({pos:e.clone().addScaledVector(t,.05+o*.08),life:.045,size:[.14*s,.2*s],cell:2,col:[12,6.5,2.4],alpha:[.9,0]});this.dust.spawn({pos:e.clone().addScaledVector(t,.15),vel:t.clone().multiplyScalar(1.2).add(zs.set(0,.3,0)),life:.9,size:[.1,.55],g:-.3,drag:1.5,cell:0,col:[.6,.6,.6],alpha:[.22*s,0],fadeIn:.04})}}shell(e,t,n){let i=uS[e]||"rifle",s=this.cases[i];s.list.length>=$m&&s.list.shift(),s.list.push({p:t.clone(),v:n.clone(),q:new st().setFromEuler(Hr.set(te(0,6),te(0,6),te(0,6))),w:new R(te(-25,25),te(-25,25),te(-25,25)),t:0,rest:!1,bounces:0,kind:i})}impact(e,t,n){let i=this.light,s=ld.set(0,1,0),o=(f,p)=>t.clone().multiplyScalar(f).add(new R(te(-p,p),te(-p,p)+p*.5,te(-p,p)));if(n==="soldier"){for(let f=0;f<6;f++)this.dust.spawn({pos:e,vel:o(te(.5,2),1.2),life:te(.35,.6),size:[.08,.38],drag:4,g:-.2,cell:0,col:[.75,.88,1],alpha:[.8,0]});for(let f=0;f<5;f++)this.add.spawn({pos:e,vel:o(te(2,5),2),life:te(.12,.25),size:[.012,.012],streak:.02,cell:1,col:[1.2,1.8,2.6],alpha:[1,0]});return}let a=n==="car",l=n==="tree",c=n==="ground",h=a?[.55,.55,.56]:l?[.5,.38,.26]:c?[.5,.45,.36]:n==="box"?[.6,.58,.54]:[.66,.62,.56];for(let f=0;f<(a?2:5);f++)this.dust.spawn({pos:e.clone().addScaledVector(t,.05),vel:o(te(1,4.5),1.1),life:te(.5,1.4),size:[.06,te(.45,.9)],drag:3.2,g:-.15,cell:0,col:h,alpha:[.55,0],fadeIn:.03,spin:te(-1,1)});for(let f=0;f<(a?3:7);f++)this.dust.spawn({pos:e.clone().addScaledVector(t,.03),vel:o(te(1.5,5),2.2),life:te(.6,1.4),size:[te(.012,.03),te(.012,.03)],g:9.8,drag:.4,cell:3,col:h.map(p=>p*.8),alpha:[1,1],spin:te(-20,20),bounce:.3});if(a||!l&&!c&&Math.random()<.3){let f=a?14:4;for(let p=0;p<f;p++)this.add.spawn({pos:e.clone().addScaledVector(t,.02),vel:o(te(4,14),5),life:te(.12,.45),size:[.012,.012],streak:.03,g:9.8,cell:1,col:[9,5,1.6],col1:[3,.8,.1],alpha:[1,.6],bounce:.4});a&&this._light(e.clone().addScaledVector(t,.2),16756832,4,4,120)}let u=a?1:l?2:0,d=c?[.7,.62,.5]:l?[.8,.62,.42]:a?[.9,.9,.92]:[1,.95,.9];this.decal(e,t,te(.09,.14)*(c?1.5:1),u,d)}decal(e,t,n,i,s){let o=this.decalNext;this.decalNext=(this.decalNext+1)%Ql,Ko.setFromUnitVectors(Qm,t),Ko.multiply(new st().setFromAxisAngle(Qm,Math.random()*Math.PI*2)),Jl.compose(zs.copy(e).addScaledVector(t,.004),Ko,ld.set(n,n,n)),this.decals.setMatrixAt(o,Jl),this.decals.setColorAt(o,new oe(s[0],s[1],s[2])),this.decalCell.array[o]=i,this.decalCell.needsUpdate=!0,this.decals.count=Math.max(this.decals.count,o+1),this.decals.instanceMatrix.needsUpdate=!0,this.decals.instanceColor.needsUpdate=!0}explosion(e){let t=this.groundAt?this.groundAt(e.x,e.z):e.y-.1,n=e.clone();n.y=Math.max(n.y,t+.15),this._light(n.clone().add(zs.set(0,.8,0)),16752704,2600,40,9e3);for(let i=0;i<16;i++)this.add.spawn({pos:n.clone().add(new R(te(-.4,.4),te(0,.6),te(-.4,.4))),vel:new R(te(-4,4),te(1,6),te(-4,4)),life:te(.25,.5),size:[te(.6,1.2),te(2.2,3.6)],drag:4,cell:2,col:[30,14,4],col1:[3,.7,.1],alpha:[1,0],spin:te(-2,2)});for(let i=0;i<26;i++){let s=Math.random()*Math.PI*2,o=te(.5,3.5);this.dust.spawn({pos:n.clone().add(new R(Math.cos(s)*.3,te(.1,1.2),Math.sin(s)*.3)),vel:new R(Math.cos(s)*o,te(1.5,4.5),Math.sin(s)*o),life:te(3,7),size:[te(.8,1.4),te(4,7)],drag:1.4,g:-.35,cell:0,col:[.16,.15,.14],col1:[.42,.41,.4],alpha:[.9,0],fadeIn:.12,spin:te(-.4,.4)})}for(let i=0;i<22;i++){let s=i/22*Math.PI*2+te(-.1,.1),o=te(7,12);this.dust.spawn({pos:new R(n.x,t+.3,n.z),vel:new R(Math.cos(s)*o,te(.3,1.2),Math.sin(s)*o),life:te(1.5,2.8),size:[.6,te(2.5,4)],drag:2.6,g:-.1,cell:0,col:[.48,.44,.38],alpha:[.6,0],fadeIn:.05})}for(let i=0;i<46;i++){let s=new R(te(-1,1),te(.1,1.2),te(-1,1)).normalize();this.add.spawn({pos:n,vel:s.multiplyScalar(te(12,38)),life:te(.3,1),size:[.02,.02],streak:.025,g:9.8,drag:.6,cell:1,col:[14,7,2],col1:[4,1,.1],alpha:[1,.5],bounce:.35})}for(let i=0;i<24;i++){let s=new R(te(-1,1),te(.4,1.5),te(-1,1)).normalize();this.dust.spawn({pos:n,vel:s.multiplyScalar(te(4,14)),life:te(1.5,3),size:[te(.03,.08),te(.03,.08)],g:9.8,drag:.3,cell:3,col:[.22,.2,.18],alpha:[1,1],spin:te(-15,15),bounce:.3})}return this.decal(new R(n.x,t+.01,n.z),new R(0,1,0),te(2.6,3.4),3,[1,1,1]),n}flashbang(e){this._light(e.clone().add(zs.set(0,.4,0)),15660287,9e3,60,4e4);for(let t=0;t<4;t++)this.add.spawn({pos:e,life:.12,size:[.6,3.5],cell:1,col:[60,60,70],alpha:[1,0]});for(let t=0;t<20;t++){let n=new R(te(-1,1),te(-.2,1),te(-1,1)).normalize();this.add.spawn({pos:e,vel:n.multiplyScalar(te(5,16)),life:te(.15,.4),size:[.015,.015],streak:.03,g:9.8,cell:1,col:[14,14,16],alpha:[1,0]})}for(let t=0;t<6;t++)this.dust.spawn({pos:e,vel:new R(te(-1,1),te(.3,1.5),te(-1,1)),life:te(1.5,3),size:[.3,te(1.2,2)],drag:1.5,g:-.2,cell:0,col:[.62,.62,.62],alpha:[.5,0],fadeIn:.08})}syncGrenades(e,t){let n=new Set;for(let i of e){n.add(i.id);let s=this.nades.get(i.id);s||(s=new Ie(this.nadeGeo[i.kind]||this.nadeGeo.frag,this.nadeMat),s.castShadow=!0,s.userData.spin=new R(te(-1,1),te(-1,1),te(-1,1)).normalize(),s.userData.trailT=0,this.scene.add(s),this.nades.set(i.id,s)),s.position.set(i.x,i.z,-i.y);let o=Math.hypot(i.vx,i.vy,i.vz);!i.rest&&o>.3?s.rotateOnAxis(s.userData.spin,t*Math.min(25,o*1.6)):(i.rest||i.rolling)&&(Hr.setFromQuaternion(s.quaternion),s.rotation.set(Math.PI/2,Hr.y,0)),i.kind==="smoke"&&i.rest&&(s.userData.trailT-=t)<0&&(s.userData.trailT=.05,this.dust.spawn({pos:s.position,vel:new R(te(-.3,.3),te(.8,1.6),te(-.3,.3)),life:1.2,size:[.08,.6],drag:1,g:-.2,cell:0,col:[.75,.76,.76],alpha:[.5,0],fadeIn:.05}))}for(let[i,s]of this.nades)n.has(i)||(this.scene.remove(s),this.nades.delete(i))}syncSmokes(e,t){let n=new Set,i=Ot.smoke;for(let s of e){n.add(s.id);let o=this.smokeClouds.get(s.id),a=s.x,l=s.z+i.lift,c=-s.y;if(!o){o={ref:{x:a,z:c,k:0,gone:!1},seed:Math.random()*100,jetT:0,built:!1,x:a,y:l,z:c},this.smokeClouds.set(s.id,o);for(let h=0;h<14;h++)this.dust.spawn({pos:new R(a,s.z+.1,c),vel:new R(te(-3,3),te(1,4),te(-3,3)),life:te(1.5,3),size:[.3,te(2,3.2)],drag:1.8,g:-.1,cell:0,col:[.8,.8,.8],alpha:[.75,0],fadeIn:.1})}if(o.ref.k=s.k,o.k=s.k,o.t=s.t,o.r=s.r*(.3+.7*Math.min(1,s.t/i.grow)),o.life=s.life,!this.volumetric&&!o.built){o.built=!0;let h=46;for(let u=0;u<h;u++){let d=Math.random(),f=Math.random()*Math.PI*2,p=Math.cbrt(d)*s.r*.78,x=l+(Math.random()*2-1)*s.r*.5,g=this.billowSmoke.spawn({pos:new R(a+Math.cos(f)*p,Math.max(s.z+.8,x),c+Math.sin(f)*p),vel:new R(te(-.08,.08),te(0,.05),te(-.08,.08)),life:s.life+3,size:[te(3.2,4.2),te(4.4,5.6)],cell:0,col:[.8,.81,.82],alpha:[.92,.92],spin:te(-.06,.06),ref:o.ref,fadeIn:te(.3,1)});g.ox=a,g.oz=c}}}for(let[s,o]of this.smokeClouds)n.has(s)||(o.ref.gone=!0,this.smokeClouds.delete(s))}smokeVolumes(e){let t=[];for(let n of this.smokeClouds.values())n.k>.003&&t.push({x:n.x,y:n.y,z:n.z,r:n.r,k:n.k,seed:n.seed,d:Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)});return t.sort((n,i)=>n.d-i.d),t}setVolumetric(e){if(this.volumetric!==e){this.volumetric=e,this.billowSmoke.clear();for(let t of this.smokeClouds.values())t.built=!1}}update(e){let t=this.groundAt;this.add.update(e,t),this.dust.update(e,t),this.billowSmoke.update(e,t);for(let n of this.lights)n.intensity>0&&(n.intensity=Math.max(0,n.intensity-e*(n.userData.decay||600)));for(let n in this.cases){let i=this.cases[n],s=i.mesh,o=0;for(let a=i.list.length-1;a>=0;a--)(i.list[a].t+=e)>14&&i.list.splice(a,1);for(let a of i.list){if(!a.rest){a.v.y-=9.81*e,a.p.addScaledVector(a.v,e),Ko.setFromAxisAngle(zs.copy(a.w).normalize(),a.w.length()*e),a.q.premultiply(Ko);let l=t?t(a.p.x,a.p.z)+.005:-1e9;a.p.y<l&&(a.p.y=l,a.bounces++,a.bounces<=2&&this.audio&&Math.abs(a.v.y)>1&&this.audio.shellDrop&&this.audio.shellDrop(a.kind,a.p),a.v.y=-a.v.y*.32,a.v.x*=.5,a.v.z*=.5,a.w.multiplyScalar(.45),Math.abs(a.v.y)<.35&&(a.rest=!0,Hr.setFromQuaternion(a.q),a.q.setFromEuler(Hr.set(Math.PI/2,Hr.y,0,"YXZ")),a.p.y=l+(n==="shotgun"?.01:.005)))}Jl.compose(a.p,a.q,ld.set(1,1,1)),s.setMatrixAt(o++,Jl)}s.count=o,s.instanceMatrix.needsUpdate=!0}this.shake=Math.max(0,this.shake-e*2.5)}clear(){this.add.clear(),this.dust.clear(),this.billowSmoke.clear(),this.decals.count=0,this.decalNext=0;for(let e in this.cases)this.cases[e].list.length=0,this.cases[e].mesh.count=0;for(let e of this.nades.values())this.scene.remove(e);this.nades.clear();for(let e of this.smokeClouds.values())e.ref.gone=!0;this.smokeClouds.clear();for(let e of this.lights)e.intensity=0}dispose(){this.clear();for(let e of[this.decalMat,this.caseMat,this.nadeMat])Bo(e)}};var tc=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);o=gs.resolveURL(c,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===o0){try{o[$e.KHR_BINARY_GLTF]=new Pd(e)}catch(u){i&&i(u);return}s=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:o[u]=new fd;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ld(s,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[u]=new Id;break;case $e.KHR_MESH_QUANTIZATION:o[u]=new Dd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function dS(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dd=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ms(h),c.distance=u;break;case"spot":c=new _l(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},fd=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,n){let i=[];e.color=new oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,it))}return Promise.all(i)}},pd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $(a,a)}return Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,it)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(a[0],a[1],a[2],dn),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,it)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Ed=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ad=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rd=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Cd=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new ue,g=new R,m=new st,y=new R(1,1,1),_=new Ni(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,x.compose(g,m,y));for(let v in l)if(v==="_COLOR_0"){let w=l[v];_.instanceColor=new En(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Et.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},o0="glTF",Jo=12,n0={JSON:1313821514,BIN:5130562},Pd=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==o0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Jo,s=new DataView(e,Jo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===n0.JSON){let c=new Uint8Array(e,Jo+o,a);this.content=n.decode(c)}else if(l===n0.BIN){let c=Jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ud[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ud[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Vr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,dn,d)})})}},Id=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Dd=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},nc=class extends us{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,y=1-g,_=m-d+u;for(let v=0;v!==a;v++){let w=o[x+v+a],b=o[x+v+l]*h,T=o[p+v+a],E=o[p+v]*h;s[v]=y*w+_*b+g*T+m*E}return s}},fS=new st,Nd=class extends nc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return fS.fromArray(s).normalize().toArray(s),s}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},i0={9728:It,9729:Xe,9984:wu,9985:lo,9986:fr,9987:vn},s0={33071:Pi,33648:mo,10497:kt},cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pS={CUBICSPLINE:void 0,LINEAR:br,STEP:wr},hd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mS(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),r.DefaultMaterial}function Hs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gS(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function xS(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vS(r){let e,t=r.extensions&&r.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ud(t.attributes):e=r.indices+":"+ud(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ud(r.targets[n]);return e}function ud(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Od(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yS(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _S=new ue,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new yl(this.options.manager):this.textureLoader=new Ml(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Hs(s,a,i),Vi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(gs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=cd[i.type],a=Vr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Qe(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=cd[i.type],c=Vr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(y);_||(x=new c(a,m*f,i.count*f/h),_=new Cr(x,f/h),t.cache.add(y,_)),g=new Fs(_,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Qe(x,l,p);if(i.sparse!==void 0){let m=cd.SCALAR,y=Vr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new y(o[1],_,i.sparse.count*m),b=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Qe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,E=w.length;T<E;T++){let M=w[T];if(g.setX(M,b[T*l]),l>=2&&g.setY(M,b[T*l+1]),l>=3&&g.setZ(M,b[T*l+2]),l>=4&&g.setW(M,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=i0[d.magFilter]||Xe,h.minFilter=i0[d.minFilter]||vn,h.wrapS=s0[d.wrapS]||kt,h.wrapT=s0[d.wrapT]||kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==Xe,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Dt(x);g.needsUpdate=!0,d(g)}),t.load(gs.resolveURL(u,s.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Vi(u,o),u.userData.mimeType=o.mimeType||yS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Mo,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _o,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){let u=i[$e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,it)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Mt);let h=s.alphaMode||hd.OPAQUE;if(h===hd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new $(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Zt){let u=s.emissiveFactor;a.emissive=new oe().setRGB(u[0],u[1],u[2],dn)}return s.emissiveTexture!==void 0&&o!==Zt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,it)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Vi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Hs(i,u,s),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return r0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=vS(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=r0(new _t,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?mS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=o[f],m,y=c[f];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new sl(x,y):new Ie(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Kn.TRIANGLE_STRIP?m.geometry=ad(m.geometry,Tl):g.mode===Kn.TRIANGLE_FAN&&(m.geometry=ad(m.geometry,Lo));else if(g.mode===Kn.LINES)m=new ll(x,y);else if(g.mode===Kn.LINE_STRIP)m=new Pr(x,y);else if(g.mode===Kn.LINE_LOOP)m=new cl(x,y);else if(g.mode===Kn.POINTS)m=new hl(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&xS(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Vi(m,s),g.extensions&&Hs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Hs(i,u[0],s),u[0];let d=new ft;s.extensions&&Hs(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(Nr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ls(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ue;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new rl(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,_=d.length;y<_;y++){let v=d[y],w=f[y],b=p[y],T=x[y],E=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,w,b,T,E);if(M)for(let S=0;S<M.length;S++)m.push(M[S])}return new vl(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,_S)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new yo:c.length>1?h=new ft:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Vi(h,s),s.extensions&&Hs(n,h,s),s.matrix!==void 0){let u=new ue;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ft;n.name&&(s.name=i.createUniqueName(n.name)),Vi(s,n),n.extensions&&Hs(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof yn||d instanceof Dt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];Ms[s.path]===Ms.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ms[s.path]){case Ms.weights:c=Oi;break;case Ms.rotation:c=Fi;break;case Ms.position:case Ms.scale:c=ki;break;default:switch(n.itemSize){case 1:c=Oi;break;case 2:case 3:default:c=ki;break}break}let h=i.interpolation!==void 0?pS[i.interpolation]:br,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+Ms[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Od(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Fi?Nd:nc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MS(r,e,t){let n=e.attributes,i=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){let h=Od(Vr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new R,l=new R;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Od(Vr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new en;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function r0(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Ud[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return tt.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Vi(r,e),MS(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?gS(r,e.targets,t):r})}var a0=r=>new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();async function l0(r){let e=document.getElementById("asset-model-"+r);if(e){let t=await fetch("data:application/octet-stream;base64,"+e.textContent.trim());return e.textContent="",a0(await t.arrayBuffer())}if(location.protocol==="file:")return null;try{let t=await fetch("assets/models/"+r+".glb.gz");return t.ok?a0(await t.arrayBuffer()):null}catch{return null}}async function p0(){let r=new tc,e=o=>o?new Promise((a,l)=>r.parse(o,"",a,l)):null,[t,n]=await Promise.all([l0("weapons"),l0("soldier")]),[i,s]=await Promise.all([e(t),e(n)]);return{weapons:i,soldier:s}}var vt=r=>new oe(r),kd=null;function SS(){if(kd)return kd;let r=256,e=new Uint8Array(r*r*4),t=(d,f)=>{let p=new Float32Array(d*d),x=f>>>0;for(let g=0;g<p.length;g++)x=x*1664525+1013904223>>>0,p[g]=x/4294967296;return p},n=(d,f,p,x)=>{let g=Math.floor(p),m=Math.floor(x),y=p-g,_=x-m;y=y*y*(3-2*y),_=_*_*(3-2*_);let v=(M,S)=>d[(S%f+f)%f*f+(M%f+f)%f],w=v(g,m),b=v(g+1,m),T=v(g,m+1),E=v(g+1,m+1);return w+(b-w)*y+(T-w)*_+(w-b-T+E)*y*_},i=t(16,3),s=t(32,5),o=t(64,7),a=t(8,11),l=24,c=new Float32Array(l*l*2),h=99;for(let d=0;d<l*l*2;d++)h=h*1664525+1013904223>>>0,c[d]=h/4294967296;for(let d=0;d<r;d++)for(let f=0;f<r;f++){let p=f/r,x=d/r,g=(d*r+f)*4,m=n(o,64,p*64,x*64)*.6+n(s,32,p*32,x*32)*.4,y=p*l,_=x*l,v=Math.floor(y),w=Math.floor(_),b=9;for(let M=-1;M<=1;M++)for(let S=-1;S<=1;S++){let P=((v+S)%l+l)%l,I=((w+M)%l+l)%l,D=(I*l+P)*2,k=v+S+c[D]-y,W=w+M+c[D+1]-_;b=Math.min(b,Math.hypot(k,W))}let T=n(i,16,p*16,x*16)*.65+n(a,8,p*8,x*8)*.35,E=1-Math.abs(n(s,32,p*32+7,x*32+3)*2-1);e[g]=m*255,e[g+1]=Math.min(1,b)*255,e[g+2]=T*255,e[g+3]=E*255}let u=new Jt(e,r,r);return u.wrapS=u.wrapT=kt,u.generateMipmaps=!0,u.minFilter=vn,u.magFilter=Xe,u.needsUpdate=!0,kd=u,u}var wS=`
  uniform sampler2D uDetailNoise; varying vec3 vObjPos; varying vec3 vObjN; varying float vAO;
  uniform vec3 uCamoA; uniform vec3 uCamoB; uniform vec3 uCamoC; uniform vec3 uCamoD;
  vec4 tri(vec3 p, float s){
    vec3 w = pow(abs(vObjN), vec3(4.0)); w /= dot(w, vec3(1.0)) + 1e-5;
    return texture2D(uDetailNoise, p.yz * s) * w.x + texture2D(uDetailNoise, p.zx * s) * w.y + texture2D(uDetailNoise, p.xy * s) * w.z;
  }
  vec3 pnArb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection){
    vec3 vSigmaX = normalize(dFdx(surf_pos.xyz)), vSigmaY = normalize(dFdy(surf_pos.xyz)), vN = surf_norm;
    vec3 R1 = cross(vSigmaY, vN), R2 = cross(vN, vSigmaX);
    float fDet = dot(vSigmaX, R1) * faceDirection;
    vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
    return normalize(abs(fDet) * surf_norm - vGrad);
  }
`;function bS(r,e,t={}){let n=t.ao!==void 0?t.ao:.85,i=t.bump!==void 0?t.bump:1,s=t.camo||[7040600,5067330,8223330,3421998];return Rn(r,"detail",o=>{o.uniforms.uDetailNoise={value:SS()},o.uniforms.uCamoA={value:vt(s[0])},o.uniforms.uCamoB={value:vt(s[1])},o.uniforms.uCamoC={value:vt(s[2])},o.uniforms.uCamoD={value:vt(s[3])},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObjPos; varying vec3 vObjN; varying float vAO;
#ifndef USE_COLOR
  attribute vec3 color;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vObjPos = position; vObjN = normal; vAO = HAS_AO > 0.5 ? color.r : 1.0;`),o.vertexShader="const float HAS_AO = "+(t.hasAO?"1.0":"0.0")+`;
`+o.vertexShader;let a=o.fragmentShader.replace("#include <common>",`#include <common>
`+wS),l="",c="",h="0.0",u="0.0",d="0.001";e==="camo"||e==="fabric"?(d="0.0016",h="tri(vObjPos, 1.0 / 0.05).a * 0.5 + 0.5 * (sin(vObjPos.x * 3900.0 + vObjPos.y * 2100.0) * sin(vObjPos.z * 3900.0 - vObjPos.y * 2100.0))",u="0.00035",e==="camo"?l=`{
          vec4 n1 = tri(vObjPos, 1.0 / 2.2), n2 = tri(vObjPos + 3.1, 1.0 / 1.1);
          float a = n1.b * 0.7 + n2.r * 0.3, b = n2.b * 0.75 + n1.r * 0.25;
          vec3 c = uCamoA;
          c = mix(c, uCamoB, smoothstep(0.50, 0.53, a));
          c = mix(c, uCamoC, smoothstep(0.58, 0.61, b) * (1.0 - smoothstep(0.50, 0.53, a)));
          c = mix(c, uCamoD, smoothstep(0.63, 0.66, a * 0.6 + b * 0.4));
          diffuseColor.rgb = c * (0.92 + 0.16 * tri(vObjPos, 1.0 / 0.03).r);
        }`:l="diffuseColor.rgb *= 0.9 + 0.2 * tri(vObjPos, 1.0 / 0.04).r;",c="roughnessFactor = clamp(roughnessFactor * (0.92 + 0.16 * tri(vObjPos, 1.0 / 0.1).b), 0.0, 1.0);"):e==="polymer"?(d="0.0022",h="smoothstep(0.15, 0.6, tri(vObjPos, 1.0 / 0.06).g)",u="0.00025",l="diffuseColor.rgb *= 0.9 + 0.2 * tri(vObjPos, 1.0 / 0.25).b;",c="roughnessFactor = clamp(roughnessFactor * (0.85 + 0.3 * tri(vObjPos, 1.0 / 0.18).b), 0.0, 1.0);"):e==="metal"?(d="0.002",h="tri(vObjPos, 1.0 / 0.04).r",u="0.00008",l="diffuseColor.rgb *= 0.92 + 0.16 * tri(vObjPos, 1.0 / 0.3).b;",c="roughnessFactor = clamp(roughnessFactor * (0.75 + 0.5 * smoothstep(0.3, 0.8, tri(vObjPos, 1.0 / 0.15).b)), 0.05, 1.0);"):(e==="rubber"||e==="leather")&&(d="0.003",h="tri(vObjPos, 1.0 / 0.05).g",u=e==="leather"?"0.0004":"0.0002",l="diffuseColor.rgb *= 0.88 + 0.24 * tri(vObjPos, 1.0 / 0.2).b;",c="roughnessFactor = clamp(roughnessFactor * (0.85 + 0.25 * tri(vObjPos, 1.0 / 0.1).b), 0.0, 1.0);"),a=a.replace("#include <color_fragment>",`#include <color_fragment>
`+l).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+c).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // bump from the procedural height, faded out once a pattern period is smaller than a pixel
          float fp = length(fwidth(vObjPos));
          float k = ${u} * ${i.toFixed(3)} * (1.0 - smoothstep(${d} * 0.25, ${d}, fp));
          if (k > 0.0) {
            float hh = (${h}) * k / max(fp, 1e-6);           // height over the pixel footprint: dFdx gives a slope
            normal = pnArb(-vViewPosition, normal, vec2(dFdx(hh), dFdy(hh)), faceDirection);
          }
        }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        { float bao = mix(1.0, vAO, ${n.toFixed(3)});
          reflectedLight.indirectDiffuse *= bao; reflectedLight.indirectSpecular *= bao;
          reflectedLight.directDiffuse *= mix(1.0, bao, 0.35); reflectedLight.directSpecular *= mix(1.0, bao, 0.35); }`),o.fragmentShader=a},"detail-"+e+"-"+n+"-"+i+"-"+(t.hasAO?1:0)+"-"+s.join(",")),r.userData.detail={kind:e,opts:t},r}function m0(r,e,t,n){let i=a=>{let l=new _n(r);return bS(l,e,Object.assign({},t,{hasAO:a})),n||sn(l),l},s=i(!0),o=null;return s.userData.noAO=()=>o||(o=i(!1)),s}function sc(r){let e=(t,n,i)=>m0(t,n,i,r);return{gun_metal:e({color:vt(3816512),metalness:.85,roughness:.42,clearcoat:.25,clearcoatRoughness:.5,envMapIntensity:1},"metal"),gun_steel:e({color:vt(11119536),metalness:1,roughness:.26,envMapIntensity:1.1},"metal"),gun_polymer:e({color:vt(2763308),metalness:0,roughness:.62,sheen:.2,sheenRoughness:.6,sheenColor:vt(4210752)},"polymer"),gun_polymer_alt:e({color:vt(3948339),metalness:0,roughness:.66},"polymer"),gun_rubber:e({color:vt(1842204),metalness:0,roughness:.9},"rubber"),gun_lens:e({color:vt(662052),metalness:.2,roughness:.03,clearcoat:1,clearcoatRoughness:.02,iridescence:.8,iridescenceIOR:1.6,envMapIntensity:2.2},"plain",{ao:.3}),gun_brass:e({color:vt(13148773),metalness:1,roughness:.3},"metal"),gun_marking:e({color:vt(15263452),metalness:0,roughness:.5},"plain"),gun_red:e({color:vt(11015694),emissive:vt(16722448),emissiveIntensity:.35,metalness:0,roughness:.4},"plain",{ao:.5})}}var c0=[{main:3626890,trim:2373200},{main:9058864,trim:5580319}];function Qo(r,e){let t=c0[r]||c0[0],n=(i,s,o)=>m0(i,s,o,e);return{fabric_camo:n({color:16777215,roughness:.92,sheen:.6,sheenRoughness:.8,sheenColor:vt(5921868)},"camo"),fabric_dark:n({color:vt(2829609),roughness:.9,sheen:.5,sheenRoughness:.8,sheenColor:vt(3816504)},"fabric"),team_main:n({color:vt(t.main),roughness:.82,sheen:.4,sheenRoughness:.7,sheenColor:vt(t.main)},"fabric"),team_trim:n({color:vt(t.trim),roughness:.85,sheen:.4,sheenRoughness:.7,sheenColor:vt(t.trim)},"fabric"),boot_leather:n({color:vt(3878692),roughness:.62,clearcoat:.15,clearcoatRoughness:.6},"leather"),rubber_black:n({color:vt(1644825),roughness:.88},"rubber"),plastic_black:n({color:vt(2237220),roughness:.5,clearcoat:.2,clearcoatRoughness:.4},"polymer"),visor_glass:n({color:vt(1448992),metalness:.5,roughness:.05,clearcoat:1,clearcoatRoughness:.03,iridescence:.6,iridescenceIOR:1.5,envMapIntensity:2},"plain",{ao:.3}),metal_dark:n({color:vt(4869200),metalness:.9,roughness:.4},"metal"),skin:n({color:vt(11569780),roughness:.6,sheen:.3,sheenColor:vt(13146756)},"plain")}}function Gr(r,e){let t=new Set;return r.traverse(n=>{if(!n.isMesh)return;let i=s=>{let o=(s&&s.name||"").replace(/\.\d+$/,""),a=e[o]||e.gun_polymer||e.fabric_dark;return!n.geometry.attributes.color&&a.userData.noAO&&(a=a.userData.noAO()),t.add(a),a};n.material=Array.isArray(n.material)?n.material.map(i):i(n.material),n.castShadow=!0,n.receiveShadow=!0}),[...t]}var TS=new R,ic=new R,zd=new R,ES=new R,AS=new R,g0=new R,h0=new st,u0=new st,d0=new st,Bd=new ue;function Vs(r,e){r.parent.getWorldQuaternion(d0),r.quaternion.copy(d0.invert().multiply(e)),r.updateMatrixWorld(!0)}function f0(r,e,t){h0.setFromUnitVectors(e,t),r.getWorldQuaternion(u0),Vs(r,h0.multiply(u0))}function $o(r,e,t,n,i){r.updateMatrixWorld(!0);let s=r.getWorldPosition(TS),o=e.getWorldPosition(ic),a=t.getWorldPosition(zd),l=s.distanceTo(o),c=o.distanceTo(a),h=Math.min(Math.max(s.distanceTo(n),Math.abs(l-c)+1e-4),l+c-1e-4),u=AS.copy(n).sub(s).normalize(),d=g0.copy(i).sub(s);d.addScaledVector(u,-d.dot(u)),d.lengthSq()<1e-10&&d.set(0,-1,0).addScaledVector(u,-u.y),d.normalize();let f=(l*l+h*h-c*c)/(2*l*h),p=Math.sqrt(Math.max(0,1-f*f)),x=ES.copy(s).addScaledVector(u,l*f).addScaledVector(d,l*p),g=o.clone().sub(s).normalize(),m=x.clone().sub(s).normalize();f0(r,g,m),e.getWorldPosition(ic),t.getWorldPosition(zd);let y=zd.clone().sub(ic).normalize(),_=n.clone().sub(ic).normalize();f0(e,y,_)}function rc(r,e,t,n,i){r.updateMatrixWorld(!0),Bd.copy(r.matrixWorld).invert().multiply(e.matrixWorld),Bd.invert().premultiply(t),Bd.decompose(n,i,g0)}function oc(r){let e=new Map,t=new Map,n=r.clone();return x0(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function x0(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)x0(r.children[n],e.children[n],t)}var ta=r=>r.replace(/\s/g,"_").replace(/[[\].:/]/g,"");function Gs(r,e){return r.getObjectByName(e)||r.getObjectByName(ta(e))}function Wd(r,e){let t=null,n=ta(e);return r.traverse(i=>{!t&&i.isBone&&(i.name===e||i.name===n)&&(t=i)}),t}var ac={rifle:{sight:[.135,-.12,-.32],rot:[.02,.36,-.1],fwd:.24},smg:{sight:[.135,-.125,-.32],rot:[.02,.36,-.1],fwd:.26},shotgun:{sight:[.14,-.13,-.36],rot:[.02,.33,-.1],fwd:.35},sniper:{sight:[.14,-.15,-.3],rot:[.02,.3,-.08],fwd:.46},pistol:{sight:[.11,-.105,-.41],rot:[0,.22,-.04],fwd:.12}},RS=["upper_arm.L","forearm.L","hand.L","upper_arm.R","forearm.R","hand.R"],M0=r=>r<=0?0:r>=1?1:r*r*(3-2*r),zt=(r,e,t)=>M0((r-e)/(t-e)),Yt=new R,li=new R,Wr=new st,yb=new st,Gi=new un,y0=new ue,Hd=new ue,ea=new R,lc=new st,Vd=new R,Gd=new R;function _0(r){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");if(t.globalCompositeOperation="lighter",r==="front"){let i=t.createRadialGradient(128,128,2,128,128,70);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.4,"rgba(255,230,180,0.7)"),i.addColorStop(1,"rgba(255,160,60,0)"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<7;s++){let o=s/7*Math.PI*2+Math.random()*.4,a=80+Math.random()*45;t.save(),t.translate(128,128),t.rotate(o);let l=t.createLinearGradient(0,0,a,0);l.addColorStop(0,"rgba(255,240,200,0.95)"),l.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=l,t.beginPath(),t.moveTo(0,-9),t.lineTo(a,0),t.lineTo(0,9),t.fill(),t.restore()}}else for(let i=0;i<3;i++){let s=t.createLinearGradient(0,0,256,0);s.addColorStop(0,"rgba(255,250,220,1)"),s.addColorStop(.35,"rgba(255,190,90,0.7)"),s.addColorStop(1,"rgba(255,110,30,0)"),t.fillStyle=s,t.beginPath(),t.moveTo(0,114),t.quadraticCurveTo(110,68+i*18,256,128+(i-1)*22),t.quadraticCurveTo(110,188-i*18,0,142),t.fill()}let n=new Nn(e);return n.colorSpace=it,n}var cc=class{constructor(e){this.scene=new pi,this.camera=new Lt(54,1,.01,10),this.sun=new qn(16773596,3.1),this.scene.add(this.sun),this.scene.add(this.sun.target),this.hemi=new ps(13623551,8354406,.9),this.scene.add(this.hemi),this.flashLight=new ms(16756832,0,2.5,2),this.scene.add(this.flashLight),this.root=new ft,this.scene.add(this.root),this.mats=sc(!0),this.guns={};for(let i of Object.keys(ac)){let s=Gs(e.weapons.scene,i);if(!s)continue;let o=s.clone(!0);Gr(o,this.mats),o.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.castShadow=!1)});let a=c=>Gs(o,i+"_"+c),l={id:i,root:o,mag:a("mag"),bolt:a("bolt"),pump:a("pump"),muzzle:a("muzzle"),eject:a("eject"),sight:a("sight"),gripR:a("grip_r"),gripL:a("grip_l")};for(let c of["mag","bolt","pump"])if(l[c]){let h=l[c].userData;h.rest=l[c].position.clone(),h.restQ=l[c].quaternion.clone(),h.travel=+(h.travel||.04),h.axis=Array.isArray(h.travel_axis)?new R().fromArray(h.travel_axis).normalize():new R(0,c==="mag"?-1:0,c==="mag"?0:-1)}l.mag&&(l.spare=l.mag.clone(!0),l.spare.visible=!1,o.add(l.spare),l.magAxis=this._magAxis(l)),this._addFlash(l),o.visible=!1,this.root.add(o),this.guns[i]=l}this.rig=oc(e.soldier.scene),Gr(this.rig,Qo(0,!0));let t=new Set(RS.map(ta));this.rig.traverse(i=>{if(!i.isMesh)return;i.frustumCulled=!1,i.castShadow=!1;let s=ta(i.name),o=/^arm[LR]/.test(s)||/^glove/.test(s);if(!o&&!i.isSkinnedMesh){let a=i.parent;for(;a&&!a.isBone;)a=a.parent;o=!!a&&t.has(ta(a.name))&&!/^(head|helmet|vest|pack|belt)/.test(s)}i.visible=o});let n=i=>Wd(this.rig,i)||Gs(this.rig,i);this.bones={uL:n("upper_arm.L"),fL:n("forearm.L"),hL:n("hand.L"),uR:n("upper_arm.R"),fR:n("forearm.R"),hR:n("hand.R"),chest:n("chest")},this.gripR=n("hand_r_grip"),this.gripL=n("hand_l_grip"),this.eye=n("head_eye"),this.rest={};for(let i in this.bones)this.bones[i]&&(this.rest[i]=this.bones[i].quaternion.clone());this.root.add(this.rig),this.nade=new Ie(Bs("frag"),new rt({vertexColors:!0,metalness:.35,roughness:.5})),this.nade.visible=!1,this.nade.frustumCulled=!1,this.root.add(this.nade),this.nadeGeo={frag:this.nade.geometry,smoke:Bs("smoke"),flash:Bs("flash")},this.current=null,this.kick=0,this.kickV=0,this.kickSide=0,this.bob=0,this.swayX=0,this.swayY=0,this.lower=1,this.flashT=0,this.cycleT=9,this.shotN=0,this.reloadP=-1,this.drawT=1,this.throwT=-1,this.throwKind="frag",this.breath=0,this.landK=0,this.wasGround=!0,this.shade=1,this.inspectT=-1,this.ikErr={r:0,l:0},this.sunDir=new R(.5,.6,.5).normalize()}_magAxis(e){return e.mag.userData.axis.clone()}_addFlash(e){this.flashTex||(this.flashTex={front:_0("front"),side:_0("side")});let t=(l,c,h)=>{let u=new Ie(new fi(c[0],c[1]),new Zt({map:l,color:new oe(7,4.6,2.4),transparent:!0,blending:ss,depthWrite:!1,side:Mt,toneMapped:!1}));return u.frustumCulled=!1,u.renderOrder=10,h&&(u.rotation.y=h),u},n=e.id==="shotgun"||e.id==="sniper"?1.5:e.id==="pistol"?.75:1,i=new ft,s=t(this.flashTex.front,[.11*n,.11*n]),o=t(this.flashTex.side,[.16*n,.08*n],-Math.PI/2);o.position.z=.08*n;let a=new ft;a.rotation.z=Math.PI/2,a.add(o.clone()),i.add(s,o,a),i.visible=!1,e.muzzle?e.muzzle.add(i):e.root.add(i),e.flash=i}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}fire(){this.kickV+=1,this.kickSide=(Math.random()-.5)*2,this.flashT=.05,this.cycleT=0,this.shotN++;let e=this.guns[this.current];if(e&&e.flash){e.flash.rotation.z=Math.random()*Math.PI*2;let t=.75+Math.random()*.5;e.flash.scale.set(t,t,.7+Math.random()*.6)}}inspect(){this.reloadP<0&&this.drawT>=1&&(this.inspectT=0)}throwAnim(e){this.throwT=1e-4,this.throwKind=e,this.nade.geometry=this.nadeGeo[e]||this.nadeGeo.frag}toWorld(e,t,n){Yt.copy(e).project(this.camera);let i=-e.z,s=Math.tan(Nr.degToRad(t.fov)/2);return n.set(Yt.x*s*t.aspect*i,Yt.y*s*i,-i).applyMatrix4(t.matrixWorld),n}muzzleWorld(e,t){let n=this.guns[this.current];return!n||!n.muzzle?!1:(n.muzzle.getWorldPosition(li),this.toWorld(li,e,t),!0)}ejectWorld(e,t){let n=this.guns[this.current];return!n||!n.eject?!1:(n.eject.getWorldPosition(li),this.toWorld(li,e,t),!0)}update(e,t,n,i,s=1){let o=e.weapons[e.wi].def,a=o.id,l=this.guns[a];if(!l)return;this.current!==a&&(this.current&&this.guns[this.current]&&(this.guns[this.current].root.visible=!1),l.root.visible=!0,this.current=a,this.drawT=0,this.reloadP=-1),this.kick+=this.kickV*t*38,this.kickV=Math.max(0,this.kickV-t*22),this.kick=Math.max(0,this.kick-t*(4+this.kick*9)),this.kick=Math.min(this.kick,1.6),this.cycleT+=t,this.flashT-=t,this.drawT=Math.min(1,this.drawT+t/Math.max(.2,e.switchT>0?.5:.35));let c=e.reloadT>0;this.reloadP=c?1-e.reloadT/o.reload:-1,this.throwT>=0&&(this.throwT+=t,this.throwT>.75&&(this.throwT=-1));let h=e.throwT>0,u=Math.hypot(e.vx,e.vy);this.bob+=t*u*1.75;let d=Math.min(1,u/5.5)*(e.onGround?1:.15);e.onGround&&!this.wasGround&&(this.landK=Math.min(1,Math.abs(e.vz||0)/6+.4)),this.wasGround=e.onGround,this.landK=Math.max(0,this.landK-t*3.5),this.breath+=t,this.swayX+=(-n.dx*55e-5-this.swayX)*Math.min(1,t*10),this.swayY+=(n.dy*55e-5-this.swayY)*Math.min(1,t*10),this.swayX=Math.max(-.05,Math.min(.05,this.swayX)),this.swayY=Math.max(-.05,Math.min(.05,this.swayY));let f=ac[a],p=f.sight[0],x=f.sight[1],g=f.sight[2],m=f.rot[0],y=f.rot[1],_=f.rot[2];p+=Math.cos(this.bob)*.008*d+this.swayX*.6,x+=-Math.abs(Math.sin(this.bob))*.01*d+Math.sin(this.breath*1.6)*.0012+this.swayY*.6-this.landK*.025-(e.crouch?.006:0),_+=Math.cos(this.bob)*.025*d-this.swayX*1.2,y+=this.swayX*1.2,m+=this.swayY*.9+Math.sin(this.breath*1.6)*.002-this.landK*.05;let v=this.kick,w=a==="shotgun"||a==="sniper"?1.8:a==="pistol"?1.3:1;g+=v*.032*w,x+=v*.006*w,m+=v*.07*w,y+=this.kickSide*v*.012,_+=this.kickSide*v*.02;let b=1-M0(this.drawT);x-=b*.25,m-=b*.9,_+=b*.4;let T=0;if(this.reloadP>=0){let I=this.reloadP;T=zt(I,0,.12)*(1-zt(I,.86,1))}a==="pistol"?(_+=T*.35,m+=T*.16,x-=T*.01,p-=T*.03):(_-=T*.32,m+=T*.2,y+=T*.16,x+=T*.115,p-=T*.075,g-=T*.02);let E=0;if(h?E=Math.min(1,(.4-e.throwT)/.12):this.throwT>=0&&(E=1-zt(this.throwT,.35,.75)),x-=E*.3,m-=E*.8,this.inspectT>=0)if(e.reloadT>0||e.switchT>0||this.cycleT<.05||h)this.inspectT=-1;else{this.inspectT+=t;let I=this.inspectT,D=zt(I,0,.5)*(1-zt(I,1.2,1.6)),k=zt(I,1.3,1.7)*(1-zt(I,2.4,2.9));y+=D*.95-k*.55,_+=D*.45-k*.7,m+=D*.15+k*.25,p-=D*.06+k*.04,x+=D*.03+k*.02,g+=D*.04,I>2.9&&(this.inspectT=-1)}let M=l.root;Gi.set(m,Math.PI+y,_,"YXZ"),M.quaternion.setFromEuler(Gi),M.position.set(0,0,0),M.updateMatrixWorld(!0);let S=l.sight?l.sight.position:li.set(0,.06,0);Yt.copy(S).applyQuaternion(M.quaternion),M.position.set(p-Yt.x,x-Yt.y,g-Yt.z),this._parts(l,o,e),M.updateMatrixWorld(!0),this._arms(l,e,E);let P=this.flashT>0&&!h;l.flash&&(l.flash.visible=P),this.flashLight.intensity=P?6:0,P&&l.muzzle&&l.muzzle.getWorldPosition(this.flashLight.position),this.shade+=(s-this.shade)*Math.min(1,t*6),i&&(Wr.copy(i.quaternion).invert(),this.sun.position.copy(this.sunDir).applyQuaternion(Wr).multiplyScalar(5),this.hemi.position.set(0,1,0).applyQuaternion(Wr),Gi.setFromRotationMatrix(y0.makeRotationFromQuaternion(Wr),"ZYX"),this.scene.environmentRotation.set(Gi.x,Gi.y,Gi.z,"XYZ")),this.sun.intensity=3.1*(.12+.88*this.shade),this.root.visible=!e.scoped}_parts(e,t,n){let i=60/t.rpm;if(e.bolt){let s=e.bolt.userData,o=n.weapons[n.wi].mag,a=0;if(t.id==="sniper"){let l=this.cycleT,c=.25,h=Math.min(1.1,i*.8);a=l>c&&l<h?Math.sin(Math.PI*(l-c)/(h-c)):0,e.bolt.quaternion.copy(s.restQ);let u=l>c*.8&&l<h+.1?Math.min(1,Math.min(l-c*.8,h+.1-l)/.08):0;u>0&&e.bolt.quaternion.multiply(Wr.setFromAxisAngle(Yt.set(0,0,1),u*1.1))}else if(t.id==="shotgun")a=0;else{let l=Math.min(i*.85,.07);a=this.cycleT<l?Math.sin(Math.PI*this.cycleT/l):0,t.id==="pistol"&&o===0&&this.reloadP<0&&(a=1)}if(this.reloadP>=0&&t.id!=="shotgun"){let l=this.reloadP;a=Math.max(a,zt(l,.72,.78)*(1-zt(l,.8,.84)))}e.bolt.position.copy(s.rest).addScaledVector(s.axis,s.travel*a)}if(e.pump){let s=e.pump.userData,o=this.cycleT,a=.18,l=.55,c=o>a&&o<l?Math.sin(Math.PI*(o-a)/(l-a)):0;e.pumpK=c,e.pump.position.copy(s.rest).addScaledVector(s.axis,s.travel*c)}if(e.mag){let s=e.mag.userData,o=e.magAxis,a=0,l=!0,c=!1,h=0;if(this.reloadP>=0&&t.id!=="shotgun"){let u=this.reloadP;a=zt(u,.1,.2)*s.travel+zt(u,.2,.32)*.5,l=u<.32,c=u>=.36,h=1-zt(u,.36,.56)*.75-zt(u,.58,.68)*.25}e.mag.visible=l,e.mag.position.copy(s.rest).addScaledVector(o,a),e.spare.visible=c,e.spare.position.copy(s.rest).addScaledVector(o,h*(s.travel+.32)),e.spare.quaternion.copy(s.restQ).multiply(Wr.setFromAxisAngle(Yt.set(1,0,0),h*.5))}}_arms(e,t,n){let i=this.bones;if(!i.uR||!this.gripR)return;let s=this.rig,o=ac[e.id]&&ac[e.id].fwd||.2;s.position.set(0,0,0),s.quaternion.setFromEuler(Gi.set(0,Math.PI-(e.id==="pistol"?.15:.42),0));for(let c in this.rest)i[c].quaternion.copy(this.rest[c]);s.updateMatrixWorld(!0),this.eye&&(this.eye.getWorldPosition(Yt),s.position.set(-Yt.x+.03,-Yt.y-.06,-Yt.z+.06-o),s.updateMatrixWorld(!0));let a=Hd;if(n>.02&&this.throwT>=0||t.throwT>0){let c=t.throwT>0?Math.min(1,(.4-t.throwT)/.3):1,h=this.throwT>=0?zt(this.throwT,0,.18):0;ea.set(.16-h*.1,-.06+c*.12-h*.05,-.12+c*.08-h*.45),this.throwT>.3&&(ea.y-=(this.throwT-.3)*1.2),lc.setFromEuler(Gi.set(-.4+h*1.2,.3,.2,"YXZ")),a.compose(ea,lc,Gd.set(1,1,1)),this.nade.visible=t.throwT>0||this.throwT>=0&&this.throwT<.14}else this.nade.visible=!1,e.gripR.updateMatrixWorld(!0),a.copy(e.gripR.matrixWorld);this._hand(i.uR,i.fR,i.hR,this.gripR,a,Vd.set(.35,-.8,.1)),this.ikErr.r=this.gripR.getWorldPosition(Yt).distanceTo(li.setFromMatrixPosition(a)),this.nade.visible&&(this.gripR.getWorldPosition(this.nade.position),this.gripR.getWorldQuaternion(this.nade.quaternion));let l=null;if(e.gripL&&!(t.throwT>0||this.throwT>=0)){if(e.gripL.updateMatrixWorld(!0),l=y0.copy(e.gripL.matrixWorld),e.pump&&e.pumpK){let c=Yt.copy(e.pump.userData.rest).applyMatrix4(e.root.matrixWorld);e.pump.getWorldPosition(li),l.premultiply(Hd.makeTranslation(li.x-c.x,li.y-c.y,li.z-c.z))}if(this.reloadP>=0&&e.mag){let c=this.reloadP,h=zt(c,.04,.12)*(1-zt(c,.2,.3)),u=zt(c,.2,.3)*(1-zt(c,.38,.5)),d=zt(c,.38,.5)*(1-zt(c,.68,.74)),f=zt(c,.68,.74)*(1-zt(c,.84,.95)),p=d>0?e.spare:e.mag;p.updateMatrixWorld(!0);let x=p.getWorldPosition(Yt).clone(),m=new R().setFromMatrixPosition(l).clone();if(m.lerp(x.clone().add(new R(0,-.06,0)),Math.max(h,d)),m.y-=u*.45,m.z+=u*.1,f>0&&e.bolt){let _=e.bolt.getWorldPosition(new R);m.lerp(_.add(new R(-.03,.02,.02)),f)}let y=new st().setFromRotationMatrix(l);l.compose(m,y,Gd.set(1,1,1))}}l?(this._hand(i.uL,i.fL,i.hL,this.gripL,l,Vd.set(-.6,-.6,-.1)),this.ikErr.l=this.gripL.getWorldPosition(Yt).distanceTo(li.setFromMatrixPosition(l))):(ea.set(-.2,-.55,-.1),lc.setFromEuler(Gi.set(0,0,0)),this._hand(i.uL,i.fL,i.hL,this.gripL,Hd.compose(ea,lc,Gd.set(1,1,1)),Vd.set(-.6,-.4,.2)))}_hand(e,t,n,i,s,o){if(!i)return;let a=new R,l=new st;rc(n,i,s,a,l),e.getWorldPosition(Yt);let c=Yt.clone().add(o);$o(e,t,n,a,c),Vs(n,l)}};var CS=r=>r<=0?0:r>=1?1:r*r*(3-2*r),kn=new R,S0=new R,Wi=new st,w0=new st,PS=new un,b0=new ue,bb=new R(1,1,1),T0=new R,na=new st,Xd=new R,qd=new R,LS=new R(0,1,0),Yd=null;function IS(){return Yd||(Yd={gun:sc(!1),gear:[Qo(0,!1),Qo(1,!1)]}),Yd}function DS(r){let e=document.createElement("canvas");e.width=256,e.height=64;let t=e.getContext("2d");t.font='600 34px "Microsoft YaHei", "PingFang SC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=6,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(r,128,32),t.fillStyle="#9cc4ff",t.fillText(r,128,32);let n=new Nn(e);n.colorSpace=it;let i=new ks(new hs({map:n,depthTest:!1,transparent:!0}));return i.scale.set(1,.25,1),i.position.set(0,2.05,0),i.renderOrder=5,i}var hc=class{constructor(e,t,n,i){this.models=e;let s=IS();this.gunMats=s.gun,this.group=new ft,this.model=oc(e.soldier.scene),Gr(this.model,s.gear[t]||s.gear[0]),this.model.traverse(a=>{a.isMesh&&(a.frustumCulled=!1,a.castShadow=!0,a.receiveShadow=!0)}),this.group.add(this.model);let o=a=>Wd(this.model,a)||Gs(this.model,a);this.B={hips:o("hips"),spine:o("spine"),chest:o("chest"),neck:o("neck"),head:o("head"),uL:o("upper_arm.L"),fL:o("forearm.L"),hL:o("hand.L"),uR:o("upper_arm.R"),fR:o("forearm.R"),hR:o("hand.R"),tL:o("thigh.L"),sL:o("shin.L"),ftL:o("foot.L"),tR:o("thigh.R"),sR:o("shin.R"),ftR:o("foot.R")},this.gripR=o("hand_r_grip"),this.gripL=o("hand_l_grip"),this.eye=o("head_eye"),this.rest={};for(let a in this.B)this.B[a]&&(this.rest[a]={q:this.B[a].quaternion.clone(),p:this.B[a].position.clone()});this.model.updateMatrixWorld(!0),this.restQ={};for(let a of["ftL","ftR"])this.B[a]&&(this.restQ[a]=this.B[a].getWorldQuaternion(new st));this.ankle={L:this.B.ftL?this.B.ftL.getWorldPosition(new R):new R(.1,.09,0),R:this.B.ftR?this.B.ftR.getWorldPosition(new R):new R(-.1,.09,0)},this.eyeRest=this.eye?this.eye.getWorldPosition(new R):new R(0,1.66,.08),this.guns={},this.gun=null,i&&(this.tag=DS(n),this.group.add(this.tag)),this.phase=Math.random()*6,this.fall=0,this.crouchK=0,this.kick=0,this.lastShot=-1,this.aimK=1,this.speedK=0,this.yawSm=null}_gunFor(e){if(this.guns[e]!==void 0)return this.guns[e];let t=Gs(this.models.weapons.scene,e);if(!t)return this.guns[e]=null,null;let n=t.clone(!0);Gr(n,this.gunMats),n.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!0)});let i=o=>Gs(n,e+"_"+o),s={root:n,muzzle:i("muzzle"),sight:i("sight"),gripR:i("grip_r"),gripL:i("grip_l"),mag:i("mag")};return n.visible=!1,this.group.add(n),this.guns[e]=s,s}muzzleWorld(e){return!this.gun||!this.gun.muzzle||!this.group.visible?!1:(this.gun.muzzle.getWorldPosition(e),!0)}update(e,t,n){let i=this.group,s=this.B;if(i.visible=n&&(e.alive||e.deadT<9),!i.visible)return;for(let S in this.rest)s[S].quaternion.copy(this.rest[S].q),s[S].position.copy(this.rest[S].p);let o=e.yaw;if(i.position.set(e.x,e.z,-e.y),!e.alive){this.fall=Math.min(1,this.fall+t*2.2);let S=CS(this.fall);i.rotation.set(-S*1.42,o+Math.PI/2,0,"YXZ"),i.position.y+=-S*.08,s.sL&&(s.sL.quaternion.multiply(Wi.setFromAxisAngle(kn.set(1,0,0),S*.6)),s.sR.quaternion.multiply(Wi.setFromAxisAngle(kn.set(1,0,0),S*.4))),s.spine&&s.spine.quaternion.multiply(Wi.setFromAxisAngle(kn.set(1,0,0),-S*.3)),this.gun&&(this.gun.root.visible=!1),this.tag&&(this.tag.visible=!1);return}this.fall=0,this.tag&&(this.tag.visible=!0),i.rotation.set(0,o+Math.PI/2,0,"YXZ"),i.updateMatrixWorld(!0);let a=Math.hypot(e.vx,e.vy);this.speedK+=(Math.min(1,a/5)-this.speedK)*Math.min(1,t*8),this.crouchK+=((e.crouch?1:0)-this.crouchK)*Math.min(1,t*9);let l=this.crouchK,c=.45+Math.min(a,6)*.1;this.phase+=t*a/c*Math.PI;let h=Math.cos(o),u=Math.sin(o),d=0,f=0;if(a>.05){let S=e.vx,P=e.vy;f=(S*h+P*u)/a,d=-(S*u-P*h)/a}if(s.hips){let S=this.speedK*.03*Math.abs(Math.cos(this.phase));s.hips.position.y-=l*.36+S,s.hips.position.z-=l*.06}i.updateMatrixWorld(!0),Xd.set(-1,0,0).applyQuaternion(i.quaternion);let p=e.pitch+(e.recoilP||0),x=(S,P)=>{P&&(P.getWorldQuaternion(w0),Wi.setFromAxisAngle(Xd,S),Vs(P,Wi.multiply(w0)))};x(-(this.speedK*.12+l*.25),s.spine),x(p*.3,s.spine),x(p*.35,s.chest),x(p*.35+l*.12,s.neck||s.head);let g=Math.min(1,a/3)*(.13-l*.05);for(let[S,P,I,D,k]of[["L",s.tL,s.sL,s.ftL,0],["R",s.tR,s.sR,s.ftR,Math.PI]]){if(!P||!I||!D)continue;let W=this.phase+k,B=-Math.cos(W)*c*.5*Math.min(1,a/1.5),Z=Math.max(0,Math.sin(W))*g,H=this.ankle[S];kn.set(H.x*(1+l*.5)+d*B,H.y+Z,H.z+f*B+l*.04),kn.applyMatrix4(i.matrixWorld);let ee=S0.set(S==="L"?.15:-.15,.4,1).applyMatrix4(i.matrixWorld);$o(P,I,D,kn,ee),Vs(D,Wi.copy(i.quaternion).multiply(this.restQ["ft"+S]))}let m=e.weapons[e.wi]&&e.weapons[e.wi].def,y=m?this._gunFor(m.id):null;if(this.gun&&this.gun!==y&&(this.gun.root.visible=!1),this.gun=y,!y)return;y.root.visible=!0,e.lastShotT!==this.lastShot&&e.sinceShot<.05&&(this.kick=1,this.lastShot=e.lastShotT),this.kick=Math.max(0,this.kick-t*9);let _=e.reloadT>0||e.switchT>0||e.throwT>0,v=e.sinceShot<1.5||a<3.5;this.aimK+=((_?.35:v?1:.55)-this.aimK)*Math.min(1,t*6),i.updateMatrixWorld(!0);let w=this.eye?this.eye.getWorldPosition(T0):T0.copy(this.eyeRest).applyMatrix4(i.matrixWorld),b=(1-this.aimK)*.55;qd.set(h*Math.cos(p-b),Math.sin(p-b),-u*Math.cos(p-b)),PS.set(0,0,0),b0.lookAt(kn.set(0,0,0),qd.clone().negate(),LS),na.setFromRotationMatrix(b0),e.reloadT>0&&na.multiply(Wi.setFromAxisAngle(kn.set(0,0,1),.5)),y.root.quaternion.copy(na),y.root.position.set(0,0,0),y.root.updateMatrixWorld(!0);let T=y.sight?y.sight.position.clone().applyQuaternion(na):new R(0,.06,0),E=m.id==="pistol",M=S0.copy(w).addScaledVector(Xd,E?.04:.035).addScaledVector(qd,(E?.42:.1)-this.kick*.04).add(kn.set(0,E?-.06:-.045-b*.08,0));if(kn.copy(M).sub(T),y.root.parent.updateMatrixWorld(!0),y.root.position.copy(y.root.parent.worldToLocal(kn)),Wi.copy(i.quaternion).invert(),y.root.quaternion.copy(Wi.multiply(na)),y.root.updateMatrixWorld(!0),s.uR&&this.gripR&&y.gripR&&this._hand(s.uR,s.fR,s.hR,this.gripR,y.gripR.matrixWorld,kn.set(.25,-.6,-.2).applyQuaternion(i.quaternion)),s.uL&&this.gripL&&y.gripL){let S=y.gripL.matrixWorld;if(e.reloadT>0&&y.mag){let P=1-e.reloadT/m.reload,I=Math.sin(Math.PI*Math.min(1,P*1.15)),D=y.mag.getWorldPosition(new R).add(new R(0,-.05-.25*Math.max(0,Math.sin(Math.PI*Math.min(1,P*2.2))),0));S=new ue().copy(y.gripL.matrixWorld).setPosition(new R().setFromMatrixPosition(y.gripL.matrixWorld).lerp(D,I))}this._hand(s.uL,s.fL,s.hL,this.gripL,S,kn.set(-.3,-.6,0).applyQuaternion(i.quaternion))}}_hand(e,t,n,i,s,o){let a=new R,l=new st;rc(n,i,s,a,l);let c=e.getWorldPosition(new R).add(o);$o(e,t,n,a,c),Vs(n,l)}dispose(){}};var NS={smoke:"\u70DF\u96FE\u5F39",flash:"\u95EA\u5149\u5F39",frag:"\u624B\u96F7"},Ws=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Ne=r=>document.getElementById(r),Xr=["#5aa2ff","#ff6a55"],US=["\u84DD\u961F","\u7EA2\u961F"],uc=class{constructor(){this.feed=[],this.radar=Ne("radar").getContext("2d"),this.radarT=0,this.msgT=0,this.hitT=0,this.dmg=[]}show(e){Ne("hud").style.display=e?"block":"none",Ne("hud").dataset.mode=e||"",Ne("match-only").style.display=e==="match"?"block":"none",Ne("roam-only").style.display=e==="roam"?"block":"none"}message(e,t="",n=2.5,i=""){Ne("msg-main").textContent=e,Ne("msg-sub").textContent=t,Ne("msg-main").style.color=i||"#fff",Ne("msg").style.opacity=1,this.msgT=n}killFeed(e,t,n,i){let s=document.createElement("div");s.className="feed-row";let o=document.createElement("b");if(o.textContent=e.name,o.style.color=Xr[e.team],s.append(o),i){let h=document.createElement("span");h.textContent=" + "+i.name+(n.assist_kind==="flash"?"\uFF08\u95EA\u5149\uFF09":""),h.style.color=Xr[i.team],h.style.opacity=.8,s.append(h)}let a=(n.blind?" \u81F4\u76F2\u4E2D":"")+(n.through_smoke?" \u7A7F\u70DF":""),l=document.createElement("span");l.textContent=" "+Ll(n.weapon).split(" ")[0]+a+(n.head?" \u25CE ":" \u203A ");let c=document.createElement("b");for(c.textContent=t.name,c.style.color=Xr[t.team],s.append(l,c),Ne("feed").prepend(s),this.feed.push({el:s,t:6});this.feed.length>6;)this.feed.shift().el.remove()}clearFeed(){for(let e of this.feed)e.el.remove();this.feed=[],Ne("report").style.display="none",this.reportT=0}hitMarker(e){this.hitT=.18,Ne("hitmarker").style.borderColor=e?"#ffd35a":"#fff"}damageFrom(e){this.dmg.push({a:e,t:.9}),Ne("vignette").style.opacity=.75}scoreboard(e,t){let n=Ne("scoreboard");if(n.style.display=t?"block":"none",!t||(this._sbT=(this._sbT||0)-1,this._sbT>0&&n.innerHTML))return;this._sbT=8;let i=e.scoreboard?e.scoreboard():e.soldiers.map(l=>({id:l.id,name:l.name,team:l.team,isPlayer:l.isPlayer,alive:l.alive,kills:l.kills,deaths:l.deaths,assists:0,adr:0,money:0,hp:Math.ceil(l.hp),armor:0,helmet:!1,primary:null})),s=e.player?e.player.team:-1,o=!!e.economy,a=[0,1].map(l=>{let c=i.filter(u=>u.team===l),h=o&&l===s;return`<div class="sb-team"><h3 style="color:${Xr[l]}">${US[l]} \xB7 ${e.score[l]} \u80DC</h3><table><tr><th>\u961F\u5458</th><th class="r">\u6DD8\u6C70</th><th class="r">\u52A9\u653B</th><th class="r">\u51FA\u5C40</th><th class="r">\u573A\u5747\u4F24\u5BB3</th>${h?'<th class="r">\u7ECF\u8D39</th>':""}<th>\u88C5\u5907</th><th></th></tr>`+c.map(u=>`<tr class="${u.alive?"":"dead"}${u.isPlayer?" me":""}"><td>${Ws(u.name)}</td><td class="r">${u.kills}</td><td class="r">${u.assists}</td><td class="r">${u.deaths}</td><td class="r">${u.adr}</td>${h?`<td class="r m">\xA5${u.money}</td>`:""}<td>${u.primary?Ws(Ll(u.primary).split(" ")[0]):"\u624B\u67AA"}${u.armor>0?u.helmet?" \xB7 \u7532\u76D4":" \xB7 \u7532":""}</td><td>${u.alive?u.hp<100?u.hp:"":"\u51FA\u5C40"}</td></tr>`).join("")+"</table></div>"});n.innerHTML=`<div class="sb-wrap">${a.join("")}</div>`}moneyPop(e,t){if(!e)return;let n=document.createElement("div");for(n.textContent=(e>0?"+\xA5"+e:"\u2212\xA5"+-e)+" "+t,e<0&&(n.className="neg"),Ne("moneypop").prepend(n),setTimeout(()=>{n.style.opacity=0},2600),setTimeout(()=>n.remove(),3100);Ne("moneypop").children.length>5;)Ne("moneypop").lastChild.remove()}damageReport(e,t=4.5){let n=Ne("report"),i=e.filter(s=>s.given||s.taken);if(!i.length){n.style.display="none";return}n.innerHTML='<h4>\u672C\u56DE\u5408\u4F24\u5BB3</h4><table><tr><td></td><td class="n">\u9020\u6210</td><td class="n">\u627F\u53D7</td><td></td></tr>'+i.map(s=>`<tr><td>${Ws(s.name)}</td><td class="n">${s.given} <small>(${s.givenHits})</small></td><td class="n">${s.taken} <small>(${s.takenHits})</small></td><td class="k">${s.eliminated?"\u5DF2\u6DD8\u6C70":s.eliminatedMe?"\u6DD8\u6C70\u4E86\u4F60":""}</td></tr>`).join("")+"</table>",n.style.display="block",this.reportT=t}renderBuy(e,t,n){let i=e.shopFor(t),s=[["weapon","\u6B66\u5668"],["armor","\u62A4\u7532"],["grenade","\u6295\u63B7\u7269"]],o=Math.ceil(e.buyTimeLeft(t)),a=`<div class="buy-head"><b>\u8D2D\u4E70\u88C5\u5907 \xB7 \u7ECF\u8D39 \xA5${t.money}</b><span>\u5269\u4F59 ${o} \u79D2 \xB7 \u6570\u5B57\u952E\u5FEB\u901F\u8D2D\u4E70 \xB7 B / Esc \u5173\u95ED</span></div><div class="buy-cols">`;for(let[c,h]of s)a+=`<div><h4>${h}</h4>`,i.forEach((u,d)=>{if(u.kind!==c)return;let f=u.kind==="grenade"?u.owned?" \xB7 \u5DF2\u6709 "+u.owned:"":u.owned?" \xB7 \u5DF2\u6301\u6709":"";a+=`<button class="buy-item${u.ok?"":" no"}${u.owned&&u.kind!=="grenade"?" owned":""}" data-id="${u.id}" title="${Ws(u.reason||"")}"><kbd>${d+1}</kbd><b>${Ws(u.name)}${f}</b><span class="pr">\xA5${u.price}</span><small>${Ws(u.desc||"")}</small></button>`}),a+="</div>";a+=`</div><div id="buy-msg">${Ws(n||"")}</div>`;let l=Ne("buy");return a!==this._buyHtml&&(this._buyHtml=a,l.innerHTML=a),i}update(e,t,n){let i=t.target,s=e.round;this.msgT>0&&(this.msgT-=n,this.msgT<=0&&(Ne("msg").style.opacity=0)),this.reportT>0&&(this.reportT-=n,this.reportT<=0&&(Ne("report").style.display="none")),this.hitT>0&&(this.hitT-=n),Ne("hitmarker").style.opacity=this.hitT>0?1:0;let o=Ne("vignette");+o.style.opacity>0&&(o.style.opacity=Math.max(0,+o.style.opacity-n*1.6));for(let v=this.feed.length-1;v>=0;v--){let w=this.feed[v];w.t-=n,w.t<1&&(w.el.style.opacity=Math.max(0,w.t)),w.t<=0&&(w.el.remove(),this.feed.splice(v,1))}let a=Ne("dmg-arcs");this.dmg=this.dmg.filter(v=>(v.t-=n)>0);let l=this.dmg.map(v=>`<div class="arc" style="transform:rotate(${(-(v.a-t.yaw)*180/Math.PI+90).toFixed(0)}deg);opacity:${Math.min(1,v.t*2).toFixed(2)}"></div>`).join("");if(l!==this._arcs&&(this._arcs=l,a.innerHTML=l),!i)return;let c=i.weapons[i.wi],h=c.def;Ne("hp").textContent=Math.max(0,Math.ceil(i.hp)),Ne("status").classList.toggle("low",i.hp<35);let u=(i.armor||0)>0||i.helmet;Ne("armor-row").classList.toggle("none",!u),u&&(Ne("armor").textContent=Math.round(i.armor||0),Ne("armor-label").textContent=i.helmet?"\u62A4\u7532 \xB7 \u5934\u76D4":"\u62A4\u7532");let d=e.player,f=!!e.economy&&d;if(Ne("money").style.display=f?"block":"none",f){Ne("money-v").textContent="\xA5 "+d.money;let v=e.canBuy(d)?Math.ceil(e.buyTimeLeft(d)):0;Ne("buy-hint").textContent=v>0?(this.touch?"":"B \u8D2D\u4E70 \xB7 ")+v+" \u79D2":""}let p=!!e.nadesOn&&i.nades,x="";p&&(x=["smoke","flash","frag"].map(v=>`<span class="${i.nades[v]?v===this.nadeSel?"on":"":"none"}">${NS[v]}\xD7${i.nades[v]}</span>`).join("")+(this.touch?"":"<span>G \u6295\u63B7 \xB7 4 \u5207\u6362</span>")),x!==this._nades&&(this._nades=x,Ne("nades").innerHTML=x),Ne("ammo").textContent=c.mag,Ne("reserve").textContent="/ "+c.reserve,Ne("weapon").textContent=h.name+(i.reloadT>0?" \xB7 \u6362\u5F39\u4E2D":"");let g=i.weapons.map((v,w)=>`<span class="${w===i.wi?"on":""}">${v.def.slot||w+1} ${v.def.name}</span>`).join("");g!==this._slots&&(this._slots=g,Ne("slots").innerHTML=g);let m=(i.scoped&&h.scoped!==void 0?h.scoped:h.spread)+Math.min(1.2,i.speedFrac)*h.moveSpread+(i.onGround?0:.07)+i.recoilP*.25,y=Math.min(60,5+m*900),_=Ne("crosshair");if(_.style.setProperty("--gap",y.toFixed(1)+"px"),_.style.display=i.scoped||!i.alive?"none":"block",Ne("scope").style.display=i.scoped&&i.alive&&t.firstPerson?"block":"none",e.opts.mode==="match"){let v=Math.max(0,s.t);Ne("timer").textContent=s.phase==="freeze"?"\u51C6\u5907 "+v.toFixed(0):s.phase==="live"?Math.floor(v/60)+":"+String(Math.floor(v%60)).padStart(2,"0"):"\u2014",Ne("score-a").textContent=e.score[0],Ne("score-b").textContent=e.score[1],Ne("alive-a").textContent="\u25CF".repeat(e.aliveCount(0)),Ne("alive-b").textContent="\u25CF".repeat(e.aliveCount(1)),Ne("cap-bar").style.width=(s.capture*100).toFixed(1)+"%",Ne("cap-bar").style.background=s.contest?"#ffe066":Xr[s.attackers];let w=e.player?e.player.team:0;Ne("cap-label").textContent=(s.attackers===w?"\u8FDB\u653B\uFF1A\u5360\u9886\u636E\u70B9":"\u9632\u5B88\uFF1A\u5B88\u4F4F\u636E\u70B9")+(s.contest?"\uFF08\u4E89\u593A\u4E2D\uFF09":s.capture>.01?` ${(s.capture*100).toFixed(0)}%`:""),Ne("spectate").style.display=e.player&&!e.player.alive&&s.phase!=="over"?"block":"none",e.player&&!e.player.alive&&(Ne("spectate").textContent="\u4F60\u5DF2\u51FA\u5C40 \xB7 \u6B63\u5728\u89C2\u6218 "+(i.name||"")+" \xB7 \u70B9\u51FB\u9F20\u6807\u5207\u6362")}this.radarT-=n,this.radarT<=0&&(this.radarT=.07,this.drawRadar(e,t))}drawRadar(e,t){let n=this.radar,i=190,s=i/2,o=t.target;if(!o)return;let a=e.opts.mode==="roam"?160:95,l=s/a,c=Math.cos(t.yaw),h=Math.sin(t.yaw),u=(v,w)=>s+(v*h-w*c)*l,d=(v,w)=>s-(v*c+w*h)*l;n.clearRect(0,0,i,i),n.save(),n.beginPath(),n.arc(s,s,s-1,0,7),n.clip(),n.fillStyle="rgba(14,18,22,0.72)",n.fillRect(0,0,i,i);let f=e.world,p=16;n.strokeStyle="rgba(220,225,230,0.75)",n.lineWidth=1,n.beginPath();let x=new Set,g=Math.floor((o.x-a-f.x0)/p),m=Math.floor((o.x+a-f.x0)/p),y=Math.floor((o.y-a-f.y0)/p),_=Math.floor((o.y+a-f.y0)/p);for(let v=y;v<=_;v++)for(let w=g;w<=m;w++){if(w<0||v<0||w>=f.nx||v>=f.ny)continue;let b=f.cells[v*f.nx+w];if(b)for(let T of b.segs)T.type!==0||x.has(T.id)||(x.add(T.id),n.moveTo(u(T.x1-o.x,T.y1-o.y),d(T.x1-o.x,T.y1-o.y)),n.lineTo(u(T.x2-o.x,T.y2-o.y),d(T.x2-o.x,T.y2-o.y)))}if(n.stroke(),e.opts.mode==="match"){let v=e.arena,w=e.round;n.beginPath(),n.arc(u(v.point[0]-o.x,v.point[1]-o.y),d(v.point[0]-o.x,v.point[1]-o.y),v.pointRadius*l,0,7),n.fillStyle=w.contest?"rgba(255,224,102,0.45)":"rgba(255,255,255,0.25)",n.fill(),n.strokeStyle="#fff",n.stroke(),n.beginPath(),n.arc(u(v.center[0]-o.x,v.center[1]-o.y),d(v.center[0]-o.x,v.center[1]-o.y),v.radius*l,0,7),n.strokeStyle="rgba(255,204,85,0.6)",n.stroke();for(let T of e.smokes||[])T.k>.05&&(n.beginPath(),n.arc(u(T.x-o.x,T.y-o.y),d(T.x-o.x,T.y-o.y),Math.max(3,T.r*l),0,7),n.fillStyle=`rgba(210,214,218,${(.55*T.k).toFixed(2)})`,n.fill());let b=e.player?e.player.team:o.team;for(let T of e.soldiers)if(!(!T.alive||T===o)){if(T.team!==b){let E=!1;for(let M of e.soldiers)if(M.alive&&M.team===b&&Math.hypot(M.x-T.x,M.y-T.y)<120&&f.los(M.x,M.y,M.z+1.5,T.x,T.y,T.z+1.2)){E=!0;break}if(!E)continue}n.fillStyle=Xr[T.team],n.beginPath(),n.arc(u(T.x-o.x,T.y-o.y),d(T.x-o.x,T.y-o.y),3.4,0,7),n.fill()}}n.fillStyle="#fff",n.beginPath(),n.moveTo(s,s-7),n.lineTo(s+5,s+5),n.lineTo(s-5,s+5),n.closePath(),n.fill(),n.restore(),n.strokeStyle="rgba(255,255,255,0.5)",n.lineWidth=2,n.beginPath(),n.arc(s,s,s-1,0,7),n.stroke()}};var E0={rifle:{f:1500,q:.7,dur:.16,thump:110,gain:1},smg:{f:2100,q:.9,dur:.1,thump:150,gain:.75},shotgun:{f:800,q:.5,dur:.3,thump:70,gain:1.25},sniper:{f:950,q:.5,dur:.42,thump:60,gain:1.35},pistol:{f:1900,q:1,dur:.11,thump:170,gain:.8}},dc=class{constructor(){this.ctx=null,this.volume=.6,this.at=0}resume(){try{if(!this.ctx){this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate,t=this.ctx.createBuffer(1,e,e),n=t.getChannelData(0);for(let o=0;o<e;o++)n[o]=Math.random()*2-1;this.noise=t;let i=Math.floor(e*2.4),s=this.ctx.createBuffer(2,i,e);for(let o=0;o<2;o++){let a=s.getChannelData(o);for(let l=0;l<i;l++){let c=l/e;a[l]=(Math.random()*2-1)*(Math.exp(-c*2.6)*.6+(c>.045&&c<.07?.35:0))}}this.reverb=this.ctx.createConvolver(),this.reverb.buffer=s,this.wet=this.ctx.createGain(),this.wet.gain.value=.55,this.reverb.connect(this.wet),this.wet.connect(this.master),this.ring=null}this.ctx.state==="suspended"&&this.ctx.resume(),this.master.gain.value=this.volume}catch{this.ctx=null}}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}_out(e,t=0){let n=this.ctx.createGain(),i=n;if(this.ctx.createStereoPanner){let s=this.ctx.createStereoPanner();s.pan.value=Math.max(-1,Math.min(1,e||0)),n.connect(s),i=s}if(i.connect(this.ring?this.ring.duck:this.master),t>0&&this.reverb){let s=this.ctx.createGain();s.gain.value=t,n.connect(s),s.connect(this.reverb)}return n}_burst(e,t,n,i,s,o,a=0){let l=this.ctx,c=l.currentTime+this.at,h=l.createBufferSource();h.buffer=this.noise,h.loop=!0;let u=l.createBiquadFilter();u.type="bandpass",u.frequency.value=e,u.Q.value=t;let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=o||12e3;let f=this._out(s,a);f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(8e-4,c+n),h.connect(u),u.connect(d),d.connect(f),h.start(c,Math.random()*.5),h.stop(c+n+.02)}_tone(e,t,n,i,s,o="sine",a=0){let l=this.ctx,c=l.currentTime+this.at,h=l.createOscillator();h.type=o,h.frequency.setValueAtTime(e,c),h.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n);let u=this._out(s,a);u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(8e-4,c+n),h.connect(u),h.start(c),h.stop(c+n+.02)}shot(e,t,n){if(!this.ctx)return;let i=E0[e]||E0.rifle,s=1/(1+t/22),o=14e3/(1+t/35),a=.18+Math.min(.6,t/120);this.at=t/343,t<120&&this._burst(6500,.5,.012,.5*i.gain*s,n,o,a*.5),this._burst(i.f,i.q,i.dur*(1+t/400),.9*i.gain*s,n,o,a),this._burst(i.f*.35,.8,i.dur*1.6,.35*i.gain*s,n,o*.5,a),this._tone(i.thump*1.6,i.thump*.5,.09,.8*i.gain*s,n,"sine",a*.5),this.at=0,t<3&&(this._burst(5200,2.5,.025,.12*i.gain,n,14e3),(e==="shotgun"||e==="sniper")&&(this.at=.3,this._burst(2600,3,.05,.22,n),this.at=.48,this._burst(1900,3,.06,.25,n),this.at=0))}whiz(e,t){if(!this.ctx)return;let n=Math.max(.2,1-t/4);this._burst(4800,1.2,.02,.5*n,e,16e3),this._tone(2400+Math.random()*600,900,.16,.07*n,e,"sawtooth")}explode(e,t){if(!this.ctx)return;let n=1/(1+e/30),i=9e3/(1+e/40),s=.5+Math.min(.5,e/60);this._burst(900,.4,.5*(1+e/200),1.4*n,t,i,s),this._burst(140,.6,1.4,1.3*n,t,600,s),this._tone(90,28,.9,1.4*n,t,"sine",s*.6)}flashbang(e,t,n=0){if(!this.ctx)return;let i=1/(1+e/25);this._burst(2400,.5,.35,1.5*i,t,14e3,.6),this._burst(300,.6,.6,1*i,t,2e3,.5),n>.6&&this.deafen(Math.min(4,n))}deafen(e){let t=this.ctx,n=t.currentTime;if(!this.ring){let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=2e4,a.connect(this.master),this.ring={duck:a}}let i=this.ring.duck.frequency;i.cancelScheduledValues(n),i.setValueAtTime(400,n),i.linearRampToValueAtTime(400,n+e*.6),i.exponentialRampToValueAtTime(2e4,n+e+.5);let s=t.createOscillator();s.type="sine",s.frequency.value=3900+Math.random()*300;let o=t.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.09,n+.05),o.gain.exponentialRampToValueAtTime(5e-4,n+e+.5),s.connect(o),o.connect(this.master),s.start(n),s.stop(n+e+.6)}smoke(e,t){if(!this.ctx)return;let n=this.ctx,i=n.currentTime,s=1/(1+e/15),o=n.createBufferSource();o.buffer=this.noise,o.loop=!0;let a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=3200,a.Q.value=.6;let l=this._out(t,.2);l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.35*s,i+.15),l.gain.setValueAtTime(.35*s,i+2),l.gain.exponentialRampToValueAtTime(8e-4,i+4.5),o.connect(a),a.connect(l),o.start(i),o.stop(i+4.6)}bounce(e,t,n,i){if(!this.ctx||n>45)return;let s=Math.min(1,t/8)/(1+n/8),o=e==="smoke"?1500:e==="flash"?2300:1100;this._burst(o,4,.06,.45*s,i,9e3,.1),this._tone(o*.5,o*.45,.05,.12*s,i,"triangle")}throwNade(){this.ctx&&(this._burst(900,.8,.18,.16,0,2500),this._burst(4200,5,.03,.12,0))}pin(){this.ctx&&(this._burst(5200,8,.03,.25,0),this._tone(3100,2900,.05,.05,0,"triangle"))}shellDrop(e){if(this.ctx&&Math.random()<.7){let t=e==="shotgun"?700:3800+Math.random()*900;this._tone(t,t*.98,e==="shotgun"?.05:.09,.04,0,"triangle")}}buy(){this.ctx&&(this._burst(3e3,3,.05,.2,0),setTimeout(()=>this.ctx&&this._tone(1320,1320,.06,.12,0,"triangle"),60))}armor(){this.ctx&&(this._burst(700,1.5,.08,.35,0,3e3),this._tone(220,120,.08,.25,0,"triangle"))}deny(){this.ctx&&this._tone(220,180,.12,.18,0,"square")}step(e,t,n="hard"){if(!this.ctx)return;let i=.16/(1+e/5),s=.85+Math.random()*.3;n==="grass"?(this._burst(260*s,.7,.11,i*.9,t,900,.05),this._burst(2400*s,.8,.07,i*.35,t,5e3)):n==="road"?(this._burst(300*s,1.1,.07,i,t,1600,.08),this._burst(1500*s,2,.03,i*.3,t,4e3)):(this._burst(380*s,1.3,.06,i,t,2200,.1),this._burst(3200*s,4,.018,i*.5,t,9e3,.05))}land(){this.ctx&&this._burst(200,.8,.12,.3,0,1200)}hit(e){this.ctx&&this._tone(e?1900:1250,e?1400:900,.07,.3,0,"triangle")}hurt(){this.ctx&&this._tone(180,70,.16,.5,0,"sawtooth")}kill(){this.ctx&&(this._tone(660,660,.08,.25,0,"triangle"),setTimeout(()=>this.ctx&&this._tone(990,990,.12,.25,0,"triangle"),90))}reload(){this.ctx&&(this._burst(2600,3,.04,.3,0),setTimeout(()=>this.ctx&&this._burst(1800,3,.05,.35,0),420))}empty(){this.ctx&&this._burst(3400,6,.03,.25,0)}ui(){this.ctx&&this._tone(520,700,.06,.15,0,"triangle")}round(e){this.ctx&&(e?[523,659,784]:[392,330,262]).forEach((n,i)=>setTimeout(()=>this.ctx&&this._tone(n,n,.22,.22,0,"triangle"),i*140))}go(){this.ctx&&this._tone(880,880,.25,.22,0,"square")}};var fc=class{constructor(e){this.opts=e,this.move={id:null,ox:0,oy:0,x:0,y:0},this.look=new Map,this.held={},this.fire=!1,this.firePressed=!1,this.crouch=!1,this.reloadT=0,this.score=!1,this.joy=document.getElementById("joy"),this.knob=document.getElementById("joy-knob");let t={passive:!1};document.addEventListener("touchstart",n=>this.start(n),t),document.addEventListener("touchmove",n=>this.moveEv(n),t),document.addEventListener("touchend",n=>this.end(n),t),document.addEventListener("touchcancel",n=>this.end(n),t)}reset(){this.move.id=null,this.move.x=this.move.y=0,this.look.clear(),this.held={},this.fire=this.firePressed=this.score=!1,this.reloadT=0,this.joy.style.display="none"}start(e){if(this.opts.isPlaying()){e.preventDefault();for(let t of e.changedTouches){let n=t.target&&t.target.closest?t.target.closest(".tbtn"):null;if(n){let i=n.id.slice(2);this.held[i]=t.identifier,n.classList.add("down"),i==="fire"?(this.fire=!0,this.firePressed=!0,this.look.set(t.identifier,[t.clientX,t.clientY])):i==="crouch"?this.opts.flying()||(this.crouch=!this.crouch):i==="reload"?this.reloadT=.15:i==="score"?this.score=!0:i!=="jump"&&this.opts.button(i);continue}t.clientX<window.innerWidth*.44&&this.move.id===null?(this.move.id=t.identifier,this.move.ox=t.clientX,this.move.oy=t.clientY,this.move.x=this.move.y=0,this.joy.style.display="block",this.joy.style.left=t.clientX+"px",this.joy.style.top=t.clientY+"px",this.knob.style.transform="translate(-50%, -50%)"):this.look.set(t.identifier,[t.clientX,t.clientY])}}}moveEv(e){if(!this.opts.isPlaying())return;e.preventDefault();let t=56;for(let n of e.changedTouches)if(n.identifier===this.move.id){let i=n.clientX-this.move.ox,s=n.clientY-this.move.oy,o=Math.hypot(i,s);o>t&&(i*=t/o,s*=t/o),this.move.x=i/t,this.move.y=s/t,this.knob.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${s}px))`}else if(this.look.has(n.identifier)){let i=this.look.get(n.identifier);this.opts.look(n.clientX-i[0],n.clientY-i[1]),i[0]=n.clientX,i[1]=n.clientY}}end(e){for(let t of e.changedTouches){t.identifier===this.move.id&&(this.move.id=null,this.move.x=this.move.y=0,this.joy.style.display="none"),this.look.delete(t.identifier);for(let n of Object.keys(this.held)){if(this.held[n]!==t.identifier)continue;delete this.held[n];let i=document.getElementById("t-"+n);i&&i.classList.remove("down"),n==="fire"&&(this.fire=!1),n==="score"&&(this.score=!1)}}this.opts.isPlaying()&&e.cancelable&&e.preventDefault()}apply(e,t){let n=Math.hypot(this.move.x,this.move.y);n>.14&&(e.mx=this.move.x,e.my=-this.move.y,e.walk=n<.55);let i=this.opts.flying();return e.jump=e.jump||this.held.jump!==void 0,e.crouch=e.crouch||(i?this.held.crouch!==void 0:this.crouch),this.reloadT>0&&(this.reloadT-=t,e.reload=!0),e.fire=e.fire||this.fire,e.firePressed=e.firePressed||this.firePressed,this.firePressed=!1,e}};var Se=r=>document.getElementById(r),Ss=new URLSearchParams(location.search),hi=Ss.has("test"),Zn=1/60,jd=["\u84DD\u961F","\u7EA2\u961F"],Ht=Ss.has("touch")||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",Ht);var nf=2,Ze={quality:Ht?"phone":"high",sens:1,fov:72,volume:.6,autofire:!0,assist:!0,v:nf},D0=!Ht&&!Ss.get("q");try{let r=JSON.parse(localStorage.getItem("thu-skirmish")||"{}");r.quality&&r.v>=nf&&(D0=!1),Object.assign(Ze,r,{v:nf})}catch{}fn[Ze.quality]||(Ze.quality=Ht?"phone":"high");Ss.get("q")&&fn[Ss.get("q")]&&(Ze.quality=Ss.get("q"));var Kd=()=>{try{localStorage.setItem("thu-skirmish",JSON.stringify(Ze))}catch{}};function hf(r){let e=Se("error");e.style.display="block",e.textContent="\u51FA\u9519\u4E86\uFF1A"+(r&&r.message?r.message:r)+`
\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome / Edge \u6253\u5F00\u3002`,console.error(r)}window.addEventListener("error",r=>hf(r.error||r.message));window.addEventListener("unhandledrejection",r=>hf(r.reason));var _i=Se("view"),jt=new nl({canvas:_i,antialias:fn[Ze.quality].aa,powerPreference:"high-performance"});jt.toneMapping=Su;jt.toneMappingExposure=.95;jt.shadowMap.enabled=!0;jt.shadowMap.type=Mu;jt.autoClear=!1;var zn=new pi,ze=new Lt(Ze.fov,1,.12,9e3);ze.rotation.order="YXZ";var ws=new Kl,Ut=ws,ci=null,uf=null,A0=1,R0=0,$t=new Yl(jt,zn,ze,ws.scene,ws.camera);jt.shadowMap.autoUpdate=!1;function N0(){try{let r=jt.getContext(),e=r.getExtension("WEBGL_debug_renderer_info");return String(e?r.getParameter(e.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER))}catch{return""}}if(D0){let r=N0();/RTX\s*(50[789]0|4090|4080)|RX\s*(7900|9070)/i.test(r)?Ze.quality="extreme":/RTX\s*(40[67]0|30[789]0|5060)|RX\s*(6[89]00|7[78]00|9060)/i.test(r)&&(Ze.quality="ultra")}var ht=new uc,ct=new dc;ct.volume=Ze.volume;var mn,pt,ca,bs,df,q=null,_c=[],Cn="loading",Xs=new Map,sa=0,sf=performance.now(),pc=0,Zd=0,Sn=new Set,ge={fire:!1,firePressed:!1,slot:null,scope:!1,yaw:Math.PI/2,pitch:0,fly:!1,nade:"smoke",throw:null,throwSoft:!1},rf=["smoke","flash","frag"],C0={smoke:"\u70DF",flash:"\u95EA",frag:"\u96F7"},Bn=!1,aa="",of=0,qs={dx:0,dy:0},St={target:null,yaw:0,firstPerson:!0,spectate:0,fov:Ze.fov},af=null,Jd="old",mc=2,gc=0,OS=(r,e)=>{let t=r-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t};function U0(){if(!q||q.round.phase!=="freeze"&&q.round.phase!=="roam")return;let r=No[(No.indexOf(q.opts.primary)+1)%No.length];q.setPrimary(r),ht.message(Qt[r].name,"\u4E3B\u6B66\u5668\u5DF2\u66F4\u6362",1.2),ct.ui()}function O0(){!q||q.opts.mode!=="roam"||(ge.fly=!ge.fly,ht.message(ge.fly?"\u98DE\u884C\u6A21\u5F0F":"\u6B65\u884C\u6A21\u5F0F",ge.fly?Ht?"\u201C\u8DF3\u201D\u4E0A\u5347 \xB7 \u6309\u4F4F\u201C\u8E72\u201D\u4E0B\u964D":"\u7A7A\u683C\u4E0A\u5347 \xB7 Ctrl \u4E0B\u964D \xB7 Shift \u52A0\u901F":"",1.5))}function ff(r){let e=q&&q.player;if(!e||!e.alive||!q.nadesOn||q.round.phase==="freeze")return;let t=ge.nade;if(e.nades[t]>0||(t=rf.find(n=>e.nades[n]>0)),!t){ht.message("\u6CA1\u6709\u6295\u63B7\u7269",q.economy?"\u56DE\u5408\u5F00\u59CB\u65F6\u6309 B \u8D2D\u4E70":"",1.2,"#ffcc55"),ct.deny();return}ge.nade=t,ge.throw=t,ge.throwSoft=!!r}function F0(){let r=q&&q.player;if(!(!r||!q.nadesOn)){for(let e=1;e<=3;e++){let t=rf[(rf.indexOf(ge.nade)+e)%3];if(r.nades[t]>0||e===3){ge.nade=t;break}}ct.ui()}}function pf(){let r=q&&q.player;if(!r||!q.economy)return;let e=q.buyBlocked(r);if(e){ht.message(e,"",1.4,"#ffcc55"),ct.deny();return}Bn=!0,aa="",of=0,ht.renderBuy(q,r,aa),Se("buy").style.display="block",document.pointerLockElement&&document.exitPointerLock(),ge.fire=!1}function Es(r){if(Bn&&(Bn=!1,Se("buy").style.display="none",r&&!Ht&&!hi&&_i.requestPointerLock)){let e=_i.requestPointerLock();e&&e.catch&&e.catch(()=>{})}}function mf(r){let e=q&&q.player;if(!e)return;let t=q.buy(e,r);aa=t.ok?"":t.reason,t.ok||ct.deny(),ht.renderBuy(q,e,aa)}Se("buy").addEventListener("click",r=>{let e=r.target.closest(".buy-item");e&&mf(e.dataset.id)});document.getElementById("t-buy").addEventListener("click",()=>{Bn&&Es(!1)});function k0(){Se("teleport").style.display="flex",document.exitPointerLock&&document.exitPointerLock()}var qr=new fc({isPlaying:()=>Ht&&Cn==="playing"&&Se("teleport").style.display!=="flex"&&!Bn,flying:()=>ge.fly,look(r,e){let t=q&&q.player,n=.0052*Ze.sens*(t&&t.scoped?.3:1);ge.yaw-=r*n,ge.pitch=Math.max(-1.5,Math.min(1.5,ge.pitch-e*n)),qs.dx+=r,qs.dy+=e},button(r){ct.resume();let e=q&&q.player;r==="fire"?e&&!e.alive&&St.spectate++:r==="switch"&&e?(ge.slot=e.wi===0?2:1,ge.scope=!1):r==="scope"?ge.scope=!ge.scope:r==="pause"?Ts("paused"):r==="loadout"?U0():r==="buy"?Bn?Es(!1):pf():r==="nade"?ff(!1):r==="nadesel"?F0():r==="fly"?O0():r==="tp"&&k0()}});function gf(){let r=window.innerWidth,e=window.innerHeight;jt.setPixelRatio(Math.min(window.devicePixelRatio||1,fn[Ze.quality].pixelRatio)),jt.setSize(r,e,!1),ze.aspect=r/e,ze.updateProjectionMatrix(),ws.resize(r/e),ci&&ci.resize(r/e),$t.resize(),mn&&mn.setReflection(fn[Ze.quality].reflect||0)}window.addEventListener("resize",gf);async function FS(){let r=(i,s)=>{Se("load-text").textContent=i,Se("load-bar").style.width=(s*100).toFixed(0)+"%"};gf();let e=fn[Ze.quality].models!==!1?z0():Promise.resolve({}),t=await _m(r);bs=t.nav,df=await Mm(bs.roadmask),mn=new Bl(jt,zn,ze,t,fn[Ze.quality]),mn.setupSky(),ws.scene.environment=zn.environment,r("\u8F7D\u5165\u4EBA\u7269\u4E0E\u6B66\u5668\u6A21\u578B",.5),B0(await e),ze.far=fn[Ze.quality].fog*1.05,ze.updateProjectionMatrix();let n=null;if(Ss.get("near")){let[i,s,o]=Ss.get("near").split(",").map(Number);n={x:i,z:-s,r:o}}r("\u642D\u5EFA\u6821\u56ED",.55),await mn.buildStatic(i=>r("\u642D\u5EFA\u6821\u56ED",.55+.38*i),n),r("\u79CD\u6811",.95),await new Promise(i=>setTimeout(i,0)),mn.buildInstances(n),pt=new ec(zn,ct),pt.setGround((i,s)=>q?q.world.groundHeight(i,-s):-1e9),pt.setLight(Fn,new oe(16773596).multiplyScalar(3.1/Math.PI),new oe(.6,.67,.8),new oe(.34,.32,.27)),Object.assign($t.smoke,{sun:pt.light.sun,sunCol:pt.light.sunCol,sky:pt.light.sky,ground:pt.light.ground}),mn.applyQuality(fn[Ze.quality]),V0(fn[Ze.quality]),lf(),Vm().then(i=>{mn.initGrass(i),qi=XS(i)}).catch(i=>console.warn("grass mask not loaded: "+(i&&i.message?i.message:i))),ca=new Zl(zn),_c=Zm(zn,bs.places),zS(),r("\u5B8C\u6210",1),Ts("menu"),ze.position.set(-150,70,330),ze.rotation.set(-.32,.1,0),hi||requestAnimationFrame(q0)}function Ts(r){if(Cn=r,Se("loading").style.display=r==="loading"?"flex":"none",Se("menu").style.display=r==="menu"?"flex":"none",Se("pause").style.display=r==="paused"?"flex":"none",Se("over").style.display=r==="over"?"flex":"none",r!=="playing"&&(Se("teleport").style.display="none"),Se("touch").style.display=Ht&&r==="playing"?"block":"none",qr.reset(),ht.show(r==="playing"||r==="paused"?q.opts.mode:null),r!=="playing"&&Es(!1),r==="menu"){for(let e of Xs.values())zn.remove(e.group),e.dispose();Xs.clear(),ca.set(null),q=null,pt.clear()}for(let e of _c)e.visible=(r==="playing"||r==="paused")&&q&&q.opts.mode==="roam"}function Qd(r,e){r.innerHTML="";let t=(s,o)=>{let a=document.createElement("label");return a.append(s+" ",o),r.append(a),o},n=document.createElement("select");for(let[s,o]of Object.entries(fn)){let a=document.createElement("option");a.value=s,a.textContent=o.name,n.append(a)}if(n.value=Ze.quality,n.onchange=()=>{Ze.quality=n.value,mn.q=fn[n.value],kS(),Kd(),document.querySelectorAll(".q-select").forEach(s=>{s.value=n.value})},n.className="q-select",t("\u753B\u8D28",n),e)return;if(Ht)for(let[s,o]of[["autofire","\u81EA\u52A8\u5F00\u706B"],["assist","\u8F85\u52A9\u7784\u51C6"]]){let a=document.createElement("input");a.type="checkbox",a.checked=!!Ze[s],a.className="chk-"+s,a.onchange=()=>{Ze[s]=a.checked,Kd(),document.querySelectorAll(".chk-"+s).forEach(c=>{c.checked=a.checked})};let l=document.createElement("label");l.append(a," "+o),r.append(l)}let i=(s,o,a,l,c,h)=>{let u=document.createElement("input");u.type="range",u.min=a,u.max=l,u.step=c,u.value=Ze[o];let d=document.createElement("span");d.textContent=h(Ze[o]),d.style.minWidth="40px",u.oninput=()=>{Ze[o]=+u.value,d.textContent=h(+u.value),Kd(),o==="volume"&&ct.setVolume(+u.value)},t(s,u).after(d)};i("\u9F20\u6807\u7075\u654F\u5EA6","sens",.2,3,.05,s=>s.toFixed(2)),i("\u89C6\u91CE","fov",55,95,1,s=>s+"\xB0"),i("\u97F3\u91CF","volume",0,1,.05,s=>Math.round(s*100)+"%")}function kS(){let r=fn[Ze.quality];gf(),zn.fog.near=r.fog*.25,zn.fog.far=r.fog,ze.far=r.fog*1.05,ze.updateProjectionMatrix(),mn.applyQuality(r),V0(r);let e=Ut;lf(),q&&e!==Ut&&yc(),r.models!==!1&&!ci&&z0().then(t=>{if(B0(t),fn[Ze.quality].models===!1)return;let n=Ut;lf(),q&&n!==Ut&&yc()})}var P0=null;function z0(){return P0||(P0=p0().catch(r=>(console.warn("models not loaded: "+(r&&r.message?r.message:r)),{})))}function B0(r){uf=r,!(ci||!r.weapons||!r.soldier)&&(ci=new cc(r),ci.scene.environment=zn.environment,ci.sunDir.copy(Fn),ci.resize(ze.aspect))}var H0=()=>!!(ci&&fn[Ze.quality].models!==!1);function lf(){let r=H0()?ci:ws;r===Ut&&$t.overlayScene===r.scene||(ws.root.visible=ci?!1:ws.root.visible,Ut=r,$t.setOverlay(Ut.scene,Ut.camera))}function V0(r){$t.configure(r.post||null);let e=$t.enabled&&!!r.post.smoke;e&&!$t.smoke.noise&&($t.smoke.noise=t0(64)),pt.setVolumetric(e),Se("flashwhite").style.display=$t.enabled?"none":"block"}function zS(){let r=Se("arena-list");for(let s of bs.arenas){let o=document.createElement("button");o.className="arena"+(s.id===Jd?" on":"");let a=document.createElement("b");a.textContent=s.name;let l=document.createElement("span");l.textContent=s.desc,o.append(a,l),o.onclick=()=>{Jd=s.id,r.querySelectorAll(".arena").forEach(c=>c.classList.remove("on")),o.classList.add("on"),ct.resume(),ct.ui()},r.append(o)}Qd(Se("settings-main")),Qd(Se("settings-pause")),Qd(Se("settings-quick"),!0);let e=Se("opt-mode"),t=()=>{Se("lbl-primary").style.display=e.value==="eco"?"none":""};e.onchange=t,t(),Se("btn-start").onclick=()=>{let s=e.value==="eco";cf({arena:Jd,difficulty:Se("opt-difficulty").value,teamSize:+Se("opt-size").value,playerTeam:+Se("opt-team").value,primary:Se("opt-primary").value,winRounds:+Se("opt-rounds").value,economy:s,grenades:!0,kit:s?void 0:{smoke:1,flash:1,frag:1,armor:100,helmet:!0}})},Se("btn-roam").onclick=()=>G0(),Se("btn-resume").onclick=()=>la(),Se("btn-quit").onclick=()=>Ts("menu"),Se("btn-over-menu").onclick=()=>Ts("menu"),Se("btn-again").onclick=()=>cf(af);let n=Se("tp-list"),i=[{name:"\u4E8C\u6821\u95E8",x:-147,y:-232},...bs.arenas.map(s=>({name:s.name.split(" \xB7 ")[0]+"\uFF08\u636E\u70B9\uFF09",x:s.point[0],y:s.point[1]})),...bs.places];for(let s of i){let o=document.createElement("button");o.textContent=s.name,o.onclick=()=>{BS(s.x,s.y),Se("teleport").style.display="none",la()},n.append(o)}}function BS(r,e){let t=q.player,n=q.world,i=q.graph.nearest(r,e,s=>n.free(q.graph.x[s],q.graph.y[s],.4));i>=0?(t.x=q.graph.x[i],t.y=q.graph.y[i]):(t.x=r,t.y=e),t.z=n.groundHeight(t.x,t.y),t.vx=t.vy=t.vz=0,ge.yaw=Math.atan2(e-t.y,r-t.x)||ge.yaw}function la(){ct.resume(),Es(!1),Cn="playing",Se("pause").style.display="none",Se("menu").style.display="none",Se("over").style.display="none",ht.show(q.opts.mode);for(let r of _c)r.visible=q.opts.mode==="roam";if(Se("touch").style.display=Ht?"block":"none",Ht){if(!hi&&document.documentElement.requestFullscreen&&!document.fullscreenElement){let r=document.documentElement.requestFullscreen({navigationUI:"hide"});r&&r.then&&r.then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}).catch(()=>{})}}else if(!hi&&_i.requestPointerLock){let r=_i.requestPointerLock();r&&r.catch&&r.catch(()=>{})}sf=performance.now(),sa=0}function yc(){for(let e of Xs.values())zn.remove(e.group),e.dispose();Xs.clear();let r=q.player?q.player.team:0;for(let e of q.soldiers){if(e.isPlayer&&q.opts.mode==="roam")continue;let t=H0()?new hc(uf,e.team,e.name,e.team===r&&!e.isPlayer):new jl(e.team,e.name,e.team===r&&!e.isPlayer);zn.add(t.group),Xs.set(e.id,t)}}function cf(r){af=Object.assign({},r,{seed:Math.random()*1e9|0}),q=new Fo(bs,df,Object.assign({mode:"match"},af)),yc(),pt.clear(),ht.clearFeed(),ca.set(q.arena),ge.yaw=q.player?q.player.yaw:0,ge.pitch=0,ge.scope=!1,ge.fly=!1,St.spectate=0,la(),X0()}function G0(r){q=new Fo(bs,df,{mode:"roam",primary:Se("opt-primary")?Se("opt-primary").value:"rifle",start:r,grenades:!0,kit:{smoke:3,flash:3,frag:3}}),yc(),pt.clear(),ca.set(null),ge.yaw=Math.PI/2,ge.pitch=0,ge.scope=!1,ge.fly=!1,la(),ht.message("\u6821\u56ED\u6F2B\u6E38","\u4ECE\u4E8C\u6821\u95E8\u51FA\u53D1 \xB7 \u6309 M \u4F20\u9001\u5230\u4EFB\u610F\u5730\u6807",4)}document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==_i&&Cn==="playing"&&!hi&&q&&!q.over&&Se("teleport").style.display!=="flex"&&!Bn&&Ts("paused")});_i.addEventListener("click",()=>{Cn==="playing"&&document.pointerLockElement!==_i&&!hi&&la()});document.addEventListener("mousemove",r=>{if(Cn!=="playing"||document.pointerLockElement!==_i)return;let e=q.player,t=.0022*Ze.sens*(e&&e.scoped?.28:1);ge.yaw-=r.movementX*t,ge.pitch=Math.max(-1.5,Math.min(1.5,ge.pitch-r.movementY*t)),qs.dx+=r.movementX,qs.dy+=r.movementY});document.addEventListener("mousedown",r=>{Cn!=="playing"||Bn||(ct.resume(),r.button===0?(q.player&&!q.player.alive&&St.spectate++,ge.fire=!0,ge.firePressed=!0):r.button===2&&(ge.scope=!ge.scope))});document.addEventListener("mouseup",r=>{r.button===0&&(ge.fire=!1)});document.addEventListener("contextmenu",r=>r.preventDefault());window.addEventListener("beforeunload",r=>{Cn==="playing"&&!hi&&(r.preventDefault(),r.returnValue="")});document.addEventListener("keydown",r=>{if(r.code==="Tab"&&r.preventDefault(),Cn!=="playing")return;if(/^F\d+$/.test(r.code)||r.preventDefault(),Bn){if(r.code==="Escape"||r.code==="KeyB"){r.repeat||Es(r.code==="KeyB");return}let t=/^Digit([1-9])$/.exec(r.code);if(t){if(!r.repeat){let n=q.shopFor(q.player),i=n[+t[1]-1];i&&mf(i.id)}return}}if(r.code==="Escape"){Se("teleport").style.display==="flex"?Se("teleport").style.display="none":q.over||Ts("paused");return}if(Sn.add(r.code),r.repeat)return;let e=q.player;if(r.code==="Digit1"||r.code==="Digit2")mc=e?e.wi+1:1,ge.slot=+r.code.slice(5),ge.scope=!1;else if(r.code==="KeyQ"&&e){let t=e.wi+1;ge.slot=mc===t?t===1?2:1:mc,mc=t,ge.scope=!1}else r.code==="KeyB"?q.economy?pf():U0():r.code==="KeyG"?ff(Sn.has("ShiftLeft")||Sn.has("ShiftRight")):r.code==="Digit4"?F0():r.code==="KeyF"?q.opts.mode==="roam"?O0():Ut.inspect&&Ut.inspect():r.code==="KeyM"&&q.opts.mode==="roam"&&k0()});document.addEventListener("keyup",r=>{Sn.delete(r.code)});window.addEventListener("blur",()=>{Sn.clear(),ge.fire=!1});document.addEventListener("visibilitychange",()=>{document.hidden&&Cn==="playing"&&q&&!q.over&&!hi&&Ts("paused")});function HS(){let r={mx:(Sn.has("KeyD")?1:0)-(Sn.has("KeyA")?1:0),my:(Sn.has("KeyW")?1:0)-(Sn.has("KeyS")?1:0),jump:Sn.has("Space"),crouch:Sn.has("ControlLeft")||Sn.has("KeyC"),walk:Sn.has("ShiftLeft"),fire:ge.fire,firePressed:ge.firePressed,reload:Sn.has("KeyR"),scope:ge.scope,yaw:ge.yaw,pitch:ge.pitch,slot:ge.slot,noclip:ge.fly,throw:ge.throw,throwSoft:ge.throwSoft};return Ht&&qr.apply(r,Zn),r}function VS(r){let e=q.player;if(!e||!e.alive||q.round.phase!=="live"||!Ze.autofire&&!Ze.assist){gc=0;return}let t=q.aimTarget(e,Ze.assist?.6:.15);if(!t){gc=0;return}if(Ze.assist){let n=Math.min(1,Zn*2.2);ge.yaw+=OS(t.yaw,ge.yaw+e.recoilY)*n,ge.pitch+=(t.pitch-(ge.pitch+e.recoilP))*n,r.yaw=ge.yaw,r.pitch=ge.pitch}Ze.autofire&&(gc+=Zn,gc>.14&&e.reloadT<=0&&(r.fire=!0,e.fireCd<=0&&(r.firePressed=!0)))}function W0(r){let e=Object.assign(HS(),r||{});Ht&&VS(e),q.step(Zn,e),ge.firePressed=!1,ge.slot=null,ge.throw=null,X0()}var Xi=new R,$d=new R,GS=new R,ia=new R,xc=new R,ef=new R,tf=new R,L0=new R,I0=new R,WS=0,ra=0,qi=null;function XS(r){let e=r.texture.image,t=e.width,n=e.height,i=document.createElement("canvas");i.width=t,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let o=s.getImageData(0,0,t,n).data,a=new Uint8Array(t*n);for(let l=0;l<a.length;l++)a[l]=Math.max(o[l*4],o[l*4+1]);return{r:a,w:t,h:n,x0:r.x0,y0:r.y0}}function qS(r,e){if(q&&q.world.groundHeight(r,e)<-.1)return"road";if(qi){let t=Math.floor(r-qi.x0),n=qi.h-1-Math.floor(e-qi.y0);if(t>=0&&n>=0&&t<qi.w&&n<qi.h&&qi.r[n*qi.w+t]>110)return"grass"}return"hard"}function X0(){let r=q.player,e=St.target||r,t=e?e.x:0,n=e?e.y:0,i=(s,o)=>{let a=Math.atan2(o-n,s-t)-St.yaw;return-Math.sin(a)*.8};for(let s of q.drainEvents()){let o=s.id!==void 0?q.soldiers[s.id]:null;switch(s.type){case"shot":{let a=o===e&&St.firstPerson,l=Math.hypot(s.ox-t,s.oy-n);if(ct.shot(s.weapon,a?0:l,a?0:i(s.ox,s.oy)),!a&&e&&o!==e&&o.team!==e.team){let u=s.hx-s.ox,d=s.hy-s.oy,f=s.hz-s.oz,p=u*u+d*d+f*f,x=p>0?Math.max(0,Math.min(1,((t-s.ox)*u+(n-s.oy)*d+(e.z+e.eye-s.oz)*f)/p)):0,g=Math.hypot(s.ox+u*x-t,s.oy+d*x-n,s.oz+f*x-e.z-e.eye);g<4&&x>.02&&x<.98&&ct.whiz(i(s.ox+u*x,s.oy+d*x),g)}let c=Math.cos(o.yaw),h=Math.sin(o.yaw);if($d.set(s.hx,s.hz,-s.hy),xc.set(s.hx-s.ox,s.hz-s.oz,-(s.hy-s.oy)).normalize(),ef.set(h,0,c),a)Ut.fire(),(!Ut.muzzleWorld||!Ut.muzzleWorld(ze,Xi))&&Xi.set(s.ox+c*.7+h*.16,s.oz-.13,-(s.oy+h*.7-c*.16)),ze.updateMatrixWorld(),(!Ut.ejectWorld||!Ut.ejectWorld(ze,ia))&&ia.set(.11,-.09,-.32).applyMatrix4(ze.matrixWorld),tf.set(1,0,0).transformDirection(ze.matrixWorld).multiplyScalar(2.2+Math.random()*.8).add(L0.set(0,1,0).transformDirection(ze.matrixWorld).multiplyScalar(1.4+Math.random()*.6)).add(I0.set(o.vx,o.vz||0,-o.vy)),s.weapon!=="shotgun"&&s.weapon!=="sniper"&&pt.shell(s.weapon,ia,tf);else{let u=Xs.get(o.id);(!u||!u.muzzleWorld||!u.muzzleWorld(Xi))&&Xi.set(s.ox+c*.85,s.oz-.18,-(s.oy+h*.85)),l<40&&s.weapon!=="shotgun"&&s.weapon!=="sniper"&&(ia.copy(Xi).addScaledVector(xc,-.42).addScaledVector(ef,.03),pt.shell(s.weapon,ia,tf.copy(ef).multiplyScalar(2.4+Math.random()).add(L0.set(0,1.5,0)).addScaledVector(xc,-.4).add(I0.set(o.vx,0,-o.vy))))}(!a||s.weapon==="sniper"||s.weapon==="shotgun"||++WS&1)&&pt.tracer(Xi,$d,a?.6:1),l<160&&pt.muzzle(Xi,xc,s.weapon,a),s.kind!=="none"&&pt.impact($d,GS.set(s.nx,s.nz,-s.ny),s.kind);break}case"hurt":o===r?(ht.damageFrom(Math.atan2(-s.dy,-s.dx)),ct.hurt()):q.soldiers[s.by]===r&&(ht.hitMarker(s.zone==="head"),ct.hit(s.zone==="head"));break;case"kill":{let a=q.soldiers[s.victim],l=q.soldiers[s.killer];ht.killFeed(l,a,s,s.assist!==null&&s.assist!==void 0?q.soldiers[s.assist]:null),l===r&&(ct.kill(),ht.message(s.head?"\u7206\u5934\u6DD8\u6C70":"\u6DD8\u6C70",a.name,1.3,"#ffd35a")),a===r&&ht.message("\u4F60\u5DF2\u51FA\u5C40","\u88AB "+l.name+" \u6DD8\u6C70 \xB7 \u7B49\u5F85\u4E0B\u4E00\u56DE\u5408",3,"#ff8a75");break}case"round":if(s.phase==="freeze"){let a=s.attackers===(r?r.team:0);ht.message("\u7B2C "+s.n+" \u56DE\u5408",(a?"\u4F60\u65B9\u8FDB\u653B\uFF1A\u5360\u9886\u636E\u70B9":"\u4F60\u65B9\u9632\u5B88\uFF1A\u5B88\u4F4F\u636E\u70B9")+(q.economy?Ht?" \xB7 \u70B9\u201C\u8D2D\u4E70\u201D\u6DFB\u7F6E\u88C5\u5907":" \xB7 \u6309 B \u8D2D\u4E70\u88C5\u5907":Ht?"":" \xB7 \u6309 B \u66F4\u6362\u4E3B\u6B66\u5668"),3.2),s.swapped&&q.economy&&setTimeout(()=>ht.message("\u653B\u9632\u4E92\u6362","\u7ECF\u8D39\u4E0E\u88C5\u5907\u5DF2\u91CD\u7F6E",2.5),3300),pt.clear(),r&&(ge.yaw=r.yaw,ge.pitch=0,ge.scope=!1),St.spectate=0}else if(s.phase==="live")ht.message("\u5F00\u59CB","",1),ct.go();else if(s.phase==="end"){let a=r?s.winner===r.team:!0;ht.message(jd[s.winner]+"\u62FF\u4E0B\u672C\u56DE\u5408",s.reason,3.5,s.winner===0?"#7db5ff":"#ff8a75"),ct.round(a),r&&q.damageReport&&ht.damageReport(q.damageReport(r)),Es(!1)}break;case"match":{let a=r?s.winner===r.team:!0;Se("over-title").textContent=a?"\u6F14\u7EC3\u80DC\u5229":"\u6F14\u7EC3\u5931\u5229",Se("over-title").style.color=a?"#ffd35a":"#ff8a75",Se("over-sub").textContent=jd[0]+" "+s.score[0]+" : "+s.score[1]+" "+jd[1]+" \xB7 "+q.arena.name,ht.scoreboard(q,!0),Se("over-board").innerHTML=Se("scoreboard").innerHTML,ht.scoreboard(q,!1),hi||document.exitPointerLock(),setTimeout(()=>{q&&q.over&&Ts("over")},hi?0:1500);break}case"step":if(o){let a=Math.hypot(s.x-t,s.y-n);a<28&&ct.step(o===e?0:a,o===e?0:i(s.x,s.y),qS(s.x,s.y))}break;case"land":o===e&&ct.land();break;case"boundary":ht.msgT<=0&&ht.message("\u5DF2\u5230\u6F14\u7EC3\u533A\u57DF\u8FB9\u754C","\u9EC4\u8272\u5706\u73AF\u4EE5\u5185\u4E3A\u672C\u5C40\u8303\u56F4",1.2,"#ffcc55");break;case"reload":o===e&&ct.reload();break;case"throw":o===e&&(ct.throwNade(),Ut.throwAnim&&Ut.throwAnim(s.kind));break;case"bounce":ct.bounce(s.kind,s.speed||5,Math.hypot(s.x-t,s.y-n),i(s.x,s.y));break;case"explode":{let a=Math.hypot(s.x-t,s.y-n);pt.explosion(Xi.set(s.x,s.z,-s.y)),ct.explode(a,i(s.x,s.y)),pt.shake=Math.max(pt.shake,Math.max(0,1-a/35));break}case"flash":{let a=Math.hypot(s.x-t,s.y-n);pt.flashbang(Xi.set(s.x,s.z,-s.y));let l=e&&s.blinded?s.blinded.find(c=>c.id===e.id):null;ct.flashbang(a,i(s.x,s.y),l?l.t:0),l&&l.t>.4&&St.firstPerson&&($t.burn(),ra=Math.min(1,l.t/2));break}case"money":o===r&&ht.moneyPop(s.amount,s.text);break;case"smoke_start":ct.smoke(Math.hypot(s.x-t,s.y-n),i(s.x,s.y));break;case"buy":o===r&&ct.buy();break;case"armor_hit":q.soldiers[s.id]===r&&ct.armor();break;case"empty":o===e&&ct.empty();break;default:break}}}function YS(){let r=q.player;if(!r){let t=q.soldiers.filter(n=>n.alive);return t[St.spectate%Math.max(1,t.length)]||q.soldiers[0]}if(r.alive||q.opts.mode==="roam")return r;let e=q.soldiers.filter(t=>t.team===r.team&&t.alive);return e.length?e[St.spectate%e.length]:r}function vc(r){if(!q){let c=performance.now()/1e3*.03;ze.position.set(-145+Math.cos(c)*420,150,40+Math.sin(c)*420),ze.lookAt(-145,10,40),ze.fov=55,ze.updateProjectionMatrix(),mn.update(ze,r);return}let e=St.target=YS(),t=q.player;St.firstPerson=e===t&&(e.alive||q.opts.mode==="roam");let n=e.yaw+e.recoilY,i=e.pitch+e.recoilP;if(St.yaw=e.yaw,St.firstPerson){let c=e.onGround?Math.sin(Ut.bob*1)*.018*Math.min(1,Math.hypot(e.vx,e.vy)/5):0;ze.position.set(e.x,e.z+e.eye+c,-e.y),ze.rotation.set(i,n-Math.PI/2,0)}else{let c=Math.cos(e.yaw),h=Math.sin(e.yaw);ze.position.set(e.x-c*3.4,e.z+e.eye+1,-(e.y-h*3.4)),ze.rotation.set(-.16,e.yaw-Math.PI/2,0)}let s=e.scoped&&St.firstPerson?15:Ze.fov;St.fov+=(s-St.fov)*Math.min(1,r*18),Math.abs(ze.fov-St.fov)>.01&&(ze.fov=St.fov,ze.updateProjectionMatrix());for(let c of q.soldiers){let h=Xs.get(c.id);h&&h.update(c,r,!(c===e&&St.firstPerson))}if(St.firstPerson){if((R0-=r)<=0){R0=.1;let c=e.x,h=e.y,u=e.z+e.eye,d=120;A0=q.world.los(c,h,u,c+Fn.x*d,h-Fn.z*d,u+Fn.y*d)?1:0}Ut.update(e,r,qs,ze,A0)}qs.dx=qs.dy=0,pt.syncGrenades(q.grenades||[],r),pt.syncSmokes(q.smokes||[],r),pt.update(r);let o=St.firstPerson&&e.alive&&e.blind||0,a=Ot.flash.fadeTime||1,l=Math.min(1,o/a);if(ra=Math.max(0,ra-r*.35),$t.params.flash=l*.96,$t.params.after=Math.min(ra,l>0?1:ra),!$t.enabled){let c=Se("flashwhite"),h=(l*.97).toFixed(3);c.style.opacity!==h&&(c.style.opacity=h)}if(pt.shake>0){let c=pt.shake*pt.shake;ze.rotation.x+=(Math.random()-.5)*.035*c,ze.rotation.y+=(Math.random()-.5)*.035*c,ze.position.y+=(Math.random()-.5)*.05*c}if(q.opts.mode==="match")ca.update(q.round,q.time);else{let c=null,h=1e9;for(let u of _c){let d=u.position.distanceTo(ze.position);u.visible=d<230;let f=Math.max(2.2,d*.03);u.scale.set(f*4,f*.75,1);let p=u.userData.place,x=Math.hypot(p.x-e.x,p.y-e.y);x<h&&(h=x,c=p)}Se("place").textContent=c&&h<90?c.name+(h>35?" \u9644\u8FD1":""):"\u6E05\u534E\u56ED"}if(mn.update(ze,r),ht.nadeSel=ge.nade,ht.touch=Ht,ht.update(q,St,r),Bn){let c=q.player;!c||!q.canBuy(c)?(Es(!1),ht.message("\u8D2D\u4E70\u65F6\u95F4\u7ED3\u675F","",1.2)):(of-=r)<=0&&(of=.25,ht.renderBuy(q,c,aa))}if(ht.scoreboard(q,(Sn.has("Tab")||qr.score)&&q.opts.mode==="match"),Ht){let c=q.opts.mode==="roam",h=q.round.phase,u=q.player,d=!!(u&&u.alive&&q.nadesOn&&u.nades&&(u.nades.smoke||u.nades.flash||u.nades.frag)),f={"t-scope":!!(u&&u.alive&&u.weapons[u.wi].def.scope),"t-loadout":h==="freeze"&&!q.economy,"t-buy":!!(q.economy&&u&&q.canBuy(u)),"t-nade":d,"t-nadesel":d,"t-fly":c,"t-tp":c,"t-score":!c};d&&Se("t-nadesel").textContent!==C0[ge.nade]&&(Se("t-nadesel").textContent=C0[ge.nade]);for(let p in f){let x=Se(p),g=f[p]?"block":"none";x.style.display!==g&&(x.style.display=g)}Se("t-crouch").classList.toggle("down",qr.crouch||qr.held.crouch!==void 0)}}function oa(r=Zn,e=!1){let t=!e&&!!(q&&St.firstPerson&&St.target&&St.target.alive&&!St.target.scoped);mn.renderReflection(ze),$t.enabled&&($t.smoke.list=pt.volumetric?pt.smokeVolumes(ze.position):[]),jt.shadowMap.needsUpdate=!0,$t.enabled?$t.render(r,t,Ut.root):(jt.setRenderTarget(null),jt.clear(),jt.render(zn,ze),t&&(Ut.root.visible=!0,jt.clearDepth(),jt.render(Ut.scene,Ut.camera)))}function q0(r){let e=Math.min(.05,(r-sf)/1e3);sf=r;let t=document.pointerLockElement===_i;if(Se("click-hint").style.display=Cn==="playing"&&!t&&!Ht&&!Bn&&Se("teleport").style.display!=="flex"?"block":"none",Cn==="playing"&&q&&(t||Ht||Bn)&&Se("teleport").style.display!=="flex"){sa+=e;let n=0;for(;sa>=Zn&&n<4;)W0(),sa-=Zn,n++;n===4&&(sa=0)}vc(e),oa(e),Zd++,pc+=e,pc>.5&&(Se("fps").textContent=Math.round(Zd/pc)+" FPS",Zd=0,pc=0),hi||requestAnimationFrame(q0)}var xf=!1;Io.onStart=()=>{xf=!0};Io.onLoad=()=>{xf=!1};Io.onError=r=>console.error("texture failed to load: "+String(r).slice(0,80));window.__game={ready:FS().catch(r=>{throw hf(r),r}),get sim(){return q},get state(){return Cn},get world(){return mn},settings:Ze,input:ge,touch:qr,touchMode:Ht,get viewModel(){return Ut},get models(){return uf},post:$t,gpuName:N0,camera:ze,startMatch:cf,startRoam:G0,openBuy:pf,closeBuy:Es,buyItem:mf,throwNade:ff,get buyOpen(){return Bn},fx:()=>pt,step(r,e,t=!0){for(let n=0;n<r&&!(!q||Cn!=="playing");n++)e&&e.yaw!==void 0&&(ge.yaw=e.yaw,ge.pitch=e.pitch||0),W0(e);return t&&(vc(Math.min(.05,r*Zn)),oa()),q?{phase:q.round.phase,score:q.score.slice(),time:q.time}:null},texturesLoaded(){return new Promise(r=>{let e=0,t=()=>{e=xf?0:e+1,e>3?r(!0):setTimeout(t,100)};t()})},bench(r){let e=jt.getContext(),t=new Uint8Array(4),n=performance.now();for(let i=0;i<r;i++)vc(Zn),oa(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);return(performance.now()-n)/r},draw(r,e,t){return r?(ze.position.set(r[0],r[2],-r[1]),ze.rotation.set(t||0,(e||0)-Math.PI/2,0),ze.fov=Ze.fov,ze.updateProjectionMatrix(),mn._lodT=0,mn.update(ze,Zn),oa(Zn,!0)):(vc(Zn),oa()),jt.info.render}};
