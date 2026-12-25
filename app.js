var xp=0,Xu=1,_p=2;var vo=1,vp=2,la=3,Us=0,Yn=1,Gn=2,mr=0,ca=1,$u=2,qu=3,Yu=4,Uc=5;var gr=100,yp=101,Mp=102,Sp=103,bp=104,wp=200,yo=201,Tp=202,Ap=203,Zu=204,ha=205,Ep=206,Cp=207,Rp=208,Ip=209,Pp=210,Lp=211,Dp=212,Np=213,Up=214,Yl=0,Zl=1,Jl=2,Zr=3,Kl=4,jl=5,Jr=6,Ql=7,Ju=0,Fp=1,Op=2,$i=0,Ku=1,ju=2,Qu=3,td=4,ed=5,nd=6,id=7;var sd=300,fs=301,Fs=302,Mo=303,So=304,tc=1e3,zi=1001,ec=1002,sn=1003,Fc=1004;var rd=1005;var En=1006,Bp=1007;var ps=1008;var hi=1009,ad=1010,od=1011,ua=1012,Oc=1013,Di=1014,Ti=1015,ui=1016,Bc=1017,kc=1018,xr=1020,ld=35902,cd=35899,hd=1021,ud=1022,di=1023,Vi=1026,qi=1027,Os=1028,zc=1029,Bs=1030,Gc=1031;var Vc=1033,bo=33776,wo=33777,To=33778,Ao=33779,Hc=35840,Wc=35841,Xc=35842,$c=35843,qc=36196,Yc=37492,Zc=37496,Jc=37488,Kc=37489,Eo=37490,jc=37491,Qc=37808,th=37809,eh=37810,nh=37811,ih=37812,sh=37813,rh=37814,ah=37815,oh=37816,lh=37817,ch=37818,hh=37819,uh=37820,dh=37821,fh=36492,ph=36494,mh=36495,gh=36283,xh=36284,Co=36285,_h=36286;var Ya=2300,nc=2301,$l=2302,Uu=2303,Fu=2400,Ou=2401,Bu=2402;var kp=3200;var dd=0,zp=1,Ni="",ri="srgb",lr="srgb-linear",Za="linear",Ge="srgb";var ql=7680;var Gp=519,Vp=512,Hp=513,Wp=514,fd=515,Xp=516,$p=517,pd=518,md=519,qp=35044,da=35048;var gd="300 es",Si=2e3,Ja=2001;function H0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var W0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W0.Float16Array=Float16Array);function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=Ka("canvas");return i.style.display="block",i}var Nf={},Kr=null;function xd(...i){let t="THREE."+i.shift();Kr?Kr("log",t,...i):console.log(t,...i)}function Zp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Zp(i);let t="THREE."+i.shift();if(Kr)Kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Zp(i);let t="THREE."+i.shift();if(Kr)Kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in Nf||(Nf[t]=!0,he(...i))}function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kp={[Yl]:Yl,[Jl]:Jr,[Kl]:Kl,[Zr]:jl,[Zl]:Zl,[Jr]:Jl,[Ql]:Ql,[jl]:Zr},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lu=Math.PI/180,ic=180/Math.PI;function fa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function $0(i,t){return(i%t+t)%t}function cu(i,t,e){return(1-e)*i+e*t}function vh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _d(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function q0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_d(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Y0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_d(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wd=class wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;var Kt=wd,Wi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],v=n[s+3],x=r[a+0],d=r[a+1],g=r[a+2],S=r[a+3];if(v!==S||c!==x||h!==d||f!==g){let u=c*x+h*d+f*g+v*S;u<0&&(x=-x,d=-d,g=-g,S=-S,u=-u);let m=1-o;if(u<.9995){let E=Math.acos(u),R=Math.sin(E);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R,c=c*m+x*o,h=h*m+d*o,f=f*m+g*o,v=v*m+S*o}else{c=c*m+x*o,h=h*m+d*o,f=f*m+g*o,v=v*m+S*o;let E=1/Math.sqrt(c*c+h*h+f*f+v*v);c*=E,h*=E,f*=E,v*=E}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],v=r[a],x=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+f*v+c*d-h*x,t[e+1]=c*g+f*x+h*v-o*d,t[e+2]=h*g+f*d+o*x-c*v,t[e+3]=f*g-o*v-c*x-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),v=o(r/2),x=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=x*f*v+h*d*g,this._y=h*d*v-x*f*g,this._z=h*f*g+x*d*v,this._w=h*f*v-x*d*g;break;case"YXZ":this._x=x*f*v+h*d*g,this._y=h*d*v-x*f*g,this._z=h*f*g-x*d*v,this._w=h*f*v+x*d*g;break;case"ZXY":this._x=x*f*v-h*d*g,this._y=h*d*v+x*f*g,this._z=h*f*g+x*d*v,this._w=h*f*v-x*d*g;break;case"ZYX":this._x=x*f*v-h*d*g,this._y=h*d*v+x*f*g,this._z=h*f*g-x*d*v,this._w=h*f*v+x*d*g;break;case"YZX":this._x=x*f*v+h*d*g,this._y=h*d*v+x*f*g,this._z=h*f*g-x*d*v,this._w=h*f*v-x*d*g;break;case"XZY":this._x=x*f*v-h*d*g,this._y=h*d*v-x*f*g,this._z=h*f*g+x*d*v,this._w=h*f*v+x*d*g;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],v=e[10],x=n+o+v;if(x>0){let d=.5/Math.sqrt(x+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>v){let d=2*Math.sqrt(1+n-o-v);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>v){let d=2*Math.sqrt(1+o-n-v);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+v-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Td=class Td{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),v=2*(r*n-a*e);return this.x=e+c*h+a*v-o*f,this.y=n+c*f+o*h-r*v,this.z=s+c*v+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;var X=Td,hu=new X,Uf=new Wi,Ad=class Ad{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],v=n[7],x=n[2],d=n[5],g=n[8],S=s[0],u=s[3],m=s[6],E=s[1],R=s[4],A=s[7],N=s[2],I=s[5],_=s[8];return r[0]=a*S+o*E+c*N,r[3]=a*u+o*R+c*I,r[6]=a*m+o*A+c*_,r[1]=h*S+f*E+v*N,r[4]=h*u+f*R+v*I,r[7]=h*m+f*A+v*_,r[2]=x*S+d*E+g*N,r[5]=x*u+d*R+g*I,r[8]=x*m+d*A+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],v=f*a-o*h,x=o*c-f*r,d=h*r-a*c,g=e*v+n*x+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=v*S,t[1]=(s*h-f*n)*S,t[2]=(o*n-s*a)*S,t[3]=x*S,t[4]=(f*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=d*S,t[7]=(n*c-h*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uu.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ad.prototype.isMatrix3=!0;var pe=Ad,uu=new pe,Ff=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),i}var Ce=Z0();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=Ka("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=fa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var K0=0,fu=new X,kn=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=En,a=ps,o=di,c=hi,h=i.DEFAULT_ANISOTROPY,f=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=fa(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=sd;kn.DEFAULT_ANISOTROPY=1;var Ed=class Ed{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],v=c[8],x=c[1],d=c[5],g=c[9],S=c[2],u=c[6],m=c[10];if(Math.abs(f-x)<.01&&Math.abs(v-S)<.01&&Math.abs(g-u)<.01){if(Math.abs(f+x)<.1&&Math.abs(v+S)<.1&&Math.abs(g+u)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(h+1)/2,A=(d+1)/2,N=(m+1)/2,I=(f+x)/4,_=(v+S)/4,M=(g+u)/4;return R>A&&R>N?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=I/n,r=_/n):A>N?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=I/s,r=M/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=_/r,s=M/r),this.set(n,s,r,e),this}let E=Math.sqrt((u-g)*(u-g)+(v-S)*(v-S)+(x-f)*(x-f));return Math.abs(E)<.001&&(E=1),this.x=(u-g)/E,this.y=(v-S)/E,this.z=(x-f)/E,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ed.prototype.isVector4=!0;var $e=Ed,rc=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ja=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cr=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nc=class Nc{constructor(t,e,n,s,r,a,o,c,h,f,v,x,d,g,S,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,v,x,d,g,S,u)}set(t,e,n,s,r,a,o,c,h,f,v,x,d,g,S,u){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=h,m[6]=f,m[10]=v,m[14]=x,m[3]=d,m[7]=g,m[11]=S,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let x=a*f,d=a*v,g=o*f,S=o*v;e[0]=c*f,e[4]=-c*v,e[8]=h,e[1]=d+g*h,e[5]=x-S*h,e[9]=-o*c,e[2]=S-x*h,e[6]=g+d*h,e[10]=a*c}else if(t.order==="YXZ"){let x=c*f,d=c*v,g=h*f,S=h*v;e[0]=x+S*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*v,e[5]=a*f,e[9]=-o,e[2]=d*o-g,e[6]=S+x*o,e[10]=a*c}else if(t.order==="ZXY"){let x=c*f,d=c*v,g=h*f,S=h*v;e[0]=x-S*o,e[4]=-a*v,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*f,e[9]=S-x*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let x=a*f,d=a*v,g=o*f,S=o*v;e[0]=c*f,e[4]=g*h-d,e[8]=x*h+S,e[1]=c*v,e[5]=S*h+x,e[9]=d*h-g,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let x=a*c,d=a*h,g=o*c,S=o*h;e[0]=c*f,e[4]=S-x*v,e[8]=g*v+d,e[1]=v,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*v+g,e[10]=x-S*v}else if(t.order==="XZY"){let x=a*c,d=a*h,g=o*c,S=o*h;e[0]=c*f,e[4]=-v,e[8]=h*f,e[1]=x*v+S,e[5]=a*f,e[9]=d*v-g,e[2]=g*v-d,e[6]=o*f,e[10]=S*v+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ts.crossVectors(n,ii),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ts.crossVectors(n,ii)),Ts.normalize(),ml.crossVectors(ii,Ts),s[0]=Ts.x,s[4]=ml.x,s[8]=ii.x,s[1]=Ts.y,s[5]=ml.y,s[9]=ii.y,s[2]=Ts.z,s[6]=ml.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],v=n[5],x=n[9],d=n[13],g=n[2],S=n[6],u=n[10],m=n[14],E=n[3],R=n[7],A=n[11],N=n[15],I=s[0],_=s[4],M=s[8],H=s[12],U=s[1],P=s[5],Z=s[9],z=s[13],j=s[2],ot=s[6],nt=s[10],et=s[14],xt=s[3],ct=s[7],_t=s[11],Ft=s[15];return r[0]=a*I+o*U+c*j+h*xt,r[4]=a*_+o*P+c*ot+h*ct,r[8]=a*M+o*Z+c*nt+h*_t,r[12]=a*H+o*z+c*et+h*Ft,r[1]=f*I+v*U+x*j+d*xt,r[5]=f*_+v*P+x*ot+d*ct,r[9]=f*M+v*Z+x*nt+d*_t,r[13]=f*H+v*z+x*et+d*Ft,r[2]=g*I+S*U+u*j+m*xt,r[6]=g*_+S*P+u*ot+m*ct,r[10]=g*M+S*Z+u*nt+m*_t,r[14]=g*H+S*z+u*et+m*Ft,r[3]=E*I+R*U+A*j+N*xt,r[7]=E*_+R*P+A*ot+N*ct,r[11]=E*M+R*Z+A*nt+N*_t,r[15]=E*H+R*z+A*et+N*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],v=t[6],x=t[10],d=t[14],g=t[3],S=t[7],u=t[11],m=t[15],E=c*d-h*x,R=o*d-h*v,A=o*x-c*v,N=a*d-h*f,I=a*x-c*f,_=a*v-o*f;return e*(S*E-u*R+m*A)-n*(g*E-u*N+m*I)+s*(g*R-S*N+m*_)-r*(g*A-S*I+u*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],f=t[10];return e*(a*f-o*h)-n*(r*f-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],v=t[9],x=t[10],d=t[11],g=t[12],S=t[13],u=t[14],m=t[15],E=e*o-n*a,R=e*c-s*a,A=e*h-r*a,N=n*c-s*o,I=n*h-r*o,_=s*h-r*c,M=f*S-v*g,H=f*u-x*g,U=f*m-d*g,P=v*u-x*S,Z=v*m-d*S,z=x*m-d*u,j=E*z-R*Z+A*P+N*U-I*H+_*M;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/j;return t[0]=(o*z-c*Z+h*P)*ot,t[1]=(s*Z-n*z-r*P)*ot,t[2]=(S*_-u*I+m*N)*ot,t[3]=(x*I-v*_-d*N)*ot,t[4]=(c*U-a*z-h*H)*ot,t[5]=(e*z-s*U+r*H)*ot,t[6]=(u*A-g*_-m*R)*ot,t[7]=(f*_-x*A+d*R)*ot,t[8]=(a*Z-o*U+h*M)*ot,t[9]=(n*U-e*Z-r*M)*ot,t[10]=(g*I-S*A+m*E)*ot,t[11]=(v*A-f*I-d*E)*ot,t[12]=(o*H-a*P-c*M)*ot,t[13]=(e*P-n*H+s*M)*ot,t[14]=(S*R-g*N-u*E)*ot,t[15]=(f*N-v*R+x*E)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,v=o+o,x=r*h,d=r*f,g=r*v,S=a*f,u=a*v,m=o*v,E=c*h,R=c*f,A=c*v,N=n.x,I=n.y,_=n.z;return s[0]=(1-(S+m))*N,s[1]=(d+A)*N,s[2]=(g-R)*N,s[3]=0,s[4]=(d-A)*I,s[5]=(1-(x+m))*I,s[6]=(u+E)*I,s[7]=0,s[8]=(g+R)*_,s[9]=(u-E)*_,s[10]=(1-(x+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),c=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let h=1/a,f=1/o,v=1/c;return Ci.elements[0]*=h,Ci.elements[1]*=h,Ci.elements[2]*=h,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=v,Ci.elements[9]*=v,Ci.elements[10]*=v,e.setFromRotationMatrix(Ci),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Si,c=!1){let h=this.elements,f=2*r/(e-t),v=2*r/(n-s),x=(e+t)/(e-t),d=(n+s)/(n-s),g,S;if(c)g=r/(a-r),S=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ja)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=v,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Si,c=!1){let h=this.elements,f=2/(e-t),v=2/(n-s),x=-(e+t)/(e-t),d=-(n+s)/(n-s),g,S;if(c)g=1/(a-r),S=a/(a-r);else if(o===Si)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ja)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=v,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Nc.prototype.isMatrix4=!0;var nn=Nc,Ur=new X,Ci=new nn,j0=new X(0,0,0),Q0=new X(1,1,1),Ts=new X,ml=new X,ii=new X,Bf=new nn,kf=new Wi,Rs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],v=s[2],x=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,zf=new X,Fr=new Wi,ss=new nn,gl=new X,za=new X,eg=new X,ng=new Wi,Gf=new X(1,0,0),Vf=new X(0,1,0),Hf=new X(0,0,1),Wf={type:"added"},ig={type:"removed"},Or={type:"childadded",child:null},pu={type:"childremoved",child:null},mu=!0,gu=!0,bi=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Rs,n=new Wi,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new pe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=mu,this.matrixWorldAutoUpdate=gu,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Gf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gl.copy(t):gl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(za,gl,this.up):ss.lookAt(gl,za,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(ss),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wf),Or.child=t,this.dispatchEvent(Or),Or.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),pu.child=t,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wf),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let v=c[h];r(t.shapes,v)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),v=a(t.shapes),x=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gu=t}};bi.DEFAULT_UP=new X(0,1,0);var or=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let S of t.hand.values()){let u=e.getJointPose(S,n),m=this._getHandJoint(h,S);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let f=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],x=f.position.distanceTo(v.position),d=.02,g=.005;h.inputState.pinching&&x>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new or;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},nr={h:0,s:0,l:0};function xu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=$0(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xu(a,r,t+1/3),this.g=xu(a,r,t),this.b=xu(a,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ri){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let n=jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return Ce.workingToColorSpace(Bn.copy(this),t),Math.round(be(Bn.r*255,0,255))*65536+Math.round(be(Bn.g*255,0,255))*256+Math.round(be(Bn.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let v=a-o;switch(h=f<=.5?v/(a+o):v/(2-a-o),a){case n:c=(s-r)/v+(s<r?6:0);break;case s:c=(r-n)/v+2;break;case r:c=(n-s)/v+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=ri){Ce.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(nr),Ri.s===0&&(Ri.h=nr.h),nr.s===0&&(nr.h=Ri.h);let n=cu(Ri.h,nr.h,e),s=cu(Ri.s,nr.s,e),r=cu(Ri.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Re;Re.NAMES=jp;var ta=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new X,rs=new X,_u=new X,as=new X,Br=new X,kr=new X,Xf=new X,vu=new X,yu=new X,Mu=new X,Su=new $e,bu=new $e,wu=new $e,to=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),rs.subVectors(n,e),_u.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(rs),c=Ii.dot(_u),h=rs.dot(rs),f=rs.dot(_u),v=a*h-o*o;if(v===0)return r.set(0,0,0),null;let x=1/v,d=(h*c-o*f)*x,g=(a*f-o*c)*x;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(a,as.y),c.addScaledVector(o,as.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Su.setScalar(0),bu.setScalar(0),wu.setScalar(0),Su.fromBufferAttribute(t,e),bu.fromBufferAttribute(t,n),wu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Su,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(wu,r.z),a}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),rs.subVectors(t,e),Ii.cross(rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ii.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,n),kr.subVectors(r,n),vu.subVectors(t,n);let c=Br.dot(vu),h=kr.dot(vu);if(c<=0&&h<=0)return e.copy(n);yu.subVectors(t,s);let f=Br.dot(yu),v=kr.dot(yu);if(f>=0&&v<=f)return e.copy(s);let x=c*v-f*h;if(x<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(Br,a);Mu.subVectors(t,r);let d=Br.dot(Mu),g=kr.dot(Mu);if(g>=0&&d<=g)return e.copy(r);let S=d*h-c*g;if(S<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(kr,o);let u=f*g-d*v;if(u<=0&&v-f>=0&&d-g>=0)return Xf.subVectors(r,s),o=(v-f)/(v-f+(d-g)),e.copy(s).addScaledVector(Xf,o);let m=1/(u+S+x);return a=S*m,o=x*m,e.copy(n).addScaledVector(Br,a).addScaledVector(kr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Is=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(t.matrixWorld),this.union(xl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ga),_l.subVectors(this.max,Ga),zr.subVectors(t.a,Ga),Gr.subVectors(t.b,Ga),Vr.subVectors(t.c,Ga),!Tu(rg,zr,Gr,Vr,_l)))return!1;As.subVectors(Gr,zr),Es.subVectors(Vr,Gr),ir.subVectors(zr,Vr);let e=[0,-As.z,As.y,0,-Es.z,Es.y,0,-ir.z,ir.y,As.z,0,-As.x,Es.z,0,-Es.x,ir.z,0,-ir.x,-As.y,As.x,0,-Es.y,Es.x,0,-ir.y,ir.x,0];return Tu(e,zr,Gr,Vr,_l)?(vl.crossVectors(As,Es),e=[vl.x,vl.y,vl.z],Tu(e,zr,Gr,Vr,_l)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new X,new X,new X,new X,new X,new X,new X,new X],Pi=new X,xl=new Is,zr=new X,Gr=new X,Vr=new X,As=new X,Es=new X,ir=new X,Ga=new X,_l=new X,vl=new X,sr=new X,rg=[1,0,0,0,1,0,0,0,1];function Tu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=t.dot(sr),h=e.dot(sr),f=n.dot(sr);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var vn=new X,yl=new Kt,ag=0,yn=class extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qp,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?_d(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):q0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Y0(t,this.array)}};var eo=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var un=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},og=new Is,Va=new X,Au=new X,Ps=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):og.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Va.subVectors(t,this.center);let e=Va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Va.copy(t.center).add(Au)),this.expandByPoint(Va.copy(t.center).sub(Au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lg=0,Mi=new nn,Eu=new bi,Hr=new X,si=new Is,Ha=new Is,Bi=new X,Ml=new X,Sl=new X,Pn=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H0(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Eu.lookAt(t),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new un(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Ml.addVectors(this.boundingBox.min,si.min),Sl.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Ml),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Ml.addVectors(si.min,Ha.min),Sl.addVectors(si.max,Ha.max),si.expandByPoint(Ml),si.expandByPoint(Sl)):(si.expandByPoint(Ha.min),si.expandByPoint(Ha.max))}si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Bi.fromBufferAttribute(o,h),c&&(Hr.fromBufferAttribute(t,h),Bi.add(Hr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new X,c[H]=new X;let f=new X,v=new X,x=new X,d=new Kt,g=new Kt,S=new Kt,u=new X,m=new X;function E(H,U,P){h[H]=h[U]=h[P]=1,f.fromBufferAttribute(n,H),v.fromBufferAttribute(n,U),x.fromBufferAttribute(n,P),d.fromBufferAttribute(r,H),g.fromBufferAttribute(r,U),S.fromBufferAttribute(r,P),v.sub(f),x.sub(f),g.sub(d),S.sub(d);let Z=1/(g.x*S.y-S.x*g.y);isFinite(Z)&&(u.copy(v).multiplyScalar(S.y).addScaledVector(x,-g.y).multiplyScalar(Z),m.copy(x).multiplyScalar(g.x).addScaledVector(v,-S.x).multiplyScalar(Z),o[H].add(u),o[U].add(u),o[P].add(u),c[H].add(m),c[U].add(m),c[P].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let H=0,U=R.length;H<U;++H){let P=R[H],Z=P.start,z=P.count;for(let j=Z,ot=Math.min(t.count,Z+z);j<ot;j+=3)E(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let A=new X,N=new X,I=new X,_=new X;function M(H){I.fromBufferAttribute(s,H),_.copy(I);let U=o[H];A.copy(U),A.sub(I.multiplyScalar(I.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),N.crossVectors(_,U);let Z=N.dot(c[H])<0?-1:1;a.setXYZW(H,A.x,A.y,A.z,Z)}for(let H=0,U=n.count;H<U;++H)h[H]&&M(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,d=n.count;x<d;x++)n.setXYZ(x,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,h=new X,f=new X,v=new X;if(t)for(let x=0,d=t.count;x<d;x+=3){let g=t.getX(x+0),S=t.getX(x+1),u=t.getX(x+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,u),f.subVectors(a,r),v.subVectors(s,r),f.cross(v),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,u),o.add(f),c.add(f),h.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let x=0,d=e.count;x<d;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),f.subVectors(a,r),v.subVectors(s,r),f.cross(v),n.setXYZ(x+0,f.x,f.y,f.z),n.setXYZ(x+1,f.x,f.y,f.z),n.setXYZ(x+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,v=o.normalized,x=new h.constructor(c.length*f),d=0,g=0;for(let S=0,u=c.length;S<u;S++){o.isInterleavedBufferAttribute?d=c[S]*o.data.stride+o.offset:d=c[S]*f;for(let m=0;m<f;m++)x[g++]=h[d++]}return new yn(x,f,v)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,v=h.length;f<v;f++){let x=h[f],d=t(x,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let v=0,x=h.length;v<x;v++){let d=h[v];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],v=r[h];for(let x=0,d=v.length;x<d;x++)f.push(v[x].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let v=a[h];this.addGroup(v.start,v.count,v.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cu=new X,cg=new X,hg=new pe,Li=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cu.subVectors(n,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hg.getNormalMatrix(t),s=this.coplanarPoint(Cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ug=0,us=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=ca,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=ha,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ls=new X,Ru=new X,bl=new X,wl=new X,ea=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ru.copy(t).add(e).multiplyScalar(.5),bl.copy(e).sub(t).normalize(),wl.copy(this.origin).sub(Ru);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bl),o=wl.dot(this.direction),c=-wl.dot(bl),h=wl.lengthSq(),f=Math.abs(1-a*a),v,x,d,g;if(f>0)if(v=a*c-o,x=a*o-c,g=r*f,v>=0)if(x>=-g)if(x<=g){let S=1/f;v*=S,x*=S,d=v*(v+a*x+2*o)+x*(a*v+x+2*c)+h}else x=r,v=Math.max(0,-(a*x+o)),d=-v*v+x*(x+2*c)+h;else x=-r,v=Math.max(0,-(a*x+o)),d=-v*v+x*(x+2*c)+h;else x<=-g?(v=Math.max(0,-(-a*r+o)),x=v>0?-r:Math.min(Math.max(-r,-c),r),d=-v*v+x*(x+2*c)+h):x<=g?(v=0,x=Math.min(Math.max(-r,-c),r),d=x*(x+2*c)+h):(v=Math.max(0,-(a*r+o)),x=v>0?r:Math.min(Math.max(-r,-c),r),d=-v*v+x*(x+2*c)+h);else x=a>0?-r:r,v=Math.max(0,-(a*x+o)),d=-v*v+x*(x+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(Ru).addScaledVector(bl,x),d}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,x=this.origin;return h>=0?(n=(t.min.x-x.x)*h,s=(t.max.x-x.x)*h):(n=(t.max.x-x.x)*h,s=(t.min.x-x.x)*h),f>=0?(r=(t.min.y-x.y)*f,a=(t.max.y-x.y)*f):(r=(t.max.y-x.y)*f,a=(t.min.y-x.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(t.min.z-x.z)*v,c=(t.max.z-x.z)*v):(o=(t.max.z-x.z)*v,c=(t.min.z-x.z)*v),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,v=t.x-a.x,x=t.y-a.y,d=t.z-a.z,g=e.x-a.x,S=e.y-a.y,u=e.z-a.z,m=n.x-a.x,E=n.y-a.y,R=n.z-a.z,A=Math.abs(c),N=Math.abs(h),I=Math.abs(f),_,M,H,U,P,Z,z,j,ot,nt,et,xt;if(A>=N&&A>=I?(H=c,Z=v,ot=g,xt=m,c>=0?(_=h,M=f,U=x,P=d,z=S,j=u,nt=E,et=R):(_=f,M=h,U=d,P=x,z=u,j=S,nt=R,et=E)):N>=I?(H=h,Z=x,ot=S,xt=E,h>=0?(_=f,M=c,U=d,P=v,z=u,j=g,nt=R,et=m):(_=c,M=f,U=v,P=d,z=g,j=u,nt=m,et=R)):(H=f,Z=d,ot=u,xt=R,f>=0?(_=c,M=h,U=v,P=x,z=g,j=S,nt=m,et=E):(_=h,M=c,U=x,P=v,z=S,j=g,nt=E,et=m)),H===0)return null;let ct=_/H,_t=M/H,Ft=1/H,Wt=U-ct*Z,It=P-_t*Z,lt=z-ct*ot,at=j-_t*ot,pt=nt-ct*xt,At=et-_t*xt,vt=pt*at-At*lt,Lt=Wt*At-It*pt,kt=lt*It-at*Wt;if(s){if(vt<0||Lt<0||kt<0)return null}else if((vt<0||Lt<0||kt<0)&&(vt>0||Lt>0||kt>0))return null;let qt=vt+Lt+kt;if(qt===0)return null;let ge=Ft*(vt*Z+Lt*ot+kt*xt);return(qt>0?ge<0:ge>0)?null:this.at(ge/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ac=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$f=new nn,rr=new ea,Tl=new Ps,qf=new X,Al=new X,El=new X,Cl=new X,Yf=new X,Zf=new X,Jf=new X,Rl=new Kt,Il=new Kt,Pl=new Kt,Iu=new $e,Ll=new $e,Kf=new X,Dl=new X,ai=class extends bi{constructor(t=new Pn,e=new ac){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ll.setScalar(0);for(let h=0,f=a.length;h<f;h++){let v=c[h];v!==0&&(Iu.fromBufferAttribute(a[h],e),o?Ll.addScaledVector(Iu,v):Ll.addScaledVector(Iu.sub(n),v))}n.add(Ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Tl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Tl,qf)===null||rr.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&($f.copy(r).invert(),rr.copy(t.ray).applyMatrix4($f),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,x=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=x.length;g<S;g++){let u=x[g],m=a[u.materialIndex],E=Math.max(u.start,d.start),R=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let A=E,N=R;A<N;A+=3){let I=o.getX(A),_=o.getX(A+1),M=o.getX(A+2);s=Nl(this,m,t,n,h,f,v,I,_,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let u=g,m=S;u<m;u+=3){let E=o.getX(u),R=o.getX(u+1),A=o.getX(u+2);s=Nl(this,a,t,n,h,f,v,E,R,A),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=x.length;g<S;g++){let u=x[g],m=a[u.materialIndex],E=Math.max(u.start,d.start),R=Math.min(c.count,Math.min(u.start+u.count,d.start+d.count));for(let A=E,N=R;A<N;A+=3){let I=A,_=A+1,M=A+2;s=Nl(this,m,t,n,h,f,v,I,_,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(c.count,d.start+d.count);for(let u=g,m=S;u<m;u+=3){let E=u,R=u+1,A=u+2;s=Nl(this,a,t,n,h,f,v,E,R,A),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function dg(i,t,e,n,s,r,a,o){let c;if(t.side===Yn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Us,o),c===null)return null;Dl.copy(o),Dl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Dl);return h<e.near||h>e.far?null:{distance:h,point:Dl.clone(),object:i}}function Nl(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Al),i.getVertexAttribute("position",c,El),i.getVertexAttribute("position",h,Cl);let f=dg(i,t,e,n,Al,El,Cl,Kf);if(f){let v=new X;to.getBarycoord(Kf,Al,El,Cl,v),s&&(i.getVertexAttribute("uv",o,Rl),i.getVertexAttribute("uv",c,Il),i.getVertexAttribute("uv",h,Pl),f.uv=new Kt().addScaledVector(Rl,v.x).addScaledVector(Il,v.y).addScaledVector(Pl,v.z)),r&&(i.getVertexAttribute("uv1",o,Rl),i.getVertexAttribute("uv1",c,Il),i.getVertexAttribute("uv1",h,Pl),f.uv1=new Kt().addScaledVector(Rl,v.x).addScaledVector(Il,v.y).addScaledVector(Pl,v.z)),a&&(i.getVertexAttribute("normal",o,Yf),i.getVertexAttribute("normal",c,Zf),i.getVertexAttribute("normal",h,Jf),f.normal=new X().addScaledVector(Yf,v.x).addScaledVector(Zf,v.y).addScaledVector(Jf,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let x={a:o,b:c,c:h,normal:new X,materialIndex:0};to.getNormal(Al,El,Cl,x.normal),f.face=x,f.barycoord=v}return f}var hr=class extends kn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=sn,f=sn,v,x){super(null,a,o,c,h,f,s,r,v,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ar=new Ps,fg=new Kt(.5,.5),Ul=new X,ur=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],f=r[4],v=r[5],x=r[6],d=r[7],g=r[8],S=r[9],u=r[10],m=r[11],E=r[12],R=r[13],A=r[14],N=r[15];if(s[0].setComponents(h-a,d-f,m-g,N-E).normalize(),s[1].setComponents(h+a,d+f,m+g,N+E).normalize(),s[2].setComponents(h+o,d+v,m+S,N+R).normalize(),s[3].setComponents(h-o,d-v,m-S,N-R).normalize(),n)s[4].setComponents(c,x,u,A).normalize(),s[5].setComponents(h-c,d-x,m-u,N-A).normalize();else if(s[4].setComponents(h-c,d-x,m-u,N-A).normalize(),e===Si)s[5].setComponents(h+c,d+x,m+u,N+A).normalize();else if(e===Ja)s[5].setComponents(c,x,u,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=fg.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ul.x=s.normal.x>0?t.max.x:t.min.x,Ul.y=s.normal.y>0?t.max.y:t.min.y,Ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jf=new nn,oc=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ur),n[s].setFromProjectionMatrix(jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var lc=class extends us{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cc=new X,hc=new X,Qf=new nn,Wa=new ea,Fl=new Ps,Pu=new X,tp=new X,uc=class extends bi{constructor(t=new Pn,e=new lc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cc.fromBufferAttribute(e,s-1),hc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cc.distanceTo(hc);t.setAttribute("lineDistance",new un(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,t.ray.intersectsSphere(Fl)===!1)return;Qf.copy(s).invert(),Wa.copy(t.ray).applyMatrix4(Qf);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=this.isLineSegments?2:1,f=n.index,x=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let S=d,u=g-1;S<u;S+=h){let m=f.getX(S),E=f.getX(S+1),R=Ol(this,t,Wa,c,m,E,S);R&&e.push(R)}if(this.isLineLoop){let S=f.getX(g-1),u=f.getX(d),m=Ol(this,t,Wa,c,S,u,g-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(x.count,a.start+a.count);for(let S=d,u=g-1;S<u;S+=h){let m=Ol(this,t,Wa,c,S,S+1,S);m&&e.push(m)}if(this.isLineLoop){let S=Ol(this,t,Wa,c,g-1,d,g-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ol(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(cc.fromBufferAttribute(o,s),hc.fromBufferAttribute(o,r),e.distanceSqToSegment(cc,hc,Pu,tp)>n)return;Pu.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Pu);if(!(h<t.near||h>t.far))return{distance:h,point:tp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ep=new X,np=new X,io=class extends uc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ep.fromBufferAttribute(e,s),np.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ep.distanceTo(np);t.setAttribute("lineDistance",new un(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dc=class extends us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ip=new nn,ku=new ea,Bl=new Ps,kl=new X,na=class extends bi{constructor(t=new Pn,e=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,t.ray.intersectsSphere(Bl)===!1)return;ip.copy(s).invert(),ku.copy(t.ray).applyMatrix4(ip);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=n.index,v=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=x,S=d;g<S;g++){let u=h.getX(g);kl.fromBufferAttribute(v,u),sp(kl,u,c,s,t,e,this)}}else{let x=Math.max(0,a.start),d=Math.min(v.count,a.start+a.count);for(let g=x,S=d;g<S;g++)kl.fromBufferAttribute(v,g),sp(kl,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sp(i,t,e,n,s,r,a){let o=ku.distanceSqToPoint(i);if(o<e){let c=new X;ku.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var so=class extends kn{constructor(t=[],e=fs,n,s,r,a,o,c,h,f){super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ds=class extends kn{constructor(t,e,n=Di,s,r,a,o=sn,c=sn,h,f=Vi,v=1){if(f!==Vi&&f!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:v};super(x,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ro=class extends ds{constructor(t,e=Di,n=fs,s,r,a=sn,o=sn,c,h=Vi){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ia=class i extends Pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],v=[],x=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new un(h,3)),this.setAttribute("normal",new un(f,3)),this.setAttribute("uv",new un(v,2));function g(S,u,m,E,R,A,N,I,_,M,H){let U=A/_,P=N/M,Z=A/2,z=N/2,j=I/2,ot=_+1,nt=M+1,et=0,xt=0,ct=new X;for(let _t=0;_t<nt;_t++){let Ft=_t*P-z;for(let Wt=0;Wt<ot;Wt++){let It=Wt*U-Z;ct[S]=It*E,ct[u]=Ft*R,ct[m]=j,h.push(ct.x,ct.y,ct.z),ct[S]=0,ct[u]=0,ct[m]=I>0?1:-1,f.push(ct.x,ct.y,ct.z),v.push(Wt/_),v.push(1-_t/M),et+=1}}for(let _t=0;_t<M;_t++)for(let Ft=0;Ft<_;Ft++){let Wt=x+Ft+ot*_t,It=x+Ft+ot*(_t+1),lt=x+(Ft+1)+ot*(_t+1),at=x+(Ft+1)+ot*_t;c.push(Wt,It,at),c.push(It,lt,at),xt+=6}o.addGroup(d,xt,H),d+=xt,x+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],x=n[s+1]-f,d=(a-f)/x;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Kt:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,c=new nn;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new X)}r[0]=new X,a[0]=new X;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),v=Math.abs(s[0].y),x=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),v<=h&&(h=v,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,d=h-this.aY;c=x*f-d*v+this.aX,h=x*v+d*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fc=class extends sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,v){let x=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+v)+(c-o)/v;x*=f,d*=f,s(a,o,x,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var rp=new X,ap=new X,Lu=new vd,Du=new vd,Nu=new vd,pc=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(ap.subVectors(s[0],s[1]).add(s[0]),h=ap);let v=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(rp.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=rp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(v),d),S=Math.pow(v.distanceToSquared(x),d),u=Math.pow(x.distanceToSquared(f),d);S<1e-4&&(S=1),g<1e-4&&(g=S),u<1e-4&&(u=S),Lu.initNonuniformCatmullRom(h.x,v.x,x.x,f.x,g,S,u),Du.initNonuniformCatmullRom(h.y,v.y,x.y,f.y,g,S,u),Nu.initNonuniformCatmullRom(h.z,v.z,x.z,f.z,g,S,u)}else this.curveType==="catmullrom"&&(Lu.initCatmullRom(h.x,v.x,x.x,f.x,this.tension),Du.initCatmullRom(h.y,v.y,x.y,f.y,this.tension),Nu.initCatmullRom(h.z,v.z,x.z,f.z,this.tension));return n.set(Lu.calc(c),Du.calc(c),Nu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function op(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function pg(i,t){let e=1-i;return e*e*t}function mg(i,t){return 2*(1-i)*i*t}function gg(i,t){return i*i*t}function $a(i,t,e,n){return pg(i,t)+mg(i,e)+gg(i,n)}function xg(i,t){let e=1-i;return e*e*e*t}function _g(i,t){let e=1-i;return 3*e*e*i*t}function vg(i,t){return 3*(1-i)*i*i*t}function yg(i,t){return i*i*i*t}function qa(i,t,e,n,s){return xg(i,t)+_g(i,e)+vg(i,n)+yg(i,s)}var oo=class extends li{constructor(t=new Kt,e=new Kt,n=new Kt,s=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qa(t,s.x,r.x,a.x,o.x),qa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mc=class extends li{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qa(t,s.x,r.x,a.x,o.x),qa(t,s.y,r.y,a.y,o.y),qa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends li{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends li{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends li{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends li{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y),$a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],v=s[a>s.length-3?s.length-1:a+2];return n.set(op(o,c.x,h.x,f.x,v.x),op(o,c.y,h.y,f.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Kt().fromArray(s))}return this}},lp=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:pc,CubicBezierCurve:oo,CubicBezierCurve3:mc,EllipseCurve:sa,LineCurve:lo,LineCurve3:gc,QuadraticBezierCurve:co,QuadraticBezierCurve3:xc,SplineCurve:ho}),_c=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},uo=class extends _c{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new co(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new oo(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s),new Kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new sa(t,e,n,s,r,a,o,c);if(this.curves.length>0){let v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ra=class extends uo{constructor(t){super(t),this.uuid=fa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new uo().fromJSON(s))}return this}};function Mg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let f=o,v=c;for(let x=e;x<s;x+=e){let d=i[x],g=i[x+1];d<o&&(o=d),g<c&&(c=g),d>f&&(f=d),g>v&&(v=g)}h=Math.max(f-o,v-c),h=h!==0?32767/h:0}return fo(r,a,e,o,c,h,0),a}function Qp(i,t,e,n,s){let r;if(s===Og(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cp(a/n|0,i[a],i[a+1],r);return r&&aa(r,r.next)&&(mo(r),r=r.next),r}function dr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(aa(e,e.next)||hn(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Pg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?bg(i,n,s,r):Sg(i)){t.push(c.i,i.i,h.i),mo(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=wg(dr(i),t),fo(i,t,e,n,s,r,2)):a===2&&Tg(i,t,e,n,s,r):fo(dr(i),t,e,n,s,r,1);break}}}function Sg(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,f=Math.min(s,r,a),v=Math.min(o,c,h),x=Math.max(s,r,a),d=Math.max(o,c,h),g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=x&&g.y>=v&&g.y<=d&&Xa(s,o,r,c,a,h,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,f=s.y,v=r.y,x=a.y,d=Math.min(o,c,h),g=Math.min(f,v,x),S=Math.max(o,c,h),u=Math.max(f,v,x),m=zu(d,g,t,e,n),E=zu(S,u,t,e,n),R=i.prevZ,A=i.nextZ;for(;R&&R.z>=m&&A&&A.z<=E;){if(R.x>=d&&R.x<=S&&R.y>=g&&R.y<=u&&R!==s&&R!==a&&Xa(o,f,c,v,h,x,R.x,R.y)&&hn(R.prev,R,R.next)>=0||(R=R.prevZ,A.x>=d&&A.x<=S&&A.y>=g&&A.y<=u&&A!==s&&A!==a&&Xa(o,f,c,v,h,x,A.x,A.y)&&hn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;R&&R.z>=m;){if(R.x>=d&&R.x<=S&&R.y>=g&&R.y<=u&&R!==s&&R!==a&&Xa(o,f,c,v,h,x,R.x,R.y)&&hn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;A&&A.z<=E;){if(A.x>=d&&A.x<=S&&A.y>=g&&A.y<=u&&A!==s&&A!==a&&Xa(o,f,c,v,h,x,A.x,A.y)&&hn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function wg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!aa(n,s)&&em(n,e,e.next,s)&&po(n,s)&&po(s,n)&&(t.push(n.i,e.i,s.i),mo(e),mo(e.next),e=i=s),e=e.next}while(e!==i);return dr(e)}function Tg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ng(a,o)){let c=nm(a,o);a=dr(a,a.next),c=dr(c,c.next),fo(a,t,e,n,s,r,0),fo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ag(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=Qp(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Dg(h))}s.sort(Eg);for(let r=0;r<s.length;r++)e=Cg(s[r],e);return e}function Eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Cg(i,t){let e=Rg(i,t);if(!e)return t;let n=nm(e,i);return dr(n,n.next),dr(e,e.next)}function Rg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(aa(i,e))return e;do{if(aa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,a=e.x<e.next.x?e:e.next,v===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&tm(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);po(e,i)&&(v<f||v===f&&(e.x>a.x||e.x===a.x&&Ig(a,e)))&&(a=e,f=v)}e=e.next}while(e!==o);return a}function Ig(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function Pg(i,t,e,n){let s=i;do s.z===0&&(s.z=zu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lg(s)}function Lg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function zu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function tm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&tm(i,t,e,n,s,r,a,o)}function Ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ug(i,t)&&(po(i,t)&&po(t,i)&&Fg(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||aa(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function aa(i,t){return i.x===t.x&&i.y===t.y}function em(i,t,e,n){let s=Gl(hn(i,t,e)),r=Gl(hn(i,t,n)),a=Gl(hn(e,n,i)),o=Gl(hn(e,n,t));return!!(s!==r&&a!==o||s===0&&zl(i,e,t)||r===0&&zl(i,n,t)||a===0&&zl(e,i,n)||o===0&&zl(e,t,n))}function zl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gl(i){return i>0?1:i<0?-1:0}function Ug(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&em(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function po(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function Fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nm(i,t){let e=Gu(i.i,i.x,i.y),n=Gu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cp(i,t,e,n){let s=Gu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vu=class{static triangulate(t,e,n=2){return Mg(t,e,n)}},Yr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hp(t),up(n,t);let a=t.length;e.forEach(hp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,up(n,e[c]);let o=Vu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function hp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function up(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fr=class i extends Pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,v=t/o,x=e/c,d=[],g=[],S=[],u=[];for(let m=0;m<f;m++){let E=m*x-a;for(let R=0;R<h;R++){let A=R*v-r;g.push(A,-E,0),S.push(0,0,1),u.push(R/o),u.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<o;E++){let R=E+h*m,A=E+h*(m+1),N=E+1+h*(m+1),I=E+1+h*m;d.push(R,A,I),d.push(A,N,I)}this.setIndex(d),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(S,3)),this.setAttribute("uv",new un(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var go=class i extends Pn{constructor(t=new ra([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new un(s,3)),this.setAttribute("normal",new un(r,3)),this.setAttribute("uv",new un(a,2));function h(f){let v=s.length/3,x=f.extractPoints(e),d=x.shape,g=x.holes;Yr.isClockWise(d)===!1&&(d=d.reverse());for(let u=0,m=g.length;u<m;u++){let E=g[u];Yr.isClockWise(E)===!0&&(g[u]=E.reverse())}let S=Yr.triangulateShape(d,g);for(let u=0,m=g.length;u<m;u++){let E=g[u];d=d.concat(E)}for(let u=0,m=d.length;u<m;u++){let E=d[u];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let u=0,m=S.length;u<m;u++){let E=S[u],R=E[0]+v,A=E[1]+v,N=E[2]+v;n.push(R,A,N),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Bg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dp(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var im={clone:_r,merge:Vn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vc=class extends wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yc=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,o=2*e-n;break;case Bu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:a=t,c=2*n-e;break;case Bu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),S=g*g,u=S*g,m=-x*u+2*x*S-x*g,E=(1+x)*u+(-1.5-2*x)*S+(-.5+x)*g+1,R=(-1-d)*u+(1.5+d)*S+.5*g,A=d*u-d*S;for(let N=0;N!==o;++N)r[N]=m*a[f+N]+E*a[h+N]+R*a[c+N]+A*a[v+N];return r}},bc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),v=1-f;for(let x=0;x!==o;++x)r[x]=a[h+x]*v+a[c+x]*f;return r}},wc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tc=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this.inTangents,v=this.outTangents;if(!f||!v){let g=(n-e)/(s-e),S=1-g;for(let u=0;u!==o;++u)r[u]=a[h+u]*S+a[c+u]*g;return r}let x=o*2,d=t-1;for(let g=0;g!==o;++g){let S=a[h+g],u=a[c+g],m=d*x+g*2,E=v[m],R=v[m+1],A=t*x+g*2,N=f[A],I=f[A+1],_=Hg(n,e,E,N,s);r[g]=sm(_,S,R,I,u)}return r}};function sm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=sm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Vg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vl(t.settings)&&(n.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break;case Uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return $l;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vl(this.settings)&&(fp(this.settings.inTangents,t),fp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vl(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){fe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){fe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&X0(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){fe("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let v=o*n,x=v-n,d=v+n;for(let g=0;g!==n;++g){let S=e[v+g];if(S!==e[x+g]||S!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let v=o*n,x=a*n;for(let d=0;d!==n;++d)e[x+d]=e[v+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=nc;var Ds=class extends ci{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ya;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="color";var Ec=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Ec.prototype.ValueTypeName="number";var Cc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)Wi.slerpFlat(r,0,a,h-o,a,h,c);return r}},xo=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ci{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ya;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Rc.prototype.ValueTypeName="vector";var Ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,v){return h.push(f,v),this},this.removeHandler=function(f){let v=h.indexOf(f);return v!==-1&&h.splice(v,2),this},this.getHandler=function(f){for(let v=0,x=h.length;v<x;v+=2){let d=h[v],g=h[v+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rm=new Ic,Pc=class{constructor(t){this.manager=t!==void 0?t:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hl=new X,Wl=new Wi,ki=new X,pr=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Wl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Wl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hl,Wl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Wl,ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new X,mp=new Kt,gp=new Kt,qn=class extends pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,mp,gp),e.subVectors(gp,mp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lc=class extends pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xi=class extends Pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xr=-90,$r=1,oa=class extends bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Xr,$r,t,e);s.layers=this.layers,this.add(s);let r=new qn(Xr,$r,t,e);r.layers=this.layers,this.add(r);let a=new qn(Xr,$r,t,e);a.layers=this.layers,this.add(a);let o=new qn(Xr,$r,t,e);o.layers=this.layers,this.add(o);let c=new qn(Xr,$r,t,e);c.layers=this.layers,this.add(c);let h=new qn(Xr,$r,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,x,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dc=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",Wg=new RegExp("["+Md+"]","g"),Sd="[^"+Md+"]",Xg="[^"+Md.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",Sd),qg=/(WCOD+)?/.source.replace("WCOD",Xg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),Jg=new RegExp("^"+$g+qg+Yg+Zg+"$"),Kg=["material","materials","bones","map"],Xl=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xl.includes(n)||Xl.includes(e.objectIndex)||Xl.includes(s)||Xl.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Hu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nS=new Float32Array(1);var Cd=class Cd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cd.prototype.isMatrix2=!0;var Wu=Cd;var cs=jg();function jg(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):h<-14?(n[c]=1024>>-h-14,n[c|256]=1024>>-h-14|32768,s[c]=-h-1,s[c|256]=-h-1):h<=15?(n[c]=h+15<<10,n[c|256]=h+15<<10|32768,s[c]=13,s[c|256]=13):h<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,f=0;for(;(h&8388608)===0;)h<<=1,f-=8388608;h&=-8388609,f+=947912704,r[c]=h|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Qg(i){Math.abs(i)>65504&&he("DataUtils.toHalfFloat(): Value out of range."),i=be(i,-65504,65504),cs.floatView[0]=i;let t=cs.uint32View[0],e=t>>23&511;return cs.baseTable[e]+((t&8388607)>>cs.shiftTable[e])}function tx(i){let t=i>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[t]+(i&1023)]+cs.exponentTable[t],cs.floatView[0]}var _o=class{static toHalfFloat(t){return Qg(t)}static fromHalfFloat(t){return tx(t)}};function bd(i,t,e,n){let s=ex(n);switch(e){case hd:return i*t;case Os:return i*t/s.components*s.byteLength;case zc:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case ud:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Vc:return i*t*4/s.components*s.byteLength;case bo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Xc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:case Jc:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Eo:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fh:case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gh:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case _h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ex(i){switch(i){case hi:case ad:return{byteLength:1,components:1};case ua:case od:case ui:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case Di:case Oc:case Ti:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Em(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ix(i){let t=new WeakMap;function e(c,h){let f=c.array,v=c.usage,x=f.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,f,v),c.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:x}}function n(c,h,f){let v=h.array,x=h.updateRanges;if(i.bindBuffer(f,c),x.length===0)i.bufferSubData(f,0,v);else{x.sort(s);let d=0;for(let g=1;g<x.length;g++){let S=x[d],u=x[g];u.start<=S.start+S.count+1?S.count=Math.max(S.count,u.start+u.count-S.start):(++d,x[d]=u)}x.length=d+1;for(let g=0,S=x.length;g<S;g++){let u=x[g];i.bufferSubData(f,u.start*v.BYTES_PER_ELEMENT,v,u.start,u.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let v=t.get(c);(!v||v.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:r,remove:a,update:o}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,e_=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,n_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Tv=`#define PHONG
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
}`,Av=`#define PHONG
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
}`,Ev=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Iv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ax,alphamap_pars_fragment:ox,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:hx,aomap_pars_fragment:ux,batching_pars_vertex:dx,batching_vertex:fx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:Sx,color_fragment:bx,color_pars_fragment:wx,color_pars_vertex:Tx,color_vertex:Ax,common:Ex,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:kx,fog_vertex:zx,fog_pars_vertex:Gx,fog_fragment:Vx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:t_,lights_physical_pars_fragment:e_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:a_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:d_,map_particle_pars_fragment:f_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:v_,morphtarget_vertex:y_,normal_fragment_begin:M_,normal_fragment_maps:S_,normal_pars_fragment:b_,normal_pars_vertex:w_,normal_vertex:T_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:C_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:I_,opaque_fragment:P_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:F_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:z_,shadowmap_vertex:G_,shadowmask_pars_fragment:V_,skinbase_vertex:H_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:$_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:J_,transmission_fragment:K_,transmission_pars_fragment:j_,uv_pars_fragment:Q_,uv_pars_vertex:tv,uv_vertex:ev,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:av,cube_vert:ov,cube_frag:lv,depth_vert:cv,depth_frag:hv,distance_vert:uv,distance_frag:dv,equirect_vert:fv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:_v,meshlambert_vert:vv,meshlambert_frag:yv,meshmatcap_vert:Mv,meshmatcap_frag:Sv,meshnormal_vert:bv,meshnormal_frag:wv,meshphong_vert:Tv,meshphong_frag:Av,meshphysical_vert:Ev,meshphysical_frag:Cv,meshtoon_vert:Rv,meshtoon_frag:Iv,points_vert:Pv,points_frag:Lv,shadow_vert:Dv,shadow_frag:Nv,sprite_vert:Uv,sprite_frag:Fv},Po=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ia(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:mr});r.uniforms.tEquirect.value=e;let a=new ai(s,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=En),new oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new oa(1,10,null),this._boxMesh=new ai(new ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fs||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(i,t,e){return new Po(i,{minFilter:ps,generateMipmaps:t,type:ui,colorSpace:lr,depthBuffer:e})}function ma(i,t,e){return new wi({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:Yn,blending:mr,depthTest:!1,depthWrite:!1})}function am(i){return ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function om(i){return ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ov=256,lm=256,Bv=512,Pd=class{constructor(t){this._cubeMapGenerator=new Sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vh(6/r),16),Ov),o=Math.min(2*a,lm),c=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bh(a,!1,!1),n.texture.minFilter=En);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kv());let x=this._blurMaterial.uniforms;return x.envMap.value=v.texture,x.falloff.value=-.5/(f*f),x.level.value=Math.log2(v.width/o),x.sourceSize.value=o,x.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fs||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vh(s),lm),Bv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kv(){return ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Xt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Zi={basic:{uniforms:Vn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Vn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Vn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Vn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Vn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Vn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Vn([Xt.points,Xt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Vn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Vn([Xt.common,Xt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Vn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Vn([Xt.sprite,Xt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Vn([Xt.common,Xt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Vn([Xt.lights,Xt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Zi.physical={uniforms:Vn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var yh={r:0,b:0,g:0},zv=new nn,Cm=new pe;Cm.set(-1,0,0,0,1,0,0,0,1);function Gv(i,t,e,n,s,r){let a=new Re(0),o=s===!0?0:1,c,h,f=null,v=0,x=null,d=new WeakMap,g=null;function S(N){let I=N.isScene===!0?N.background:null;if(I&&I.isTexture){let _=I.mapping;(_===fs||_===Fs||_===Mo||_===So)&&N.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=u(N):I=t.get(I)}return I}function u(N){let I=N.background,_=d.get(N);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(N,_));let M=N.backgroundBlurriness;if(_.texture!==I||_.version!==I.pmremVersion||_.blurriness!==M){let H=I.image;if(!(H&&(I.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;g===null&&(g=new Pd(i)),_.renderTarget=g.fromTexture(I,M,_.renderTarget),_.texture!==I&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),I.addEventListener("dispose",_.onTextureDispose),_.texture=I),_.version=I.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(N){let I=!1,_=S(N);_===null?R(a,o):_&&_.isColor&&(R(_,1),I=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(N,I){let _=S(I);_&&_.isCubeTexture?(h===void 0&&(h=new ai(new ia(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:_r(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,H,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(I.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Cm),h.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Ge,(f!==_||v!==_.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,v=_.version,x=i.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ai(new fr(2,2),new wi({name:"BackgroundMaterial",uniforms:_r(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||v!==_.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,v=_.version,x=i.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null))}function R(N,I){N.getRGB(yh,yd(i)),e.buffers.color.setClear(yh.r,yh.g,yh.b,I,r)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(N,I=1){a.set(N),o=I,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(N){o=N,R(a,o)},render:m,addToRenderList:E,dispose:A}}function Vv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null),r=s,a=!1;function o(P,Z,z,j,ot){let nt=!1,et=v(P,j,z,Z);r!==et&&(r=et,h(r.object)),nt=d(P,j,z,ot),nt&&g(P,j,z,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,A(P,Z,z,j),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function c(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function v(P,Z,z,j){let ot=j.wireframe===!0,nt=n[Z.id];nt===void 0&&(nt={},n[Z.id]=nt);let et=P.isInstancedMesh===!0?P.id:0,xt=nt[et];xt===void 0&&(xt={},nt[et]=xt);let ct=xt[z.id];ct===void 0&&(ct={},xt[z.id]=ct);let _t=ct[ot];return _t===void 0&&(_t=x(c()),ct[ot]=_t),_t}function x(P){let Z=[],z=[],j=[];for(let ot=0;ot<e;ot++)Z[ot]=0,z[ot]=0,j[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:j,object:P,attributes:{},index:null}}function d(P,Z,z,j){let ot=r.attributes,nt=Z.attributes,et=0,xt=z.getAttributes();for(let ct in xt)if(xt[ct].location>=0){let Ft=ot[ct],Wt=nt[ct];if(Wt===void 0&&(ct==="instanceMatrix"&&P.instanceMatrix&&(Wt=P.instanceMatrix),ct==="instanceColor"&&P.instanceColor&&(Wt=P.instanceColor)),Ft===void 0||Ft.attribute!==Wt||Wt&&Ft.data!==Wt.data)return!0;et++}return r.attributesNum!==et||r.index!==j}function g(P,Z,z,j){let ot={},nt=Z.attributes,et=0,xt=z.getAttributes();for(let ct in xt)if(xt[ct].location>=0){let Ft=nt[ct];Ft===void 0&&(ct==="instanceMatrix"&&P.instanceMatrix&&(Ft=P.instanceMatrix),ct==="instanceColor"&&P.instanceColor&&(Ft=P.instanceColor));let Wt={};Wt.attribute=Ft,Ft&&Ft.data&&(Wt.data=Ft.data),ot[ct]=Wt,et++}r.attributes=ot,r.attributesNum=et,r.index=j}function S(){let P=r.newAttributes;for(let Z=0,z=P.length;Z<z;Z++)P[Z]=0}function u(P){m(P,0)}function m(P,Z){let z=r.newAttributes,j=r.enabledAttributes,ot=r.attributeDivisors;z[P]=1,j[P]===0&&(i.enableVertexAttribArray(P),j[P]=1),ot[P]!==Z&&(i.vertexAttribDivisor(P,Z),ot[P]=Z)}function E(){let P=r.newAttributes,Z=r.enabledAttributes;for(let z=0,j=Z.length;z<j;z++)Z[z]!==P[z]&&(i.disableVertexAttribArray(z),Z[z]=0)}function R(P,Z,z,j,ot,nt,et){et===!0?i.vertexAttribIPointer(P,Z,z,ot,nt):i.vertexAttribPointer(P,Z,z,j,ot,nt)}function A(P,Z,z,j){S();let ot=j.attributes,nt=z.getAttributes(),et=Z.defaultAttributeValues;for(let xt in nt){let ct=nt[xt];if(ct.location>=0){let _t=ot[xt];if(_t===void 0&&(xt==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),xt==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor)),_t!==void 0){let Ft=_t.normalized,Wt=_t.itemSize,It=t.get(_t);if(It===void 0)continue;let lt=It.buffer,at=It.type,pt=It.bytesPerElement,At=at===i.INT||at===i.UNSIGNED_INT||_t.gpuType===Oc;if(_t.isInterleavedBufferAttribute){let vt=_t.data,Lt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,kt=_t.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let qt=0;qt<ct.locationSize;qt++)m(ct.location+qt,vt.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let qt=0;qt<ct.locationSize;qt++)u(ct.location+qt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let qt=0;qt<ct.locationSize;qt++)R(ct.location+qt,Wt/ct.locationSize,at,Ft,Lt*pt,(kt+Wt/ct.locationSize*qt)*pt,At)}else{if(_t.isInstancedBufferAttribute){for(let vt=0;vt<ct.locationSize;vt++)m(ct.location+vt,_t.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let vt=0;vt<ct.locationSize;vt++)u(ct.location+vt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let vt=0;vt<ct.locationSize;vt++)R(ct.location+vt,Wt/ct.locationSize,at,Ft,Wt*pt,Wt/ct.locationSize*vt*pt,At)}}else if(et!==void 0){let Ft=et[xt];if(Ft!==void 0)switch(Ft.length){case 2:i.vertexAttrib2fv(ct.location,Ft);break;case 3:i.vertexAttrib3fv(ct.location,Ft);break;case 4:i.vertexAttrib4fv(ct.location,Ft);break;default:i.vertexAttrib1fv(ct.location,Ft)}}}}E()}function N(){H();for(let P in n){let Z=n[P];for(let z in Z){let j=Z[z];for(let ot in j){let nt=j[ot];for(let et in nt)f(nt[et].object),delete nt[et];delete j[ot]}}delete n[P]}}function I(P){if(n[P.id]===void 0)return;let Z=n[P.id];for(let z in Z){let j=Z[z];for(let ot in j){let nt=j[ot];for(let et in nt)f(nt[et].object),delete nt[et];delete j[ot]}}delete n[P.id]}function _(P){for(let Z in n){let z=n[Z];for(let j in z){let ot=z[j];if(ot[P.id]===void 0)continue;let nt=ot[P.id];for(let et in nt)f(nt[et].object),delete nt[et];delete ot[P.id]}}}function M(P){for(let Z in n){let z=n[Z],j=P.isInstancedMesh===!0?P.id:0,ot=z[j];if(ot!==void 0){for(let nt in ot){let et=ot[nt];for(let xt in et)f(et[xt].object),delete et[xt];delete ot[nt]}delete z[j],Object.keys(z).length===0&&delete n[Z]}}}function H(){U(),a=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:U,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:u,disableUnusedAttributes:E}}function Hv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let x=0;for(let d=0;d<f;d++)x+=h[d];e.update(x,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==di&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==hi&&_!==Ti&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(he("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:A,maxSamples:N,samples:I}}function Xv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let d=v.length!==0||x||n!==0||s;return s=x,n=v.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,x){e=f(v,x,0)},this.setState=function(v,x,d){let g=v.clippingPlanes,S=v.clipIntersection,u=v.clipShadows,m=i.get(v);if(!s||g===null||g.length===0||r&&!u)r?f(null):h();else{let E=r?0:n,R=E*4,A=m.clippingState||null;c.value=A,A=f(g,x,R,d);for(let N=0;N!==R;++N)A[N]=e[N];m.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,x,d,g){let S=v!==null?v.length:0,u=null;if(S!==0){if(u=c.value,g!==!0||u===null){let m=d+S*4,E=x.matrixWorldInverse;o.getNormalMatrix(E),(u===null||u.length<m)&&(u=new Float32Array(m));for(let R=0,A=d;R!==S;++R,A+=4)a.copy(v[R]).applyMatrix4(E,o),a.normal.toArray(u,A),u[A+3]=a.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,u}}var cm=256,$v=3,qv=20,Rm=256,Im=16,Yv=3,Zv=new X,Jv=new Re,wh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zv}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=c.autoClear,x=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(Jv));let u=new oa(n,s,f);return u.position.copy(o),u.update(c,t),c.autoClear=v,c.autoClearColor=x,c.autoClearDepth=d,c.autoClearStencil=g,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cm,vh(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===Fs?this._setSize(t.image.length===0?cm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bh(t,!1,!1),n=Math.log2(t)-$v;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kv(),this._integrationMaterial=jv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Im);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Rm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Kv(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rm}u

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
	`)}function jv(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Im}},`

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
	`)}function Qv(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qv}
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
	`)}function ty(i){let t=new WeakMap,e=new WeakMap,n=null;function s(x,d=!1){return x==null?null:d?a(x):r(x)}function r(x){if(x&&x.isTexture){let d=x.mapping;if(d===Mo||d===So)if(t.has(x)){let g=t.get(x).texture;return o(g,x.mapping)}else{let g=x.image;if(g&&g.height>0){let S=new Po(g.height);return S.fromEquirectangularTexture(i,x),t.set(x,S),x.addEventListener("dispose",h),o(S.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let d=x.mapping,g=d===Mo||d===So,S=d===fs||d===Fs;if(g||S){let u=e.get(x),m=u!==void 0?u.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==m)return n===null&&(n=new wh(i)),u=g?n.fromEquirectangular(x,u):n.fromCubemap(x,u),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),u.texture;if(u!==void 0)return u.texture;{let E=x.image;return g&&E&&E.height>0||S&&E&&c(E)?(n===null&&(n=new wh(i)),u=g?n.fromEquirectangular(x):n.fromCubemap(x),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),x.addEventListener("dispose",f),u.texture):null}}}return x}function o(x,d){return d===Mo?x.mapping=fs:d===So&&(x.mapping=Fs),x}function c(x){let d=0,g=6;for(let S=0;S<g;S++)x[S]!==void 0&&d++;return d===g}function h(x){let d=x.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(x){let d=x.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function ey(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function ny(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function f(g){let S=g.attributes;for(let u in S)t.update(S[u],i.ARRAY_BUFFER)}function v(g){let S=g.index,u=g.attributes.position,m=0;if(u===void 0)return;let E=S!==null?S.count:u.count-1,R=u.count>=65535?no:eo,A=new R(Math.ceil(E/3)*6,1),N=A.array;if(S!==null){let _=S.array;m=S.version;for(let M=0,H=0;M<E;M+=3){let U=_[M+0],P=_[M+1],Z=_[M+2];N[H++]=U,N[H++]=P,N[H++]=P,N[H++]=Z,N[H++]=Z,N[H++]=U}}else{m=u.version;for(let _=0,M=0;_<E;_+=3){let H=_+0,U=_+1,P=_+2;N[M++]=H,N[M++]=U,N[M++]=U,N[M++]=P,N[M++]=P,N[M++]=H}}A.version=m;let I=r.get(g);I&&t.remove(I),r.set(g,A)}function x(g){let S=r.get(g);if(S){let u=g.index;u!==null&&S.version<u.version&&v(g)}else v(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&c(S)}}return{get:h,update:f,getWireframeAttribute:x,dispose:d}}function iy(i,t,e){let n;function s(v){n=v}let r,a;function o(v){r=v.type,a=v.bytesPerElement}function c(v,x){i.drawElements(n,x,r,v*a),e.update(x,n,1)}function h(v,x,d){d!==0&&(i.drawElementsInstanced(n,x,r,v*a,d),e.update(x,n,d))}function f(v,x,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,v,0,d);let S=0;for(let u=0;u<d;u++)S+=x[u];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function sy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ry(i,t,e){let n=new WeakMap,s=new $e;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=f!==void 0?f.length:0,x=n.get(o);if(x===void 0||x.count!==v){let H=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",H)};x!==void 0&&x.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),S===!0&&(R=3);let A=o.attributes.position.count*R,N=1;A>t.maxTextureSize&&(N=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let I=new Float32Array(A*N*4*v),_=new ja(I,A,N,v);_.type=Ti,_.needsUpdate=!0;let M=R*4;for(let U=0;U<v;U++){let P=u[U],Z=m[U],z=E[U],j=A*N*4*U;for(let ot=0;ot<P.count;ot++){let nt=ot*M;d===!0&&(s.fromBufferAttribute(P,ot),I[j+nt+0]=s.x,I[j+nt+1]=s.y,I[j+nt+2]=s.z,I[j+nt+3]=0),g===!0&&(s.fromBufferAttribute(Z,ot),I[j+nt+4]=s.x,I[j+nt+5]=s.y,I[j+nt+6]=s.z,I[j+nt+7]=0),S===!0&&(s.fromBufferAttribute(z,ot),I[j+nt+8]=s.x,I[j+nt+9]=s.y,I[j+nt+10]=s.z,I[j+nt+11]=z.itemSize===4?s.w:1)}}x={count:v,texture:_,size:new Kt(A,N)},n.set(o,x),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let S=0;S<h.length;S++)d+=h[S];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function ay(i,t,e,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,v=h.geometry,x=t.get(h,v);if(r.get(x)!==f&&(t.update(x),r.set(x,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return x}function o(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var oy={[Ku]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[nd]:"AGX_TONE_MAPPING",[id]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};function ly(i,t,e,n,s,r){let a=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,f=new Pn;f.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new un([0,2,0,0,2,0],2));let v=new vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new ai(f,v),d=new Lc(-1,1,1,-1,0,1),g=null,S=null,u=!1,m,E=null,R=[],A=!1,N=performance.now();this.setSize=function(I,_){a.setSize(I,_),o!==null&&o.setSize(I,_),c!==null&&c.setSize(I,_);for(let M=0;M<R.length;M++){let H=R[M];H.setSize&&H.setSize(I,_)}},this.setEffects=function(I){R=I,A=R.length>0&&R[0].isRenderPass===!0;let _=a.width,M=a.height;R.length>0&&o===null&&(o=new zn(_,M,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new zn(_,M,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&R.some(U=>U.needsDepthTexture===!0);H!==(a.depthTexture!==null)&&(H===!0&&h===null&&(h=new ds(_,M),r===!0&&(h.format=qi,h.type=xr)),a.dispose(),a.depthTexture=H?h:null,a.resolveDepthBuffer=H,a.storeMultisampledDepthBuffer=H);for(let U=0;U<R.length;U++){let P=R[U];P.setSize&&P.setSize(_,M),H&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(I,_){if(u||I.toneMapping===$i&&R.length===0)return!1;if(E=_,_!==null){let M=_.width,H=_.height;(a.width!==M||a.height!==H)&&this.setSize(M,H)}return A===!1&&I.setRenderTarget(a),m=I.toneMapping,I.toneMapping=$i,!0},this.hasRenderPass=function(){return A},this.end=function(I){I.toneMapping=m,u=!0;let _=performance.now(),M=(_-N)/1e3;N=_;let H=a,U=o;for(let P=0;P<R.length;P++){let Z=R[P];Z.enabled!==!1&&(Z.render(I,U,H,M),Z.needsSwap!==!1&&(H=U,U=U===o?c:o))}if(g!==I.outputColorSpace||S!==I.toneMapping){g=I.outputColorSpace,S=I.toneMapping,v.defines={},Ce.getTransfer(g)===Ge&&(v.defines.SRGB_TRANSFER="");let P=oy[S];P&&(v.defines[P]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=H.texture,I.setRenderTarget(E),I.render(x,d),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),v.dispose()}}var Pm=new kn,Lm=new ds(1,1),Dm=new ro(1),Nm=new ja,Um=new cr,Fm=new so,hm=[],um=[],dm=new Float32Array(16),fm=new Float32Array(9),pm=new Float32Array(4);function ga(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hm[s];if(r===void 0&&(r=new Float32Array(s),hm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ah(i,t){let e=um[t];e===void 0&&(e=new Int32Array(t),um[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;pm.set(n),i.uniformMatrix2fv(this.addr,!1,pm),Rn(e,n)}}function py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;fm.set(n),i.uniformMatrix3fv(this.addr,!1,fm),Rn(e,n)}}function my(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;dm.set(n),i.uniformMatrix4fv(this.addr,!1,dm),Rn(e,n)}}function gy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function yy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function Eh(i){return i.version===0&&(i.compareFunction=md,i.needsUpdate=!0),i}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eh(Lm):r=Pm,e.setTexture2D(t||r,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Um,s)}function Ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eh(Dm):r=Fm,e.setTextureCube(t||r,s)}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nm,s)}function Cy(i){switch(i){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return _y;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return My;case 36295:return Sy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ry(i,t){i.uniform1fv(this.addr,t)}function Iy(i,t){let e=ga(t,this.size,2);i.uniform2fv(this.addr,e)}function Py(i,t){let e=ga(t,this.size,3);i.uniform3fv(this.addr,e)}function Ly(i,t){let e=ga(t,this.size,4);i.uniform4fv(this.addr,e)}function Dy(i,t){let e=ga(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ny(i,t){let e=ga(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Uy(i,t){let e=ga(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fy(i,t){i.uniform1iv(this.addr,t)}function Oy(i,t){i.uniform2iv(this.addr,t)}function By(i,t){i.uniform3iv(this.addr,t)}function ky(i,t){i.uniform4iv(this.addr,t)}function zy(i,t){i.uniform1uiv(this.addr,t)}function Gy(i,t){i.uniform2uiv(this.addr,t)}function Vy(i,t){i.uniform3uiv(this.addr,t)}function Hy(i,t){i.uniform4uiv(this.addr,t)}function Wy(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eh(Lm):a=Pm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Xy(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Um,r[a])}function $y(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Eh(Dm):a=Fm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function qy(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nm,r[a])}function Yy(i){switch(i){case 5126:return Ry;case 35664:return Iy;case 35665:return Py;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return ky;case 5125:return zy;case 36294:return Gy;case 36295:return Vy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return qy}}var Ld=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cy(e.type)}},Dd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},Nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function mm(i,t){i.seq.push(t),i.map[t.id]=t}function Zy(i,t,e){let n=i.name,s=n.length;for(Rd.lastIndex=0;;){let r=Rd.exec(n),a=Rd.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){mm(e,h===void 0?new Ld(o,i,t):new Dd(o,i,t));break}else{let v=e.map[o];v===void 0&&(v=new Nd(o),mm(e,v)),e=v}}}var pa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Zy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jy=37297,Ky=0;function jy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xm=new pe;function Qy(i){Ce._getMatrix(xm,Ce.workingColorSpace,i);let t=`mat3( ${xm.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Za:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _m(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jy(i.getShaderSource(t),o)}else return r}function tM(i,t){let e=Qy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[Ku]:"Linear",[ju]:"Reinhard",[Qu]:"Cineon",[td]:"ACESFilmic",[nd]:"AgX",[id]:"Neutral",[ed]:"Custom"};function nM(i,t){let e=eM[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mh=new X;function iM(){Ce.getLuminanceCoefficients(Mh);let i=Mh.x.toFixed(4),t=Mh.y.toFixed(4),e=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function rM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Io(i){return i!==""}function vm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ym(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(i){return i.replace(oM,lM)}function lM(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ud(e)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(i){return i.replace(cM,hM)}function hM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uM={[vo]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function dM(i){return uM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fM={[Fs]:"ENVMAP_MODE_REFRACTION"};function pM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mM={[Ju]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function gM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mM[i.combine]||"ENVMAP_BLENDING_NONE"}function xM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=dM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=pM(e),v=gM(e),x=sM(e),d=rM(r),g=s.createProgram(),S,u,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Io).join(`
`),S.length>0&&(S+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Io).join(`
`),u.length>0&&(u+=`
`)):(S=[Sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),u=[Sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?ve.tonemapping_pars_fragment:"",e.toneMapping!==$i?nM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,tM("linearToOutputTexel",e.outputColorSpace),iM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),a=Ud(a),a=vm(a,e),a=ym(a,e),o=Ud(o),o=vm(o,e),o=ym(o,e),a=Mm(a),o=Mm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,u=["#define varying in",e.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=m+S+a,R=m+u+o,A=gm(s,s.VERTEX_SHADER,E),N=gm(s,s.FRAGMENT_SHADER,R);s.attachShader(g,A),s.attachShader(g,N),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(U){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",Z=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(N)||"",j=P.trim(),ot=Z.trim(),nt=z.trim(),et=!0,xt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,N);else{let ct=_m(s,A,"vertex"),_t=_m(s,N,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+j+`
`+ct+`
`+_t)}else j!==""?he("WebGLProgram: Program Info Log:",j):(ot===""||nt==="")&&(xt=!1);xt&&(U.diagnostics={runnable:et,programLog:j,vertexShader:{log:ot,prefix:S},fragmentShader:{log:nt,prefix:u}})}s.deleteShader(A),s.deleteShader(N),_=new pa(s,g),M=aM(s,g)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(g,Jy)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ky++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=N,this}var _M=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Od(t),e.set(t,n)),n}},Od=class{constructor(t){this.id=_M++,this.code=t,this.usedTimes=0}};function vM(i){return i===Bs||i===Eo||i===Co}function yM(i,t,e,n,s,r){let a=new Qa,o=new Fd,c=new Set,h=[],f=new Map,v=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,H,U,P,Z){let z=U.fog,j=P.geometry,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,et=t.get(_.envMap||ot,nt),xt=x[_.type],ct=n.precision;_.precision!==null&&(ct=n.getMaxPrecision(_.precision),ct!==_.precision&&he("WebGLProgram.getParameters:",_.precision,"not supported, using",ct,"instead."));let _t=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ft=_t!==void 0?_t.length:0,Wt=0;j.morphAttributes.position!==void 0&&(Wt=1),j.morphAttributes.normal!==void 0&&(Wt=2),j.morphAttributes.color!==void 0&&(Wt=3);let It,lt,at,pt;if(xt){let Gt=Zi[xt];It=Gt.vertexShader,lt=Gt.fragmentShader}else{It=_.vertexShader,lt=_.fragmentShader;let Gt=o.getVertexShaderStage(_),oe=o.getFragmentShaderStage(_);o.update(_,Gt,oe),at=Gt.id,pt=oe.id}let At=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Lt=P.isInstancedMesh===!0,kt=P.isBatchedMesh===!0,qt=!!_.map,ge=!!_.matcap,ce=!!et,ae=ce&&et.isPMREMTexture===!0,Pe=!!_.aoMap,ye=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,on=!!_.displacementMap,Ve=!!_.emissiveMap,ln=!!_.metalnessMap,Sn=!!_.roughnessMap,Ln=_.anisotropy>0,V=_.clearcoat>0,Hn=_.diffuseRoughness>0,Ne=_.dispersion>0,Ue=_.retroreflectivity>0,Nt=_.iridescence>0,dn=_.sheen>0,ue=_.transmission>0,de=Ln&&!!_.anisotropyMap,L=V&&!!_.clearcoatMap,w=V&&!!_.clearcoatNormalMap,Q=V&&!!_.clearcoatRoughnessMap,Mt=Hn&&!!_.diffuseRoughnessMap,mt=Nt&&!!_.iridescenceMap,Dt=Nt&&!!_.iridescenceThicknessMap,Ot=dn&&!!_.sheenColorMap,ft=dn&&!!_.sheenRoughnessMap,ut=!!_.specularMap,Et=!!_.specularColorMap,Zt=!!_.specularIntensityMap,F=ue&&!!_.transmissionMap,ht=ue&&!!_.thicknessMap,bt=!!_.gradientMap,Ct=!!_.alphaMap,Tt=_.alphaTest>0,Bt=!!_.alphaHash,le=!!_.extensions,St=$i;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(St=i.toneMapping);let me=ae?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,te={shaderID:xt,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:lt,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ct,batching:kt,batchingColor:kt&&P._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&P.instanceColor!==null,instancingMorph:Lt&&P.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:ge,envMap:ce,envMapMode:ce&&et.mapping,envMapPMREM:ae,envMapMaxLod:ae?me.length-1:null,envMapSize:ae?me[0].width:null,aoMap:Pe,lightMap:ye,bumpMap:Oe,normalMap:we,displacementMap:on,emissiveMap:Ve,normalMapObjectSpace:we&&_.normalMapType===zp,normalMapTangentSpace:we&&_.normalMapType===dd,packedNormalMap:we&&_.normalMapType===dd&&vM(_.normalMap.format),metalnessMap:ln,roughnessMap:Sn,anisotropy:Ln,anisotropyMap:de,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:Hn,diffuseRoughnessMap:Mt,dispersion:Ne,retroreflection:Ue,iridescence:Nt,iridescenceMap:mt,iridescenceThicknessMap:Dt,sheen:dn,sheenColorMap:Ot,sheenRoughnessMap:ft,specularMap:ut,specularColorMap:Et,specularIntensityMap:Zt,transmission:ue,transmissionMap:F,thicknessMap:ht,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ca&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Tt,alphaHash:Bt,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:Pe&&d(_.aoMap.channel),lightMapUv:ye&&d(_.lightMap.channel),bumpMapUv:Oe&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:on&&d(_.displacementMap.channel),emissiveMapUv:Ve&&d(_.emissiveMap.channel),metalnessMapUv:ln&&d(_.metalnessMap.channel),roughnessMapUv:Sn&&d(_.roughnessMap.channel),anisotropyMapUv:de&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&d(_.sheenRoughnessMap.channel),specularMapUv:ut&&d(_.specularMap.channel),specularColorMapUv:Et&&d(_.specularColorMap.channel),specularIntensityMapUv:Zt&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:ht&&d(_.thicknessMap.channel),alphaMapUv:Ct&&d(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(we||Ln),vertexNormals:!!j.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!j.attributes.uv&&(qt||Ct),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||j.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:vt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Ce.getTransfer(_.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(_.emissiveMap.colorSpace)===Ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gn,flipSided:_.side===Yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function S(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)M.push(H),M.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(u(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function u(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){let M=x[_.type],H;if(M){let U=Zi[M];H=im.clone(U.uniforms)}else H=_.uniforms;return H}function R(_,M){let H=f.get(M);return H!==void 0?++H.usedTimes:(H=new xM(i,M,_,s),h.push(H),f.set(M,H)),H}function A(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),f.delete(_.cacheKey),_.destroy()}}function N(_){o.remove(_)}function I(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:E,acquireProgram:R,releaseProgram:A,releaseShaderCache:N,programs:h,dispose:I}}function MM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function SM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(x){let d=0;return x.isInstancedMesh&&(d+=2),x.isSkinnedMesh&&(d+=1),d}function o(x,d,g,S,u,m){let E=i[t];return E===void 0?(E={id:x.id,object:x,geometry:d,material:g,materialVariant:a(x),groupOrder:S,renderOrder:x.renderOrder,z:u,group:m},i[t]=E):(E.id=x.id,E.object=x,E.geometry=d,E.material=g,E.materialVariant=a(x),E.groupOrder=S,E.renderOrder=x.renderOrder,E.z=u,E.group=m),t++,E}function c(x,d,g,S,u,m,E){E.reversedDepth===!0&&(u=-u);let R=o(x,d,g,S,u,m);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):e.push(R)}function h(x,d,g,S,u,m){let E=o(x,d,g,S,u,m);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):e.unshift(E)}function f(x,d){e.length>1&&e.sort(x||SM),n.length>1&&n.sort(d||bm),s.length>1&&s.sort(d||bm)}function v(){for(let x=t,d=i.length;x<d;x++){let g=i[x];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:v,sort:f}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wm,i.set(n,[a])):s>=r.length?(a=new wm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Re};break;case"SpotLight":e={position:new X,direction:new X,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":e={color:new Re,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var AM=0;function EM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function CM(i){let t=new wM,e=TM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new nn,a=new nn;function o(h){let f=0,v=0,x=0,d=0,g=0,S=0,u=0,m=0,E=0,R=0,A=0,N=0,I=0,_=0,M=0,H=0;h.sort(EM);for(let P=0,Z=h.length;P<Z;P++){let z=h[P],j=z.color,ot=z.intensity,nt=z.distance,et=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Bs?et=z.shadow.map.texture:et=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=j.r*ot,v+=j.g*ot,x+=j.b*ot;else if(z.isSunLight){let xt=t.get(z);if(xt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ct=z.shadow,_t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[g]=_t,n.sunShadowMap[g]=et;let Ft=ct.getViewportCount();for(let Wt=0;Wt<Ft;Wt++)n.sunShadowMatrix[S+Wt]=ct.getMatrix(Wt),n.sunShadowCascade[S+Wt]=ct._cascadeData[Wt];S+=Ft,g++}n.sun[d]=xt,d++}else if(z.isDirectionalLight){let xt=t.get(z);if(xt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ct=z.shadow,_t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize=ct.mapSize,n.directionalShadow[u]=_t,n.directionalShadowMap[u]=et,n.directionalShadowMatrix[u]=z.shadow.matrix,N++}n.directional[u]=xt,u++}else if(z.isSpotLight){let xt=t.get(z);xt.position.setFromMatrixPosition(z.matrixWorld),xt.color.copy(j).multiplyScalar(ot),xt.distance=nt,xt.coneCos=Math.cos(z.angle),xt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),xt.decay=z.decay,n.spot[E]=xt;let ct=z.shadow;if(z.map&&(n.spotLightMap[M]=z.map,M++,ct.updateMatrices(z),z.castShadow&&H++),n.spotLightMatrix[E]=ct.matrix,z.castShadow){let _t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize=ct.mapSize,n.spotShadow[E]=_t,n.spotShadowMap[E]=et,_++}E++}else if(z.isRectAreaLight){let xt=t.get(z);xt.color.copy(j).multiplyScalar(ot),xt.halfWidth.set(z.width*.5,0,0),xt.halfHeight.set(0,z.height*.5,0),n.rectArea[R]=xt,R++}else if(z.isPointLight){let xt=t.get(z);if(xt.color.copy(z.color).multiplyScalar(z.intensity),xt.distance=z.distance,xt.decay=z.decay,z.castShadow){let ct=z.shadow,_t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize=ct.mapSize,_t.shadowCameraNear=ct.camera.near,_t.shadowCameraFar=ct.camera.far,n.pointShadow[m]=_t,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=z.shadow.matrix,I++}n.point[m]=xt,m++}else if(z.isHemisphereLight){let xt=t.get(z);xt.skyColor.copy(z.color).multiplyScalar(ot),xt.groundColor.copy(z.groundColor).multiplyScalar(ot),n.hemi[A]=xt,A++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=x;let U=n.hash;(U.sunLength!==d||U.directionalLength!==u||U.pointLength!==m||U.spotLength!==E||U.rectAreaLength!==R||U.hemiLength!==A||U.numSunShadows!==g||U.numDirectionalShadows!==N||U.numPointShadows!==I||U.numSpotShadows!==_||U.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=u,n.spot.length=E,n.rectArea.length=R,n.point.length=m,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-H,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=H,U.sunLength=d,U.directionalLength=u,U.pointLength=m,U.spotLength=E,U.rectAreaLength=R,U.hemiLength=A,U.numSunShadows=g,U.numDirectionalShadows=N,U.numPointShadows=I,U.numSpotShadows=_,U.numSpotMaps=M,n.version=AM++)}function c(h,f){let v=0,x=0,d=0,g=0,S=0,u=0,m=f.matrixWorldInverse;for(let E=0,R=h.length;E<R;E++){let A=h[E];if(A.isSunLight){let N=n.sun[v];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(m),v++}else if(A.isDirectionalLight){let N=n.directional[x];N.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),x++}else if(A.isSpotLight){let N=n.spot[g];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let N=n.rectArea[S];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let N=n.hemi[u];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(m),u++}}}return{setup:o,setupView:c,state:n}}function Tm(i){let t=new CM(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function o(v){n.push(v)}function c(){t.setup(e),s.sort((v,x)=>v.priority-x.priority||v.id-x.id)}function h(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function RM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tm(i),t.set(s,[o])):r>=a.length?(o=new Tm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var IM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,LM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],DM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Am=new nn,Ro=new X,Id=new X;function NM(i,t,e){let n=new ur,s=new Kt,r=new Kt,a=new $e,o=new yc,c=new Mc,h={},f=e.maxTextureSize,v={[Us]:Yn,[Yn]:Us,[Gn]:Gn},x=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:IM,fragmentShader:PM}),d=x.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ai(g,x),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let m=this.type;this.render=function(I,_,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||I.length===0)return;this.type===vp&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo);let H=i.getRenderTarget(),U=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(mr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ot=>ot.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ot=I.length;j<ot;j++){let nt=I[j],et=nt.shadow;if(et===void 0){he("WebGLShadowMap:",nt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let xt=et.getFrameExtents();s.multiply(xt),r.copy(et.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/xt.x),s.x=r.x*xt.x,et.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/xt.y),s.y=r.y*xt.y,et.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(et.camera._reversedDepth=ct,et.map===null||z===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===la){if(nt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new zn(s.x,s.y,{format:Bs,type:ui,minFilter:En,magFilter:En,generateMipmaps:!1}),et.map.texture.name=nt.name+".shadowMap",et.map.depthTexture=new ds(s.x,s.y,Ti),et.map.depthTexture.name=nt.name+".shadowMapDepth",et.map.depthTexture.format=Vi,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=sn,et.map.depthTexture.magFilter=sn}else nt.isPointLight?(et.map=new Po(s.x),et.map.depthTexture=new ro(s.x,Di)):(et.map=new zn(s.x,s.y),et.map.depthTexture=new ds(s.x,s.y,Di)),et.map.depthTexture.name=nt.name+".shadowMap",et.map.depthTexture.format=Vi,this.type===vo?(et.map.depthTexture.compareFunction=ct?pd:fd,et.map.depthTexture.minFilter=En,et.map.depthTexture.magFilter=En):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=sn,et.map.depthTexture.magFilter=sn);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==s.x||et.map.height!==s.y)&&et.map.setSize(s.x,s.y);let _t=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();nt.isPointLight!==!0&&et.updateMatrices(nt,M);let Ft=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:M.layers;for(let Wt=0;Wt<_t;Wt++){let It=et.getCamera(Wt);if(nt.isPointLight){let lt=et.camera,at=et.matrix,pt=nt.distance||lt.far;pt!==lt.far&&(lt.far=pt,lt.updateProjectionMatrix()),Ro.setFromMatrixPosition(nt.matrixWorld),lt.position.copy(Ro),Id.copy(lt.position),Id.add(LM[Wt]),lt.up.copy(DM[Wt]),lt.lookAt(Id),lt.updateMatrixWorld(),at.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Am.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(Am,lt.coordinateSystem,lt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)i.setRenderTarget(et.map,Wt),i.clear();else{Wt===0&&(i.setRenderTarget(et.map),i.clear());let lt=et.getViewport(Wt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),Z.viewport(a)}n=et.getFrustum(Wt),A(_,M,It,nt,Ft,this.type)}et.isPointLightShadow!==!0&&this.type===la&&E(et,M),et.needsUpdate=!1}m=this.type,u.needsUpdate=!1,i.setRenderTarget(H,U,P)};function E(I,_){let M=t.update(S);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null?I.mapPass=new zn(s.x,s.y,{format:Bs,type:ui}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),x.uniforms.shadow_pass.value=I.map.depthTexture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(_,null,M,x,S,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(_,null,M,d,S,null)}function R(I,_,M,H){let U=null,P=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)U=P;else if(U=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Z=U.uuid,z=_.uuid,j=h[Z];j===void 0&&(j={},h[Z]=j);let ot=j[z];ot===void 0&&(ot=U.clone(),j[z]=ot,_.addEventListener("dispose",N)),U=ot}if(U.visible=_.visible,U.wireframe=_.wireframe,H===la?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:v[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=M}return U}function A(I,_,M,H,U,P){if(I.visible===!1)return;if(I.layers.test(U)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&P===la)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);let j=t.update(I),ot=I.material;if(Array.isArray(ot)){let nt=j.groups;for(let et=0,xt=nt.length;et<xt;et++){let ct=nt[et],_t=ot[ct.materialIndex];if(_t&&_t.visible){let Ft=R(I,_t,H,P);I.onBeforeShadow(i,I,_,M,j,Ft,ct),i.renderBufferDirect(M,null,j,Ft,I,ct),I.onAfterShadow(i,I,_,M,j,Ft,ct)}}}else if(ot.visible){let nt=R(I,ot,H,P);I.onBeforeShadow(i,I,_,M,j,nt,null),i.renderBufferDirect(M,null,j,nt,I,null),I.onAfterShadow(i,I,_,M,j,nt,null)}}let z=I.children;for(let j=0,ot=z.length;j<ot;j++)A(z[j],_,M,H,U,P)}function N(I){I.target.removeEventListener("dispose",N);for(let M in h){let H=h[M],U=I.target.uuid;U in H&&(H[U].dispose(),delete H[U])}}}function UM(i,t){function e(){let F=!1,ht=new $e,bt=null,Ct=new $e(0,0,0,0);return{setMask:function(Tt){bt!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),bt=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,Bt,le,St,me){me===!0&&(Tt*=St,Bt*=St,le*=St),ht.set(Tt,Bt,le,St),Ct.equals(ht)===!1&&(i.clearColor(Tt,Bt,le,St),Ct.copy(ht))},reset:function(){F=!1,bt=null,Ct.set(-1,0,0,0)}}}function n(){let F=!1,ht=!1,bt=null,Ct=null,Tt=null;return{setReversed:function(Bt){if(ht!==Bt){let le=t.get("EXT_clip_control");Bt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ht=Bt;let St=Tt;Tt=null,this.setClear(St)}},getReversed:function(){return ht},setTest:function(Bt){Bt?vt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Bt){bt!==Bt&&!F&&(i.depthMask(Bt),bt=Bt)},setFunc:function(Bt){if(ht&&(Bt=Kp[Bt]),Ct!==Bt){switch(Bt){case Yl:i.depthFunc(i.NEVER);break;case Zl:i.depthFunc(i.ALWAYS);break;case Jl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case jl:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Bt}},setLocked:function(Bt){F=Bt},setClear:function(Bt){Tt!==Bt&&(Tt=Bt,ht&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){F=!1,bt=null,Ct=null,Tt=null,ht=!1}}}function s(){let F=!1,ht=null,bt=null,Ct=null,Tt=null,Bt=null,le=null,St=null,me=null;return{setTest:function(te){F||(te?vt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(te){ht!==te&&!F&&(i.stencilMask(te),ht=te)},setFunc:function(te,Gt,oe){(bt!==te||Ct!==Gt||Tt!==oe)&&(i.stencilFunc(te,Gt,oe),bt=te,Ct=Gt,Tt=oe)},setOp:function(te,Gt,oe){(Bt!==te||le!==Gt||St!==oe)&&(i.stencilOp(te,Gt,oe),Bt=te,le=Gt,St=oe)},setLocked:function(te){F=te},setClear:function(te){me!==te&&(i.clearStencil(te),me=te)},reset:function(){F=!1,ht=null,bt=null,Ct=null,Tt=null,Bt=null,le=null,St=null,me=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,f={},v={},x={},d=new WeakMap,g=[],S=null,u=!1,m=null,E=null,R=null,A=null,N=null,I=null,_=null,M=new Re(0,0,0),H=0,U=!1,P=null,Z=null,z=null,j=null,ot=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,xt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),et=xt>=1):ct.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),et=xt>=2);let _t=null,Ft={},Wt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),lt=new $e().fromArray(Wt),at=new $e().fromArray(It);function pt(F,ht,bt,Ct){let Tt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(F,Bt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<bt;le++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ht+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Bt}let At={};At[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Zr),we(!1),on(Xu),vt(i.CULL_FACE),ye(mr);function vt(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Lt(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function kt(F,ht){return F===i.FRAMEBUFFER?x[i.DRAW_FRAMEBUFFER]===ht&&x[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),x[i.DRAW_FRAMEBUFFER]=ht,x[i.READ_FRAMEBUFFER]=ht,!0):x[F]===ht?!1:(i.bindFramebuffer(F,ht),x[F]=ht,!0)}function qt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),x[F]||null}function ge(F,ht){let bt=g,Ct=!1;if(F){bt=d.get(ht),bt===void 0&&(bt=[],d.set(ht,bt));let Tt=F.textures;if(bt.length!==Tt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,le=Tt.length;Bt<le;Bt++)bt[Bt]=i.COLOR_ATTACHMENT0+Bt;bt.length=Tt.length,Ct=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(bt)}function ce(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let ae={[gr]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};ae[Sp]=i.MIN,ae[bp]=i.MAX;let Pe={[wp]:i.ZERO,[yo]:i.ONE,[Tp]:i.SRC_COLOR,[Zu]:i.SRC_ALPHA,[Pp]:i.SRC_ALPHA_SATURATE,[Rp]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Np]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(F,ht,bt,Ct,Tt,Bt,le,St,me,te){if(F===mr){u===!0&&(Lt(i.BLEND),u=!1);return}if(u===!1&&(vt(i.BLEND),u=!0),F!==Uc){if(F!==m||te!==U){if((E!==gr||N!==gr)&&(i.blendEquation(i.FUNC_ADD),E=gr,N=gr),te)switch(F){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.ONE,i.ONE);break;case qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",F);break}else switch(F){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",F);break}R=null,A=null,I=null,_=null,M.set(0,0,0),H=0,m=F,U=te}return}Tt=Tt||ht,Bt=Bt||bt,le=le||Ct,(ht!==E||Tt!==N)&&(i.blendEquationSeparate(ae[ht],ae[Tt]),E=ht,N=Tt),(bt!==R||Ct!==A||Bt!==I||le!==_)&&(i.blendFuncSeparate(Pe[bt],Pe[Ct],Pe[Bt],Pe[le]),R=bt,A=Ct,I=Bt,_=le),(St.equals(M)===!1||me!==H)&&(i.blendColor(St.r,St.g,St.b,me),M.copy(St),H=me),m=F,U=!1}function Oe(F,ht){F.side===Gn?Lt(i.CULL_FACE):vt(i.CULL_FACE);let bt=F.side===Yn;ht&&(bt=!bt),we(bt),F.blending===ca&&F.transparent===!1?ye(mr):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ct=F.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ln(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function on(F){F!==xp?(vt(i.CULL_FACE),F!==Z&&(F===Xu?i.cullFace(i.BACK):F===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),Z=F}function Ve(F){F!==z&&(et&&i.lineWidth(F),z=F)}function ln(F,ht,bt){F?(vt(i.POLYGON_OFFSET_FILL),(j!==ht||ot!==bt)&&(j=ht,ot=bt,a.getReversed()&&(ht=-ht,bt=-bt),i.polygonOffset(ht,bt))):Lt(i.POLYGON_OFFSET_FILL)}function Sn(F){F?vt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Ln(F){F===void 0&&(F=i.TEXTURE0+nt-1),_t!==F&&(i.activeTexture(F),_t=F)}function V(F,ht,bt){bt===void 0&&(_t===null?bt=i.TEXTURE0+nt-1:bt=_t);let Ct=Ft[bt];Ct===void 0&&(Ct={type:void 0,texture:void 0},Ft[bt]=Ct),(Ct.type!==F||Ct.texture!==ht)&&(_t!==bt&&(i.activeTexture(bt),_t=bt),i.bindTexture(F,ht||At[F]),Ct.type=F,Ct.texture=ht)}function Hn(){let F=Ft[_t];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function dn(){try{i.texSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function L(){try{i.texStorage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Q(){try{i.texImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function Mt(){try{i.texImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function mt(F){return v[F]!==void 0?v[F]:i.getParameter(F)}function Dt(F,ht){v[F]!==ht&&(i.pixelStorei(F,ht),v[F]=ht)}function Ot(F){lt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),lt.copy(F))}function ft(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function ut(F,ht){let bt=h.get(ht);bt===void 0&&(bt=new WeakMap,h.set(ht,bt));let Ct=bt.get(F);Ct===void 0&&(Ct=i.getUniformBlockIndex(ht,F.name),i.uniformBlockBinding(ht,Ct,Ct),bt.set(F,Ct))}function Et(F,ht,bt){let Tt=h.get(ht).get(F);c[Tt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,bt),c[Tt]=bt)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},_t=null,Ft={},x={},c={},d=new WeakMap,g=[],S=null,u=!1,m=null,E=null,R=null,A=null,N=null,I=null,_=null,M=new Re(0,0,0),H=0,U=!1,P=null,Z=null,z=null,j=null,ot=null,lt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Lt,bindFramebuffer:kt,getBoundFramebuffer:qt,drawBuffers:ge,useProgram:ce,setBlending:ye,setMaterial:Oe,setFlipSided:we,setCullFace:on,setLineWidth:Ve,setPolygonOffset:ln,setScissorTest:Sn,activeTexture:Ln,bindTexture:V,unbindTexture:Hn,compressedTexImage2D:Ne,compressedTexImage3D:Ue,texImage2D:Q,texImage3D:Mt,pixelStorei:Dt,getParameter:mt,updateUBOMapping:ut,uniformBlockBinding:Et,texStorage2D:L,texStorage3D:w,texSubImage2D:Nt,texSubImage3D:dn,compressedTexSubImage2D:ue,compressedTexSubImage3D:de,scissor:Ot,viewport:ft,reset:Zt}}function FM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,f=new WeakMap,v=new Set,x,d=new WeakMap,g=new Set,S=new FinalizationRegistry(L=>g.delete(L)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return u?new OffscreenCanvas(L,w):Ka("canvas")}function E(L,w,Q){let Mt=1,mt=de(L);if((mt.width>Q||mt.height>Q)&&(Mt=Q/Math.max(mt.width,mt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Dt=Math.floor(Mt*mt.width),Ot=Math.floor(Mt*mt.height);x===void 0&&(x=m(Dt,Ot));let ft=w?m(Dt,Ot):x;return ft.width=Dt,ft.height=Ot,ft.getContext("2d").drawImage(L,0,0,Dt,Ot),he("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Dt+"x"+Ot+")."),ft}else return"data"in L&&he("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function R(L){return L.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function A(L){i.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(L,w,Q,Mt,mt,Dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;Mt&&(Ot=t.get("EXT_texture_norm16"),Ot||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=w;if(w===i.RED&&(Q===i.FLOAT&&(ft=i.R32F),Q===i.HALF_FLOAT&&(ft=i.R16F),Q===i.UNSIGNED_BYTE&&(ft=i.R8),Q===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.R16_EXT),Q===i.SHORT&&Ot&&(ft=Ot.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.R8UI),Q===i.UNSIGNED_SHORT&&(ft=i.R16UI),Q===i.UNSIGNED_INT&&(ft=i.R32UI),Q===i.BYTE&&(ft=i.R8I),Q===i.SHORT&&(ft=i.R16I),Q===i.INT&&(ft=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(ft=i.RG32F),Q===i.HALF_FLOAT&&(ft=i.RG16F),Q===i.UNSIGNED_BYTE&&(ft=i.RG8),Q===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.RG16_EXT),Q===i.SHORT&&Ot&&(ft=Ot.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ft=i.RG16UI),Q===i.UNSIGNED_INT&&(ft=i.RG32UI),Q===i.BYTE&&(ft=i.RG8I),Q===i.SHORT&&(ft=i.RG16I),Q===i.INT&&(ft=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),Q===i.UNSIGNED_INT&&(ft=i.RGB32UI),Q===i.BYTE&&(ft=i.RGB8I),Q===i.SHORT&&(ft=i.RGB16I),Q===i.INT&&(ft=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ft=i.RGBA32UI),Q===i.BYTE&&(ft=i.RGBA8I),Q===i.SHORT&&(ft=i.RGBA16I),Q===i.INT&&(ft=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGB16_EXT),Q===i.SHORT&&Ot&&(ft=Ot.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),w===i.RGBA){let ut=Dt?Za:Ce.getTransfer(mt);Q===i.FLOAT&&(ft=i.RGBA32F),Q===i.HALF_FLOAT&&(ft=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ft=ut===Ge?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGBA16_EXT),Q===i.SHORT&&Ot&&(ft=Ot.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(L,w){let Q;return L?w===null||w===Di||w===xr?Q=i.DEPTH24_STENCIL8:w===Ti?Q=i.DEPTH32F_STENCIL8:w===ua&&(Q=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===xr?Q=i.DEPTH_COMPONENT24:w===Ti?Q=i.DEPTH_COMPONENT32F:w===ua&&(Q=i.DEPTH_COMPONENT16),Q}function M(L,w){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function H(L){let w=new WeakRef(L);n.get(L).__ref=w,g.add(w),S.register(L,w,w)}function U(L){let w=n.get(L).__ref;w!==void 0&&(g.delete(w),S.unregister(w))}function P(L){z(L.target)}function Z(L){j(L.target)}function z(L){L.removeEventListener("dispose",P),U(L),nt(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&v.delete(L)}function j(L){L.removeEventListener("dispose",Z),U(L),xt(L)}function ot(){for(let L of g){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?j(w):z(w))}g.clear(),v.clear()}function nt(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Q=L.source,Mt=d.get(Q);if(Mt){let mt=Mt[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&et(L),Object.keys(Mt).length===0&&d.delete(Q)}n.remove(L)}function et(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let Q=L.source,Mt=d.get(Q);delete Mt[w.__cacheKey],a.memory.textures--}function xt(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&z(Q),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(w.__webglFramebuffer[mt]))for(let Dt=0;Dt<w.__webglFramebuffer[mt].length;Dt++)i.deleteFramebuffer(w.__webglFramebuffer[mt][Dt]);else i.deleteFramebuffer(w.__webglFramebuffer[mt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[mt])}else{if(Array.isArray(w.__webglFramebuffer))for(let mt=0;mt<w.__webglFramebuffer.length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[mt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let mt=0;mt<w.__webglColorRenderbuffer.length;mt++)w.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[mt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Mt=L.textures;for(let mt=0,Dt=Mt.length;mt<Dt;mt++){let Ot=n.get(Mt[mt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(Mt[mt])}n.remove(L)}let ct=0;function _t(){ct=0}function Ft(){return ct}function Wt(L){ct=L}function It(){let L=ct;return L>=s.maxTextures&&he("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,L}function lt(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function at(L,w){let Q=n.get(L);if(L.isVideoTexture&&dn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let Mt=L.image;if(Mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Q,L,w);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function pt(L,w){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){ye(Q,L,w);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function At(L,w){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){ye(Q,L,w);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function vt(L,w){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){Oe(Q,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let Lt={[tc]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},kt={[sn]:i.NEAREST,[Fc]:i.NEAREST_MIPMAP_NEAREST,[rd]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Bp]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},qt={[Vp]:i.NEVER,[md]:i.ALWAYS,[Hp]:i.LESS,[fd]:i.LEQUAL,[Wp]:i.EQUAL,[pd]:i.GEQUAL,[Xp]:i.GREATER,[$p]:i.NOTEQUAL};function ge(L,w){let Q=w.magFilter,Mt=w.minFilter;if(w.type===Ti&&w.format!==Vi&&w.format!==qi&&t.has("OES_texture_float_linear")===!1&&((Q!==sn||Mt!==sn&&Mt!==Fc)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=sn,Mt=Mt!==sn&&Mt!==En&&w.mipmaps.length>0?Fc:sn),i.texParameteri(L,i.TEXTURE_WRAP_S,Lt[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Lt[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Lt[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,kt[Q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,kt[Mt]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==rd&&w.minFilter!==ps||w.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(L,w){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",P),H(w));let Mt=w.source,mt=d.get(Mt);mt===void 0&&(mt={},d.set(Mt,mt));let Dt=lt(w);if(Dt!==L.__cacheKey){mt[Dt]===void 0&&(mt[Dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),mt[Dt].usedTimes++;let Ot=mt[L.__cacheKey];Ot!==void 0&&(mt[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&et(w)),L.__cacheKey=Dt,L.__webglTexture=mt[Dt].texture}return Q}function ae(L,w,Q){return Math.floor(Math.floor(L/Q)/w)}function Pe(L,w,Q,Mt){let Dt=L.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,Mt,w.data);else{Dt.sort((Zt,F)=>Zt.start-F.start);let Ot=0;for(let Zt=1;Zt<Dt.length;Zt++){let F=Dt[Ot],ht=Dt[Zt],bt=F.start+F.count,Ct=ae(ht.start,w.width,4),Tt=ae(F.start,w.width,4);ht.start<=bt+1&&Ct===Tt&&ae(ht.start+ht.count-1,w.width,4)===Ct?F.count=Math.max(F.count,ht.start+ht.count-F.start):(++Ot,Dt[Ot]=ht)}Dt.length=Ot+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Zt=0,F=Dt.length;Zt<F;Zt++){let ht=Dt[Zt],bt=Math.floor(ht.start/4),Ct=Math.ceil(ht.count/4),Tt=bt%w.width,Bt=Math.floor(bt/w.width),le=Ct,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Bt,le,St,Q,Mt,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function ye(L,w,Q){let Mt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Mt=i.TEXTURE_3D);let mt=ce(L,w),Dt=w.source;e.bindTexture(Mt,L.__webglTexture,i.TEXTURE0+Q);let Ot=n.get(Dt);if(Dt.version!==Ot.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let St=Ce.getPrimaries(Ce.workingColorSpace),me=w.colorSpace===Ni?null:Ce.getPrimaries(w.colorSpace),te=w.colorSpace===Ni||St===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ut=E(w.image,!1,s.maxTextureSize);ut=ue(w,ut);let Et=r.convert(w.format,w.colorSpace),Zt=r.convert(w.type),F=I(w.internalFormat,Et,Zt,w.normalized,w.colorSpace,w.isVideoTexture);ge(Mt,w);let ht,bt=w.mipmaps,Ct=w.isVideoTexture!==!0,Tt=Ot.__version===void 0||mt===!0,Bt=Dt.dataReady,le=M(w,ut);if(w.isDepthTexture)F=_(w.format===qi,w.type),Tt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,F,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,F,ut.width,ut.height,0,Et,Zt,null));else if(w.isDataTexture)if(bt.length>0){Ct&&Tt&&e.texStorage2D(i.TEXTURE_2D,le,F,bt[0].width,bt[0].height);for(let St=0,me=bt.length;St<me;St++)ht=bt[St],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ht.width,ht.height,Et,Zt,ht.data):e.texImage2D(i.TEXTURE_2D,St,F,ht.width,ht.height,0,Et,Zt,ht.data);w.generateMipmaps=!1}else Ct?(Tt&&e.texStorage2D(i.TEXTURE_2D,le,F,ut.width,ut.height),Bt&&Pe(w,ut,Et,Zt)):e.texImage2D(i.TEXTURE_2D,0,F,ut.width,ut.height,0,Et,Zt,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ct&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,F,bt[0].width,bt[0].height,ut.depth);for(let St=0,me=bt.length;St<me;St++)if(ht=bt[St],w.format!==di)if(Et!==null)if(Ct){if(Bt)if(w.layerUpdates.size>0){let te=bd(ht.width,ht.height,w.format,w.type);for(let Gt of w.layerUpdates){let oe=ht.data.subarray(Gt*te/ht.data.BYTES_PER_ELEMENT,(Gt+1)*te/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Gt,ht.width,ht.height,1,Et,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ht.width,ht.height,ut.depth,Et,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,F,ht.width,ht.height,ut.depth,0,ht.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ht.width,ht.height,ut.depth,Et,Zt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,F,ht.width,ht.height,ut.depth,0,Et,Zt,ht.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ct&&Tt&&e.texStorage2D(i.TEXTURE_2D,le,F,bt[0].width,bt[0].height);for(let St=0,me=bt.length;St<me;St++)ht=bt[St],w.format!==di?Et!==null?Ct?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,ht.width,ht.height,Et,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,St,F,ht.width,ht.height,0,ht.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ht.width,ht.height,Et,Zt,ht.data):e.texImage2D(i.TEXTURE_2D,St,F,ht.width,ht.height,0,Et,Zt,ht.data)}else if(w.isDataArrayTexture)if(Ct){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,F,ut.width,ut.height,ut.depth),Bt)if(w.layerUpdates.size>0){let St=bd(ut.width,ut.height,w.format,w.type);for(let me of w.layerUpdates){let te=ut.data.subarray(me*St/ut.data.BYTES_PER_ELEMENT,(me+1)*St/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,ut.width,ut.height,1,Et,Zt,te)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Et,Zt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ut.width,ut.height,ut.depth,0,Et,Zt,ut.data);else if(w.isData3DTexture)Ct?(Tt&&e.texStorage3D(i.TEXTURE_3D,le,F,ut.width,ut.height,ut.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Et,Zt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,F,ut.width,ut.height,ut.depth,0,Et,Zt,ut.data);else if(w.isFramebufferTexture){if(Tt)if(Ct)e.texStorage2D(i.TEXTURE_2D,le,F,ut.width,ut.height);else{let St=ut.width,me=ut.height;for(let te=0;te<le;te++)e.texImage2D(i.TEXTURE_2D,te,F,St,me,0,Et,Zt,null),St>>=1,me>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let St=i.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==St){St.appendChild(ut),v.add(w),St.onpaint=oe=>{let Me=oe.changedElements;for(let Jn of v)Me.includes(Jn.image)&&(Jn.needsUpdate=!0)},St.requestPaint();return}let me;try{me=St.getElementImageDefaultSize(ut)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;St.requestPaint();return}let te=Math.ceil(me.width),Gt=Math.ceil(me.height);if(te===0||Gt===0)return;(Tt||L.__width!==te||L.__height!==Gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,te,Gt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=te,L.__height=Gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:te,height:Gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Ct&&Tt){let St=de(bt[0]);e.texStorage2D(i.TEXTURE_2D,le,F,St.width,St.height)}for(let St=0,me=bt.length;St<me;St++)ht=bt[St],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Et,Zt,ht):e.texImage2D(i.TEXTURE_2D,St,F,Et,Zt,ht);w.generateMipmaps=!1}else if(Ct){if(Tt){let St=de(ut);e.texStorage2D(i.TEXTURE_2D,le,F,St.width,St.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Zt,ut)}else e.texImage2D(i.TEXTURE_2D,0,F,Et,Zt,ut);R(w)&&w.mipmapsAutoUpdate===!0&&A(Mt),Ot.__version=Dt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Oe(L,w,Q){if(w.image.length!==6)return;let Mt=ce(L,w),mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let Dt=n.get(mt);if(mt.version!==Dt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+Q);let Ot=Ce.getPrimaries(Ce.workingColorSpace),ft=w.colorSpace===Ni?null:Ce.getPrimaries(w.colorSpace),ut=w.colorSpace===Ni||Ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Et=w.isCompressedTexture||w.image[0].isCompressedTexture,Zt=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Gt=0;Gt<6;Gt++)!Et&&!Zt?F[Gt]=E(w.image[Gt],!0,s.maxCubemapSize):F[Gt]=Zt?w.image[Gt].image:w.image[Gt],F[Gt]=ue(w,F[Gt]);let ht=F[0],bt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),Tt=I(w.internalFormat,bt,Ct,w.normalized,w.colorSpace),Bt=w.isVideoTexture!==!0,le=Dt.__version===void 0||Mt===!0,St=mt.dataReady,me=M(w,ht);ge(i.TEXTURE_CUBE_MAP,w);let te;if(w.isDepthTexture){if(Tt=_(w.format===qi,w.type),le)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,ht.width,ht.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Tt,ht.width,ht.height,0,bt,Ct,null)}else if(Et){Bt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,Tt,ht.width,ht.height);for(let Gt=0;Gt<6;Gt++){te=F[Gt].mipmaps;for(let oe=0;oe<te.length;oe++){let Me=te[oe];w.format!==di?bt!==null?Bt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe,0,0,Me.width,Me.height,bt,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe,Tt,Me.width,Me.height,0,Me.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe,0,0,Me.width,Me.height,bt,Ct,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe,Tt,Me.width,Me.height,0,bt,Ct,Me.data)}}}else{if(te=w.mipmaps,Bt&&le){te.length>0&&me++;let Gt=de(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,me,Tt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Zt){Bt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,F[Gt].width,F[Gt].height,bt,Ct,F[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Tt,F[Gt].width,F[Gt].height,0,bt,Ct,F[Gt].data);for(let oe=0;oe<te.length;oe++){let Jn=te[oe].image[Gt].image;Bt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe+1,0,0,Jn.width,Jn.height,bt,Ct,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe+1,Tt,Jn.width,Jn.height,0,bt,Ct,Jn.data)}}else{Bt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,bt,Ct,F[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Tt,bt,Ct,F[Gt]);for(let oe=0;oe<te.length;oe++){let Me=te[oe];Bt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe+1,0,0,bt,Ct,Me.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,oe+1,Tt,bt,Ct,Me.image[Gt])}}}R(w)&&w.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Dt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function we(L,w,Q,Mt,mt,Dt){let Ot=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),ut=I(Q.internalFormat,Ot,ft,Q.normalized,Q.colorSpace),Et=n.get(w),Zt=n.get(Q);if(Zt.__renderTarget=w,!Et.__hasExternalTextures){let F=Math.max(1,w.width>>Dt),ht=Math.max(1,w.height>>Dt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Dt,ut,F,ht,w.depth,0,Ot,ft,null):e.texImage2D(mt,Dt,ut,F,ht,0,Ot,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,mt,Zt.__webglTexture,0,Ue(w)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,mt,Zt.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(L,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let Mt=w.depthTexture,mt=Mt&&Mt.isDepthTexture?Mt.type:null,Dt=_(w.stencilBuffer,mt),Ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(w),Dt,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(w),Dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,L)}else{let Mt=w.textures;for(let mt=0;mt<Mt.length;mt++){let Dt=Mt[mt],Ot=r.convert(Dt.format,Dt.colorSpace),ft=r.convert(Dt.type),ut=I(Dt.internalFormat,Ot,ft,Dt.normalized,Dt.colorSpace);Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(w),ut,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(L,w,Q){let Mt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(w.depthTexture);mt.__renderTarget=w;let Dt=Mt?w.depthTexture.image[0]:w.depthTexture.image;(!mt.__webglTexture||Dt.width!==w.width||Dt.height!==w.height)&&(Dt.width=w.width,Dt.height=w.height,w.depthTexture.needsUpdate=!0),Mt?vt(w.depthTexture,0):at(w.depthTexture,0);let Ot=mt.__webglTexture,ft=Ue(w),ut=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Et=w.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Vi)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ut,Ot,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ut,Ot,0);else if(w.depthTexture.format===qi)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ut,Ot,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ut,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(L){let w=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let Mt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Mt){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Mt.removeEventListener("dispose",mt)};Mt.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=Mt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let Mt=0;Mt<6;Mt++)Ve(w.__webglFramebuffer[Mt],L,Mt);else L.texture.mipmaps.length>0?Ve(w.__webglFramebuffer[0],L,0):Ve(w.__webglFramebuffer,L,0);else if(Q){w.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Mt]),w.__webglDepthbuffer[Mt]===void 0)w.__webglDepthbuffer[Mt]=i.createRenderbuffer(),on(w.__webglDepthbuffer[Mt],L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=w.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),on(w.__webglDepthbuffer,L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(L,w,Q){let Mt=n.get(L);w!==void 0&&we(Mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ln(L)}function Ln(L){let w=L.texture,Q=n.get(L),Mt=n.get(w);L.addEventListener("dispose",Z),H(L);let mt=L.textures,Dt=L.isWebGLCubeRenderTarget===!0,Ot=mt.length>1;if(Ot||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=w.version,a.memory.textures++),Dt){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let ut=0;ut<w.mipmaps.length;ut++)Q.__webglFramebuffer[ft][ut]=i.createFramebuffer()}else Q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let ft=0,ut=mt.length;ft<ut;ft++){let Et=n.get(mt[ft]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Nt(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ft=0;ft<mt.length;ft++){let ut=mt[ft];Q.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let Et=r.convert(ut.format,ut.colorSpace),Zt=r.convert(ut.type),F=I(ut.internalFormat,Et,Zt,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),ht=Ue(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),on(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ge(i.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)we(Q.__webglFramebuffer[ft][ut],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ut);else we(Q.__webglFramebuffer[ft],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);R(w)?A(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ft=0,ut=mt.length;ft<ut;ft++){let Et=mt[ft],Zt=n.get(Et),F=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Zt.__webglTexture),ge(F,Et),we(Q.__webglFramebuffer,L,Et,i.COLOR_ATTACHMENT0+ft,F,0),R(Et)&&A(F)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Mt.__webglTexture),ge(ft,w),w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)we(Q.__webglFramebuffer[ut],L,w,i.COLOR_ATTACHMENT0,ft,ut);else we(Q.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ft,0);R(w)?A(ft):w.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ln(L)}function V(L){let w=L.textures;for(let Q=0,Mt=w.length;Q<Mt;Q++){let mt=w[Q];if(R(mt)&&mt.mipmapsAutoUpdate===!0){let Dt=N(L),Ot=n.get(mt).__webglTexture;e.bindTexture(Dt,Ot),A(Dt),e.unbindTexture()}}}let Hn=[];function Ne(L){if(L.samples>0){if(Nt(L)===!1){let w=L.textures,Q=L.width,Mt=L.height,mt=i.COLOR_BUFFER_BIT,Dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(L),ft=w.length>1;if(ft)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Et]);let Zt=n.get(w[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,Q,Mt,0,0,Q,Mt,mt,i.NEAREST),c===!0&&(Hn.length=0,Hn.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Hn.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Hn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Et]);let Zt=n.get(w[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ue(L){return Math.min(s.maxSamples,L.samples)}function Nt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dn(L){let w=a.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function ue(L,w){let Q=L.colorSpace,Mt=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==lr&&Q!==Ni&&(Ce.getTransfer(Q)===Ge?(Mt!==di||mt!==hi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",Q)),w}function de(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=It,this.resetTextureUnits=_t,this.getTextureUnits=Ft,this.setTextureUnits=Wt,this.setTexture2D=at,this.setTexture2DArray=pt,this.setTexture3D=At,this.setTextureCube=vt,this.rebindTextures=Sn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Nt,this.dispose=ot}function OM(i,t){function e(n,s=Ni){let r,a=Ce.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return i.BYTE;if(n===od)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===ud)return i.RGB;if(n===di)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Os)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===bo||n===wo||n===To||n===Ao)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Wc||n===Xc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===Kc||n===Eo||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===th)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ah)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fh||n===ph||n===mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fh)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===xh||n===Co||n===_h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wi({vertexShader:BM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ai(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,v=null,x=null,d=null,g=null,S=typeof XRWebGLBinding<"u",u=new Bd,m={},E=e.getContextAttributes(),R=null,A=null,N=[],I=[],_=new Kt,M=null,H=null,U=new qn;U.viewport=new $e;let P=new qn;P.viewport=new $e;let Z=[U,P],z=new Dc,j=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let at=N[lt];return at===void 0&&(at=new Qr,N[lt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(lt){let at=N[lt];return at===void 0&&(at=new Qr,N[lt]=at),at.getGripSpace()},this.getHand=function(lt){let at=N[lt];return at===void 0&&(at=new Qr,N[lt]=at),at.getHandSpace()};function nt(lt){let at=I.indexOf(lt.inputSource);if(at===-1)return;let pt=N[at];pt!==void 0&&(pt.update(lt.inputSource,lt.frame,h||a),pt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function et(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",xt);for(let lt=0;lt<N.length;lt++){let at=I[lt];at!==null&&(I[lt]=null,N[lt].disconnect(at))}j=null,ot=null,u.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(R),d=null,x=null,v=null,s=null,A=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),H!==null){let lt=H.camera;lt.fov=H.fov,lt.zoom=H.zoom,lt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(lt){h=lt},this.getBaseLayer=function(){return x!==null?x:d},this.getBinding=function(){return v===null&&S&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",et),s.addEventListener("inputsourceschange",xt),E.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,At=null,vt=null;E.depth&&(vt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=E.stencil?qi:Vi,At=E.stencil?xr:Di);let Lt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};v=this.getBinding(),x=v.createProjectionLayer(Lt),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),A=new zn(x.textureWidth,x.textureHeight,{format:di,type:hi,depthTexture:new ds(x.textureWidth,x.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let pt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new zn(d.framebufferWidth,d.framebufferHeight,{format:di,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function xt(lt){for(let at=0;at<lt.removed.length;at++){let pt=lt.removed[at],At=I.indexOf(pt);At>=0&&(I[At]=null,N[At].disconnect(pt))}for(let at=0;at<lt.added.length;at++){let pt=lt.added[at],At=I.indexOf(pt);if(At===-1){for(let Lt=0;Lt<N.length;Lt++)if(Lt>=I.length){I.push(pt),At=Lt;break}else if(I[Lt]===null){I[Lt]=pt,At=Lt;break}if(At===-1)break}let vt=N[At];vt&&vt.connect(pt)}}function ct(lt,at){at===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(at.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let at=lt.near,pt=lt.far;u.texture!==null&&(u.depthNear>0&&(at=u.depthNear),u.depthFar>0&&(pt=u.depthFar)),z.near=P.near=U.near=at,z.far=P.far=U.far=pt,(j!==z.near||ot!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),j=z.near,ot=z.far),z.layers.mask=lt.layers.mask|6,U.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let At=lt.parent,vt=z.cameras;ct(z,At);for(let Lt=0;Lt<vt.length;Lt++)ct(vt[Lt],At);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),H===null&&lt.isPerspectiveCamera&&(H={camera:lt,fov:lt.fov,zoom:lt.zoom}),_t(lt,z,At)};function _t(lt,at,pt){pt===null?lt.matrix.copy(at.matrixWorld):(lt.matrix.copy(pt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(at.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(at.projectionMatrix),lt.projectionMatrixInverse.copy(at.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ic*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&d===null))return c},this.setFoveation=function(lt){c=lt,x!==null&&(x.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(z)},this.getCameraTexture=function(lt){return m[lt]};let Ft=null;function Wt(lt,at){if(f=at.getViewerPose(h||a),g=at,f!==null){let pt=f.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let At=!1;pt.length!==z.cameras.length&&(z.cameras.length=0,At=!0);for(let qt=0;qt<pt.length;qt++){let ge=pt[qt],ce=null;if(d!==null)ce=d.getViewport(ge);else{let Pe=v.getViewSubImage(x,ge);ce=Pe.viewport,qt===0&&(t.setRenderTargetTextures(A,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(A))}let ae=Z[qt];ae===void 0&&(ae=new qn,ae.layers.enable(qt),ae.viewport=new $e,Z[qt]=ae),ae.matrix.fromArray(ge.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ge.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ce.x,ce.y,ce.width,ce.height),qt===0&&(z.matrix.copy(ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),At===!0&&z.cameras.push(ae)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){v=n.getBinding();let qt=v.getDepthInformation(pt[0]);qt&&qt.isValid&&qt.texture&&u.init(qt,s.renderState)}if(vt&&vt.includes("camera-access")&&S){t.state.unbindTexture(),v=n.getBinding();for(let qt=0;qt<pt.length;qt++){let ge=pt[qt].camera;if(ge){let ce=m[ge];ce||(ce=new ao,m[ge]=ce);let ae=v.getCameraImage(ge);ce.sourceTexture=ae}}}}for(let pt=0;pt<N.length;pt++){let At=I[pt],vt=N[pt];At!==null&&vt!==void 0&&vt.update(At,at,h||a)}Ft&&Ft(lt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let It=new Em;It.setAnimationLoop(Wt),this.setAnimationLoop=function(lt){Ft=lt},this.dispose=function(){}}},zM=new nn,Om=new pe;Om.set(-1,0,0,0,1,0,0,0,1);function GM(i,t){function e(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function n(u,m){m.color.getRGB(u.fogColor.value,yd(i)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,E,R,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),v(u,m)):m.isMeshPhongMaterial?(r(u,m),f(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),x(u,m),m.isMeshPhysicalMaterial&&d(u,m,A)):m.isMeshMatcapMaterial?(r(u,m),g(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),S(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(a(u,m),m.isLineDashedMaterial&&o(u,m)):m.isPointsMaterial?c(u,m,E,R):m.isSpriteMaterial?h(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,e(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Yn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,e(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Yn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,e(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,e(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let E=t.get(m),R=E.envMap,A=E.envMapRotation;R&&(u.envMap.value=R,u.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Om),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,u.aoMapTransform))}function a(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform))}function o(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function c(u,m,E,R){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*E,u.scale.value=R*.5,m.map&&(u.map.value=m.map,e(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function f(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function v(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function x(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function d(u,m,E){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function S(u,m){let E=t.get(m).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,t,e,n){let s={},r={};function a(E,R){let A=R.program;n.uniformBlockBinding(E,A,s[E.id])}function o(E,R){let A=s[E.id];A===void 0&&(g(E),A=c(E),s[E.id]=A,E.addEventListener("dispose",u));let N=R.program;n.updateUBOMapping(E,N);let I=t.render.frame;r[E.id]!==I&&(h(E),r[E.id]=I)}function c(E){let R=i.createBuffer(),A=E.__size,N=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,A,N),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function h(E){let R=s[E.id],A=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let I=0,_=A.length;I<_;I++){let M=A[I];if(Array.isArray(M))for(let H=0,U=M.length;H<U;H++)f(M[H],I,H,N);else f(M,I,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,R,A,N){if(x(E,R,A,N)===!0){let I=E.__offset,_=E.value;if(Array.isArray(_)){let M=0;for(let H=0;H<_.length;H++){let U=_[H],P=S(U,!0);v(U,E.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else v(_,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}function v(E,R,A){typeof E=="number"||typeof E=="boolean"?R[A]=E:E.isMatrix3?(R[A]=E.elements[0],R[A+1]=E.elements[1],R[A+2]=E.elements[2],R[A+3]=0,R[A+4]=E.elements[3],R[A+5]=E.elements[4],R[A+6]=E.elements[5],R[A+7]=0,R[A+8]=E.elements[6],R[A+9]=E.elements[7],R[A+10]=E.elements[8],R[A+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-A),A):E.toArray(R,A)}function x(E,R,A,N){let I=E.value,_=R+"_"+A;if(Array.isArray(I)){N[_]===void 0&&(N[_]=[]);let M=N[_],H=!1;for(let U=0;U<I.length;U++)d(I[U],M,U)===!0&&(H=!0);return H}return d(I,N,_)}function d(E,R,A){if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:ArrayBuffer.isView(E)?R[A]=E.slice():R[A]=E.clone(),!0;{let N=R[A];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return R[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(N.equals(E)===!1)return N.copy(E),!0}}return!1}function g(E){let R=E.uniforms,A=0,N=16;for(let _=0,M=R.length;_<M;_++){let H=Array.isArray(R[_])?R[_]:[R[_]];for(let U=0,P=H.length;U<P;U++){let Z=H[U],z=Array.isArray(Z.value)?Z.value:[Z.value],j=Array.isArray(R[_])||Array.isArray(Z.value),ot=A;for(let et=0,xt=z.length;et<xt;et++){let ct=z[et],_t=S(ct,j),Ft=A%N,Wt=Ft%_t.boundary,It=Ft+Wt;A+=Wt,It!==0&&N-It<_t.storage&&(A+=N-It),et===0&&(ot=A),A+=_t.storage}let nt=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new nt((A-ot)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=ot}}let I=A%N;return I>0&&(A+=N-I),E.__size=A,E.__cache={},this}function S(E,R){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):he("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function u(E){let R=E.target;R.removeEventListener("dispose",u),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:m}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function WM(){return Yi===null&&(Yi=new hr(HM,16,16,Bs,ui),Yi.name="DFG_LUT",Yi.minFilter=En,Yi.magFilter=En,Yi.wrapS=zi,Yi.wrapT=zi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Th=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:d=hi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=d,u=new Set([Vc,Gc,zc]),m=new Set([hi,Di,ua,xr,Bc,kc]),E=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,I=null,_=[],M=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,P=!1,Z=null,z=null,j=null,ot=null;this._outputColorSpace=ri;let nt=0,et=0,xt=null,ct=-1,_t=null,Ft=new $e,Wt=new $e,It=null,lt=new Re(0),at=0,pt=e.width,At=e.height,vt=1,Lt=null,kt=null,qt=new $e(0,0,pt,At),ge=new $e(0,0,pt,At),ce=!1,ae=new ur,Pe=new oc,ye=!1,Oe=!1,we=new nn,on=new X,Ve=new $e,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function Ln(){return xt===null?vt:1}let V=n;function Hn(T,O){return e.getContext(T,O)}let Ne,Ue,Nt,dn,ue,de,L,w,Q,Mt,mt,Dt,Ot,ft,ut,Et,Zt,F,ht,bt,Ct,Tt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),V===null){let O="webgl2";if(V=Hn(O,T),V===null)throw Hn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(T){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),fe("WebGLRenderer: "+T.message),T}function le(){Ne=new ey(V),Ne.init(),Ct=new OM(V,Ne),Ue=new Wv(V,Ne,t,Ct),Nt=new UM(V,Ne),Ue.reversedDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),z=V.createFramebuffer(),j=V.createFramebuffer(),ot=V.createFramebuffer(),dn=new sy(V),ue=new MM,de=new FM(V,Ne,Nt,ue,Ue,Ct,dn),L=new ty(U),w=new ix(V),Tt=new Vv(V,w),Q=new ny(V,w,dn,Tt),Mt=new ay(V,Q,w,Tt,dn),F=new ry(V,Ue,de),ut=new Xv(ue),mt=new yM(U,L,Ne,Ue,Tt,ut),Dt=new GM(U,ue),Ot=new bM,ft=new RM(Ne),Zt=new Gv(U,L,Nt,Mt,g,c),Et=new NM(U,Mt,Ue),Bt=new VM(V,dn,Ue,Nt),ht=new Hv(V,Ne,dn),bt=new iy(V,Ne,dn),dn.programs=mt.programs,U.capabilities=Ue,U.extensions=Ne,U.properties=ue,U.renderLists=Ot,U.shadowMap=Et,U.state=Nt,U.info=dn}S!==hi&&(H=new ly(S,e.width,e.height,o,s,r));let St=new kd(U,V);this.xr=St,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=Ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(T){T===void 0||T===vt||(vt=T,this.setSize(pt,At,!1))},this.getSize=function(T){return T.set(pt,At)},this.setSize=function(T,O,rt=!0){if(St.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=T,At=O,e.width=Math.floor(T*vt),e.height=Math.floor(O*vt),rt===!0&&(e.style.width=T+"px",e.style.height=O+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(pt*vt,At*vt).floor()},this.setDrawingBufferSize=function(T,O,rt){pt=T,At=O,vt=rt,e.width=Math.floor(T*rt),e.height=Math.floor(O*rt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(S===hi){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ft)},this.getViewport=function(T){return T.copy(qt)},this.setViewport=function(T,O,rt,K){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,O,rt,K),Nt.viewport(Ft.copy(qt).multiplyScalar(Ln()).round())},this.getScissor=function(T){return T.copy(ge)},this.setScissor=function(T,O,rt,K){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,O,rt,K),Nt.scissor(Wt.copy(ge).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){Nt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){Lt=T},this.setTransparentSort=function(T){kt=T},this.getClearColor=function(T){return T.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,rt=!0){let K=0;if(T){let J=!1;if(xt!==null){let Pt=xt.texture.format;J=u.has(Pt)}if(J){let Pt=xt.texture.type,Ut=m.has(Pt),Rt=Zt.getClearColor(),zt=Zt.getClearAlpha(),re=Rt.r,se=Rt.g,Se=Rt.b;Ut?(E[0]=re,E[1]=se,E[2]=Se,E[3]=zt,V.clearBufferuiv(V.COLOR,0,E)):(R[0]=re,R[1]=se,R[2]=Se,R[3]=zt,V.clearBufferiv(V.COLOR,0,R))}else K|=V.COLOR_BUFFER_BIT}O&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),Z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),H!==null&&H.dispose(),Zt.dispose(),Ot.dispose(),ft.dispose(),de.dispose(),ue.dispose(),L.dispose(),Mt.dispose(),Q.dispose(),Tt.dispose(),Bt.dispose(),mt.dispose(),St.dispose(),St.removeEventListener("sessionstart",ya),St.removeEventListener("sessionend",mi),In.stop()};function me(T){T.preventDefault(),xd("WebGLRenderer: Context Lost."),P=!0}function te(){xd("WebGLRenderer: Context Restored."),P=!1;let T=dn.autoReset,O=Et.enabled,rt=Et.autoUpdate,K=Et.needsUpdate,J=Et.type;le(),dn.autoReset=T,Et.enabled=O,Et.autoUpdate=rt,Et.needsUpdate=K,Et.type=J}function Gt(T){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let O=T.target;O.removeEventListener("dispose",oe),Me(O)}function Me(T){Jn(T),ue.remove(T)}function Jn(T){let O=ue.get(T).programs;O!==void 0&&(O.forEach(function(rt){mt.releaseProgram(rt)}),(T.isShaderMaterial||T.isNodeMaterial)&&mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,rt,K,J,Pt){O===null&&(O=ln);let Ut=J.isMesh&&J.matrixWorld.determinantAffine()<0,Rt=wr(T,O,rt,K,J);Nt.setMaterial(K,Ut);let zt=rt.index,re=1;if(K.wireframe===!0){if(zt=Q.getWireframeAttribute(rt),zt===void 0)return;re=2}let se=rt.drawRange,Se=rt.attributes.position,Qt=se.start*re,_e=(se.start+se.count)*re;Pt!==null&&(Qt=Math.max(Qt,Pt.start*re),_e=Math.min(_e,(Pt.start+Pt.count)*re)),zt!==null?(Qt=Math.max(Qt,0),_e=Math.min(_e,zt.count)):Se!=null&&(Qt=Math.max(Qt,0),_e=Math.min(_e,Se.count));let qe=_e-Qt;if(qe<0||qe===1/0)return;Tt.setup(J,K,Rt,rt,zt);let Be,Fe=ht;if(zt!==null&&(Be=w.get(zt),Fe=bt,Fe.setIndex(Be)),J.isMesh)K.wireframe===!0?(Nt.setLineWidth(K.wireframeLinewidth*Ln()),Fe.setMode(V.LINES)):Fe.setMode(V.TRIANGLES);else if(J.isLine){let Xe=K.linewidth;Xe===void 0&&(Xe=1),Nt.setLineWidth(Xe*Ln()),J.isLineSegments?Fe.setMode(V.LINES):J.isLineLoop?Fe.setMode(V.LINE_LOOP):Fe.setMode(V.LINE_STRIP)}else J.isPoints?Fe.setMode(V.POINTS):J.isSprite&&Fe.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Fe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Xe=J._multiDrawStarts,jt=J._multiDrawCounts,Dn=J._multiDrawCount,Vt=zt?w.get(zt).bytesPerElement:1,Ye=ue.get(K).currentProgram.getUniforms();for(let Jt=0;Jt<Dn;Jt++)Ye.setValue(V,"_gl_DrawID",Jt),Fe.render(Xe[Jt]/Vt,jt[Jt])}else if(J.isInstancedMesh)Fe.renderInstances(Qt,qe,J.count);else if(rt.isInstancedBufferGeometry){let Xe=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,jt=Math.min(rt.instanceCount,Xe);Fe.renderInstances(Qt,qe,jt)}else Fe.render(Qt,qe)};function va(T,O,rt,K){Z!==null&&T.isNodeMaterial&&Z.setObject(K,T),ye===!0&&ut.setState(T,rt,!1),T.transparent===!0&&T.side===Gn&&T.forceSinglePass===!1?(T.side=Yn,T.needsUpdate=!0,xs(T,O,K),T.side=Us,T.needsUpdate=!0,xs(T,O,K),T.side=Gn):xs(T,O,K)}this.compile=function(T,O,rt=null){rt===null&&(rt=T),Z!==null&&Z.renderStart(T,O,rt),I=ft.get(rt),I.init(O),M.push(I),rt.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(I.pushLight(J),J.castShadow&&I.pushShadow(J))}),T!==rt&&T.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(I.pushLight(J),J.castShadow&&I.pushShadow(J))}),I.setupLights(),Z!==null&&Z.updateLights(I.state.lightsArray),Oe=this.localClippingEnabled,ye=ut.init(this.clippingPlanes,Oe),ye===!0&&ut.setGlobalState(this.clippingPlanes,O),Z!==null&&Et.render(I.state.shadowsArray,rt,O);let K=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pt=J.material;if(Pt)if(Array.isArray(Pt))for(let Ut=0;Ut<Pt.length;Ut++){let Rt=Pt[Ut];va(Rt,rt,O,J),K.add(Rt)}else va(Pt,rt,O,J),K.add(Pt)}),I=M.pop(),Z!==null&&Z.renderEnd(),K},this.compileAsync=function(T,O,rt=null){let K=this.compile(T,O,rt);return new Promise(J=>{function Pt(){if(K.forEach(function(Ut){let zt=ue.get(Ut).currentProgram;(zt===void 0||zt.isReady())&&K.delete(Ut)}),K.size===0){J(T);return}setTimeout(Pt,10)}Ne.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let xe=null;function Uo(T){xe&&xe(T)}function ya(){In.stop()}function mi(){In.start()}let In=new Em;In.setAnimationLoop(Uo),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(T){xe=T,St.setAnimationLoop(T),T===null?In.stop():In.start()},St.addEventListener("sessionstart",ya),St.addEventListener("sessionend",mi),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;Z!==null&&Z.renderStart(T,O);let rt=St.enabled===!0&&St.isPresenting===!0,K=H!==null&&(xt===null||rt)&&H.begin(U,xt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(O),O=St.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,O,xt),I=ft.get(T,M.length),I.init(O),I.state.textureUnits=de.getTextureUnits(),M.push(I),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Pe.setFromArrayCamera(O):ae.setFromProjectionMatrix(we,Si,O.reversedDepth),Oe=this.localClippingEnabled,ye=ut.init(this.clippingPlanes,Oe),N=Ot.get(T,_.length),N.init(),_.push(N),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Ut=U.xr.getDepthSensingMesh();Ut!==null&&Gs(Ut,O,-1/0,U.sortObjects)}Gs(T,O,0,U.sortObjects),N.finish(),Z!==null&&Z.updateLights(I.state.lightsArray),U.sortObjects===!0&&N.sort(Lt,kt),Sn=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Sn&&Zt.addToRenderList(N,T),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ut.beginShadows();let J=I.state.shadowsArray;if(Et.render(J,T,O),ye===!0&&ut.endShadows(),(K&&H.hasRenderPass())===!1){let Ut=N.opaque,Rt=N.transmissive;if(I.setupLights(),O.isArrayCamera){let zt=O.cameras;if(Rt.length>0)for(let re=0,se=zt.length;re<se;re++){let Se=zt[re];Hs(Ut,Rt,T,Se)}Sn&&Zt.render(T);for(let re=0,se=zt.length;re<se;re++){let Se=zt[re];Vs(N,T,Se,Se.viewport)}}else Rt.length>0&&Hs(Ut,Rt,T,O),Sn&&Zt.render(T),Vs(N,T,O)}xt!==null&&et===0&&(de.updateMultisampleRenderTarget(xt),de.updateRenderTargetMipmap(xt)),K&&H.end(U),T.isScene===!0&&T.onAfterRender(U,T,O),Tt.resetDefaultState(),ct=-1,_t=null,M.pop(),M.length>0?(I=M[M.length-1],de.setTextureUnits(I.state.textureUnits),ye===!0&&ut.setGlobalState(U.clippingPlanes,I.state.camera)):I=null,_.pop(),_.length>0?N=_[_.length-1]:N=null,Z!==null&&Z.renderEnd()};function Gs(T,O,rt,K){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)rt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)I.pushLight(T),T.castShadow&&I.pushShadow(T);else if(T.isSprite){let Ut=O.isArrayCamera?Pe:ae;if(!T.frustumCulled||T.intersectsFrustum(Ut)){K&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);let Rt=Mt.update(T),zt=T.material;zt.visible&&N.push(T,Rt,zt,rt,Ve.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=O.isArrayCamera?Pe:ae;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let Rt=Mt.update(T),zt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ve.copy(Rt.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(zt)){let re=Rt.groups;for(let se=0,Se=re.length;se<Se;se++){let Qt=re[se],_e=zt[Qt.materialIndex];_e&&_e.visible&&N.push(T,Rt,_e,rt,Ve.z,Qt,O)}}else zt.visible&&N.push(T,Rt,zt,rt,Ve.z,null,O)}}}let Pt=T.children;for(let Ut=0,Rt=Pt.length;Ut<Rt;Ut++)Gs(Pt[Ut],O,rt,K)}function Vs(T,O,rt,K){let{opaque:J,transmissive:Pt,transparent:Ut}=T;I.setupLightsView(rt),ye===!0&&ut.setGlobalState(U.clippingPlanes,rt),K&&Nt.viewport(Ft.copy(K)),J.length>0&&gs(J,O,rt),Pt.length>0&&gs(Pt,O,rt),Ut.length>0&&gs(Ut,O,rt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Hs(T,O,rt,K){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[K.id]===void 0){let Qt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:Qt?ui:hi,minFilter:ps,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Pt=I.state.transmissionRenderTarget[K.id],Ut=K.viewport||Ft;Pt.setSize(Ut.z*U.transmissionResolutionScale,Ut.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),zt=U.getActiveCubeFace(),re=U.getActiveMipmapLevel();U.setRenderTarget(Pt),U.getClearColor(lt),at=U.getClearAlpha(),at<1&&U.setClearColor(16777215,.5),U.clear(),Sn&&Zt.render(rt);let se=U.toneMapping;U.toneMapping=$i;let Se=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),I.setupLightsView(K),ye===!0&&ut.setGlobalState(U.clippingPlanes,K),gs(T,rt,K),de.updateMultisampleRenderTarget(Pt),de.updateRenderTargetMipmap(Pt),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let _e=0,qe=O.length;_e<qe;_e++){let Be=O[_e],{object:Fe,geometry:Xe,material:jt,group:Dn}=Be;if(jt.side===Gn&&Fe.layers.test(K.layers)){let Vt=jt.side;jt.side=Yn,jt.needsUpdate=!0,Fo(Fe,rt,K,Xe,jt,Dn),jt.side=Vt,jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(de.updateMultisampleRenderTarget(Pt),de.updateRenderTargetMipmap(Pt))}U.setRenderTarget(Rt,zt,re),U.setClearColor(lt,at),Se!==void 0&&(K.viewport=Se),U.toneMapping=se}function gs(T,O,rt){let K=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Pt=T.length;J<Pt;J++){let Ut=T[J],{object:Rt,geometry:zt,group:re}=Ut,se=Ut.material;se.allowOverride===!0&&K!==null&&(se=K),Rt.layers.test(rt.layers)&&Fo(Rt,O,rt,zt,se,re)}}function Fo(T,O,rt,K,J,Pt){Z!==null&&J.isNodeMaterial&&Z.setObject(T,J),T.onBeforeRender(U,O,rt,K,J,Pt),T.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(U,O,rt,K,T,Pt),J.transparent===!0&&J.side===Gn&&J.forceSinglePass===!1?(J.side=Yn,J.needsUpdate=!0,U.renderBufferDirect(rt,O,K,J,T,Pt),J.side=Us,J.needsUpdate=!0,U.renderBufferDirect(rt,O,K,J,T,Pt),J.side=Gn):U.renderBufferDirect(rt,O,K,J,T,Pt),T.onAfterRender(U,O,rt,K,J,Pt)}function Sr(T){let O=0;for(let rt of T)rt.texture!==null&&O++;return O}function xs(T,O,rt){O.isScene!==!0&&(O=ln);let K=ue.get(T),J=I.state.lights,Pt=I.state.shadowsArray,Ut=J.state.version,Rt=mt.getParameters(T,J.state,Pt,O,rt,I.state.lightProbeGridArray),zt=mt.getProgramCacheKey(Rt),re=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=L.get(T.envMap||K.environment,se),K.envMapRotation=K.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,re===void 0&&(T.addEventListener("dispose",oe),re=new Map,K.programs=re,K.programVariants=new Map);let Se=re.get(zt);if(Se!==void 0){if(K.currentProgram===Se&&K.lightsStateVersion===Ut)return Bo(T,Rt),Se}else Rt.uniforms=mt.getUniforms(T),Z!==null&&T.isNodeMaterial&&Z.build(T,rt,Rt),T.onBeforeCompile(Rt,U),Se=mt.acquireProgram(Rt,zt),re.set(zt,Se),K.uniforms=Rt.uniforms;let Qt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Qt.clippingPlanes=ut.uniform),Bo(T,Rt),K.needsLights=Ma(T),K.lightsStateVersion=Ut,K.needsLights&&(Qt.ambientLightColor.value=J.state.ambient,Qt.sunLights.value=J.state.sun,Qt.sunLightShadows.value=J.state.sunShadow,Qt.directionalLights.value=J.state.directional,Qt.directionalLightShadows.value=J.state.directionalShadow,Qt.spotLights.value=J.state.spot,Qt.spotLightShadows.value=J.state.spotShadow,Qt.rectAreaLights.value=J.state.rectArea,Qt.ltc_1.value=J.state.rectAreaLTC1,Qt.ltc_2.value=J.state.rectAreaLTC2,Qt.pointLights.value=J.state.point,Qt.pointLightShadows.value=J.state.pointShadow,Qt.hemisphereLights.value=J.state.hemi,Qt.sunShadowMatrix.value=J.state.sunShadowMatrix,Qt.sunShadowCascade.value=J.state.sunShadowCascade,Qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qt.spotLightMatrix.value=J.state.spotLightMatrix,Qt.spotLightMap.value=J.state.spotLightMap,Qt.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Sr(I.state.lightProbeGridArray),K.currentProgram=Se,K.uniformsList=null,Se}function Oo(T,O,rt,K,J){let Pt=ue.get(T),Ut=Pt.currentProgram.id+","+K+","+J,Rt=Pt.programVariants.get(Ut);return Rt===void 0?(Rt=xs(T,O,rt),Pt.programVariants.set(Ut,Rt)):(Pt.currentProgram=Rt,Pt.uniformsList=null,Pt.outputColorSpace=K,Pt.toneMapping=J),Rt}function br(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=pa.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Bo(T,O){let rt=ue.get(T);rt.outputColorSpace=O.outputColorSpace,rt.batching=O.batching,rt.batchingColor=O.batchingColor,rt.instancing=O.instancing,rt.instancingColor=O.instancingColor,rt.instancingMorph=O.instancingMorph,rt.skinning=O.skinning,rt.morphTargets=O.morphTargets,rt.morphNormals=O.morphNormals,rt.morphColors=O.morphColors,rt.morphTargetsCount=O.morphTargetsCount,rt.numClippingPlanes=O.numClippingPlanes,rt.numIntersection=O.numClipIntersection,rt.vertexAlphas=O.vertexAlphas,rt.vertexTangents=O.vertexTangents,rt.toneMapping=O.toneMapping}function wr(T,O,rt,K,J){O.isScene!==!0&&(O=ln),de.resetTextureUnits();let Pt=O.fog,Ut=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Rt=xt===null?U.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ce.workingColorSpace,zt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,re=L.get(K.envMap||Ut,zt),se=K.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Se=!!rt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Qt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,qe=!!rt.morphAttributes.color,Be=$i;K.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Be=U.toneMapping);let Fe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Xe=Fe!==void 0?Fe.length:0,jt=ue.get(K),Dn=I.state.lights;if(ye===!0&&(Oe===!0||T!==_t)){let He=T===_t&&K.id===ct;ut.setState(K,T,He)}let Vt=!1,Ye=!1;K.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Dn.state.version||J.isBatchedMesh&&jt.batching===!1||!J.isBatchedMesh&&jt.batching===!0||J.isBatchedMesh&&jt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&jt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&jt.instancing===!1||!J.isInstancedMesh&&jt.instancing===!0||J.isSkinnedMesh&&jt.skinning===!1||!J.isSkinnedMesh&&jt.skinning===!0||J.isInstancedMesh&&jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&jt.instancingMorph===!1&&J.morphTexture!==null||jt.envMap!==re||K.fog===!0&&jt.fog!==Pt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ut.numPlanes||jt.numIntersection!==ut.numIntersection)||jt.vertexAlphas!==se||jt.vertexTangents!==Se||jt.morphTargets!==Qt||jt.morphNormals!==_e||jt.morphColors!==qe||jt.morphTargetsCount!==Xe||jt.numLightProbeGrids!==Sr(I.state.lightProbeGridArray)?Vt=!0:(jt.outputColorSpace!==Rt||jt.toneMapping!==Be)&&(Ye=!0):(Vt=!0,jt.__version=K.version);let Jt=jt.currentProgram;(Vt===!0||Ye===!0)&&(Jt=Ye===!0?Oo(K,O,J,Rt,Be):xs(K,O,J),Z&&K.isNodeMaterial&&Z.onUpdateProgram(K,Jt,jt));let cn=!1,gi=!1,Ki=!1,Te=Jt.getUniforms(),Ee=jt.uniforms;if(Nt.useProgram(Jt.program)&&(cn=!0,gi=!0,Ki=!0),K.id!==ct&&(ct=K.id,gi=!0),cn||_t!==T){Nt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(V,"projectionMatrix",T.projectionMatrix),Te.setValue(V,"viewMatrix",T.matrixWorldInverse);let je=Te.map.cameraPosition;je!==void 0&&je.setValue(V,on.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&Te.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Te.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),_t!==T&&(_t=T,gi=!0,Ki=!0)}if(jt.needsLights&&(Dn.state.sunShadowMap.length>0&&Te.setValue(V,"sunShadowMap",Dn.state.sunShadowMap,de),Dn.state.directionalShadowMap.length>0&&Te.setValue(V,"directionalShadowMap",Dn.state.directionalShadowMap,de),Dn.state.spotShadowMap.length>0&&Te.setValue(V,"spotShadowMap",Dn.state.spotShadowMap,de),Dn.state.pointShadowMap.length>0&&Te.setValue(V,"pointShadowMap",Dn.state.pointShadowMap,de)),J.isSkinnedMesh){Te.setOptional(V,J,"bindMatrix"),Te.setOptional(V,J,"bindMatrixInverse");let He=J.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Te.setValue(V,"boneTexture",He.boneTexture,de))}J.isBatchedMesh&&(Te.setOptional(V,J,"batchingTexture"),Te.setValue(V,"batchingTexture",J._matricesTexture,de),Te.setOptional(V,J,"batchingIdTexture"),Te.setValue(V,"batchingIdTexture",J._indirectTexture,de),Te.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Te.setValue(V,"batchingColorTexture",J._colorsTexture,de));let bn=rt.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&F.update(J,rt,Jt),(gi||jt.receiveShadow!==J.receiveShadow)&&(jt.receiveShadow=J.receiveShadow,Te.setValue(V,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(Ee.envMapIntensity.value=O.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=WM()),gi){if(Te.setValue(V,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&Tr(Ee,Ki),Pt&&K.fog===!0&&Dt.refreshFogUniforms(Ee,Pt),Dt.refreshMaterialUniforms(Ee,K,vt,At,I.state.transmissionRenderTarget[T.id]),jt.needsLights&&jt.numLightProbeGrids>0){let He=A,je=0;for(let fn of I.state.lightProbeGridArray)fn.texture!==null&&(He.textures[je]=fn.texture,He.min[je]=fn.boundingBox.min,He.max[je]=fn.boundingBox.max,He.resolution[je]=fn.resolution,He.intensity[je]=fn.intensity,je++);for(let fn in He)He[fn].length=je;Ee.probesSH.value=He.textures,Ee.probesMin.value=He.min,Ee.probesMax.value=He.max,Ee.probesResolution.value=He.resolution,Ee.probesIntensity.value=He.intensity}pa.upload(V,br(jt),Ee,de)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(pa.upload(V,br(jt),Ee,de),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Te.setValue(V,"center",J.center),Te.setValue(V,"modelViewMatrix",J.modelViewMatrix),Te.setValue(V,"normalMatrix",J.normalMatrix),Te.setValue(V,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let He=K.uniformsGroups;for(let je=0,fn=He.length;je<fn;je++){let ti=He[je];Bt.update(ti,Jt),Bt.bind(ti,Jt)}}return Jt}function Tr(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ma(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(T,O,rt){let K=ue.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=O,ue.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:rt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let rt=ue.get(T);rt.__webglFramebuffer=O,rt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,rt=0){xt=T,nt=O,et=rt;let K=null,J=!1,Pt=!1;if(T){let Rt=ue.get(T);if(Rt.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(V.FRAMEBUFFER,Rt.__webglFramebuffer),Ft.copy(T.viewport),Wt.copy(T.scissor),It=T.scissorTest,Nt.viewport(Ft),Nt.scissor(Wt),Nt.setScissorTest(It),ct=-1;return}else if(Rt.__webglFramebuffer===void 0)de.setupRenderTarget(T);else if(Rt.__hasExternalTextures)de.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(Rt.__boundDepthTexture!==se){if(se!==null&&ue.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Pt=!0);let re=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(re[O])?K=re[O][rt]:K=re[O],J=!0):T.samples>0&&de.useMultisampledRTT(T)===!1?K=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[rt]:K=re,Ft.copy(T.viewport),Wt.copy(T.scissor),It=T.scissorTest}else Ft.copy(qt).multiplyScalar(vt).round(),Wt.copy(ge).multiplyScalar(vt).round(),It=ce;if(rt!==0&&(K=z),Nt.bindFramebuffer(V.FRAMEBUFFER,K)&&Nt.drawBuffers(T,K),Nt.viewport(Ft),Nt.scissor(Wt),Nt.setScissorTest(It),J){let Rt=ue.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,rt)}else if(Pt){let Rt=O;for(let zt=0;zt<T.textures.length;zt++){let re=ue.get(T.textures[zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+zt,re.__webglTexture,rt,Rt)}}else if(T!==null&&rt!==0){let Rt=ue.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Rt.__webglTexture,rt)}ct=-1};function ko(T){let O=ue.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Ue.textureFormatReadable(T.format),O.__typeReadable=Ue.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,rt,K,J,Pt,Ut,Rt=0){if(!(T&&T.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),Array.isArray(zt)&&(zt=zt[0]),zt){let re=Nt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,zt);try{let se=T.textures[Rt],Se=se.format,Qt=se.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Rt);let _e=ko(se);if(_e.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-K&&rt>=0&&rt<=T.height-J&&V.readPixels(O,rt,K,J,Ct.convert(Se),Ct.convert(Qt),Pt)}finally{Nt.bindFramebuffer(V.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(T,O,rt,K,J,Pt,Ut,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),Array.isArray(zt)&&(zt=zt[0]),zt)if(O>=0&&O<=T.width-K&&rt>=0&&rt<=T.height-J){let re=Nt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,zt);let se=T.textures[Rt],Se=se.format,Qt=se.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Rt);let _e=ko(se);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,qe),V.bufferData(V.PIXEL_PACK_BUFFER,Pt.byteLength,V.STREAM_READ),V.readPixels(O,rt,K,J,Ct.convert(Se),Ct.convert(Qt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Nt.bindFramebuffer(V.READ_FRAMEBUFFER,re);let Be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Jp(V,Be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(qe),V.deleteSync(Be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,rt=0){let K=Math.pow(2,-rt),J=Math.floor(T.image.width*K),Pt=Math.floor(T.image.height*K),Ut=O!==null?O.x:0,Rt=O!==null?O.y:0;de.setTexture2D(T,0),Nt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,Ut,Rt,J,Pt),Nt.unbindTexture()},this.copyTextureToTexture=function(T,O,rt=null,K=null,J=0,Pt=0){let Ut,Rt,zt,re,se,Se,Qt,_e,qe,Be=T.isCompressedTexture?T.mipmaps[Pt]:T.image;if(rt!==null)Ut=rt.max.x-rt.min.x,Rt=rt.max.y-rt.min.y,zt=rt.isBox3?rt.max.z-rt.min.z:1,re=rt.min.x,se=rt.min.y,Se=rt.isBox3?rt.min.z:0;else{let Te=Math.pow(2,-J);Ut=Math.floor(T.width*Te),Rt=Math.floor(T.height*Te),T.isDataArrayTexture?zt=Be.depth:T.isData3DTexture?zt=Math.floor(Be.depth*Te):zt=1,re=0,se=0,Se=0}K!==null?(Qt=K.x,_e=K.y,qe=K.z):(Qt=0,_e=0,qe=0);let Fe=Ct.convert(O.format),Xe=Ct.convert(O.type),jt;O.isData3DTexture?(de.setTexture3D(O,0),jt=V.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(de.setTexture2DArray(O,0),jt=V.TEXTURE_2D_ARRAY):(de.setTexture2D(O,0),jt=V.TEXTURE_2D),Nt.activeTexture(V.TEXTURE0),Nt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,O.flipY),Nt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Nt.pixelStorei(V.UNPACK_ALIGNMENT,O.unpackAlignment);let Dn=Nt.getParameter(V.UNPACK_ROW_LENGTH),Vt=Nt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ye=Nt.getParameter(V.UNPACK_SKIP_PIXELS),Jt=Nt.getParameter(V.UNPACK_SKIP_ROWS),cn=Nt.getParameter(V.UNPACK_SKIP_IMAGES);Nt.pixelStorei(V.UNPACK_ROW_LENGTH,Be.width),Nt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Be.height),Nt.pixelStorei(V.UNPACK_SKIP_PIXELS,re),Nt.pixelStorei(V.UNPACK_SKIP_ROWS,se),Nt.pixelStorei(V.UNPACK_SKIP_IMAGES,Se);let gi=T.isDataArrayTexture||T.isData3DTexture,Ki=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Te=ue.get(T),Ee=ue.get(O),bn=ue.get(Te.__renderTarget),He=ue.get(Ee.__renderTarget);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,bn.__webglFramebuffer),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let je=0;je<zt;je++)gi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,J,Se+je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ue.get(O).__webglTexture,Pt,qe+je)),V.blitFramebuffer(re,se,re+Ut,se+Rt,Qt,_e,Qt+Ut,_e+Rt,V.DEPTH_BUFFER_BIT,V.NEAREST);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||ue.has(T)){let Te=ue.get(T),Ee=ue.get(O);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,j),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ot);for(let bn=0;bn<zt;bn++)gi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Te.__webglTexture,J,Se+bn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,J),Ki?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.__webglTexture,Pt,qe+bn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,Pt),J!==0?V.blitFramebuffer(re,se,re+Ut,se+Rt,Qt,_e,Qt+Ut,_e+Rt,V.COLOR_BUFFER_BIT,V.NEAREST):Ki?V.copyTexSubImage3D(jt,Pt,Qt,_e,qe+bn,re,se,Ut,Rt):V.copyTexSubImage2D(jt,Pt,Qt,_e,re,se,Ut,Rt);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ki?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(jt,Pt,Qt,_e,qe,Ut,Rt,zt,Fe,Xe,Be.data):O.isCompressedArrayTexture?V.compressedTexSubImage3D(jt,Pt,Qt,_e,qe,Be.width,Be.height,zt,Fe,Be.data):V.texSubImage3D(jt,Pt,Qt,_e,qe,Ut,Rt,zt,Fe,Xe,Be):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pt,Qt,_e,Ut,Rt,Fe,Xe,Be.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pt,Qt,_e,Be.width,Be.height,Fe,Be.data):V.texSubImage2D(V.TEXTURE_2D,Pt,Qt,_e,Ut,Rt,Fe,Xe,Be);Nt.pixelStorei(V.UNPACK_ROW_LENGTH,Dn),Nt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vt),Nt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ye),Nt.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),Nt.pixelStorei(V.UNPACK_SKIP_IMAGES,cn),Pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&V.generateMipmap(jt),Nt.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&de.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?de.setTextureCube(T,0):T.isData3DTexture?de.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?de.setTexture2DArray(T,0):de.setTexture2D(T,0),Nt.unbindTexture()},this.resetState=function(){nt=0,et=0,xt=null,Nt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var $M={u1:Uint8Array,u2:Uint16Array,u4:Uint32Array};async function zd(i,t){let[e,n]=await Promise.all([fetch(i+".json").then(at=>at.json()),t(i+".bin")]),s={};for(let[at,pt,At,vt]of e.arrays)s[at]=new $M[pt](n,At,vt);let{sa:r,sb:a,so:o,px:c,py:h,pm:f,pl:v,ph:x,po:d,ps:g,run:S,dw:u,ro:m,rs:E,rm:R}=s,A=f.length,N=E.length,I=new Float32Array(c.length),_=new Float32Array(c.length),M=new Float32Array(c.length),H=e.unit/1e3;for(let at=0;at<c.length;at++)I[at]=c[at]*H+e.x0/1e3,_[at]=h[at]*H+e.y0/1e3;for(let at=0;at<r.length;at++)for(let pt=o[at]+1;pt<o[at+1];pt++)M[pt]=M[pt-1]+Math.hypot(I[pt]-I[pt-1],_[pt]-_[pt-1]);let U=new Uint32Array(N),P=new Uint16Array(A);for(let at=0;at<A;at++){let pt=0;for(let At=d[at];At<d[at+1];At++)pt+=S[At]+u[At];P[at]=pt;for(let At=m[at];At<m[at+1];At++)U[At]=at}let Z=new Float32Array(c.length),z=[.035,.09,0,9,.12],j=new Uint8Array(r.length);for(let at=0;at<A;at++)for(let pt=d[at];pt<d[at+1];pt++)j[g[pt]]=f[at];function ot(at){for(let pt=0;pt<r.length;pt++){let At=o[pt],vt=o[pt+1]-1;if(vt<At)continue;for(let kt=At;kt<=vt;kt++)Z[kt]=at(I[kt],_[kt]);let Lt=Math.max(z[j[pt]],M[vt]>.05?Math.abs(Z[vt]-Z[At])/M[vt]*1.25:9);if(j[pt]!==3){for(let kt=At+1;kt<=vt;kt++)Z[kt]=Math.min(Z[kt],Z[kt-1]+Lt*(M[kt]-M[kt-1]));for(let kt=vt-1;kt>=At;kt--)Z[kt]=Math.min(Z[kt],Z[kt+1]+Lt*(M[kt+1]-M[kt]))}}}let nt=10,et=null,xt=0;function ct(at,pt){xt=Math.floor(at/nt);let At=Math.ceil(pt/nt)-xt,vt=new Uint32Array(At+1),Lt=ce=>{for(let ae=0;ae<N;ae++)for(let Pe=0,ye=R[ae];ye;Pe++,ye>>=1)if(ye&1){let Oe=Pe*1440+E[ae],we=Oe+P[U[ae]],on=Math.max(0,Math.floor(Oe/nt)-xt),Ve=Math.min(At-1,Math.floor(we/nt)-xt);for(let ln=on;ln<=Ve;ln++)ce(ln,ae,Oe)}};Lt(ce=>vt[ce+1]++);for(let ce=0;ce<At;ce++)vt[ce+1]+=vt[ce];let kt=new Uint32Array(vt[At]),qt=new Int32Array(vt[At]),ge=vt.slice();Lt((ce,ae,Pe)=>{let ye=ge[ce]++;kt[ye]=ae,qt[ye]=Pe}),et={cnt:vt,R:kt,T:qt,n:At}}let _t={x:0,y:0,z:0,a:0,b:0,f:0,s:0,i:0};function Ft(at,pt,At){let vt=U[at],Lt=At-pt;if(Lt<0||Lt>P[vt])return!1;let kt=d[vt],qt=d[vt+1];for(;kt<qt&&Lt>=S[kt]+u[kt];)Lt-=S[kt]+u[kt],kt++;kt===qt&&(kt=qt-1,Lt=S[kt]);let ge=g[kt],ce=S[kt]?Math.min(1,Lt/S[kt]):1;ce=ce+(ce*ce*(3-2*ce)-ce)*.7;let ae=o[ge],Pe=o[ge+1]-1,ye=M[Pe]*ce,Oe=ae,we=Pe;for(;we-Oe>1;){let Ve=Oe+we>>1;M[Ve]<=ye?Oe=Ve:we=Ve}let on=M[we]>M[Oe]?(ye-M[Oe])/(M[we]-M[Oe]):0;return _t.x=I[Oe]+(I[we]-I[Oe])*on,_t.y=_[Oe]+(_[we]-_[Oe])*on,_t.z=Z[Oe]+(Z[we]-Z[Oe])*on,_t.s=ge,_t.f=ce,_t.i=kt,_t.a=ae,_t.b=Pe,_t}let Wt=null,It=()=>{if(Wt)return Wt;Wt=new Map;for(let at=0;at<r.length;at++)for(let[pt,At]of[[r[at],o[at]],[a[at],o[at+1]-1]])Wt.has(pt)||Wt.set(pt,{k:pt,name:e.stops[pt],x:I[At],y:_[At],n:0});for(let at=0;at<A;at++)for(let pt=d[at];pt<d[at+1];pt++){let At=Wt.get(r[g[pt]]);At&&(At.n+=m[at+1]-m[at])}return Wt};function lt(at,pt,At){let vt=[];for(let kt=0;kt<A;kt++){let qt=0;for(let ge=d[kt];ge<d[kt+1];ge++){if(r[g[ge]]===at){for(let ce=m[kt];ce<m[kt+1];ce++)for(let ae=0,Pe=R[ce];Pe;ae++,Pe>>=1)if(Pe&1){let ye=ae*1440+E[ce]+qt;ye>=pt&&ye<pt+720&&vt.push({at:ye,line:e.lines[v[kt]],to:e.heads[x[kt]],mode:f[kt]})}}qt+=S[ge]+u[ge]}}vt.sort((kt,qt)=>kt.at-qt.at);let Lt=new Set;return vt.filter(kt=>{let qt=kt.at+kt.line+kt.to;return Lt.has(qt)?!1:(Lt.add(qt),!0)}).slice(0,At)}return{stops:It,board:lt,range:ct,where:Ft,lift:ot,X:I,Y:_,Z,so:o,sm:j,mode:at=>f[U[at]],J:e,each(at,pt){let At=Math.floor(at/nt)-xt;if(!(!et||At<0||At>=et.n))for(let vt=et.cnt[At];vt<et.cnt[At+1];vt++){let Lt=Ft(et.R[vt],et.T[vt],at);Lt&&pt(et.R[vt],et.T[vt],Lt)}},about(at,pt,At){let vt=Ft(at,pt,At);if(!vt)return null;let Lt=U[at],kt=pt;for(let qt=d[Lt];qt<=vt.i;qt++)kt+=S[qt]+(qt<vt.i?u[qt]:0);return{line:e.lines[v[Lt]],to:e.heads[x[Lt]],next:e.stops[a[g[vt.i]]],at:kt,mode:f[Lt]}}}}var Gd="const vec4 BX=vec4(-116.,97.,352.,224.);vec2 U(vec2 p){return vec2((p.x-BX.x)/BX.z,(BX.y+p.y)/BX.w);}",Vd="uniform vec3 bg0,bg1;uniform vec2 res;vec3 back(){float y=gl_FragCoord.y/res.y;return mix(bg1,bg0,smoothstep(-.1,1.,y));}",Bm="float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}",km=`uniform sampler3D tR,tF,tG;uniform vec3 rA,fA;uniform vec2 rv,fv;uniform float gt,fm;vec2 QQ(vec2 p){return vec2((p.x+118.)/360.,(100.+p.y)/230.);}
  float r4(vec2 p,float z){vec2 u=U(p),k=vec2(.0016,.0025),l=vec2(k.x,-k.y);return (texture(tR,vec3(u+k,z)).r+texture(tR,vec3(u-k,z)).r+texture(tR,vec3(u+l,z)).r+texture(tR,vec3(u-l,z)).r)*.25;}
  float rainAt(vec2 p){float a=0.,b=0.;if(fm<1.)a=mix(r4(p-rv*rA.z,rA.x),r4(p+rv*(1.-rA.z),rA.y),rA.z);if(fm>0.)b=mix(texture(tF,vec3(QQ(p-fv*fA.z),fA.x)).r,texture(tF,vec3(QQ(p+fv*(1.-fA.z)),fA.y)).r,fA.z);return mix(a,b,fm);}
  vec2 air(vec2 p,float km){vec4 g=texture(tG,vec3(QQ(p),gt));return vec2(g.r*100.-40.+(g.g*30.-15.)*km,max(0.,g.b*260.-60.+(g.a*100.-40.)*km));}`,Rh={tempC:[[-22,.36,.16,.62],[-12,.25,.31,.86],[-4,.27,.62,.96],[-.2,.66,.9,.98],[.9,.33,.78,.56],[8,.68,.86,.32],[15,1,.84,.24],[23,1,.55,.18],[31,.9,.21,.18],[38,.55,.05,.25]],windC:[[5,.1,.17,.36],[20,.12,.36,.62],[40,.12,.66,.66],[65,.95,.86,.32],[90,1,.5,.16],[120,.9,.14,.36],[160,.66,.1,.7]],deepC:[[0,.17,.23,.3],[12,.74,.88,.97],[50,.47,.74,.98],[100,.29,.47,.96],[200,.44,.26,.88],[350,.8,.16,.74]],rainC:[[.2,.47,.76,1],[.55,.1,.42,1],[.95,.1,.12,.78]],snowC:[[.2,1,.74,.97],[.52,.93,.36,.88],[.9,.6,.08,.62]]},Ch=i=>i.toFixed(3),qM=([i,t])=>`vec3 ${i}(float v){vec3 c=vec3(${t[0].slice(1).map(Ch)});${t.slice(1).map((e,n)=>`c=mix(c,vec3(${e.slice(1).map(Ch)}),clamp((v-(${Ch(t[n][0])}))/${Ch(e[0]-t[n][0])},0.,1.));`).join("")}return c;}`,zm={v:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;precision highp sampler3D;varying vec3 w;${Gd}${Vd}${Bm}${km}
  uniform sampler2D tL,tM,tT,tS,tH,tA;uniform sampler3D tP;uniform float pt,v5,av,dim;uniform vec3 sunW,sunE,sunC,skyC;uniform float night,lamps,rainOn,time;uniform vec3 eye;uniform vec4 view;
  float lam(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p)-.5-(vec2(hs(i),hs(i+7.3))-.5)*.55;return exp(-dot(f,f)*26.)*6.4*(.04+2.4*pow(hs(i+3.1),2.2));}
  ${Object.entries(Rh).map(qM).join("")}
  void main(){
    vec2 u=U(w.xz);vec3 m=texture2D(tM,u).rgb;float fw=max(fwidth(m.r),.02),al=clamp((m.r-.5)/fw+.5,0.,1.);if(al<.02)discard;
    vec3 L=texture2D(tL,u).rgb;vec2 s=L.rg*2.-1.;s-=.004;float h=w.y*500.,km=h*.001;
    vec3 n=normalize(vec3(s.x,sqrt(max(.02,1.-dot(s,s))),-s.y));float lake=smoothstep(.35,.65,m.g);n=normalize(mix(n,vec3(0.,1.,0.),lake));float sky=mix(L.b,1.,lake);sky=.35+.65*sky*sky;
    vec3 K=normalize(vec3(-.62,.62,-.5));float kn=max(0.,dot(n,K)),grain=ns(w.xz*1.7)*.6+ns(w.xz*4.1)*.4;vec2 ai=air(w.xz,km);float r=rainAt(w.xz),wh=1.-smoothstep(.6,1.8,ai.x),real=1.-dot(view,vec4(1.))-v5;
    float dx=.0034,dy=.0053,hk=(texture2D(tH,u+vec2(dx,0.)).r+texture2D(tH,u-vec2(dx,0.)).r+texture2D(tH,u+vec2(0.,dy)).r+texture2D(tH,u-vec2(0.,dy)).r)*.25;float cm=texture(tP,vec3(u,pt)).r;cm=cm*cm*600.;cm*=1.+clamp((km-hk)*1.5,-.92,1.6);
    vec3 c=vec3(0.);vec2 T=texture2D(tT,u).rg;float riv=T.g*(1.-lake);
    if(real>0.){
      vec3 S=normalize(mix(sunW,sunE,u.x));vec2 o=vec2(.0011,.0017);float sh=(texture2D(tS,u).r*2.+texture2D(tS,u+o).r+texture2D(tS,u-o).r+texture2D(tS,u+vec2(o.x,-o.y)).r+texture2D(tS,u-vec2(o.x,-o.y)).r)/6.,nl=max(0.,dot(n,normalize(vec3(S.x,max(S.y,.15),S.z))));
      // ground: green valleys, ochre slopes, pale rock, then the snow that lies there today
      vec3 a=mix(vec3(.23,.37,.17),vec3(.36,.42,.19),smoothstep(350.,1000.,h));a=mix(a,vec3(.47,.42,.27),smoothstep(1000.,1900.,h));a=mix(a,vec3(.55,.51,.46),smoothstep(1900.,2700.,h));a*=.9+.2*grain;
      a=mix(a,vec3(.62,.37,.28),smoothstep(.12,.75,T.r)*.72);
      float steep=1.-n.y,sn=smoothstep(1.,9.,cm+(grain-.5)*7.-steep*9.);sn=max(sn,smoothstep(.35,.8,m.b)*smoothstep(2300.,2900.,h));
      a=mix(a,vec3(.86,.9,.97),sn*(1.-smoothstep(.45,.8,steep)*.35));a=mix(a,vec3(.06,.2,.36),smoothstep(.15,.7,riv)*.85);a=mix(a,vec3(.008,.105,.165),lake);
      vec3 q=a*(sunC*nl*sh+skyC*sky);vec3 V=normalize(eye-w),H=normalize(S+V);q+=lake*sunC*sh*pow(max(0.,H.y),260.)*step(0.,S.y)*.9;
      // night: soft light from the north-west, as on a school map, then the lamps
      vec3 na=mix(vec3(.16,.23,.42),vec3(.72,.83,1.),sn);na=mix(na,vec3(.03,.075,.19),max(lake,smoothstep(.15,.7,riv)*.7));q+=night*na*(kn*kn*.42+.035)*sky*vec3(.40,.58,1.);
      float g1=texture2D(tT,u,1.5).r,g2=textureLod(tT,u,4.).r,g3=textureLod(tT,u,6.).r,tw=hs(floor(w.xz*10.)),fp=max(fwidth(w.x),fwidth(w.z)),nr=1.-smoothstep(.05,.12,fp),lo=clamp(log2(.2/fp),2.2,4.6),pt=mix(1.,mix(lam(w.xz,exp2(floor(lo))),lam(w.xz,exp2(floor(lo)+1.)),smoothstep(0.,1.,fract(lo))),nr*.9);
      float on=smoothstep(tw*.8,tw*.8+.2,lamps);q+=on*(vec3(1.,.58,.23)*pow(T.r,2.8)*mix(3.4,2.7,nr)*pt+vec3(1.,.46,.16)*pow(g1,2.2)*.5*mix(1.,.5,nr))+lamps*(vec3(1.,.42,.15)*pow(g2,2.)*.5+vec3(.9,.34,.2)*pow(g3,2.)*.35);
      q=pow(1.-exp(-q*1.55),vec3(1./2.2));
      vec3 rc=mix(rainC(r),snowC(r),wh)*(.55+.6*kn);float ra=rainOn*smoothstep(.17,.235,r)*mix(.62,.5,night)*(1.+.35*smoothstep(.3,.7,r));q=mix(q,rc*mix(1.,.82,night),min(.9,ra));c+=q*real;
    }
    float li=.56+.66*kn*(.6+.4*sky);vec3 sl=mix(vec3(.17,.23,.40),vec3(.10,.15,.30),lake);
    if(view.x>0.){vec3 q=sl*li*.95;float ra=smoothstep(.16,.215,r);q=mix(q,mix(rainC(r),snowC(r),wh)*(.72+.36*kn),ra*.94);c+=q*view.x;}
    if(view.y>0.)c+=mix(tempC(ai.x)*li,tempC(ai.x)*.62+vec3(.02,.05,.12),lake*.55)*view.y;
    if(view.z>0.)c+=mix(windC(ai.y)*li,windC(ai.y)*.7,lake*.5)*view.z;
    if(view.w>0.){vec3 q=deepC(cm*(1.-lake))*li;q=mix(q,sl*.8,lake);c+=q*view.w;}
    if(v5>0.){vec3 q=mix(vec3(.15,.21,.35),vec3(.86,.91,.99),smoothstep(1.,40.,cm))*(.5+.62*kn*(.6+.4*sky)+.1);if(av>0.){float l=floor(texture2D(tA,u).r*255./40.+.5);vec3 d=l<.5?vec3(.62,.68,.78):l<1.5?vec3(.80,1.,.40):l<2.5?vec3(1.,.95,.10):l<3.5?vec3(1.,.60,.05):l<4.5?vec3(.95,.12,.10):vec3(.42,.02,.10);q=mix(q,d*(.42+.75*kn*(.6+.4*sky)),av*.72);}c+=mix(q,sl*.8,lake)*v5;}
    float gy=dot(c,vec3(.3,.55,.15));c=mix(c,gy*vec3(.30,.38,.60)+vec3(.02,.035,.08),dim);
    gl_FragColor=vec4(c,al);}`},Gm={v:"attribute vec3 normal2;varying vec3 w,n;void main(){w=position;n=normal2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;varying vec3 w,n;${Vd}uniform vec3 wa;uniform float night;void main(){float k=.5+.5*dot(normalize(n),normalize(vec3(-.55,0.,.83)));float d=clamp((w.y+7.)/8.5,0.,1.);vec3 c=wa*(.42+.62*k);gl_FragColor=vec4(mix(back(),c,d*d*(3.-2.*d)),1.);}`},Vm={v:"void main(){gl_Position=vec4(position.xy,1.,1.);}",f:`precision highp float;${Vd}${Bm}void main(){vec3 c=back();c+=(hs(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}`},Hm={v:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;varying vec3 w;${Gd}uniform sampler2D tM;void main(){vec2 u=U(w.xz-vec2(3.,3.));vec2 q=clamp(u,.003,.997);float o=exp(-dot(u-q,u-q)*900.);float s=textureLod(tM,q,7.).r*.55+textureLod(tM,q,5.).r*.45;gl_FragColor=vec4(0.,0.,0.,s*o*.42);}`},Wm={v:"varying vec2 u;void main(){u=vec2(position.x*.5+.5,position.y*.5+.5);gl_Position=vec4(position.xy,0.,1.);}",f:`precision highp float;varying vec2 u;uniform sampler2D tH;uniform vec3 sunW,sunE;void main(){vec3 S=normalize(mix(sunW,sunE,u.x));if(S.y<-.012){gl_FragColor=vec4(0.);return;}
    float h=texture2D(tH,u).r+.02,k=max(S.y,.004)/length(S.xz),v=1.;vec2 d=normalize(S.xz)/vec2(352.,224.);float t=.5;
    for(int i=0;i<72;i++){vec2 q=u+d*t;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)break;float y=h+t*k;if(y>4.6)break;v=min(v,.5+(y-texture2D(tH,q).r)/(t*.05+.09));if(v<0.)break;t+=.42+t*.035;}
    gl_FragColor=vec4(vec3(clamp(v,0.,1.)*smoothstep(-.012,.02,S.y)),1.);}`},Hd={v:`attribute vec4 a,b;attribute vec4 c;uniform vec2 scr;uniform float size,glow;varying vec3 q;varying vec4 k;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a.xyz,1.),B=projectionMatrix*viewMatrix*vec4(b.xyz,1.);vec2 sa=A.xy/A.w*scr*.5,sb=B.xy/B.w*scr*.5,d=sb-sa;float l=length(d);d=l>.01?d/l:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);
    float e=position.x,g=mix(a.w,b.w,e),W=size*c.a*(1.-.6*g)*(1.+glow*1.6);vec4 P=mix(A,B,e);P.xy+=n*position.y*W*.5/(scr*.5)*P.w;q=vec3(position.y,g,W);k=c;gl_Position=P;}`,f:"precision highp float;varying vec3 q;varying vec4 k;uniform float glow,op;void main(){float f=1.-q.y,v=abs(q.x),w=mix(1.,.36,glow),c=1.-smoothstep(w-1.4/max(q.z,1.5),w+.02,v),h=glow*.3*exp(-v*v*5.)*(1.-v);float a=(c+h)*pow(f,mix(1.1,2.,glow))*op;gl_FragColor=vec4(k.rgb*a,a*mix(1.,.15,glow));}"},Wd={v:"attribute vec4 c;uniform float size,glow,dpr;varying vec4 k;varying float s;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);s=size*c.a*(1.+glow*1.9);gl_PointSize=max(1.,s*dpr);k=c;}",f:"precision highp float;varying vec4 k;varying float s;uniform float glow,op;void main(){float d=length(gl_PointCoord-.5)*2.,r=1./(1.+glow*1.9),e=1.5/max(s,2.),c=1.-smoothstep(r-e,r+e*.4,d),h=glow*.42*exp(-d*d*6.)*max(0.,1.-d);vec3 col=mix(k.rgb,vec3(1.),glow*.55*(1.-smoothstep(0.,r,d)));float a=min(1.,c+h)*op;gl_FragColor=vec4(col*a,a*mix(1.,.2+.6*c,glow));}"},Xm={v:"attribute vec4 a;attribute vec2 c;uniform float size;varying float o;void main(){float h=c.x;vec3 F=vec3(sin(h),0.,-cos(h)),R=vec3(cos(h),0.,sin(h));vec4 p=projectionMatrix*viewMatrix*vec4(a.xyz,1.);vec3 q=a.xyz+(R*position.x+F*position.y)*size*p.w;o=c.y;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",f:"precision highp float;varying float o;void main(){gl_FragColor=vec4(vec3(1.)*o,o);}"},$m={v:`precision highp float;precision highp sampler3D;${Gd}${km}uniform sampler2D tH,tM;uniform float time,dpr,wide,big,dom;uniform vec2 mid;uniform vec2 scr;attribute vec4 a;varying float o,sn,e;void main(){
    vec2 dm=vec2(1.,.64)*dom,p=mid+(fract(a.xy-mid/dm)-.5)*dm,u=U(p);bool out_=u.x<0.||u.y<0.||u.x>1.||u.y>1.;float r=rainAt(p),h=textureLod(tH,u,0.).r,on=(out_?0.:1.)*step(a.z*.38+.2,r)*step(.5,textureLod(tM,u,0.).r);sn=step(air(p,h).x,1.+a.w*.4);
    float top=mix(7.5,10.5,smoothstep(40.,200.,dom))+a.w*3.,sp=mix(.95,.16,sn)*(.8+.4*a.w),f=fract(a.w*17.3+time*sp),y=mix(top,h*2.,f);e=position.y;
    vec3 P=vec3(p.x,y,p.y);P.x+=sn*sin(time*.9+a.w*60.)*.7+(1.-sn)*(1.-f)*1.1;vec4 A=projectionMatrix*viewMatrix*vec4(P,1.),B=projectionMatrix*viewMatrix*vec4(P+vec3(.3,2.7*big,0.),1.);
    vec4 Q;if(sn>.5){Q=A;Q.xy+=vec2(position.x,position.y*2.-1.)*wide*.92/(scr*.5)*Q.w;}else{vec2 d=normalize((B.xy/B.w-A.xy/A.w)*scr+1e-4);Q=mix(A,B,position.y);Q.xy+=vec2(-d.y,d.x)*position.x*wide*.66/(scr*.5)*Q.w;}
    e=position.y*2.-1.;o=on*smoothstep(0.,.12,f)*smoothstep(1.,.93,f);vX=position.x;gl_Position=on>.5?Q:vec4(2.,2.,2.,1.);}`.replace("varying float o,sn,e;","varying float o,sn,e,vX;"),f:"precision highp float;varying float o,sn,e,vX;uniform float op,lite;void main(){float a=sn>.5?1.-smoothstep(.45,1.,length(vec2(vX,e))):(.5-.5*e);a*=o*op;vec3 c=mix(mix(vec3(.13,.36,.80),vec3(.72,.88,1.),lite),vec3(1.),sn);gl_FragColor=vec4(c*a,a);}"},qm={v:"attribute vec4 a;attribute float s;uniform float time,mn;varying vec2 p;varying vec2 k;void main(){p=position.xy;k=vec2(a.w,s);vec3 q=a.xyz+vec3(position.x,0.,position.y)*max(s,mn);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",f:"precision highp float;varying vec2 p,k;uniform float time,op;void main(){float d=length(p),f=0.;for(int i=0;i<3;i++){float t=fract(time*.22+float(i)/3.);float w=.03+.02*t;f+=(1.-smoothstep(w*.3,w,abs(d-t)))*(1.-t)*(1.-t);}f+=1.-smoothstep(.05,.075,d);f=min(1.,f)*k.x*op;gl_FragColor=vec4(vec3(1.,.55,.12)*f,f);}"},Ym={v:"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:"precision highp float;uniform vec4 col;void main(){gl_FragColor=vec4(col.rgb*col.a,col.a);}"},Zm={v:"attribute vec3 a,b;attribute float c;uniform vec2 scr;uniform float size;varying vec3 q;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*scr;float l=length(d);d=l>.01?d/l:vec2(1.,0.);float e=position.x,s=c>2.5?max(1.1,size*.42):size;vec4 P=mix(A,B,e);P.xy+=(vec2(-d.y,d.x)*position.y*s+d*(e*2.-1.)*s*.35)/scr*P.w;q=vec3(position.y,c,s);gl_Position=P;}",f:"precision highp float;varying vec3 q;uniform float op;void main(){vec3 c=q.y<.5?vec3(.05,.36,.98):q.y<1.5?vec3(.92,.09,.14):q.y<2.5?vec3(.05,.06,.10):vec3(.36,.43,.60);float a=(1.-smoothstep(1.-1.6/max(q.z,1.7),1.,abs(q.x)))*op*(q.y>2.5?.8:1.);gl_FragColor=vec4(c*a,a);}"},Jm={v:"attribute vec4 a,b;uniform vec2 scr;uniform float size;varying vec2 q;varying float k;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a.xyz,1.),B=projectionMatrix*viewMatrix*vec4(b.xyz,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*scr;float l=length(d);d=l>.01?d/l:vec2(1.,0.);float e=position.x;vec4 P=mix(A,B,e);P.xy+=vec2(-d.y,d.x)*position.y*size/scr*P.w;q=vec2(position.y,0.);k=mix(a.w,b.w,e);gl_Position=P;}",f:"precision highp float;varying vec2 q;varying float k;uniform float op;void main(){float a=(1.-smoothstep(.35,1.,abs(q.x)))*k*op;gl_FragColor=vec4(vec3(1.)*a,a);}"};var vr=Math.PI/180,Ih=(i,t)=>{let e=(t*3600-169028.66)/1e4,n=(i*3600-26782.5)/1e4;return[(260007237e-2+211455.93*n-10938.51*n*e-.36*n*e*e-44.54*n*n*n-26e5)/1e3,(120014707e-2+308807.95*e+3745.25*n*n+76.63*e*e-194.56*n*n*e+119.79*e*e*e-12e5)/1e3]},xa=(i,t)=>{let e=i/1e3,n=t/1e3;return[(2.6779094+4.728982*e+.791484*e*n+.1306*e*n*n-.0436*e*e*e)*100/36,(16.9023892+3.238272*n-.270978*e*e-.002528*n*n-.0447*e*e*n-.014*n*n*n)*100/36]};function Xd(i,t,e=46.8){let n=i/864e5-10957.5,s=(357.529+.98560028*n)*vr,r=280.459+.98564736*n,a=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*vr,o=23.439*vr,c=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),h=Math.asin(Math.sin(o)*Math.sin(a)),f=((18.697374558+24.06570982441908*n)*15+t)*vr-c,v=e*vr,x=Math.sin(v)*Math.sin(h)+Math.cos(v)*Math.cos(h)*Math.cos(f),d=-Math.cos(h)*Math.sin(f),g=Math.cos(v)*Math.sin(h)-Math.sin(v)*Math.cos(h)*Math.cos(f);return[d,x,-g]}var Lo=(i,t,e)=>Math.asin(Xd(i,t,e)[1])/vr;function Do(i,t,e){let n=a=>Lo(a,t,e)+.833,s=i+432e5+(15-t)*24e4*1,r=(a,o)=>{let c=n(o)>0;for(let h=0;h<24;h++){let f=(a+o)/2;n(f)>0===c?o=f:a=f}return(a+o)/2};return[r(i,s),r(s,i+864e5)]}var Km={1:[2,0,0,0,"Sunny","Clear"],2:[2,1,0,0,"Mostly sunny","Mostly clear"],3:[1,1,0,0,"Partly sunny","Partly cloudy"],4:[1,2,0,0,"Mostly cloudy"],5:[0,2,0,0,"Cloudy"],6:[1,1,1,0,"Sun and a few showers","A few showers"],7:[1,1,1,1,"Sun and a little sleet","A little sleet"],8:[1,1,0,1,"Sun and snow showers","Snow showers"],9:[0,2,1,0,"Rain showers"],10:[0,2,1,1,"Sleet showers"],11:[0,2,0,1,"Snow showers"],12:[1,1,1,0,"Sun, later thunder","Thunder possible",1],13:[1,1,2,0,"Sun, later thunder","Thunder possible",1],14:[0,2,1,0,"Light rain"],15:[0,2,1,1,"Light sleet"],16:[0,2,0,1,"Light snow"],17:[0,2,2,0,"Rain at times"],18:[0,2,1,1,"Sleet at times"],19:[0,2,0,2,"Snow at times"],20:[0,2,3,0,"Rain"],21:[0,2,2,2,"Sleet"],22:[0,2,0,3,"Heavy snow"],23:[0,2,1,0,"Thunderstorms","",1],24:[0,2,2,0,"Thunderstorms","",1],25:[0,2,3,0,"Heavy thunderstorms","",1],26:[2,1,0,0,"High clouds"],27:[0,1,0,0,"High fog","",0,1],28:[0,0,0,0,"Fog","",0,2],29:[1,1,1,0,"A few showers"],30:[1,1,0,1,"A few snow showers"],31:[1,1,1,1,"A few sleet showers"],32:[0,2,1,0,"Some showers"],33:[0,2,2,0,"Frequent rain"],34:[0,2,0,2,"Frequent snow"],35:[0,2,0,0,"Cloudy and dry"]};function Ph(i){if(i==null)return null;let t=Km[i%100]||(i%100>35?[1,1,1,0,"Thunder and showers","",1]:Km[5]),e=i>100;return{s:t[0],c:t[1],r:t[2],f:t[3],t:t[6]||0,g:t[7]||0,night:e,say:e&&t[5]?t[5]:t[4]}}function _a(i,t=""){if(!i)return'<svg viewBox="0 0 32 32"></svg>';let e=i.r||i.f,n=e||i.t?-3:1,s=[];if(i.s&&!i.g){let r=!i.c,a=r?16:12,o=r?16:11+(e?-1:1),c=r?6.5:i.s===2?6:5;if(i.night)s.push(`<path d="M${a+c*.35} ${o-c}a${c} ${c} 0 1 0 ${c*.72} ${c*1.5}a${c*.86} ${c*.86} 0 0 1 ${-c*.72} ${-c*1.5}z" fill="#ffe9a8"/>`);else if(s.push(`<circle cx="${a}" cy="${o}" r="${c}" fill="#ffc93d"/>`),i.s===2)for(let h=0;h<8;h++){let f=h*45*vr,v=Math.cos(f),x=Math.sin(f);!r&&v>.5&&x>-.5||s.push(`<path d="M${(a+v*(c+2)).toFixed(1)} ${(o+x*(c+2)).toFixed(1)}L${(a+v*(c+4.5)).toFixed(1)} ${(o+x*(c+4.5)).toFixed(1)}" stroke="#ffc93d" stroke-width="2" stroke-linecap="round"/>`)}}if(i.c){let r=i.s===2?.72:1;s.push(`<path transform="translate(${r<1?9:1} ${(r<1?9:2.5)+n}) scale(${r})" d="M8 21a5.200 5.200 0 0 1-.5-10.400A7.500 7.500 0 0 1 22 9.500 5.800 5.800 0 0 1 23 21z" fill="${i.c===2&&(e||!i.s)?"#aebbd6":"#dbe4f5"}"/>`)}if(i.g)for(let r=0;r<3;r++)s.push(`<path d="M${6+r%2*2} ${(i.g===1?25:11)+r*(i.g===1?3.2:5)}h${20-r%2*3}" stroke="#c3cfe6" stroke-width="${i.g===1?1.8:2.6}" stroke-linecap="round"/>`);if(e){let r=Math.min(3,i.r+i.f),a=[];if(i.r&&i.f)a.push("r","f","r");else for(let o=0;o<r;o++)a.push(i.r?"r":"f");a.forEach((o,c)=>{let h=17+(c-(a.length-1)/2)*6.5;s.push(o==="r"?`<path d="M${h+1.2} 22.500l-2.200 6.500" stroke="#4ea2ff" stroke-width="2.600" stroke-linecap="round"/>`:`<g stroke="#f7a3ec" stroke-width="1.700" stroke-linecap="round"><path d="M${h} 22.500v6M${h-2.6} 24l5.200 3M${h+2.6} 24l-5.200 3"/></g>`)})}return i.t&&s.push('<path d="M17.500 17l-4 6.500h3.400l-1.800 6 5.700-8h-3.400l2-4.500z" fill="#ffd84a" stroke="#1b2a55" stroke-width=".8"/>'),`<svg viewBox="0 0 32 32" aria-hidden="true"${t}>${s.join("")}</svg>`}var fi=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Un=(i,t,e)=>i+(t-i)*e,$d=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),ZM={Z\u00FCrich:"Zurich",Gen\u00E8ve:"Geneva",Luzern:"Lucerne","Biel/Bienne":"Biel","Davos Platz":"Davos","Laax GR 2":"Laax"},JM=i=>i<=40/255?0:2**((i*255-40)/60)-1,jm=[-40,-15,-60,-40,-100,-40,-100,-40],Qm=[100,30,260,100,200,80,200,80];function t0(i){let t={map:null,F:null,RF:null,RAD:null,r0:0,rn:145,mv:null,SN:null,st:[],s0:0,places:[],names:[]},e=(d,g,S,u)=>{let m=fi((d+118)/360*S-.5,0,S-1.001),E=fi((100-g)/230*u-.5,0,u-1.001),R=m|0,A=E|0;return[A*S+R,m-R,E-A]},n=d=>{let g=fi((d-t.map.t0)/3600,0,t.map.n-1.001),S=g|0;return[S,g-S]},s=(d,g,S,u,m,E,R)=>{let A=R*t.map.grid[1]*8,N=I=>{let _=g*A+I*8+d;return Un(t.F[_],t.F[_+A],S)};return Un(Un(N(u),N(u+1),m),Un(N(u+R),N(u+R+1),m),E)/255*Qm[d]+jm[d]};t.air=(d,g,S,u,m)=>{let E=t.map.grid[0],[R,A,N]=e(d,g,E,t.map.grid[1]),[I,_]=n(u),M=H=>s(H,I,_,R,A,N,E)+s(H+1,I,_,R,A,N,E)*S;return m?[M(4),M(6)]:[M(0),Math.max(0,M(2))]},t.field=(d,g)=>{let[S,u]=t.map.grid,m=S*u,[E,R]=n(d);g||(g=new Float32Array(m*4));for(let A=0;A<m;A++)for(let N=0;N<4;N++){let I=(E*m+A)*8+4+N;g[A*4+N]=Un(t.F[I],t.F[I+m*8],R)/255*Qm[4+N]+jm[4+N]}return g},t.blow=(d,g,S,u,m)=>{let E=t.map.grid[0],[R,A,N]=e(g,S,E,t.map.grid[1]),I=_=>Un(Un(d[R*4+_],d[R*4+4+_],A),Un(d[(R+E)*4+_],d[(R+E)*4+4+_],A),N);return m[0]=I(0)+I(1)*u,m[1]=I(2)+I(3)*u,m},t.end=()=>t.r0+(t.rn-1)*600,t.fm=d=>{let g=fi((d-t.end())/3600+1);return g*g*(3-2*g)};let r=(d,g,S,u,m,E)=>{u=fi(u,0,g-1.001),m=fi(m,0,S-1.001);let R=u|0,A=m|0,N=u-R,I=m-A,_=E+A*g+R;return Un(Un(d[_],d[_+1],N),Un(d[_+g],d[_+g+1],N),I)},a=[0,0],o=(d,g,S)=>r(t.RAD,352,224,g+115.5,96.5-S,d*78848),c=(d,g,S)=>{let[u,m,E]=t.map.rain;return r(t.RF,u,m,(g+118)/E-.5,(100-S)/E-.5,d*u*m)};t.step=(d,g)=>{let S=g?t.map.n:t.rn,u=fi(g?(d+1800-t.map.t0)/3600:(d-t.r0)/600,0,S-1.001),m=u|0;return[m,u-m,(g?t.map.mv:t.mv)?.[m]||a]},t.rain=(d,g,S)=>{let u=t.r0?t.fm(S):1,m=(R,[A,N,[I,_]])=>Un(R(A,d-I*N,g-_*N),R(A+1,d+I*(1-N),g+_*(1-N)),N),E=0;return u<1&&(E=m(o,t.step(S))),u>0&&t.RF&&(E=Un(E,m(c,t.step(S,1)),u)),JM(E/255)},t.sk=d=>{let g=t.map?.snow;return g?fi((d-g.t0)/g.step,0,g.n-1.001):0},t.deep=(d,g,S,u=Date.now()/1e3)=>{if(!t.SN)return null;let m=t.sk(u),E=m|0,R=I=>r(t.SN,352,224,d+115.5,96.5-g,I*78848),A=Un(R(E),R(E+1),m-E)/255,N=(i(d+1.2,g)+i(d-1.2,g)+i(d,g+1.2)+i(d,g-1.2))/4;return A*A*600*(1+fi((S-N)*1.5,-.92,1.6))};let h=(d,g,S,u,m)=>{if(!t.F)return null;let E=u;for(;E<144&&S[E]==null;)E++;let R=t.s0+E*600,A=N=>t.air(d.X,d.Y,d.h/1e3,N)[g];return Math.max(g?0:-99,A(m)+(S[E]-A(R))*Math.exp(-(R-m)/10800))};t.stat=(d,g,S)=>{let u=g?d.g:d.t;if(!u)return null;let m=(S-t.s0)/600,E=144;for(;E>0&&u[E]==null;)E--;if(m<E){let N=Math.max(0,m)|0,I=u[N],_=u[N+1];return I==null&&_==null?h(d,g,u,N,S):I==null?_:_==null?I:Un(I,_,fi(m-N))}if(!t.F||m<E+1)return u[E];let R=t.s0+E*600,A=Math.exp(-(S-R)/10800);return Math.max(g?0:-99,t.air(d.X,d.Y,d.h/1e3,S)[g]+(u[E]-t.air(d.X,d.Y,d.h/1e3,R)[g])*A)},t.near=(d,g,S)=>d.st&&(g===0||d.st.g)?t.stat(d.st,g,S):t.F?t.air(d.x,d.y,d.h/1e3,S)[g]:null;let f=(d,g,S)=>{let u=d.v,m=fi((S-u.t0)/3600,0,u.n-1.001),E=m|0,R=u.v[g][E],A=u.v[g][E+1];return R==null?A:A==null?R:Un(R,A,m-E)};t.val=(d,g,S,u)=>{if(!d.v||S<=u)return t.near(d,g,S);let m=g?3:0,E=f(d,m,S);return E==null?t.near(d,g,S):Math.max(g?0:-99,E+(t.near(d,g,u)-f(d,m,u))*Math.exp(-(S-u)/10800))},t.mm=(d,g,S)=>{let u=d.v?fi((g-S-7200)/7200):0;return u<=0?t.rain(d.x,d.y,g):u>=1?f(d,1,g+1800)??0:Un(t.rain(d.x,d.y,g),f(d,1,g+1800)??0,u)},t.turn=(d,g,S=!0)=>{let u=t.mm(d,g,g)>.1,m=R=>t.mm(d,R,g)>.1,E=d.v&&S?d.v.t0+(d.v.n-2)*3600:t.end()-1800;for(let R=g+600;R<Math.min(E,g+10800);R+=600)if(m(R)!==u&&m(R+600)!==u)return{wet:u,t:R};for(let R=g+10800;R<E;R+=3600)if(m(R)!==u)return{wet:u,t:R};return{wet:u,t:null,end:E}},t.sym=(d,g)=>{if(!d.v)return null;let S=Math.floor((g-d.v.t0)/3600),u=d.v.v[5];for(let m=Math.max(0,S);m<Math.min(u.length,S+7);m++)if(u[m]!=null)return u[m];for(let m=Math.min(u.length-1,S);m>=0;m--)if(u[m]!=null)return u[m];return null},t.dir=(d,g)=>d.v?d.v.v[4][Math.round(fi((g-d.v.t0)/3600,0,d.v.n-1))]:null,t.wind=(d,g)=>d.v?f(d,2,g):null;let v=["Z\xFCrich","Gen\xE8ve","Bern","Basel","Lugano","Zermatt","Davos Platz","Jungfraujoch","Luzern","Chur","St. Gallen","Sion","S\xE4ntis","Lausanne","St. Moritz","Interlaken","Locarno","Scuol","Neuch\xE2tel","Altdorf UR","La Chaux-de-Fonds","Andermatt","Fribourg","Verbier","Schaffhausen","Titlis","Matterhorn","Winterthur","Del\xE9mont","Bellinzona","Brig","Thun","Glarus","Aarau","Montreux","Gstaad","Arosa","Biel/Bienne","Olten","Zug","Martigny","Grindelwald","Saas-Fee","Poschiavo","Laax GR 2","Solothurn","Yverdon-les-Bains","Frauenfeld","Rigi Kulm","Pilatus","Piz Bernina","Dufourspitze","Eiger"];t.setPlaces=(d,g)=>{let S=new Map,u=new Map(v.map((R,A)=>[R,A])),m=new Map;for(let R of g){let A=R.split(",")[0];S.set(A,(S.get(A)||0)+1)}t.places=d.map(([R,A,N,I,_,M,H])=>{let U=R.replace(/ \d+( .*)?$/,""),P=(ZM[U]||U).replace(/ (AG|AI|AR|BE|BL|BS|FR|GE|GL|GR|JU|LU|NE|NW|OW|SG|SH|SO|SZ|TG|TI|UR|VD|VS|ZG|ZH|FL)$/,"").replace(/ (SAC|CAS|UTOE)$/,""),Z=/h[üu]tte|cabane|capanna|chamanna|biwak|bivouac|refuge|rifugio|SAC|CAS|UTOE|berghaus/i.test(R),z=S.get(R)||S.get(U)||0;return{name:R,nm:P,type:A,h:N,x:I,y:_,zip:M||"",i:H,hut:Z,peak:A===3&&!Z,rank:u.has(R)?u.get(R):A===2?1e3-z*3+(R===U?0:300):700-N/12+(Z?400:0)+(N<1500?300:0),key:$d(R+" "+P)}});let E=t.places.slice().sort((R,A)=>R.rank-A.rank||+R.zip-+A.zip);t.names=E.filter(R=>{let A=R.nm+(R.type===3);return m.has(A)&&Math.hypot(m.get(A).x-R.x,m.get(A).y-R.y)<25?!1:(m.set(A,R),!0)}),x()};let x=()=>{for(let d of t.names){d.st=null;let g=3;if(d.x)for(let S of t.st){let u=Math.hypot(S.X-d.x,S.Y-d.y);u<g&&Math.abs(S.h-d.h)<130&&(g=u,d.st=S)}}};return t.link=x,t.find=d=>{let g=$d(d);if(!g)return[];if(/^\d+$/.test(g))return t.places.filter(u=>u.zip.startsWith(g)).sort((u,m)=>u.zip-m.zip||u.rank-m.rank).slice(0,7);let S=[];for(let u of t.names){let m=(" "+u.key).indexOf(" "+g);if(m<0){g.length>2&&u.key.includes(g)&&S.push([3e4+u.rank,u]);continue}S.push([(m?9e3:$d(u.nm)===g?-2e3:0)+u.rank,u])}return S.sort((u,m)=>u[0]-m[0]).slice(0,7).map(u=>u[1])},t.closest=(d,g,S)=>{let u=1e9,m=null;for(let E of t.places){if(S&&E.type!==S)continue;let R=Math.hypot(E.x-d,E.y-g)+(E.type===3?.5:0);R<u&&(u=R,m=E)}return[m,u]},t}var Yt=i=>document.getElementById(i),Ie=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Je=(i,t,e)=>(e=Ie((e-i)/(t-i)),e*e*(3-2*e)),an=(i,t,e)=>i+(t-i)*e,Mn=i=>Math.round(i).toLocaleString("en-US"),yr=Math.PI/180,$t=1440,KM=.002,r0=new URLSearchParams(location.search),qd=matchMedia("(prefers-reduced-motion:reduce)").matches,Ke=Math.min(Math.max(screen.width,innerWidth),Math.max(screen.height,innerHeight))<700,Ui=r0.has("still"),pi=document.querySelector("meta[name=live]").content,jM=!!pi,Ji=async i=>{let t=jM&&i.startsWith("data/"),e=await fetch(t?i+".gz":i);if(!e.ok)throw Error(i+" "+e.status);return t?new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e.arrayBuffer()},ms=async i=>{let t=await fetch(i);if(!t.ok)throw Error(i+" "+t.status);return t.json()},No={train:[1,.23,.19],tram:[1,.83,.1],boat:[1,1,1],cable:[1,.42,.84],bus:[1,.83,.1]},e0=["train","tram","boat","cable","bus"],Lh=["Train","Tram","Boat","Cable car","Bus"],n0=decodeURIComponent(location.hash.slice(1)),Ze=(()=>{let i={};try{i=JSON.parse(localStorage.getItem("swissnow")||"{}")}catch{}return{d:i,save(){try{localStorage.setItem("swissnow",JSON.stringify(i))}catch{}}}})(),Yd=(i,t,e)=>new X(...Xd(i,t,e)),Mr=i=>`rgb(${i.map(t=>Math.round(t*255))})`,rn=i=>String(i).replace(/[&<]/g,t=>t==="&"?"&amp;":"&lt;"),ks=[["live","Real view"],["rain","Rain and snow"],["temperature","Temperature"],["wind","Wind"],["snow","Snow depth"],["ski","Skiing"]],Zn=5,zs={ski:["Ski areas","#ffffff","#1b2340"],aval:["Avalanche danger","#ffa21a","#1b2340"],top:["","#ffffff","#1b2340"],train:["Trains",Mr(No.train),"#fff"],bus:["Buses and trams",Mr(No.bus),"#1b2340"],boat:["Boats and cable cars",Mr(No.cable),"#1b2340"],plane:["Planes","#ffffff","#1b2340"],fall:["Rain and snow","#5aa6ff","#0b1a3c"],quake:["Earthquakes","#ff9320","#1b2340"]},Dh=["","Heaviest rain and snow","Warmest and coldest","Strongest gusts","Deepest snow"],QM=["none","low","moderate","considerable","high","very high"],i0=["#9fb0cc","#ccff66","#fff21a","#ff9a0d","#f21f1a","#6b051a"],s0=(i,t)=>i==="ski"?t===Zn:i==="aval"?t>=4:i==="top"?t>0&&t<Zn:t!==Zn?i!=="fall"||t===0:i==="train"||i==="boat";async function tS(){let i=async(l,p)=>{let y=await(await fetch(l)).blob(),C={colorSpaceConversion:"none",premultiplyAlpha:"none"};return createImageBitmap(y,Ke?{...C,resizeWidth:p/2,resizeQuality:"high"}:C)},[t,e,n,s,r,a,o,c]=await Promise.all([Ji("data/h.bin"),ms("data/border.json"),ms("data/day.json"),i("data/land.avif",3520),i("data/mask.webp",3520),i("data/town.avif",3520),zd("data/rail",Ji),zd("data/bus",Ji)]),h=new Int16Array(t),f=705,v=449,x=(l,p)=>{let y=Ie((l+116)*2,0,f-1.001),C=Ie((97-p)*2,0,v-1.001),b=y|0,D=C|0,k=y-b,B=C-D,W=D*f+b;return((h[W]*(1-k)+h[W+1]*k)*(1-B)+(h[W+f]*(1-k)+h[W+f+1]*k)*B)/1e3};o.lift(x),c.lift(x);let d=Date.UTC(...o.J.day0.split("-").map((l,p)=>p===1?l-1:+l)),g=+new Intl.DateTimeFormat("en",{timeZone:"Europe/Zurich",timeZoneName:"shortOffset"}).formatToParts(d+432e5).find(l=>l.type==="timeZoneName").value.replace(/[^\d+-]/g,"")*60,S=d-g*6e4,u=()=>(Date.now()+E-S)/6e4,m=l=>S+l*6e4,E=0,R=l=>{let p=o.J.days*$t;for(;l>=p;)l-=7*$t;return l},A=l=>{let p=(Math.floor(l)%$t+$t)%$t;return`${String(p/60|0).padStart(2,"0")}:${String(p%60).padStart(2,"0")}`},N=l=>new Date(d+Math.floor(l/$t)*864e5).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),I=(l,p="short")=>new Date(d+Math.floor(l/$t)*864e5).toLocaleDateString("en-GB",{weekday:p,timeZone:"UTC"}),_=l=>(l*1e3-S)/6e4,M=u(),H=null,U="live",P=t0(x),Z=()=>m(u())/1e3,z=Yt("c"),j=new Th({canvas:z,antialias:!0,powerPreference:"high-performance"});j.autoClear=!1,j.outputColorSpace=lr;let ot=new ta,nt=new qn(26,1,5,3e3),et=Math.min(8,j.capabilities.getMaxAnisotropy()),xt=(l,p=!0)=>{let y=new kn(l);return y.flipY=!1,y.colorSpace=Ni,y.generateMipmaps=p,y.minFilter=p?ps:En,y.anisotropy=et,y.needsUpdate=!0,y},ct=(l,p,y)=>{let C=new Uint16Array(l*p);for(let D=0;D<C.length;D++)C[D]=_o.toHalfFloat(y(D));let b=new hr(C,l,p,Os,ui);return b.minFilter=b.magFilter=En,b.needsUpdate=!0,b},_t=ct(f,v,l=>h[l]/1e3),Ft=new cr(new Uint8Array(1),1,1,1);Ft.format=Os,Ft.needsUpdate=!0;let Wt=new zn(Ke?704:1408,Ke?448:896,{depthBuffer:!1}),It={tL:{value:xt(s)},tM:{value:xt(r)},tT:{value:xt(a)},tH:{value:_t},tS:{value:Wt.texture},tP:{value:Ft},pt:{value:0},tA:{value:ct(1,1,()=>0)},v5:{value:0},av:{value:0},dim:{value:0},rA:{value:new X},fA:{value:new X},rv:{value:new Kt},fv:{value:new Kt},tR:{value:Ft},tF:{value:Ft},tG:{value:Ft},view:{value:new $e},gt:{value:0},fm:{value:0},lite:{value:0},sunW:{value:new X},sunE:{value:new X},sunC:{value:new X},skyC:{value:new X},bg0:{value:new X},bg1:{value:new X},wa:{value:new X},night:{value:0},glow:{value:0},lamps:{value:0},rainOn:{value:0},time:{value:0},eye:{value:nt.position},res:{value:new Kt},scr:{value:new Kt},dpr:{value:1},px:{value:1}},lt=(l,p={},y={})=>new wi({vertexShader:l.v,fragmentShader:l.f,uniforms:{...It,...p},...y}),at={transparent:!0,depthWrite:!1,blending:Uc,blendSrc:yo,blendDst:ha,blendSrcAlpha:yo,blendDstAlpha:ha},pt=(l,p,y=0,C=ai)=>{let b=new C(l,p);return b.frustumCulled=!1,b.renderOrder=y,ot.add(b),b},At=new Pn().setAttribute("position",new un([-1,-1,0,3,-1,0,-1,3,0],3));pt(At,lt(Vm,{},{depthTest:!1,depthWrite:!1}),-10);{let l=new fr(520,392);l.rotateX(-Math.PI/2),l.translate(60,-9,15),pt(l,lt(Hm,{},{transparent:!0,depthWrite:!1}),-9)}let vt=(()=>{let l=document.createElement("canvas");l.width=f,l.height=v;let p=l.getContext("2d",{willReadFrequently:!0});p.beginPath();for(let D of e)D.forEach((k,B)=>p[B?"lineTo":"moveTo"]((k[0]/1e3+116)*2+.5,(97-k[1]/1e3)*2+.5));p.fill("evenodd");let y=p.getImageData(0,0,f,v).data;p.lineWidth=5,p.stroke();let C=p.getImageData(0,0,f,v).data,b=new Uint8Array(f*v);for(let D=0;D<b.length;D++)b[D]=(y[D*4+3]>127?1:0)|(C[D*4+3]>0?2:0);return b})(),Lt=(l,p)=>{let y=Math.round((l+116)*2),C=Math.round((97-p)*2);return y>=0&&C>=0&&y<f&&C<v&&(vt[C*f+y]&1)===1};{let l=new Float32Array(f*v*3),p=[];for(let W=0,Y=0;W<v;W++)for(let dt=0;dt<f;dt++,Y++)l[Y*3]=dt/2-116,l[Y*3+1]=h[Y]*KM,l[Y*3+2]=W/2-97;let y=Ke?2:1;for(let W=0;W+y<v;W+=y)for(let Y=0;Y+y<f;Y+=y){let dt=W*f+Y,tt=dt+y,G=dt+y*f,q=G+y;(vt[dt]|vt[tt]|vt[G]|vt[q])&2&&p.push(dt,G,tt,tt,G,q)}let C=new Pn;C.setAttribute("position",new yn(l,3)),C.setIndex(new yn(new Uint32Array(p),1)),pt(C,lt(zm,{},{alphaToCoverage:!0}),1);let b=[],D=[],k=[];for(let W of e){let Y=[];for(let q=0;q<W.length;q++){let $=W[q],st=W[(q+1)%W.length],yt=Math.max(1,Math.ceil(Math.hypot(st[0]-$[0],st[1]-$[1])/400));for(let gt=0;gt<yt;gt++)Y.push([an($[0],st[0],gt/yt)/1e3,an($[1],st[1],gt/yt)/1e3])}let dt=0;Y.forEach((q,$)=>{let st=Y[($+1)%Y.length];dt+=q[0]*st[1]-st[0]*q[1]});let tt=dt>0?1:-1,G=Y.length;for(let q=0;q<G;q++){let $=Y[q],st=Y[(q+G-4)%G],yt=Y[(q+4)%G],gt=yt[0]-st[0],it=yt[1]-st[1],ee=Math.hypot(gt,it)||1,wt=b.length/3;b.push($[0],x(...$)*2-.03,-$[1],$[0],-7,-$[1]);for(let Ae=0;Ae<2;Ae++)D.push(it/ee*tt,0,gt/ee*tt);let ie=q===G-1?wt-(G-1)*2:wt+2;k.push(wt,wt+1,ie,ie,wt+1,ie+1)}}let B=new Pn;B.setAttribute("position",new un(b,3)),B.setAttribute("normal2",new un(D,3)),B.setIndex(k),pt(B,lt(Gm,{},{side:Gn}),0)}let kt=new ta,qt=new pr,ge=new ai(At,lt(Wm,{},{depthTest:!1,depthWrite:!1}));ge.frustumCulled=!1,kt.add(ge);{let l=[],p=o.sm.length,y=new Set;for(let b=0;b<p;b++)if(o.sm[b]!==2)for(let D=o.so[b];D+1<o.so[b+1];D++){let k=o.X[D],B=o.Y[D],W=o.X[D+1],Y=o.Y[D+1],dt=k<W||k===W&&B<Y?`${k},${B},${W},${Y}`:`${W},${Y},${k},${B}`;y.has(dt)||!Lt(k,B)||!Lt(W,Y)||(y.add(dt),l.push(k,o.Z[D]*2+.12,-B,W,o.Z[D+1]*2+.12,-Y))}let C=new Pn;C.setAttribute("position",new un(l,3));var ce=pt(C,lt(Ym,{col:{value:new $e(1,.8,.75,.2)}},at),2,io)}let ae=new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),Pe=[0,2,1,1,2,3],ye={depthFunc:Jr},Oe=(l,p,y)=>{let C=new Xi;C.setAttribute("position",new yn(ae,3)),C.setIndex(Pe);let b={};for(let B of["a","b","c"])b[B]=new oi(new Float32Array(l*4),4),b[B].setUsage(da),C.setAttribute(B,b[B]);C.instanceCount=0;let D={size:{value:p}},k=[pt(C,lt(Hd,{...D,op:{value:1}},at),y),pt(C,lt(Hd,{...D,op:{value:.3}},{...at,...ye}),y)];return{g:C,at:b,n:0,max:l,u:D,m:k}},we=(l,p,y,C=.4)=>{let b=new Pn,D={p:new yn(new Float32Array(l*3),3),c:new yn(new Float32Array(l*4),4)};for(let W in D)D[W].setUsage(da);b.setAttribute("position",D.p),b.setAttribute("c",D.c);let k={size:{value:p}},B=[pt(b,lt(Wd,{...k,op:{value:1}},at),y,na)];return C&&B.push(pt(b,lt(Wd,{...k,op:{value:C}},{...at,...ye}),y,na)),{g:b,at:D,n:0,max:l,u:k,m:B}},on=we(9e3,2.6,3,0),Ve=Oe(16e3,3,4),ln=we(3200,5,5),Sn=Oe(2600,2,7),Ln=l=>{for(let p in l.at){let y=l.at[p];y.clearUpdateRanges(),y.addUpdateRange(0,l.n*y.itemSize),y.needsUpdate=!0}l.g.isInstancedBufferGeometry?l.g.instanceCount=l.n:l.g.setDrawRange(0,l.n)},V=(l,p,y,C,b,D,k,B,W,Y,dt)=>{if(l.n>=l.max)return;let tt=l.n++*4,{a:G,b:q,c:$}=l.at;G.array[tt]=p,G.array[tt+1]=y,G.array[tt+2]=C,G.array[tt+3]=b,q.array[tt]=D,q.array[tt+1]=k,q.array[tt+2]=B,q.array[tt+3]=W,$.array[tt]=Y[0],$.array[tt+1]=Y[1],$.array[tt+2]=Y[2],$.array[tt+3]=dt},Hn=(l,p,y,C,b,D)=>{if(l.n>=l.max)return;let k=l.n++,B=l.at.p.array,W=l.at.c.array;B[k*3]=p,B[k*3+1]=y,B[k*3+2]=C,W[k*4]=b[0],W[k*4+1]=b[1],W[k*4+2]=b[2],W[k*4+3]=D},Ne=new Xi;{let l=new ra([[0,1],[.13,.72],[.13,.3],[1,-.22],[1,-.42],[.13,-.12],[.1,-.62],[.38,-.84],[.38,-1],[0,-.88],[-.38,-1],[-.38,-.84],[-.1,-.62],[-.13,-.12],[-1,-.42],[-1,-.22],[-.13,.3],[-.13,.72]].map(y=>new Kt(...y))),p=new go(l);Ne.setAttribute("position",p.attributes.position),Ne.setIndex(p.index)}let Ue=new oi(new Float32Array(800),4),Nt=new oi(new Float32Array(400),2);Ne.setAttribute("a",Ue),Ne.setAttribute("c",Nt),Ne.instanceCount=0;let dn={size:{value:1}},ue=pt(Ne,lt(Xm,dn,{...at,side:Gn}),8),de=Ke?26e3:9e4,L=new Xi;{L.setAttribute("position",new un([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),L.setIndex([0,1,2,2,1,3]);let l=new Float32Array(de*4),p=7,y=()=>(p=p*16807%2147483647)/2147483647;for(let C=0;C<l.length;C++)l[C]=y();L.setAttribute("a",new oi(l,4)),L.instanceCount=de}let w={op:{value:0},wide:{value:1.6},big:{value:1},dom:{value:352},mid:{value:new Kt(60,15)}},Q=pt(L,lt($m,w,{...at,side:Gn}),6),Mt=new Xi;Mt.setAttribute("position",new yn(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),Mt.setIndex([0,1,2,2,1,3]);let mt=new oi(new Float32Array(400),4),Dt=new oi(new Float32Array(100),1);Mt.setAttribute("a",mt),Mt.setAttribute("s",Dt),Mt.instanceCount=0;let Ot={op:{value:1},mn:{value:5}},ft=pt(Mt,lt(qm,Ot,{...at,depthTest:!1,side:Gn}),6),ut=Ke?700:1700,Et=7,Zt=new Xi;Zt.setAttribute("position",new yn(ae,3)),Zt.setIndex(Pe);let F=new oi(new Float32Array(ut*Et*4),4),ht=new oi(new Float32Array(ut*Et*4),4);F.setUsage(da),ht.setUsage(da),Zt.setAttribute("a",F),Zt.setAttribute("b",ht);let bt={op:{value:0},size:{value:1.5}},Ct=pt(Zt,lt(Jm,bt,at),2.6);Ct.visible=!1;let Tt=new Float32Array(ut*(Et+1)*3),Bt=new Float32Array(ut).fill(-1),le=new Float32Array(ut),St=[0,0],me=null,te=-1;function Gt(l,p){if(!P.F)return;(te<0||Math.abs(M-te)>2)&&(me=P.field(m(M)/1e3,me),te=M);let y=F.array,C=ht.array,b=Et+1,D=Math.min(190,ze*p*.62),k=Math.min(125,pn*p*.85);for(let B=0;B<ut;B++){let W=B*b*3,Y=Tt[W],dt=Tt[W+1];if(Bt[B]-=l,Bt[B]<=0||Math.abs(Y-Le.x)>D*1.3||Math.abs(-dt-Le.z)>k*1.3){let $=0;do Y=Le.x+(Math.random()*2-1)*D,dt=-(Le.z+(Math.random()*2-1)*k);while(!Lt(Y,dt)&&++$<6);if($>=6){Bt[B]=.2;for(let yt=0;yt<Et;yt++)y[(B*Et+yt)*4+3]=C[(B*Et+yt)*4+3]=0;continue}let st=x(Y,dt)*2+.25;for(let yt=0;yt<b;yt++)Tt.set([Y,dt,st],W+yt*3);Bt[B]=1.6+Math.random()*2.6,le[B]=0}P.blow(me,Y,dt,x(Y,dt),St);let tt=Math.hypot(St[0],St[1]),G=(12+1.7*tt)/Math.max(tt,1)*p*l;if(Y+=St[0]*G,dt+=St[1]*G,le[B]+=l,le[B]>.075){le[B]=0;for(let $=b-1;$>0;$--){let st=W+$*3;Tt[st]=Tt[st-3],Tt[st+1]=Tt[st-2],Tt[st+2]=Tt[st-1]}}Tt[W]=Y,Tt[W+1]=dt,Tt[W+2]=x(Y,dt)*2+.25,Lt(Y,dt)||(Bt[B]=Math.min(Bt[B],.25));let q=Math.min(1,Bt[B]*3)*(.35+.65*Je(3,26,tt));for(let $=0;$<Et;$++){let st=W+$*3,yt=(B*Et+$)*4;y[yt]=Tt[st],y[yt+1]=Tt[st+2],y[yt+2]=-Tt[st+1],y[yt+3]=q*(1-$/Et),C[yt]=Tt[st+3],C[yt+1]=Tt[st+5],C[yt+2]=-Tt[st+4],C[yt+3]=q*(1-($+1)/Et)}}F.needsUpdate=ht.needsUpdate=!0}let oe=null,Me=null,Jn=null,va="",xe=null,Uo="",ya="",mi=new Map,In=[],Gs=0,Vs=(l,p,y,C,b=Os)=>{let D=new cr(l,p,y,C);return D.format=b,D.minFilter=D.magFilter=En,D.unpackAlignment=1,D.needsUpdate=!0,D},Hs=(l,p)=>{l.value!==Ft&&l.value.dispose(),l.value=p},gs={},Fo=l=>{for(let[p,y]of l)if(!In.includes(p)){In.push(p);for(let C of y){if(!C[0])continue;let b=mi.get(C[0]);if(b||mi.set(C[0],b=[]),b.length&&b[b.length-1].t>=C[7])continue;let[D,k]=Ih(C[1],C[2]),B=C[5]*yr,W=Date.now()/1e3,Y=b.length&&W-C[7]<400&&O(b,W,gs)?[gs.x,gs.y]:null;if(Y){let dt=W-C[7],tt=Y[0]-D-Math.sin(B)*C[4]/1e3*dt,G=Y[1]-k-Math.cos(B)*C[4]/1e3*dt;b.fix=Math.hypot(tt,G)<40?{x:tt,y:G,at:W}:null}b.push({t:C[7],x:D,y:k,h:C[3]/1e3,vx:Math.sin(B)*C[4]/1e3,vy:Math.cos(B)*C[4]/1e3,vz:C[6]/1e3,type:C[8]})}}In.sort((p,y)=>p-y)};async function Sr(){if(!(document.hidden&&In.length))try{let l=performance.now()-Gs>9e5||!Gs,p=await ms(pi+(l?"live/planes.json":"live/planes-now.json"));l&&(Gs=performance.now(),mi=new Map,In=[]),Fo(p),vs=!0}catch(l){console.warn(l.message)}}let xs=0,Oo=0,br=()=>{clearTimeout(xs),xs=setTimeout(wr,4e3)};async function Bo(l){let y=P.RAD?(l.t0-P.r0)/l.step:-1;if(y>=0&&y<6&&l.n===P.rn){let C=await Ji(pi+"live/rain-new.bin");if(new Uint32Array(C,0,1)[0]===l.t0&&C.byteLength===4+(l.n-l.new)*78848){let b=new Uint8Array(l.n*78848);return b.set(P.RAD.subarray(y*78848,(y+l.new)*78848)),b.set(new Uint8Array(C,4),l.new*78848),b}}return new Uint8Array(await Ji(pi+"live/rain.bin"))}async function wr(){if(document.hidden&&xe)return;let l;try{l=await ms(pi+"live/now.json")}catch(b){return console.warn(b.message),++Oo===3&&Cr("The live data does not answer at the moment. The page keeps trying."),br()}if(Oo=0,!l.stations?.length||!l.map||!l.rain)return br();let p=!au.done;xe=l,xe.quakes.forEach(b=>{b.p=Ih(b.lon,b.lat),b.m0=_(b.t)}),xe.quakes=xe.quakes.filter(b=>Lt(...b.p)),xe.stations.forEach(b=>{b.X=b.x/1e3,b.Y=b.y/1e3,b.nm=rt[b.id]||(b.name.split(" / ")[1]||b.name).split(",")[0],b.peak=b.h>1900}),P.st=xe.stations,P.s0=xe.t0,P.wet=l.map.wet;let y=l.rain.t0+" "+l.rain.made,C=l.map.t0+l.map.run+Math.floor(l.ok.maps/1800);if(await Promise.all([y!==Uo&&Bo(l.rain).then(b=>{P.RAD=b,P.r0=l.rain.t0,P.rn=l.rain.n,P.mv=l.rain.mv,Hs(It.tR,Vs(P.RAD,352,224,l.rain.n)),Uo=y;for(let D of P.names)D.tn=0}),C!==ya&&Promise.all([Ji(pi+"live/map.bin"),Ji(pi+"live/rainfc.bin"),Ji(pi+"live/snow.bin")]).then(([b,D,k])=>{let[B,W]=l.map.grid,Y=l.map.n,dt=new Uint8Array(b),tt=B*W*Y,G=new Uint8Array(tt*4);if(dt.length!==tt*8)throw Error("map size");for(let q=0;q<tt;q++)G[q*4]=dt[q*8],G[q*4+1]=dt[q*8+1],G[q*4+2]=dt[q*8+2],G[q*4+3]=dt[q*8+3];P.map=l.map,P.F=dt,P.RF=new Uint8Array(D),P.SN=new Uint8Array(k),Hs(It.tG,Vs(G,B,W,Y,di)),Hs(It.tF,Vs(P.RF,l.map.rain[0],l.map.rain[1],Y)),Hs(It.tP,Vs(P.SN,352,224,l.map.snow.n)),te=-1,ya=C}),l.aval&&l.aval.start+l.ok.avalanche!==va&&Ji(pi+"live/aval.bin").then(b=>{Jn=new Uint8Array(b);let D=Jn.map(B=>B?l.aval.regions[B].l*40:0),k=new hr(D,705,449,Os);k.minFilter=k.magFilter=sn,k.unpackAlignment=1,k.needsUpdate=!0,It.tA.value.dispose(),It.tA.value=k,va=l.aval.start+l.ok.avalanche}),(!Me||Me.made<Date.now()/1e3-1500||Me.run!==l.map.run)&&Promise.all([ms(pi+"live/ski.json"),oe?null:ms("data/ski.json"),oe?null:Ji("data/ski.bin")]).then(([b,D,k])=>{D&&ko(D,k),Me=b}),!P.places.length&&ms(pi+"live/places.json").then(b=>P.setPlaces(b,o.J.stops.concat(c.J.stops)))].filter(Boolean)).catch(b=>console.warn(b.message)),!P.F||!P.names.length)return br();{let b=l.rain;P.wet=l.map.wet.map((D,k)=>{let B=Math.round((l.map.t0+k*3600-b.t0)/600);if(B<0||B>b.n-13)return D;let W=0,Y=0,dt=0;for(let tt=Math.max(0,B-2);tt<=Math.min(b.n-1,B+2);tt++)W+=b.wet[tt][0],Y+=b.wet[tt][1],dt++;return[W/dt,Y/dt]})}xe.snow.forEach(b=>b.nm=b.name.split(",")[0]),P.link(),y0(),p&&au(),es(),Yo(),ol(),ne&&al(!0),vs=!0,Xe=0,je(),f0(),p&&(Ia(!ne),window.loaded=!0)}let Tr=null,Ma={size:{value:2},op:{value:0}};function ko(l,p){let y=l.lines,C=new Uint32Array(p,0,y+1),b=new Int16Array(p,(y+1)*4,l.points*3),D=new Uint8Array(p,(y+1)*4+l.points*6,y),k=[],B=[],W=[];for(let dt of[1,0])for(let tt=0;tt<y;tt++)if((D[tt]===3?1:0)===dt)for(let G=C[tt];G+1<C[tt+1];G++){let q=b[G*3]/100,$=b[G*3+1]/100,st=b[G*3+3]/100,yt=b[G*3+4]/100,gt=Math.ceil(Math.hypot(st-q,yt-$)/.35);if(!(!Lt(q,$)||!Lt(st,yt)))for(let it=0;it<gt;it++){let ee=an(q,st,it/gt),wt=an($,yt,it/gt),ie=an(q,st,(it+1)/gt),Ae=an($,yt,(it+1)/gt),Qe=dt?.34:.2;k.push(ee,x(ee,wt)*2+Qe,-wt),B.push(ie,x(ie,Ae)*2+Qe,-Ae),W.push(D[tt])}}let Y=new Xi;Y.setAttribute("position",new yn(ae,3)),Y.setIndex(Pe);for(let[dt,tt,G]of[["a",k,3],["b",B,3],["c",W,1]])Y.setAttribute(dt,new oi(new Float32Array(tt),G));Y.instanceCount=W.length,Tr=pt(Y,lt(Zm,Ma,{...at,side:Gn}),2.4),Tr.visible=!1,oe=l.areas.map((dt,tt)=>{let[G,q,$]=dt.mid,st=null,yt=1e9;for(let gt of P.places){let it=Math.hypot(gt.x-G,gt.y-q)+Math.abs(gt.h-$*1e3)/70;it<yt&&(yt=it,st=gt)}return{...dt,ski:tt+1,name:"ski "+dt.n,nm:dt.n,type:3,zip:"",x:G,y:q,h:Math.round($*1e3),i:st?st.i:0,all:dt.km[0]+dt.km[1]+dt.km[2]}})}let T=240;function O(l,p,y){let C=l.length-1;for(;C>=0&&l[C].t>p;)C--;let b=l[C],D=l[C+1],k=1;if(b&&D&&D.t-b.t<420){let W=D.t-b.t,Y=(p-b.t)/W,dt=Y*Y,tt=dt*Y,G=2*tt-3*dt+1,q=tt-2*dt+Y,$=3*dt-2*tt,st=tt-dt;y.x=G*b.x+q*W*b.vx+$*D.x+st*W*D.vx,y.y=G*b.y+q*W*b.vy+$*D.y+st*W*D.vy,y.h=an(b.h,D.h,Y);let yt=6*dt-6*Y,gt=3*dt-4*Y+1,it=3*dt-2*Y;return y.vx=-yt*(D.x-b.x)*-1/W*-1+gt*b.vx+it*D.vx,y.vy=yt*(b.y-D.y)/W+gt*b.vy+it*D.vy,y.f=1,!0}let B=D?T:In.at(-1)>b?.t+45?100:420;if(b&&!D&&b.vz<-.001&&(B=Math.min(B,Math.max(62,(b.h-x(b.x,b.y))/-b.vz+30))),b&&p-b.t<B){let W=p-b.t;if(y.x=b.x+b.vx*W,y.y=b.y+b.vy*W,y.h=Math.max(x(y.x,y.y)+.05,b.h+b.vz*Math.min(W,90)),y.vx=b.vx,y.vy=b.vy,y.f=1-Je(B-60,B,W),l.fix&&p>=l.fix.at&&p<l.fix.at+15){let Y=1-Je(0,15,p-l.fix.at);y.x+=l.fix.x*Y,y.y+=l.fix.y*Y}return!0}if(D&&D.t-p<T){let W=p-D.t;return y.x=D.x+D.vx*W,y.y=D.y+D.vy*W,y.h=Math.max(x(y.x,y.y)+.05,D.h+D.vz*Math.max(W,-90)),y.vx=D.vx,y.vy=D.vy,y.f=1-Je(T-60,T,-W),!0}return!1}let rt={SMA:"Zurich",GVE:"Geneva",BER:"Bern",BAS:"Basel",LUG:"Lugano",ZER:"Zermatt",JUN:"Jungfraujoch",DAV:"Davos",SAE:"S\xE4ntis",LUZ:"Lucerne",SIO:"Sion",CHU:"Chur",STG:"St. Gallen",PUY:"Lausanne",OTL:"Locarno",INT:"Interlaken",KLO:"Zurich Airport"},K=Array.from({length:Ke?12:34},()=>{let l=document.createElement("div");return l.className="pl",l.style.opacity=0,l.innerHTML="<span></span><b></b>",Yt("labels").append(l),{d:l,a:l.children[0],b:l.children[1],s:null,tx:""}}),J=new X,Pt=(l,p,y)=>(J.set(l,p,y).project(nt),[(J.x+1)/2*ze,(1-J.y)/2*pn,J.z]),Ut=l=>l==null?"":`${l<-.5?"\u2212":""}${Math.abs(Math.round(l))}\xB0`,Rt=()=>m(M)/1e3,zt=(l,p)=>l<.05?"":p?l<1?"<1 cm":Math.round(l)+" cm":l<1?l.toFixed(1)+" mm":Math.round(l)+" mm",re=l=>l==null||l<1?"":Math.round(l<20?l:l/5)*(l<20?1:5)+" cm",se=l=>l<1.2,Se=l=>{let p=l.st&&xe.depth?.find(y=>y.id===l.st.id);return p&&Rt()<Z()+21600?p.hs:P.deep(l.x,l.y,l.h/1e3,Rt())},Qt=(l,p)=>l===ne?P.val(l,p,Rt(),Z()):P.near(l,p,Rt()),_e=l=>{if(!xe||!P.F)return"";if(Vt===1){if(Math.abs(M-u())<9&&l.h!=null){let y=qe(l),C=Be(y,1);return y.t==null&&!y.wet?C:(se(Qt(l,0))?"snow ":"rain ")+C}let p=P.rain(l.x,l.y,Rt());return zt(p,se(Qt(l,0)))}if(Vt===3){let p=Qt(l,1);return p==null?"":Math.round(p)+" km/h"}return Vt===4?re(Se(l)):Ut(Qt(l,0))},qe=l=>{let p=Z();return(!l.tn||Math.abs(p-l.tn)>120||l.tv!==!!l.v)&&(l.tn=p,l.tv=!!l.v,l.tt=P.turn(l,p)),l.tt},Be=(l,p)=>{let y=Z(),C=l.t!=null&&l.t-y>5400,b=l.t==null?0:_(l.t),D=l.t==null?"":C?`about ${A(Math.round(b/60)*60)}`:A(Math.round(b/10)*10);return p?l.wet?l.t==null?"for hours":"until "+D:l.t==null?"dry":"from "+D:D},Fe=[],Xe=0,jt=0;function Dn(l){if(!xe||!P.names.length)return;if(l-Xe>220){Xe=l;let C=[...zh];h0(C),Fe=[];let b=Jt&&Jt!=="ski"?0:Math.min(P.names.length,Vt===Zn?8:(Ke?16:Vt===1?14:30)+(Vt===Zn?8:26)*Math.pow(Math.max(0,1/mn-1),1.9)),D=Le.d*.75,k=ne?[ne]:[];for(let B=0;B<b;B++)P.names[B]!==ne&&k.push(P.names[B]);for(let B of k){if(Fe.length>=K.length)break;if(Math.abs(B.x-Le.x)>D*1.3||Math.abs(-B.y-Le.z)>D||!Lt(B.x,B.y))continue;let[W,Y,dt]=Pt(B.x,x(B.x,B.y)*2,-B.y);if(dt>1||W<6||Y<30||W>ze-40||Y>pn-20)continue;let tt=(B.nm.length+_e(B).length)*8.1+16,G=[W-8,Y-32,W+tt,Y+8];G[2]>ze-4||B!==ne&&C.some(q=>G[0]<q[2]&&G[2]>q[0]&&G[1]<q[3]&&G[3]>q[1])||(C.push(G),Fe.push(B))}for(let B of K)B.s&&!Fe.includes(B.s)&&(B.s=null,B.d.style.opacity=0);for(let B of Fe)if(!K.some(W=>W.s===B)){let W=K.find(Y=>!Y.s);W&&(W.s=B,W.tx=null,W.a.textContent=B.nm,W.d.classList.toggle("peak",B.type===3&&!B.ski),W.d.style.opacity=1)}}let p=l-jt>140;p&&(jt=l);for(let C of K)if(C.s){let[b,D]=Pt(C.s.x,x(C.s.x,C.s.y)*2,-C.s.y);if(p||C.tx===null){let k=_e(C.s);k!==C.tx&&(C.b.textContent=C.tx=k)}C.d.style.transform=`translate(${b.toFixed(1)}px,${(D-27).toFixed(1)}px)`}u0();let y=Yt("pin");if(ne){let[C,b,D]=Pt(ne.x,x(ne.x,ne.y)*2,-ne.y);y.style.opacity=D<1?1:0,y.style.transform=`translate(${C.toFixed(1)}px,${b.toFixed(1)}px)`}else y.style.opacity=0}let Vt=0,Ye={},Jt=null,cn=[0,0,0,0,0],gi='<i><svg viewBox="0 0 14 14" fill="none" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 7.500l3 3 6-7"/></svg></i>',Ki='<svg class="f" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" aria-hidden="true"><path d="M9 16.500c3.600-4 5.200-6.700 5.200-9A5.200 5.200 0 0 0 3.800 7.500c0 2.300 1.600 5 5.200 9z"/><circle cx="9" cy="7.300" r="1.700"/></svg>',Te=l=>Object.assign({train:+!l,bus:+!l,boat:+!l,plane:+!l,fall:+(l<2),quake:+!l,top:1,ski:1,aval:0},Ze.d.on?.[ks[l][0]]);Ye=Te(0),ks.forEach(([l,p],y)=>{let C=document.createElement("button");C.setAttribute("role","radio"),C.innerHTML=`<i></i>${p}`,C.onclick=()=>{We(),fn(y)},C.onkeydown=b=>{let D={ArrowRight:1,ArrowLeft:-1}[b.key];if(D){let k=(y+D+ks.length)%ks.length;fn(k),Yt("maps").children[k].focus()}},Yt("maps").append(C)});let Ee={train:0,bus:0,tram:0,boat:0,cable:0,plane:0},bn={},He=l=>{var p,y,C;We(),Ye[l]=Ye[l]?0:1,De=null,((y=(p=Ze.d).on||(p.on={}))[C=ks[Vt][0]]||(y[C]={}))[l]=Ye[l],Ze.save(),je()};for(let l in zs){let[p,y,C]=zs[l],b=document.createElement("li");b.innerHTML=`<button class="ck" role="checkbox">${gi}</button><button class="nm"><span>${p}</span><b></b>${l==="aval"?"":Ki}</button>`,b.dataset.k=l;let[D,k]=b.children;D.style.setProperty("--c",y),D.querySelector("path").setAttribute("stroke",C),D.onclick=()=>He(l),k.onclick=()=>{if(l==="aval")return He(l);We(),l==="fall"&&fn(1),Ar(l==="fall"?"top":l)},Yt("layers").append(b),bn[l]={li:b,b:D,m:k,v:k.children[1],t:""}}Yt("layers").append(Yt("about2").parentNode);let je=()=>{for(let l in bn){let p=bn[l];p.b.setAttribute("aria-checked",!!Ye[l]),p.li.hidden=!s0(l,Vt);let y=l==="top"?Dh[Vt]||Dh[1]:zs[l][0];p.n!==y&&(p.n=y,p.m.firstChild.textContent=y,p.b.setAttribute("aria-label",`Show ${y.toLowerCase()}`),p.m.title=l==="aval"?"":"Show the list and where they are")}It.av.value=Ye.aval&&Vt>=4?1:0,Ea(),Ta(!0),vs=!0,Xe=0,xe&&Yo()};function fn(l,p){Vt=l,Ye=Te(l),Jt=l===Zn&&!Ke&&ze>760?"ski":null,[...Yt("maps").children].forEach((y,C)=>{y.setAttribute("aria-checked",C===l),y.tabIndex=C===l?0:-1}),p&&(cn.forEach((y,C)=>cn[C]=C+1===l?1:0),Ra(),Er=-1),je(),jh(),Vh(),Oa(0)}let ti=()=>Jt&&Jt!=="ski"&&Jt!=="top",_s=l=>ti()?Jt===l:!!Ye[l];function Ar(l){Jt=l,l&&!Ye[l]&&(Ye[l]=1),document.body.classList.remove("lay"),l&&ne&&Ke&&bs(),zo={},je(),Vh(),Oa(0),l&&!Ke&&Yt("list").querySelector("button")?.focus({preventScroll:!0})}let zo={},a0=/^(IC|EC|ICE|TGV|RJ|NJ|IR|PE|GEX|BEX|VAE)/,Go=()=>Math.floor(u()/$t)*$t,Sa=(l,p="on ")=>{let y=(Math.floor(l/$t)*$t-Go())/$t;return y===0?"today":y===1?"tomorrow":y===-1?"yesterday":Math.abs(y)<7?p+I(l,"long"):p+new Date(d+Math.floor(l/$t)*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"UTC"})},ba=()=>{let l=Math.floor((M-Go())/$t);return l<=0&&(l=M-Go()>=930&&M>=u()-9?1:0),Math.min(l,Me.days.length-1)},Vo=()=>Sa(Go()+ba()*$t),Nh=l=>l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/([aou])e/g,"$1").replace(/[^a-z]/g,""),Uh=l=>{if(!l.nm&&P.names.length){let p=l.at.replace(/ [A-Z]{2}$/,""),y=Nh(p),C=P.names.filter(b=>Math.hypot(b.x-l.p[0],b.y-l.p[1])<15);l.nm=(C.find(b=>Nh(b.nm)===y||Nh(b.name)===y)||{}).nm||p.toLowerCase().replace(/(^|[ \/-])(\S)/g,(b,D,k)=>D+k.toUpperCase())}return l.nm||""},o0=l=>l.km>=1?Math.round(l.km)+" km deep":"near the surface",l0={new:["Newest first"],big:["Strongest first"]},Ho={best:["Best overall",0],mid:["Most snow",2],fresh:["Fresh snow",4],sun:["Most sun",5],km:["Longest slopes",-1]},wa=(l,p,y)=>{let C=[];for(let b of l){if(C.length>=y)break;C.every(D=>Math.hypot(D[0].x-b[0].x,D[0].y-b[0].y)>p)&&C.push(b)}return C},Wo=l=>()=>[l.x,x(l.x,l.y)*2,-l.y],Fh=l=>()=>{let p=Qo(l);return p&&[p[0],p[1]*2,-p[2]]},Xo=(l,p=.13)=>()=>{We(),ne&&bs(),De=l,Ht.d=_n*p,Ht.e=Math.min(Ht.e,46);let y=Qo(l);y&&(Ht.x=y[0],Ht.z=-y[2])};function $o(l){let p=zo[l],y=performance.now(),C=l==="ski"||l==="quake"||l==="top",b=C?Math.floor(M/10):0;if(p&&p.M1===b&&y-p.at<(C?2e4:950)&&p.view===Vt)return p;let D=[],k=R(M),B=mn<.6,W=(tt,G)=>Math.hypot(tt-Le.x,-G-Le.z),Y=zs[l][0],dt="";if(l==="train"){let tt=new Set,G=[];o.each(k,(q,$,st)=>{if(o.mode(q)!==0||!Lt(st.x,st.y))return;let yt=st.x,gt=st.y,it=o.about(q,$,k);if(!it)return;let ee=a0.exec(it.line)?.[1];!B&&!ee||G.push([B?W(yt,gt):/IR|PE|GEX|BEX|VAE/.test(ee)?1:0,it,q,$])}),G.sort((q,$)=>q[0]-$[0]||q[1].line.localeCompare($[1].line,"en",{numeric:!0})||q[2]-$[2]);for(let[,q,$,st]of G){if(!B&&tt.has(q.line))continue;tt.add(q.line);let yt={k:"r",N:o,r:$,s:st};if(D.push({id:$+":"+st,t:"To "+q.to,s:`Next stop ${q.next}, ${A(q.at)}`,fv:q.line,ft:q.to,tip:yt,pos:Fh(yt),go:Xo(yt)}),D.length>13)break}dt=B?"The ones closest to the middle of the map. Pick one to ride along.":"One of every long distance line. Pick one to ride along."}if(l==="bus"||l==="boat"){let tt=[],G=$=>$.each(k,(st,yt,gt)=>{let it=$.mode(st);(it===2||it===3?"boat":it===0?"":"bus")===l&&Lt(gt.x,gt.y)&&tt.push([B?W(gt.x,gt.y):(it===2?-9:0)-gt.z,$,st,yt,gt.z,it])});G(o),l==="bus"&&G(c),tt.sort(($,st)=>$[0]-st[0]);let q=new Set;for(let[,$,st,yt,gt,it]of tt){let ee=$.about(st,yt,k);if(!ee||q.has(ee.line+ee.to))continue;q.add(ee.line+ee.to);let wt={k:"r",N:$,r:st,s:yt};if(D.push({id:($===o?"r":"b")+st+":"+yt,t:`${Lh[ee.mode]}${it===2||it===3?"":" "+ee.line} to ${ee.to}`,s:`Next stop ${ee.next}, ${A(ee.at)}`,fv:it===2?"Boat":Mn(Math.round(gt*100)*10)+" m",ft:ee.to,tip:wt,pos:Fh(wt),go:Xo(wt,.09)}),D.length>13)break}dt=B?"The ones closest to the middle of the map.":l==="bus"?"The highest ones on the road.":"Boats first, then the highest cable cars."}if(l==="plane"){for(let[tt,G]of mi)if(O(G,Rt(),ke)&&Lt(ke.x,ke.y)){let q={k:"p",id:tt},$=Math.hypot(ke.vx,ke.vy)*3600;D.push({id:tt,z:ke.h,t:`Flight ${tt}`,s:`${Mn(Math.round($/10)*10)} km/h${G.at(-1).type?", aircraft type "+G.at(-1).type:""}`,fv:Mn(Math.round(ke.h*10)*100)+" m",ft:tt,tip:q,pos:Fh(q),go:Xo(q,.3)})}D.sort((tt,G)=>tt.z-G.z),dt=In.some(tt=>Math.abs(tt-Rt())<420)?"The lowest first. Many of them are taking off or landing.":M>u()+5?"Planes are only known up to now, there is no forecast for them.":"No planes were recorded at this time."}if(l==="quake"&&xe){for(let tt of xe.quakes)tt.m0<=Math.max(M,u())&&D.push({id:tt.t,m0:tt.m0,q:tt,t:Uh(tt),s:`${Sa(tt.m0,"").replace(/^./,G=>G.toUpperCase())} at ${A(tt.m0)}, ${o0(tt)}`,fv:tt.m.toFixed(1),ft:Jt==="quake"?Sa(tt.m0,"").replace(/^./,G=>G.toUpperCase()):"Earthquake",tip:{k:"q",q:tt},pos:Wo({x:tt.p[0],y:tt.p[1]}),go:Xo({k:"q",q:tt},.2)});D.sort((tt,G)=>Jt==="quake"&&Ze.d.qs==="big"&&G.q.m-tt.q.m||G.m0-tt.m0),dt=`There were ${D.length} in the last 30 days. The number is the magnitude. Below 2.5 hardly anyone feels it.`}if(l==="top"&&P.F){Y=Dh[Vt]||Dh[1];let tt=Z(),G=Rt(),q=P.names.filter(gt=>!gt.hut&&Lt(gt.x,gt.y)),$=gt=>q.map(it=>[it,gt(it)]).filter(it=>it[1]!=null).sort((it,ee)=>ee[1]-it[1]),st=gt=>()=>{We(),ns(gt)},yt=(gt,it,ee)=>D.push({id:Vt+gt[0].name,t:gt[0].nm,s:ee??`${Mn(gt[0].h)} m high`,v:it,fv:it,ft:gt[0].nm,pos:Wo(gt[0]),go:st(gt[0])});if(Vt===1){for(let gt of wa($(it=>P.rain(it.x,it.y,G)).filter(it=>it[1]>.1),9,12)){let it=se(P.near(gt[0],0,G));yt(gt,zt(gt[1],it),`${it?"Snow":"Rain"} ${Math.abs(M-u())<9?Be(qe(gt[0]),1):"in an hour"}`)}dt=D.length?"How much falls in an hour.":"It is dry everywhere at this time."}if(Vt===2){let gt=$(it=>P.near(it,0,G));for(let it of wa(gt,9,6))yt(it,Ut(it[1]));for(let it of wa(gt.reverse(),9,6))yt(it,Ut(it[1]));dt="The six warmest, then the six coldest places."}if(Vt===3){for(let gt of wa($(it=>P.near(it,1,G)),9,12))yt(gt,Math.round(gt[1])+" km/h");dt="The strongest gusts of the hour."}if(Vt===4){let gt=xe.snow.map(it=>[it,Math.max(0,it.hs+(P.deep(it.x,it.y,it.h/1e3,G)-P.deep(it.x,it.y,it.h/1e3,tt))*(G>tt+21600?1:0))]).sort((it,ee)=>ee[1]-it[1]);for(let[it,ee]of wa(gt,5,12))D.push({id:it.id,t:it.nm,s:`${Mn(it.h)} m high${it.new>2?`, ${it.new} cm new`:""}`,v:Math.round(ee)+" cm",fv:Math.round(ee)+" cm",ft:it.nm,pos:Wo(it),go:st(P.closest(it.x,it.y)[0])});dt=G>tt+21600?"Measured today, plus what the forecast adds.":"Measured at 200 snow stations."}}if(l==="ski"&&oe&&Me){let tt=Me.days[ba()].a,G=Ze.d.sort in Ho?Ze.d.sort:"best",q=Ho[G][1];Y=`Ski areas ${Vo()}`,dt={best:"Snow counts most, then sun, size, fresh snow and wind.",mid:"In the middle of the slopes.",fresh:"Fallen in the 24 hours before 8 in the morning.",sun:"Hours of sunshine between 9 and 16.",km:"All marked slopes together."}[G],oe.map($=>[$,tt[$.ski-1],q<0?$.all:tt[$.ski-1][q]??0]).sort(($,st)=>st[2]-$[2]||st[1][0]-$[1][0]).forEach(([$,st,yt],gt)=>{let it=G==="best"?"":G==="mid"||G==="fresh"?yt+" cm":G==="sun"?yt.toFixed(1)+" h":Math.round(yt)+" km";D.push({id:$.ski,t:$.nm,s:G==="mid"?`${st[1]} cm at the top, ${st[3]} cm at the bottom`:G==="km"?`${$.nl} lifts, up to ${Mn($.hi)} m`:`${st[1]} cm at the top, ${st[5]==null?"":st[5]<.1?"no sun":st[5].toFixed(1)+" h sun"}`,v:it,fv:G==="best"?gt+1:it,ft:$.nm,n:gt+1,pos:Wo($),go:()=>{We(),ns($,.1)}})})}return zo[l]={h:Y,p:dt,L:D,at:y,M1:b,view:Vt}}let Zd=0,Oh="";function Ta(l){let p=Yt("list");if(document.body.classList.toggle("foc",!!Jt),document.body.classList.toggle("solo",!!ti()),!Jt){p.hidden||(p.hidden=!0,Oh="");return}if(!xe||!P.F||Jt==="ski"&&!Me)return;let y=$o(Jt),C=zs[Jt][1],b=Jt==="ski"?40:14,D=y.L.slice(0,b).map(($,st)=>`<li><button data-i="${st}"><i style="--c:${C};--t:${zs[Jt][2]}">${rn($.fv)}</i><span><b>${rn($.t)}</b><small>${rn($.s)}</small></span></button></li>`).join(""),k=Jt+y.h+y.p+D;if(k===Oh&&!l)return;let B=p.querySelector("ol"),W=B&&p.dataset.k===Jt?B.scrollTop:0;Oh=k,p.dataset.k=Jt,p.hidden=!1,p.style.setProperty("--bw",Math.max(30,...y.L.slice(0,b).map($=>String($.fv).length*7.9+12))+"px");let Y=Jt==="ski"?Ho:Jt==="quake"?l0:null,dt=Jt==="quake"?Ze.d.qs||"new":Ze.d.sort in Ho?Ze.d.sort:"best",tt=document.activeElement?.closest?.("#list")&&document.activeElement.className;p.innerHTML=`<header><h2>${rn(y.h)}</h2><button class="x" aria-label="Close the list">${Jh}</button></header>${Y?`<label class="so">Sort by <select>${Object.entries(Y).map(([$,st])=>`<option value="${$}"${$===dt?" selected":""}>${st[0]}</option>`).join("")}</select></label>`:""}<p>${rn(y.p)}</p><ol>${D||""}</ol>${Jt==="ski"?`<button class="av" role="checkbox" aria-checked="${!!Ye.aval}">${gi}<span>Show the avalanche danger</span></button>${Ye.aval&&Ea.danger||""}`:""}`,p.querySelector("ol").scrollTop=W,p.querySelector(".x").onclick=()=>{We(),Ar(null)},p.querySelector("ol").onclick=$=>{let st=$.target.closest("[data-i]");st&&($o(Jt).L[+st.dataset.i]?.go(),Ke&&(Jt=null,je(),Vh()))};let G=p.querySelector("select");G&&(G.onchange=()=>{We(),Ze.d[Jt==="quake"?"qs":"sort"]=G.value,Ze.save(),zo={},Ta(!0),Xe=0});let q=p.querySelector(".av");q&&(q.querySelector("path").setAttribute("stroke","#1b2340"),q.style.setProperty("--c",i0[3]),q.onclick=()=>He("aval")),tt==="x"&&p.querySelector(".x").focus({preventScroll:!0})}let Ws=Array.from({length:Ke?12:26},()=>{let l=document.createElement("div");return l.className="fl",l.innerHTML="<div><b></b><span></span></div>",l.style.opacity=0,Yt("flags").append(l),{d:l,b:l.querySelector("b"),t:l.querySelector("span"),f:null,r:null}}),c0=l=>l&&De&&l.k===De.k&&(l.k==="q"?l.q===De.q:l.k==="p"?l.id===De.id:l.N===De.N&&l.r===De.r&&l.s===De.s);function h0(l){let p=[];if(xe&&P.F)for(let C of Jt?[Jt]:["quake","top","ski"]){if(!Jt&&(!s0(C,Vt)||!Ye[C]||C==="ski"&&!Me)||Jt==="ski"&&!Me)continue;let b=$o(C).L;C==="quake"&&!Jt&&(b=b.filter(D=>D.m0>M-$t&&D.m0<=M)),C==="top"&&Vt===2&&(b=[b[0],b[6],b[1],b[7],...b.slice(2,6),...b.slice(8)].filter(Boolean));for(let D of b.slice(0,Jt?C==="ski"?mn>.6?24:145:14:C==="ski"?40:C==="top"?4:5))(!ne||D.ft!==ne.nm)&&!c0(D.tip)&&p.push([C,D])}let y=[];for(let[C,b]of p){if(y.length>=Ws.length)break;let D=b.pos();if(!D)continue;let[k,B,W]=Pt(...D);if(W>1||k<8||k>ze-8||B<40||B>pn-20)continue;let Y=String(b.fv).length*8.6+14,dt=b.ft.length*7.9+14,tt=null,G=!0;for(let[q,$]of[[Y+dt,!0],[Y+2,!1]]){let st=[k-13,B-46,k-13+q,B-14];if(st[2]<ze-6&&!l.some(yt=>st[0]<yt[2]+3&&st[2]>yt[0]-3&&st[1]<yt[3]+2&&st[3]>yt[1]-2)){tt=st,G=$;break}}!tt||!G&&C==="ski"&&!Jt||(l.push(tt),y.push({k:C,q:b,key:C+b.id,wide:G}))}for(let C of Ws)C.f&&!y.some(b=>b.key===C.f.key)&&(C.f=null,C.d.style.opacity=0);for(let C of y){let b=Ws.find(k=>k.f?.key===C.key)||Ws.find(k=>!k.f);if(!b)continue;let D=C.q.fv+"|"+C.q.ft+C.wide+C.k;b.tx!==D&&(b.tx=D,b.b.textContent=C.q.fv,b.t.textContent=C.q.ft,b.t.hidden=!C.wide,b.d.style.setProperty("--c",zs[C.k][1]),b.d.style.setProperty("--t",zs[C.k][2])),b.f=C,b.d.style.opacity=1}}let u0=()=>{for(let l of Ws)if(l.f){let p=l.f.q.pos();if(!p){l.f=null,l.d.style.opacity=0;continue}let[y,C]=Pt(...p);l.x=y,l.y=C,l.d.style.transform=`translate(${y.toFixed(1)}px,${C.toFixed(1)}px)`}},Jd="",qo=!0,Xs=(l,p)=>{bn[l].t!==p&&(bn[l].v.textContent=bn[l].t=p)};function Yo(){Xs("train",Mn(Ee.train)),Xs("bus",Mn(Ee.bus+Ee.tram)),Xs("boat",Mn(Ee.boat+Ee.cable));let l=Rt();Xs("plane",In.some(C=>Math.abs(C-l)<420)?Mn(Ee.plane):"only live");let p=P.F&&Aa(M);p&&Vt===0&&p[0]+p[1]>=.5!==qo&&(qo=!qo,Ea(),ys()),Xs("fall",p?Math.round(p[0]+p[1])+"%":""),Xs("quake",xe?Mn(xe.quakes.filter(C=>C.m0<=M&&C.m0>M-$t).length):""),Xs("ski",oe?oe.length:""),Jt&&performance.now()-Zd>1e3&&(Zd=performance.now(),Ta());let y=Vt+"|"+Math.floor(M/60)+(xe?.rain.base||"");y!==Jd&&(Jd=y,Ea())}let Aa=l=>{let p=Ie((m(l)/1e3-P.map.t0)/3600,0,P.map.n-1.001),y=p|0;return P.wet[y].map((C,b)=>an(C,P.wet[y+1][b],p-y))};function Ea(){let l=(D,k,B,W,Y,dt=150)=>{let tt=[`${Mr(Kd(D,k))} 0%`];for(let G of Rh[D])G[0]>k&&G[0]<B&&tt.push(`${Mr(G.slice(1))} ${((G[0]-k)/(B-k)*100).toFixed(1)}%`);return tt.push(`${Mr(Kd(D,B))} 100%`),`<div style="--w:${dt}px"><span>${Y}</span><i class="bar" style="background:linear-gradient(90deg,${tt.join(",")})"></i><span class="tk">${W.map(([G,q])=>`<span style="left:${((G-k)/(B-k)*100).toFixed(1)}%">${q}</span>`).join("")}</span></div>`},p=D=>(40+60*Math.log2(1+D))/255,y=Ke?210:270,C=()=>l("rainC",.17,1,[[p(.4),"light"],[p(9),"heavy"]],"Rain",Ke?110:130)+l("snowC",.17,.85,[[p(.4),"light"],[p(4),"heavy"]],"Snowfall",Ke?110:130),b=xe?.aval?`<div class="lv"><span>Until ${Sa(_(xe.aval.end))} at ${A(_(xe.aval.end))}</span><div>${[1,2,3,4,5].map(D=>`<i style="background:${i0[D]}"></i>`).join("")}</div><span class="tk2"><span>low</span><span>very high</span></span></div>`:"";if(Ea.danger=b,Vt===Zn){Yt("key").innerHTML=`<div class="sl">${[["#0d5cfa","Easy"],["#eb1724","Medium"],["#0d0f1a","Hard"],["#5c6e99","Lift"]].map(([D,k])=>`<span><i style="background:${D}"></i>${k}</span>`).join("")}</div>`+(Ye.aval&&Jt!=="ski"?b:"");return}Yt("key").innerHTML=Vt===0?Ye.fall&&qo?C():"":Vt===1?C():Vt===2?l("tempC",-22,34,[-20,-10,0,10,20,30].map(D=>[D,Ut(D)]),"Temperature",y):Vt===3?l("windC",0,140,[0,30,60,90,120].map(D=>[D,D]),"Strongest gusts, km/h",y):l("deepC",0,330,[[4,0],[50,50],[100,100],[200,200],[300,300]],"Snow on the ground, cm",y)}let d0=l=>{let p=[];for(let C of xe.stations){let b=P.air(C.X,C.Y,0,l)[0],D=P.air(C.X,C.Y,1,l)[0]-b;D<-1&&p.push(-b/D)}p.sort((C,b)=>C-b);let y=p[p.length>>1]*1e3;return y>300&&y<6e3?`It is 0\xB0 at a height of about ${Mn(Math.round(y/100)*100)} m.`:y<=300?"It is freezing almost everywhere.":"There is no frost anywhere."},Kd=(l,p)=>{let y=Rh[l],C=0;for(;C<y.length-2&&p>y[C+1][0];)C++;let b=Ie((p-y[C][0])/(y[C+1][0]-y[C][0]));return[1,2,3].map(D=>an(y[C][D],y[C+1][D],b))},jd=-1e9,Bh=null;function f0(){if(!P.F||performance.now()-jd<24e4)return;jd=performance.now();let l=176,p=116,y=new Uint8Array(l*p*4),C=document.createElement("canvas");C.width=l,C.height=p;let b=C.getContext("2d"),D=b.createImageData(l,p);Bh||(Bh=new zn(l,p,{samples:4}));let k=[cn.slice(),nt.aspect,It.res.value.clone()],B=ot.children.filter(G=>G.renderOrder>1.5&&G.visible);B.forEach(G=>G.visible=!1),nt.clearViewOffset(),nt.aspect=l/p,Gh({x:60,z:12,d:600,a:-4,e:62}),It.res.value.set(l,p);let W=u(),Y=M;M=W,su();let dt=It.av.value,tt=It.dim.value;It.av.value=It.dim.value=0,ks.forEach((G,q)=>{cn.forEach(($,st)=>cn[st]=st+1===q?1:0),Er=-1,Ra(),kh(W),j.setRenderTarget(Bh),j.clear(),j.render(ot,nt),j.readRenderTargetPixels(Bh,0,0,l,p,y),j.setRenderTarget(null);for(let $=0;$<p;$++)D.data.set(y.subarray((p-1-$)*l*4,(p-$)*l*4),$*l*4);for(let $=3;$<D.data.length;$+=4)D.data[$]=255;b.putImageData(D,0,0),Yt("maps").children[q].firstChild.style.backgroundImage=`url(${C.toDataURL("image/jpeg",.9)})`}),It.av.value=dt,It.dim.value=tt,M=Y,B.forEach(G=>G.visible=!0),k[0].forEach((G,q)=>cn[q]=G),nt.aspect=k[1],It.res.value.copy(k[2]),Er=-1,Ra(),kh(M),su()}let ke={},Qd={train:"train",tram:"bus",bus:"bus",boat:"boat",cable:"boat"},vs=!0;function tf(l){let p=R(l),y=mn,C=3.2;Ve.n=ln.n=Sn.n=on.n=0,Ee.train=Ee.bus=Ee.tram=Ee.boat=Ee.cable=0;let b=[.12,.12,.1,.3];o.each(p,(tt,G,q)=>{let $=o.mode(tt),st=e0[$],yt=q.x,gt=q.y,it=q.z;if(!Lt(yt,gt)||(Ee[st]++,!_s(Qd[st])))return;let ee=No[st],wt=b[$],ie=$===1?.55:$===3?.5:$===0?1:.8;if(Hn(ln,yt,it*2+wt,-gt,ee,ie),$===3||$===1&&y>.6)return;let Ae=$===0?6:3,Qe=yt,Xn=gt,Ei=it,ni=0;for(let vi=1;vi<=Ae;vi++){let xn=vi/Ae,tn=o.where(tt,G,p-C*xn);if(!tn)break;(tn.x!==Qe||tn.y!==Xn)&&V(Ve,Qe,Ei*2+wt,-Xn,ni,tn.x,tn.z*2+wt,-tn.y,xn,ee,ie),Qe=tn.x,Xn=tn.y,Ei=tn.z,ni=xn}}),c.each(p,(tt,G,q)=>{Lt(q.x,q.y)&&(Ee.bus++,_s("bus")&&Hn(on,q.x,q.z*2+.1,-q.y,No.bus,1))});let D=m(l)/1e3,k=0,B=0;if(In.length)for(let tt of mi.values()){if(!O(tt,D,ke)||k>=200)continue;let G=ke.x,q=ke.y,$=ke.h,st=ke.f,yt=Lt(G,q);if(yt&&B++,!_s("plane")||G<-135||G>255||q<-145||q>118)continue;let gt=st*(yt?1:.5);Ue.array.set([G,$*2,-q,0],k*4),Nt.array.set([Math.atan2(ke.vx,ke.vy),gt],k*2),k++,yt&&V(Sn,G,$*2,-q,.55,G,x(G,q)*2,-q,.97,[1,1,1],.55);let it=G,ee=q,wt=$,ie=0;for(let Ae=1;Ae<=5;Ae++){let Qe=Ae/5;if(!O(tt,D-150*Qe,ke))break;V(Sn,it,wt*2,-ee,ie*.9+.1,ke.x,ke.h*2,-ke.y,Qe*.9+.1,[gt,gt,gt],1),it=ke.x,ee=ke.y,wt=ke.h,ie=Qe}}Ee.plane=B,Ne.instanceCount=k,Ue.needsUpdate=Nt.needsUpdate=!0;let W=0,Y=Jt==="quake",dt=Y?31*$t:$t;if(xe&&_s("quake"))for(let tt of xe.quakes){let G=l-tt.m0;if(G<0||G>dt||W>=100)continue;let[q,$]=tt.p;mt.array.set([q,x(q,$)*2+.3,-$,(1-.55*G/dt)*Je(0,4,G)],W*4),Dt.array[W++]=(4+5.5*Math.max(0,tt.m))*(1+1.2*Math.exp(-G/40))}Mt.instanceCount=W,mt.needsUpdate=Dt.needsUpdate=!0,Ln(Ve),Ln(ln),Ln(Sn),Ln(on)}let Kn=l=>[1,3,5].map(p=>parseInt(l.slice(p,p+2),16)/255),Zo=[[-14,Kn("#0a1330"),Kn("#152352")],[-7,Kn("#141d4d"),Kn("#2c3478")],[-1.5,Kn("#2b3b7d"),Kn("#6a4c86")],[3,Kn("#2e5796"),Kn("#6d6b9b")],[10,Kn("#2766a8"),Kn("#3f7fbb")],[40,Kn("#2369b4"),Kn("#3f86c6")]],Er=-1,ei=0,Ca=0,ef="",nf=[Kn("#0b1531"),Kn("#152347")],Ra=()=>{Ca=cn.reduce((l,p)=>l+p,0),It.view.value.set(cn[0],cn[1],cn[2],cn[3]),It.v5.value=cn[4],It.lite.value=Math.max(Ca,It.night.value)},p0=document.documentElement.style;function kh(l){if(Math.abs(l-Er)<.25)return;Er=l;let p=Je(0,1,Ca),y=m(l);It.sunW.value.copy(Yd(y,6.1)),It.sunE.value.copy(Yd(y,10.5)),ei=Math.asin(Yd(y,8.2).y)/yr;let C=1-Je(0,16,ei),b=Je(-3,9,ei),D=1-Je(-9,1,ei);It.sunC.value.set(1,an(.93,.47,C*C),an(.83,.2,Math.pow(C,1.2))).multiplyScalar(an(3.3,2.5,Je(12,50,ei))*Je(-1.4,2.6,ei));let k=Math.exp(-(((ei+2)/5)**2));It.skyC.value.set(.3+.1*k,.43-.04*k,.76).multiplyScalar(.035+.72*b+.2*k),It.night.value=D,It.glow.value=an(1-Je(-6,2,ei),1,p),It.lamps.value=1-Je(-6,1.5,ei);let B=0;for(;B<Zo.length-2&&ei>Zo[B+1][0];)B++;let[W,Y,dt]=Zo[B],[tt,G,q]=Zo[B+1],$=Ie((ei-W)/(tt-W)),st=Y.map((gt,it)=>an(an(gt,G[it],$),nf[0][it],p)),yt=dt.map((gt,it)=>an(an(gt,q[it],$),nf[1][it],p));It.bg0.value.set(...st),It.bg1.value.set(...yt),It.wa.value.set(...yt.map((gt,it)=>an(gt*.95+.03,[.62,.6,.66][it],.12+.38*b)));{let gt=Mr(st.map((it,ee)=>an(it,yt[ee],.3)));gt!==ef&&p0.setProperty("--bg",ef=gt)}document.body.classList.toggle("sun",ei>4.5&&Ca<.5&&!ti()),Ra(),ce.material.uniforms.col.value.set(...D>.5?[1,.66,.6]:[.45,.05,.05],.2),Ca<.99&&(j.setRenderTarget(Wt),j.render(kt,qt),j.setRenderTarget(null))}let ze=1,pn=1,_n=700,mn=1,zh=[],Le={x:42,z:9,d:700,a:0,e:56},Ht={...Le},xi={x:42,z:9,a:-4,e:54},Gh=l=>{let p=l.a*yr,y=l.e*yr;nt.position.set(l.x+l.d*Math.cos(y)*Math.sin(p),l.d*Math.sin(y),l.z+l.d*Math.cos(y)*Math.cos(p)),nt.near=l.d*.08,nt.far=l.d*3+900,nt.lookAt(l.x,0,l.z),nt.updateProjectionMatrix(),nt.updateMatrixWorld()};function Ia(l){ze=innerWidth,pn=innerHeight;let p=ze<=760;xi.e=p?66:54;let y=Math.min(devicePixelRatio||1,2,Math.sqrt((Ke?4e6:65e5)/(ze*pn)));l!=="list"&&(j.setPixelRatio(y),j.setSize(ze,pn,!1)),It.res.value.set(ze*y,pn*y),It.scr.value.set(ze,pn),It.dpr.value=y,ys();let C=$=>{let st=Yt($).getBoundingClientRect();return[st.left-6,st.top-6,st.right+6,st.bottom+6]},b=document.querySelector("footer").getBoundingClientRect(),D=C("top"),k=C("maps");nt.aspect=ze/pn,nt.clearViewOffset();let B=[];for(let $ of e)for(let st=0;st<$.length;st+=12)B.push([$[st][0]/1e3,x($[st][0]/1e3,$[st][1]/1e3)*2,-$[st][1]/1e3],[$[st][0]/1e3,-3,-$[st][1]/1e3]);let W=$=>(Gh({...xi,d:$}),B.map(st=>(J.set(...st).project(nt),[(J.x+1)/2*ze,(1-J.y)/2*pn]))),Y=p?[6,D[3]-8,ze-6,Jt?C("list")[1]-2:k[1]-74]:[ze*.012,10,ze*.988,b.top-8],dt=p?[]:[D,k,C(Jt?"list":"layers")],tt=330,G=null;for(;tt<3500&&!G;tt*=1.02){let $=W(tt),st=1e9,yt=-1e9,gt=1e9,it=-1e9;for(let[Ae,Qe]of $)st=Math.min(st,Ae),yt=Math.max(yt,Ae),gt=Math.min(gt,Qe),it=Math.max(it,Qe);let ee=Y[2]-Y[0]-(yt-st),wt=Y[3]-Y[1]-(it-gt);if(ee<0||wt<0)continue;let ie=9;for(let Ae=0;Ae<=10;Ae++)for(let Qe=0;Qe<=10;Qe++){let Xn=Y[0]+ee*Ae/10-st,Ei=Y[1]+wt*Qe/10-gt,ni=Math.abs(Ae/10-.5)+Math.abs(Qe/10-.55);ni<ie&&!$.some(([vi,xn])=>dt.some(tn=>vi+Xn>tn[0]-14&&vi+Xn<tn[2]+14&&xn+Ei>tn[1]-10&&xn+Ei<tn[3]+10))&&(ie=ni,G=[-Xn,-Ei])}}tt/=1.02,Hh=G||[0,0];let q=_n;_n=tt,xi.d=tt,l==="list"?Ht.d>q*.85&&(Ht.d*=_n/q):l?(Object.assign(Ht,xi),Object.assign(Le,xi)):(Ht.d*=_n/q,Le.d*=_n/q),es(),vs=!0,Xe=0}let Vh=()=>{_n!==700&&!gn?Ia("list"):ys()},ys=()=>{zh=gn?[Yt("big").firstElementChild,Yt("big").lastElementChild].map(l=>{let p=l.getBoundingClientRect();return[p.left-10,p.top-10,p.right+10,p.bottom+24]}):["top","maps","layers","list","key","card"].map(l=>Yt(l)).concat(document.querySelector("footer"),document.querySelector("#zoom>div:last-child")).filter(l=>l.offsetWidth&&getComputedStyle(l).visibility!=="hidden"&&!gn).map(l=>{let p=l.getBoundingClientRect();return[p.left-8,p.top-6-0,p.right+8,p.bottom+6]})},Hh=[0,0],$s=(l,p)=>{J.set(l/ze*2-1,1-p/pn*2,.5).unproject(nt).sub(nt.position);let y=-nt.position.y/J.y;return y>0?[nt.position.x+J.x*y,nt.position.z+J.z*y]:null},qs=()=>{Ht.d=Ie(Ht.d,_n*.035,_n*1.25),Ht.e=Ie(Ht.e,18,88),Ht.x=Ie(Ht.x,-112,232),Ht.z=Ie(Ht.z,-92,122)},ji=new Map,sf=!1,Pa=0,Ys=null,Fi=performance.now(),De=null,We=()=>{Fi=performance.now(),U==="intro"&&(M=u(),U="live")};z.oncontextmenu=l=>l.preventDefault(),z.onpointerdown=l=>{z.setPointerCapture(l.pointerId),ji.set(l.pointerId,[l.clientX,l.clientY]),sf=l.button===2||l.shiftKey||l.ctrlKey,Pa=0,Ys=null,z.classList.add("drag"),We()},z.onpointermove=l=>{let p=ji.get(l.pointerId);if(!p){Ai=[l.clientX,l.clientY];return}let y=l.clientX-p[0],C=l.clientY-p[1];if(ji.size===1&&(Pa+=Math.abs(y)+Math.abs(C),Pa>4))if(Ai=null,sf)Ht.a-=y*.28,Ht.e+=C*.22;else{De=null;let b=$s(p[0],p[1]),D=$s(l.clientX,l.clientY);b&&D&&(Ht.x+=Ie(b[0]-D[0],-60,60),Ht.z+=Ie(b[1]-D[1],-60,60),Le.x+=Ie(b[0]-D[0],-60,60),Le.z+=Ie(b[1]-D[1],-60,60))}if(p[0]=l.clientX,p[1]=l.clientY,ji.size===2){Pa=99;let[b,D]=[...ji.values()],k=Math.hypot(b[0]-D[0],b[1]-D[1]),B=Math.atan2(D[1]-b[1],D[0]-b[0]),W=(b[1]+D[1])/2;if(Ys){Ht.d*=Ys[0]/k;let Y=B-Ys[1];Y>3&&(Y-=2*Math.PI),Y<-3&&(Y+=2*Math.PI),Ht.a+=Y/yr,Ht.e+=(W-Ys[2])*.16}Ys=[k,B,W]}qs(),We()},z.onpointerup=z.onpointercancel=l=>{if(ji.delete(l.pointerId),Ys=null,ji.size||z.classList.remove("drag"),Pa<=4&&l.type==="pointerup"){if(Ai=[l.clientX,l.clientY],of(),jo)jo.q.go();else if(Nn?.k==="a")ns(Nn.a,.1);else if(Nn&&Nn.k!=="q")De=Nn,ne&&bs(),Ht.d=Math.min(Ht.d,_n*.13),Ht.e=Math.min(Ht.e,44);else if(De=null,!Nn&&P.places.length){let p=$s(l.clientX,l.clientY),y=p;for(let C=0;p&&C<3;C++){let b=x(y[0],-y[1])*2,D=[nt.position.x,nt.position.y,nt.position.z],k=(D[1]-b)/D[1];y=[D[0]+(p[0]-D[0])*k,D[2]+(p[1]-D[2])*k]}if(y&&Lt(y[0],-y[1])){let[C,b]=P.closest(y[0],-y[1]);b<9&&ns(C,.4,!0)}}l.pointerType==="touch"&&(Ai=De?null:Ai)}},z.onpointerleave=()=>{Ai=null},z.ondblclick=l=>{We();let p=$s(l.clientX,l.clientY);p&&(Ht.d*=.5,Ht.x=p[0],Ht.z=p[1],qs())},z.addEventListener("wheel",l=>{l.preventDefault(),We();let p=$s(l.clientX,l.clientY),y=Ht.d;if(Ht.d*=Math.exp(Ie(l.deltaY*(l.deltaMode?24:1),-160,160)*(l.ctrlKey?.009:.0022)),qs(),p&&!De){let C=1-Ht.d/y;Ht.x+=(p[0]-Ht.x)*C,Ht.z+=(p[1]-Ht.z)*C,qs()}},{passive:!1});let Jo=l=>{We(),Ht.d*=l,qs()};Yt("in").onclick=()=>Jo(.62),Yt("out").onclick=()=>Jo(1/.62);let La=Yt("zr"),Wh=.035;La.oninput=()=>{We(),Ht.d=_n*Math.pow(Wh,La.value/100),qs()};let Ko=()=>{De=null,bs(),Object.assign(Ht,xi),Le.a=((Le.a+180)%360+360)%360-180};Yt("home").onclick=()=>{We(),Ko()};let rf=0,Cr=l=>{let p=Yt("say");p.textContent=l,p.style.opacity=1,clearTimeout(rf),rf=setTimeout(()=>p.style.opacity=0,5200)};Yt("me").onclick=()=>{if(We(),!navigator.geolocation)return Cr("This browser cannot share a location. Type your town instead.");Cr("Looking for your location"),navigator.geolocation.getCurrentPosition(l=>{let[p,y]=Ih(l.coords.longitude,l.coords.latitude);if(!Lt(p,y))return Cr("You are outside Switzerland, so the map stays on the whole country.");let[C]=P.closest(p,y,2);Yt("say").style.opacity=0,C&&ns(C,.12)},()=>{Cr("The browser did not share your location. Type your town instead."),Yt("q").focus()},{timeout:12e3,maximumAge:6e5})};let af="",m0=()=>{let l=$s(ze/2-50,pn/2),p=$s(ze/2+50,pn/2);if(!l||!p)return;let y=Math.hypot(l[0]-p[0],l[1]-p[1])/100,C=.5;for(let B of[1,2,5,10,20,50,100])B/y<=115&&(C=B);let b=Math.round(C/y),D=C+b*1e3;D!==af&&(af=D,Yt("scale").firstElementChild.textContent=C<1?"500 m":C+" km",Yt("scale").lastElementChild.style.width=b+"px");let k=Math.round(Math.log(Ie(Le.d/_n,Wh,1))/Math.log(Wh)*100);return document.activeElement!==La&&+La.value!==k&&(La.value=k),y};Yt("lay").onclick=()=>{We(),document.body.classList.toggle("lay")};let Ai=null,Nn=null,Zs=Yt("tip"),jo=null;function of(){if(Nn=jo=null,z.style.cursor="",!Ai)return;let[l,p]=Ai;for(let k of Ws)if(k.f&&l>k.x-14&&l<k.x-14+k.d.firstChild.offsetWidth&&p>k.y-48&&p<k.y-4){jo=k.f,Nn=k.f.q.tip||null,z.style.cursor="pointer";return}let y=(Ke?22:14)*an(1,.5,Je(.3,.8,mn)),C=R(M),b=(k,B,W,Y,dt=0)=>{let tt=Pt(k,B,W),G=Math.hypot(tt[0]-l,tt[1]-p)+dt;if(G<y&&tt[2]<1)return y=G,Nn=Y(),!0},D=Ke&&mn>.35&&!ti();if(!D)for(let k=0;k<Ne.instanceCount;k++){let B=k*4;b(Ue.array[B],Ue.array[B+1],Ue.array[B+2],()=>({k:"p",x:Ue.array[B],y:-Ue.array[B+2]}))}if(Nn){let k=1;for(let[B,W]of mi)if(O(W,m(M)/1e3,ke)){let Y=Math.hypot(ke.x-Nn.x,ke.y-Nn.y);Y<k&&(k=Y,Nn.id=B)}Nn.id||(Nn=null)}if(D||o.each(C,(k,B,W)=>{let Y=e0[o.mode(k)];_s(Qd[Y])&&Lt(W.x,W.y)&&b(W.x,W.z*2,-W.y,()=>({k:"r",N:o,r:k,s:B}))}),!D&&_s("bus")&&mn<.7&&c.each(C,(k,B,W)=>{Lt(W.x,W.y)&&b(W.x,W.z*2,-W.y,()=>({k:"r",N:c,r:k,s:B}),3)}),Vt===Zn&&oe&&Ye.ski)for(let k of oe)b(k.x,x(k.x,k.y)*2,-k.y,()=>({k:"a",a:k}),1);if(xe&&_s("quake"))for(let k of xe.quakes)k.m0<=M&&k.m0>M-(Jt==="quake"?31*$t:$t)&&b(k.p[0],x(...k.p)*2,-k.p[1],()=>({k:"q",q:k}),2)}function Qo(l){if(l.k==="a")return[l.a.x,x(l.a.x,l.a.y),l.a.y];if(l.k==="q")return[l.q.p[0],x(...l.q.p),l.q.p[1]];if(l.k==="p"){let y=mi.get(l.id);return y&&O(y,m(M)/1e3,ke)?[ke.x,ke.h,ke.y]:null}let p=l.N.where(l.r,l.s,R(M));return p?[p.x,p.z,p.y]:null}function g0(l){if(l.k==="a"){let y=Me.days[ba()].a[l.a.ski-1];return`<b>${rn(l.a.nm)}</b>${y[1]} cm of snow at the top, ${Math.round(l.a.all)} km of slopes`}if(l.k==="q"){let y=Math.round(l.q.km);return`<b>Earthquake, magnitude ${l.q.m}</b>${rn(Uh(l.q))}<br>${A(l.q.m0)}, ${y?`${y} km deep`:"near the surface"}`}if(l.k==="p"){let y=Math.hypot(ke.vx,ke.vy)*3600;return`<b>Flight ${rn(l.id)}</b>${Mn(Math.round(ke.h*10)*100)} m high, ${Mn(Math.round(y/10)*10)} km/h${mi.get(l.id)?.at(-1).type?`<br>Aircraft type ${rn(mi.get(l.id).at(-1).type)}`:""}`}let p=l.N.about(l.r,l.s,R(M));return p?`<b>${Lh[p.mode]}${p.mode===2||p.mode===3?"":" "+rn(p.line)}${p.to?" to "+rn(p.to):""}</b>Next stop ${rn(p.next)}, ${A(p.at)}`:""}let Da=Yt("mark"),tl="";function x0(){let l=De||!gn&&Nn,p=l&&Qo(l);if(gn&&p){let[B,W]=Pt(p[0],p[1]*2,-p[2]);Zs.style.opacity=0,Da.style.opacity=1,Da.style.transform=`translate(${B.toFixed(1)}px,${W.toFixed(1)}px)`,tl="";return}if(!p){De&&!gn&&(De=null),Zs.style.opacity=Da.style.opacity=0,tl="";return}let y=g0(l);y!==tl&&(Zs.innerHTML=tl=y);let[C,b]=Pt(p[0],p[1]*2,-p[2]),D=Zs.offsetWidth,k=Zs.offsetHeight;Zs.style.transform=`translate(${Ie(C+20,8,ze-D-8).toFixed(1)}px,${Ie(b-k-18,8,pn-k-8).toFixed(1)}px)`,Zs.style.opacity=1,Da.style.opacity=1,Da.style.transform=`translate(${C.toFixed(1)}px,${b.toFixed(1)}px)`}let Js=Yt("t"),_0=Yt("knob"),Xh=Yt("clock"),Qi=Yt("line"),lf=44,cf=24,jn=0,$h="",Qn=0,Fn=1,Rr=$t,_i=0,Oi=0,wn=null,el=[],qh="",Ms=()=>P.map?_(P.map.t0+(P.map.n-1)*3600)-1:u(),ts=l=>(l-Qn)/Fn*jn,Yh=l=>Qn+Ie(l/jn)*Fn;function hf(){jn=Qi.clientWidth,Rr=jn<480?480:$t;let l=u();Fn=Math.min(Ms()-l+Rr,Math.max(jn/(jn<480?4.3:5),48)*60);let p=Rr-$t,y=Math.max(0,Ms()-Fn-l+Rr);_i=Ie(_i,p,y),Oi=Ie(Oi,p,y),Qn=l-Rr+_i}let v0=["Z\xFCrich","Gen\xE8ve","Basel","Bern","Lausanne","Luzern","St. Gallen"],nl=null;async function y0(){let l=xe.map.run,p=v0.map(y=>P.names.find(C=>C.name===y)).filter(Boolean);if(!(nl&&p[0].v?.run===l))try{await Promise.all(p.map(async y=>{y.v?.run!==l&&(y.v=await ms(pi+"live/place?i="+y.i))})),nl=p,qh="",es()}catch(y){console.warn(y.message)}}function M0(l){let p=(nl||[]).map(Y=>rl(l,Y)).filter(Boolean);if(!p.length)return null;let y=Y=>p.reduce((dt,tt)=>dt+tt[Y],0)/p.length,C=y("S"),b=0,D=0,k=0;for(let Y=7;Y<20;Y++){let dt=P.wet[Math.round((m(l)/1e3+Y*3600-P.map.t0)/3600)];dt&&(b+=dt[0],D+=dt[1],k++)}b/=k||1,D/=k||1;let B=b>=9||D>=9,W=Y=>Y<9?0:Y<22?1:Y<45?2:3;return{lo:y("lo"),hi:y("hi"),l:{s:B?0:C>1.5?2:C>.45?1:0,c:B?2:C>1.75?0:C>.9?1:2,r:W(b),f:W(D),t:0,g:!B&&y("fog")>.5?1:0}}}let uf=(l,p)=>Math.floor(u()/$t)===Math.floor(l/$t)?"Today":I(l,p),df=l=>{We(),De=null,Ss(Math.floor(u()/$t)*$t===l?u():l+720)};function S0(){if(!P.map)return;let l=[ne?.i,!!ne?.v,Math.floor(u()/60),xe.map.run,!!nl].join();if(l!==qh){qh=l,Yt("days").textContent="",el=[];for(let p=Math.floor((u()-$t)/$t)*$t;p<Ms()-60;p+=$t){let y=document.createElement("button"),C=ne?rl(p):M0(p);y.className="d",y.innerHTML=`${C?_a(C.l):""}<span></span>${C?`${Ut(C.lo)===Ut(C.hi)?"":`<em>${Ut(C.lo)}</em> `}<b>${Ut(C.hi)}</b>`:""}`,y.setAttribute("aria-label",`${I(p,"long")}${C?`, ${Ut(C.lo)} to ${Ut(C.hi)}`:""}`);let b={m:p,e:y,n:y.querySelector("span")};y.onclick=D=>{D.detail||df(p)},y.day=p,Yt("days").append(y),el.push(b)}}for(let p of el){let y=Math.max(0,ts(p.m)),C=Math.min(jn,ts(p.m+$t)),b=C-y;if(p.e.hidden=b<40,b<40)continue;p.e.style.transform=`translateX(${y.toFixed(1)}px)`,p.e.style.width=b.toFixed(1)+"px",p.e.classList.toggle("first",y<1);let D=b<66?0:b<88?1:b<118?4:b<176?2:3;p.z!==D&&(p.z=D,p.e.dataset.z=D,p.n.textContent=uf(p.m,D===3?"long":"short"))}}function es(){hf();let l=Yt("strip"),p=jn,y=lf,C=Math.min(2,devicePixelRatio||1);if(!p)return;l.width!==Math.round(p*C)&&(l.width=Math.round(p*C),l.height=(lf+cf)*C);let b=l.getContext("2d");b.setTransform(C,0,0,C,0,0),b.clearRect(0,0,p,y+cf);let[D,k]=ne?xa(ne.x,ne.y):[8.2,46.8],B=Z(),W=ts(u());b.save(),b.beginPath(),b.roundRect(0,0,p,y,7),b.clip(),b.fillStyle="rgba(3,8,26,.42)",b.fillRect(0,0,p,y);for(let G=0;G<p;G+=2){let q=Je(-7,6,Lo(m(Qn+(G+1)/p*Fn),D,k));q>.01&&(b.fillStyle=`rgba(150,186,240,${(.27*q).toFixed(3)})`,b.fillRect(G,0,2,y))}if(P.map){for(let G=0;G<P.map.n-1;G++){let q=P.map.t0+G*3600,$=ts(_(q)),st=ts(_(q+3600));if(st<0||$>p)continue;let yt,gt;if(ne){let ie=P.mm(ne,q+1700,B),Ae=se(P.val(ne,0,q+1800,B));yt=Ae?0:ie,gt=Ae?ie:0,yt=yt<.06?0:Math.sqrt(Ie(yt/7)),gt=gt<.06?0:Math.sqrt(Ie(gt/5))}else{let ie=P.wet[G],Ae=P.wet[G+1];yt=(ie[0]+Ae[0])/200,gt=(ie[1]+Ae[1])/200,yt=yt<.008?0:yt*.93+.04,gt=gt<.008?0:gt*.93+.04}let it=yt*(y-4),ee=gt*(y-4),wt=Math.max(1,st-$-1);b.globalAlpha=st<W?.5:1,b.fillStyle=b0,b.fillRect($,y-it,wt,it),b.fillStyle=w0,b.fillRect($,y-it-ee,wt,ee)}if(b.globalAlpha=1,ne){let G=[],q=99,$=-99;for(let yt=0;yt<=p;yt+=3){let gt=P.val(ne,0,m(Qn+yt/p*Fn)/1e3,B);G.push([yt,gt]),q=Math.min(q,gt),$=Math.max($,gt)}let st=yt=>7+($-yt)/Math.max(6,$-q)*(y-16);b.beginPath(),G.forEach(([yt,gt],it)=>b[it?"lineTo":"moveTo"](yt,st(gt))),b.lineJoin="round",b.strokeStyle="rgba(8,14,38,.6)",b.lineWidth=4,b.stroke(),b.strokeStyle="#fff",b.lineWidth=2,b.stroke()}}let Y=Fn/60,dt=p/Y;b.fillStyle="rgba(243,246,255,.2)";for(let G=Math.ceil(Qn/$t)*$t;G<Qn+Fn;G+=$t){let q=ts(G);q>2&&b.fillRect(Math.round(q),0,1,y)}b.restore(),W>0&&W<p&&(b.fillStyle="rgba(243,246,255,.75)",b.fillRect(W-.5,0,1,y),b.beginPath(),b.moveTo(W-4.5,0),b.lineTo(W+4.5,0),b.lineTo(W,6),b.fill()),b.fillStyle="rgba(243,246,255,.74)",b.font="400 13px Geologica, sans-serif",b.textAlign="center";let tt=dt*6>=27?360:720;for(let G=Math.ceil(Qn/tt)*tt;G<Qn+Fn;G+=tt){if(G%$t===0)continue;let q=ts(G);q>9&&q<p-9&&b.fillText(A(G).slice(0,2),q,y+17)}S0(),$h=""}let b0="#5ba8ff",w0="#f69ee8";function T0(l){let p=u()-Rr;if(wn){if(wn.on){let C=wn.x>jn-26?1:wn.x<26?-1:0;if(C){let b=_i;_i=Oi=_i+C*l*Fn*.45,hf(),Math.abs(_i-b)>.5&&(es(),Ss(Yh(wn.x)),Ks(wn.x))}}return}let y=H??M;y>Qn+Fn+.5?Oi=y-Fn*.62-p:y<Qn-.5?Oi=y-Fn*.2-p:U==="live"&&(Oi=0),Math.abs(Oi-_i)>.5&&(_i+=(Oi-_i)*(1-Math.exp(-l*7)),Math.abs(Oi-_i)<2&&(_i=Oi),es())}let Ir=Yt("peek"),Zh=Yt("ghost");function Ks(l){if(l==null||!P.map){Ir.style.opacity=Zh.style.opacity=0;return}let p=Ie(Yh(l),u()-$t,Ms()),y=m(p)/1e3,C=Z(),b;if(ne){let B=P.val(ne,0,y,C),W=P.mm(ne,y,C),Y=se(B);b=`${Ut(B)}, ${W>.05?`${zt(W,Y)} ${Y?"snow":"rain"} an hour`:"dry"}`}else{let[B,W]=Aa(p).map(Math.round);b=B+W<1?"Dry almost everywhere":[B>=1&&`Rain on ${B}%`,W>=1&&`${B>=1?"snow":"Snow"} on ${W}%`].filter(Boolean).join(", ")+" of the country"}Ir.innerHTML=`<b>${uf(p,"long")} ${A(p)}</b>${b}`;let D=Qi.getBoundingClientRect(),k=Ir.offsetWidth;Ir.style.transform=`translate(${Ie(D.left+l-k/2,8,ze-k-8).toFixed(1)}px,${(document.querySelector("footer").getBoundingClientRect().top-Ir.offsetHeight-8).toFixed(1)}px)`,Ir.style.opacity=1,Zh.style.opacity=wn?.on?0:1,Zh.style.transform=`translateX(${l.toFixed(1)}px)`}let ff=l=>Ie(l.clientX-Qi.getBoundingClientRect().left,0,jn),pf=l=>{De=null,Ss(Yh(l)),Ks(l)};Qi.onpointerdown=l=>{if(l.button)return;We();let p=ff(l),y=l.target.closest(".d");wn={x:p,x0:p,day:y?.day,on:!y},Qi.setPointerCapture(l.pointerId),wn.on&&pf(p)},Qi.onpointermove=l=>{let p=ff(l);wn?(We(),wn.x=p,!wn.on&&Math.abs(p-wn.x0)>6&&(wn.on=!0),wn.on&&pf(p)):l.pointerType==="mouse"&&(l.target.closest(".d")?Ks():Ks(p))},Qi.onpointerup=Qi.onpointercancel=l=>{if(!wn)return;let p=wn;wn=null,!p.on&&l.type==="pointerup"&&p.day!=null&&df(p.day),l.pointerType!=="mouse"||p.on===!1?Ks():Ks(p.x)},Qi.onpointerleave=()=>{wn||Ks()};let Ss=l=>{H=Ie(l,u()-$t+.5,Ms()),Math.abs(H-u())<9?(H=null,U="back"):U="still"},A0=()=>{U="still",H=null};Js.oninput=()=>{De=null,Fi=performance.now(),Ss(Qn+Js.value/Js.max*Fn)};let mf=()=>{if(Fi=performance.now(),De=null,U==="play"||U==="intro")return A0();H=null,M>Ms()-60&&(M=u()),U="play"};Yt("play").onclick=mf,Yt("live").onclick=()=>{We(),Ss(u())},Yt("about").onclick=Yt("about2").onclick=()=>{document.body.classList.remove("lay"),Yt("info").showModal()},Yt("info").onclick=l=>{l.target===Yt("info")&&Yt("info").close()},addEventListener("keydown",l=>{l.target.closest("dialog,input")||gn||(l.key===" "&&!l.target.closest("button")&&(l.preventDefault(),mf()),l.key==="Escape"&&(ne?Qh():Jt&&Jt!=="ski"&&Ar(null),De=null),(l.key==="+"||l.key==="=")&&Jo(.62),l.key==="-"&&Jo(1/.62),/^[1-6]$/.test(l.key)&&fn(l.key-1))});let E0='<path d="M4 2l14 8-14 8z"/>',C0='<path d="M3 2h5v16H3zM12 2h5v16h-5z"/>',il=(l,p)=>{l.textContent!==p&&(l.textContent=p)};function gf(){let l=u(),p=U==="live",y=U==="play"||U==="intro",C=A(M),b=Ie((M-Qn)/Fn)*jn,D=C+p+y+b.toFixed(1)+jn+Math.floor(M/$t)+(ne?.i||"");if(D===$h)return;$h=D;let k=Math.floor(M/$t)===Math.floor(l/$t);Xh.textContent=k?C:`${I(M)} ${C}`,_0.style.transform=`translateX(${b.toFixed(1)}px)`;let B=Xh.offsetWidth/2;Xh.style.transform=`translateX(${(Ie(b,B,jn-B)-b-B).toFixed(1)}px)`,Js.max=Math.round(Fn/10),(document.activeElement!==Js||y||p)&&(Js.value=Math.round((M-Qn)/10)),Js.setAttribute("aria-valuetext",`${I(M,"long")} ${C}`);let W=!p&&Math.abs(M-l)>9,Y=Yt("live");Y.dataset.f!==String(W)&&(Y.dataset.f=W,Y.disabled=!W,Y.textContent=W?"Now":"Live",Y.setAttribute("aria-label",W?"Back to now":"The map shows this minute"));for(let st of el)st.e.classList.toggle("on",st.m===Math.floor(M/$t)*$t);{let st=Math.max(0,ts(Math.floor(M/$t)*$t)),yt=Math.min(jn,ts((Math.floor(M/$t)+1)*$t)),gt=Yt("col").style;gt.transform=`translateX(${st.toFixed(1)}px)`,gt.width=Math.max(0,yt-st).toFixed(1)+"px"}il(Yt("title"),p||!W?"Switzerland right now":`Switzerland at ${C}`),il(Yt("date"),N(M));let[dt,tt]=ne?xa(ne.x,ne.y):[7.44,46.95],[G,q]=Do(S+Math.floor(M/$t)*$t*6e4,dt,tt);il(Yt("sunny"),`Sunrise ${A(_(G/1e3))}, sunset ${A(_(q/1e3))}${ne?"":" in Bern"}`);let $=Yt("play");$.dataset.r!==String(y)&&($.dataset.r=y,$.firstElementChild.innerHTML=y?C0:E0,$.setAttribute("aria-label",y?"Pause":"Play the forecast"))}let ne=null,Pr="",xf=["north","north-east","east","south-east","south","south-west","west","north-west"],Jh='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l12 12M14 2L2 14"/></svg>',Kh=l=>l.nm.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),jh=()=>{Ui||history.replaceState(null,"",Vt||ne?`#${ks[Vt][0]}${ne?"/"+Kh(ne):""}`:location.pathname+location.search)},R0=l=>P.names.find(p=>p.name===l)||oe?.find(p=>p.name===l),sl=null,Qh=()=>{let l=sl;sl=null,l?(bs(),Object.assign(Ht,l)):Ko()};async function ns(l,p=.12,y){We(),De=null,y?ne||(sl=Ht.d<_n*.6?{...Ht}:null):sl=null,ne=l,Yt("q").value="",Ua([]),document.body.classList.remove("lay");{let b=Math.min(_n,900);Ht.d=Math.min(Ht.d,b*p),p<.3&&(Ht.e=50,Ht.d=b*(l.ski?Ie(.055+Math.sqrt(l.all)*.0085,.08,.17):p))}l.ski&&Vt!==Zn&&fn(Zn),(Ke||ze<1180)&&Jt&&(Jt=null,Ta()),Ht.x=l.x,Ht.z=-l.y,qs(),Yt("card").innerHTML=`<header><div><h2>${rn(l.nm)}</h2></div></header>`,Yt("card").hidden=!1,document.body.classList.add("placed"),jh(),Xe=0;let C=(Ze.d.last||[]).filter(b=>b!==l.name);if(Ze.d.last=[l.name,...C].slice(0,4),Ze.save(),!l.v||l.v.run!==xe.map.run)try{l.v=await ms(pi+"live/place?i="+l.i)}catch{Cr("The forecast for this place could not be loaded. Try again in a minute.")}ne===l&&(al(!0),es(),ys(),ol())}let I0=l=>{let p=Z(),y=qe(l),C=y.t==null?0:_(y.t),b=tt=>se(P.val(l,0,tt,p)),D=tt=>b(tt)?"snow":"rain",k=Array.from({length:19},(tt,G)=>[P.mm(l,p+G*600,p),b(p+G*600)]),B=D(p),W=y.t==null||Math.floor(C/$t)===Math.floor(u()/$t)?"":Sa(C)+" ",Y=y.wet?y.t==null?`The ${B} goes on for a long time.`:`The ${B} stops ${W}${y.t-p>5400?"at ":"at about "}${Be(y)}.`:y.t==null?`Dry for the next ${Math.max(1,Math.floor(((y.end||p+86400)-p)/86400))} days.`:`The next ${D(y.t)} comes ${W}${y.t-p>5400?"at ":"at about "}${Be(y)}.`,dt=k.some(tt=>tt[0]>.1);return`<p class="turn">${Y}</p>${dt?`<div class="soon" role="img" aria-label="Rain and snow in the next three hours">${k.slice(0,18).map(([tt,G])=>`<i class="${G?"sn":""}" style="height:${tt>.1?Math.round(10+90*Math.sqrt(Ie(tt/6))):0}%"></i>`).join("")}</div><div class="soont"><span>now</span><span>1 hour</span><span>2 hours</span><span>3 hours</span></div>`:""}`};function bs(){ne&&(ne=null,Pr="",Yt("card").hidden=!0,document.body.classList.remove("placed"),jh(),es(),ys(),Xe=0,ol())}function rl(l,p=ne){if(!p?.v)return null;let y=Z(),C=99,b=-99,D=0,k=0,B=0,W=0,Y=0,dt=0,tt=Math.max(m(l)/1e3,p.v.t0);for(let st=tt;st<m(l+$t)/1e3&&st<p.v.t0+p.v.n*3600;st+=3600){let yt=P.val(p,0,st,y),gt=p.v.v[1][Math.round((st-p.v.t0)/3600)+1]||0,it=Math.round((st-m(l)/1e3)/3600),ee=Ph(P.sym(p,st));C=Math.min(C,yt),b=Math.max(b,yt),gt>=.05&&(se(yt)?k+=gt:D+=gt),it>=7&&it<20&&ee&&(W++,B+=ee.s-(ee.c===2?.3:0),Y+=ee.g?1:0,dt+=ee.t)}if(b<-90)return null;let G=D+k,q=W?B/W:1,$=st=>st<.3?0:st<3?1:st<12?2:3;return{lo:C,hi:b,r:D,f:k,S:q,fog:W?Y/W:0,l:{s:q>1.5?2:q>.45?1:0,c:G>=.5?2:q>1.75?0:q>.9?1:2,r:G>=.5?$(D):0,f:G>=.5?$(k):0,t:dt>1?1:0,g:G<.5&&Y>W*.5?1:0}}}let P0=l=>[l.r>=.3&&`<span class="w">${l.r<1?l.r.toFixed(1):Math.round(l.r)} mm rain</span>`,l.f>=.3&&`<span class="s">${Math.max(1,Math.round(l.f))} cm snow</span>`].filter(Boolean).join(", "),eS=null,_f=l=>{if(l.hub!==void 0)return l.hub;let p=null,y=0,C=l.type===3?1.6:4;for(let b of[o,c]){for(let D of b.stops().values()){let k=Math.hypot(D.x-l.x,D.y-l.y);if(k>(b===o?C:1.8))continue;let B=(D.n+4)/(.6+k*k);B>y&&(y=B,p={N:b,s:D})}if(p)break}return l.hub=p};function al(l){let p=ne,y=Yt("card");if(!p)return;if(p.ski)return L0(l);let C=Math.abs(M-u())<9,b=Z(),D=Rt(),k=P.val(p,0,D,b),B=se(k??5),W=Math.floor(M/60),Y=[p.i,C,W,Math.round(k),!!p.v,Math.floor(M/5)].join();if(Y===Pr&&!l)return;Pr=Y;let dt=P.mm(p,D,b),tt=D0(p,D,dt,B,C),G=P.val(p,1,D,b),q=P.wind(p,D),$=P.dir(p,D),st=Se(p),[yt,gt]=xa(p.x,p.y),[it,ee]=Do(S+Math.floor(M/$t)*$t*6e4,yt,gt),wt=y.querySelector(".hrs")?.scrollLeft,ie=y.scrollTop,Ae=Ze.d.me===p.name,Qe=Math.floor(u()/60)*60,Xn=p.v?Array.from({length:48},(An,ws)=>{let yi=Qe+(ws+1)*60,is=m(yi)/1e3,Df=P.val(p,0,is,b),pl=p.v.v[1][Math.round((is-p.v.t0)/3600)]||0,ou=Ph(P.sym(p,is));return ou&&(ou.night=Lo(m(yi),yt,gt)<-1),`<button data-m="${yi}" aria-current="${Math.floor(yi/60)===W&&!C}"><span>${yi%$t===0?I(yi):A(yi).slice(0,2)}</span>${_a(ou)}<b>${Ut(Df)}</b><em class="${se(Df)?"s":"w"}">${pl>=.1?pl<1?pl.toFixed(1):Math.round(pl):""}</em></button>`}).join(""):"",Ei=p.v?Array.from({length:9},(An,ws)=>{let yi=(Math.floor(u()/$t)+ws)*$t;if(yi+780>Ms())return"";let is=rl(yi);return is?`<button data-m="${ws?yi+780:u()}"><span>${ws?I(yi):"Today"}</span>${_a(is.l)}<span>${P0(is)}</span><span>${Ut(is.lo)} to ${Ut(is.hi)}</span></button>`:""}).join(""):"",ni=_f(p),vi=ni?ni.N.board(ni.s.k,R(M),5):[],xn=M-R(M);y.innerHTML=`<header><div><h2>${rn(p.nm)}</h2><p>${p.zip?`Postcode ${p.zip}, `:""}${Mn(p.h)} m high</p></div><button class="x" aria-label="Close">${Jh}</button></header>
      <div class="big">${_a(tt)}<b>${Ut(k)}</b><span>${tt?tt.say:""}<br>${C?"right now":`${I(M,"long")} at ${A(M)}`}</span></div>${C&&p.v?I0(p):""}
      <dl>${dt>.05?`<dt>${B?"Snowfall":"Rain"}</dt><dd>${zt(dt,B)} an hour</dd>`:""}${q!=null?`<dt>Wind${$!=null&&q>3?" from the "+xf[Math.round($/45)%8]:""}</dt><dd>${Math.round(q)} km/h</dd>`:""}${G!=null?`<dt>Strongest gusts</dt><dd>${Math.round(G)} km/h</dd>`:""}<dt>Snow on the ground</dt><dd>${re(st)||"none"}</dd><dt>Sunrise and sunset</dt><dd>${A(_(it/1e3))} and ${A(_(ee/1e3))}</dd></dl>
      ${Xn?`<h3>Hour by hour <small>rain in mm, snow in cm</small></h3><div class="hrs">${Xn}</div><h3>The next days</h3><div class="days">${Ei}</div>`:""}<div class="ad">Space for a sponsor</div>
      ${vi.length?`<h3>Leaving from ${rn(ni.s.name)}</h3><ul class="go">${vi.map(An=>`<li><span>${A(An.at)}</span><b>${rn(An.line||Lh[An.mode])}</b><span>${rn(An.to)}</span></li>`).join("")}</ul>`:""}
      <button class="keep" role="checkbox" aria-checked="${Ae}"><i></i><span>Open the map here next time</span></button>`,y.querySelector(".x").onclick=()=>{We(),Qh()},y.querySelectorAll("[data-m]").forEach(An=>An.onclick=()=>{We(),vf(+An.dataset.m)});let tn=y.querySelector(".keep");tn.innerHTML=`${gi}<span>Open the map here next time</span>`,tn.querySelector("path").setAttribute("stroke","#0d1a3a"),tn.onclick=()=>{Ze.d.me=Ae?null:p.name,Ze.save(),Pr="",al(!0)};let $n=y.querySelector(".hrs");if($n&&(wt&&($n.scrollLeft=wt),!C&&l!==!0)){let An=$n.querySelector("[aria-current=true]");An&&(An.offsetLeft<$n.scrollLeft+10||An.offsetLeft>$n.scrollLeft+290)&&($n.scrollLeft=An.offsetLeft-130)}y.scrollTop=l===!0&&!wt?0:ie}function L0(l){let p=ne,y=Yt("card");if(!Me)return;let C=ba(),b=Me.days,[,D,k,B,W,Y,dt,tt,G,q]=b[C].a[p.ski-1],$=xe.aval?.regions[Me.aval[p.ski-1]],st=b[C].t+43200,yt=["s",p.ski,C,Me.made,!!p.v].join();if(yt===Pr&&!l)return;Pr=yt;let gt=y.scrollTop,it=Vo(),ee=b.reduce((xn,tn,$n)=>tn.a[p.ski-1][0]>b[xn].a[p.ski-1][0]?$n:xn,0),wt=_f({x:p.bot[0],y:p.bot[1],type:2}),ie=wt?wt.N.board(wt.s.k,R(M),4):[],[Ae,Qe]=xa(p.bot[0],p.bot[1]),Xn=b.map((xn,tn)=>{let $n=xn.a[p.ski-1],An=_(xn.t),ws=p.v&&rl(Math.round(An));return`<button data-m="${tn?An+720:Math.max(u(),Math.min(An+720,u()+1))}" aria-current="${tn===C}"><span>${tn?I(An+5):"Today"}</span>${ws?_a(ws.l):"<svg></svg>"}<span>${tn===ee?"Best day":$n[4]>2?`<span class="s">${$n[4]} cm fresh</span>`:$n[6]>80?"Strong wind":""}</span><span>${$n[5]==null?"":$n[5]<.1?"no sun":$n[5].toFixed(1)+" h sun"}</span></button>`}).join(""),[Ei,ni,vi]=p.km.map(Math.round);y.innerHTML=`<header><div><h2>${rn(p.nm)}</h2><p>Slopes from ${Mn(p.lo)} to ${Mn(p.hi)} m</p></div><button class="x" aria-label="Close">${Jh}</button></header>
      <div class="big sk"><b>${D}<small> cm</small></b><span>of snow at the top,<br>${k}&nbsp;cm in the middle, ${B<1?"none":B+"&nbsp;cm"} at the bottom</span></div>
      <h3>${it[0].toUpperCase()+it.slice(1).replace(/^on /,"n ").replace(/^n n /,"n ")}</h3>
      <dl>${Y==null?"":`<dt>Sunshine from 9 to 16</dt><dd>${Y<.1?"none":Y.toFixed(1)+" hours"}</dd>`}<dt>Fresh snow overnight</dt><dd>${W?W+" cm":"none"}</dd><dt>Strongest gusts at the top</dt><dd>${dt} km/h</dd><dt>Temperature at the top</dt><dd>${Ut(tt)}</dd><dt>Temperature at the bottom</dt><dd>${Ut(G)}</dd>${q>=.5?`<dt>Rain</dt><dd>${zt(q)}</dd>`:""}${$&&st<xe.aval.end+14400?`<dt>Avalanche danger, 1 to 5</dt><dd>${$.l}, ${QM[$.l]}</dd>`:""}</dl>
      <h3>Slopes and lifts</h3><div class="km"><i style="flex:${Ei};background:#0d5cfa"></i><i style="flex:${ni};background:#eb1724"></i><i style="flex:${vi};background:#0d0f1a"></i></div><p class="kt">${Ei} km easy, ${ni} km medium, ${vi} km hard<br>${p.nl} lifts</p>
      <h3>The next days</h3><div class="days ski">${Xn}</div><div class="ad">Space for a sponsor</div>
      <p class="note">${p.web?`This map does not know which lifts run. <a href="${rn(p.web)}" target="_blank" rel="noopener">The ski area says so on its website</a>.`:"This map does not know which lifts run today."}</p>
      ${ie.length?`<h3>Leaving from ${rn(wt.s.name)}</h3><ul class="go">${ie.map(xn=>`<li><span>${A(xn.at)}</span><b>${rn(xn.line||Lh[xn.mode])}</b><span>${rn(xn.to)}</span></li>`).join("")}</ul>`:""}
      <p class="note"><a href="https://www.google.com/maps/dir/?api=1&destination=${Qe.toFixed(5)},${Ae.toFixed(5)}&travelmode=transit" target="_blank" rel="noopener">Find the way there by train and bus</a></p>`,y.querySelector(".x").onclick=()=>{We(),Qh()},y.querySelectorAll("[data-m]").forEach(xn=>xn.onclick=()=>{We(),vf(+xn.dataset.m)}),y.scrollTop=l===!0&&!gt?0:gt}function D0(l,p,y,C,b){let D=Ph(P.sym(l,p));if(!D)return D;let[k,B]=xa(l.x,l.y);D.night=Lo(p*1e3,k,B)<-1;let W=y>.1,Y=y>4?3:y>1?2:1;if(p<=Z()+600){if(W&&!(C?D.f:D.r))return{...D,s:0,c:2,g:0,r:C?0:Y,f:C?Y:0,say:["Light ","","Heavy "][Y-1]+(C?"snow":"rain")};if(!W&&(D.r||D.f))return{...D,r:0,f:0,t:0,c:2,say:"Cloudy"}}return D.night&&/sun/i.test(D.say)&&(D.say=D.c>1?"Mostly cloudy":D.c?"Partly cloudy":"Clear"),D.say=D.say[0].toUpperCase()+D.say.slice(1),D}let vf=l=>Ss(l),Wn=Yt("q"),Na=Yt("hits"),js=[],Qs=0,N0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" aria-hidden="true"><path d="M9 16.500c3.600-4 5.200-6.700 5.200-9A5.200 5.200 0 0 0 3.800 7.500c0 2.300 1.600 5 5.200 9z"/><circle cx="9" cy="7.300" r="1.700"/></svg>',U0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" aria-hidden="true"><path d="M1.500 15L7 4.500l3.300 6 1.900-2.700L16.500 15z"/></svg>';function Ua(l,p){js=l,Qs=0,Na.hidden=!l.length&&!p,Wn.setAttribute("aria-expanded",!Na.hidden),Na.innerHTML=l.map((y,C)=>`<li role="option" id="h${C}" aria-selected="${!C}" data-i="${C}">${y.ask?y.ic:y.ski?F0:y.type===3?U0:N0}${rn(y.nm)}<span>${y.ask?"":y.ski?"ski area":y.type===3?Mn(y.h)+" m":y.zip}</span></li>`).join("")||(p?"<li>No place with this name</li>":""),l.length?Wn.setAttribute("aria-activedescendant","h0"):Wn.removeAttribute("aria-activedescendant")}let F0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12.500l13 3.300M6 4.500l3.500 3-2.200 3.300 3 2.700M9.500 7.500l3 .8"/><circle cx="8" cy="2.500" r="1.200"/></svg>',O0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" aria-hidden="true"><path d="M6.500 4.500h9M6.500 9h9M6.500 13.500h9M2.500 4.500h.1M2.500 9h.1M2.500 13.500h.1"/></svg>',B0=()=>Me?[[`Best ski areas ${Vo()}`,Zn,"ski"],["Warmest and coldest places",2,"top"],["Heaviest rain and snow",1,"top"],["Latest earthquakes",0,"quake"]].map(([l,p,y])=>({ask:1,nm:l,ic:O0,run:()=>{We(),ne&&bs(),fn(p),Ar(y),Ht.d<_n*.6&&Ko()}})):[],yf=()=>(Ze.d.last||[]).map(R0).filter(Boolean).slice(0,3).concat(B0()),Mf=l=>{let p=P.find(l),y=l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),C=/^\d+$/.test(y)||y.length<2?[]:(oe||[]).filter(b=>(" "+b.n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()).includes(" "+y)).slice(0,3);return Vt===Zn?C.concat(p).slice(0,7):p.slice(0,7-C.length).concat(C)},Sf=l=>{l.ask?(Ua([]),l.run()):ns(l)};Wn.oninput=()=>{We();let l=Wn.value.trim(),p=l?Mf(l):yf();Ua(p,l.length>1&&P.places.length)},Wn.onfocus=()=>{Wn.value||Ua(yf())},Wn.onblur=()=>setTimeout(()=>Ua([]),160),Wn.onkeydown=l=>{l.key==="Escape"&&(Wn.value="",Wn.blur()),l.key==="Enter"&&js[Qs]&&(Sf(js[Qs]),Wn.blur()),/^Arrow(Up|Down)$/.test(l.key)&&js.length&&(l.preventDefault(),Qs=(Qs+(l.key==="ArrowDown"?1:-1)+js.length)%js.length,[...Na.children].forEach((p,y)=>p.setAttribute("aria-selected",y===Qs)),Wn.setAttribute("aria-activedescendant","h"+Qs))},Na.onpointerdown=l=>{let p=l.target.closest("[data-i]");p&&(l.preventDefault(),Sf(js[+p.dataset.i]),Wn.blur())};let tr=[],Fa=0,tu=0,eu=l=>l.peak??l.type===3?"on":"in",k0=l=>{l=Math.round(l);let p=l/60|0,y=l%60;return[p&&`${p} hour${p>1?"s":""}`,y&&`${y} minute${y>1?"s":""}`].filter(Boolean).join(" ")};function ol(){if(!xe||!P.F)return;let l=Z(),p=u(),y=[],C=xe.stations.map(wt=>[wt,P.stat(wt,0,l),P.stat(wt,1,l)]).filter(wt=>wt[1]!=null),b=C.reduce((wt,ie)=>ie[1]>wt[1]?ie:wt),D=C.reduce((wt,ie)=>ie[1]<wt[1]?ie:wt),k=C.filter(wt=>wt[2]!=null),B=k.reduce((wt,ie)=>ie[2]>wt[2]?ie:wt,k[0]),W=wt=>()=>{let[ie]=P.closest(wt.X??wt.x,wt.Y??wt.y);return ie},Y=wt=>`<u>${rn(wt)}</u>`,dt=Aa(p);y.push({v:2,h:d0(l)},{v:2,h:`It is warmest ${eu(b[0])} ${Y(b[0].nm)} with ${Ut(b[1])}.`,go:W(b[0])},{v:2,h:`It is coldest ${eu(D[0])} ${Y(D[0].nm)} with ${Ut(D[1])}.`,go:W(D[0])}),B&&y.push({v:3,h:`The strongest gusts are ${eu(B[0])} ${Y(B[0].nm)}, ${Math.round(B[2])} km/h.`,go:W(B[0])});let tt=xe.rain?.speed;if(tt&&dt[0]+dt[1]>=2){let wt=Math.hypot(...tt),ie=dt[1]>dt[0]*2?"snow":dt[1]>3?"rain and snow":"rain";y.push({v:1,h:wt<9?`The ${ie} hardly move${ie.includes(" ")?"":"s"}.`:`The ${ie} move${ie.includes(" ")?"":"s"} ${xf[Math.round(Math.atan2(tt[0],tt[1])/Math.PI*4+8)%8]} at about ${Math.round(wt/5)*5} km/h.`})}dt[1]>=1?y.push({v:1,h:`It is ${Y("snowing")} on ${Math.round(dt[1])}% of the country${dt[0]>=1?` and raining on ${Math.round(dt[0])}%`:""}.`}):dt[0]>=1&&y.push({v:1,h:`It is ${Y("raining")} on ${Math.round(dt[0])}% of the country.`});let G=wt=>wt[0]+wt[1]>=4,q=Math.max(0,Math.ceil((l-P.map.t0)/3600));if(G(dt)){for(;q<P.wet.length&&G(P.wet[q]);)q++;if(q<P.wet.length){let wt=_(P.map.t0+q*3600);y.push({m:wt,v:1,h:`Almost everywhere is dry from ${Y(`${Math.floor(wt/$t)===Math.floor(p/$t)?"today":I(wt,"long")} at ${A(wt)}`)}.`})}}else{for(;q<P.wet.length&&!G(P.wet[q]);)q++;if(q<P.wet.length){let wt=_(P.map.t0+q*3600),ie=P.wet[q][1]>P.wet[q][0]?"snow":"rain";y.push({m:wt,v:1,h:`The next ${ie} comes ${Y(`${Math.floor(wt/$t)===Math.floor(p/$t)?"today":"on "+I(wt,"long")} at ${A(wt)}`)}.`})}else y.push({v:1,h:`It stays ${Y("dry")} for the next ${Math.floor((P.wet.length-24)/24)} days.`})}let $=xe.snow.filter(wt=>wt.hs>0).reduce((wt,ie)=>!wt||ie.hs>wt.hs?ie:wt,null);if($){let{x:wt,y:ie}=$;y.push({v:4,h:`The deepest snow is measured at ${Y($.name.split(",")[0])}, ${$.hs>=100?($.hs/100).toFixed(1)+" m":$.hs+" cm"}.`,go:W({x:wt,y:ie})})}let[st,yt]=Do(S+Math.floor(p/$t)*$t*6e4,7.44,46.95).map(wt=>_(wt/1e3)),gt=p<st?[st,"rises"]:p<yt?[yt,"sets"]:[Do(S+(Math.floor(p/$t)+1)*$t*6e4,7.44,46.95)[0]/6e4-S/6e4,"rises"];if(y.push({m:gt[0],v:0,h:`The sun ${Y(gt[1])} in Bern in ${k0(gt[0]-p)}.`}),oe&&Me){let wt=Me.days[ba()].a,ie=oe.reduce((Qe,Xn)=>wt[Xn.ski-1][0]>wt[Qe.ski-1][0]?Xn:Qe),Ae=wt[ie.ski-1];y.push({v:Zn,h:`Best for skiing ${Vo()} is ${Y(ie.nm)}, with ${Ae[1]} cm of snow at the top${Ae[5]>=1?` and ${Math.round(Ae[5])} hours of sun`:""}.`,go:()=>ie})}Ee.train>5&&Math.abs(M-p)<9&&y.push({v:0,h:`${Mn(Ee.train)} ${Y("trains")} are on the way.`});let it=xe.quakes.filter(wt=>wt.m0<=p).sort((wt,ie)=>ie.t-wt.t)[0];it&&y.push({v:0,h:`The last ${Y("earthquake")} was near ${rn(Uh(it))}, ${Math.floor(it.m0/$t)===Math.floor(p/$t)?"today":"on "+I(it.m0,"long")} at ${A(it.m0)}, magnitude ${it.m}.`,list:"quake"}),tr=[y.find(wt=>wt.h.includes("snowing")||wt.h.includes("raining")),...y].filter((wt,ie,Ae)=>wt&&Ae.indexOf(wt)===ie),Yt("fact").hidden&&Oa(0);let ee=ne&&!ne.ski?ne:P.names.find(wt=>wt.name===Ze.d.me);document.title=ee?`${Ut(P.near(ee,0,l))} ${ee.nm}, Switzerland right now`:"Switzerland right now"}let bf=()=>{let l=Jt&&tr.filter(y=>y.list===Jt);if(l?.length)return l;let p=tr.filter(y=>y.v===Vt);return Vt&&p.length?p:tr};function Oa(l){let p=bf();if(!p.length||er)return;Fa=(l+p.length)%p.length,tu=performance.now();let y=Yt("fact");y.hidden=!1,y.style.opacity=0,setTimeout(()=>{er||(y.innerHTML=p[Fa].h),y.style.opacity=1,Xe=0},Ui?0:380)}let er="";function z0(){let l=U!=="live"&&Math.abs(M-u())>9&&P.F,p=Yt("fact");if(!l){er&&(er="",Oa(Fa));return}let[y,C]=Aa(M).map(Math.round),b=M<u(),D=b?"was":"is",k=`${b?"This is how it was.":"This is the forecast."} ${y+C<1?`It ${D} dry almost everywhere.`:`It ${D} ${[y>=1&&`raining on ${y}%`,C>=1&&`snowing on ${C}%`].filter(Boolean).join(" and ")} of the country.`}`;k!==er&&(p.hidden=!1,p.style.opacity=1,p.textContent=er=k)}Yt("fact").onclick=()=>{if(We(),er)return;let l=bf()[Fa];if(!l)return;l.v!==Vt&&fn(l.v),l.list&&Ar(l.list),l.m!=null&&Ss(l.m);let p=l.go?.();p?ns(p):l.m==null&&Ko(),tu=performance.now()+9e3};let gn=0,Tn=null,Lr=0,Ba=0,ll=null,G0=Yt("big").firstElementChild,wf=Yt("big").lastElementChild,ka=l=>tr.filter(p=>p.v===l).map(p=>p.h.replace(/<\/?u>/g,"")),V0=()=>{let l=[];return o.each(R(M),(p,y,C)=>{if(o.mode(p)===0&&Lt(C.x,C.y)&&C.f>.02&&C.f<.3){let b=o.about(p,y,R(M));b&&/^(IC|EC|IR|PE|GEX|BEX)/.test(b.line)&&l.push([b.at,p,y])}}),l.sort((p,y)=>y[0]-p[0]),l[Math.floor(Math.random()*Math.min(6,l.length))]},Tf=[{s:22,v:0,say:()=>ka(0).filter(l=>/trains|sun/.test(l)).join(" ")},{s:20,v:2,say:()=>ka(2).join(" ")},{s:26,v:1,run:1,say:()=>`Rain and snow in the next 24 hours. The map shows ${Math.floor(M/$t)===Math.floor(u()/$t)?"today":I(M,"long")} at ${A(M)}.`},{s:34,v:0,ride:1,say:()=>{let l=De&&De.N.about(De.r,De.s,R(M));return l?`${l.line} to ${l.to}. Next stop ${l.next}, ${A(l.at)}.`:""}},{s:20,v:3,say:()=>ka(3).join(" ")},{s:24,v:0,at:()=>P.names.find(l=>l.name===Ze.d.me)||P.names[Math.floor(Math.random()*14)],say:()=>Tn.p?`${Tn.p.nm}, ${Ut(P.near(Tn.p,0,Rt()))}. ${Mn(Tn.p.h)} m high.`:""},{s:18,v:4,say:()=>ka(4).join(" ")},{s:24,v:Zn,say:()=>ka(Zn).join(" ")}];function cl(l){if(Lr=l%Tf.length,Tn={...Tf[Lr]},Ba=performance.now(),De=null,ne=null,Jt=null,Vt=Tn.v,Ye={...Te(Tn.v),aval:0,...Tn.v?{}:{train:1,bus:1,boat:1,plane:1,fall:1,quake:1}},Ta(),It.av.value=0,H=null,vs=!0,Tn.run?(M=u(),U="tour"):(M=u(),U="live"),Object.assign(Ht,xi),Ht.d=xi.d*(ze>760?1.05:1),Ht.a=xi.a+(Lr%2?3:-3),Tn.ride){let p=V0();if(!p)return cl(Lr+1);De={k:"r",N:o,r:p[1],s:p[2]},Ht.d=_n*.15,Ht.e=40,Ht.a=20}Tn.at&&(Tn.p=Tn.at(),Tn.p&&(Ht.x=Tn.p.x,Ht.z=-Tn.p.y,Ht.d=_n*.16,Ht.e=38,Ht.a=-24)),Xe=0}async function nu(l){if(!gn){if(bs(),gn=1,ul=0,cl(0),document.body.classList.add("show"),ys(),l)try{await document.documentElement.requestFullscreen?.()}catch{}try{ll=await navigator.wakeLock?.request("screen")}catch{}ul=0,Ba=performance.now()}}function hl(){gn&&(gn=0,Tn=null,document.body.classList.remove("show"),ll?.release?.().catch(()=>{}),ll=null,document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),De=null,Object.assign(Ht,xi),M=u(),U="live",fn(+(Ze.d.view||0)),Fi=performance.now(),setTimeout(ys,700))}let ul=0;Yt("full").onclick=()=>{Ze.d.view=Vt,nu(!0)},addEventListener("pointermove",l=>{if(!gn){Fi=performance.now();return}ul+=Math.abs(l.movementX||0)+Math.abs(l.movementY||0),ul>60&&performance.now()-Ba>1200&&hl()}),addEventListener("pointerdown",()=>{Fi=performance.now(),gn&&hl()},!0),addEventListener("keydown",()=>{Fi=performance.now(),gn&&hl()},!0),document.addEventListener("visibilitychange",async()=>{if(!document.hidden&&gn)try{ll=await navigator.wakeLock?.request("screen")}catch{}});let Af="",iu=0,Ef=-1,Cf=0,Rf=0,dl=1,fl=0,If=0,Dr=[0,0],Pf=()=>{let l=R(M);l-5>=dl&&l+1<=fl||(dl=l-300,fl=l+900,o.range(dl,fl),c.range(dl,fl))},su=()=>{let l=m(M)/1e3;if(P.map){let p=Ie((l-P.map.t0)/3600,0,P.map.n-1);It.gt.value=(p+.5)/P.map.n;let[y,C,b]=P.step(l,1);It.fA.value.set((y+.5)/P.map.n,(y+1.5)/P.map.n,C),It.fv.value.set(b[0],-b[1]),P.map.snow&&(It.pt.value=(P.sk(l)+.5)/P.map.snow.n)}if(P.r0){let[p,y,C]=P.step(l);It.rA.value.set((p+.5)/P.rn,(p+1.5)/P.rn,y),It.rv.value.set(C[0],-C[1]),It.fm.value=P.map?P.fm(l):0}};function Lf(l){if(requestAnimationFrame(Lf),document.hidden||!(ji.size||l-Fi<5e3||U!=="live"&&U!=="still"||Math.abs(Math.log(Ht.d/Le.d))>.002||Math.hypot(Ht.x-Le.x,Ht.z-Le.z)>Le.d*.002)&&l-iu<30)return;let y=Math.min(.1,(l-iu)/1e3||0);iu=l,ru(l,y)}function ru(l,p){let y=u(),C=Ms();if(U==="live")M=y;else if(U==="back")M+=(y-M)*(1-Math.exp(-p*5)),Math.abs(y-M)<.4&&(M=y,U="live");else if(U==="play")M+=p*(Vt===1&&M>y-9&&M<y+330?18:60),M>=C&&Ss(y);else if(U==="tour")M=Math.min(C,y+$t*Je(0,1,(l-Ba)/25e3));else if(U==="intro"){If+=p/(window.loaded||performance.now()>14e3?7:60);let it=Ie(If);M=y-720*(1-it*it*(3-2*it)),it>=1&&(M=y,U="live")}else U==="still"&&(H!=null?(M+=(H-M)*(1-Math.exp(-p*11)),Math.abs(H-M)<.3&&(M=H+.01,H=null)):M+=p/60,Math.abs(M-y)<.5&&H==null&&(U="live"));if(Pf(),gn)if(l-Ba>Tn.s*1e3)cl(Lr+1);else{il(G0,A(y));let it=Tn.say();wf.textContent!==it&&(wf.textContent=it,(zh.length!==2||l-Xe>200)&&ys())}else!Ui&&l-Fi>18e4&&U==="live"&&!document.querySelector("dialog[open]")&&document.activeElement!==Wn&&!ne&&!qd&&(Ze.d.view=Vt,nu(!1));if(De){let it=Qo(De);if(it){let ee=1-Math.exp(-p*3);Ht.x+=(it[0]-Ht.x)*ee,Ht.z+=(-it[2]-Ht.z)*ee}}let b=1-Math.exp(-p*(gn?1.3:7)),D=1-Math.exp(-p*6);for(let it of["x","z","a","e"])Le[it]+=(Ht[it]-Le[it])*b;Le.d*=Math.exp(Math.log(Ht.d/Le.d)*b),mn=Le.d/_n;let k=0;cn.forEach((it,ee)=>{let wt=ee+1===Vt?1:0;if(it!==wt){let ie=Math.abs(wt-it)<.004?wt:it+(wt-it)*D;k=1,cn[ee]=ie}}),k&&(Ra(),Er=-1);let B=qd||Ui?0:Math.sin(l/9e3)*5*Je(.7,.95,mn)*Je(1500,6e3,l-Fi),W=1-Je(.55,.95,mn),Y=ze<=760,dt=Y?0:(ne?-192:0)+(Jt?185:0),tt=Y&&(ne||Jt)?pn*.19:0;Dr[0]+=(an(Hh[0]-(gn&&!Y?ze*.05:0),0,W)+dt*W-Dr[0])*(Ui?1:b),Dr[1]+=(an(Hh[1]-(gn?pn*.055:0),Y?0:20,W)+tt*W-Dr[1])*(Ui?1:b),Gh({...Le,a:Le.a+B}),nt.setViewOffset(ze,pn,Dr[0],Dr[1],ze,pn),kh(M),su(),It.time.value=Ui?3.3:l/1e3%3600;let G=Ie(1/Math.sqrt(mn),.9,4.2),q=ze<760?.8:1,$=(1+.75*(1-Je(60,420,ln.n)))*(ti()?1.35:1);ln.u.size.value=4.7*G*q*$,Ve.u.size.value=2.6*G*q,on.u.size.value=(ti()?1.6:1)*1.7*Math.pow(G,1.25)*q,Sn.u.size.value=1.8*Math.sqrt(G),dn.size.value=(ti()?1.35:1)*8.5*Math.sqrt(G)*q/(pn*.5)*Math.tan(nt.fov*yr/2),ce.material.uniforms.col.value.w=(.1+.34*(1-Je(.15,.9,mn)))*(_s("train")?1:.35);let st=xe&&Ye.fall&&Vt<2&&!ti()?1:0;{let it=ti()&&Vt===0?.25+.6*Je(.12,.5,mn):ti()?.5:0;It.dim.value+=(it-It.dim.value)*b,Math.abs(it-It.dim.value)<.004&&(It.dim.value=it)}Tr&&(Ma.op.value=cn[4],Tr.visible=cn[4]>.02,Ma.size.value=(Ke?1.5:1.9)*Math.pow(1/Math.max(mn,.04),.42)),It.rainOn.value+=(st-It.rainOn.value)*b,w.op.value=It.rainOn.value*an(.5,.85,Je(.12,.75,mn)),Q.visible=It.rainOn.value>.02,L.instanceCount=de*an(Ke?.3:.6,Ke?1:Vt===1?.3:.42,Je(.25,.8,mn))|0;{let it=mn>.62?0:Math.min(4,Math.ceil(Math.log2(.62/mn)));w.dom.value=400/2**it,it?w.mid.value.set(Le.x,Le.z):w.mid.value.set(60,15)}Ot.mn.value=mn*7.5;let yt=((1-Je(.55,.92,mn))*(gn?0:1)).toFixed(2);yt!==Af&&(Yt("veil").style.opacity=Af=yt),w.wide.value=(Ke?1.3:1.7)*Math.pow(G,.32);let gt=2*Le.d*Math.tan(nt.fov*yr/2)/pn;w.big.value=Ie((Ke?12:17)*gt/2.8,.03,1.2),bt.op.value=cn[2]*.95,Ct.visible=cn[2]>.02&&!!P.F,Ct.visible&&Gt(Ui?.02:p,gt),bt.size.value=(Ke?1.5:2)*Math.pow(G,.4),(vs||Math.abs(M-Ef)>(U==="live"?.004+.05*Je(.2,.9,mn):0))&&(Ef=M,vs=!1,tf(M)),l-Cf>160&&(Cf=l,Yo(),m0(),z0(),ne&&al(),Ai&&!ji.size?of():Ai||(Nn=null)),!gn&&l-tu>9e3&&tr.length&&Oa(Fa+1),l-Rf>6e4&&(Rf=l,es(),ol()),T0(p),gf(),Dn(l),x0(),j.render(ot,nt)}function au(){au.done=!0;let[l,p]=n0.split("/"),y=ks.findIndex(b=>b[0]===l);y>0&&fn(y,!0);let C=p?l==="ski"&&oe?.find(b=>Kh(b)===p)||P.names.find(b=>Kh(b)===p):P.names.find(b=>b.name===Ze.d.me);C&&!Ui&&(U="live",M=u(),ns(C,p?.12:.3))}document.body.classList.toggle("ads",r0.has("ads")),fn(0,!0),Pf(),gf(),Yo(),Ia(!0),ru(performance.now(),.016),document.body.classList.add("ready"),Sr(),wr(),setInterval(wr,6e4),setInterval(Sr,3e4),document.addEventListener("visibilitychange",()=>{document.hidden||(Sr(),wr())}),document.fonts?.ready.then(()=>{ne||Ia(!0),es()}),addEventListener("resize",()=>{document.body.classList.remove("lay"),Ia()}),window.now={rad:()=>P.RAD,set:(l,p,y,C)=>{De=null,Ai=null,C===null&&bs(),y!=null&&fn(y,!0),Le.x=Ht.x,l==null?(M=u(),U="live"):(M=Math.floor(u()/$t)*$t+l,M<u()-$t&&(M+=$t),U="hold"),vs=!0,p?Object.assign(Ht,xi,p.d?{...p,d:p.d*_n}:p):Object.assign(Ht,xi),Object.assign(Le,Ht)},state:()=>({M,state:U,el:ei,view:Vt,on:Ye,cnt:Ee,zoom:mn,FIT:_n,sel:ne?.nm,showing:gn,si:Lr,n:{TL:Ve.n,BUS:on.n,PT:Sn.n},share:P.F&&Aa(M),looks:In.length,list:Object.values(bn).filter(l=>!l.li.hidden).map(l=>l.b.innerText.trim().replace(/\n/g," ")),facts:tr.map(l=>l.h),fo:Jt,flags:Ws.filter(l=>l.f).map(l=>l.d.innerText.replace(/\n/g," ")),items:Jt&&$o(Jt).L.slice(0,20).map(l=>[l.t,l.s,l.v].join(" | "))}),focus:Ar,turnOf:l=>{let p=P.find(l)[0];return Be(qe(p),1)},pick:l=>{let p=Mf(l)[0];return p&&ns(p)},show:nu,unshow:hl,scene:cl,train:()=>{let l=1e9,p=null,y=R(M);return o.each(y,(C,b,D)=>{if(o.mode(C)||!Lt(D.x,D.y)||D.f<.2||D.f>.8)return;let k=Pt(D.x,D.z*2,-D.y),B=Math.hypot(k[0]-ze/2,k[1]-pn*.45);B<l&&(l=B,p=k)}),p},step:ru,cost:()=>{let l=performance.now();for(let p=0;p<20;p++)tf(M+p);return(performance.now()-l)/20},G:It,cam:nt,A:Ht,C:Le,WX:P},!Ui&&!qd&&!Ze.d.seen&&!n0&&(U="intro",M=u()-720),Ze.d.seen=Date.now(),Ui||Ze.save(),requestAnimationFrame(Lf)}tS().catch(i=>{console.error(i),window.failed=i.stack,Yt("wait").textContent="The map could not be loaded. Reload the page to try again."});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
