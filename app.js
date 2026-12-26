var Ap=0,ju=1,Ep=2;var Eo=1,Cp=2,ma=3,Os=0,qn=1,zn=2,_r=0,ga=1,Qu=2,td=3,ed=4,zc=5;var vr=100,Rp=101,Ip=102,Pp=103,Lp=104,Dp=200,Co=201,Np=202,Up=203,nd=204,xa=205,Fp=206,Op=207,Bp=208,kp=209,zp=210,Gp=211,Vp=212,Hp=213,Wp=214,Ql=0,tc=1,ec=2,na=3,nc=4,ic=5,ia=6,sc=7,id=0,Xp=1,$p=2,Zi=0,sd=1,rd=2,ad=3,od=4,ld=5,cd=6,hd=7;var ud=300,xs=301,Bs=302,Ro=303,Io=304,rc=1e3,Hi=1001,ac=1002,tn=1003,Gc=1004;var dd=1005;var Tn=1006,qp=1007;var _s=1008;var ci=1009,fd=1010,pd=1011,_a=1012,Vc=1013,Ui=1014,Ti=1015,hi=1016,Hc=1017,Wc=1018,yr=1020,md=35902,gd=35899,xd=1021,_d=1022,ui=1023,Xi=1026,Ji=1027,ks=1028,Xc=1029,zs=1030,$c=1031;var qc=1033,Po=33776,Lo=33777,Do=33778,No=33779,Yc=35840,Zc=35841,Jc=35842,Kc=35843,jc=36196,Qc=37492,th=37496,eh=37488,nh=37489,Uo=37490,ih=37491,sh=37808,rh=37809,ah=37810,oh=37811,lh=37812,ch=37813,hh=37814,uh=37815,dh=37816,fh=37817,ph=37818,mh=37819,gh=37820,xh=37821,_h=36492,vh=36494,yh=36495,Mh=36283,Sh=36284,Fo=36285,bh=36286;var no=2300,oc=2301,Kl=2302,Vu=2303,Hu=2400,Wu=2401,Xu=2402;var Yp=3200;var vd=0,Zp=1,Fi="",si="srgb",ur="srgb-linear",io="linear",Ge="srgb";var jl=7680;var Jp=519,Kp=512,jp=513,Qp=514,yd=515,tm=516,em=517,Md=518,Sd=519,nm=35044,va=35048;var bd="300 es",Si=2e3,so=2001;function K0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var j0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(j0.Float16Array=Float16Array);function Q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function im(){let i=ro("canvas");return i.style.display="block",i}var Hf={},sa=null;function wd(...i){let t="THREE."+i.shift();sa?sa("log",t,...i):console.log(t,...i)}function sm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=sm(i);let t="THREE."+i.shift();if(sa)sa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function pe(...i){i=sm(i);let t="THREE."+i.shift();if(sa)sa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wi(...i){let t=i.join(" ");t in Hf||(Hf[t]=!0,he(...i))}function rm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var am={[Ql]:Ql,[ec]:ia,[nc]:nc,[na]:ic,[tc]:tc,[ia]:ec,[sc]:sc,[ic]:na},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mu=Math.PI/180,lc=180/Math.PI;function ya(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function tg(i,t){return(i%t+t)%t}function gu(i,t,e){return(1-e)*i+e*t}function wh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Td(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Td(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ng(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Td(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pd=class Pd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;var Jt=Pd,qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],p=n[s+2],v=n[s+3],x=r[a+0],d=r[a+1],m=r[a+2],S=r[a+3];if(v!==S||c!==x||h!==d||p!==m){let u=c*x+h*d+p*m+v*S;u<0&&(x=-x,d=-d,m=-m,S=-S,u=-u);let g=1-o;if(u<.9995){let C=Math.acos(u),P=Math.sin(C);g=Math.sin(g*C)/P,o=Math.sin(o*C)/P,c=c*g+x*o,h=h*g+d*o,p=p*g+m*o,v=v*g+S*o}else{c=c*g+x*o,h=h*g+d*o,p=p*g+m*o,v=v*g+S*o;let C=1/Math.sqrt(c*c+h*h+p*p+v*v);c*=C,h*=C,p*=C,v*=C}}t[e]=c,t[e+1]=h,t[e+2]=p,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],p=n[s+3],v=r[a],x=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+p*v+c*d-h*x,t[e+1]=c*m+p*x+h*v-o*d,t[e+2]=h*m+p*d+o*x-c*v,t[e+3]=p*m-o*v-c*x-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),p=o(s/2),v=o(r/2),x=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=x*p*v+h*d*m,this._y=h*d*v-x*p*m,this._z=h*p*m+x*d*v,this._w=h*p*v-x*d*m;break;case"YXZ":this._x=x*p*v+h*d*m,this._y=h*d*v-x*p*m,this._z=h*p*m-x*d*v,this._w=h*p*v+x*d*m;break;case"ZXY":this._x=x*p*v-h*d*m,this._y=h*d*v+x*p*m,this._z=h*p*m+x*d*v,this._w=h*p*v-x*d*m;break;case"ZYX":this._x=x*p*v-h*d*m,this._y=h*d*v+x*p*m,this._z=h*p*m-x*d*v,this._w=h*p*v+x*d*m;break;case"YZX":this._x=x*p*v+h*d*m,this._y=h*d*v+x*p*m,this._z=h*p*m-x*d*v,this._w=h*p*v-x*d*m;break;case"XZY":this._x=x*p*v-h*d*m,this._y=h*d*v-x*p*m,this._z=h*p*m+x*d*v,this._w=h*p*v+x*d*m;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],p=e[6],v=e[10],x=n+o+v;if(x>0){let d=.5/Math.sqrt(x+1);this._w=.25/d,this._x=(p-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>v){let d=2*Math.sqrt(1+n-o-v);this._w=(p-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>v){let d=2*Math.sqrt(1+o-n-v);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+p)/d}else{let d=2*Math.sqrt(1+v-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,p=e._w;return this._x=n*p+a*o+s*h-r*c,this._y=s*p+a*c+r*o-n*h,this._z=r*p+a*h+n*c-s*o,this._w=a*p-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),p=Math.sin(h);c=Math.sin(c*h)/p,e=Math.sin(e*h)/p,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ld=class Ld{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),p=2*(o*e-r*s),v=2*(r*n-a*e);return this.x=e+c*h+a*v-o*p,this.y=n+c*p+o*h-r*v,this.z=s+c*v+r*p-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ld.prototype.isVector3=!0;var X=Ld,xu=new X,Wf=new qi,Dd=class Dd{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=c,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],p=n[4],v=n[7],x=n[2],d=n[5],m=n[8],S=s[0],u=s[3],g=s[6],C=s[1],P=s[4],A=s[7],N=s[2],R=s[5],_=s[8];return r[0]=a*S+o*C+c*N,r[3]=a*u+o*P+c*R,r[6]=a*g+o*A+c*_,r[1]=h*S+p*C+v*N,r[4]=h*u+p*P+v*R,r[7]=h*g+p*A+v*_,r[2]=x*S+d*C+m*N,r[5]=x*u+d*P+m*R,r[8]=x*g+d*A+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],p=t[8];return e*a*p-e*o*h-n*r*p+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],p=t[8],v=p*a-o*h,x=o*c-p*r,d=h*r-a*c,m=e*v+n*x+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=v*S,t[1]=(s*h-p*n)*S,t[2]=(o*n-s*a)*S,t[3]=x*S,t[4]=(p*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=d*S,t[7]=(n*c-h*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dd.prototype.isMatrix3=!0;var xe=Dd,_u=new xe,Xf=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Xf,fromXYZ:$f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Xf,fromXYZ:$f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var Ie=ig();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=ro("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sg=0,ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vu(s[a].image)):r.push(vu(s[a]))}else r=vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var rg=0,yu=new X,Bn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Tn,a=_s,o=ui,c=ci,h=i.DEFAULT_ANISOTROPY,p=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ya(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rc:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rc:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=ud;Bn.DEFAULT_ANISOTROPY=1;var Nd=class Nd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],p=c[4],v=c[8],x=c[1],d=c[5],m=c[9],S=c[2],u=c[6],g=c[10];if(Math.abs(p-x)<.01&&Math.abs(v-S)<.01&&Math.abs(m-u)<.01){if(Math.abs(p+x)<.1&&Math.abs(v+S)<.1&&Math.abs(m+u)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,A=(d+1)/2,N=(g+1)/2,R=(p+x)/4,_=(v+S)/4,M=(m+u)/4;return P>A&&P>N?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=R/n,r=_/n):A>N?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=R/s,r=M/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=_/r,s=M/r),this.set(n,s,r,e),this}let C=Math.sqrt((u-m)*(u-m)+(v-S)*(v-S)+(x-p)*(x-p));return Math.abs(C)<.001&&(C=1),this.x=(u-m)/C,this.y=(v-S)/C,this.z=(x-p)/C,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nd.prototype.isVector4=!0;var $e=Nd,hc=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ra(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dr=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kc=class kc{constructor(t,e,n,s,r,a,o,c,h,p,v,x,d,m,S,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,p,v,x,d,m,S,u)}set(t,e,n,s,r,a,o,c,h,p,v,x,d,m,S,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=p,g[10]=v,g[14]=x,g[3]=d,g[7]=m,g[11]=S,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),a=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),p=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let x=a*p,d=a*v,m=o*p,S=o*v;e[0]=c*p,e[4]=-c*v,e[8]=h,e[1]=d+m*h,e[5]=x-S*h,e[9]=-o*c,e[2]=S-x*h,e[6]=m+d*h,e[10]=a*c}else if(t.order==="YXZ"){let x=c*p,d=c*v,m=h*p,S=h*v;e[0]=x+S*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*v,e[5]=a*p,e[9]=-o,e[2]=d*o-m,e[6]=S+x*o,e[10]=a*c}else if(t.order==="ZXY"){let x=c*p,d=c*v,m=h*p,S=h*v;e[0]=x-S*o,e[4]=-a*v,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*p,e[9]=S-x*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let x=a*p,d=a*v,m=o*p,S=o*v;e[0]=c*p,e[4]=m*h-d,e[8]=x*h+S,e[1]=c*v,e[5]=S*h+x,e[9]=d*h-m,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let x=a*c,d=a*h,m=o*c,S=o*h;e[0]=c*p,e[4]=S-x*v,e[8]=m*v+d,e[1]=v,e[5]=a*p,e[9]=-o*p,e[2]=-h*p,e[6]=d*v+m,e[10]=x-S*v}else if(t.order==="XZY"){let x=a*c,d=a*h,m=o*c,S=o*h;e[0]=c*p,e[4]=-v,e[8]=h*p,e[1]=x*v+S,e[5]=a*p,e[9]=d*v-m,e[2]=m*v-d,e[6]=o*p,e[10]=S*v+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,og)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Es.crossVectors(n,ni),Es.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Es.crossVectors(n,ni)),Es.normalize(),yl.crossVectors(ni,Es),s[0]=Es.x,s[4]=yl.x,s[8]=ni.x,s[1]=Es.y,s[5]=yl.y,s[9]=ni.y,s[2]=Es.z,s[6]=yl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],p=n[1],v=n[5],x=n[9],d=n[13],m=n[2],S=n[6],u=n[10],g=n[14],C=n[3],P=n[7],A=n[11],N=n[15],R=s[0],_=s[4],M=s[8],W=s[12],U=s[1],I=s[5],Z=s[9],z=s[13],J=s[2],ot=s[6],nt=s[10],et=s[14],xt=s[3],ct=s[7],_t=s[11],Nt=s[15];return r[0]=a*R+o*U+c*J+h*xt,r[4]=a*_+o*I+c*ot+h*ct,r[8]=a*M+o*Z+c*nt+h*_t,r[12]=a*W+o*z+c*et+h*Nt,r[1]=p*R+v*U+x*J+d*xt,r[5]=p*_+v*I+x*ot+d*ct,r[9]=p*M+v*Z+x*nt+d*_t,r[13]=p*W+v*z+x*et+d*Nt,r[2]=m*R+S*U+u*J+g*xt,r[6]=m*_+S*I+u*ot+g*ct,r[10]=m*M+S*Z+u*nt+g*_t,r[14]=m*W+S*z+u*et+g*Nt,r[3]=C*R+P*U+A*J+N*xt,r[7]=C*_+P*I+A*ot+N*ct,r[11]=C*M+P*Z+A*nt+N*_t,r[15]=C*W+P*z+A*et+N*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],p=t[2],v=t[6],x=t[10],d=t[14],m=t[3],S=t[7],u=t[11],g=t[15],C=c*d-h*x,P=o*d-h*v,A=o*x-c*v,N=a*d-h*p,R=a*x-c*p,_=a*v-o*p;return e*(S*C-u*P+g*A)-n*(m*C-u*N+g*R)+s*(m*P-S*N+g*_)-r*(m*A-S*R+u*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],p=t[10];return e*(a*p-o*h)-n*(r*p-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],p=t[8],v=t[9],x=t[10],d=t[11],m=t[12],S=t[13],u=t[14],g=t[15],C=e*o-n*a,P=e*c-s*a,A=e*h-r*a,N=n*c-s*o,R=n*h-r*o,_=s*h-r*c,M=p*S-v*m,W=p*u-x*m,U=p*g-d*m,I=v*u-x*S,Z=v*g-d*S,z=x*g-d*u,J=C*z-P*Z+A*I+N*U-R*W+_*M;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/J;return t[0]=(o*z-c*Z+h*I)*ot,t[1]=(s*Z-n*z-r*I)*ot,t[2]=(S*_-u*R+g*N)*ot,t[3]=(x*R-v*_-d*N)*ot,t[4]=(c*U-a*z-h*W)*ot,t[5]=(e*z-s*U+r*W)*ot,t[6]=(u*A-m*_-g*P)*ot,t[7]=(p*_-x*A+d*P)*ot,t[8]=(a*Z-o*U+h*M)*ot,t[9]=(n*U-e*Z-r*M)*ot,t[10]=(m*R-S*A+g*C)*ot,t[11]=(v*A-p*R-d*C)*ot,t[12]=(o*W-a*I-c*M)*ot,t[13]=(e*I-n*W+s*M)*ot,t[14]=(S*P-m*N-u*C)*ot,t[15]=(p*N-v*P+x*C)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,p=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,p*o+n,p*c-s*a,0,h*c-s*o,p*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,p=a+a,v=o+o,x=r*h,d=r*p,m=r*v,S=a*p,u=a*v,g=o*v,C=c*h,P=c*p,A=c*v,N=n.x,R=n.y,_=n.z;return s[0]=(1-(S+g))*N,s[1]=(d+A)*N,s[2]=(m-P)*N,s[3]=0,s[4]=(d-A)*R,s[5]=(1-(x+g))*R,s[6]=(u+C)*R,s[7]=0,s[8]=(m+P)*_,s[9]=(u-C)*_,s[10]=(1-(x+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),c=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let h=1/a,p=1/o,v=1/c;return Ii.elements[0]*=h,Ii.elements[1]*=h,Ii.elements[2]*=h,Ii.elements[4]*=p,Ii.elements[5]*=p,Ii.elements[6]*=p,Ii.elements[8]*=v,Ii.elements[9]*=v,Ii.elements[10]*=v,e.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Si,c=!1){let h=this.elements,p=2*r/(e-t),v=2*r/(n-s),x=(e+t)/(e-t),d=(n+s)/(n-s),m,S;if(c)m=r/(a-r),S=a*r/(a-r);else if(o===Si)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===so)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=v,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Si,c=!1){let h=this.elements,p=2/(e-t),v=2/(n-s),x=-(e+t)/(e-t),d=-(n+s)/(n-s),m,S;if(c)m=1/(a-r),S=a/(a-r);else if(o===Si)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===so)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=v,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kc.prototype.isMatrix4=!0;var Qe=kc,Vr=new X,Ii=new Qe,ag=new X(0,0,0),og=new X(1,1,1),Es=new X,yl=new X,ni=new X,qf=new Qe,Yf=new qi,Ps=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],p=s[9],v=s[2],x=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lg=0,Zf=new X,Hr=new qi,ls=new Qe,Ml=new X,Ya=new X,cg=new X,hg=new qi,Jf=new X(1,0,0),Kf=new X(0,1,0),jf=new X(0,0,1),Qf={type:"added"},ug={type:"removed"},Wr={type:"childadded",child:null},Mu={type:"childremoved",child:null},Su=!0,bu=!0,bi=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ps,n=new qi,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new xe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Su,this.matrixWorldAutoUpdate=bu,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ml.copy(t):Ml.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Ya,Ml,this.up):ls.lookAt(Ml,Ya,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ls),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ug),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){let v=c[h];r(t.shapes,v)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),p=a(t.images),v=a(t.shapes),x=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let h in o){let p=o[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Su}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Su=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu=t}};bi.DEFAULT_UP=new X(0,1,0);var hr=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let S of t.hand.values()){let u=e.getJointPose(S,n),g=this._getHandJoint(h,S);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let p=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],x=p.position.distanceTo(v.position),d=.02,m=.005;h.inputState.pinching&&x>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},rr={h:0,s:0,l:0};function wu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=tg(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wu(a,r,t+1/3),this.g=wu(a,r,t),this.b=wu(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Ie.workingToColorSpace(On.copy(this),t),Math.round(we(On.r*255,0,255))*65536+Math.round(we(On.g*255,0,255))*256+Math.round(we(On.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(On.copy(this),e);let n=On.r,s=On.g,r=On.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,p=(o+a)/2;if(o===a)c=0,h=0;else{let v=a-o;switch(h=p<=.5?v/(a+o):v/(2-a-o),a){case n:c=(s-r)/v+(s<r?6:0);break;case s:c=(r-n)/v+2;break;case r:c=(n-s)/v+4;break}c/=6}return t.h=c,t.s=h,t.l=p,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=si){Ie.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,s=On.b;return t!==si?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(rr),Pi.s===0&&(Pi.h=rr.h),rr.s===0&&(rr.h=Pi.h);let n=gu(Pi.h,rr.h,e),s=gu(Pi.s,rr.s,e),r=gu(Pi.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Pe;Pe.NAMES=om;var oa=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new X,cs=new X,Tu=new X,hs=new X,Xr=new X,$r=new X,tp=new X,Au=new X,Eu=new X,Cu=new X,Ru=new $e,Iu=new $e,Pu=new $e,lo=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),cs.subVectors(n,e),Tu.subVectors(t,e);let a=Li.dot(Li),o=Li.dot(cs),c=Li.dot(Tu),h=cs.dot(cs),p=cs.dot(Tu),v=a*h-o*o;if(v===0)return r.set(0,0,0),null;let x=1/v,d=(h*c-o*p)*x,m=(a*p-o*c)*x;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hs.x),c.addScaledVector(a,hs.y),c.addScaledVector(o,hs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ru.setScalar(0),Iu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,n),Pu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ru,r.x),a.addScaledVector(Iu,r.y),a.addScaledVector(Pu,r.z),a}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),cs.subVectors(t,e),Li.cross(cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Li.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xr.subVectors(s,n),$r.subVectors(r,n),Au.subVectors(t,n);let c=Xr.dot(Au),h=$r.dot(Au);if(c<=0&&h<=0)return e.copy(n);Eu.subVectors(t,s);let p=Xr.dot(Eu),v=$r.dot(Eu);if(p>=0&&v<=p)return e.copy(s);let x=c*v-p*h;if(x<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),e.copy(n).addScaledVector(Xr,a);Cu.subVectors(t,r);let d=Xr.dot(Cu),m=$r.dot(Cu);if(m>=0&&d<=m)return e.copy(r);let S=d*h-c*m;if(S<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector($r,o);let u=p*m-d*v;if(u<=0&&v-p>=0&&d-m>=0)return tp.subVectors(r,s),o=(v-p)/(v-p+(d-m)),e.copy(s).addScaledVector(tp,o);let g=1/(u+S+x);return a=S*g,o=x*g,e.copy(n).addScaledVector(Xr,a).addScaledVector($r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ls=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(t.matrixWorld),this.union(Sl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Za),bl.subVectors(this.max,Za),qr.subVectors(t.a,Za),Yr.subVectors(t.b,Za),Zr.subVectors(t.c,Za),!Lu(fg,qr,Yr,Zr,bl)))return!1;Cs.subVectors(Yr,qr),Rs.subVectors(Zr,Yr),ar.subVectors(qr,Zr);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-ar.z,ar.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,ar.z,0,-ar.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-ar.y,ar.x,0];return Lu(e,qr,Yr,Zr,bl)?(wl.crossVectors(Cs,Rs),e=[wl.x,wl.y,wl.z],Lu(e,qr,Yr,Zr,bl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new X,new X,new X,new X,new X,new X,new X,new X],Di=new X,Sl=new Ls,qr=new X,Yr=new X,Zr=new X,Cs=new X,Rs=new X,ar=new X,Za=new X,bl=new X,wl=new X,or=new X,fg=[1,0,0,0,1,0,0,0,1];function Lu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=t.dot(or),h=e.dot(or),p=n.dot(or);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>o)return!1}return!0}var gn=new X,Tl=new Jt,pg=0,xn=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nm,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Td(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ng(t,this.array)}};var co=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ho=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var hn=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mg=new Ls,Ja=new X,Du=new X,Ds=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ja.subVectors(t,this.center);let e=Ja.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ja,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ja.copy(t.center).add(Du)),this.expandByPoint(Ja.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gg=0,Mi=new Qe,Nu=new bi,Jr=new X,ii=new Ls,Ka=new Ls,Gi=new X,Al=new X,El=new X,Rn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?ho:co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Nu.lookAt(t),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,ii.min),El.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(ii.min,Ka.min),El.addVectors(ii.max,Ka.max),ii.expandByPoint(Al),ii.expandByPoint(El)):(ii.expandByPoint(Ka.min),ii.expandByPoint(Ka.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)Gi.fromBufferAttribute(o,h),c&&(Jr.fromBufferAttribute(t,h),Gi.add(Jr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let W=0;W<n.count;W++)o[W]=new X,c[W]=new X;let p=new X,v=new X,x=new X,d=new Jt,m=new Jt,S=new Jt,u=new X,g=new X;function C(W,U,I){h[W]=h[U]=h[I]=1,p.fromBufferAttribute(n,W),v.fromBufferAttribute(n,U),x.fromBufferAttribute(n,I),d.fromBufferAttribute(r,W),m.fromBufferAttribute(r,U),S.fromBufferAttribute(r,I),v.sub(p),x.sub(p),m.sub(d),S.sub(d);let Z=1/(m.x*S.y-S.x*m.y);isFinite(Z)&&(u.copy(v).multiplyScalar(S.y).addScaledVector(x,-m.y).multiplyScalar(Z),g.copy(x).multiplyScalar(m.x).addScaledVector(v,-S.x).multiplyScalar(Z),o[W].add(u),o[U].add(u),o[I].add(u),c[W].add(g),c[U].add(g),c[I].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let W=0,U=P.length;W<U;++W){let I=P[W],Z=I.start,z=I.count;for(let J=Z,ot=Math.min(t.count,Z+z);J<ot;J+=3)C(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let A=new X,N=new X,R=new X,_=new X;function M(W){R.fromBufferAttribute(s,W),_.copy(R);let U=o[W];A.copy(U),A.sub(R.multiplyScalar(R.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),N.crossVectors(_,U);let Z=N.dot(c[W])<0?-1:1;a.setXYZW(W,A.x,A.y,A.z,Z)}for(let W=0,U=n.count;W<U;++W)h[W]&&M(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,d=n.count;x<d;x++)n.setXYZ(x,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,h=new X,p=new X,v=new X;if(t)for(let x=0,d=t.count;x<d;x+=3){let m=t.getX(x+0),S=t.getX(x+1),u=t.getX(x+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,u),p.subVectors(a,r),v.subVectors(s,r),p.cross(v),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,u),o.add(p),c.add(p),h.add(p),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let x=0,d=e.count;x<d;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),p.subVectors(a,r),v.subVectors(s,r),p.cross(v),n.setXYZ(x+0,p.x,p.y,p.z),n.setXYZ(x+1,p.x,p.y,p.z),n.setXYZ(x+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,c){let h=o.array,p=o.itemSize,v=o.normalized,x=new h.constructor(c.length*p),d=0,m=0;for(let S=0,u=c.length;S<u;S++){o.isInterleavedBufferAttribute?d=c[S]*o.data.stride+o.offset:d=c[S]*p;for(let g=0;g<p;g++)x[m++]=h[d++]}return new xn(x,p,v)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let p=0,v=h.length;p<v;p++){let x=h[p],d=t(x,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],p=[];for(let v=0,x=h.length;v<x;v++){let d=h[v];p.push(d.toJSON(t.data))}p.length>0&&(s[c]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(e))}let r=t.morphAttributes;for(let h in r){let p=[],v=r[h];for(let x=0,d=v.length;x<d;x++)p.push(v[x].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,p=a.length;h<p;h++){let v=a[h];this.addGroup(v.start,v.count,v.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uu=new X,xg=new X,_g=new xe,Ni=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uu.subVectors(n,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_g.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vg=0,ms=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=ga,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=xa,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jl,this.stencilZFail=jl,this.stencilZPass=jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ds=new X,Fu=new X,Cl=new X,Rl=new X,la=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Rl.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cl),o=Rl.dot(this.direction),c=-Rl.dot(Cl),h=Rl.lengthSq(),p=Math.abs(1-a*a),v,x,d,m;if(p>0)if(v=a*c-o,x=a*o-c,m=r*p,v>=0)if(x>=-m)if(x<=m){let S=1/p;v*=S,x*=S,d=v*(v+a*x+2*o)+x*(a*v+x+2*c)+h}else x=r,v=Math.max(0,-(a*x+o)),d=-v*v+x*(x+2*c)+h;else x=-r,v=Math.max(0,-(a*x+o)),d=-v*v+x*(x+2*c)+h;else x<=-m?(v=Math.max(0,-(-a*r+o)),x=v>0?-r:Math.min(Math.max(-r,-c),r),d=-v*v+x*(x+2*c)+h):x<=m?(v=0,x=Math.min(Math.max(-r,-c),r),d=x*(x+2*c)+h):(v=Math.max(0,-(a*r+o)),x=v>0?r:Math.min(Math.max(-r,-c),r),d=-v*v+x*(x+2*c)+h);else x=a>0?-r:r,v=Math.max(0,-(a*x+o)),d=-v*v+x*(x+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(Fu).addScaledVector(Cl,x),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,x=this.origin;return h>=0?(n=(t.min.x-x.x)*h,s=(t.max.x-x.x)*h):(n=(t.max.x-x.x)*h,s=(t.min.x-x.x)*h),p>=0?(r=(t.min.y-x.y)*p,a=(t.max.y-x.y)*p):(r=(t.max.y-x.y)*p,a=(t.min.y-x.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(t.min.z-x.z)*v,c=(t.max.z-x.z)*v):(o=(t.max.z-x.z)*v,c=(t.min.z-x.z)*v),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,p=o.z,v=t.x-a.x,x=t.y-a.y,d=t.z-a.z,m=e.x-a.x,S=e.y-a.y,u=e.z-a.z,g=n.x-a.x,C=n.y-a.y,P=n.z-a.z,A=Math.abs(c),N=Math.abs(h),R=Math.abs(p),_,M,W,U,I,Z,z,J,ot,nt,et,xt;if(A>=N&&A>=R?(W=c,Z=v,ot=m,xt=g,c>=0?(_=h,M=p,U=x,I=d,z=S,J=u,nt=C,et=P):(_=p,M=h,U=d,I=x,z=u,J=S,nt=P,et=C)):N>=R?(W=h,Z=x,ot=S,xt=C,h>=0?(_=p,M=c,U=d,I=v,z=u,J=m,nt=P,et=g):(_=c,M=p,U=v,I=d,z=m,J=u,nt=g,et=P)):(W=p,Z=d,ot=u,xt=P,p>=0?(_=c,M=h,U=v,I=x,z=m,J=S,nt=g,et=C):(_=h,M=c,U=x,I=v,z=S,J=m,nt=C,et=g)),W===0)return null;let ct=_/W,_t=M/W,Nt=1/W,Wt=U-ct*Z,At=I-_t*Z,lt=z-ct*ot,at=J-_t*ot,pt=nt-ct*xt,Et=et-_t*xt,vt=pt*at-Et*lt,It=Wt*Et-At*pt,kt=lt*At-at*Wt;if(s){if(vt<0||It<0||kt<0)return null}else if((vt<0||It<0||kt<0)&&(vt>0||It>0||kt>0))return null;let Yt=vt+It+kt;if(Yt===0)return null;let ve=Nt*(vt*Z+It*ot+kt*xt);return(Yt>0?ve<0:ve>0)?null:this.at(ve/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uc=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ep=new Qe,lr=new la,Il=new Ds,np=new X,Pl=new X,Ll=new X,Dl=new X,ip=new X,sp=new X,rp=new X,Nl=new Jt,Ul=new Jt,Fl=new Jt,Ou=new $e,Ol=new $e,ap=new X,Bl=new X,ri=class extends bi{constructor(t=new Rn,e=new uc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ol.setScalar(0);for(let h=0,p=a.length;h<p;h++){let v=c[h];v!==0&&(Ou.fromBufferAttribute(a[h],e),o?Ol.addScaledVector(Ou,v):Ol.addScaledVector(Ou.sub(n),v))}n.add(Ol)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Il.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Il,np)===null||lr.origin.distanceToSquared(np)>(t.far-t.near)**2))&&(ep.copy(r).invert(),lr.copy(t.ray).applyMatrix4(ep),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,v=r.attributes.normal,x=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=x.length;m<S;m++){let u=x[m],g=a[u.materialIndex],C=Math.max(u.start,d.start),P=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let A=C,N=P;A<N;A+=3){let R=o.getX(A),_=o.getX(A+1),M=o.getX(A+2);s=kl(this,g,t,n,h,p,v,R,_,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let u=m,g=S;u<g;u+=3){let C=o.getX(u),P=o.getX(u+1),A=o.getX(u+2);s=kl(this,a,t,n,h,p,v,C,P,A),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,S=x.length;m<S;m++){let u=x[m],g=a[u.materialIndex],C=Math.max(u.start,d.start),P=Math.min(c.count,Math.min(u.start+u.count,d.start+d.count));for(let A=C,N=P;A<N;A+=3){let R=A,_=A+1,M=A+2;s=kl(this,g,t,n,h,p,v,R,_,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(c.count,d.start+d.count);for(let u=m,g=S;u<g;u+=3){let C=u,P=u+1,A=u+2;s=kl(this,a,t,n,h,p,v,C,P,A),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function yg(i,t,e,n,s,r,a,o){let c;if(t.side===qn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Os,o),c===null)return null;Bl.copy(o),Bl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Bl);return h<e.near||h>e.far?null:{distance:h,point:Bl.clone(),object:i}}function kl(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Pl),i.getVertexAttribute("position",c,Ll),i.getVertexAttribute("position",h,Dl);let p=yg(i,t,e,n,Pl,Ll,Dl,ap);if(p){let v=new X;lo.getBarycoord(ap,Pl,Ll,Dl,v),s&&(i.getVertexAttribute("uv",o,Nl),i.getVertexAttribute("uv",c,Ul),i.getVertexAttribute("uv",h,Fl),p.uv=new Jt().addScaledVector(Nl,v.x).addScaledVector(Ul,v.y).addScaledVector(Fl,v.z)),r&&(i.getVertexAttribute("uv1",o,Nl),i.getVertexAttribute("uv1",c,Ul),i.getVertexAttribute("uv1",h,Fl),p.uv1=new Jt().addScaledVector(Nl,v.x).addScaledVector(Ul,v.y).addScaledVector(Fl,v.z)),a&&(i.getVertexAttribute("normal",o,ip),i.getVertexAttribute("normal",c,sp),i.getVertexAttribute("normal",h,rp),p.normal=new X().addScaledVector(ip,v.x).addScaledVector(sp,v.y).addScaledVector(rp,v.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let x={a:o,b:c,c:h,normal:new X,materialIndex:0};lo.getNormal(Pl,Ll,Dl,x.normal),p.face=x,p.barycoord=v}return p}var fr=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=tn,p=tn,v,x){super(null,a,o,c,h,p,s,r,v,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var cr=new Ds,Mg=new Jt(.5,.5),zl=new X,pr=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],p=r[4],v=r[5],x=r[6],d=r[7],m=r[8],S=r[9],u=r[10],g=r[11],C=r[12],P=r[13],A=r[14],N=r[15];if(s[0].setComponents(h-a,d-p,g-m,N-C).normalize(),s[1].setComponents(h+a,d+p,g+m,N+C).normalize(),s[2].setComponents(h+o,d+v,g+S,N+P).normalize(),s[3].setComponents(h-o,d-v,g-S,N-P).normalize(),n)s[4].setComponents(c,x,u,A).normalize(),s[5].setComponents(h-c,d-x,g-u,N-A).normalize();else if(s[4].setComponents(h-c,d-x,g-u,N-A).normalize(),e===Si)s[5].setComponents(h+c,d+x,g+u,N+A).normalize();else if(e===so)s[5].setComponents(c,x,u,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=Mg.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zl.x=s.normal.x>0?t.max.x:t.min.x,zl.y=s.normal.y>0?t.max.y:t.min.y,zl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new Qe,dc=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pr),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fc=class extends ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pc=new X,mc=new X,lp=new Qe,ja=new la,Gl=new Ds,Bu=new X,cp=new X,gc=class extends bi{constructor(t=new Rn,e=new fc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pc.fromBufferAttribute(e,s-1),mc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pc.distanceTo(mc);t.setAttribute("lineDistance",new hn(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,t.ray.intersectsSphere(Gl)===!1)return;lp.copy(s).invert(),ja.copy(t.ray).applyMatrix4(lp);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=this.isLineSegments?2:1,p=n.index,x=n.attributes.position;if(p!==null){let d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let S=d,u=m-1;S<u;S+=h){let g=p.getX(S),C=p.getX(S+1),P=Vl(this,t,ja,c,g,C,S);P&&e.push(P)}if(this.isLineLoop){let S=p.getX(m-1),u=p.getX(d),g=Vl(this,t,ja,c,S,u,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(x.count,a.start+a.count);for(let S=d,u=m-1;S<u;S+=h){let g=Vl(this,t,ja,c,S,S+1,S);g&&e.push(g)}if(this.isLineLoop){let S=Vl(this,t,ja,c,m-1,d,m-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(pc.fromBufferAttribute(o,s),mc.fromBufferAttribute(o,r),e.distanceSqToSegment(pc,mc,Bu,cp)>n)return;Bu.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Bu);if(!(h<t.near||h>t.far))return{distance:h,point:cp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hp=new X,up=new X,uo=class extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hp.fromBufferAttribute(e,s),up.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hp.distanceTo(up);t.setAttribute("lineDistance",new hn(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xc=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dp=new Qe,$u=new la,Hl=new Ds,Wl=new X,ca=class extends bi{constructor(t=new Rn,e=new xc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,t.ray.intersectsSphere(Hl)===!1)return;dp.copy(s).invert(),$u.copy(t.ray).applyMatrix4(dp);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=n.index,v=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=x,S=d;m<S;m++){let u=h.getX(m);Wl.fromBufferAttribute(v,u),fp(Wl,u,c,s,t,e,this)}}else{let x=Math.max(0,a.start),d=Math.min(v.count,a.start+a.count);for(let m=x,S=d;m<S;m++)Wl.fromBufferAttribute(v,m),fp(Wl,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fp(i,t,e,n,s,r,a){let o=$u.distanceSqToPoint(i);if(o<e){let c=new X;$u.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fo=class extends Bn{constructor(t=[],e=xs,n,s,r,a,o,c,h,p){super(t,e,n,s,r,a,o,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gs=class extends Bn{constructor(t,e,n=Ui,s,r,a,o=tn,c=tn,h,p=Xi,v=1){if(p!==Xi&&p!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:v};super(x,s,r,a,o,c,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends gs{constructor(t,e=Ui,n=xs,s,r,a=tn,o=tn,c,h=Xi){let p={width:t,height:t,depth:1},v=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,o,c,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ha=class i extends Rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],p=[],v=[],x=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new hn(h,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(v,2));function m(S,u,g,C,P,A,N,R,_,M,W){let U=A/_,I=N/M,Z=A/2,z=N/2,J=R/2,ot=_+1,nt=M+1,et=0,xt=0,ct=new X;for(let _t=0;_t<nt;_t++){let Nt=_t*I-z;for(let Wt=0;Wt<ot;Wt++){let At=Wt*U-Z;ct[S]=At*C,ct[u]=Nt*P,ct[g]=J,h.push(ct.x,ct.y,ct.z),ct[S]=0,ct[u]=0,ct[g]=R>0?1:-1,p.push(ct.x,ct.y,ct.z),v.push(Wt/_),v.push(1-_t/M),et+=1}}for(let _t=0;_t<M;_t++)for(let Nt=0;Nt<_;Nt++){let Wt=x+Nt+ot*_t,At=x+Nt+ot*(_t+1),lt=x+(Nt+1)+ot*(_t+1),at=x+(Nt+1)+ot*_t;c.push(Wt,At,at),c.push(At,lt,at),xt+=6}o.addGroup(d,xt,W),d+=xt,x+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let p=n[s],x=n[s+1]-p,d=(a-p)/x;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Jt:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,c=new Qe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new X)}r[0]=new X,a[0]=new X;let h=Number.MAX_VALUE,p=Math.abs(s[0].x),v=Math.abs(s[0].y),x=Math.abs(s[0].z);p<=h&&(h=p,n.set(1,0,0)),v<=h&&(h=v,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,d=h-this.aY;c=x*p-d*v+this.aX,h=x*v+d*p+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_c=class extends ua{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,p,v){let x=(a-r)/h-(o-r)/(h+p)+(o-a)/p,d=(o-a)/p-(c-a)/(p+v)+(c-o)/v;x*=p,d*=p,s(a,o,x,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pp=new X,mp=new X,ku=new Ad,zu=new Ad,Gu=new Ad,vc=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,p;this.closed||o>0?h=s[(o-1)%r]:(mp.subVectors(s[0],s[1]).add(s[0]),h=mp);let v=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(pp.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=pp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(v),d),S=Math.pow(v.distanceToSquared(x),d),u=Math.pow(x.distanceToSquared(p),d);S<1e-4&&(S=1),m<1e-4&&(m=S),u<1e-4&&(u=S),ku.initNonuniformCatmullRom(h.x,v.x,x.x,p.x,m,S,u),zu.initNonuniformCatmullRom(h.y,v.y,x.y,p.y,m,S,u),Gu.initNonuniformCatmullRom(h.z,v.z,x.z,p.z,m,S,u)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(h.x,v.x,x.x,p.x,this.tension),zu.initCatmullRom(h.y,v.y,x.y,p.y,this.tension),Gu.initCatmullRom(h.z,v.z,x.z,p.z,this.tension));return n.set(ku.calc(c),zu.calc(c),Gu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Sg(i,t){let e=1-i;return e*e*t}function bg(i,t){return 2*(1-i)*i*t}function wg(i,t){return i*i*t}function to(i,t,e,n){return Sg(i,t)+bg(i,e)+wg(i,n)}function Tg(i,t){let e=1-i;return e*e*e*t}function Ag(i,t){let e=1-i;return 3*e*e*i*t}function Eg(i,t){return 3*(1-i)*i*i*t}function Cg(i,t){return i*i*i*t}function eo(i,t,e,n,s){return Tg(i,t)+Ag(i,e)+Eg(i,n)+Cg(i,s)}var go=class extends oi{constructor(t=new Jt,e=new Jt,n=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(eo(t,s.x,r.x,a.x,o.x),eo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends oi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(eo(t,s.x,r.x,a.x,o.x),eo(t,s.y,r.y,a.y,o.y),eo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends oi{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends oi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends oi{constructor(t=new Jt,e=new Jt,n=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(to(t,s.x,r.x,a.x),to(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends oi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(to(t,s.x,r.x,a.x),to(t,s.y,r.y,a.y),to(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],p=s[a>s.length-2?s.length-1:a+1],v=s[a>s.length-3?s.length-1:a+2];return n.set(gp(o,c.x,h.x,p.x,v.x),gp(o,c.y,h.y,p.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},xp=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:vc,CubicBezierCurve:go,CubicBezierCurve3:yc,EllipseCurve:ua,LineCurve:xo,LineCurve3:Mc,QuadraticBezierCurve:_o,QuadraticBezierCurve3:Sc,SplineCurve:vo}),bc=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let p=c[h];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yo=class extends bc{constructor(t){super(),this.type="Path",this.currentPoint=new Jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new Jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _o(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new go(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s),new Jt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+h,e+p,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new ua(t,e,n,s,r,a,o,c);if(this.curves.length>0){let v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);let p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},da=class extends yo{constructor(t){super(t),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}};function Rg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=Ng(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let p=o,v=c;for(let x=e;x<s;x+=e){let d=i[x],m=i[x+1];d<o&&(o=d),m<c&&(c=m),d>p&&(p=d),m>v&&(v=m)}h=Math.max(p-o,v-c),h=h!==0?32767/h:0}return Mo(r,a,e,o,c,h,0),a}function lm(i,t,e,n,s){let r;if(s===Xg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_p(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_p(a/n|0,i[a],i[a+1],r);return r&&fa(r,r.next)&&(bo(r),r=r.next),r}function mr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fa(e,e.next)||cn(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?Pg(i,n,s,r):Ig(i)){t.push(c.i,i.i,h.i),bo(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Lg(mr(i),t),Mo(i,t,e,n,s,r,2)):a===2&&Dg(i,t,e,n,s,r):Mo(mr(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,p=Math.min(s,r,a),v=Math.min(o,c,h),x=Math.max(s,r,a),d=Math.max(o,c,h),m=n.next;for(;m!==t;){if(m.x>=p&&m.x<=x&&m.y>=v&&m.y<=d&&Qa(s,o,r,c,a,h,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,p=s.y,v=r.y,x=a.y,d=Math.min(o,c,h),m=Math.min(p,v,x),S=Math.max(o,c,h),u=Math.max(p,v,x),g=qu(d,m,t,e,n),C=qu(S,u,t,e,n),P=i.prevZ,A=i.nextZ;for(;P&&P.z>=g&&A&&A.z<=C;){if(P.x>=d&&P.x<=S&&P.y>=m&&P.y<=u&&P!==s&&P!==a&&Qa(o,p,c,v,h,x,P.x,P.y)&&cn(P.prev,P,P.next)>=0||(P=P.prevZ,A.x>=d&&A.x<=S&&A.y>=m&&A.y<=u&&A!==s&&A!==a&&Qa(o,p,c,v,h,x,A.x,A.y)&&cn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;P&&P.z>=g;){if(P.x>=d&&P.x<=S&&P.y>=m&&P.y<=u&&P!==s&&P!==a&&Qa(o,p,c,v,h,x,P.x,P.y)&&cn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;A&&A.z<=C;){if(A.x>=d&&A.x<=S&&A.y>=m&&A.y<=u&&A!==s&&A!==a&&Qa(o,p,c,v,h,x,A.x,A.y)&&cn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Lg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fa(n,s)&&hm(n,e,e.next,s)&&So(n,s)&&So(s,n)&&(t.push(n.i,e.i,s.i),bo(e),bo(e.next),e=i=s),e=e.next}while(e!==i);return mr(e)}function Dg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vg(a,o)){let c=um(a,o);a=mr(a,a.next),c=mr(c,c.next),Mo(a,t,e,n,s,r,0),Mo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ng(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=lm(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Gg(h))}s.sort(Ug);for(let r=0;r<s.length;r++)e=Fg(s[r],e);return e}function Ug(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fg(i,t){let e=Og(i,t);if(!e)return t;let n=um(e,i);return mr(n,n.next),mr(e,e.next)}function Og(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(fa(i,e))return e;do{if(fa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,a=e.x<e.next.x?e:e.next,v===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,p=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&cm(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);So(e,i)&&(v<p||v===p&&(e.x>a.x||e.x===a.x&&Bg(a,e)))&&(a=e,p=v)}e=e.next}while(e!==o);return a}function Bg(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function qu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Qa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cm(i,t,e,n,s,r,a,o)}function Vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hg(i,t)&&(So(i,t)&&So(t,i)&&Wg(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||fa(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fa(i,t){return i.x===t.x&&i.y===t.y}function hm(i,t,e,n){let s=$l(cn(i,t,e)),r=$l(cn(i,t,n)),a=$l(cn(e,n,i)),o=$l(cn(e,n,t));return!!(s!==r&&a!==o||s===0&&Xl(i,e,t)||r===0&&Xl(i,n,t)||a===0&&Xl(e,i,n)||o===0&&Xl(e,t,n))}function Xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $l(i){return i>0?1:i<0?-1:0}function Hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function So(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function Wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function um(i,t){let e=Yu(i.i,i.x,i.y),n=Yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _p(i,t,e,n){let s=Yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zu=class{static triangulate(t,e,n=2){return Rg(t,e,n)}},ea=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vp(t),yp(n,t);let a=t.length;e.forEach(vp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,yp(n,e[c]);let o=Zu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function vp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gr=class i extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,p=c+1,v=t/o,x=e/c,d=[],m=[],S=[],u=[];for(let g=0;g<p;g++){let C=g*x-a;for(let P=0;P<h;P++){let A=P*v-r;m.push(A,-C,0),S.push(0,0,1),u.push(P/o),u.push(1-g/c)}}for(let g=0;g<c;g++)for(let C=0;C<o;C++){let P=C+h*g,A=C+h*(g+1),N=C+1+h*(g+1),R=C+1+h*g;d.push(P,A,R),d.push(A,N,R)}this.setIndex(d),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(S,3)),this.setAttribute("uv",new hn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wo=class i extends Rn{constructor(t=new da([new Jt(0,.5),new Jt(-.5,-.5),new Jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let p=0;p<t.length;p++)h(t[p]),this.addGroup(o,c,p),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new hn(s,3)),this.setAttribute("normal",new hn(r,3)),this.setAttribute("uv",new hn(a,2));function h(p){let v=s.length/3,x=p.extractPoints(e),d=x.shape,m=x.holes;ea.isClockWise(d)===!1&&(d=d.reverse());for(let u=0,g=m.length;u<g;u++){let C=m[u];ea.isClockWise(C)===!0&&(m[u]=C.reverse())}let S=ea.triangulateShape(d,m);for(let u=0,g=m.length;u<g;u++){let C=m[u];d=d.concat(C)}for(let u=0,g=d.length;u<g;u++){let C=d[u];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let u=0,g=S.length;u<g;u++){let C=S[u],P=C[0]+v,A=C[1]+v,N=C[2]+v;n.push(P,A,N),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $g(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function $g(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mp(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function Mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ed(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var dm={clone:Mr,merge:Gn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tc=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ql(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends Ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,o=2*e-n;break;case Xu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wu:a=t,c=2*n-e;break;case Xu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,p=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,p=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),S=m*m,u=S*m,g=-x*u+2*x*S-x*m,C=(1+x)*u+(-1.5-2*x)*S+(-.5+x)*m+1,P=(-1-d)*u+(1.5+d)*S+.5*m,A=d*u-d*S;for(let N=0;N!==o;++N)r[N]=g*a[p+N]+C*a[h+N]+P*a[c+N]+A*a[v+N];return r}},Cc=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,p=(n-e)/(s-e),v=1-p;for(let x=0;x!==o;++x)r[x]=a[h+x]*v+a[c+x]*p;return r}},Rc=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ic=class extends Ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,p=this.inTangents,v=this.outTangents;if(!p||!v){let m=(n-e)/(s-e),S=1-m;for(let u=0;u!==o;++u)r[u]=a[h+u]*S+a[c+u]*m;return r}let x=o*2,d=t-1;for(let m=0;m!==o;++m){let S=a[h+m],u=a[c+m],g=d*x+m*2,C=v[g],P=v[g+1],A=t*x+m*2,N=p[A],R=p[A+1],_=Kg(n,e,C,N,s);r[m]=fm(_,S,P,R,u)}return r}};function fm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Jg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ql(t.settings)&&(n.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case oc:e=this.InterpolantFactoryMethodLinear;break;case Kl:e=this.InterpolantFactoryMethodSmooth;break;case Vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Kl;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ql(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ql(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){pe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){pe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Q0(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){pe("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],p=t[o+1];if(h!==p&&(o!==1||h!==t[0]))if(s)c=!0;else{let v=o*n,x=v-n,d=v+n;for(let m=0;m!==n;++m){let S=e[v+m];if(S!==e[x+m]||S!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let v=o*n,x=a*n;for(let d=0;d!==n;++d)e[x+d]=e[v+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=oc;var Us=class extends li{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=no;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="color";var Lc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="number";var Dc=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let p=h+o;h!==p;h+=4)qi.slerpFlat(r,0,a,h-o,a,h,c);return r}},To=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends li{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=no;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="vector";var Uc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,v){return h.push(p,v),this},this.removeHandler=function(p){let v=h.indexOf(p);return v!==-1&&h.splice(v,2),this},this.getHandler=function(p){for(let v=0,x=h.length;v<x;v+=2){let d=h[v],m=h[v+1];if(d.global&&(d.lastIndex=0),d.test(p))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new Uc,Fc=class{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yl=new X,Zl=new qi,Vi=new X,xr=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yl,Zl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yl,Zl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Is=new X,wp=new Jt,Tp=new Jt,$n=class extends xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,wp,Tp),e.subVectors(Tp,wp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oc=class extends xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=p*this.view.offsetY,c=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Yi=class extends Rn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jr=-90,Qr=1,pa=class extends bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(jr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new $n(jr,Qr,t,e);r.layers=this.layers,this.add(r);let a=new $n(jr,Qr,t,e);a.layers=this.layers,this.add(a);let o=new $n(jr,Qr,t,e);o.layers=this.layers,this.add(o);let c=new $n(jr,Qr,t,e);c.layers=this.layers,this.add(c);let h=new $n(jr,Qr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,p]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(v,x,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bc=class extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",jg=new RegExp("["+Cd+"]","g"),Rd="[^"+Cd+"]",Qg="[^"+Cd.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Rd),ex=/(WCOD+)?/.source.replace("WCOD",Qg),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),sx=new RegExp("^"+tx+ex+nx+ix+"$"),rx=["material","materials","bones","map"],Jl=["__proto__","constructor","prototype"],Ju=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){let e=sx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jl.includes(n)||Jl.includes(e.objectIndex)||Jl.includes(s)||Jl.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Ju;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hS=new Float32Array(1);var Ud=class Ud{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ud.prototype.isMatrix2=!0;var Ku=Ud;var fs=ax();function ax(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):h<-14?(n[c]=1024>>-h-14,n[c|256]=1024>>-h-14|32768,s[c]=-h-1,s[c|256]=-h-1):h<=15?(n[c]=h+15<<10,n[c|256]=h+15<<10|32768,s[c]=13,s[c|256]=13):h<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,p=0;for(;(h&8388608)===0;)h<<=1,p-=8388608;h&=-8388609,p+=947912704,r[c]=h|p}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ox(i){Math.abs(i)>65504&&he("DataUtils.toHalfFloat(): Value out of range."),i=we(i,-65504,65504),fs.floatView[0]=i;let t=fs.uint32View[0],e=t>>23&511;return fs.baseTable[e]+((t&8388607)>>fs.shiftTable[e])}function lx(i){let t=i>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[t]+(i&1023)]+fs.exponentTable[t],fs.floatView[0]}var Ao=class{static toHalfFloat(t){return ox(t)}static fromHalfFloat(t){return lx(t)}};function Id(i,t,e,n){let s=cx(n);switch(e){case xd:return i*t;case ks:return i*t/s.components*s.byteLength;case Xc:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case _d:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case qc:return i*t*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case jc:case Qc:case eh:case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case th:case Uo:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _h:case vh:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fo:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cx(i){switch(i){case ci:case fd:return{byteLength:1,components:1};case _a:case pd:case hi:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case Ui:case Vc:case Ti:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ux(i){let t=new WeakMap;function e(c,h){let p=c.array,v=c.usage,x=p.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,p,v),c.onUploadCallback();let m;if(p instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)m=i.HALF_FLOAT;else if(p instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)m=i.SHORT;else if(p instanceof Uint32Array)m=i.UNSIGNED_INT;else if(p instanceof Int32Array)m=i.INT;else if(p instanceof Int8Array)m=i.BYTE;else if(p instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:d,type:m,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:x}}function n(c,h,p){let v=h.array,x=h.updateRanges;if(i.bindBuffer(p,c),x.length===0)i.bufferSubData(p,0,v);else{x.sort(s);let d=0;for(let m=1;m<x.length;m++){let S=x[d],u=x[m];u.start<=S.start+S.count+1?S.count=Math.max(S.count,u.start+u.count-S.start):(++d,x[d]=u)}x.length=d+1;for(let m=0,S=x.length;m<S;m++){let u=x[m];i.bufferSubData(p,u.start*v.BYTES_PER_ELEMENT,v,u.start,u.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let v=t.get(c);(!v||v.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,h),p.version=c.version}}return{get:r,remove:a,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i_=`#ifdef USE_ANISOTROPY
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
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,c_=`uniform sampler2D dfgLUT;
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
}`,h_=`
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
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
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform float backgroundBlurriness;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Hv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:dx,alphahash_pars_fragment:fx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:_x,aomap_pars_fragment:vx,batching_pars_vertex:yx,batching_vertex:Mx,begin_vertex:Sx,beginnormal_vertex:bx,bsdfs:wx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:kx,emissivemap_pars_fragment:zx,colorspace_fragment:Gx,colorspace_pars_fragment:Vx,envmap_fragment:Hx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:$x,envmap_physical_pars_fragment:i_,envmap_vertex:qx,fog_vertex:Yx,fog_pars_vertex:Zx,fog_fragment:Jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Qx,lights_lambert_fragment:t_,lights_lambert_pars_fragment:e_,lights_pars_begin:n_,lights_toon_fragment:s_,lights_toon_pars_fragment:r_,lights_phong_fragment:a_,lights_phong_pars_fragment:o_,lights_physical_fragment:l_,lights_physical_pars_fragment:c_,lights_fragment_begin:h_,lights_fragment_maps:u_,lights_fragment_end:d_,lightprobes_pars_fragment:f_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:__,map_pars_fragment:v_,map_particle_fragment:y_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:E_,morphtarget_vertex:C_,normal_fragment_begin:R_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:D_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:G_,project_vertex:V_,dithering_fragment:H_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:q_,shadowmap_pars_vertex:Y_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:j_,skinning_vertex:Q_,skinnormal_vertex:tv,specularmap_fragment:ev,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:av,uv_pars_fragment:ov,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:hv,background_vert:uv,background_frag:dv,backgroundCube_vert:fv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:xv,depth_frag:_v,distance_vert:vv,distance_frag:yv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:bv,linedashed_frag:wv,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Ev,meshlambert_frag:Cv,meshmatcap_vert:Rv,meshmatcap_frag:Iv,meshnormal_vert:Pv,meshnormal_frag:Lv,meshphong_vert:Dv,meshphong_frag:Nv,meshphysical_vert:Uv,meshphysical_frag:Fv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:kv,points_frag:zv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Hv,sprite_frag:Wv},ko=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ha(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:_r});r.uniforms.tEquirect.value=e;let a=new ri(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=Tn),new pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Eh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pa(1,10,null),this._boxMesh=new ri(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ch(i,t,e){return new ko(i,{minFilter:_s,generateMipmaps:t,type:hi,colorSpace:ur,depthBuffer:e})}function Sa(i,t,e){return new wi({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:qn,blending:_r,depthTest:!1,depthWrite:!1})}function mm(i){return Sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(i){return Sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xv=256,xm=256,$v=512,Bd=class{constructor(t){this._cubeMapGenerator=new Eh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wh(6/r),16),Xv),o=Math.min(2*a,xm),c=2/o,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ch(a,!1,!1),n.texture.minFilter=Tn);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qv());let x=this._blurMaterial.uniforms;return x.envMap.value=v.texture,x.falloff.value=-.5/(p*p),x.level.value=Math.log2(v.width/o),x.sourceSize.value=o,x.radius.value=a>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wh(s),xm),$v);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qv(){return Sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ji={basic:{uniforms:Gn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Gn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Gn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Gn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Gn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Gn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Gn([$t.points,$t.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Gn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Gn([$t.common,$t.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Gn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Gn([$t.sprite,$t.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Gn([$t.common,$t.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Gn([$t.lights,$t.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ji.physical={uniforms:Gn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Th={r:0,b:0,g:0},Yv=new Qe,Om=new xe;Om.set(-1,0,0,0,1,0,0,0,1);function Zv(i,t,e,n,s,r){let a=new Pe(0),o=s===!0?0:1,c,h,p=null,v=0,x=null,d=new WeakMap,m=null;function S(N){let R=N.isScene===!0?N.background:null;if(R&&R.isTexture){let _=R.mapping;(_===xs||_===Bs||_===Ro||_===Io)&&N.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=u(N):R=t.get(R)}return R}function u(N){let R=N.background,_=d.get(N);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(N,_));let M=N.backgroundBlurriness;if(_.texture!==R||_.version!==R.pmremVersion||_.blurriness!==M){let W=R.image;if(!(W&&(R.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;m===null&&(m=new Bd(i)),_.renderTarget=m.fromTexture(R,M,_.renderTarget),_.texture!==R&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),R.addEventListener("dispose",_.onTextureDispose),_.texture=R),_.version=R.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(N){let R=!1,_=S(N);_===null?P(a,o):_&&_.isColor&&(P(_,1),R=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(N,R){let _=S(R);_&&_.isCubeTexture?(h===void 0&&(h=new ri(new ha(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Mr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,W,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(R.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Om),h.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Ge,(p!==_||v!==_.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,p=_,v=_.version,x=i.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ri(new gr(2,2),new wi({name:"BackgroundMaterial",uniforms:Mr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(p!==_||v!==_.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,p=_,v=_.version,x=i.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null))}function P(N,R){N.getRGB(Th,Ed(i)),e.buffers.color.setClear(Th.r,Th.g,Th.b,R,r)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(N,R=1){a.set(N),o=R,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(N){o=N,P(a,o)},render:g,addToRenderList:C,dispose:A}}function Jv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null),r=s,a=!1;function o(I,Z,z,J,ot){let nt=!1,et=v(I,J,z,Z);r!==et&&(r=et,h(r.object)),nt=d(I,J,z,ot),nt&&m(I,J,z,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,A(I,Z,z,J),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function c(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function p(I){return i.deleteVertexArray(I)}function v(I,Z,z,J){let ot=J.wireframe===!0,nt=n[Z.id];nt===void 0&&(nt={},n[Z.id]=nt);let et=I.isInstancedMesh===!0?I.id:0,xt=nt[et];xt===void 0&&(xt={},nt[et]=xt);let ct=xt[z.id];ct===void 0&&(ct={},xt[z.id]=ct);let _t=ct[ot];return _t===void 0&&(_t=x(c()),ct[ot]=_t),_t}function x(I){let Z=[],z=[],J=[];for(let ot=0;ot<e;ot++)Z[ot]=0,z[ot]=0,J[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:J,object:I,attributes:{},index:null}}function d(I,Z,z,J){let ot=r.attributes,nt=Z.attributes,et=0,xt=z.getAttributes();for(let ct in xt)if(xt[ct].location>=0){let Nt=ot[ct],Wt=nt[ct];if(Wt===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(Wt=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(Wt=I.instanceColor)),Nt===void 0||Nt.attribute!==Wt||Wt&&Nt.data!==Wt.data)return!0;et++}return r.attributesNum!==et||r.index!==J}function m(I,Z,z,J){let ot={},nt=Z.attributes,et=0,xt=z.getAttributes();for(let ct in xt)if(xt[ct].location>=0){let Nt=nt[ct];Nt===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(Nt=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(Nt=I.instanceColor));let Wt={};Wt.attribute=Nt,Nt&&Nt.data&&(Wt.data=Nt.data),ot[ct]=Wt,et++}r.attributes=ot,r.attributesNum=et,r.index=J}function S(){let I=r.newAttributes;for(let Z=0,z=I.length;Z<z;Z++)I[Z]=0}function u(I){g(I,0)}function g(I,Z){let z=r.newAttributes,J=r.enabledAttributes,ot=r.attributeDivisors;z[I]=1,J[I]===0&&(i.enableVertexAttribArray(I),J[I]=1),ot[I]!==Z&&(i.vertexAttribDivisor(I,Z),ot[I]=Z)}function C(){let I=r.newAttributes,Z=r.enabledAttributes;for(let z=0,J=Z.length;z<J;z++)Z[z]!==I[z]&&(i.disableVertexAttribArray(z),Z[z]=0)}function P(I,Z,z,J,ot,nt,et){et===!0?i.vertexAttribIPointer(I,Z,z,ot,nt):i.vertexAttribPointer(I,Z,z,J,ot,nt)}function A(I,Z,z,J){S();let ot=J.attributes,nt=z.getAttributes(),et=Z.defaultAttributeValues;for(let xt in nt){let ct=nt[xt];if(ct.location>=0){let _t=ot[xt];if(_t===void 0&&(xt==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),xt==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor)),_t!==void 0){let Nt=_t.normalized,Wt=_t.itemSize,At=t.get(_t);if(At===void 0)continue;let lt=At.buffer,at=At.type,pt=At.bytesPerElement,Et=at===i.INT||at===i.UNSIGNED_INT||_t.gpuType===Vc;if(_t.isInterleavedBufferAttribute){let vt=_t.data,It=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,kt=_t.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Yt=0;Yt<ct.locationSize;Yt++)g(ct.location+Yt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Yt=0;Yt<ct.locationSize;Yt++)u(ct.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Yt=0;Yt<ct.locationSize;Yt++)P(ct.location+Yt,Wt/ct.locationSize,at,Nt,It*pt,(kt+Wt/ct.locationSize*Yt)*pt,Et)}else{if(_t.isInstancedBufferAttribute){for(let vt=0;vt<ct.locationSize;vt++)g(ct.location+vt,_t.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let vt=0;vt<ct.locationSize;vt++)u(ct.location+vt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let vt=0;vt<ct.locationSize;vt++)P(ct.location+vt,Wt/ct.locationSize,at,Nt,Wt*pt,Wt/ct.locationSize*vt*pt,Et)}}else if(et!==void 0){let Nt=et[xt];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(ct.location,Nt);break;case 3:i.vertexAttrib3fv(ct.location,Nt);break;case 4:i.vertexAttrib4fv(ct.location,Nt);break;default:i.vertexAttrib1fv(ct.location,Nt)}}}}C()}function N(){W();for(let I in n){let Z=n[I];for(let z in Z){let J=Z[z];for(let ot in J){let nt=J[ot];for(let et in nt)p(nt[et].object),delete nt[et];delete J[ot]}}delete n[I]}}function R(I){if(n[I.id]===void 0)return;let Z=n[I.id];for(let z in Z){let J=Z[z];for(let ot in J){let nt=J[ot];for(let et in nt)p(nt[et].object),delete nt[et];delete J[ot]}}delete n[I.id]}function _(I){for(let Z in n){let z=n[Z];for(let J in z){let ot=z[J];if(ot[I.id]===void 0)continue;let nt=ot[I.id];for(let et in nt)p(nt[et].object),delete nt[et];delete ot[I.id]}}}function M(I){for(let Z in n){let z=n[Z],J=I.isInstancedMesh===!0?I.id:0,ot=z[J];if(ot!==void 0){for(let nt in ot){let et=ot[nt];for(let xt in et)p(et[xt].object),delete et[xt];delete ot[nt]}delete z[J],Object.keys(z).length===0&&delete n[Z]}}}function W(){U(),a=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:U,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:u,disableUnusedAttributes:C}}function Kv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),e.update(h,n,p))}function o(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let x=0;for(let d=0;d<p;d++)x+=h[d];e.update(x,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ui&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ci&&_!==Ti&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=c(h);p!==h&&(he("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:d,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:A,maxSamples:N,samples:R}}function Qv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ni,o=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let d=v.length!==0||x||n!==0||s;return s=x,n=v.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,x){e=p(v,x,0)},this.setState=function(v,x,d){let m=v.clippingPlanes,S=v.clipIntersection,u=v.clipShadows,g=i.get(v);if(!s||m===null||m.length===0||r&&!u)r?p(null):h();else{let C=r?0:n,P=C*4,A=g.clippingState||null;c.value=A,A=p(m,x,P,d);for(let N=0;N!==P;++N)A[N]=e[N];g.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(v,x,d,m){let S=v!==null?v.length:0,u=null;if(S!==0){if(u=c.value,m!==!0||u===null){let g=d+S*4,C=x.matrixWorldInverse;o.getNormalMatrix(C),(u===null||u.length<g)&&(u=new Float32Array(g));for(let P=0,A=d;P!==S;++P,A+=4)a.copy(v[P]).applyMatrix4(C,o),a.normal.toArray(u,A),u[A+3]=a.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,u}}var _m=256,ty=3,ey=20,Bm=256,km=16,ny=3,iy=new X,sy=new Pe,Rh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=iy}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let v=c.autoClear,x=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(sy));let u=new pa(n,s,p);return u.position.copy(o),u.update(c,t),c.autoClear=v,c.autoClearColor=x,c.autoClearDepth=d,c.autoClearStencil=m,t.background=S,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_m,wh(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Bs?this._setSize(t.image.length===0?_m:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ch(t,!1,!1),n=Math.log2(t)-ty;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ch(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ry(),this._integrationMaterial=ay());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/km);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ny)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=oy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ry(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function ay(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:km}},`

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
	`)}function oy(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ey}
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
	`)}function ly(i){let t=new WeakMap,e=new WeakMap,n=null;function s(x,d=!1){return x==null?null:d?a(x):r(x)}function r(x){if(x&&x.isTexture){let d=x.mapping;if(d===Ro||d===Io)if(t.has(x)){let m=t.get(x).texture;return o(m,x.mapping)}else{let m=x.image;if(m&&m.height>0){let S=new ko(m.height);return S.fromEquirectangularTexture(i,x),t.set(x,S),x.addEventListener("dispose",h),o(S.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let d=x.mapping,m=d===Ro||d===Io,S=d===xs||d===Bs;if(m||S){let u=e.get(x),g=u!==void 0?u.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==g)return n===null&&(n=new Rh(i)),u=m?n.fromEquirectangular(x,u):n.fromCubemap(x,u),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),u.texture;if(u!==void 0)return u.texture;{let C=x.image;return m&&C&&C.height>0||S&&C&&c(C)?(n===null&&(n=new Rh(i)),u=m?n.fromEquirectangular(x):n.fromCubemap(x),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),x.addEventListener("dispose",p),u.texture):null}}}return x}function o(x,d){return d===Ro?x.mapping=xs:d===Io&&(x.mapping=Bs),x}function c(x){let d=0,m=6;for(let S=0;S<m;S++)x[S]!==void 0&&d++;return d===m}function h(x){let d=x.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function p(x){let d=x.target;d.removeEventListener("dispose",p);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function cy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function hy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let u in m.attributes)t.remove(m.attributes[u]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function p(m){let S=m.attributes;for(let u in S)t.update(S[u],i.ARRAY_BUFFER)}function v(m){let S=m.index,u=m.attributes.position,g=0;if(u===void 0)return;let C=S!==null?S.count:u.count-1,P=u.count>=65535?ho:co,A=new P(Math.ceil(C/3)*6,1),N=A.array;if(S!==null){let _=S.array;g=S.version;for(let M=0,W=0;M<C;M+=3){let U=_[M+0],I=_[M+1],Z=_[M+2];N[W++]=U,N[W++]=I,N[W++]=I,N[W++]=Z,N[W++]=Z,N[W++]=U}}else{g=u.version;for(let _=0,M=0;_<C;_+=3){let W=_+0,U=_+1,I=_+2;N[M++]=W,N[M++]=U,N[M++]=U,N[M++]=I,N[M++]=I,N[M++]=W}}A.version=g;let R=r.get(m);R&&t.remove(R),r.set(m,A)}function x(m){let S=r.get(m);if(S){let u=m.index;u!==null&&S.version<u.version&&v(m)}else v(m);return r.get(m)}function d(){for(let m in s){let S=s[m].deref();S!==void 0&&c(S)}}return{get:h,update:p,getWireframeAttribute:x,dispose:d}}function uy(i,t,e){let n;function s(v){n=v}let r,a;function o(v){r=v.type,a=v.bytesPerElement}function c(v,x){i.drawElements(n,x,r,v*a),e.update(x,n,1)}function h(v,x,d){d!==0&&(i.drawElementsInstanced(n,x,r,v*a,d),e.update(x,n,d))}function p(v,x,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,v,0,d);let S=0;for(let u=0;u<d;u++)S+=x[u];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,t,e){let n=new WeakMap,s=new $e;function r(a,o,c){let h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=p!==void 0?p.length:0,x=n.get(o);if(x===void 0||x.count!==v){let W=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",W)};x!==void 0&&x.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],P=0;d===!0&&(P=1),m===!0&&(P=2),S===!0&&(P=3);let A=o.attributes.position.count*P,N=1;A>t.maxTextureSize&&(N=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let R=new Float32Array(A*N*4*v),_=new ao(R,A,N,v);_.type=Ti,_.needsUpdate=!0;let M=P*4;for(let U=0;U<v;U++){let I=u[U],Z=g[U],z=C[U],J=A*N*4*U;for(let ot=0;ot<I.count;ot++){let nt=ot*M;d===!0&&(s.fromBufferAttribute(I,ot),R[J+nt+0]=s.x,R[J+nt+1]=s.y,R[J+nt+2]=s.z,R[J+nt+3]=0),m===!0&&(s.fromBufferAttribute(Z,ot),R[J+nt+4]=s.x,R[J+nt+5]=s.y,R[J+nt+6]=s.z,R[J+nt+7]=0),S===!0&&(s.fromBufferAttribute(z,ot),R[J+nt+8]=s.x,R[J+nt+9]=s.y,R[J+nt+10]=s.z,R[J+nt+11]=z.itemSize===4?s.w:1)}}x={count:v,texture:_,size:new Jt(A,N)},n.set(o,x),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let S=0;S<h.length;S++)d+=h[S];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function py(i,t,e,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,v=h.geometry,x=t.get(h,v);if(r.get(x)!==p&&(t.update(x),r.set(x,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==p&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==p&&(d.update(),r.set(d,p))}return x}function o(){r=new WeakMap}function c(h){let p=h.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:o}}var my={[sd]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[od]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[hd]:"NEUTRAL_TONE_MAPPING",[ld]:"CUSTOM_TONE_MAPPING"};function gy(i,t,e,n,s,r){let a=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,p=new Rn;p.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new hn([0,2,0,0,2,0],2));let v=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new ri(p,v),d=new Oc(-1,1,1,-1,0,1),m=null,S=null,u=!1,g,C=null,P=[],A=!1,N=performance.now();this.setSize=function(R,_){a.setSize(R,_),o!==null&&o.setSize(R,_),c!==null&&c.setSize(R,_);for(let M=0;M<P.length;M++){let W=P[M];W.setSize&&W.setSize(R,_)}},this.setEffects=function(R){P=R,A=P.length>0&&P[0].isRenderPass===!0;let _=a.width,M=a.height;P.length>0&&o===null&&(o=new kn(_,M,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new kn(_,M,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let W=s===!0&&P.some(U=>U.needsDepthTexture===!0);W!==(a.depthTexture!==null)&&(W===!0&&h===null&&(h=new gs(_,M),r===!0&&(h.format=Ji,h.type=yr)),a.dispose(),a.depthTexture=W?h:null,a.resolveDepthBuffer=W,a.storeMultisampledDepthBuffer=W);for(let U=0;U<P.length;U++){let I=P[U];I.setSize&&I.setSize(_,M),W&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(R,_){if(u||R.toneMapping===Zi&&P.length===0)return!1;if(C=_,_!==null){let M=_.width,W=_.height;(a.width!==M||a.height!==W)&&this.setSize(M,W)}return A===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=Zi,!0},this.hasRenderPass=function(){return A},this.end=function(R){R.toneMapping=g,u=!0;let _=performance.now(),M=(_-N)/1e3;N=_;let W=a,U=o;for(let I=0;I<P.length;I++){let Z=P[I];Z.enabled!==!1&&(Z.render(R,U,W,M),Z.needsSwap!==!1&&(W=U,U=U===o?c:o))}if(m!==R.outputColorSpace||S!==R.toneMapping){m=R.outputColorSpace,S=R.toneMapping,v.defines={},Ie.getTransfer(m)===Ge&&(v.defines.SRGB_TRANSFER="");let I=my[S];I&&(v.defines[I]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=W.texture,R.setRenderTarget(C),R.render(x,d),C=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),p.dispose(),v.dispose()}}var zm=new Bn,Gm=new gs(1,1),Vm=new po(1),Hm=new ao,Wm=new dr,Xm=new fo,vm=[],ym=[],Mm=new Float32Array(16),Sm=new Float32Array(9),bm=new Float32Array(4);function ba(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ph(i,t){let e=ym[t];e===void 0&&(e=new Int32Array(t),ym[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(An(e,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),En(e,n)}}function Sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(An(e,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),En(e,n)}}function by(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(An(e,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),En(e,n)}}function wy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function Cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function Lh(i){return i.version===0&&(i.compareFunction=Sd,i.needsUpdate=!0),i}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lh(Gm):r=zm,e.setTexture2D(t||r,s)}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wm,s)}function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lh(Vm):r=Xm,e.setTextureCube(t||r,s)}function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hm,s)}function Fy(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return vy;case 35666:return yy;case 35674:return My;case 35675:return Sy;case 35676:return by;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ey;case 5125:return Cy;case 36294:return Ry;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}function Oy(i,t){i.uniform1fv(this.addr,t)}function By(i,t){let e=ba(t,this.size,2);i.uniform2fv(this.addr,e)}function ky(i,t){let e=ba(t,this.size,3);i.uniform3fv(this.addr,e)}function zy(i,t){let e=ba(t,this.size,4);i.uniform4fv(this.addr,e)}function Gy(i,t){let e=ba(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vy(i,t){let e=ba(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hy(i,t){let e=ba(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wy(i,t){i.uniform1iv(this.addr,t)}function Xy(i,t){i.uniform2iv(this.addr,t)}function $y(i,t){i.uniform3iv(this.addr,t)}function qy(i,t){i.uniform4iv(this.addr,t)}function Yy(i,t){i.uniform1uiv(this.addr,t)}function Zy(i,t){i.uniform2uiv(this.addr,t)}function Jy(i,t){i.uniform3uiv(this.addr,t)}function Ky(i,t){i.uniform4uiv(this.addr,t)}function jy(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lh(Gm):a=zm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Qy(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wm,r[a])}function tM(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lh(Vm):a=Xm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function eM(i,t,e){let n=this.cache,s=t.length,r=Ph(e,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hm,r[a])}function nM(i){switch(i){case 5126:return Oy;case 35664:return By;case 35665:return ky;case 35666:return zy;case 35674:return Gy;case 35675:return Vy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return $y;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}var kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fy(e.type)}},zd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nM(e.type)}},Gd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fd=/(\w+)(\])?(\[|\.)?/g;function wm(i,t){i.seq.push(t),i.map[t.id]=t}function iM(i,t,e){let n=i.name,s=n.length;for(Fd.lastIndex=0;;){let r=Fd.exec(n),a=Fd.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){wm(e,h===void 0?new kd(o,i,t):new zd(o,i,t));break}else{let v=e.map[o];v===void 0&&(v=new Gd(o),wm(e,v)),e=v}}}var Ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);iM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sM=37297,rM=0;function aM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Am=new xe;function oM(i){Ie._getMatrix(Am,Ie.workingColorSpace,i);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+aM(i.getShaderSource(t),o)}else return r}function lM(i,t){let e=oM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cM={[sd]:"Linear",[rd]:"Reinhard",[ad]:"Cineon",[od]:"ACESFilmic",[cd]:"AgX",[hd]:"Neutral",[ld]:"Custom"};function hM(i,t){let e=cM[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ah=new X;function uM(){Ie.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),t=Ah.y.toFixed(4),e=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function fM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Bo(i){return i!==""}function Cm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(i){return i.replace(mM,gM)}function gM(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vd(e)}var xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(xM,_M)}function _M(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vM={[Eo]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function yM(i){return vM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MM={[Bs]:"ENVMAP_MODE_REFRACTION"};function SM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bM={[id]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function wM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bM[i.combine]||"ENVMAP_BLENDING_NONE"}function TM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=yM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=SM(e),v=wM(e),x=dM(e),d=fM(r),m=s.createProgram(),S,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),S.length>0&&(S+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Bo).join(`
`),u.length>0&&(u+=`
`)):(S=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),u=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Se.tonemapping_pars_fragment:"",e.toneMapping!==Zi?hM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,lM("linearToOutputTexel",e.outputColorSpace),uM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),a=Vd(a),a=Cm(a,e),a=Rm(a,e),o=Vd(o),o=Cm(o,e),o=Rm(o,e),a=Im(a),o=Im(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,u=["#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let C=g+S+a,P=g+u+o,A=Tm(s,s.VERTEX_SHADER,C),N=Tm(s,s.FRAGMENT_SHADER,P);s.attachShader(m,A),s.attachShader(m,N),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(U){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",Z=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(N)||"",J=I.trim(),ot=Z.trim(),nt=z.trim(),et=!0,xt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,N);else{let ct=Em(s,A,"vertex"),_t=Em(s,N,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+ct+`
`+_t)}else J!==""?he("WebGLProgram: Program Info Log:",J):(ot===""||nt==="")&&(xt=!1);xt&&(U.diagnostics={runnable:et,programLog:J,vertexShader:{log:ot,prefix:S},fragmentShader:{log:nt,prefix:u}})}s.deleteShader(A),s.deleteShader(N),_=new Ma(s,m),M=pM(s,m)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(m,sM)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=N,this}var AM=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wd(t),e.set(t,n)),n}},Wd=class{constructor(t){this.id=AM++,this.code=t,this.usedTimes=0}};function EM(i){return i===zs||i===Uo||i===Fo}function CM(i,t,e,n,s,r){let a=new oo,o=new Hd,c=new Set,h=[],p=new Map,v=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,W,U,I,Z){let z=U.fog,J=I.geometry,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,et=t.get(_.envMap||ot,nt),xt=x[_.type],ct=n.precision;_.precision!==null&&(ct=n.getMaxPrecision(_.precision),ct!==_.precision&&he("WebGLProgram.getParameters:",_.precision,"not supported, using",ct,"instead."));let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=_t!==void 0?_t.length:0,Wt=0;J.morphAttributes.position!==void 0&&(Wt=1),J.morphAttributes.normal!==void 0&&(Wt=2),J.morphAttributes.color!==void 0&&(Wt=3);let At,lt,at,pt;if(xt){let Vt=ji[xt];At=Vt.vertexShader,lt=Vt.fragmentShader}else{At=_.vertexShader,lt=_.fragmentShader;let Vt=o.getVertexShaderStage(_),oe=o.getFragmentShaderStage(_);o.update(_,Vt,oe),at=Vt.id,pt=oe.id}let Et=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Yt=!!_.map,ve=!!_.matcap,ce=!!et,ae=ce&&et.isPMREMTexture===!0,De=!!_.aoMap,be=!!_.lightMap,Be=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,rn=!!_.displacementMap,Ve=!!_.emissiveMap,an=!!_.metalnessMap,vn=!!_.roughnessMap,In=_.anisotropy>0,G=_.clearcoat>0,Vn=_.diffuseRoughness>0,Fe=_.dispersion>0,Oe=_.retroreflectivity>0,Dt=_.iridescence>0,un=_.sheen>0,ue=_.transmission>0,fe=In&&!!_.anisotropyMap,D=G&&!!_.clearcoatMap,w=G&&!!_.clearcoatNormalMap,j=G&&!!_.clearcoatRoughnessMap,Mt=Vn&&!!_.diffuseRoughnessMap,mt=Dt&&!!_.iridescenceMap,Pt=Dt&&!!_.iridescenceThicknessMap,Ut=un&&!!_.sheenColorMap,ft=un&&!!_.sheenRoughnessMap,ut=!!_.specularMap,Ct=!!_.specularColorMap,Zt=!!_.specularIntensityMap,F=ue&&!!_.transmissionMap,ht=ue&&!!_.thicknessMap,bt=!!_.gradientMap,Rt=!!_.alphaMap,Tt=_.alphaTest>0,Ft=!!_.alphaHash,le=!!_.extensions,St=Zi;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(St=i.toneMapping);let _e=ae?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,te={shaderID:xt,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:lt,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ct,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:ve,envMap:ce,envMapMode:ce&&et.mapping,envMapPMREM:ae,envMapMaxLod:ae?_e.length-1:null,envMapSize:ae?_e[0].width:null,aoMap:De,lightMap:be,bumpMap:Be,normalMap:Te,displacementMap:rn,emissiveMap:Ve,normalMapObjectSpace:Te&&_.normalMapType===Zp,normalMapTangentSpace:Te&&_.normalMapType===vd,packedNormalMap:Te&&_.normalMapType===vd&&EM(_.normalMap.format),metalnessMap:an,roughnessMap:vn,anisotropy:In,anisotropyMap:fe,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Vn,diffuseRoughnessMap:Mt,dispersion:Fe,retroreflection:Oe,iridescence:Dt,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:un,sheenColorMap:Ut,sheenRoughnessMap:ft,specularMap:ut,specularColorMap:Ct,specularIntensityMap:Zt,transmission:ue,transmissionMap:F,thicknessMap:ht,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ga&&_.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Tt,alphaHash:Ft,combine:_.combine,mapUv:Yt&&d(_.map.channel),aoMapUv:De&&d(_.aoMap.channel),lightMapUv:be&&d(_.lightMap.channel),bumpMapUv:Be&&d(_.bumpMap.channel),normalMapUv:Te&&d(_.normalMap.channel),displacementMapUv:rn&&d(_.displacementMap.channel),emissiveMapUv:Ve&&d(_.emissiveMap.channel),metalnessMapUv:an&&d(_.metalnessMap.channel),roughnessMapUv:vn&&d(_.roughnessMap.channel),anisotropyMapUv:fe&&d(_.anisotropyMap.channel),clearcoatMapUv:D&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&d(_.sheenRoughnessMap.channel),specularMapUv:ut&&d(_.specularMap.channel),specularColorMapUv:Ct&&d(_.specularColorMap.channel),specularIntensityMapUv:Zt&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:ht&&d(_.thicknessMap.channel),alphaMapUv:Rt&&d(_.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Te||In),vertexNormals:!!J.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!J.attributes.uv&&(Yt||Rt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||J.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(_.emissiveMap.colorSpace)===Ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zn,flipSided:_.side===qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function S(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let W in _.defines)M.push(W),M.push(_.defines[W]);return _.isRawShaderMaterial===!1&&(u(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function u(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let M=x[_.type],W;if(M){let U=ji[M];W=dm.clone(U.uniforms)}else W=_.uniforms;return W}function P(_,M){let W=p.get(M);return W!==void 0?++W.usedTimes:(W=new TM(i,M,_,s),h.push(W),p.set(M,W)),W}function A(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),p.delete(_.cacheKey),_.destroy()}}function N(_){o.remove(_)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:C,acquireProgram:P,releaseProgram:A,releaseShaderCache:N,programs:h,dispose:R}}function RM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function IM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(x){let d=0;return x.isInstancedMesh&&(d+=2),x.isSkinnedMesh&&(d+=1),d}function o(x,d,m,S,u,g){let C=i[t];return C===void 0?(C={id:x.id,object:x,geometry:d,material:m,materialVariant:a(x),groupOrder:S,renderOrder:x.renderOrder,z:u,group:g},i[t]=C):(C.id=x.id,C.object=x,C.geometry=d,C.material=m,C.materialVariant=a(x),C.groupOrder=S,C.renderOrder=x.renderOrder,C.z=u,C.group=g),t++,C}function c(x,d,m,S,u,g,C){C.reversedDepth===!0&&(u=-u);let P=o(x,d,m,S,u,g);m.transmission>0?n.push(P):m.transparent===!0?s.push(P):e.push(P)}function h(x,d,m,S,u,g){let C=o(x,d,m,S,u,g);m.transmission>0?n.unshift(C):m.transparent===!0?s.unshift(C):e.unshift(C)}function p(x,d){e.length>1&&e.sort(x||IM),n.length>1&&n.sort(d||Lm),s.length>1&&s.sort(d||Lm)}function v(){for(let x=t,d=i.length;x<d;x++){let m=i[x];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:v,sort:p}}function PM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dm,i.set(n,[a])):s>=r.length?(a=new Dm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function LM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Pe};break;case"SpotLight":e={position:new X,direction:new X,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function DM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var NM=0;function UM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function FM(i){let t=new LM,e=DM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Qe,a=new Qe;function o(h){let p=0,v=0,x=0,d=0,m=0,S=0,u=0,g=0,C=0,P=0,A=0,N=0,R=0,_=0,M=0,W=0;h.sort(UM);for(let I=0,Z=h.length;I<Z;I++){let z=h[I],J=z.color,ot=z.intensity,nt=z.distance,et=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===zs?et=z.shadow.map.texture:et=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=J.r*ot,v+=J.g*ot,x+=J.b*ot;else if(z.isSunLight){let xt=t.get(z);if(xt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ct=z.shadow,_t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[m]=_t,n.sunShadowMap[m]=et;let Nt=ct.getViewportCount();for(let Wt=0;Wt<Nt;Wt++)n.sunShadowMatrix[S+Wt]=ct.getMatrix(Wt),n.sunShadowCascade[S+Wt]=ct._cascadeData[Wt];S+=Nt,m++}n.sun[d]=xt,d++}else if(z.isDirectionalLight){let xt=t.get(z);if(xt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ct=z.shadow,_t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize=ct.mapSize,n.directionalShadow[u]=_t,n.directionalShadowMap[u]=et,n.directionalShadowMatrix[u]=z.shadow.matrix,N++}n.directional[u]=xt,u++}else if(z.isSpotLight){let xt=t.get(z);xt.position.setFromMatrixPosition(z.matrixWorld),xt.color.copy(J).multiplyScalar(ot),xt.distance=nt,xt.coneCos=Math.cos(z.angle),xt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),xt.decay=z.decay,n.spot[C]=xt;let ct=z.shadow;if(z.map&&(n.spotLightMap[M]=z.map,M++,ct.updateMatrices(z),z.castShadow&&W++),n.spotLightMatrix[C]=ct.matrix,z.castShadow){let _t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize=ct.mapSize,n.spotShadow[C]=_t,n.spotShadowMap[C]=et,_++}C++}else if(z.isRectAreaLight){let xt=t.get(z);xt.color.copy(J).multiplyScalar(ot),xt.halfWidth.set(z.width*.5,0,0),xt.halfHeight.set(0,z.height*.5,0),n.rectArea[P]=xt,P++}else if(z.isPointLight){let xt=t.get(z);if(xt.color.copy(z.color).multiplyScalar(z.intensity),xt.distance=z.distance,xt.decay=z.decay,z.castShadow){let ct=z.shadow,_t=e.get(z);_t.shadowIntensity=ct.intensity,_t.shadowBias=ct.bias,_t.shadowNormalBias=ct.normalBias,_t.shadowRadius=ct.radius,_t.shadowMapSize=ct.mapSize,_t.shadowCameraNear=ct.camera.near,_t.shadowCameraFar=ct.camera.far,n.pointShadow[g]=_t,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=z.shadow.matrix,R++}n.point[g]=xt,g++}else if(z.isHemisphereLight){let xt=t.get(z);xt.skyColor.copy(z.color).multiplyScalar(ot),xt.groundColor.copy(z.groundColor).multiplyScalar(ot),n.hemi[A]=xt,A++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=v,n.ambient[2]=x;let U=n.hash;(U.sunLength!==d||U.directionalLength!==u||U.pointLength!==g||U.spotLength!==C||U.rectAreaLength!==P||U.hemiLength!==A||U.numSunShadows!==m||U.numDirectionalShadows!==N||U.numPointShadows!==R||U.numSpotShadows!==_||U.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=u,n.spot.length=C,n.rectArea.length=P,n.point.length=g,n.hemi.length=A,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-W,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=W,U.sunLength=d,U.directionalLength=u,U.pointLength=g,U.spotLength=C,U.rectAreaLength=P,U.hemiLength=A,U.numSunShadows=m,U.numDirectionalShadows=N,U.numPointShadows=R,U.numSpotShadows=_,U.numSpotMaps=M,n.version=NM++)}function c(h,p){let v=0,x=0,d=0,m=0,S=0,u=0,g=p.matrixWorldInverse;for(let C=0,P=h.length;C<P;C++){let A=h[C];if(A.isSunLight){let N=n.sun[v];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(g),v++}else if(A.isDirectionalLight){let N=n.directional[x];N.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(g),x++}else if(A.isSpotLight){let N=n.spot[m];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(g),N.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let N=n.rectArea[S];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(g),d++}else if(A.isHemisphereLight){let N=n.hemi[u];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(g),u++}}}return{setup:o,setupView:c,state:n}}function Nm(i){let t=new FM(i),e=[],n=[],s=[];function r(v){p.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function o(v){n.push(v)}function c(){t.setup(e),s.sort((v,x)=>v.priority-x.priority||v.id-x.id)}function h(v){t.setupView(e,v)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function OM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nm(i),t.set(s,[o])):r>=a.length?(o=new Nm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var BM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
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
}`,zM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],GM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Um=new Qe,Oo=new X,Od=new X;function VM(i,t,e){let n=new pr,s=new Jt,r=new Jt,a=new $e,o=new Tc,c=new Ac,h={},p=e.maxTextureSize,v={[Os]:qn,[qn]:Os,[zn]:zn},x=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:BM,fragmentShader:kM}),d=x.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rn;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ri(m,x),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let g=this.type;this.render=function(R,_,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||R.length===0)return;this.type===Cp&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let W=i.getRenderTarget(),U=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(_r),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=g!==this.type;z&&_.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(ot=>ot.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,ot=R.length;J<ot;J++){let nt=R[J],et=nt.shadow;if(et===void 0){he("WebGLShadowMap:",nt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let xt=et.getFrameExtents();s.multiply(xt),r.copy(et.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/xt.x),s.x=r.x*xt.x,et.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/xt.y),s.y=r.y*xt.y,et.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(et.camera._reversedDepth=ct,et.map===null||z===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===ma){if(nt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new kn(s.x,s.y,{format:zs,type:hi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),et.map.texture.name=nt.name+".shadowMap",et.map.depthTexture=new gs(s.x,s.y,Ti),et.map.depthTexture.name=nt.name+".shadowMapDepth",et.map.depthTexture.format=Xi,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=tn,et.map.depthTexture.magFilter=tn}else nt.isPointLight?(et.map=new ko(s.x),et.map.depthTexture=new po(s.x,Ui)):(et.map=new kn(s.x,s.y),et.map.depthTexture=new gs(s.x,s.y,Ui)),et.map.depthTexture.name=nt.name+".shadowMap",et.map.depthTexture.format=Xi,this.type===Eo?(et.map.depthTexture.compareFunction=ct?Md:yd,et.map.depthTexture.minFilter=Tn,et.map.depthTexture.magFilter=Tn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=tn,et.map.depthTexture.magFilter=tn);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==s.x||et.map.height!==s.y)&&et.map.setSize(s.x,s.y);let _t=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();nt.isPointLight!==!0&&et.updateMatrices(nt,M);let Nt=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:M.layers;for(let Wt=0;Wt<_t;Wt++){let At=et.getCamera(Wt);if(nt.isPointLight){let lt=et.camera,at=et.matrix,pt=nt.distance||lt.far;pt!==lt.far&&(lt.far=pt,lt.updateProjectionMatrix()),Oo.setFromMatrixPosition(nt.matrixWorld),lt.position.copy(Oo),Od.copy(lt.position),Od.add(zM[Wt]),lt.up.copy(GM[Wt]),lt.lookAt(Od),lt.updateMatrixWorld(),at.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Um.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(Um,lt.coordinateSystem,lt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)i.setRenderTarget(et.map,Wt),i.clear();else{Wt===0&&(i.setRenderTarget(et.map),i.clear());let lt=et.getViewport(Wt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),Z.viewport(a)}n=et.getFrustum(Wt),A(_,M,At,nt,Nt,this.type)}et.isPointLightShadow!==!0&&this.type===ma&&C(et,M),et.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(W,U,I)};function C(R,_){let M=t.update(S);x.defines.VSM_SAMPLES!==R.blurSamples&&(x.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,x.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new kn(s.x,s.y,{format:zs,type:hi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),x.uniforms.shadow_pass.value=R.map.depthTexture,x.uniforms.resolution.value.set(R.map.width,R.map.height),x.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,M,x,S,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,M,d,S,null)}function P(R,_,M,W){let U=null,I=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)U=I;else if(U=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Z=U.uuid,z=_.uuid,J=h[Z];J===void 0&&(J={},h[Z]=J);let ot=J[z];ot===void 0&&(ot=U.clone(),J[z]=ot,_.addEventListener("dispose",N)),U=ot}if(U.visible=_.visible,U.wireframe=_.wireframe,W===ma?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:v[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=M}return U}function A(R,_,M,W,U,I){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===ma)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let J=t.update(R),ot=R.material;if(Array.isArray(ot)){let nt=J.groups;for(let et=0,xt=nt.length;et<xt;et++){let ct=nt[et],_t=ot[ct.materialIndex];if(_t&&_t.visible){let Nt=P(R,_t,W,I);R.onBeforeShadow(i,R,_,M,J,Nt,ct),i.renderBufferDirect(M,null,J,Nt,R,ct),R.onAfterShadow(i,R,_,M,J,Nt,ct)}}}else if(ot.visible){let nt=P(R,ot,W,I);R.onBeforeShadow(i,R,_,M,J,nt,null),i.renderBufferDirect(M,null,J,nt,R,null),R.onAfterShadow(i,R,_,M,J,nt,null)}}let z=R.children;for(let J=0,ot=z.length;J<ot;J++)A(z[J],_,M,W,U,I)}function N(R){R.target.removeEventListener("dispose",N);for(let M in h){let W=h[M],U=R.target.uuid;U in W&&(W[U].dispose(),delete W[U])}}}function HM(i,t){function e(){let F=!1,ht=new $e,bt=null,Rt=new $e(0,0,0,0);return{setMask:function(Tt){bt!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),bt=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,Ft,le,St,_e){_e===!0&&(Tt*=St,Ft*=St,le*=St),ht.set(Tt,Ft,le,St),Rt.equals(ht)===!1&&(i.clearColor(Tt,Ft,le,St),Rt.copy(ht))},reset:function(){F=!1,bt=null,Rt.set(-1,0,0,0)}}}function n(){let F=!1,ht=!1,bt=null,Rt=null,Tt=null;return{setReversed:function(Ft){if(ht!==Ft){let le=t.get("EXT_clip_control");Ft?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ht=Ft;let St=Tt;Tt=null,this.setClear(St)}},getReversed:function(){return ht},setTest:function(Ft){Ft?vt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Ft){bt!==Ft&&!F&&(i.depthMask(Ft),bt=Ft)},setFunc:function(Ft){if(ht&&(Ft=am[Ft]),Rt!==Ft){switch(Ft){case Ql:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case na:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Ft}},setLocked:function(Ft){F=Ft},setClear:function(Ft){Tt!==Ft&&(Tt=Ft,ht&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){F=!1,bt=null,Rt=null,Tt=null,ht=!1}}}function s(){let F=!1,ht=null,bt=null,Rt=null,Tt=null,Ft=null,le=null,St=null,_e=null;return{setTest:function(te){F||(te?vt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(te){ht!==te&&!F&&(i.stencilMask(te),ht=te)},setFunc:function(te,Vt,oe){(bt!==te||Rt!==Vt||Tt!==oe)&&(i.stencilFunc(te,Vt,oe),bt=te,Rt=Vt,Tt=oe)},setOp:function(te,Vt,oe){(Ft!==te||le!==Vt||St!==oe)&&(i.stencilOp(te,Vt,oe),Ft=te,le=Vt,St=oe)},setLocked:function(te){F=te},setClear:function(te){_e!==te&&(i.clearStencil(te),_e=te)},reset:function(){F=!1,ht=null,bt=null,Rt=null,Tt=null,Ft=null,le=null,St=null,_e=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,p={},v={},x={},d=new WeakMap,m=[],S=null,u=!1,g=null,C=null,P=null,A=null,N=null,R=null,_=null,M=new Pe(0,0,0),W=0,U=!1,I=null,Z=null,z=null,J=null,ot=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,xt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),et=xt>=1):ct.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),et=xt>=2);let _t=null,Nt={},Wt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),lt=new $e().fromArray(Wt),at=new $e().fromArray(At);function pt(F,ht,bt,Rt){let Tt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(F,Ft),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<bt;le++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ht+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Ft}let Et={};Et[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(na),Te(!1),rn(ju),vt(i.CULL_FACE),be(_r);function vt(F){p[F]!==!0&&(i.enable(F),p[F]=!0)}function It(F){p[F]!==!1&&(i.disable(F),p[F]=!1)}function kt(F,ht){return F===i.FRAMEBUFFER?x[i.DRAW_FRAMEBUFFER]===ht&&x[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),x[i.DRAW_FRAMEBUFFER]=ht,x[i.READ_FRAMEBUFFER]=ht,!0):x[F]===ht?!1:(i.bindFramebuffer(F,ht),x[F]=ht,!0)}function Yt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),x[F]||null}function ve(F,ht){let bt=m,Rt=!1;if(F){bt=d.get(ht),bt===void 0&&(bt=[],d.set(ht,bt));let Tt=F.textures;if(bt.length!==Tt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,le=Tt.length;Ft<le;Ft++)bt[Ft]=i.COLOR_ATTACHMENT0+Ft;bt.length=Tt.length,Rt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(bt)}function ce(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let ae={[vr]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Ip]:i.FUNC_REVERSE_SUBTRACT};ae[Pp]=i.MIN,ae[Lp]=i.MAX;let De={[Dp]:i.ZERO,[Co]:i.ONE,[Np]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[kp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function be(F,ht,bt,Rt,Tt,Ft,le,St,_e,te){if(F===_r){u===!0&&(It(i.BLEND),u=!1);return}if(u===!1&&(vt(i.BLEND),u=!0),F!==zc){if(F!==g||te!==U){if((C!==vr||N!==vr)&&(i.blendEquation(i.FUNC_ADD),C=vr,N=vr),te)switch(F){case ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qu:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pe("WebGLState: Invalid blending: ",F);break}else switch(F){case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case td:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",F);break}P=null,A=null,R=null,_=null,M.set(0,0,0),W=0,g=F,U=te}return}Tt=Tt||ht,Ft=Ft||bt,le=le||Rt,(ht!==C||Tt!==N)&&(i.blendEquationSeparate(ae[ht],ae[Tt]),C=ht,N=Tt),(bt!==P||Rt!==A||Ft!==R||le!==_)&&(i.blendFuncSeparate(De[bt],De[Rt],De[Ft],De[le]),P=bt,A=Rt,R=Ft,_=le),(St.equals(M)===!1||_e!==W)&&(i.blendColor(St.r,St.g,St.b,_e),M.copy(St),W=_e),g=F,U=!1}function Be(F,ht){F.side===zn?It(i.CULL_FACE):vt(i.CULL_FACE);let bt=F.side===qn;ht&&(bt=!bt),Te(bt),F.blending===ga&&F.transparent===!1?be(_r):be(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Rt=F.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),an(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function rn(F){F!==Ap?(vt(i.CULL_FACE),F!==Z&&(F===ju?i.cullFace(i.BACK):F===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),Z=F}function Ve(F){F!==z&&(et&&i.lineWidth(F),z=F)}function an(F,ht,bt){F?(vt(i.POLYGON_OFFSET_FILL),(J!==ht||ot!==bt)&&(J=ht,ot=bt,a.getReversed()&&(ht=-ht,bt=-bt),i.polygonOffset(ht,bt))):It(i.POLYGON_OFFSET_FILL)}function vn(F){F?vt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function In(F){F===void 0&&(F=i.TEXTURE0+nt-1),_t!==F&&(i.activeTexture(F),_t=F)}function G(F,ht,bt){bt===void 0&&(_t===null?bt=i.TEXTURE0+nt-1:bt=_t);let Rt=Nt[bt];Rt===void 0&&(Rt={type:void 0,texture:void 0},Nt[bt]=Rt),(Rt.type!==F||Rt.texture!==ht)&&(_t!==bt&&(i.activeTexture(bt),_t=bt),i.bindTexture(F,ht||Et[F]),Rt.type=F,Rt.texture=ht)}function Vn(){let F=Nt[_t];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function un(){try{i.texSubImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function D(){try{i.texStorage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function j(){try{i.texImage2D(...arguments)}catch(F){pe("WebGLState:",F)}}function Mt(){try{i.texImage3D(...arguments)}catch(F){pe("WebGLState:",F)}}function mt(F){return v[F]!==void 0?v[F]:i.getParameter(F)}function Pt(F,ht){v[F]!==ht&&(i.pixelStorei(F,ht),v[F]=ht)}function Ut(F){lt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),lt.copy(F))}function ft(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function ut(F,ht){let bt=h.get(ht);bt===void 0&&(bt=new WeakMap,h.set(ht,bt));let Rt=bt.get(F);Rt===void 0&&(Rt=i.getUniformBlockIndex(ht,F.name),i.uniformBlockBinding(ht,Rt,Rt),bt.set(F,Rt))}function Ct(F,ht,bt){let Tt=h.get(ht).get(F);c[Tt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,bt),c[Tt]=bt)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},v={},_t=null,Nt={},x={},c={},d=new WeakMap,m=[],S=null,u=!1,g=null,C=null,P=null,A=null,N=null,R=null,_=null,M=new Pe(0,0,0),W=0,U=!1,I=null,Z=null,z=null,J=null,ot=null,lt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:It,bindFramebuffer:kt,getBoundFramebuffer:Yt,drawBuffers:ve,useProgram:ce,setBlending:be,setMaterial:Be,setFlipSided:Te,setCullFace:rn,setLineWidth:Ve,setPolygonOffset:an,setScissorTest:vn,activeTexture:In,bindTexture:G,unbindTexture:Vn,compressedTexImage2D:Fe,compressedTexImage3D:Oe,texImage2D:j,texImage3D:Mt,pixelStorei:Pt,getParameter:mt,updateUBOMapping:ut,uniformBlockBinding:Ct,texStorage2D:D,texStorage3D:w,texSubImage2D:Dt,texSubImage3D:un,compressedTexSubImage2D:ue,compressedTexSubImage3D:fe,scissor:Ut,viewport:ft,reset:Zt}}function WM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Jt,p=new WeakMap,v=new Set,x,d=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return u?new OffscreenCanvas(D,w):ro("canvas")}function C(D,w,j){let Mt=1,mt=fe(D);if((mt.width>j||mt.height>j)&&(Mt=j/Math.max(mt.width,mt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pt=Math.floor(Mt*mt.width),Ut=Math.floor(Mt*mt.height);x===void 0&&(x=g(Pt,Ut));let ft=w?g(Pt,Ut):x;return ft.width=Pt,ft.height=Ut,ft.getContext("2d").drawImage(D,0,0,Pt,Ut),he("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Pt+"x"+Ut+")."),ft}else return"data"in D&&he("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),D;return D}function P(D){return D.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function A(D){i.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(D,w,j,Mt,mt,Pt=!1){if(D!==null){if(i[D]!==void 0)return i[D];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ut;Mt&&(Ut=t.get("EXT_texture_norm16"),Ut||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=w;if(w===i.RED&&(j===i.FLOAT&&(ft=i.R32F),j===i.HALF_FLOAT&&(ft=i.R16F),j===i.UNSIGNED_BYTE&&(ft=i.R8),j===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.R16_EXT),j===i.SHORT&&Ut&&(ft=Ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ft=i.R8UI),j===i.UNSIGNED_SHORT&&(ft=i.R16UI),j===i.UNSIGNED_INT&&(ft=i.R32UI),j===i.BYTE&&(ft=i.R8I),j===i.SHORT&&(ft=i.R16I),j===i.INT&&(ft=i.R32I)),w===i.RG&&(j===i.FLOAT&&(ft=i.RG32F),j===i.HALF_FLOAT&&(ft=i.RG16F),j===i.UNSIGNED_BYTE&&(ft=i.RG8),j===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RG16_EXT),j===i.SHORT&&Ut&&(ft=Ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ft=i.RG8UI),j===i.UNSIGNED_SHORT&&(ft=i.RG16UI),j===i.UNSIGNED_INT&&(ft=i.RG32UI),j===i.BYTE&&(ft=i.RG8I),j===i.SHORT&&(ft=i.RG16I),j===i.INT&&(ft=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),j===i.UNSIGNED_INT&&(ft=i.RGB32UI),j===i.BYTE&&(ft=i.RGB8I),j===i.SHORT&&(ft=i.RGB16I),j===i.INT&&(ft=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),j===i.UNSIGNED_INT&&(ft=i.RGBA32UI),j===i.BYTE&&(ft=i.RGBA8I),j===i.SHORT&&(ft=i.RGBA16I),j===i.INT&&(ft=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGB16_EXT),j===i.SHORT&&Ut&&(ft=Ut.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),w===i.RGBA){let ut=Pt?io:Ie.getTransfer(mt);j===i.FLOAT&&(ft=i.RGBA32F),j===i.HALF_FLOAT&&(ft=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ft=ut===Ge?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGBA16_EXT),j===i.SHORT&&Ut&&(ft=Ut.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(D,w){let j;return D?w===null||w===Ui||w===yr?j=i.DEPTH24_STENCIL8:w===Ti?j=i.DEPTH32F_STENCIL8:w===_a&&(j=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===yr?j=i.DEPTH_COMPONENT24:w===Ti?j=i.DEPTH_COMPONENT32F:w===_a&&(j=i.DEPTH_COMPONENT16),j}function M(D,w){return P(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==Tn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function W(D){let w=new WeakRef(D);n.get(D).__ref=w,m.add(w),S.register(D,w,w)}function U(D){let w=n.get(D).__ref;w!==void 0&&(m.delete(w),S.unregister(w))}function I(D){z(D.target)}function Z(D){J(D.target)}function z(D){D.removeEventListener("dispose",I),U(D),nt(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&v.delete(D)}function J(D){D.removeEventListener("dispose",Z),U(D),xt(D)}function ot(){for(let D of m){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?J(w):z(w))}m.clear(),v.clear()}function nt(D){let w=n.get(D);if(w.__webglInit===void 0)return;let j=D.source,Mt=d.get(j);if(Mt){let mt=Mt[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&et(D),Object.keys(Mt).length===0&&d.delete(j)}n.remove(D)}function et(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let j=D.source,Mt=d.get(j);delete Mt[w.__cacheKey],a.memory.textures--}function xt(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=D.depthTexture;if(j&&j.renderTarget===D&&z(j),D.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(w.__webglFramebuffer[mt]))for(let Pt=0;Pt<w.__webglFramebuffer[mt].length;Pt++)i.deleteFramebuffer(w.__webglFramebuffer[mt][Pt]);else i.deleteFramebuffer(w.__webglFramebuffer[mt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[mt])}else{if(Array.isArray(w.__webglFramebuffer))for(let mt=0;mt<w.__webglFramebuffer.length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[mt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let mt=0;mt<w.__webglColorRenderbuffer.length;mt++)w.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[mt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Mt=D.textures;for(let mt=0,Pt=Mt.length;mt<Pt;mt++){let Ut=n.get(Mt[mt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(Mt[mt])}n.remove(D)}let ct=0;function _t(){ct=0}function Nt(){return ct}function Wt(D){ct=D}function At(){let D=ct;return D>=s.maxTextures&&he("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,D}function lt(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function at(D,w){let j=n.get(D);if(D.isVideoTexture&&un(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let Mt=D.image;if(Mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{be(j,D,w);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function pt(D,w){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){be(j,D,w);return}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function Et(D,w){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){be(j,D,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function vt(D,w){let j=n.get(D);if(D.version>0&&j.__version!==D.version){Be(j,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let It={[rc]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[ac]:i.MIRRORED_REPEAT},kt={[tn]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[dd]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[qp]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Yt={[Kp]:i.NEVER,[Sd]:i.ALWAYS,[jp]:i.LESS,[yd]:i.LEQUAL,[Qp]:i.EQUAL,[Md]:i.GEQUAL,[tm]:i.GREATER,[em]:i.NOTEQUAL};function ve(D,w){let j=w.magFilter,Mt=w.minFilter;if(w.type===Ti&&w.format!==Xi&&w.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((j!==tn||Mt!==tn&&Mt!==Gc)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=tn,Mt=Mt!==tn&&Mt!==Tn&&w.mipmaps.length>0?Gc:tn),i.texParameteri(D,i.TEXTURE_WRAP_S,It[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,It[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,It[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,kt[j]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,kt[Mt]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==dd&&w.minFilter!==_s||w.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(D,w){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",I),W(w));let Mt=w.source,mt=d.get(Mt);mt===void 0&&(mt={},d.set(Mt,mt));let Pt=lt(w);if(Pt!==D.__cacheKey){mt[Pt]===void 0&&(mt[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),mt[Pt].usedTimes++;let Ut=mt[D.__cacheKey];Ut!==void 0&&(mt[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&et(w)),D.__cacheKey=Pt,D.__webglTexture=mt[Pt].texture}return j}function ae(D,w,j){return Math.floor(Math.floor(D/j)/w)}function De(D,w,j,Mt){let Pt=D.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,Mt,w.data);else{Pt.sort((Zt,F)=>Zt.start-F.start);let Ut=0;for(let Zt=1;Zt<Pt.length;Zt++){let F=Pt[Ut],ht=Pt[Zt],bt=F.start+F.count,Rt=ae(ht.start,w.width,4),Tt=ae(F.start,w.width,4);ht.start<=bt+1&&Rt===Tt&&ae(ht.start+ht.count-1,w.width,4)===Rt?F.count=Math.max(F.count,ht.start+ht.count-F.start):(++Ut,Pt[Ut]=ht)}Pt.length=Ut+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Zt=0,F=Pt.length;Zt<F;Zt++){let ht=Pt[Zt],bt=Math.floor(ht.start/4),Rt=Math.ceil(ht.count/4),Tt=bt%w.width,Ft=Math.floor(bt/w.width),le=Rt,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Ft,le,St,j,Mt,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function be(D,w,j){let Mt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Mt=i.TEXTURE_3D);let mt=ce(D,w),Pt=w.source;e.bindTexture(Mt,D.__webglTexture,i.TEXTURE0+j);let Ut=n.get(Pt);if(Pt.version!==Ut.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let St=Ie.getPrimaries(Ie.workingColorSpace),_e=w.colorSpace===Fi?null:Ie.getPrimaries(w.colorSpace),te=w.colorSpace===Fi||St===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ut=C(w.image,!1,s.maxTextureSize);ut=ue(w,ut);let Ct=r.convert(w.format,w.colorSpace),Zt=r.convert(w.type),F=R(w.internalFormat,Ct,Zt,w.normalized,w.colorSpace,w.isVideoTexture);ve(Mt,w);let ht,bt=w.mipmaps,Rt=w.isVideoTexture!==!0,Tt=Ut.__version===void 0||mt===!0,Ft=Pt.dataReady,le=M(w,ut);if(w.isDepthTexture)F=_(w.format===Ji,w.type),Tt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,F,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,F,ut.width,ut.height,0,Ct,Zt,null));else if(w.isDataTexture)if(bt.length>0){Rt&&Tt&&e.texStorage2D(i.TEXTURE_2D,le,F,bt[0].width,bt[0].height);for(let St=0,_e=bt.length;St<_e;St++)ht=bt[St],Rt?Ft&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ht.width,ht.height,Ct,Zt,ht.data):e.texImage2D(i.TEXTURE_2D,St,F,ht.width,ht.height,0,Ct,Zt,ht.data);w.generateMipmaps=!1}else Rt?(Tt&&e.texStorage2D(i.TEXTURE_2D,le,F,ut.width,ut.height),Ft&&De(w,ut,Ct,Zt)):e.texImage2D(i.TEXTURE_2D,0,F,ut.width,ut.height,0,Ct,Zt,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Rt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,F,bt[0].width,bt[0].height,ut.depth);for(let St=0,_e=bt.length;St<_e;St++)if(ht=bt[St],w.format!==ui)if(Ct!==null)if(Rt){if(Ft)if(w.layerUpdates.size>0){let te=Id(ht.width,ht.height,w.format,w.type);for(let Vt of w.layerUpdates){let oe=ht.data.subarray(Vt*te/ht.data.BYTES_PER_ELEMENT,(Vt+1)*te/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Vt,ht.width,ht.height,1,Ct,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ht.width,ht.height,ut.depth,Ct,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,F,ht.width,ht.height,ut.depth,0,ht.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ht.width,ht.height,ut.depth,Ct,Zt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,F,ht.width,ht.height,ut.depth,0,Ct,Zt,ht.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Rt&&Tt&&e.texStorage2D(i.TEXTURE_2D,le,F,bt[0].width,bt[0].height);for(let St=0,_e=bt.length;St<_e;St++)ht=bt[St],w.format!==ui?Ct!==null?Rt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,St,F,ht.width,ht.height,0,ht.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Ft&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ht.width,ht.height,Ct,Zt,ht.data):e.texImage2D(i.TEXTURE_2D,St,F,ht.width,ht.height,0,Ct,Zt,ht.data)}else if(w.isDataArrayTexture)if(Rt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,F,ut.width,ut.height,ut.depth),Ft)if(w.layerUpdates.size>0){let St=Id(ut.width,ut.height,w.format,w.type);for(let _e of w.layerUpdates){let te=ut.data.subarray(_e*St/ut.data.BYTES_PER_ELEMENT,(_e+1)*St/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,ut.width,ut.height,1,Ct,Zt,te)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,Zt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ut.width,ut.height,ut.depth,0,Ct,Zt,ut.data);else if(w.isData3DTexture)Rt?(Tt&&e.texStorage3D(i.TEXTURE_3D,le,F,ut.width,ut.height,ut.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,Zt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,F,ut.width,ut.height,ut.depth,0,Ct,Zt,ut.data);else if(w.isFramebufferTexture){if(Tt)if(Rt)e.texStorage2D(i.TEXTURE_2D,le,F,ut.width,ut.height);else{let St=ut.width,_e=ut.height;for(let te=0;te<le;te++)e.texImage2D(i.TEXTURE_2D,te,F,St,_e,0,Ct,Zt,null),St>>=1,_e>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let St=i.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==St){St.appendChild(ut),v.add(w),St.onpaint=oe=>{let Me=oe.changedElements;for(let Zn of v)Me.includes(Zn.image)&&(Zn.needsUpdate=!0)},St.requestPaint();return}let _e;try{_e=St.getElementImageDefaultSize(ut)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;St.requestPaint();return}let te=Math.ceil(_e.width),Vt=Math.ceil(_e.height);if(te===0||Vt===0)return;(Tt||D.__width!==te||D.__height!==Vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,te,Vt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=te,D.__height=Vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:te,height:Vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Rt&&Tt){let St=fe(bt[0]);e.texStorage2D(i.TEXTURE_2D,le,F,St.width,St.height)}for(let St=0,_e=bt.length;St<_e;St++)ht=bt[St],Rt?Ft&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Ct,Zt,ht):e.texImage2D(i.TEXTURE_2D,St,F,Ct,Zt,ht);w.generateMipmaps=!1}else if(Rt){if(Tt){let St=fe(ut);e.texStorage2D(i.TEXTURE_2D,le,F,St.width,St.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Zt,ut)}else e.texImage2D(i.TEXTURE_2D,0,F,Ct,Zt,ut);P(w)&&w.mipmapsAutoUpdate===!0&&A(Mt),Ut.__version=Pt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Be(D,w,j){if(w.image.length!==6)return;let Mt=ce(D,w),mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);let Pt=n.get(mt);if(mt.version!==Pt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+j);let Ut=Ie.getPrimaries(Ie.workingColorSpace),ft=w.colorSpace===Fi?null:Ie.getPrimaries(w.colorSpace),ut=w.colorSpace===Fi||Ut===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,Zt=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Vt=0;Vt<6;Vt++)!Ct&&!Zt?F[Vt]=C(w.image[Vt],!0,s.maxCubemapSize):F[Vt]=Zt?w.image[Vt].image:w.image[Vt],F[Vt]=ue(w,F[Vt]);let ht=F[0],bt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),Tt=R(w.internalFormat,bt,Rt,w.normalized,w.colorSpace),Ft=w.isVideoTexture!==!0,le=Pt.__version===void 0||Mt===!0,St=mt.dataReady,_e=M(w,ht);ve(i.TEXTURE_CUBE_MAP,w);let te;if(w.isDepthTexture){if(Tt=_(w.format===Ji,w.type),le)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,ht.width,ht.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Tt,ht.width,ht.height,0,bt,Rt,null)}else if(Ct){Ft&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Tt,ht.width,ht.height);for(let Vt=0;Vt<6;Vt++){te=F[Vt].mipmaps;for(let oe=0;oe<te.length;oe++){let Me=te[oe];w.format!==ui?bt!==null?Ft?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe,0,0,Me.width,Me.height,bt,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe,Tt,Me.width,Me.height,0,Me.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe,0,0,Me.width,Me.height,bt,Rt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe,Tt,Me.width,Me.height,0,bt,Rt,Me.data)}}}else{if(te=w.mipmaps,Ft&&le){te.length>0&&_e++;let Vt=fe(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Tt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(Zt){Ft?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,F[Vt].width,F[Vt].height,bt,Rt,F[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Tt,F[Vt].width,F[Vt].height,0,bt,Rt,F[Vt].data);for(let oe=0;oe<te.length;oe++){let Zn=te[oe].image[Vt].image;Ft?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe+1,0,0,Zn.width,Zn.height,bt,Rt,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe+1,Tt,Zn.width,Zn.height,0,bt,Rt,Zn.data)}}else{Ft?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,bt,Rt,F[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Tt,bt,Rt,F[Vt]);for(let oe=0;oe<te.length;oe++){let Me=te[oe];Ft?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe+1,0,0,bt,Rt,Me.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,oe+1,Tt,bt,Rt,Me.image[Vt])}}}P(w)&&w.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Pt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Te(D,w,j,Mt,mt,Pt){let Ut=r.convert(j.format,j.colorSpace),ft=r.convert(j.type),ut=R(j.internalFormat,Ut,ft,j.normalized,j.colorSpace),Ct=n.get(w),Zt=n.get(j);if(Zt.__renderTarget=w,!Ct.__hasExternalTextures){let F=Math.max(1,w.width>>Pt),ht=Math.max(1,w.height>>Pt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Pt,ut,F,ht,w.depth,0,Ut,ft,null):e.texImage2D(mt,Pt,ut,F,ht,0,Ut,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,mt,Zt.__webglTexture,0,Oe(w)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,mt,Zt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(D,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let Mt=w.depthTexture,mt=Mt&&Mt.isDepthTexture?Mt.type:null,Pt=_(w.stencilBuffer,mt),Ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(w),Pt,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(w),Pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{let Mt=w.textures;for(let mt=0;mt<Mt.length;mt++){let Pt=Mt[mt],Ut=r.convert(Pt.format,Pt.colorSpace),ft=r.convert(Pt.type),ut=R(Pt.internalFormat,Ut,ft,Pt.normalized,Pt.colorSpace);Dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(w),ut,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(D,w,j){let Mt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(w.depthTexture);mt.__renderTarget=w;let Pt=Mt?w.depthTexture.image[0]:w.depthTexture.image;(!mt.__webglTexture||Pt.width!==w.width||Pt.height!==w.height)&&(Pt.width=w.width,Pt.height=w.height,w.depthTexture.needsUpdate=!0),Mt?vt(w.depthTexture,0):at(w.depthTexture,0);let Ut=mt.__webglTexture,ft=Oe(w),ut=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Ct=w.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xi)Dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,Ut,0);else if(w.depthTexture.format===Ji)Dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(D){let w=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let Mt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Mt){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Mt.removeEventListener("dispose",mt)};Mt.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=Mt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let Mt=0;Mt<6;Mt++)Ve(w.__webglFramebuffer[Mt],D,Mt);else D.texture.mipmaps.length>0?Ve(w.__webglFramebuffer[0],D,0):Ve(w.__webglFramebuffer,D,0);else if(j){w.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Mt]),w.__webglDepthbuffer[Mt]===void 0)w.__webglDepthbuffer[Mt]=i.createRenderbuffer(),rn(w.__webglDepthbuffer[Mt],D,!1);else{let mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=w.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rn(w.__webglDepthbuffer,D,!1);else{let mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(D,w,j){let Mt=n.get(D);w!==void 0&&Te(Mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&an(D)}function In(D){let w=D.texture,j=n.get(D),Mt=n.get(w);D.addEventListener("dispose",Z),W(D);let mt=D.textures,Pt=D.isWebGLCubeRenderTarget===!0,Ut=mt.length>1;if(Ut||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=w.version,a.memory.textures++),Pt){j.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps.length>0){j.__webglFramebuffer[ft]=[];for(let ut=0;ut<w.mipmaps.length;ut++)j.__webglFramebuffer[ft][ut]=i.createFramebuffer()}else j.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)j.__webglFramebuffer[ft]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ft=0,ut=mt.length;ft<ut;ft++){let Ct=n.get(mt[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Dt(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ft=0;ft<mt.length;ft++){let ut=mt[ft];j.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ft]);let Ct=r.convert(ut.format,ut.colorSpace),Zt=r.convert(ut.type),F=R(ut.internalFormat,Ct,Zt,ut.normalized,ut.colorSpace,D.isXRRenderTarget===!0),ht=Oe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,j.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ve(i.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)Te(j.__webglFramebuffer[ft][ut],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ut);else Te(j.__webglFramebuffer[ft],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);P(w)?A(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ft=0,ut=mt.length;ft<ut;ft++){let Ct=mt[ft],Zt=n.get(Ct),F=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Zt.__webglTexture),ve(F,Ct),Te(j.__webglFramebuffer,D,Ct,i.COLOR_ATTACHMENT0+ft,F,0),P(Ct)&&A(F)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Mt.__webglTexture),ve(ft,w),w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)Te(j.__webglFramebuffer[ut],D,w,i.COLOR_ATTACHMENT0,ft,ut);else Te(j.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,ft,0);P(w)?A(ft):w.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&an(D)}function G(D){let w=D.textures;for(let j=0,Mt=w.length;j<Mt;j++){let mt=w[j];if(P(mt)&&mt.mipmapsAutoUpdate===!0){let Pt=N(D),Ut=n.get(mt).__webglTexture;e.bindTexture(Pt,Ut),A(Pt),e.unbindTexture()}}}let Vn=[];function Fe(D){if(D.samples>0){if(Dt(D)===!1){let w=D.textures,j=D.width,Mt=D.height,mt=i.COLOR_BUFFER_BIT,Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),ft=w.length>1;if(ft)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let Zt=n.get(w[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,j,Mt,0,0,j,Mt,mt,i.NEAREST),c===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+Ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Vn.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let Zt=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Oe(D){return Math.min(s.maxSamples,D.samples)}function Dt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function un(D){let w=a.render.frame;p.get(D)!==w&&(p.set(D,w),D.update())}function ue(D,w){let j=D.colorSpace,Mt=D.format,mt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==ur&&j!==Fi&&(Ie.getTransfer(j)===Ge?(Mt!==ui||mt!==ci)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",j)),w}function fe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=At,this.resetTextureUnits=_t,this.getTextureUnits=Nt,this.setTextureUnits=Wt,this.setTexture2D=at,this.setTexture2DArray=pt,this.setTexture3D=Et,this.setTextureCube=vt,this.rebindTextures=vn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Dt,this.dispose=ot}function XM(i,t){function e(n,s=Fi){let r,a=Ie.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fd)return i.BYTE;if(n===pd)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===xd)return i.ALPHA;if(n===_d)return i.RGB;if(n===ui)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===ks)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===No)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===th||n===eh||n===nh||n===Uo||n===ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Qc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===th)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eh)return r.COMPRESSED_R11_EAC;if(n===nh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return r.COMPRESSED_RG11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ah)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ph)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_h||n===vh||n===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_h)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Sh||n===Fo||n===bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wi({vertexShader:$M,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ri(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$d=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,p=null,v=null,x=null,d=null,m=null,S=typeof XRWebGLBinding<"u",u=new Xd,g={},C=e.getContextAttributes(),P=null,A=null,N=[],R=[],_=new Jt,M=null,W=null,U=new $n;U.viewport=new $e;let I=new $n;I.viewport=new $e;let Z=[U,I],z=new Bc,J=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let at=N[lt];return at===void 0&&(at=new aa,N[lt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(lt){let at=N[lt];return at===void 0&&(at=new aa,N[lt]=at),at.getGripSpace()},this.getHand=function(lt){let at=N[lt];return at===void 0&&(at=new aa,N[lt]=at),at.getHandSpace()};function nt(lt){let at=R.indexOf(lt.inputSource);if(at===-1)return;let pt=N[at];pt!==void 0&&(pt.update(lt.inputSource,lt.frame,h||a),pt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function et(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",xt);for(let lt=0;lt<N.length;lt++){let at=R[lt];at!==null&&(R[lt]=null,N[lt].disconnect(at))}J=null,ot=null,u.reset();for(let lt in g)delete g[lt];if(t.setRenderTarget(P),d=null,x=null,v=null,s=null,A=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),W!==null){let lt=W.camera;lt.fov=W.fov,lt.zoom=W.zoom,lt.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(lt){h=lt},this.getBaseLayer=function(){return x!==null?x:d},this.getBinding=function(){return v===null&&S&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",et),s.addEventListener("inputsourceschange",xt),C.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Et=null,vt=null;C.depth&&(vt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=C.stencil?Ji:Xi,Et=C.stencil?yr:Ui);let It={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};v=this.getBinding(),x=v.createProjectionLayer(It),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),A=new kn(x.textureWidth,x.textureHeight,{format:ui,type:ci,depthTexture:new gs(x.textureWidth,x.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let pt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new kn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function xt(lt){for(let at=0;at<lt.removed.length;at++){let pt=lt.removed[at],Et=R.indexOf(pt);Et>=0&&(R[Et]=null,N[Et].disconnect(pt))}for(let at=0;at<lt.added.length;at++){let pt=lt.added[at],Et=R.indexOf(pt);if(Et===-1){for(let It=0;It<N.length;It++)if(It>=R.length){R.push(pt),Et=It;break}else if(R[It]===null){R[It]=pt,Et=It;break}if(Et===-1)break}let vt=N[Et];vt&&vt.connect(pt)}}function ct(lt,at){at===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(at.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let at=lt.near,pt=lt.far;u.texture!==null&&(u.depthNear>0&&(at=u.depthNear),u.depthFar>0&&(pt=u.depthFar)),z.near=I.near=U.near=at,z.far=I.far=U.far=pt,(J!==z.near||ot!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),J=z.near,ot=z.far),z.layers.mask=lt.layers.mask|6,U.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let Et=lt.parent,vt=z.cameras;ct(z,Et);for(let It=0;It<vt.length;It++)ct(vt[It],Et);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),W===null&&lt.isPerspectiveCamera&&(W={camera:lt,fov:lt.fov,zoom:lt.zoom}),_t(lt,z,Et)};function _t(lt,at,pt){pt===null?lt.matrix.copy(at.matrixWorld):(lt.matrix.copy(pt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(at.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(at.projectionMatrix),lt.projectionMatrixInverse.copy(at.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=lc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&d===null))return c},this.setFoveation=function(lt){c=lt,x!==null&&(x.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(z)},this.getCameraTexture=function(lt){return g[lt]};let Nt=null;function Wt(lt,at){if(p=at.getViewerPose(h||a),m=at,p!==null){let pt=p.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Et=!1;pt.length!==z.cameras.length&&(z.cameras.length=0,Et=!0);for(let Yt=0;Yt<pt.length;Yt++){let ve=pt[Yt],ce=null;if(d!==null)ce=d.getViewport(ve);else{let De=v.getViewSubImage(x,ve);ce=De.viewport,Yt===0&&(t.setRenderTargetTextures(A,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(A))}let ae=Z[Yt];ae===void 0&&(ae=new $n,ae.layers.enable(Yt),ae.viewport=new $e,Z[Yt]=ae),ae.matrix.fromArray(ve.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ce.x,ce.y,ce.width,ce.height),Yt===0&&(z.matrix.copy(ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Et===!0&&z.cameras.push(ae)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){v=n.getBinding();let Yt=v.getDepthInformation(pt[0]);Yt&&Yt.isValid&&Yt.texture&&u.init(Yt,s.renderState)}if(vt&&vt.includes("camera-access")&&S){t.state.unbindTexture(),v=n.getBinding();for(let Yt=0;Yt<pt.length;Yt++){let ve=pt[Yt].camera;if(ve){let ce=g[ve];ce||(ce=new mo,g[ve]=ce);let ae=v.getCameraImage(ve);ce.sourceTexture=ae}}}}for(let pt=0;pt<N.length;pt++){let Et=R[pt],vt=N[pt];Et!==null&&vt!==void 0&&vt.update(Et,at,h||a)}Nt&&Nt(lt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let At=new Fm;At.setAnimationLoop(Wt),this.setAnimationLoop=function(lt){Nt=lt},this.dispose=function(){}}},YM=new Qe,$m=new xe;$m.set(-1,0,0,0,1,0,0,0,1);function ZM(i,t){function e(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Ed(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,C,P,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),v(u,g)):g.isMeshPhongMaterial?(r(u,g),p(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),x(u,g),g.isMeshPhysicalMaterial&&d(u,g,A)):g.isMeshMatcapMaterial?(r(u,g),m(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),S(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?c(u,g,C,P):g.isSpriteMaterial?h(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,e(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===qn&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,e(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===qn&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,e(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,e(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let C=t.get(g),P=C.envMap,A=C.envMapRotation;P&&(u.envMap.value=P,u.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply($m),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function c(u,g,C,P){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*C,u.scale.value=P*.5,g.map&&(u.map.value=g.map,e(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function p(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function v(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function x(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function d(u,g,C){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=C.texture,u.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,g){g.matcap&&(u.matcap.value=g.matcap)}function S(u,g){let C=t.get(g).light;u.referencePosition.value.setFromMatrixPosition(C.matrixWorld),u.nearDistance.value=C.shadow.camera.near,u.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function JM(i,t,e,n){let s={},r={};function a(C,P){let A=P.program;n.uniformBlockBinding(C,A,s[C.id])}function o(C,P){let A=s[C.id];A===void 0&&(m(C),A=c(C),s[C.id]=A,C.addEventListener("dispose",u));let N=P.program;n.updateUBOMapping(C,N);let R=t.render.frame;r[C.id]!==R&&(h(C),r[C.id]=R)}function c(C){let P=i.createBuffer(),A=C.__size,N=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,A,N),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function h(C){let P=s[C.id],A=C.uniforms,N=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let R=0,_=A.length;R<_;R++){let M=A[R];if(Array.isArray(M))for(let W=0,U=M.length;W<U;W++)p(M[W],R,W,N);else p(M,R,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(C,P,A,N){if(x(C,P,A,N)===!0){let R=C.__offset,_=C.value;if(Array.isArray(_)){let M=0;for(let W=0;W<_.length;W++){let U=_[W],I=S(U,!0);v(U,C.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else v(_,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}function v(C,P,A){typeof C=="number"||typeof C=="boolean"?P[A]=C:C.isMatrix3?(P[A]=C.elements[0],P[A+1]=C.elements[1],P[A+2]=C.elements[2],P[A+3]=0,P[A+4]=C.elements[3],P[A+5]=C.elements[4],P[A+6]=C.elements[5],P[A+7]=0,P[A+8]=C.elements[6],P[A+9]=C.elements[7],P[A+10]=C.elements[8],P[A+11]=0):ArrayBuffer.isView(C)?P.set(C.subarray(0,P.length-A),A):C.toArray(P,A)}function x(C,P,A,N){let R=C.value,_=P+"_"+A;if(Array.isArray(R)){N[_]===void 0&&(N[_]=[]);let M=N[_],W=!1;for(let U=0;U<R.length;U++)d(R[U],M,U)===!0&&(W=!0);return W}return d(R,N,_)}function d(C,P,A){if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:ArrayBuffer.isView(C)?P[A]=C.slice():P[A]=C.clone(),!0;{let N=P[A];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return P[A]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(N.equals(C)===!1)return N.copy(C),!0}}return!1}function m(C){let P=C.uniforms,A=0,N=16;for(let _=0,M=P.length;_<M;_++){let W=Array.isArray(P[_])?P[_]:[P[_]];for(let U=0,I=W.length;U<I;U++){let Z=W[U],z=Array.isArray(Z.value)?Z.value:[Z.value],J=Array.isArray(P[_])||Array.isArray(Z.value),ot=A;for(let et=0,xt=z.length;et<xt;et++){let ct=z[et],_t=S(ct,J),Nt=A%N,Wt=Nt%_t.boundary,At=Nt+Wt;A+=Wt,At!==0&&N-At<_t.storage&&(A+=N-At),et===0&&(ot=A),A+=_t.storage}let nt=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new nt((A-ot)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=ot}}let R=A%N;return R>0&&(A+=N-R),C.__size=A,C.__cache={},this}function S(C,P){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=16,A.storage=48):C.isMatrix4?(A.boundary=16,A.storage=64):C.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(A.boundary=16,A.storage=C.byteLength):he("WebGLRenderer: Unsupported uniform value type.",C),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function u(C){let P=C.target;P.removeEventListener("dispose",u),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:a,update:o,dispose:g}}var KM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function jM(){return Ki===null&&(Ki=new fr(KM,16,16,zs,hi),Ki.name="DFG_LUT",Ki.minFilter=Tn,Ki.magFilter=Tn,Ki.wrapS=Hi,Ki.wrapT=Hi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Ih=class{constructor(t={}){let{canvas:e=im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:d=ci}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=d,u=new Set([qc,$c,Xc]),g=new Set([ci,Ui,_a,yr,Hc,Wc]),C=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,R=null,_=[],M=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,I=!1,Z=null,z=null,J=null,ot=null;this._outputColorSpace=si;let nt=0,et=0,xt=null,ct=-1,_t=null,Nt=new $e,Wt=new $e,At=null,lt=new Pe(0),at=0,pt=e.width,Et=e.height,vt=1,It=null,kt=null,Yt=new $e(0,0,pt,Et),ve=new $e(0,0,pt,Et),ce=!1,ae=new pr,De=new dc,be=!1,Be=!1,Te=new Qe,rn=new X,Ve=new $e,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function In(){return xt===null?vt:1}let G=n;function Vn(T,k){return e.getContext(T,k)}let Fe,Oe,Dt,un,ue,fe,D,w,j,Mt,mt,Pt,Ut,ft,ut,Ct,Zt,F,ht,bt,Rt,Tt,Ft;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),G===null){let k="webgl2";if(G=Vn(k,T),G===null)throw Vn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(T){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),pe("WebGLRenderer: "+T.message),T}function le(){Fe=new cy(G),Fe.init(),Rt=new XM(G,Fe),Oe=new jv(G,Fe,t,Rt),Dt=new HM(G,Fe),Oe.reversedDepthBuffer&&x&&Dt.buffers.depth.setReversed(!0),z=G.createFramebuffer(),J=G.createFramebuffer(),ot=G.createFramebuffer(),un=new dy(G),ue=new RM,fe=new WM(G,Fe,Dt,ue,Oe,Rt,un),D=new ly(U),w=new ux(G),Tt=new Jv(G,w),j=new hy(G,w,un,Tt),Mt=new py(G,j,w,Tt,un),F=new fy(G,Oe,fe),ut=new Qv(ue),mt=new CM(U,D,Fe,Oe,Tt,ut),Pt=new ZM(U,ue),Ut=new PM,ft=new OM(Fe),Zt=new Zv(U,D,Dt,Mt,m,c),Ct=new VM(U,Mt,Oe),Ft=new JM(G,un,Oe,Dt),ht=new Kv(G,Fe,un),bt=new uy(G,Fe,un),un.programs=mt.programs,U.capabilities=Oe,U.extensions=Fe,U.properties=ue,U.renderLists=Ut,U.shadowMap=Ct,U.state=Dt,U.info=un}S!==ci&&(W=new gy(S,e.width,e.height,o,s,r));let St=new $d(U,G);this.xr=St,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(T){T===void 0||T===vt||(vt=T,this.setSize(pt,Et,!1))},this.getSize=function(T){return T.set(pt,Et)},this.setSize=function(T,k,it=!0){if(St.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=T,Et=k,e.width=Math.floor(T*vt),e.height=Math.floor(k*vt),it===!0&&(e.style.width=T+"px",e.style.height=k+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(pt*vt,Et*vt).floor()},this.setDrawingBufferSize=function(T,k,it){pt=T,Et=k,vt=it,e.width=Math.floor(T*it),e.height=Math.floor(k*it),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(S===ci){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Nt)},this.getViewport=function(T){return T.copy(Yt)},this.setViewport=function(T,k,it,K){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,k,it,K),Dt.viewport(Nt.copy(Yt).multiplyScalar(In()).round())},this.getScissor=function(T){return T.copy(ve)},this.setScissor=function(T,k,it,K){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,k,it,K),Dt.scissor(Wt.copy(ve).multiplyScalar(In()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){Dt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){It=T},this.setTransparentSort=function(T){kt=T},this.getClearColor=function(T){return T.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,it=!0){let K=0;if(T){let tt=!1;if(xt!==null){let Ot=xt.texture.format;tt=u.has(Ot)}if(tt){let Ot=xt.texture.type,Kt=g.has(Ot),Lt=Zt.getClearColor(),Xt=Zt.getClearAlpha(),se=Lt.r,ne=Lt.g,ge=Lt.b;Kt?(C[0]=se,C[1]=ne,C[2]=ge,C[3]=Xt,G.clearBufferuiv(G.COLOR,0,C)):(P[0]=se,P[1]=ne,P[2]=ge,P[3]=Xt,G.clearBufferiv(G.COLOR,0,P))}else K|=G.COLOR_BUFFER_BIT}k&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),Z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),W!==null&&W.dispose(),Zt.dispose(),Ut.dispose(),ft.dispose(),fe.dispose(),ue.dispose(),D.dispose(),Mt.dispose(),j.dispose(),Tt.dispose(),Ft.dispose(),mt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ea),St.removeEventListener("sessionend",pi),yn.stop()};function _e(T){T.preventDefault(),wd("WebGLRenderer: Context Lost."),I=!0}function te(){wd("WebGLRenderer: Context Restored."),I=!1;let T=un.autoReset,k=Ct.enabled,it=Ct.autoUpdate,K=Ct.needsUpdate,tt=Ct.type;le(),un.autoReset=T,Ct.enabled=k,Ct.autoUpdate=it,Ct.needsUpdate=K,Ct.type=tt}function Vt(T){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let k=T.target;k.removeEventListener("dispose",oe),Me(k)}function Me(T){Zn(T),ue.remove(T)}function Zn(T){let k=ue.get(T).programs;k!==void 0&&(k.forEach(function(it){mt.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,it,K,tt,Ot){k===null&&(k=an);let Kt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Lt=qo(T,k,it,K,tt);Dt.setMaterial(K,Kt);let Xt=it.index,se=1;if(K.wireframe===!0){if(Xt=j.getWireframeAttribute(it),Xt===void 0)return;se=2}let ne=it.drawRange,ge=it.attributes.position,Bt=ne.start*se,de=(ne.start+ne.count)*se;Ot!==null&&(Bt=Math.max(Bt,Ot.start*se),de=Math.min(de,(Ot.start+Ot.count)*se)),Xt!==null?(Bt=Math.max(Bt,0),de=Math.min(de,Xt.count)):ge!=null&&(Bt=Math.max(Bt,0),de=Math.min(de,ge.count));let Xe=de-Bt;if(Xe<0||Xe===1/0)return;Tt.setup(tt,K,Lt,it,Xt);let He,Ee=ht;if(Xt!==null&&(He=w.get(Xt),Ee=bt,Ee.setIndex(He)),tt.isMesh)K.wireframe===!0?(Dt.setLineWidth(K.wireframeLinewidth*In()),Ee.setMode(G.LINES)):Ee.setMode(G.TRIANGLES);else if(tt.isLine){let Mn=K.linewidth;Mn===void 0&&(Mn=1),Dt.setLineWidth(Mn*In()),tt.isLineSegments?Ee.setMode(G.LINES):tt.isLineLoop?Ee.setMode(G.LINE_LOOP):Ee.setMode(G.LINE_STRIP)}else tt.isPoints?Ee.setMode(G.POINTS):tt.isSprite&&Ee.setMode(G.TRIANGLES);if(tt.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ee.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Mn=tt._multiDrawStarts,jt=tt._multiDrawCounts,Cn=tt._multiDrawCount,Re=Xt?w.get(Xt).bytesPerElement:1,Qn=ue.get(K).currentProgram.getUniforms();for(let dn=0;dn<Cn;dn++)Qn.setValue(G,"_gl_DrawID",dn),Ee.render(Mn[dn]/Re,jt[dn])}else if(tt.isInstancedMesh)Ee.renderInstances(Bt,Xe,tt.count);else if(it.isInstancedBufferGeometry){let Mn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,jt=Math.min(it.instanceCount,Mn);Ee.renderInstances(Bt,Xe,jt)}else Ee.render(Bt,Xe)};function Aa(T,k,it,K){Z!==null&&T.isNodeMaterial&&Z.setObject(K,T),be===!0&&ut.setState(T,it,!1),T.transparent===!0&&T.side===zn&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,ys(T,k,K),T.side=Os,T.needsUpdate=!0,ys(T,k,K),T.side=zn):ys(T,k,K)}this.compile=function(T,k,it=null){it===null&&(it=T),Z!==null&&Z.renderStart(T,k,it),R=ft.get(it),R.init(k),M.push(R),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(R.pushLight(tt),tt.castShadow&&R.pushShadow(tt))}),T!==it&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(R.pushLight(tt),tt.castShadow&&R.pushShadow(tt))}),R.setupLights(),Z!==null&&Z.updateLights(R.state.lightsArray),Be=this.localClippingEnabled,be=ut.init(this.clippingPlanes,Be),be===!0&&ut.setGlobalState(this.clippingPlanes,k),Z!==null&&Ct.render(R.state.shadowsArray,it,k);let K=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ot=tt.material;if(Ot)if(Array.isArray(Ot))for(let Kt=0;Kt<Ot.length;Kt++){let Lt=Ot[Kt];Aa(Lt,it,k,tt),K.add(Lt)}else Aa(Ot,it,k,tt),K.add(Ot)}),R=M.pop(),Z!==null&&Z.renderEnd(),K},this.compileAsync=function(T,k,it=null){let K=this.compile(T,k,it);return new Promise(tt=>{function Ot(){if(K.forEach(function(Kt){let Xt=ue.get(Kt).currentProgram;(Xt===void 0||Xt.isReady())&&K.delete(Kt)}),K.size===0){tt(T);return}setTimeout(Ot,10)}Fe.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let me=null;function Ho(T){me&&me(T)}function Ea(){yn.stop()}function pi(){yn.start()}let yn=new Fm;yn.setAnimationLoop(Ho),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(T){me=T,St.setAnimationLoop(T),T===null?yn.stop():yn.start()},St.addEventListener("sessionstart",Ea),St.addEventListener("sessionend",pi),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;Z!==null&&Z.renderStart(T,k);let it=St.enabled===!0&&St.isPresenting===!0,K=W!==null&&(xt===null||it)&&W.begin(U,xt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(k),k=St.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,k,xt),R=ft.get(T,M.length),R.init(k),R.state.textureUnits=fe.getTextureUnits(),M.push(R),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?De.setFromArrayCamera(k):ae.setFromProjectionMatrix(Te,Si,k.reversedDepth),Be=this.localClippingEnabled,be=ut.init(this.clippingPlanes,Be),N=Ut.get(T,_.length),N.init(),_.push(N),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Kt=U.xr.getDepthSensingMesh();Kt!==null&&Hs(Kt,k,-1/0,U.sortObjects)}Hs(T,k,0,U.sortObjects),N.finish(),Z!==null&&Z.updateLights(R.state.lightsArray),U.sortObjects===!0&&N.sort(It,kt),vn=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,vn&&Zt.addToRenderList(N,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&ut.beginShadows();let tt=R.state.shadowsArray;if(Ct.render(tt,T,k),be===!0&&ut.endShadows(),(K&&W.hasRenderPass())===!1){let Kt=N.opaque,Lt=N.transmissive;if(R.setupLights(),k.isArrayCamera){let Xt=k.cameras;if(Lt.length>0)for(let se=0,ne=Xt.length;se<ne;se++){let ge=Xt[se];Xs(Kt,Lt,T,ge)}vn&&Zt.render(T);for(let se=0,ne=Xt.length;se<ne;se++){let ge=Xt[se];Ws(N,T,ge,ge.viewport)}}else Lt.length>0&&Xs(Kt,Lt,T,k),vn&&Zt.render(T),Ws(N,T,k)}xt!==null&&et===0&&(fe.updateMultisampleRenderTarget(xt),fe.updateRenderTargetMipmap(xt)),K&&W.end(U),T.isScene===!0&&T.onAfterRender(U,T,k),Tt.resetDefaultState(),ct=-1,_t=null,M.pop(),M.length>0?(R=M[M.length-1],fe.setTextureUnits(R.state.textureUnits),be===!0&&ut.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?N=_[_.length-1]:N=null,Z!==null&&Z.renderEnd()};function Hs(T,k,it,K){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Kt=k.isArrayCamera?De:ae;if(!T.frustumCulled||T.intersectsFrustum(Kt)){K&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let Lt=Mt.update(T),Xt=T.material;Xt.visible&&N.push(T,Lt,Xt,it,Ve.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Kt=k.isArrayCamera?De:ae;if(!T.frustumCulled||T.intersectsFrustum(Kt)){let Lt=Mt.update(T),Xt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ve.copy(Lt.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Xt)){let se=Lt.groups;for(let ne=0,ge=se.length;ne<ge;ne++){let Bt=se[ne],de=Xt[Bt.materialIndex];de&&de.visible&&N.push(T,Lt,de,it,Ve.z,Bt,k)}}else Xt.visible&&N.push(T,Lt,Xt,it,Ve.z,null,k)}}}let Ot=T.children;for(let Kt=0,Lt=Ot.length;Kt<Lt;Kt++)Hs(Ot[Kt],k,it,K)}function Ws(T,k,it,K){let{opaque:tt,transmissive:Ot,transparent:Kt}=T;R.setupLightsView(it),be===!0&&ut.setGlobalState(U.clippingPlanes,it),K&&Dt.viewport(Nt.copy(K)),tt.length>0&&vs(tt,k,it),Ot.length>0&&vs(Ot,k,it),Kt.length>0&&vs(Kt,k,it),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Xs(T,k,it,K){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[K.id]===void 0){let Bt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[K.id]=new kn(1,1,{generateMipmaps:!0,type:Bt?hi:ci,minFilter:_s,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Ot=R.state.transmissionRenderTarget[K.id],Kt=K.viewport||Nt;Ot.setSize(Kt.z*U.transmissionResolutionScale,Kt.w*U.transmissionResolutionScale);let Lt=U.getRenderTarget(),Xt=U.getActiveCubeFace(),se=U.getActiveMipmapLevel();U.setRenderTarget(Ot),U.getClearColor(lt),at=U.getClearAlpha(),at<1&&U.setClearColor(16777215,.5),U.clear(),vn&&Zt.render(it);let ne=U.toneMapping;U.toneMapping=Zi;let ge=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),R.setupLightsView(K),be===!0&&ut.setGlobalState(U.clippingPlanes,K),vs(T,it,K),fe.updateMultisampleRenderTarget(Ot),fe.updateRenderTargetMipmap(Ot),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let de=0,Xe=k.length;de<Xe;de++){let He=k[de],{object:Ee,geometry:Mn,material:jt,group:Cn}=He;if(jt.side===zn&&Ee.layers.test(K.layers)){let Re=jt.side;jt.side=qn,jt.needsUpdate=!0,Wo(Ee,it,K,Mn,jt,Cn),jt.side=Re,jt.needsUpdate=!0,Bt=!0}}Bt===!0&&(fe.updateMultisampleRenderTarget(Ot),fe.updateRenderTargetMipmap(Ot))}U.setRenderTarget(Lt,Xt,se),U.setClearColor(lt,at),ge!==void 0&&(K.viewport=ge),U.toneMapping=ne}function vs(T,k,it){let K=k.isScene===!0?k.overrideMaterial:null;for(let tt=0,Ot=T.length;tt<Ot;tt++){let Kt=T[tt],{object:Lt,geometry:Xt,group:se}=Kt,ne=Kt.material;ne.allowOverride===!0&&K!==null&&(ne=K),Lt.layers.test(it.layers)&&Wo(Lt,k,it,Xt,ne,se)}}function Wo(T,k,it,K,tt,Ot){Z!==null&&tt.isNodeMaterial&&Z.setObject(T,tt),T.onBeforeRender(U,k,it,K,tt,Ot),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(U,k,it,K,T,Ot),tt.transparent===!0&&tt.side===zn&&tt.forceSinglePass===!1?(tt.side=qn,tt.needsUpdate=!0,U.renderBufferDirect(it,k,K,tt,T,Ot),tt.side=Os,tt.needsUpdate=!0,U.renderBufferDirect(it,k,K,tt,T,Ot),tt.side=zn):U.renderBufferDirect(it,k,K,tt,T,Ot),T.onAfterRender(U,k,it,K,tt,Ot)}function Tr(T){let k=0;for(let it of T)it.texture!==null&&k++;return k}function ys(T,k,it){k.isScene!==!0&&(k=an);let K=ue.get(T),tt=R.state.lights,Ot=R.state.shadowsArray,Kt=tt.state.version,Lt=mt.getParameters(T,tt.state,Ot,k,it,R.state.lightProbeGridArray),Xt=mt.getProgramCacheKey(Lt),se=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let ne=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=D.get(T.envMap||K.environment,ne),K.envMapRotation=K.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,se===void 0&&(T.addEventListener("dispose",oe),se=new Map,K.programs=se,K.programVariants=new Map);let ge=se.get(Xt);if(ge!==void 0){if(K.currentProgram===ge&&K.lightsStateVersion===Kt)return $o(T,Lt),ge}else Lt.uniforms=mt.getUniforms(T),Z!==null&&T.isNodeMaterial&&Z.build(T,it,Lt),T.onBeforeCompile(Lt,U),ge=mt.acquireProgram(Lt,Xt),se.set(Xt,ge),K.uniforms=Lt.uniforms;let Bt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=ut.uniform),$o(T,Lt),K.needsLights=Zo(T),K.lightsStateVersion=Kt,K.needsLights&&(Bt.ambientLightColor.value=tt.state.ambient,Bt.sunLights.value=tt.state.sun,Bt.sunLightShadows.value=tt.state.sunShadow,Bt.directionalLights.value=tt.state.directional,Bt.directionalLightShadows.value=tt.state.directionalShadow,Bt.spotLights.value=tt.state.spot,Bt.spotLightShadows.value=tt.state.spotShadow,Bt.rectAreaLights.value=tt.state.rectArea,Bt.ltc_1.value=tt.state.rectAreaLTC1,Bt.ltc_2.value=tt.state.rectAreaLTC2,Bt.pointLights.value=tt.state.point,Bt.pointLightShadows.value=tt.state.pointShadow,Bt.hemisphereLights.value=tt.state.hemi,Bt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Bt.sunShadowCascade.value=tt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=tt.state.spotLightMatrix,Bt.spotLightMap.value=tt.state.spotLightMap,Bt.pointShadowMatrix.value=tt.state.pointShadowMatrix),K.numLightProbeGrids=Tr(R.state.lightProbeGridArray),K.currentProgram=ge,K.uniformsList=null,ge}function Xo(T,k,it,K,tt){let Ot=ue.get(T),Kt=Ot.currentProgram.id+","+K+","+tt,Lt=Ot.programVariants.get(Kt);return Lt===void 0?(Lt=ys(T,k,it),Ot.programVariants.set(Kt,Lt)):(Ot.currentProgram=Lt,Ot.uniformsList=null,Ot.outputColorSpace=K,Ot.toneMapping=tt),Lt}function Ar(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ma.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function $o(T,k){let it=ue.get(T);it.outputColorSpace=k.outputColorSpace,it.batching=k.batching,it.batchingColor=k.batchingColor,it.instancing=k.instancing,it.instancingColor=k.instancingColor,it.instancingMorph=k.instancingMorph,it.skinning=k.skinning,it.morphTargets=k.morphTargets,it.morphNormals=k.morphNormals,it.morphColors=k.morphColors,it.morphTargetsCount=k.morphTargetsCount,it.numClippingPlanes=k.numClippingPlanes,it.numIntersection=k.numClipIntersection,it.vertexAlphas=k.vertexAlphas,it.vertexTangents=k.vertexTangents,it.toneMapping=k.toneMapping}function qo(T,k,it,K,tt){k.isScene!==!0&&(k=an),fe.resetTextureUnits();let Ot=k.fog,Kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Lt=xt===null?U.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ie.workingColorSpace,Xt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,se=D.get(K.envMap||Kt,Xt),ne=K.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ge=!!it.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Bt=!!it.morphAttributes.position,de=!!it.morphAttributes.normal,Xe=!!it.morphAttributes.color,He=Zi;K.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(He=U.toneMapping);let Ee=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Mn=Ee!==void 0?Ee.length:0,jt=ue.get(K),Cn=R.state.lights;if(be===!0&&(Be===!0||T!==_t)){let ye=T===_t&&K.id===ct;ut.setState(K,T,ye)}let Re=!1,Qn=!1;K.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Cn.state.version||tt.isBatchedMesh&&jt.batching===!1||!tt.isBatchedMesh&&jt.batching===!0||tt.isBatchedMesh&&jt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&jt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&jt.instancing===!1||!tt.isInstancedMesh&&jt.instancing===!0||tt.isSkinnedMesh&&jt.skinning===!1||!tt.isSkinnedMesh&&jt.skinning===!0||tt.isInstancedMesh&&jt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&jt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&jt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&jt.instancingMorph===!1&&tt.morphTexture!==null||jt.envMap!==se||K.fog===!0&&jt.fog!==Ot||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ut.numPlanes||jt.numIntersection!==ut.numIntersection)||jt.vertexAlphas!==ne||jt.vertexTangents!==ge||jt.morphTargets!==Bt||jt.morphNormals!==de||jt.morphColors!==Xe||jt.morphTargetsCount!==Mn||jt.numLightProbeGrids!==Tr(R.state.lightProbeGridArray)?Re=!0:(jt.outputColorSpace!==Lt||jt.toneMapping!==He)&&(Qn=!0):(Re=!0,jt.__version=K.version);let dn=jt.currentProgram;(Re===!0||Qn===!0)&&(dn=Qn===!0?Xo(K,k,tt,Lt,He):ys(K,k,tt),Z&&K.isNodeMaterial&&Z.onUpdateProgram(K,dn,jt));let Pn=!1,Ai=!1,es=!1,Gt=dn.getUniforms(),Ae=jt.uniforms;if(Dt.useProgram(dn.program)&&(Pn=!0,Ai=!0,es=!0),K.id!==ct&&(ct=K.id,Ai=!0),Pn||_t!==T){Dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Gt.setValue(G,"projectionMatrix",T.projectionMatrix),Gt.setValue(G,"viewMatrix",T.matrixWorldInverse);let on=Gt.map.cameraPosition;on!==void 0&&on.setValue(G,rn.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&Gt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Gt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),_t!==T&&(_t=T,Ai=!0,es=!0)}if(jt.needsLights&&(Cn.state.sunShadowMap.length>0&&Gt.setValue(G,"sunShadowMap",Cn.state.sunShadowMap,fe),Cn.state.directionalShadowMap.length>0&&Gt.setValue(G,"directionalShadowMap",Cn.state.directionalShadowMap,fe),Cn.state.spotShadowMap.length>0&&Gt.setValue(G,"spotShadowMap",Cn.state.spotShadowMap,fe),Cn.state.pointShadowMap.length>0&&Gt.setValue(G,"pointShadowMap",Cn.state.pointShadowMap,fe)),tt.isSkinnedMesh){Gt.setOptional(G,tt,"bindMatrix"),Gt.setOptional(G,tt,"bindMatrixInverse");let ye=tt.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),Gt.setValue(G,"boneTexture",ye.boneTexture,fe))}tt.isBatchedMesh&&(Gt.setOptional(G,tt,"batchingTexture"),Gt.setValue(G,"batchingTexture",tt._matricesTexture,fe),Gt.setOptional(G,tt,"batchingIdTexture"),Gt.setValue(G,"batchingIdTexture",tt._indirectTexture,fe),Gt.setOptional(G,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Gt.setValue(G,"batchingColorTexture",tt._colorsTexture,fe));let Qt=it.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&F.update(tt,it,dn),(Ai||jt.receiveShadow!==tt.receiveShadow)&&(jt.receiveShadow=tt.receiveShadow,Gt.setValue(G,"receiveShadow",tt.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(Ae.envMapIntensity.value=k.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=jM()),Ai){if(Gt.setValue(G,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&Yo(Ae,es),Ot&&K.fog===!0&&Pt.refreshFogUniforms(Ae,Ot),Pt.refreshMaterialUniforms(Ae,K,vt,Et,R.state.transmissionRenderTarget[T.id]),jt.needsLights&&jt.numLightProbeGrids>0){let ye=A,on=0;for(let mi of R.state.lightProbeGridArray)mi.texture!==null&&(ye.textures[on]=mi.texture,ye.min[on]=mi.boundingBox.min,ye.max[on]=mi.boundingBox.max,ye.resolution[on]=mi.resolution,ye.intensity[on]=mi.intensity,on++);for(let mi in ye)ye[mi].length=on;Ae.probesSH.value=ye.textures,Ae.probesMin.value=ye.min,Ae.probesMax.value=ye.max,Ae.probesResolution.value=ye.resolution,Ae.probesIntensity.value=ye.intensity}Ma.upload(G,Ar(jt),Ae,fe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ma.upload(G,Ar(jt),Ae,fe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Gt.setValue(G,"center",tt.center),Gt.setValue(G,"modelViewMatrix",tt.modelViewMatrix),Gt.setValue(G,"normalMatrix",tt.normalMatrix),Gt.setValue(G,"modelMatrix",tt.matrixWorld),K.uniformsGroups!==void 0){let ye=K.uniformsGroups;for(let on=0,mi=ye.length;on<mi;on++){let Er=ye[on];Ft.update(Er,dn),Ft.bind(Er,dn)}}return dn}function Yo(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Zo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(T,k,it){let K=ue.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=k,ue.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:it,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let it=ue.get(T);it.__webglFramebuffer=k,it.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,it=0){xt=T,nt=k,et=it;let K=null,tt=!1,Ot=!1;if(T){let Lt=ue.get(T);if(Lt.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(G.FRAMEBUFFER,Lt.__webglFramebuffer),Nt.copy(T.viewport),Wt.copy(T.scissor),At=T.scissorTest,Dt.viewport(Nt),Dt.scissor(Wt),Dt.setScissorTest(At),ct=-1;return}else if(Lt.__webglFramebuffer===void 0)fe.setupRenderTarget(T);else if(Lt.__hasExternalTextures)fe.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(Lt.__boundDepthTexture!==ne){if(ne!==null&&ue.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let se=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(se[k])?K=se[k][it]:K=se[k],tt=!0):T.samples>0&&fe.useMultisampledRTT(T)===!1?K=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(se)?K=se[it]:K=se,Nt.copy(T.viewport),Wt.copy(T.scissor),At=T.scissorTest}else Nt.copy(Yt).multiplyScalar(vt).round(),Wt.copy(ve).multiplyScalar(vt).round(),At=ce;if(it!==0&&(K=z),Dt.bindFramebuffer(G.FRAMEBUFFER,K)&&Dt.drawBuffers(T,K),Dt.viewport(Nt),Dt.scissor(Wt),Dt.setScissorTest(At),tt){let Lt=ue.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Lt.__webglTexture,it)}else if(Ot){let Lt=k;for(let Xt=0;Xt<T.textures.length;Xt++){let se=ue.get(T.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,se.__webglTexture,it,Lt)}}else if(T!==null&&it!==0){let Lt=ue.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Lt.__webglTexture,it)}ct=-1};function Ca(T){let k=ue.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Oe.textureFormatReadable(T.format),k.__typeReadable=Oe.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,it,K,tt,Ot,Kt,Lt=0){if(!(T&&T.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let se=Dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);try{let ne=T.textures[Lt],ge=ne.format,Bt=ne.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Lt);let de=Ca(ne);if(de.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-K&&it>=0&&it<=T.height-tt&&G.readPixels(k,it,K,tt,Rt.convert(ge),Rt.convert(Bt),Ot)}finally{Dt.bindFramebuffer(G.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(T,k,it,K,tt,Ot,Kt,Lt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(k>=0&&k<=T.width-K&&it>=0&&it<=T.height-tt){let se=Dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let ne=T.textures[Lt],ge=ne.format,Bt=ne.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Lt);let de=Ca(ne);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Xe),G.bufferData(G.PIXEL_PACK_BUFFER,Ot.byteLength,G.STREAM_READ),G.readPixels(k,it,K,tt,Rt.convert(ge),Rt.convert(Bt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Dt.bindFramebuffer(G.READ_FRAMEBUFFER,se);let He=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await rm(G,He,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Xe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ot),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Xe),G.deleteSync(He),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,it=0){let K=Math.pow(2,-it),tt=Math.floor(T.image.width*K),Ot=Math.floor(T.image.height*K),Kt=k!==null?k.x:0,Lt=k!==null?k.y:0;fe.setTexture2D(T,0),Dt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,Kt,Lt,tt,Ot),Dt.unbindTexture()},this.copyTextureToTexture=function(T,k,it=null,K=null,tt=0,Ot=0){let Kt,Lt,Xt,se,ne,ge,Bt,de,Xe,He=T.isCompressedTexture?T.mipmaps[Ot]:T.image;if(it!==null)Kt=it.max.x-it.min.x,Lt=it.max.y-it.min.y,Xt=it.isBox3?it.max.z-it.min.z:1,se=it.min.x,ne=it.min.y,ge=it.isBox3?it.min.z:0;else{let Gt=Math.pow(2,-tt);Kt=Math.floor(T.width*Gt),Lt=Math.floor(T.height*Gt),T.isDataArrayTexture?Xt=He.depth:T.isData3DTexture?Xt=Math.floor(He.depth*Gt):Xt=1,se=0,ne=0,ge=0}K!==null?(Bt=K.x,de=K.y,Xe=K.z):(Bt=0,de=0,Xe=0);let Ee=Rt.convert(k.format),Mn=Rt.convert(k.type),jt;k.isData3DTexture?(fe.setTexture3D(k,0),jt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(fe.setTexture2DArray(k,0),jt=G.TEXTURE_2D_ARRAY):(fe.setTexture2D(k,0),jt=G.TEXTURE_2D),Dt.activeTexture(G.TEXTURE0),Dt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),Dt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Dt.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=Dt.getParameter(G.UNPACK_ROW_LENGTH),Re=Dt.getParameter(G.UNPACK_IMAGE_HEIGHT),Qn=Dt.getParameter(G.UNPACK_SKIP_PIXELS),dn=Dt.getParameter(G.UNPACK_SKIP_ROWS),Pn=Dt.getParameter(G.UNPACK_SKIP_IMAGES);Dt.pixelStorei(G.UNPACK_ROW_LENGTH,He.width),Dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He.height),Dt.pixelStorei(G.UNPACK_SKIP_PIXELS,se),Dt.pixelStorei(G.UNPACK_SKIP_ROWS,ne),Dt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge);let Ai=T.isDataArrayTexture||T.isData3DTexture,es=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Gt=ue.get(T),Ae=ue.get(k),Qt=ue.get(Gt.__renderTarget),ye=ue.get(Ae.__renderTarget);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let on=0;on<Xt;on++)Ai&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,tt,ge+on),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ue.get(k).__webglTexture,Ot,Xe+on)),G.blitFramebuffer(se,ne,se+Kt,ne+Lt,Bt,de,Bt+Kt,de+Lt,G.DEPTH_BUFFER_BIT,G.NEAREST);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||ue.has(T)){let Gt=ue.get(T),Ae=ue.get(k);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,J),Dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ot);for(let Qt=0;Qt<Xt;Qt++)Ai?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.__webglTexture,tt,ge+Qt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Gt.__webglTexture,tt),es?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.__webglTexture,Ot,Xe+Qt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ae.__webglTexture,Ot),tt!==0?G.blitFramebuffer(se,ne,se+Kt,ne+Lt,Bt,de,Bt+Kt,de+Lt,G.COLOR_BUFFER_BIT,G.NEAREST):es?G.copyTexSubImage3D(jt,Ot,Bt,de,Xe+Qt,se,ne,Kt,Lt):G.copyTexSubImage2D(jt,Ot,Bt,de,se,ne,Kt,Lt);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else es?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(jt,Ot,Bt,de,Xe,Kt,Lt,Xt,Ee,Mn,He.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(jt,Ot,Bt,de,Xe,He.width,He.height,Xt,Ee,He.data):G.texSubImage3D(jt,Ot,Bt,de,Xe,Kt,Lt,Xt,Ee,Mn,He):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ot,Bt,de,Kt,Lt,Ee,Mn,He.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ot,Bt,de,He.width,He.height,Ee,He.data):G.texSubImage2D(G.TEXTURE_2D,Ot,Bt,de,Kt,Lt,Ee,Mn,He);Dt.pixelStorei(G.UNPACK_ROW_LENGTH,Cn),Dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re),Dt.pixelStorei(G.UNPACK_SKIP_PIXELS,Qn),Dt.pixelStorei(G.UNPACK_SKIP_ROWS,dn),Dt.pixelStorei(G.UNPACK_SKIP_IMAGES,Pn),Ot===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(jt),Dt.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&fe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?fe.setTextureCube(T,0):T.isData3DTexture?fe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?fe.setTexture2DArray(T,0):fe.setTexture2D(T,0),Dt.unbindTexture()},this.resetState=function(){nt=0,et=0,xt=null,Dt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var tS={u1:Uint8Array,u2:Uint16Array,u4:Uint32Array};async function qd(i,t){let[e,n]=await Promise.all([fetch(i+".json").then(at=>at.json()),t(i+".bin")]),s={};for(let[at,pt,Et,vt]of e.arrays)s[at]=new tS[pt](n,Et,vt);let{sa:r,sb:a,so:o,px:c,py:h,pm:p,pl:v,ph:x,po:d,ps:m,run:S,dw:u,ro:g,rs:C,rm:P}=s,A=p.length,N=C.length,R=new Float32Array(c.length),_=new Float32Array(c.length),M=new Float32Array(c.length),W=e.unit/1e3;for(let at=0;at<c.length;at++)R[at]=c[at]*W+e.x0/1e3,_[at]=h[at]*W+e.y0/1e3;for(let at=0;at<r.length;at++)for(let pt=o[at]+1;pt<o[at+1];pt++)M[pt]=M[pt-1]+Math.hypot(R[pt]-R[pt-1],_[pt]-_[pt-1]);let U=new Uint32Array(N),I=new Uint16Array(A);for(let at=0;at<A;at++){let pt=0;for(let Et=d[at];Et<d[at+1];Et++)pt+=S[Et]+u[Et];I[at]=pt;for(let Et=g[at];Et<g[at+1];Et++)U[Et]=at}let Z=new Float32Array(c.length),z=[.035,.09,0,9,.12],J=new Uint8Array(r.length);for(let at=0;at<A;at++)for(let pt=d[at];pt<d[at+1];pt++)J[m[pt]]=p[at];function ot(at){for(let pt=0;pt<r.length;pt++){let Et=o[pt],vt=o[pt+1]-1;if(vt<Et)continue;for(let kt=Et;kt<=vt;kt++)Z[kt]=at(R[kt],_[kt]);let It=Math.max(z[J[pt]],M[vt]>.05?Math.abs(Z[vt]-Z[Et])/M[vt]*1.25:9);if(J[pt]!==3){for(let kt=Et+1;kt<=vt;kt++)Z[kt]=Math.min(Z[kt],Z[kt-1]+It*(M[kt]-M[kt-1]));for(let kt=vt-1;kt>=Et;kt--)Z[kt]=Math.min(Z[kt],Z[kt+1]+It*(M[kt+1]-M[kt]))}}}let nt=10,et=null,xt=0;function ct(at,pt){xt=Math.floor(at/nt);let Et=Math.ceil(pt/nt)-xt,vt=new Uint32Array(Et+1),It=ce=>{for(let ae=0;ae<N;ae++)for(let De=0,be=P[ae];be;De++,be>>=1)if(be&1){let Be=De*1440+C[ae],Te=Be+I[U[ae]],rn=Math.max(0,Math.floor(Be/nt)-xt),Ve=Math.min(Et-1,Math.floor(Te/nt)-xt);for(let an=rn;an<=Ve;an++)ce(an,ae,Be)}};It(ce=>vt[ce+1]++);for(let ce=0;ce<Et;ce++)vt[ce+1]+=vt[ce];let kt=new Uint32Array(vt[Et]),Yt=new Int32Array(vt[Et]),ve=vt.slice();It((ce,ae,De)=>{let be=ve[ce]++;kt[be]=ae,Yt[be]=De}),et={cnt:vt,R:kt,T:Yt,n:Et}}let _t={x:0,y:0,z:0,a:0,b:0,f:0,s:0,i:0};function Nt(at,pt,Et){let vt=U[at],It=Et-pt;if(It<0||It>I[vt])return!1;let kt=d[vt],Yt=d[vt+1];for(;kt<Yt&&It>=S[kt]+u[kt];)It-=S[kt]+u[kt],kt++;kt===Yt&&(kt=Yt-1,It=S[kt]);let ve=m[kt],ce=S[kt]?Math.min(1,It/S[kt]):1;ce=ce+(ce*ce*(3-2*ce)-ce)*.7;let ae=o[ve],De=o[ve+1]-1,be=M[De]*ce,Be=ae,Te=De;for(;Te-Be>1;){let Ve=Be+Te>>1;M[Ve]<=be?Be=Ve:Te=Ve}let rn=M[Te]>M[Be]?(be-M[Be])/(M[Te]-M[Be]):0;return _t.x=R[Be]+(R[Te]-R[Be])*rn,_t.y=_[Be]+(_[Te]-_[Be])*rn,_t.z=Z[Be]+(Z[Te]-Z[Be])*rn,_t.s=ve,_t.f=ce,_t.i=kt,_t.a=ae,_t.b=De,_t}let Wt=null,At=()=>{if(Wt)return Wt;Wt=new Map;for(let at=0;at<r.length;at++)for(let[pt,Et]of[[r[at],o[at]],[a[at],o[at+1]-1]])Wt.has(pt)||Wt.set(pt,{k:pt,name:e.stops[pt],x:R[Et],y:_[Et],n:0});for(let at=0;at<A;at++)for(let pt=d[at];pt<d[at+1];pt++){let Et=Wt.get(r[m[pt]]);Et&&(Et.n+=g[at+1]-g[at])}return Wt};function lt(at,pt,Et){let vt=[];for(let kt=0;kt<A;kt++){let Yt=0;for(let ve=d[kt];ve<d[kt+1];ve++){if(r[m[ve]]===at){for(let ce=g[kt];ce<g[kt+1];ce++)for(let ae=0,De=P[ce];De;ae++,De>>=1)if(De&1){let be=ae*1440+C[ce]+Yt;be>=pt&&be<pt+720&&vt.push({at:be,line:e.lines[v[kt]],to:e.heads[x[kt]],mode:p[kt]})}}Yt+=S[ve]+u[ve]}}vt.sort((kt,Yt)=>kt.at-Yt.at);let It=new Set;return vt.filter(kt=>{let Yt=kt.at+kt.line+kt.to;return It.has(Yt)?!1:(It.add(Yt),!0)}).slice(0,Et)}return{stops:At,board:lt,range:ct,where:Nt,lift:ot,X:R,Y:_,Z,so:o,sm:J,mode:at=>p[U[at]],J:e,each(at,pt){let Et=Math.floor(at/nt)-xt;if(!(!et||Et<0||Et>=et.n))for(let vt=et.cnt[Et];vt<et.cnt[Et+1];vt++){let It=Nt(et.R[vt],et.T[vt],at);It&&pt(et.R[vt],et.T[vt],It)}},about(at,pt,Et){let vt=Nt(at,pt,Et);if(!vt)return null;let It=U[at],kt=pt;for(let Yt=d[It];Yt<=vt.i;Yt++)kt+=S[Yt]+(Yt<vt.i?u[Yt]:0);return{line:e.lines[v[It]],to:e.heads[x[It]],next:e.stops[a[m[vt.i]]],at:kt,mode:p[It]}}}}var Yd="const vec4 BX=vec4(-116.,97.,352.,224.);vec2 U(vec2 p){return vec2((p.x-BX.x)/BX.z,(BX.y+p.y)/BX.w);}",Zd="uniform vec3 bg0,bg1;uniform vec2 res;vec3 back(){float y=gl_FragCoord.y/res.y;return mix(bg1,bg0,smoothstep(-.1,1.,y));}",qm="float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}",Ym=`uniform sampler3D tR,tF,tG;uniform vec3 rA,fA;uniform vec2 rv,fv;uniform float gt,fm;vec2 QQ(vec2 p){return vec2((p.x+118.)/360.,(100.+p.y)/230.);}
  float r4(vec2 p,float z){vec2 u=U(p),k=vec2(.0016,.0025),l=vec2(k.x,-k.y);return (texture(tR,vec3(u+k,z)).r+texture(tR,vec3(u-k,z)).r+texture(tR,vec3(u+l,z)).r+texture(tR,vec3(u-l,z)).r)*.25;}
  float rainAt(vec2 p){float a=0.,b=0.;if(fm<1.)a=mix(r4(p-rv*rA.z,rA.x),r4(p+rv*(1.-rA.z),rA.y),rA.z);if(fm>0.)b=mix(texture(tF,vec3(QQ(p-fv*fA.z),fA.x)).r,texture(tF,vec3(QQ(p+fv*(1.-fA.z)),fA.y)).r,fA.z);return mix(a,b,fm);}
  vec2 air(vec2 p,float km){vec4 g=texture(tG,vec3(QQ(p),gt));return vec2(g.r*100.-40.+(g.g*30.-15.)*km,max(0.,g.b*260.-60.+(g.a*100.-40.)*km));}`,Nh={tempC:[[-22,.36,.16,.62],[-12,.25,.31,.86],[-4,.27,.62,.96],[-.2,.66,.9,.98],[.9,.33,.78,.56],[8,.68,.86,.32],[15,1,.84,.24],[23,1,.55,.18],[31,.9,.21,.18],[38,.55,.05,.25]],windC:[[5,.1,.17,.36],[20,.12,.36,.62],[40,.12,.66,.66],[65,.95,.86,.32],[90,1,.5,.16],[120,.9,.14,.36],[160,.66,.1,.7]],deepC:[[0,.17,.23,.3],[12,.74,.88,.97],[50,.47,.74,.98],[100,.29,.47,.96],[200,.44,.26,.88],[350,.8,.16,.74]],rainC:[[.2,.47,.76,1],[.55,.1,.42,1],[.95,.1,.12,.78]],snowC:[[.2,1,.74,.97],[.52,.93,.36,.88],[.9,.6,.08,.62]]},Dh=i=>i.toFixed(3),eS=([i,t])=>`vec3 ${i}(float v){vec3 c=vec3(${t[0].slice(1).map(Dh)});${t.slice(1).map((e,n)=>`c=mix(c,vec3(${e.slice(1).map(Dh)}),clamp((v-(${Dh(t[n][0])}))/${Dh(e[0]-t[n][0])},0.,1.));`).join("")}return c;}`,Zm={v:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;precision highp sampler3D;varying vec3 w;${Yd}${Zd}${qm}${Ym}
  uniform sampler2D tL,tM,tT,tS,tH,tA;uniform sampler3D tP;uniform float pt,v5,av,dim,lq;uniform vec3 sunW,sunE,sunC,skyC;uniform float night,lamps,rainOn,time;uniform vec3 eye;uniform vec4 view;
  float lam(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p)-.5-(vec2(hs(i),hs(i+7.3))-.5)*.55;return exp(-dot(f,f)*26.)*6.4*(.04+2.4*pow(hs(i+3.1),2.2));}
  ${Object.entries(Nh).map(eS).join("")}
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
      float g1=texture2D(tT,u,1.5).r,g2=textureLod(tT,u,4.-lq).r,g3=textureLod(tT,u,6.-lq).r,tw=hs(floor(w.xz*10.)),fp=max(fwidth(w.x),fwidth(w.z)),nr=1.-smoothstep(.05,.12,fp),lo=clamp(log2(.2/fp),2.2,4.6),pt=mix(1.,mix(lam(w.xz,exp2(floor(lo))),lam(w.xz,exp2(floor(lo)+1.)),smoothstep(0.,1.,fract(lo))),nr*.9);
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
    gl_FragColor=vec4(c,al);}`},Jm={v:"attribute vec3 normal2;varying vec3 w,n;void main(){w=position;n=normal2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;varying vec3 w,n;${Zd}uniform vec3 wa;uniform float night;void main(){float k=.5+.5*dot(normalize(n),normalize(vec3(-.55,0.,.83)));float d=clamp((w.y+7.)/8.5,0.,1.);vec3 c=wa*(.42+.62*k);gl_FragColor=vec4(mix(back(),c,d*d*(3.-2.*d)),1.);}`},Km={v:"void main(){gl_Position=vec4(position.xy,1.,1.);}",f:`precision highp float;${Zd}${qm}void main(){vec3 c=back();c+=(hs(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}`},jm={v:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;varying vec3 w;${Yd}uniform sampler2D tM;void main(){vec2 u=U(w.xz-vec2(3.,3.));vec2 q=clamp(u,.003,.997);float o=exp(-dot(u-q,u-q)*900.);float s=textureLod(tM,q,7.).r*.55+textureLod(tM,q,5.).r*.45;gl_FragColor=vec4(0.,0.,0.,s*o*.42);}`},Qm={v:"varying vec2 u;void main(){u=vec2(position.x*.5+.5,position.y*.5+.5);gl_Position=vec4(position.xy,0.,1.);}",f:`precision highp float;varying vec2 u;uniform sampler2D tH;uniform vec3 sunW,sunE;void main(){vec3 S=normalize(mix(sunW,sunE,u.x));if(S.y<-.012){gl_FragColor=vec4(0.);return;}
    float h=texture2D(tH,u).r+.02,k=max(S.y,.004)/length(S.xz),v=1.;vec2 d=normalize(S.xz)/vec2(352.,224.);float t=.5;
    for(int i=0;i<72;i++){vec2 q=u+d*t;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)break;float y=h+t*k;if(y>4.6)break;v=min(v,.5+(y-texture2D(tH,q).r)/(t*.05+.09));if(v<0.)break;t+=.42+t*.035;}
    gl_FragColor=vec4(vec3(clamp(v,0.,1.)*smoothstep(-.012,.02,S.y)),1.);}`},Jd={v:`attribute vec4 a,b;attribute vec4 c;uniform vec2 scr;uniform float size,glow;varying vec3 q;varying vec4 k;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a.xyz,1.),B=projectionMatrix*viewMatrix*vec4(b.xyz,1.);vec2 sa=A.xy/A.w*scr*.5,sb=B.xy/B.w*scr*.5,d=sb-sa;float l=length(d);d=l>.01?d/l:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);
    float e=position.x,g=mix(a.w,b.w,e),W=size*c.a*(1.-.6*g)*(1.+glow*1.6);vec4 P=mix(A,B,e);P.xy+=n*position.y*W*.5/(scr*.5)*P.w;q=vec3(position.y,g,W);k=c;gl_Position=P;}`,f:"precision highp float;varying vec3 q;varying vec4 k;uniform float glow,op;void main(){float f=1.-q.y,v=abs(q.x),w=mix(1.,.36,glow),c=1.-smoothstep(w-1.4/max(q.z,1.5),w+.02,v),h=glow*.3*exp(-v*v*5.)*(1.-v);float a=(c+h)*pow(f,mix(1.1,2.,glow))*op;gl_FragColor=vec4(k.rgb*a,a*mix(1.,.15,glow));}"},Kd={v:"attribute vec4 c;uniform float size,glow,dpr;varying vec4 k;varying float s;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);s=size*c.a*(1.+glow*1.9);gl_PointSize=max(1.,s*dpr);k=c;}",f:"precision highp float;varying vec4 k;varying float s;uniform float glow,op;void main(){float d=length(gl_PointCoord-.5)*2.,r=1./(1.+glow*1.9),e=1.5/max(s,2.),c=1.-smoothstep(r-e,r+e*.4,d),h=glow*.42*exp(-d*d*6.)*max(0.,1.-d);vec3 col=mix(k.rgb,vec3(1.),glow*.55*(1.-smoothstep(0.,r,d)));float a=min(1.,c+h)*op;gl_FragColor=vec4(col*a,a*mix(1.,.2+.6*c,glow));}"},t0={v:"attribute vec4 a;attribute vec2 c;uniform float size;varying float o;void main(){float h=c.x;vec3 F=vec3(sin(h),0.,-cos(h)),R=vec3(cos(h),0.,sin(h));vec4 p=projectionMatrix*viewMatrix*vec4(a.xyz,1.);vec3 q=a.xyz+(R*position.x+F*position.y)*size*p.w;o=c.y;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",f:"precision highp float;varying float o;void main(){gl_FragColor=vec4(vec3(1.)*o,o);}"},e0={v:`precision highp float;precision highp sampler3D;${Yd}${Ym}uniform sampler2D tH,tM;uniform float time,dpr,wide,big,dom;uniform vec2 mid;uniform vec2 scr;attribute vec4 a;varying float o,sn,e;void main(){
    vec2 dm=vec2(1.,.64)*dom,p=mid+(fract(a.xy-mid/dm)-.5)*dm,u=U(p);bool out_=u.x<0.||u.y<0.||u.x>1.||u.y>1.;float r=rainAt(p),h=textureLod(tH,u,0.).r,on=(out_?0.:1.)*step(a.z*.38+.2,r)*step(.5,textureLod(tM,u,0.).r);sn=step(air(p,h).x,1.+a.w*.4);
    float top=mix(7.5,10.5,smoothstep(40.,200.,dom))+a.w*3.,sp=mix(.95,.16,sn)*(.8+.4*a.w),f=fract(a.w*17.3+time*sp),y=mix(top,h*2.,f);e=position.y;
    vec3 P=vec3(p.x,y,p.y);P.x+=sn*sin(time*.9+a.w*60.)*.7+(1.-sn)*(1.-f)*1.1;vec4 A=projectionMatrix*viewMatrix*vec4(P,1.),B=projectionMatrix*viewMatrix*vec4(P+vec3(.3,2.7*big,0.),1.);
    vec4 Q;if(sn>.5){Q=A;Q.xy+=vec2(position.x,position.y*2.-1.)*wide*.92/(scr*.5)*Q.w;}else{vec2 d=normalize((B.xy/B.w-A.xy/A.w)*scr+1e-4);Q=mix(A,B,position.y);Q.xy+=vec2(-d.y,d.x)*position.x*wide*.66/(scr*.5)*Q.w;}
    e=position.y*2.-1.;o=on*smoothstep(0.,.12,f)*smoothstep(1.,.93,f);vX=position.x;gl_Position=on>.5?Q:vec4(2.,2.,2.,1.);}`.replace("varying float o,sn,e;","varying float o,sn,e,vX;"),f:"precision highp float;varying float o,sn,e,vX;uniform float op,lite;void main(){float a=sn>.5?1.-smoothstep(.45,1.,length(vec2(vX,e))):(.5-.5*e);a*=o*op;vec3 c=mix(mix(vec3(.13,.36,.80),vec3(.72,.88,1.),lite),vec3(1.),sn);gl_FragColor=vec4(c*a,a);}"},n0={v:"attribute vec4 a;attribute float s;uniform float time,mn;varying vec2 p;varying vec2 k;void main(){p=position.xy;k=vec2(a.w,s);vec3 q=a.xyz+vec3(position.x,0.,position.y)*max(s,mn);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",f:"precision highp float;varying vec2 p,k;uniform float time,op;void main(){float d=length(p),f=0.;for(int i=0;i<3;i++){float t=fract(time*.22+float(i)/3.);float w=.03+.02*t;f+=(1.-smoothstep(w*.3,w,abs(d-t)))*(1.-t)*(1.-t);}f+=1.-smoothstep(.05,.075,d);f=min(1.,f)*k.x*op;gl_FragColor=vec4(vec3(1.,.55,.12)*f,f);}"},i0={v:"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:"precision highp float;uniform vec4 col;void main(){gl_FragColor=vec4(col.rgb*col.a,col.a);}"},s0={v:"attribute vec3 a,b;attribute float c;uniform vec2 scr;uniform float size;varying vec3 q;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*scr;float l=length(d);d=l>.01?d/l:vec2(1.,0.);float e=position.x,s=c>2.5?max(1.1,size*.42):size;vec4 P=mix(A,B,e);P.xy+=(vec2(-d.y,d.x)*position.y*s+d*(e*2.-1.)*s*.35)/scr*P.w;q=vec3(position.y,c,s);gl_Position=P;}",f:"precision highp float;varying vec3 q;uniform float op;void main(){vec3 c=q.y<.5?vec3(.05,.36,.98):q.y<1.5?vec3(.92,.09,.14):q.y<2.5?vec3(.05,.06,.10):vec3(.36,.43,.60);float a=(1.-smoothstep(1.-1.6/max(q.z,1.7),1.,abs(q.x)))*op*(q.y>2.5?.8:1.);gl_FragColor=vec4(c*a,a);}"},r0={v:"attribute vec4 a,b;uniform vec2 scr;uniform float size;varying vec2 q;varying float k;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a.xyz,1.),B=projectionMatrix*viewMatrix*vec4(b.xyz,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*scr;float l=length(d);d=l>.01?d/l:vec2(1.,0.);float e=position.x;vec4 P=mix(A,B,e);P.xy+=vec2(-d.y,d.x)*position.y*size/scr*P.w;q=vec2(position.y,0.);k=mix(a.w,b.w,e);gl_Position=P;}",f:"precision highp float;varying vec2 q;varying float k;uniform float op;void main(){float a=(1.-smoothstep(.35,1.,abs(q.x)))*k*op;gl_FragColor=vec4(vec3(1.)*a,a);}"};var Sr=Math.PI/180,Uh=(i,t)=>{let e=(t*3600-169028.66)/1e4,n=(i*3600-26782.5)/1e4;return[(260007237e-2+211455.93*n-10938.51*n*e-.36*n*e*e-44.54*n*n*n-26e5)/1e3,(120014707e-2+308807.95*e+3745.25*n*n+76.63*e*e-194.56*n*n*e+119.79*e*e*e-12e5)/1e3]},wa=(i,t)=>{let e=i/1e3,n=t/1e3;return[(2.6779094+4.728982*e+.791484*e*n+.1306*e*n*n-.0436*e*e*e)*100/36,(16.9023892+3.238272*n-.270978*e*e-.002528*n*n-.0447*e*e*n-.014*n*n*n)*100/36]};function jd(i,t,e=46.8){let n=i/864e5-10957.5,s=(357.529+.98560028*n)*Sr,r=280.459+.98564736*n,a=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*Sr,o=23.439*Sr,c=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),h=Math.asin(Math.sin(o)*Math.sin(a)),p=((18.697374558+24.06570982441908*n)*15+t)*Sr-c,v=e*Sr,x=Math.sin(v)*Math.sin(h)+Math.cos(v)*Math.cos(h)*Math.cos(p),d=-Math.cos(h)*Math.sin(p),m=Math.cos(v)*Math.sin(h)-Math.sin(v)*Math.cos(h)*Math.cos(p);return[d,x,-m]}var zo=(i,t,e)=>Math.asin(jd(i,t,e)[1])/Sr;function Go(i,t,e){let n=a=>zo(a,t,e)+.833,s=i+432e5+(15-t)*24e4*1,r=(a,o)=>{let c=n(o)>0;for(let h=0;h<24;h++){let p=(a+o)/2;n(p)>0===c?o=p:a=p}return(a+o)/2};return[r(i,s),r(s,i+864e5)]}var a0={1:[2,0,0,0,"Sunny","Clear"],2:[2,1,0,0,"Mostly sunny","Mostly clear"],3:[1,1,0,0,"Partly sunny","Partly cloudy"],4:[1,2,0,0,"Mostly cloudy"],5:[0,2,0,0,"Cloudy"],6:[1,1,1,0,"Sun and a few showers","A few showers"],7:[1,1,1,1,"Sun and a little sleet","A little sleet"],8:[1,1,0,1,"Sun and snow showers","Snow showers"],9:[0,2,1,0,"Rain showers"],10:[0,2,1,1,"Sleet showers"],11:[0,2,0,1,"Snow showers"],12:[1,1,1,0,"Sun, later thunder","Thunder possible",1],13:[1,1,2,0,"Sun, later thunder","Thunder possible",1],14:[0,2,1,0,"Light rain"],15:[0,2,1,1,"Light sleet"],16:[0,2,0,1,"Light snow"],17:[0,2,2,0,"Rain at times"],18:[0,2,1,1,"Sleet at times"],19:[0,2,0,2,"Snow at times"],20:[0,2,3,0,"Rain"],21:[0,2,2,2,"Sleet"],22:[0,2,0,3,"Heavy snow"],23:[0,2,1,0,"Thunderstorms","",1],24:[0,2,2,0,"Thunderstorms","",1],25:[0,2,3,0,"Heavy thunderstorms","",1],26:[2,1,0,0,"High clouds"],27:[0,1,0,0,"High fog","",0,1],28:[0,0,0,0,"Fog","",0,2],29:[1,1,1,0,"A few showers"],30:[1,1,0,1,"A few snow showers"],31:[1,1,1,1,"A few sleet showers"],32:[0,2,1,0,"Some showers"],33:[0,2,2,0,"Frequent rain"],34:[0,2,0,2,"Frequent snow"],35:[0,2,0,0,"Cloudy and dry"]};function Fh(i){if(i==null)return null;let t=a0[i%100]||(i%100>35?[1,1,1,0,"Thunder and showers","",1]:a0[5]),e=i>100;return{s:t[0],c:t[1],r:t[2],f:t[3],t:t[6]||0,g:t[7]||0,night:e,say:e&&t[5]?t[5]:t[4]}}function Ta(i,t=""){if(!i)return'<svg viewBox="0 0 32 32"></svg>';let e=i.r||i.f,n=e||i.t?-3:1,s=[];if(i.s&&!i.g){let r=!i.c,a=r?16:12,o=r?16:11+(e?-1:1),c=r?6.5:i.s===2?6:5;if(i.night)s.push(`<path d="M${a+c*.35} ${o-c}a${c} ${c} 0 1 0 ${c*.72} ${c*1.5}a${c*.86} ${c*.86} 0 0 1 ${-c*.72} ${-c*1.5}z" fill="#ffe9a8"/>`);else if(s.push(`<circle cx="${a}" cy="${o}" r="${c}" fill="#ffc93d"/>`),i.s===2)for(let h=0;h<8;h++){let p=h*45*Sr,v=Math.cos(p),x=Math.sin(p);!r&&v>.5&&x>-.5||s.push(`<path d="M${(a+v*(c+2)).toFixed(1)} ${(o+x*(c+2)).toFixed(1)}L${(a+v*(c+4.5)).toFixed(1)} ${(o+x*(c+4.5)).toFixed(1)}" stroke="#ffc93d" stroke-width="2" stroke-linecap="round"/>`)}}if(i.c){let r=i.s===2?.72:1;s.push(`<path transform="translate(${r<1?9:1} ${(r<1?9:2.5)+n}) scale(${r})" d="M8 21a5.200 5.200 0 0 1-.5-10.400A7.500 7.500 0 0 1 22 9.500 5.800 5.800 0 0 1 23 21z" fill="${i.c===2&&(e||!i.s)?"#aebbd6":"#dbe4f5"}"/>`)}if(i.g)for(let r=0;r<3;r++)s.push(`<path d="M${6+r%2*2} ${(i.g===1?25:11)+r*(i.g===1?3.2:5)}h${20-r%2*3}" stroke="#c3cfe6" stroke-width="${i.g===1?1.8:2.6}" stroke-linecap="round"/>`);if(e){let r=Math.min(3,i.r+i.f),a=[];if(i.r&&i.f)a.push("r","f","r");else for(let o=0;o<r;o++)a.push(i.r?"r":"f");a.forEach((o,c)=>{let h=17+(c-(a.length-1)/2)*6.5;s.push(o==="r"?`<path d="M${h+1.2} 22.500l-2.200 6.500" stroke="#4ea2ff" stroke-width="2.600" stroke-linecap="round"/>`:`<g stroke="#f7a3ec" stroke-width="1.700" stroke-linecap="round"><path d="M${h} 22.500v6M${h-2.6} 24l5.200 3M${h+2.6} 24l-5.200 3"/></g>`)})}return i.t&&s.push('<path d="M17.500 17l-4 6.500h3.400l-1.800 6 5.700-8h-3.400l2-4.500z" fill="#ffd84a" stroke="#1b2a55" stroke-width=".8"/>'),`<svg viewBox="0 0 32 32" aria-hidden="true"${t}>${s.join("")}</svg>`}var di=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Nn=(i,t,e)=>i+(t-i)*e,Qd=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),iS={Z\u00FCrich:"Zurich",Gen\u00E8ve:"Geneva",Luzern:"Lucerne","Biel/Bienne":"Biel","Davos Platz":"Davos","Laax GR 2":"Laax"},sS=i=>i<=40/255?0:2**((i*255-40)/60)-1,o0=[-40,-15,-60,-40,-100,-40,-100,-40],l0=[100,30,260,100,200,80,200,80];function c0(i){let t={map:null,F:null,RF:null,RAD:null,r0:0,rn:145,mv:null,SN:null,st:[],s0:0,places:[],names:[]},e=(d,m,S,u)=>{let g=di((d+118)/360*S-.5,0,S-1.001),C=di((100-m)/230*u-.5,0,u-1.001),P=g|0,A=C|0;return[A*S+P,g-P,C-A]},n=d=>{let m=di((d-t.map.t0)/3600,0,t.map.n-1.001),S=m|0;return[S,m-S]},s=(d,m,S,u,g,C,P)=>{let A=P*t.map.grid[1]*8,N=R=>{let _=m*A+R*8+d;return Nn(t.F[_],t.F[_+A],S)};return Nn(Nn(N(u),N(u+1),g),Nn(N(u+P),N(u+P+1),g),C)/255*l0[d]+o0[d]};t.air=(d,m,S,u,g)=>{let C=t.map.grid[0],[P,A,N]=e(d,m,C,t.map.grid[1]),[R,_]=n(u),M=W=>s(W,R,_,P,A,N,C)+s(W+1,R,_,P,A,N,C)*S;return g?[M(4),M(6)]:[M(0),Math.max(0,M(2))]},t.field=(d,m)=>{let[S,u]=t.map.grid,g=S*u,[C,P]=n(d);m||(m=new Float32Array(g*4));for(let A=0;A<g;A++)for(let N=0;N<4;N++){let R=(C*g+A)*8+4+N;m[A*4+N]=Nn(t.F[R],t.F[R+g*8],P)/255*l0[4+N]+o0[4+N]}return m},t.blow=(d,m,S,u,g)=>{let C=t.map.grid[0],[P,A,N]=e(m,S,C,t.map.grid[1]),R=_=>Nn(Nn(d[P*4+_],d[P*4+4+_],A),Nn(d[(P+C)*4+_],d[(P+C)*4+4+_],A),N);return g[0]=R(0)+R(1)*u,g[1]=R(2)+R(3)*u,g},t.end=()=>t.r0+(t.rn-1)*600,t.fm=d=>{let m=di((d-t.end())/3600+1);return m*m*(3-2*m)};let r=(d,m,S,u,g,C)=>{u=di(u,0,m-1.001),g=di(g,0,S-1.001);let P=u|0,A=g|0,N=u-P,R=g-A,_=C+A*m+P;return Nn(Nn(d[_],d[_+1],N),Nn(d[_+m],d[_+m+1],N),R)},a=[0,0],o=(d,m,S)=>r(t.RAD,352,224,m+115.5,96.5-S,d*78848),c=(d,m,S)=>{let[u,g,C]=t.map.rain;return r(t.RF,u,g,(m+118)/C-.5,(100-S)/C-.5,d*u*g)};t.step=(d,m)=>{let S=m?t.map.n:t.rn,u=di(m?(d+1800-t.map.t0)/3600:(d-t.r0)/600,0,S-1.001),g=u|0;return[g,u-g,(m?t.map.mv:t.mv)?.[g]||a]},t.rain=(d,m,S)=>{let u=t.r0?t.fm(S):1,g=(P,[A,N,[R,_]])=>Nn(P(A,d-R*N,m-_*N),P(A+1,d+R*(1-N),m+_*(1-N)),N),C=0;return u<1&&(C=g(o,t.step(S))),u>0&&t.RF&&(C=Nn(C,g(c,t.step(S,1)),u)),sS(C/255)},t.sk=d=>{let m=t.map?.snow;return m?di((d-m.t0)/m.step,0,m.n-1.001):0},t.deep=(d,m,S,u=Date.now()/1e3)=>{if(!t.SN)return null;let g=t.sk(u),C=g|0,P=R=>r(t.SN,352,224,d+115.5,96.5-m,R*78848),A=Nn(P(C),P(C+1),g-C)/255,N=(i(d+1.2,m)+i(d-1.2,m)+i(d,m+1.2)+i(d,m-1.2))/4;return A*A*600*(1+di((S-N)*1.5,-.92,1.6))};let h=(d,m,S,u,g)=>{if(!t.F)return null;let C=u;for(;C<144&&S[C]==null;)C++;let P=t.s0+C*600,A=N=>t.air(d.X,d.Y,d.h/1e3,N)[m];return Math.max(m?0:-99,A(g)+(S[C]-A(P))*Math.exp(-(P-g)/10800))};t.stat=(d,m,S)=>{let u=m?d.g:d.t;if(!u)return null;let g=(S-t.s0)/600,C=144;for(;C>0&&u[C]==null;)C--;if(g<C){let N=Math.max(0,g)|0,R=u[N],_=u[N+1];return R==null&&_==null?h(d,m,u,N,S):R==null?_:_==null?R:Nn(R,_,di(g-N))}if(!t.F||g<C+1)return u[C];let P=t.s0+C*600,A=Math.exp(-(S-P)/10800);return Math.max(m?0:-99,t.air(d.X,d.Y,d.h/1e3,S)[m]+(u[C]-t.air(d.X,d.Y,d.h/1e3,P)[m])*A)},t.near=(d,m,S)=>d.st&&(m===0||d.st.g)?t.stat(d.st,m,S):t.F?t.air(d.x,d.y,d.h/1e3,S)[m]:null;let p=(d,m,S)=>{let u=d.v,g=di((S-u.t0)/3600,0,u.n-1.001),C=g|0,P=u.v[m][C],A=u.v[m][C+1];return P==null?A:A==null?P:Nn(P,A,g-C)};t.val=(d,m,S,u)=>{if(!d.v||S<=u)return t.near(d,m,S);let g=m?3:0,C=p(d,g,S);return C==null?t.near(d,m,S):Math.max(m?0:-99,C+(t.near(d,m,u)-p(d,g,u))*Math.exp(-(S-u)/10800))},t.mm=(d,m,S)=>{let u=d.v?di((m-S-7200)/7200):0;return u<=0?t.rain(d.x,d.y,m):u>=1?p(d,1,m+1800)??0:Nn(t.rain(d.x,d.y,m),p(d,1,m+1800)??0,u)},t.turn=(d,m,S=!0)=>{let u=t.mm(d,m,m)>.1,g=P=>t.mm(d,P,m)>.1,C=d.v&&S?d.v.t0+(d.v.n-2)*3600:t.end()-1800;for(let P=m+600;P<Math.min(C,m+10800);P+=600)if(g(P)!==u&&g(P+600)!==u)return{wet:u,t:P};for(let P=m+10800;P<C;P+=3600)if(g(P)!==u)return{wet:u,t:P};return{wet:u,t:null,end:C}},t.sym=(d,m)=>{if(!d.v)return null;let S=Math.floor((m-d.v.t0)/3600),u=d.v.v[5];for(let g=Math.max(0,S);g<Math.min(u.length,S+7);g++)if(u[g]!=null)return u[g];for(let g=Math.min(u.length-1,S);g>=0;g--)if(u[g]!=null)return u[g];return null},t.dir=(d,m)=>d.v?d.v.v[4][Math.round(di((m-d.v.t0)/3600,0,d.v.n-1))]:null,t.wind=(d,m)=>d.v?p(d,2,m):null;let v=["Z\xFCrich","Gen\xE8ve","Bern","Basel","Lugano","Zermatt","Davos Platz","Jungfraujoch","Luzern","Chur","St. Gallen","Sion","S\xE4ntis","Lausanne","St. Moritz","Interlaken","Locarno","Scuol","Neuch\xE2tel","Altdorf UR","La Chaux-de-Fonds","Andermatt","Fribourg","Verbier","Schaffhausen","Titlis","Matterhorn","Winterthur","Del\xE9mont","Bellinzona","Brig","Thun","Glarus","Aarau","Montreux","Gstaad","Arosa","Biel/Bienne","Olten","Zug","Martigny","Grindelwald","Saas-Fee","Poschiavo","Laax GR 2","Solothurn","Yverdon-les-Bains","Frauenfeld","Rigi Kulm","Pilatus","Piz Bernina","Dufourspitze","Eiger"];t.setPlaces=(d,m,S)=>{let u=new Map(Object.entries(S)),g=new Map(v.map((A,N)=>[A,N])),C=new Map;for(let A of m){let N=A.split(",")[0];u.set(N,(u.get(N)||0)+1)}t.places=d.map(([A,N,R,_,M,W,U])=>{let I=A.replace(/ \d+( .*)?$/,""),Z=(iS[I]||I).replace(/ (AG|AI|AR|BE|BL|BS|FR|GE|GL|GR|JU|LU|NE|NW|OW|SG|SH|SO|SZ|TG|TI|UR|VD|VS|ZG|ZH|FL)$/,"").replace(/ (SAC|CAS|UTOE)$/,""),z=/h[üu]tte|cabane|capanna|chamanna|biwak|bivouac|refuge|rifugio|SAC|CAS|UTOE|berghaus/i.test(A),J=u.get(A)||u.get(I)||0;return{name:A,nm:Z,type:N,h:R,x:_,y:M,zip:W||"",i:U,hut:z,peak:N===3&&!z,rank:g.has(A)?g.get(A):N===2?1e3-J*3+(A===I?0:300):700-R/12+(z?400:0)+(R<1500?300:0),key:Qd(A+" "+Z)}});let P=t.places.slice().sort((A,N)=>A.rank-N.rank||+A.zip-+N.zip);t.names=P.filter(A=>{let N=A.nm+(A.type===3);return C.has(N)&&Math.hypot(C.get(N).x-A.x,C.get(N).y-A.y)<25?!1:(C.set(N,A),!0)}),x()};let x=()=>{for(let d of t.names){d.st=null;let m=3;if(d.x)for(let S of t.st){let u=Math.hypot(S.X-d.x,S.Y-d.y);u<m&&Math.abs(S.h-d.h)<130&&(m=u,d.st=S)}}};return t.link=x,t.find=d=>{let m=Qd(d);if(!m)return[];if(/^\d+$/.test(m))return t.places.filter(u=>u.zip.startsWith(m)).sort((u,g)=>u.zip-g.zip||u.rank-g.rank).slice(0,7);let S=[];for(let u of t.names){let g=(" "+u.key).indexOf(" "+m);if(g<0){m.length>2&&u.key.includes(m)&&S.push([3e4+u.rank,u]);continue}S.push([(g?9e3:Qd(u.nm)===m?-2e3:0)+u.rank,u])}return S.sort((u,g)=>u[0]-g[0]).slice(0,7).map(u=>u[1])},t.closest=(d,m,S)=>{let u=1e9,g=null;for(let C of t.places){if(S&&C.type!==S)continue;let P=Math.hypot(C.x-d,C.y-m)+(C.type===3?.5:0);P<u&&(u=P,g=C)}return[g,u]},t}var zt=i=>document.getElementById(i),Le=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ze=(i,t,e)=>(e=Le((e-i)/(t-i)),e*e*(3-2*e)),sn=(i,t,e)=>i+(t-i)*e,_n=i=>Math.round(i).toLocaleString("en-US"),br=Math.PI/180,qt=1440,rS=.002,p0=new URLSearchParams(location.search),tf=matchMedia("(prefers-reduced-motion:reduce)").matches,qe=Math.min(Math.max(screen.width,innerWidth),Math.max(screen.height,innerHeight))<700,Oi=p0.has("still"),fi=document.querySelector("meta[name=live]").content,aS=!!fi,Qi=async i=>{let t=aS&&i.startsWith("data/"),e=await fetch(t?i+".gz":i);if(!e.ok)throw Error(i+" "+e.status);return t?new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e.arrayBuffer()},ts=async i=>{let t=await fetch(i);if(!t.ok)throw Error(i+" "+t.status);return t.json()},Vo={train:[1,.23,.19],tram:[1,.83,.1],boat:[1,1,1],cable:[1,.42,.84],bus:[1,.83,.1]},h0=["train","tram","boat","cable","bus"],Oh=["Train","Tram","Boat","Cable car","Bus"],ef=decodeURIComponent(location.hash.slice(1)),Ye=(()=>{let i={};try{i=JSON.parse(localStorage.getItem("swissnow")||"{}")}catch{}return{d:i,save(){try{localStorage.setItem("swissnow",JSON.stringify(i))}catch{}}}})(),nf=(i,t,e)=>new X(...jd(i,t,e)),wr=i=>`rgb(${i.map(t=>Math.round(t*255))})`,en=i=>String(i).replace(/[&<]/g,t=>t==="&"?"&amp;":"&lt;"),Gs=[["live","Real view"],["rain","Rain and snow"],["temperature","Temperature"],["wind","Wind"],["snow","Snow depth"],["ski","Skiing"]],Yn=5,Vs={ski:["Ski areas","#ffffff","#1b2340"],aval:["Avalanche danger","#ffa21a","#1b2340"],top:["","#ffffff","#1b2340"],train:["Trains",wr(Vo.train),"#fff"],bus:["Buses and trams",wr(Vo.bus),"#1b2340"],boat:["Boats and cable cars",wr(Vo.cable),"#1b2340"],plane:["Planes","#ffffff","#1b2340"],fall:["Rain and snow","#5aa6ff","#0b1a3c"],quake:["Earthquakes","#ff9320","#1b2340"]},Bh=["","Heaviest rain and snow","Warmest and coldest","Strongest gusts","Deepest snow"],oS=["none","low","moderate","considerable","high","very high"],u0=["#9fb0cc","#ccff66","#fff21a","#ff9a0d","#f21f1a","#6b051a"],d0=(i,t)=>i==="ski"?t===Yn:i==="aval"?t>=4:i==="top"?t>0&&t<Yn:t!==Yn?i!=="fall"||t===0:i==="train"||i==="boat",f0="The weather is loading";async function lS(){let i=async(l,f)=>{let y=await(await fetch(l)).blob(),E={colorSpaceConversion:"none",premultiplyAlpha:"none"};return createImageBitmap(y,qe?{...E,resizeWidth:f/2,resizeQuality:"high"}:E)},[t,e,n,s,r,a,o]=await Promise.all([Qi("data/h.bin"),ts("data/border.json"),ts("data/day.json"),i("data/land-s.avif",3520),i("data/mask.webp",3520),i("data/town-s.avif",3520),qd("data/rail",Qi)]),c={stops:()=>new Map,range(){},each(){},board:()=>[],about:()=>null},h=new Int16Array(t),p=705,v=449,x=(l,f)=>{let y=Le((l+116)*2,0,p-1.001),E=Le((97-f)*2,0,v-1.001),b=y|0,L=E|0,B=y-b,O=E-L,V=L*p+b;return((h[V]*(1-B)+h[V+1]*B)*(1-O)+(h[V+p]*(1-B)+h[V+p+1]*B)*O)/1e3};o.lift(x);let d=Date.UTC(...o.J.day0.split("-").map((l,f)=>f===1?l-1:+l)),m=+new Intl.DateTimeFormat("en",{timeZone:"Europe/Zurich",timeZoneName:"shortOffset"}).formatToParts(d+432e5).find(l=>l.type==="timeZoneName").value.replace(/[^\d+-]/g,"")*60,S=d-m*6e4,u=()=>(Date.now()+C-S)/6e4,g=l=>S+l*6e4,C=0,P=l=>{let f=o.J.days*qt;for(;l>=f;)l-=7*qt;return l},A=l=>{let f=(Math.floor(l)%qt+qt)%qt;return`${String(f/60|0).padStart(2,"0")}:${String(f%60).padStart(2,"0")}`},N=l=>new Date(d+Math.floor(l/qt)*864e5).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),R=(l,f="short")=>new Date(d+Math.floor(l/qt)*864e5).toLocaleDateString("en-GB",{weekday:f,timeZone:"UTC"}),_=l=>(l*1e3-S)/6e4,M=u(),W=null,U="live",I=c0(x),Z=()=>g(u())/1e3,z=zt("c"),J=new Ih({canvas:z,antialias:!0,powerPreference:"high-performance"});J.autoClear=!1,J.outputColorSpace=ur;let ot=new oa,nt=new $n(26,1,5,3e3),et=Math.min(8,J.capabilities.getMaxAnisotropy()),xt=(l,f=!0)=>{let y=new Bn(l);return y.flipY=!1,y.colorSpace=Fi,y.generateMipmaps=f,y.minFilter=f?_s:Tn,y.anisotropy=et,y.needsUpdate=!0,y},ct=(l,f,y)=>{let E=new Uint16Array(l*f);for(let L=0;L<E.length;L++)E[L]=Ao.toHalfFloat(y(L));let b=new fr(E,l,f,ks,hi);return b.minFilter=b.magFilter=Tn,b.needsUpdate=!0,b},_t=ct(p,v,l=>h[l]/1e3),Nt=new dr(new Uint8Array(1),1,1,1);Nt.format=ks,Nt.needsUpdate=!0;let Wt=new kn(qe?704:1408,qe?448:896,{depthBuffer:!1}),At={lq:{value:qe?0:1},tL:{value:xt(s)},tM:{value:xt(r)},tT:{value:xt(a)},tH:{value:_t},tS:{value:Wt.texture},tP:{value:Nt},pt:{value:0},tA:{value:ct(1,1,()=>0)},v5:{value:0},av:{value:0},dim:{value:0},rA:{value:new X},fA:{value:new X},rv:{value:new Jt},fv:{value:new Jt},tR:{value:Nt},tF:{value:Nt},tG:{value:Nt},view:{value:new $e},gt:{value:0},fm:{value:0},lite:{value:0},sunW:{value:new X},sunE:{value:new X},sunC:{value:new X},skyC:{value:new X},bg0:{value:new X},bg1:{value:new X},wa:{value:new X},night:{value:0},glow:{value:0},lamps:{value:0},rainOn:{value:0},time:{value:0},eye:{value:nt.position},res:{value:new Jt},scr:{value:new Jt},dpr:{value:1},px:{value:1}},lt=(l,f={},y={})=>new wi({vertexShader:l.v,fragmentShader:l.f,uniforms:{...At,...f},...y}),at={transparent:!0,depthWrite:!1,blending:zc,blendSrc:Co,blendDst:xa,blendSrcAlpha:Co,blendDstAlpha:xa},pt=(l,f,y=0,E=ri)=>{let b=new E(l,f);return b.frustumCulled=!1,b.renderOrder=y,ot.add(b),b},Et=new Rn().setAttribute("position",new hn([-1,-1,0,3,-1,0,-1,3,0],3));pt(Et,lt(Km,{},{depthTest:!1,depthWrite:!1}),-10);{let l=new gr(520,392);l.rotateX(-Math.PI/2),l.translate(60,-9,15),pt(l,lt(jm,{},{transparent:!0,depthWrite:!1}),-9)}let vt=(()=>{let l=document.createElement("canvas");l.width=p,l.height=v;let f=l.getContext("2d",{willReadFrequently:!0});f.beginPath();for(let L of e)L.forEach((B,O)=>f[O?"lineTo":"moveTo"]((B[0]/1e3+116)*2+.5,(97-B[1]/1e3)*2+.5));f.fill("evenodd");let y=f.getImageData(0,0,p,v).data;f.lineWidth=5,f.stroke();let E=f.getImageData(0,0,p,v).data,b=new Uint8Array(p*v);for(let L=0;L<b.length;L++)b[L]=(y[L*4+3]>127?1:0)|(E[L*4+3]>0?2:0);return b})(),It=(l,f)=>{let y=Math.round((l+116)*2),E=Math.round((97-f)*2);return y>=0&&E>=0&&y<p&&E<v&&(vt[E*p+y]&1)===1};{let l=new Float32Array(p*v*3),f=[];for(let V=0,$=0;V<v;V++)for(let dt=0;dt<p;dt++,$++)l[$*3]=dt/2-116,l[$*3+1]=h[$]*rS,l[$*3+2]=V/2-97;let y=qe?2:1;for(let V=0;V+y<v;V+=y)for(let $=0;$+y<p;$+=y){let dt=V*p+$,Y=dt+y,H=dt+y*p,Q=H+y;(vt[dt]|vt[Y]|vt[H]|vt[Q])&2&&f.push(dt,H,Y,Y,H,Q)}let E=new Rn;E.setAttribute("position",new xn(l,3)),E.setIndex(new xn(new Uint32Array(f),1)),pt(E,lt(Zm,{},{alphaToCoverage:!0}),1);let b=[],L=[],B=[];for(let V of e){let $=[];for(let Q=0;Q<V.length;Q++){let q=V[Q],rt=V[(Q+1)%V.length],yt=Math.max(1,Math.ceil(Math.hypot(rt[0]-q[0],rt[1]-q[1])/400));for(let gt=0;gt<yt;gt++)$.push([sn(q[0],rt[0],gt/yt)/1e3,sn(q[1],rt[1],gt/yt)/1e3])}let dt=0;$.forEach((Q,q)=>{let rt=$[(q+1)%$.length];dt+=Q[0]*rt[1]-rt[0]*Q[1]});let Y=dt>0?1:-1,H=$.length;for(let Q=0;Q<H;Q++){let q=$[Q],rt=$[(Q+H-4)%H],yt=$[(Q+4)%H],gt=yt[0]-rt[0],st=yt[1]-rt[1],ee=Math.hypot(gt,st)||1,wt=b.length/3;b.push(q[0],x(...q)*2-.03,-q[1],q[0],-7,-q[1]);for(let Ce=0;Ce<2;Ce++)L.push(st/ee*Y,0,gt/ee*Y);let re=Q===H-1?wt-(H-1)*2:wt+2;B.push(wt,wt+1,re,re,wt+1,re+1)}}let O=new Rn;O.setAttribute("position",new hn(b,3)),O.setAttribute("normal2",new hn(L,3)),O.setIndex(B),pt(O,lt(Jm,{},{side:zn}),0)}let kt=new oa,Yt=new xr,ve=new ri(Et,lt(Qm,{},{depthTest:!1,depthWrite:!1}));ve.frustumCulled=!1,kt.add(ve);{let l=[],f=o.sm.length,y=new Set;for(let b=0;b<f;b++)if(o.sm[b]!==2)for(let L=o.so[b];L+1<o.so[b+1];L++){let B=o.X[L],O=o.Y[L],V=o.X[L+1],$=o.Y[L+1],dt=B<V||B===V&&O<$?`${B},${O},${V},${$}`:`${V},${$},${B},${O}`;y.has(dt)||!It(B,O)||!It(V,$)||(y.add(dt),l.push(B,o.Z[L]*2+.12,-O,V,o.Z[L+1]*2+.12,-$))}let E=new Rn;E.setAttribute("position",new hn(l,3));var ce=pt(E,lt(i0,{col:{value:new $e(1,.8,.75,.2)}},at),2,uo)}let ae=new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),De=[0,2,1,1,2,3],be={depthFunc:ia},Be=(l,f,y)=>{let E=new Yi;E.setAttribute("position",new xn(ae,3)),E.setIndex(De);let b={};for(let O of["a","b","c"])b[O]=new ai(new Float32Array(l*4),4),b[O].setUsage(va),E.setAttribute(O,b[O]);E.instanceCount=0;let L={size:{value:f}},B=[pt(E,lt(Jd,{...L,op:{value:1}},at),y),pt(E,lt(Jd,{...L,op:{value:.3}},{...at,...be}),y)];return{g:E,at:b,n:0,max:l,u:L,m:B}},Te=(l,f,y,E=.4)=>{let b=new Rn,L={p:new xn(new Float32Array(l*3),3),c:new xn(new Float32Array(l*4),4)};for(let V in L)L[V].setUsage(va);b.setAttribute("position",L.p),b.setAttribute("c",L.c);let B={size:{value:f}},O=[pt(b,lt(Kd,{...B,op:{value:1}},at),y,ca)];return E&&O.push(pt(b,lt(Kd,{...B,op:{value:E}},{...at,...be}),y,ca)),{g:b,at:L,n:0,max:l,u:B,m:O}},rn=Te(9e3,2.6,3,0),Ve=Be(16e3,3,4),an=Te(3200,5,5),vn=Be(2600,2,7),In=l=>{for(let f in l.at){let y=l.at[f];y.clearUpdateRanges(),y.addUpdateRange(0,l.n*y.itemSize),y.needsUpdate=!0}l.g.isInstancedBufferGeometry?l.g.instanceCount=l.n:l.g.setDrawRange(0,l.n)},G=(l,f,y,E,b,L,B,O,V,$,dt)=>{if(l.n>=l.max)return;let Y=l.n++*4,{a:H,b:Q,c:q}=l.at;H.array[Y]=f,H.array[Y+1]=y,H.array[Y+2]=E,H.array[Y+3]=b,Q.array[Y]=L,Q.array[Y+1]=B,Q.array[Y+2]=O,Q.array[Y+3]=V,q.array[Y]=$[0],q.array[Y+1]=$[1],q.array[Y+2]=$[2],q.array[Y+3]=dt},Vn=(l,f,y,E,b,L)=>{if(l.n>=l.max)return;let B=l.n++,O=l.at.p.array,V=l.at.c.array;O[B*3]=f,O[B*3+1]=y,O[B*3+2]=E,V[B*4]=b[0],V[B*4+1]=b[1],V[B*4+2]=b[2],V[B*4+3]=L},Fe=new Yi;{let l=new da([[0,1],[.13,.72],[.13,.3],[1,-.22],[1,-.42],[.13,-.12],[.1,-.62],[.38,-.84],[.38,-1],[0,-.88],[-.38,-1],[-.38,-.84],[-.1,-.62],[-.13,-.12],[-1,-.42],[-1,-.22],[-.13,.3],[-.13,.72]].map(y=>new Jt(...y))),f=new wo(l);Fe.setAttribute("position",f.attributes.position),Fe.setIndex(f.index)}let Oe=new ai(new Float32Array(800),4),Dt=new ai(new Float32Array(400),2);Fe.setAttribute("a",Oe),Fe.setAttribute("c",Dt),Fe.instanceCount=0;let un={size:{value:1}},ue=pt(Fe,lt(t0,un,{...at,side:zn}),8),fe=qe?26e3:9e4,D=new Yi;{D.setAttribute("position",new hn([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),D.setIndex([0,1,2,2,1,3]);let l=new Float32Array(fe*4),f=7,y=()=>(f=f*16807%2147483647)/2147483647;for(let E=0;E<l.length;E++)l[E]=y();D.setAttribute("a",new ai(l,4)),D.instanceCount=fe}let w={op:{value:0},wide:{value:1.6},big:{value:1},dom:{value:352},mid:{value:new Jt(60,15)}},j=pt(D,lt(e0,w,{...at,side:zn}),6),Mt=new Yi;Mt.setAttribute("position",new xn(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),Mt.setIndex([0,1,2,2,1,3]);let mt=new ai(new Float32Array(400),4),Pt=new ai(new Float32Array(100),1);Mt.setAttribute("a",mt),Mt.setAttribute("s",Pt),Mt.instanceCount=0;let Ut={op:{value:1},mn:{value:5}},ft=pt(Mt,lt(n0,Ut,{...at,depthTest:!1,side:zn}),6),ut=qe?700:1700,Ct=7,Zt=new Yi;Zt.setAttribute("position",new xn(ae,3)),Zt.setIndex(De);let F=new ai(new Float32Array(ut*Ct*4),4),ht=new ai(new Float32Array(ut*Ct*4),4);F.setUsage(va),ht.setUsage(va),Zt.setAttribute("a",F),Zt.setAttribute("b",ht);let bt={op:{value:0},size:{value:1.5}},Rt=pt(Zt,lt(r0,bt,at),2.6);Rt.visible=!1;let Tt=new Float32Array(ut*(Ct+1)*3),Ft=new Float32Array(ut).fill(-1),le=new Float32Array(ut),St=[0,0],_e=null,te=-1;function Vt(l,f){if(!I.F)return;(te<0||Math.abs(M-te)>2)&&(_e=I.field(g(M)/1e3,_e),te=M);let y=F.array,E=ht.array,b=Ct+1,L=Math.min(190,ke*f*.62),B=Math.min(125,nn*f*.85);for(let O=0;O<ut;O++){let V=O*b*3,$=Tt[V],dt=Tt[V+1];if(Ft[O]-=l,Ft[O]<=0||Math.abs($-Ne.x)>L*1.3||Math.abs(-dt-Ne.z)>B*1.3){let q=0;do $=Ne.x+(Math.random()*2-1)*L,dt=-(Ne.z+(Math.random()*2-1)*B);while(!It($,dt)&&++q<6);if(q>=6){Ft[O]=.2;for(let yt=0;yt<Ct;yt++)y[(O*Ct+yt)*4+3]=E[(O*Ct+yt)*4+3]=0;continue}let rt=x($,dt)*2+.25;for(let yt=0;yt<b;yt++)Tt.set([$,dt,rt],V+yt*3);Ft[O]=1.6+Math.random()*2.6,le[O]=0}I.blow(_e,$,dt,x($,dt),St);let Y=Math.hypot(St[0],St[1]),H=(12+1.7*Y)/Math.max(Y,1)*f*l;if($+=St[0]*H,dt+=St[1]*H,le[O]+=l,le[O]>.075){le[O]=0;for(let q=b-1;q>0;q--){let rt=V+q*3;Tt[rt]=Tt[rt-3],Tt[rt+1]=Tt[rt-2],Tt[rt+2]=Tt[rt-1]}}Tt[V]=$,Tt[V+1]=dt,Tt[V+2]=x($,dt)*2+.25,It($,dt)||(Ft[O]=Math.min(Ft[O],.25));let Q=Math.min(1,Ft[O]*3)*(.35+.65*Ze(3,26,Y));for(let q=0;q<Ct;q++){let rt=V+q*3,yt=(O*Ct+q)*4;y[yt]=Tt[rt],y[yt+1]=Tt[rt+2],y[yt+2]=-Tt[rt+1],y[yt+3]=Q*(1-q/Ct),E[yt]=Tt[rt+3],E[yt+1]=Tt[rt+5],E[yt+2]=-Tt[rt+4],E[yt+3]=Q*(1-(q+1)/Ct)}}F.needsUpdate=ht.needsUpdate=!0}let oe=null,Me=null,Zn=null,Aa="",me=null,Ho="",Ea="",pi=new Map,yn=[],Hs=0,Ws=(l,f,y,E,b=ks)=>{let L=new dr(l,f,y,E);return L.format=b,L.minFilter=L.magFilter=Tn,L.unpackAlignment=1,L.needsUpdate=!0,L},Xs=(l,f)=>{l.value!==Nt&&l.value.dispose(),l.value=f},vs={},Wo=l=>{for(let[f,y]of l)if(!yn.includes(f)){yn.push(f);for(let E of y){if(!E[0])continue;let b=pi.get(E[0]);if(b||pi.set(E[0],b=[]),b.length&&b[b.length-1].t>=E[7])continue;let[L,B]=Uh(E[1],E[2]),O=E[5]*br,V=Date.now()/1e3,$=b.length&&V-E[7]<400&&Lt(b,V,vs)?[vs.x,vs.y]:null;if($){let dt=V-E[7],Y=$[0]-L-Math.sin(O)*E[4]/1e3*dt,H=$[1]-B-Math.cos(O)*E[4]/1e3*dt;b.fix=Math.hypot(Y,H)<40?{x:Y,y:H,at:V}:null}b.push({t:E[7],x:L,y:B,h:E[3]/1e3,vx:Math.sin(O)*E[4]/1e3,vy:Math.cos(O)*E[4]/1e3,vz:E[6]/1e3,type:E[8]})}}yn.sort((f,y)=>f-y)};async function Tr(){if(!(document.hidden&&yn.length))try{let l=performance.now()-Hs>9e5||!Hs,f=await ts(fi+(l?"live/planes.json":"live/planes-now.json"));l&&(Hs=performance.now(),pi=new Map,yn=[]),Wo(f),gi=!0}catch(l){console.warn(l.message)}}let ys=0,Xo=0,Ar=()=>{clearTimeout(ys),ys=setTimeout(it,4e3)};async function $o(l){let y=I.RAD?(l.t0-I.r0)/l.step:-1;if(y>=0&&y<6&&l.n===I.rn){let E=await Qi(fi+"live/rain-new.bin");if(new Uint32Array(E,0,1)[0]===l.t0&&E.byteLength===4+(l.n-l.new)*78848){let b=new Uint8Array(l.n*78848);return b.set(I.RAD.subarray(y*78848,(y+l.new)*78848)),b.set(new Uint8Array(E,4),l.new*78848),b}}return new Uint8Array(await Qi(fi+"live/rain.bin"))}let qo=async(l,f,y)=>{if(!me.map.packed)return new Uint8Array(await Qi(fi+`live/${l}.bin`));let E=new Uint8Array(await Qi(fi+`live/${l}2.bin`)),b=E.length/f/y,L=new Uint8Array(E.length);if(b%1)throw Error(l+" size");for(let B=0,O=0;B<y;B++)for(let V=0;V<f;V++)for(let $=0;$<b;$++,O++){let dt=(V*b+$)*y+B;L[dt]=E[O]+(V?L[dt-b*y]:0)}return L},Yo=()=>Promise.all([ts(fi+"live/ski.json"),oe?null:ts("data/ski.json"),oe?null:Qi("data/ski.bin")]).then(([l,f,y])=>{f&&Ot(f,y),Me=l}),Zo=l=>qo("snow",l.n,1).then(f=>{I.SN=f,Xs(At.tP,Ws(f,352,224,l.n))}),Ca=null,T=()=>Ca||(Ca=ts("data/near.json").catch(l=>{throw Ca=null,l}));async function k(){let l=async y=>{try{await y()}catch(E){console.warn(E.message)}},f=(y,E)=>i(E,3520).then(b=>{let L=At[y].value;At[y].value=xt(b),L.dispose(),gi=!0});await l(async()=>{await Zo(me.map.snow),Wh=-1e9,of(),Fr(),ie&&Ur(!0),gi=!0}),Me||await l(async()=>{await Yo(),Da(),Fr(),Cr(),Pn=0,gi=!0}),await l(async()=>{let y=await qd("data/bus",Qi);await new Promise(E=>setTimeout(E,60)),y.lift(x),Br<kr&&y.range(Br,kr),c=y;for(let E of I.places)E.hub||(E.hub=void 0);ie&&Ur(!0),gi=!0}),Tr(),setInterval(Tr,3e4),qe||(await l(()=>f("tL","data/land.avif")),await l(()=>f("tT","data/town.avif").then(()=>{At.lq.value=0}))),window.all=!0}async function it(){if(document.hidden&&me)return;let l;try{l=await ts(fi+"live/now.json")}catch(b){return console.warn(b.message),++Xo===3&&Pr("The live data does not answer at the moment. The page keeps trying."),Ar()}if(Xo=0,!l.stations?.length||!l.map||!l.rain)return Ar();let f=!fu.done;me=l,me.quakes.forEach(b=>{b.p=Uh(b.lon,b.lat),b.m0=_(b.t)}),me.quakes=me.quakes.filter(b=>It(...b.p)),me.stations.forEach(b=>{b.X=b.x/1e3,b.Y=b.y/1e3,b.nm=Xt[b.id]||(b.name.split(" / ")[1]||b.name).split(",")[0],b.peak=b.h>1900}),I.st=me.stations,I.s0=me.t0,I.wet=l.map.wet;let y=l.rain.t0+" "+l.rain.made,E=l.map.t0+l.map.run+Math.floor(l.ok.maps/1800);if(await Promise.all([y!==Ho&&$o(l.rain).then(b=>{I.RAD=b,I.r0=l.rain.t0,I.rn=l.rain.n,I.mv=l.rain.mv,Xs(At.tR,Ws(I.RAD,352,224,l.rain.n)),Ho=y;for(let L of I.names)L.tn=0}),E!==Ea&&Promise.all([qo("map",l.map.n,8),Qi(fi+"live/rainfc.bin"),I.F&&Zo(l.map.snow)]).then(([b,L])=>{let[B,O]=l.map.grid,V=l.map.n,$=B*O*V,dt=new Uint8Array($*4);if(b.length!==$*8)throw Error("map size");for(let Y=0;Y<$;Y++)dt[Y*4]=b[Y*8],dt[Y*4+1]=b[Y*8+1],dt[Y*4+2]=b[Y*8+2],dt[Y*4+3]=b[Y*8+3];I.map=l.map,I.F=b,I.RF=new Uint8Array(L),Xs(At.tG,Ws(dt,B,O,V,ui)),Xs(At.tF,Ws(I.RF,l.map.rain[0],l.map.rain[1],V)),te=-1,Ea=E}),l.aval&&l.aval.start+l.ok.avalanche!==Aa&&Qi(fi+"live/aval.bin").then(b=>{Zn=new Uint8Array(b);let L=Zn.map(O=>O?l.aval.regions[O].l*40:0),B=new fr(L,705,449,ks);B.minFilter=B.magFilter=tn,B.unpackAlignment=1,B.needsUpdate=!0,At.tA.value.dispose(),At.tA.value=B,Aa=l.aval.start+l.ok.avalanche}),(Me?Me.made<Date.now()/1e3-1500||Me.run!==l.map.run:ef.startsWith("ski"))&&Yo(),!I.places.length&&Promise.all([ts(fi+"live/places.json"),T()]).then(([b,L])=>I.setPlaces(b,o.J.stops,L))].filter(Boolean)).catch(b=>console.warn(b.message)),!I.F||!I.names.length)return Ar();{let b=l.rain;I.wet=l.map.wet.map((L,B)=>{let O=Math.round((l.map.t0+B*3600-b.t0)/600);if(O<0||O>b.n-13)return L;let V=0,$=0,dt=0;for(let Y=Math.max(0,O-2);Y<=Math.min(b.n-1,O+2);Y++)V+=b.wet[Y][0],$+=b.wet[Y][1],dt++;return[V/dt,$/dt]})}me.snow.forEach(b=>b.nm=b.name.split(",")[0]),I.link(),C0(),f&&fu(),rs(),Da(),Fr(),ie&&Ur(!0),gi=!0,Pn=0,Cr(),of(),f&&(Ba(!ie),window.loaded=!0,zt("say").textContent===f0&&(zt("say").style.opacity=0),document.body.classList.remove("wet"),document.activeElement===zt("q")&&zt("q").value&&zt("q").dispatchEvent(new Event("input",{bubbles:!0})),k())}let K=null,tt={size:{value:2},op:{value:0}};function Ot(l,f){let y=l.lines,E=new Uint32Array(f,0,y+1),b=new Int16Array(f,(y+1)*4,l.points*3),L=new Uint8Array(f,(y+1)*4+l.points*6,y),B=[],O=[],V=[];for(let dt of[1,0])for(let Y=0;Y<y;Y++)if((L[Y]===3?1:0)===dt)for(let H=E[Y];H+1<E[Y+1];H++){let Q=b[H*3]/100,q=b[H*3+1]/100,rt=b[H*3+3]/100,yt=b[H*3+4]/100,gt=Math.ceil(Math.hypot(rt-Q,yt-q)/.35);if(!(!It(Q,q)||!It(rt,yt)))for(let st=0;st<gt;st++){let ee=sn(Q,rt,st/gt),wt=sn(q,yt,st/gt),re=sn(Q,rt,(st+1)/gt),Ce=sn(q,yt,(st+1)/gt),Je=dt?.34:.2;B.push(ee,x(ee,wt)*2+Je,-wt),O.push(re,x(re,Ce)*2+Je,-Ce),V.push(L[Y])}}let $=new Yi;$.setAttribute("position",new xn(ae,3)),$.setIndex(De);for(let[dt,Y,H]of[["a",B,3],["b",O,3],["c",V,1]])$.setAttribute(dt,new ai(new Float32Array(Y),H));$.instanceCount=V.length,K=pt($,lt(s0,tt,{...at,side:zn}),2.4),K.visible=!1,oe=l.areas.map((dt,Y)=>{let[H,Q,q]=dt.mid,rt=null,yt=1e9;for(let gt of I.places){let st=Math.hypot(gt.x-H,gt.y-Q)+Math.abs(gt.h-q*1e3)/70;st<yt&&(yt=st,rt=gt)}return{...dt,ski:Y+1,name:"ski "+dt.n,nm:dt.n,type:3,zip:"",x:H,y:Q,h:Math.round(q*1e3),i:rt?rt.i:0,all:dt.km[0]+dt.km[1]+dt.km[2]}})}let Kt=240;function Lt(l,f,y){let E=l.length-1;for(;E>=0&&l[E].t>f;)E--;let b=l[E],L=l[E+1],B=1;if(b&&L&&L.t-b.t<420){let V=L.t-b.t,$=(f-b.t)/V,dt=$*$,Y=dt*$,H=2*Y-3*dt+1,Q=Y-2*dt+$,q=3*dt-2*Y,rt=Y-dt;y.x=H*b.x+Q*V*b.vx+q*L.x+rt*V*L.vx,y.y=H*b.y+Q*V*b.vy+q*L.y+rt*V*L.vy,y.h=sn(b.h,L.h,$);let yt=6*dt-6*$,gt=3*dt-4*$+1,st=3*dt-2*$;return y.vx=-yt*(L.x-b.x)*-1/V*-1+gt*b.vx+st*L.vx,y.vy=yt*(b.y-L.y)/V+gt*b.vy+st*L.vy,y.f=1,!0}let O=L?Kt:yn.at(-1)>b?.t+45?100:420;if(b&&!L&&b.vz<-.001&&(O=Math.min(O,Math.max(62,(b.h-x(b.x,b.y))/-b.vz+30))),b&&f-b.t<O){let V=f-b.t;if(y.x=b.x+b.vx*V,y.y=b.y+b.vy*V,y.h=Math.max(x(y.x,y.y)+.05,b.h+b.vz*Math.min(V,90)),y.vx=b.vx,y.vy=b.vy,y.f=1-Ze(O-60,O,V),l.fix&&f>=l.fix.at&&f<l.fix.at+15){let $=1-Ze(0,15,f-l.fix.at);y.x+=l.fix.x*$,y.y+=l.fix.y*$}return!0}if(L&&L.t-f<Kt){let V=f-L.t;return y.x=L.x+L.vx*V,y.y=L.y+L.vy*V,y.h=Math.max(x(y.x,y.y)+.05,L.h+L.vz*Math.max(V,-90)),y.vx=L.vx,y.vy=L.vy,y.f=1-Ze(Kt-60,Kt,-V),!0}return!1}let Xt={SMA:"Zurich",GVE:"Geneva",BER:"Bern",BAS:"Basel",LUG:"Lugano",ZER:"Zermatt",JUN:"Jungfraujoch",DAV:"Davos",SAE:"S\xE4ntis",LUZ:"Lucerne",SIO:"Sion",CHU:"Chur",STG:"St. Gallen",PUY:"Lausanne",OTL:"Locarno",INT:"Interlaken",KLO:"Zurich Airport"},se=Array.from({length:qe?12:34},()=>{let l=document.createElement("div");return l.className="pl",l.style.opacity=0,l.innerHTML="<span></span><b></b>",zt("labels").append(l),{d:l,a:l.children[0],b:l.children[1],s:null,tx:""}}),ne=new X,ge=(l,f,y)=>(ne.set(l,f,y).project(nt),[(ne.x+1)/2*ke,(1-ne.y)/2*nn,ne.z]),Bt=l=>l==null?"":`${l<-.5?"\u2212":""}${Math.abs(Math.round(l))}\xB0`,de=()=>g(M)/1e3,Xe=(l,f)=>l<.05?"":f?l<1?"<1 cm":Math.round(l)+" cm":l<1?l.toFixed(1)+" mm":Math.round(l)+" mm",He=l=>l==null||l<1?"":Math.round(l<20?l:l/5)*(l<20?1:5)+" cm",Ee=l=>l<1.2,Mn=l=>{let f=l.st&&me.depth?.find(y=>y.id===l.st.id);return f&&de()<Z()+21600?f.hs:I.deep(l.x,l.y,l.h/1e3,de())},jt=(l,f)=>l===ie?I.val(l,f,de(),Z()):I.near(l,f,de()),Cn=l=>{if(!me||!I.F)return"";if(Gt===1){if(Math.abs(M-u())<9&&l.h!=null){let y=Re(l),E=Qn(y,1);return y.t==null&&!y.wet?E:(Ee(jt(l,0))?"snow ":"rain ")+E}let f=I.rain(l.x,l.y,de());return Xe(f,Ee(jt(l,0)))}if(Gt===3){let f=jt(l,1);return f==null?"":Math.round(f)+" km/h"}return Gt===4?He(Mn(l)):Bt(jt(l,0))},Re=l=>{let f=Z();return(!l.tn||Math.abs(f-l.tn)>120||l.tv!==!!l.v)&&(l.tn=f,l.tv=!!l.v,l.tt=I.turn(l,f)),l.tt},Qn=(l,f)=>{let y=Z(),E=l.t!=null&&l.t-y>5400,b=l.t==null?0:_(l.t),L=l.t==null?"":E?`about ${A(Math.round(b/60)*60)}`:A(Math.round(b/10)*10);return f?l.wet?l.t==null?"for hours":"until "+L:l.t==null?"dry":"from "+L:L},dn=[],Pn=0,Ai=0;function es(l){if(!me||!I.names.length)return;if(l-Pn>220){Pn=l;let E=[...qh];v0(E),dn=[];let b=Qt&&Qt!=="ski"?0:Math.min(I.names.length,Gt===Yn?8:(qe?16:Gt===1?14:30)+(Gt===Yn?8:26)*Math.pow(Math.max(0,1/ln-1),1.9)),L=Ne.d*.75,B=ie?[ie]:[];for(let O=0;O<b;O++)I.names[O]!==ie&&B.push(I.names[O]);for(let O of B){if(dn.length>=se.length)break;if(Math.abs(O.x-Ne.x)>L*1.3||Math.abs(-O.y-Ne.z)>L||!It(O.x,O.y))continue;let[V,$,dt]=ge(O.x,x(O.x,O.y)*2,-O.y);if(dt>1||V<6||$<30||V>ke-40||$>nn-20)continue;let Y=(O.nm.length+Cn(O).length)*8.1+16,H=[V-8,$-32,V+Y,$+8];H[2]>ke-4||O!==ie&&E.some(Q=>H[0]<Q[2]&&H[2]>Q[0]&&H[1]<Q[3]&&H[3]>Q[1])||(E.push(H),dn.push(O))}for(let O of se)O.s&&!dn.includes(O.s)&&(O.s=null,O.d.style.opacity=0);for(let O of dn)if(!se.some(V=>V.s===O)){let V=se.find($=>!$.s);V&&(V.s=O,V.tx=null,V.a.textContent=O.nm,V.d.classList.toggle("peak",O.type===3&&!O.ski),V.d.style.opacity=1)}}let f=l-Ai>140;f&&(Ai=l);for(let E of se)if(E.s){let[b,L]=ge(E.s.x,x(E.s.x,E.s.y)*2,-E.s.y);if(f||E.tx===null){let B=Cn(E.s);B!==E.tx&&(E.b.textContent=E.tx=B)}E.d.style.transform=`translate(${b.toFixed(1)}px,${(L-27).toFixed(1)}px)`}y0();let y=zt("pin");if(ie){let[E,b,L]=ge(ie.x,x(ie.x,ie.y)*2,-ie.y);y.style.opacity=L<1?1:0,y.style.transform=`translate(${E.toFixed(1)}px,${b.toFixed(1)}px)`}else y.style.opacity=0}let Gt=0,Ae={},Qt=null,ye=[0,0,0,0,0],on='<i><svg viewBox="0 0 14 14" fill="none" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 7.500l3 3 6-7"/></svg></i>',mi='<svg class="f" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round" aria-hidden="true"><path d="M9 16.500c3.600-4 5.200-6.700 5.200-9A5.200 5.200 0 0 0 3.800 7.500c0 2.300 1.600 5 5.200 9z"/><circle cx="9" cy="7.300" r="1.700"/></svg>',Er=l=>Object.assign({train:+!l,bus:+!l,boat:+!l,plane:+!l,fall:+(l<2),quake:+!l,top:1,ski:1,aval:0},Ye.d.on?.[Gs[l][0]]);Ae=Er(0),Gs.forEach(([l,f],y)=>{let E=document.createElement("button");E.setAttribute("role","radio"),E.innerHTML=`<i></i>${f}`,E.onclick=()=>{We(),Ei(y)},E.onkeydown=b=>{let L={ArrowRight:1,ArrowLeft:-1}[b.key];if(L){let B=(y+L+Gs.length)%Gs.length;Ei(B),zt("maps").children[B].focus()}},zt("maps").append(E)});let Ln={train:0,bus:0,tram:0,boat:0,cable:0,plane:0},$s={},kh=l=>{var f,y,E;We(),Ae[l]=Ae[l]?0:1,Ue=null,((y=(f=Ye.d).on||(f.on={}))[E=Gs[Gt][0]]||(y[E]={}))[l]=Ae[l],Ye.save(),Cr()};for(let l in Vs){let[f,y,E]=Vs[l],b=document.createElement("li");b.innerHTML=`<button class="ck" role="checkbox">${on}</button><button class="nm"><span>${f}</span><b></b>${l==="aval"?"":mi}</button>`,b.dataset.k=l;let[L,B]=b.children;L.style.setProperty("--c",y),L.querySelector("path").setAttribute("stroke",E),L.onclick=()=>kh(l),B.onclick=()=>{if(l==="aval")return kh(l);We(),l==="fall"&&Ei(1),Rr(l==="fall"?"top":l)},zt("layers").append(b),$s[l]={li:b,b:L,m:B,v:B.children[1],t:""}}zt("layers").append(zt("about2").parentNode);let Cr=()=>{for(let l in $s){let f=$s[l];f.b.setAttribute("aria-checked",!!Ae[l]),f.li.hidden=!d0(l,Gt);let y=l==="top"?Bh[Gt]||Bh[1]:Vs[l][0];f.n!==y&&(f.n=y,f.m.firstChild.textContent=y,f.b.setAttribute("aria-label",`Show ${y.toLowerCase()}`),f.m.title=l==="aval"?"":"Show the list and where they are")}At.av.value=Ae.aval&&Gt>=4?1:0,Ua(),La(!0),gi=!0,Pn=0,me&&Da()};function Ei(l,f){Gt=l,Ae=Er(l),Qt=l===Yn&&!qe&&ke>760?"ski":null,[...zt("maps").children].forEach((y,E)=>{y.setAttribute("aria-checked",E===l),y.tabIndex=E===l?0:-1}),f&&(ye.forEach((y,E)=>ye[E]=E+1===l?1:0),Oa(),Ir=-1),Cr(),ru(),Zh(),Xa(0)}let Bi=()=>Qt&&Qt!=="ski"&&Qt!=="top",Ms=l=>Bi()?Qt===l:!!Ae[l];function Rr(l){Qt=l,l&&!Ae[l]&&(Ae[l]=1),document.body.classList.remove("lay"),l&&ie&&qe&&Ts(),Jo={},Cr(),Zh(),Xa(0),l&&!qe&&zt("list").querySelector("button")?.focus({preventScroll:!0})}let Jo={},m0=/^(IC|EC|ICE|TGV|RJ|NJ|IR|PE|GEX|BEX|VAE)/,Ko=()=>Math.floor(u()/qt)*qt,Ra=(l,f="on ")=>{let y=(Math.floor(l/qt)*qt-Ko())/qt;return y===0?"today":y===1?"tomorrow":y===-1?"yesterday":Math.abs(y)<7?f+R(l,"long"):f+new Date(d+Math.floor(l/qt)*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"UTC"})},Ia=()=>{let l=Math.floor((M-Ko())/qt);return l<=0&&(l=M-Ko()>=930&&M>=u()-9?1:0),Math.min(l,Me.days.length-1)},jo=()=>Ra(Ko()+Ia()*qt),zh=l=>l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/([aou])e/g,"$1").replace(/[^a-z]/g,""),Gh=l=>{if(!l.nm&&I.names.length){let f=l.at.replace(/ [A-Z]{2}$/,""),y=zh(f),E=I.names.filter(b=>Math.hypot(b.x-l.p[0],b.y-l.p[1])<15);l.nm=(E.find(b=>zh(b.nm)===y||zh(b.name)===y)||{}).nm||f.toLowerCase().replace(/(^|[ \/-])(\S)/g,(b,L,B)=>L+B.toUpperCase())}return l.nm||""},g0=l=>l.km>=1?Math.round(l.km)+" km deep":"near the surface",x0={new:["Newest first"],big:["Strongest first"]},Qo={best:["Best overall",0],mid:["Most snow",2],fresh:["Fresh snow",4],sun:["Most sun",5],km:["Longest slopes",-1]},Pa=(l,f,y)=>{let E=[];for(let b of l){if(E.length>=y)break;E.every(L=>Math.hypot(L[0].x-b[0].x,L[0].y-b[0].y)>f)&&E.push(b)}return E},tl=l=>()=>[l.x,x(l.x,l.y)*2,-l.y],Vh=l=>()=>{let f=ll(l);return f&&[f[0],f[1]*2,-f[2]]},el=(l,f=.13)=>()=>{We(),ie&&Ts(),Ue=l,Ht.d=mn*f,Ht.e=Math.min(Ht.e,46);let y=ll(l);y&&(Ht.x=y[0],Ht.z=-y[2])};function nl(l){let f=Jo[l],y=performance.now(),E=l==="ski"||l==="quake"||l==="top",b=E?Math.floor(M/10):0;if(f&&f.M1===b&&y-f.at<(E?2e4:950)&&f.view===Gt)return f;let L=[],B=P(M),O=ln<.6,V=(Y,H)=>Math.hypot(Y-Ne.x,-H-Ne.z),$=Vs[l][0],dt="";if(l==="train"){let Y=new Set,H=[];o.each(B,(Q,q,rt)=>{if(o.mode(Q)!==0||!It(rt.x,rt.y))return;let yt=rt.x,gt=rt.y,st=o.about(Q,q,B);if(!st)return;let ee=m0.exec(st.line)?.[1];!O&&!ee||H.push([O?V(yt,gt):/IR|PE|GEX|BEX|VAE/.test(ee)?1:0,st,Q,q])}),H.sort((Q,q)=>Q[0]-q[0]||Q[1].line.localeCompare(q[1].line,"en",{numeric:!0})||Q[2]-q[2]);for(let[,Q,q,rt]of H){if(!O&&Y.has(Q.line))continue;Y.add(Q.line);let yt={k:"r",N:o,r:q,s:rt};if(L.push({id:q+":"+rt,t:"To "+Q.to,s:`Next stop ${Q.next}, ${A(Q.at)}`,fv:Q.line,ft:Q.to,tip:yt,pos:Vh(yt),go:el(yt)}),L.length>13)break}dt=O?"The ones closest to the middle of the map. Pick one to ride along.":"One of every long distance line. Pick one to ride along."}if(l==="bus"||l==="boat"){let Y=[],H=q=>q.each(B,(rt,yt,gt)=>{let st=q.mode(rt);(st===2||st===3?"boat":st===0?"":"bus")===l&&It(gt.x,gt.y)&&Y.push([O?V(gt.x,gt.y):(st===2?-9:0)-gt.z,q,rt,yt,gt.z,st])});H(o),l==="bus"&&H(c),Y.sort((q,rt)=>q[0]-rt[0]);let Q=new Set;for(let[,q,rt,yt,gt,st]of Y){let ee=q.about(rt,yt,B);if(!ee||Q.has(ee.line+ee.to))continue;Q.add(ee.line+ee.to);let wt={k:"r",N:q,r:rt,s:yt};if(L.push({id:(q===o?"r":"b")+rt+":"+yt,t:`${Oh[ee.mode]}${st===2||st===3?"":" "+ee.line} to ${ee.to}`,s:`Next stop ${ee.next}, ${A(ee.at)}`,fv:st===2?"Boat":_n(Math.round(gt*100)*10)+" m",ft:ee.to,tip:wt,pos:Vh(wt),go:el(wt,.09)}),L.length>13)break}dt=O?"The ones closest to the middle of the map.":l==="bus"?"The highest ones on the road.":"Boats first, then the highest cable cars."}if(l==="plane"){for(let[Y,H]of pi)if(Lt(H,de(),ze)&&It(ze.x,ze.y)){let Q={k:"p",id:Y},q=Math.hypot(ze.vx,ze.vy)*3600;L.push({id:Y,z:ze.h,t:`Flight ${Y}`,s:`${_n(Math.round(q/10)*10)} km/h${H.at(-1).type?", aircraft type "+H.at(-1).type:""}`,fv:_n(Math.round(ze.h*10)*100)+" m",ft:Y,tip:Q,pos:Vh(Q),go:el(Q,.3)})}L.sort((Y,H)=>Y.z-H.z),dt=yn.some(Y=>Math.abs(Y-de())<420)?"The lowest first. Many of them are taking off or landing.":M>u()+5?"Planes are only known up to now, there is no forecast for them.":"No planes were recorded at this time."}if(l==="quake"&&me){for(let Y of me.quakes)Y.m0<=Math.max(M,u())&&L.push({id:Y.t,m0:Y.m0,q:Y,t:Gh(Y),s:`${Ra(Y.m0,"").replace(/^./,H=>H.toUpperCase())} at ${A(Y.m0)}, ${g0(Y)}`,fv:Y.m.toFixed(1),ft:Qt==="quake"?Ra(Y.m0,"").replace(/^./,H=>H.toUpperCase()):"Earthquake",tip:{k:"q",q:Y},pos:tl({x:Y.p[0],y:Y.p[1]}),go:el({k:"q",q:Y},.2)});L.sort((Y,H)=>Qt==="quake"&&Ye.d.qs==="big"&&H.q.m-Y.q.m||H.m0-Y.m0),dt=`There were ${L.length} in the last 30 days. The number is the magnitude. Below 2.5 hardly anyone feels it.`}if(l==="top"&&I.F){$=Bh[Gt]||Bh[1];let Y=Z(),H=de(),Q=I.names.filter(gt=>!gt.hut&&It(gt.x,gt.y)),q=gt=>Q.map(st=>[st,gt(st)]).filter(st=>st[1]!=null).sort((st,ee)=>ee[1]-st[1]),rt=gt=>()=>{We(),as(gt)},yt=(gt,st,ee)=>L.push({id:Gt+gt[0].name,t:gt[0].nm,s:ee??`${_n(gt[0].h)} m high`,v:st,fv:st,ft:gt[0].nm,pos:tl(gt[0]),go:rt(gt[0])});if(Gt===1){for(let gt of Pa(q(st=>I.rain(st.x,st.y,H)).filter(st=>st[1]>.1),9,12)){let st=Ee(I.near(gt[0],0,H));yt(gt,Xe(gt[1],st),`${st?"Snow":"Rain"} ${Math.abs(M-u())<9?Qn(Re(gt[0]),1):"in an hour"}`)}dt=L.length?"How much falls in an hour.":"It is dry everywhere at this time."}if(Gt===2){let gt=q(st=>I.near(st,0,H));for(let st of Pa(gt,9,6))yt(st,Bt(st[1]));for(let st of Pa(gt.reverse(),9,6))yt(st,Bt(st[1]));dt="The six warmest, then the six coldest places."}if(Gt===3){for(let gt of Pa(q(st=>I.near(st,1,H)),9,12))yt(gt,Math.round(gt[1])+" km/h");dt="The strongest gusts of the hour."}if(Gt===4){let gt=me.snow.map(st=>[st,Math.max(0,st.hs+(I.deep(st.x,st.y,st.h/1e3,H)-I.deep(st.x,st.y,st.h/1e3,Y))*(H>Y+21600?1:0))]).sort((st,ee)=>ee[1]-st[1]);for(let[st,ee]of Pa(gt,5,12))L.push({id:st.id,t:st.nm,s:`${_n(st.h)} m high${st.new>2?`, ${st.new} cm new`:""}`,v:Math.round(ee)+" cm",fv:Math.round(ee)+" cm",ft:st.nm,pos:tl(st),go:rt(I.closest(st.x,st.y)[0])});dt=H>Y+21600?"Measured today, plus what the forecast adds.":"Measured at 200 snow stations."}}if(l==="ski"&&oe&&Me){let Y=Me.days[Ia()].a,H=Ye.d.sort in Qo?Ye.d.sort:"best",Q=Qo[H][1];$=`Ski areas ${jo()}`,dt={best:"Snow counts most, then sun, size, fresh snow and wind.",mid:"In the middle of the slopes.",fresh:"Fallen in the 24 hours before 8 in the morning.",sun:"Hours of sunshine between 9 and 16.",km:"All marked slopes together."}[H],oe.map(q=>[q,Y[q.ski-1],Q<0?q.all:Y[q.ski-1][Q]??0]).sort((q,rt)=>rt[2]-q[2]||rt[1][0]-q[1][0]).forEach(([q,rt,yt],gt)=>{let st=H==="best"?"":H==="mid"||H==="fresh"?yt+" cm":H==="sun"?yt.toFixed(1)+" h":Math.round(yt)+" km";L.push({id:q.ski,t:q.nm,s:H==="mid"?`${rt[1]} cm at the top, ${rt[3]} cm at the bottom`:H==="km"?`${q.nl} lifts, up to ${_n(q.hi)} m`:`${rt[1]} cm at the top, ${rt[5]==null?"":rt[5]<.1?"no sun":rt[5].toFixed(1)+" h sun"}`,v:st,fv:H==="best"?gt+1:st,ft:q.nm,n:gt+1,pos:tl(q),go:()=>{We(),as(q,.1)}})})}return Jo[l]={h:$,p:dt,L,at:y,M1:b,view:Gt}}let sf=0,Hh="";function La(l){let f=zt("list");if(document.body.classList.toggle("foc",!!Qt),document.body.classList.toggle("solo",!!Bi()),!Qt){f.hidden||(f.hidden=!0,Hh="");return}if(!me||!I.F||Qt==="ski"&&!Me)return;let y=nl(Qt),E=Vs[Qt][1],b=Qt==="ski"?40:14,L=y.L.slice(0,b).map((q,rt)=>`<li><button data-i="${rt}"><i style="--c:${E};--t:${Vs[Qt][2]}">${en(q.fv)}</i><span><b>${en(q.t)}</b><small>${en(q.s)}</small></span></button></li>`).join(""),B=Qt+y.h+y.p+L;if(B===Hh&&!l)return;let O=f.querySelector("ol"),V=O&&f.dataset.k===Qt?O.scrollTop:0;Hh=B,f.dataset.k=Qt,f.hidden=!1,f.style.setProperty("--bw",Math.max(30,...y.L.slice(0,b).map(q=>String(q.fv).length*7.9+12))+"px");let $=Qt==="ski"?Qo:Qt==="quake"?x0:null,dt=Qt==="quake"?Ye.d.qs||"new":Ye.d.sort in Qo?Ye.d.sort:"best",Y=document.activeElement?.closest?.("#list")&&document.activeElement.className;f.innerHTML=`<header><h2>${en(y.h)}</h2><button class="x" aria-label="Close the list">${iu}</button></header>${$?`<label class="so">Sort by <select>${Object.entries($).map(([q,rt])=>`<option value="${q}"${q===dt?" selected":""}>${rt[0]}</option>`).join("")}</select></label>`:""}<p>${en(y.p)}</p><ol>${L||""}</ol>${Qt==="ski"?`<button class="av" role="checkbox" aria-checked="${!!Ae.aval}">${on}<span>Show the avalanche danger</span></button>${Ae.aval&&Ua.danger||""}`:""}`,f.querySelector("ol").scrollTop=V,f.querySelector(".x").onclick=()=>{We(),Rr(null)},f.querySelector("ol").onclick=q=>{let rt=q.target.closest("[data-i]");rt&&(nl(Qt).L[+rt.dataset.i]?.go(),qe&&(Qt=null,Cr(),Zh()))};let H=f.querySelector("select");H&&(H.onchange=()=>{We(),Ye.d[Qt==="quake"?"qs":"sort"]=H.value,Ye.save(),Jo={},La(!0),Pn=0});let Q=f.querySelector(".av");Q&&(Q.querySelector("path").setAttribute("stroke","#1b2340"),Q.style.setProperty("--c",u0[3]),Q.onclick=()=>kh("aval")),Y==="x"&&f.querySelector(".x").focus({preventScroll:!0})}let qs=Array.from({length:qe?12:26},()=>{let l=document.createElement("div");return l.className="fl",l.innerHTML="<div><b></b><span></span></div>",l.style.opacity=0,zt("flags").append(l),{d:l,b:l.querySelector("b"),t:l.querySelector("span"),f:null,r:null}}),_0=l=>l&&Ue&&l.k===Ue.k&&(l.k==="q"?l.q===Ue.q:l.k==="p"?l.id===Ue.id:l.N===Ue.N&&l.r===Ue.r&&l.s===Ue.s);function v0(l){let f=[];if(me&&I.F)for(let E of Qt?[Qt]:["quake","top","ski"]){if(!Qt&&(!d0(E,Gt)||!Ae[E]||E==="ski"&&!Me)||Qt==="ski"&&!Me)continue;let b=nl(E).L;if(E==="quake"&&!Qt&&(b=b.filter(L=>L.m0>M-qt&&L.m0<=M)),E==="quake"&&Qt){let L=[];b=b.filter(({q:{p:B}})=>!L.some(O=>Math.hypot(O[0]-B[0],O[1]-B[1])<16*ln)&&L.push(B))}E==="top"&&Gt===2&&(b=[b[0],b[6],b[1],b[7],...b.slice(2,6),...b.slice(8)].filter(Boolean));for(let L of b.slice(0,Qt?E==="ski"?ln>.6?24:145:14:E==="ski"?40:E==="top"?4:5))(!ie||L.ft!==ie.nm)&&!_0(L.tip)&&f.push([E,L])}let y=[];for(let[E,b]of f){if(y.length>=qs.length)break;let L=b.pos();if(!L)continue;let[B,O,V]=ge(...L);if(V>1||B<8||B>ke-8||O<40||O>nn-20)continue;let $=String(b.fv).length*8.6+14,dt=b.ft.length*7.9+14,Y=null,H=!0;for(let[Q,q]of[[$+dt,!0],[$+2,!1]]){let rt=[B-13,O-46,B-13+Q,O-14];if(rt[2]<ke-6&&!l.some(yt=>rt[0]<yt[2]+3&&rt[2]>yt[0]-3&&rt[1]<yt[3]+2&&rt[3]>yt[1]-2)){Y=rt,H=q;break}}!Y||!H&&E==="ski"&&!Qt||(l.push(Y),y.push({k:E,q:b,key:E+b.id,wide:H}))}for(let E of qs)E.f&&!y.some(b=>b.key===E.f.key)&&(E.f=null,E.d.style.opacity=0);for(let E of y){let b=qs.find(B=>B.f?.key===E.key)||qs.find(B=>!B.f);if(!b)continue;let L=E.q.fv+"|"+E.q.ft+E.wide+E.k;b.tx!==L&&(b.tx=L,b.b.textContent=E.q.fv,b.t.textContent=E.q.ft,b.t.hidden=!E.wide,b.d.style.setProperty("--c",Vs[E.k][1]),b.d.style.setProperty("--t",Vs[E.k][2])),b.f=E,b.d.style.opacity=1}}let y0=()=>{for(let l of qs)if(l.f){let f=l.f.q.pos();if(!f){l.f=null,l.d.style.opacity=0;continue}let[y,E]=ge(...f);l.x=y,l.y=E,l.d.style.transform=`translate(${y.toFixed(1)}px,${E.toFixed(1)}px)`}},rf="",il=!0,Ys=(l,f)=>{$s[l].t!==f&&($s[l].v.textContent=$s[l].t=f)};function Da(){Ys("train",_n(Ln.train)),Ys("bus",_n(Ln.bus+Ln.tram)),Ys("boat",_n(Ln.boat+Ln.cable));let l=de();Ys("plane",yn.some(E=>Math.abs(E-l)<420)?_n(Ln.plane):"only live");let f=I.F&&Na(M);f&&Gt===0&&f[0]+f[1]>=.5!==il&&(il=!il,Ua(),Ss()),Ys("fall",f?Math.round(f[0]+f[1])+"%":""),Ys("quake",me?_n(me.quakes.filter(E=>E.m0<=M&&E.m0>M-qt).length):""),Ys("ski",oe?oe.length:""),Qt&&performance.now()-sf>1e3&&(sf=performance.now(),La());let y=Gt+"|"+Math.floor(M/60)+(me?.rain.base||"");y!==rf&&(rf=y,Ua())}let Na=l=>{let f=Le((g(l)/1e3-I.map.t0)/3600,0,I.map.n-1.001),y=f|0;return I.wet[y].map((E,b)=>sn(E,I.wet[y+1][b],f-y))};function Ua(){let l=(L,B,O,V,$,dt=150)=>{let Y=[`${wr(af(L,B))} 0%`];for(let H of Nh[L])H[0]>B&&H[0]<O&&Y.push(`${wr(H.slice(1))} ${((H[0]-B)/(O-B)*100).toFixed(1)}%`);return Y.push(`${wr(af(L,O))} 100%`),`<div style="--w:${dt}px"><span>${$}</span><i class="bar" style="background:linear-gradient(90deg,${Y.join(",")})"></i><span class="tk">${V.map(([H,Q])=>`<span style="left:${((H-B)/(O-B)*100).toFixed(1)}%">${Q}</span>`).join("")}</span></div>`},f=L=>(40+60*Math.log2(1+L))/255,y=qe?210:270,E=()=>l("rainC",.17,1,[[f(.4),"light"],[f(9),"heavy"]],"Rain",qe?110:130)+l("snowC",.17,.85,[[f(.4),"light"],[f(4),"heavy"]],"Snowfall",qe?110:130),b=me?.aval?`<div class="lv"><span>Until ${Ra(_(me.aval.end))} at ${A(_(me.aval.end))}</span><div>${[1,2,3,4,5].map(L=>`<i style="background:${u0[L]}"></i>`).join("")}</div><span class="tk2"><span>low</span><span>very high</span></span></div>`:"";if(Ua.danger=b,Gt===Yn){zt("key").innerHTML=`<div class="sl">${[["#0d5cfa","Easy"],["#eb1724","Medium"],["#0d0f1a","Hard"],["#5c6e99","Lift"]].map(([L,B])=>`<span><i style="background:${L}"></i>${B}</span>`).join("")}</div>`+(Ae.aval&&Qt!=="ski"?b:"");return}zt("key").innerHTML=Gt===0?Ae.fall&&il?E():"":Gt===1?E():Gt===2?l("tempC",-22,34,[-20,-10,0,10,20,30].map(L=>[L,Bt(L)]),"Temperature",y):Gt===3?l("windC",0,140,[0,30,60,90,120].map(L=>[L,L]),"Strongest gusts, km/h",y):l("deepC",0,330,[[4,0],[50,50],[100,100],[200,200],[300,300]],"Snow on the ground, cm",y)}let M0=l=>{let f=[];for(let E of me.stations){let b=I.air(E.X,E.Y,0,l)[0],L=I.air(E.X,E.Y,1,l)[0]-b;L<-1&&f.push(-b/L)}f.sort((E,b)=>E-b);let y=f[f.length>>1]*1e3;return y>300&&y<6e3?`It is 0\xB0 at a height of about ${_n(Math.round(y/100)*100)} m.`:y<=300?"It is freezing almost everywhere.":"There is no frost anywhere."},af=(l,f)=>{let y=Nh[l],E=0;for(;E<y.length-2&&f>y[E+1][0];)E++;let b=Le((f-y[E][0])/(y[E+1][0]-y[E][0]));return[1,2,3].map(L=>sn(y[E][L],y[E+1][L],b))},Wh=-1e9,Xh=null;function of(){if(!I.F||performance.now()-Wh<24e4)return;Wh=performance.now();let l=176,f=116,y=new Uint8Array(l*f*4),E=document.createElement("canvas");E.width=l,E.height=f;let b=E.getContext("2d"),L=b.createImageData(l,f);Xh||(Xh=new kn(l,f,{samples:4}));let B=[ye.slice(),nt.aspect,At.res.value.clone()],O=ot.children.filter(H=>H.renderOrder>1.5&&H.visible);O.forEach(H=>H.visible=!1),nt.clearViewOffset(),nt.aspect=l/f,Yh({x:60,z:12,d:600,a:-4,e:62}),At.res.value.set(l,f);let V=u(),$=M;M=V,uu();let dt=At.av.value,Y=At.dim.value;At.av.value=At.dim.value=0,Gs.forEach((H,Q)=>{ye.forEach((q,rt)=>ye[rt]=rt+1===Q?1:0),Ir=-1,Oa(),$h(V),J.setRenderTarget(Xh),J.clear(),J.render(ot,nt),J.readRenderTargetPixels(Xh,0,0,l,f,y),J.setRenderTarget(null);for(let q=0;q<f;q++)L.data.set(y.subarray((f-1-q)*l*4,(f-q)*l*4),q*l*4);for(let q=3;q<L.data.length;q+=4)L.data[q]=255;b.putImageData(L,0,0),zt("maps").children[Q].firstChild.style.backgroundImage=`url(${E.toDataURL("image/jpeg",.9)})`}),At.av.value=dt,At.dim.value=Y,M=$,O.forEach(H=>H.visible=!0),B[0].forEach((H,Q)=>ye[Q]=H),nt.aspect=B[1],At.res.value.copy(B[2]),Ir=-1,Oa(),$h(M),uu()}let ze={},lf={train:"train",tram:"bus",bus:"bus",boat:"boat",cable:"boat"},gi=!0;function cf(l){let f=P(l),y=ln,E=3.2;Ve.n=an.n=vn.n=rn.n=0,Ln.train=Ln.bus=Ln.tram=Ln.boat=Ln.cable=0;let b=[.12,.12,.1,.3];o.each(f,(Y,H,Q)=>{let q=o.mode(Y),rt=h0[q],yt=Q.x,gt=Q.y,st=Q.z;if(!It(yt,gt)||(Ln[rt]++,!Ms(lf[rt])))return;let ee=Vo[rt],wt=b[q],re=q===1?.55:q===3?.5:q===0?1:.8;if(Vn(an,yt,st*2+wt,-gt,ee,re),q===3||q===1&&y>.6)return;let Ce=q===0?6:3,Je=yt,Wn=gt,Ri=st,ei=0;for(let vi=1;vi<=Ce;vi++){let pn=vi/Ce,Ke=o.where(Y,H,f-E*pn);if(!Ke)break;(Ke.x!==Je||Ke.y!==Wn)&&G(Ve,Je,Ri*2+wt,-Wn,ei,Ke.x,Ke.z*2+wt,-Ke.y,pn,ee,re),Je=Ke.x,Wn=Ke.y,Ri=Ke.z,ei=pn}}),c.each(f,(Y,H,Q)=>{It(Q.x,Q.y)&&(Ln.bus++,Ms("bus")&&Vn(rn,Q.x,Q.z*2+.1,-Q.y,Vo.bus,1))});let L=g(l)/1e3,B=0,O=0;if(yn.length)for(let Y of pi.values()){if(!Lt(Y,L,ze)||B>=200)continue;let H=ze.x,Q=ze.y,q=ze.h,rt=ze.f,yt=It(H,Q);if(yt&&O++,!Ms("plane")||H<-135||H>255||Q<-145||Q>118)continue;let gt=rt*(yt?1:.5);Oe.array.set([H,q*2,-Q,0],B*4),Dt.array.set([Math.atan2(ze.vx,ze.vy),gt],B*2),B++,yt&&G(vn,H,q*2,-Q,.55,H,x(H,Q)*2,-Q,.97,[1,1,1],.55);let st=H,ee=Q,wt=q,re=0;for(let Ce=1;Ce<=5;Ce++){let Je=Ce/5;if(!Lt(Y,L-150*Je,ze))break;G(vn,st,wt*2,-ee,re*.9+.1,ze.x,ze.h*2,-ze.y,Je*.9+.1,[gt,gt,gt],1),st=ze.x,ee=ze.y,wt=ze.h,re=Je}}Ln.plane=O,Fe.instanceCount=B,Oe.needsUpdate=Dt.needsUpdate=!0;let V=0,$=Qt==="quake",dt=$?31*qt:qt;if(me&&Ms("quake"))for(let Y of me.quakes){let H=l-Y.m0;if(H<0||H>dt||V>=100)continue;let[Q,q]=Y.p;mt.array.set([Q,x(Q,q)*2+.3,-q,(1-.55*H/dt)*Ze(0,4,H)],V*4),Pt.array[V++]=(4+5.5*Math.max(0,Y.m))*(1+1.2*Math.exp(-H/40))}Mt.instanceCount=V,mt.needsUpdate=Pt.needsUpdate=!0,In(Ve),In(an),In(vn),In(rn)}let Jn=l=>[1,3,5].map(f=>parseInt(l.slice(f,f+2),16)/255),sl=[[-14,Jn("#0a1330"),Jn("#152352")],[-7,Jn("#141d4d"),Jn("#2c3478")],[-1.5,Jn("#2b3b7d"),Jn("#6a4c86")],[3,Jn("#2e5796"),Jn("#6d6b9b")],[10,Jn("#2766a8"),Jn("#3f7fbb")],[40,Jn("#2369b4"),Jn("#3f86c6")]],Ir=-1,ti=0,Fa=0,hf="",uf=[Jn("#0b1531"),Jn("#152347")],Oa=()=>{Fa=ye.reduce((l,f)=>l+f,0),At.view.value.set(ye[0],ye[1],ye[2],ye[3]),At.v5.value=ye[4],At.lite.value=Math.max(Fa,At.night.value)},S0=document.documentElement.style;function $h(l){if(Math.abs(l-Ir)<.25)return;Ir=l;let f=Ze(0,1,Fa),y=g(l);At.sunW.value.copy(nf(y,6.1)),At.sunE.value.copy(nf(y,10.5)),ti=Math.asin(nf(y,8.2).y)/br;let E=1-Ze(0,16,ti),b=Ze(-3,9,ti),L=1-Ze(-9,1,ti);At.sunC.value.set(1,sn(.93,.47,E*E),sn(.83,.2,Math.pow(E,1.2))).multiplyScalar(sn(3.3,2.5,Ze(12,50,ti))*Ze(-1.4,2.6,ti));let B=Math.exp(-(((ti+2)/5)**2));At.skyC.value.set(.3+.1*B,.43-.04*B,.76).multiplyScalar(.035+.72*b+.2*B),At.night.value=L,At.glow.value=sn(1-Ze(-6,2,ti),1,f),At.lamps.value=1-Ze(-6,1.5,ti);let O=0;for(;O<sl.length-2&&ti>sl[O+1][0];)O++;let[V,$,dt]=sl[O],[Y,H,Q]=sl[O+1],q=Le((ti-V)/(Y-V)),rt=$.map((gt,st)=>sn(sn(gt,H[st],q),uf[0][st],f)),yt=dt.map((gt,st)=>sn(sn(gt,Q[st],q),uf[1][st],f));At.bg0.value.set(...rt),At.bg1.value.set(...yt),At.wa.value.set(...yt.map((gt,st)=>sn(gt*.95+.03,[.62,.6,.66][st],.12+.38*b)));{let gt=wr(rt.map((st,ee)=>sn(st,yt[ee],.3)));gt!==hf&&S0.setProperty("--bg",hf=gt)}document.body.classList.toggle("sun",ti>4.5&&Fa<.5&&!Bi()),Oa(),ce.material.uniforms.col.value.set(...L>.5?[1,.66,.6]:[.45,.05,.05],.2),Fa<.99&&(J.setRenderTarget(Wt),J.render(kt,Yt),J.setRenderTarget(null))}let ke=1,nn=1,mn=700,ln=1,qh=[],Ne={x:42,z:9,d:700,a:0,e:56},Ht={...Ne},xi={x:42,z:9,a:-4,e:54},df=[],Yh=l=>{let f=l.a*br,y=l.e*br;nt.position.set(l.x+l.d*Math.cos(y)*Math.sin(f),l.d*Math.sin(y),l.z+l.d*Math.cos(y)*Math.cos(f)),nt.near=l.d*.08,nt.far=l.d*3+900,nt.lookAt(l.x,0,l.z),nt.updateProjectionMatrix(),nt.updateMatrixWorld()};function Ba(l){ke=innerWidth,nn=innerHeight;let f=ke<=760;xi.e=f?66:54;let y=Math.min(devicePixelRatio||1,2,Math.sqrt((qe?4e6:65e5)/(ke*nn)));l!=="list"&&(J.setPixelRatio(y),J.setSize(ke,nn,!1)),At.res.value.set(ke*y,nn*y),At.scr.value.set(ke,nn),At.dpr.value=y,Ss();let E=q=>{let rt=zt(q).getBoundingClientRect();return[rt.left-6,rt.top-6,rt.right+6,rt.bottom+6]},b=document.querySelector("footer").getBoundingClientRect(),L=E("top"),B=E("maps");L[3]=Math.max(L[3],zt("find").getBoundingClientRect().bottom+(nn>560||f?61:6)),nt.aspect=ke/nn,nt.clearViewOffset();let O=[];for(let q of e)for(let rt=0;rt<q.length;rt+=12)O.push([q[rt][0]/1e3,x(q[rt][0]/1e3,q[rt][1]/1e3)*2,-q[rt][1]/1e3],[q[rt][0]/1e3,-3,-q[rt][1]/1e3]);df=O;let V=q=>(Yh({...xi,d:q}),O.map(rt=>(ne.set(...rt).project(nt),[(ne.x+1)/2*ke,(1-ne.y)/2*nn]))),$=f?[6,L[3]-8,ke-6,Qt?E("list")[1]-2:B[1]-74]:[ke*.012,10,ke*.988,b.top-8],dt=f?[]:[L,B,E(Qt?"list":"layers")],Y=330,H=null;for(;Y<3500&&!H;Y*=1.02){let q=V(Y),rt=1e9,yt=-1e9,gt=1e9,st=-1e9;for(let[Ce,Je]of q)rt=Math.min(rt,Ce),yt=Math.max(yt,Ce),gt=Math.min(gt,Je),st=Math.max(st,Je);let ee=$[2]-$[0]-(yt-rt),wt=$[3]-$[1]-(st-gt);if(ee<0||wt<0)continue;let re=9;for(let Ce=0;Ce<=10;Ce++)for(let Je=0;Je<=10;Je++){let Wn=$[0]+ee*Ce/10-rt,Ri=$[1]+wt*Je/10-gt,ei=Math.abs(Ce/10-.5)+Math.abs(Je/10-.55);ei<re&&!q.some(([vi,pn])=>dt.some(Ke=>vi+Wn>Ke[0]-14&&vi+Wn<Ke[2]+14&&pn+Ri>Ke[1]-10&&pn+Ri<Ke[3]+10))&&(re=ei,H=[-Wn,-Ri])}}Y/=1.02,Jh=H||[0,0];let Q=mn;mn=Y,xi.d=Y,l==="list"?Ht.d>Q*.85&&(Ht.d*=mn/Q):l?(Object.assign(Ht,xi),Object.assign(Ne,xi)):(Ht.d*=mn/Q,Ne.d*=mn/Q),rs(),gi=!0,Pn=0}let Zh=()=>{mn!==700&&!fn?Ba("list"):Ss()},Ss=()=>{qh=fn?[zt("big").firstElementChild,zt("big").lastElementChild].map(l=>{let f=l.getBoundingClientRect();return[f.left-10,f.top-10,f.right+10,f.bottom+24]}):["top","maps","layers","list","key","card"].map(l=>zt(l)).concat(document.querySelector("footer"),document.querySelector("#zoom>div:last-child")).filter(l=>l.offsetWidth&&getComputedStyle(l).visibility!=="hidden"&&!fn).map(l=>{let f=l.getBoundingClientRect();return[f.left-8,f.top-6-0,f.right+8,f.bottom+6]})},Jh=[0,0],Zs=(l,f)=>{ne.set(l/ke*2-1,1-f/nn*2,.5).unproject(nt).sub(nt.position);let y=-nt.position.y/ne.y;return y>0?[nt.position.x+ne.x*y,nt.position.z+ne.z*y]:null},Js=()=>{Ht.d=Le(Ht.d,mn*.035,mn*1.25),Ht.e=Le(Ht.e,18,88),Ht.x=Le(Ht.x,-112,232),Ht.z=Le(Ht.z,-92,122)},ns=new Map,ff=!1,ka=0,Ks=null,ki=performance.now(),Ue=null,We=()=>{ki=performance.now(),U==="intro"&&(M=u(),U="live")};z.oncontextmenu=l=>l.preventDefault(),z.onpointerdown=l=>{z.setPointerCapture(l.pointerId),ns.set(l.pointerId,[l.clientX,l.clientY]),ff=l.button===2||l.shiftKey||l.ctrlKey,ka=0,Ks=null,z.classList.add("drag"),We()},z.onpointermove=l=>{let f=ns.get(l.pointerId);if(!f){Ci=[l.clientX,l.clientY];return}let y=l.clientX-f[0],E=l.clientY-f[1];if(ns.size===1&&(ka+=Math.abs(y)+Math.abs(E),ka>4))if(Ci=null,ff)Ht.a-=y*.28,Ht.e+=E*.22;else{Ue=null;let b=Zs(f[0],f[1]),L=Zs(l.clientX,l.clientY);b&&L&&(Ht.x+=Le(b[0]-L[0],-60,60),Ht.z+=Le(b[1]-L[1],-60,60),Ne.x+=Le(b[0]-L[0],-60,60),Ne.z+=Le(b[1]-L[1],-60,60))}if(f[0]=l.clientX,f[1]=l.clientY,ns.size===2){ka=99;let[b,L]=[...ns.values()],B=Math.hypot(b[0]-L[0],b[1]-L[1]),O=Math.atan2(L[1]-b[1],L[0]-b[0]),V=(b[1]+L[1])/2;if(Ks){Ht.d*=Ks[0]/B;let $=O-Ks[1];$>3&&($-=2*Math.PI),$<-3&&($+=2*Math.PI),Ht.a+=$/br,Ht.e+=(V-Ks[2])*.16}Ks=[B,O,V]}Js(),We()},z.onpointerup=z.onpointercancel=l=>{if(ns.delete(l.pointerId),Ks=null,ns.size||z.classList.remove("drag"),ka<=4&&l.type==="pointerup"){if(Ci=[l.clientX,l.clientY],gf(),ol)ol.q.go();else if(Dn?.k==="a")as(Dn.a,.1);else if(Dn&&Dn.k!=="q")Ue=Dn,ie&&Ts(),Ht.d=Math.min(Ht.d,mn*.13),Ht.e=Math.min(Ht.e,44);else if(Ue=null,!Dn&&I.places.length){let f=Zs(l.clientX,l.clientY),y=f;for(let E=0;f&&E<3;E++){let b=x(y[0],-y[1])*2,L=[nt.position.x,nt.position.y,nt.position.z],B=(L[1]-b)/L[1];y=[L[0]+(f[0]-L[0])*B,L[2]+(f[1]-L[2])*B]}if(y&&It(y[0],-y[1])){let[E,b]=I.closest(y[0],-y[1]);b<9&&as(E,.4,!0)}}l.pointerType==="touch"&&(Ci=Ue?null:Ci)}},z.onpointerleave=()=>{Ci=null},z.ondblclick=l=>{We();let f=Zs(l.clientX,l.clientY);f&&(Ht.d*=.5,Ht.x=f[0],Ht.z=f[1],Js())},z.addEventListener("wheel",l=>{l.preventDefault(),We();let f=Zs(l.clientX,l.clientY),y=Ht.d;if(Ht.d*=Math.exp(Le(l.deltaY*(l.deltaMode?24:1),-160,160)*(l.ctrlKey?.009:.0022)),Js(),f&&!Ue){let E=1-Ht.d/y;Ht.x+=(f[0]-Ht.x)*E,Ht.z+=(f[1]-Ht.z)*E,Js()}},{passive:!1});let rl=l=>{We(),Ht.d*=l,Js()};zt("in").onclick=()=>rl(.62),zt("out").onclick=()=>rl(1/.62);let za=zt("zr"),Kh=.035;za.oninput=()=>{We(),Ht.d=mn*Math.pow(Kh,za.value/100),Js()};let al=()=>{Ue=null,Ts(),Object.assign(Ht,xi),Ne.a=((Ne.a+180)%360+360)%360-180};zt("home").onclick=()=>{We(),al()};let pf=0,Pr=l=>{let f=zt("say");f.textContent=l,f.style.opacity=1,clearTimeout(pf),pf=setTimeout(()=>f.style.opacity=0,5200)};zt("me").onclick=()=>{if(We(),!navigator.geolocation)return Pr("This browser cannot share a location. Type your town instead.");Pr("Looking for your location"),navigator.geolocation.getCurrentPosition(l=>{let[f,y]=Uh(l.coords.longitude,l.coords.latitude);if(!It(f,y))return Pr("You are outside Switzerland, so the map stays on the whole country.");let[E]=I.closest(f,y,2);zt("say").style.opacity=0,E&&as(E,.12)},()=>{Pr("The browser did not share your location. Type your town instead."),zt("q").focus()},{timeout:12e3,maximumAge:6e5})};let mf="",b0=()=>{let l=Zs(ke/2-50,nn/2),f=Zs(ke/2+50,nn/2);if(!l||!f)return;let y=Math.hypot(l[0]-f[0],l[1]-f[1])/100,E=.5;for(let O of[1,2,5,10,20,50,100])O/y<=115&&(E=O);let b=Math.round(E/y),L=E+b*1e3;L!==mf&&(mf=L,zt("scale").firstElementChild.textContent=E<1?"500 m":E+" km",zt("scale").lastElementChild.style.width=b+"px");let B=Math.round(Math.log(Le(Ne.d/mn,Kh,1))/Math.log(Kh)*100);return document.activeElement!==za&&+za.value!==B&&(za.value=B),y};zt("lay").onclick=()=>{We(),document.body.classList.toggle("lay")};let Ci=null,Dn=null,js=zt("tip"),ol=null;function gf(){if(Dn=ol=null,z.style.cursor="",!Ci)return;let[l,f]=Ci;for(let B of qs)if(B.f&&l>B.x-14&&l<B.x-14+B.d.firstChild.offsetWidth&&f>B.y-48&&f<B.y-4){ol=B.f,Dn=B.f.q.tip||null,z.style.cursor="pointer";return}let y=(qe?22:14)*sn(1,.5,Ze(.3,.8,ln)),E=P(M),b=(B,O,V,$,dt=0)=>{let Y=ge(B,O,V),H=Math.hypot(Y[0]-l,Y[1]-f)+dt;if(H<y&&Y[2]<1)return y=H,Dn=$(),!0},L=qe&&ln>.35&&!Bi();if(!L)for(let B=0;B<Fe.instanceCount;B++){let O=B*4;b(Oe.array[O],Oe.array[O+1],Oe.array[O+2],()=>({k:"p",x:Oe.array[O],y:-Oe.array[O+2]}))}if(Dn){let B=1;for(let[O,V]of pi)if(Lt(V,g(M)/1e3,ze)){let $=Math.hypot(ze.x-Dn.x,ze.y-Dn.y);$<B&&(B=$,Dn.id=O)}Dn.id||(Dn=null)}if(L||o.each(E,(B,O,V)=>{let $=h0[o.mode(B)];Ms(lf[$])&&It(V.x,V.y)&&b(V.x,V.z*2,-V.y,()=>({k:"r",N:o,r:B,s:O}))}),!L&&Ms("bus")&&ln<.7&&c.each(E,(B,O,V)=>{It(V.x,V.y)&&b(V.x,V.z*2,-V.y,()=>({k:"r",N:c,r:B,s:O}),3)}),Gt===Yn&&oe&&Ae.ski)for(let B of oe)b(B.x,x(B.x,B.y)*2,-B.y,()=>({k:"a",a:B}),1);if(me&&Ms("quake"))for(let B of me.quakes)B.m0<=M&&B.m0>M-(Qt==="quake"?31*qt:qt)&&b(B.p[0],x(...B.p)*2,-B.p[1],()=>({k:"q",q:B}),2)}function ll(l){if(l.k==="a")return[l.a.x,x(l.a.x,l.a.y),l.a.y];if(l.k==="q")return[l.q.p[0],x(...l.q.p),l.q.p[1]];if(l.k==="p"){let y=pi.get(l.id);return y&&Lt(y,g(M)/1e3,ze)?[ze.x,ze.h,ze.y]:null}let f=l.N.where(l.r,l.s,P(M));return f?[f.x,f.z,f.y]:null}function w0(l){if(l.k==="a"){let y=Me.days[Ia()].a[l.a.ski-1];return`<b>${en(l.a.nm)}</b>${y[1]} cm of snow at the top, ${Math.round(l.a.all)} km of slopes`}if(l.k==="q"){let y=Math.round(l.q.km);return`<b>Earthquake, magnitude ${l.q.m}</b>${en(Gh(l.q))}<br>${A(l.q.m0)}, ${y?`${y} km deep`:"near the surface"}`}if(l.k==="p"){let y=Math.hypot(ze.vx,ze.vy)*3600;return`<b>Flight ${en(l.id)}</b>${_n(Math.round(ze.h*10)*100)} m high, ${_n(Math.round(y/10)*10)} km/h${pi.get(l.id)?.at(-1).type?`<br>Aircraft type ${en(pi.get(l.id).at(-1).type)}`:""}`}let f=l.N.about(l.r,l.s,P(M));return f?`<b>${Oh[f.mode]}${f.mode===2||f.mode===3?"":" "+en(f.line)}${f.to?" to "+en(f.to):""}</b>Next stop ${en(f.next)}, ${A(f.at)}`:""}let Ga=zt("mark"),cl="";function T0(){let l=Ue||!fn&&Dn,f=l&&ll(l);if(fn&&f){let[O,V]=ge(f[0],f[1]*2,-f[2]);js.style.opacity=0,Ga.style.opacity=1,Ga.style.transform=`translate(${O.toFixed(1)}px,${V.toFixed(1)}px)`,cl="";return}if(!f){Ue&&!fn&&(Ue=null),js.style.opacity=Ga.style.opacity=0,cl="";return}let y=w0(l);y!==cl&&(js.innerHTML=cl=y);let[E,b]=ge(f[0],f[1]*2,-f[2]),L=js.offsetWidth,B=js.offsetHeight;js.style.transform=`translate(${Le(E+20,8,ke-L-8).toFixed(1)}px,${Le(b-B-18,8,nn-B-8).toFixed(1)}px)`,js.style.opacity=1,Ga.style.opacity=1,Ga.style.transform=`translate(${E.toFixed(1)}px,${b.toFixed(1)}px)`}let Qs=zt("t"),A0=zt("knob"),jh=zt("clock"),is=zt("line"),xf=44,_f=24,Kn=0,Qh="",jn=0,Un=1,Lr=qt,_i=0,zi=0,Sn=null,hl=[],tu="",bs=()=>I.map?_(I.map.t0+(I.map.n-1)*3600)-1:u(),ss=l=>(l-jn)/Un*Kn,eu=l=>jn+Le(l/Kn)*Un;function vf(){Kn=is.clientWidth,Lr=Kn<480?480:qt;let l=u();Un=Math.min(bs()-l+Lr,Math.max(Kn/(Kn<480?4.3:5),48)*60);let f=Lr-qt,y=Math.max(0,bs()-Un-l+Lr);_i=Le(_i,f,y),zi=Le(zi,f,y),jn=l-Lr+_i}let E0=["Z\xFCrich","Gen\xE8ve","Basel","Bern","Lausanne","Luzern","St. Gallen"],ul=null;async function C0(){let l=me.map.run,f=E0.map(y=>I.names.find(E=>E.name===y)).filter(Boolean);if(!(ul&&f[0].v?.run===l))try{await Promise.all(f.map(async y=>{y.v?.run!==l&&(y.v=await ts(fi+"live/place?i="+y.i))})),ul=f,tu="",rs()}catch(y){console.warn(y.message)}}function R0(l){let f=(ul||[]).map($=>pl(l,$)).filter(Boolean);if(!f.length)return null;let y=$=>f.reduce((dt,Y)=>dt+Y[$],0)/f.length,E=y("S"),b=0,L=0,B=0;for(let $=7;$<20;$++){let dt=I.wet[Math.round((g(l)/1e3+$*3600-I.map.t0)/3600)];dt&&(b+=dt[0],L+=dt[1],B++)}b/=B||1,L/=B||1;let O=b>=9||L>=9,V=$=>$<9?0:$<22?1:$<45?2:3;return{lo:y("lo"),hi:y("hi"),l:{s:O?0:E>1.5?2:E>.45?1:0,c:O?2:E>1.75?0:E>.9?1:2,r:V(b),f:V(L),t:0,g:!O&&y("fog")>.5?1:0}}}let yf=(l,f)=>Math.floor(u()/qt)===Math.floor(l/qt)?"Today":R(l,f),Mf=l=>{We(),Ue=null,ws(Math.floor(u()/qt)*qt===l?u():l+720)};function I0(){if(!I.map)return;let l=[ie?.i,!!ie?.v,Math.floor(u()/60),me.map.run,!!ul].join();if(l!==tu){tu=l,zt("days").textContent="",hl=[];for(let f=Math.floor((u()-qt)/qt)*qt;f<bs()-60;f+=qt){let y=document.createElement("button"),E=ie?pl(f):R0(f);y.className="d",y.innerHTML=`${E?Ta(E.l):""}<span></span>${E?`${Bt(E.lo)===Bt(E.hi)?"":`<em>${Bt(E.lo)}</em> `}<b>${Bt(E.hi)}</b>`:""}`,y.setAttribute("aria-label",`${R(f,"long")}${E?`, ${Bt(E.lo)} to ${Bt(E.hi)}`:""}`);let b={m:f,e:y,n:y.querySelector("span")};y.onclick=L=>{L.detail||Mf(f)},y.day=f,zt("days").append(y),hl.push(b)}}for(let f of hl){let y=Math.max(0,ss(f.m)),E=Math.min(Kn,ss(f.m+qt)),b=E-y;if(f.e.hidden=b<40,b<40)continue;f.e.style.transform=`translateX(${y.toFixed(1)}px)`,f.e.style.width=b.toFixed(1)+"px",f.e.classList.toggle("first",y<1);let L=b<66?0:b<88?1:b<118?4:b<176?2:3;f.z!==L&&(f.z=L,f.e.dataset.z=L,f.n.textContent=yf(f.m,L===3?"long":"short"))}}function rs(){vf();let l=zt("strip"),f=Kn,y=xf,E=Math.min(2,devicePixelRatio||1);if(!f)return;l.width!==Math.round(f*E)&&(l.width=Math.round(f*E),l.height=(xf+_f)*E);let b=l.getContext("2d");b.setTransform(E,0,0,E,0,0),b.clearRect(0,0,f,y+_f);let[L,B]=ie?wa(ie.x,ie.y):[8.2,46.8],O=Z(),V=ss(u());b.save(),b.beginPath(),b.roundRect(0,0,f,y,7),b.clip(),b.fillStyle="rgba(3,8,26,.42)",b.fillRect(0,0,f,y);for(let H=0;H<f;H+=2){let Q=Ze(-7,6,zo(g(jn+(H+1)/f*Un),L,B));Q>.01&&(b.fillStyle=`rgba(150,186,240,${(.27*Q).toFixed(3)})`,b.fillRect(H,0,2,y))}if(I.map){for(let H=0;H<I.map.n-1;H++){let Q=I.map.t0+H*3600,q=ss(_(Q)),rt=ss(_(Q+3600));if(rt<0||q>f)continue;let yt,gt;if(ie){let re=I.mm(ie,Q+1700,O),Ce=Ee(I.val(ie,0,Q+1800,O));yt=Ce?0:re,gt=Ce?re:0,yt=yt<.06?0:Math.sqrt(Le(yt/7)),gt=gt<.06?0:Math.sqrt(Le(gt/5))}else{let re=I.wet[H],Ce=I.wet[H+1];yt=(re[0]+Ce[0])/200,gt=(re[1]+Ce[1])/200,yt=yt<.008?0:yt*.93+.04,gt=gt<.008?0:gt*.93+.04}let st=yt*(y-4),ee=gt*(y-4),wt=Math.max(1,rt-q-1);b.globalAlpha=rt<V?.5:1,b.fillStyle=P0,b.fillRect(q,y-st,wt,st),b.fillStyle=L0,b.fillRect(q,y-st-ee,wt,ee)}if(b.globalAlpha=1,ie){let H=[],Q=99,q=-99;for(let yt=0;yt<=f;yt+=3){let gt=I.val(ie,0,g(jn+yt/f*Un)/1e3,O);H.push([yt,gt]),Q=Math.min(Q,gt),q=Math.max(q,gt)}let rt=yt=>7+(q-yt)/Math.max(6,q-Q)*(y-16);b.beginPath(),H.forEach(([yt,gt],st)=>b[st?"lineTo":"moveTo"](yt,rt(gt))),b.lineJoin="round",b.strokeStyle="rgba(8,14,38,.6)",b.lineWidth=4,b.stroke(),b.strokeStyle="#fff",b.lineWidth=2,b.stroke()}}let $=Un/60,dt=f/$;b.fillStyle="rgba(243,246,255,.2)";for(let H=Math.ceil(jn/qt)*qt;H<jn+Un;H+=qt){let Q=ss(H);Q>2&&b.fillRect(Math.round(Q),0,1,y)}b.restore(),V>0&&V<f&&(b.fillStyle="rgba(243,246,255,.75)",b.fillRect(V-.5,0,1,y),b.beginPath(),b.moveTo(V-4.5,0),b.lineTo(V+4.5,0),b.lineTo(V,6),b.fill()),b.fillStyle="rgba(243,246,255,.74)",b.font="400 13px Geologica, sans-serif",b.textAlign="center";let Y=dt*6>=27?360:720;for(let H=Math.ceil(jn/Y)*Y;H<jn+Un;H+=Y){if(H%qt===0)continue;let Q=ss(H);Q>9&&Q<f-9&&b.fillText(A(H).slice(0,2),Q,y+17)}I0(),Qh=""}let P0="#5ba8ff",L0="#f69ee8";function D0(l){let f=u()-Lr;if(Sn){if(Sn.on){let E=Sn.x>Kn-26?1:Sn.x<26?-1:0;if(E){let b=_i;_i=zi=_i+E*l*Un*.45,vf(),Math.abs(_i-b)>.5&&(rs(),ws(eu(Sn.x)),tr(Sn.x))}}return}let y=W??M;y>jn+Un+.5?zi=y-Un*.62-f:y<jn-.5?zi=y-Un*.2-f:U==="live"&&(zi=0),Math.abs(zi-_i)>.5&&(_i+=(zi-_i)*(1-Math.exp(-l*7)),Math.abs(zi-_i)<2&&(_i=zi),rs())}let Dr=zt("peek"),nu=zt("ghost");function tr(l){if(l==null||!I.map){Dr.style.opacity=nu.style.opacity=0;return}let f=Le(eu(l),u()-qt,bs()),y=g(f)/1e3,E=Z(),b;if(ie){let O=I.val(ie,0,y,E),V=I.mm(ie,y,E),$=Ee(O);b=`${Bt(O)}, ${V>.05?`${Xe(V,$)} ${$?"snow":"rain"} an hour`:"dry"}`}else{let[O,V]=Na(f).map(Math.round);b=O+V<1?"Dry almost everywhere":[O>=1&&`Rain on ${O}%`,V>=1&&`${O>=1?"snow":"Snow"} on ${V}%`].filter(Boolean).join(", ")+" of the country"}Dr.innerHTML=`<b>${yf(f,"long")} ${A(f)}</b>${b}`;let L=is.getBoundingClientRect(),B=Dr.offsetWidth;Dr.style.transform=`translate(${Le(L.left+l-B/2,8,ke-B-8).toFixed(1)}px,${(document.querySelector("footer").getBoundingClientRect().top-Dr.offsetHeight-8).toFixed(1)}px)`,Dr.style.opacity=1,nu.style.opacity=Sn?.on?0:1,nu.style.transform=`translateX(${l.toFixed(1)}px)`}let Sf=l=>Le(l.clientX-is.getBoundingClientRect().left,0,Kn),bf=l=>{Ue=null,ws(eu(l)),tr(l)};is.onpointerdown=l=>{if(l.button)return;We();let f=Sf(l),y=l.target.closest(".d");Sn={x:f,x0:f,day:y?.day,on:!y},is.setPointerCapture(l.pointerId),Sn.on&&bf(f)},is.onpointermove=l=>{let f=Sf(l);Sn?(We(),Sn.x=f,!Sn.on&&Math.abs(f-Sn.x0)>6&&(Sn.on=!0),Sn.on&&bf(f)):l.pointerType==="mouse"&&(l.target.closest(".d")?tr():tr(f))},is.onpointerup=is.onpointercancel=l=>{if(!Sn)return;let f=Sn;Sn=null,!f.on&&l.type==="pointerup"&&f.day!=null&&Mf(f.day),l.pointerType!=="mouse"||f.on===!1?tr():tr(f.x)},is.onpointerleave=()=>{Sn||tr()};let ws=l=>{W=Le(l,u()-qt+.5,bs()),Math.abs(W-u())<9?(W=null,U="back"):U="still"},N0=()=>{U="still",W=null};Qs.oninput=()=>{Ue=null,ki=performance.now(),ws(jn+Qs.value/Qs.max*Un)};let wf=()=>{if(ki=performance.now(),Ue=null,U==="play"||U==="intro")return N0();W=null,M>bs()-60&&(M=u()),U="play"};zt("play").onclick=wf,zt("live").onclick=()=>{We(),ws(u())},zt("about").onclick=zt("about2").onclick=()=>{document.body.classList.remove("lay"),zt("info").showModal()},zt("info").onclick=l=>{l.target===zt("info")&&zt("info").close()},addEventListener("keydown",l=>{l.target.closest("dialog,input")||fn||(l.key===" "&&!l.target.closest("button")&&(l.preventDefault(),wf()),l.key==="Escape"&&(ie?au():Qt&&Qt!=="ski"&&Rr(null),Ue=null),(l.key==="+"||l.key==="=")&&rl(.62),l.key==="-"&&rl(1/.62),/^[1-6]$/.test(l.key)&&Ei(l.key-1))});let U0='<path d="M4 2l14 8-14 8z"/>',F0='<path d="M3 2h5v16H3zM12 2h5v16h-5z"/>',dl=(l,f)=>{l.textContent!==f&&(l.textContent=f)};function Tf(){let l=u(),f=U==="live",y=U==="play"||U==="intro",E=A(M),b=Le((M-jn)/Un)*Kn,L=E+f+y+b.toFixed(1)+Kn+Math.floor(M/qt)+(ie?.i||"");if(L===Qh)return;Qh=L;let B=Math.floor(M/qt)===Math.floor(l/qt);jh.textContent=B?E:`${R(M)} ${E}`,A0.style.transform=`translateX(${b.toFixed(1)}px)`;let O=jh.offsetWidth/2;jh.style.transform=`translateX(${(Le(b,O,Kn-O)-b-O).toFixed(1)}px)`,Qs.max=Math.round(Un/10),(document.activeElement!==Qs||y||f)&&(Qs.value=Math.round((M-jn)/10)),Qs.setAttribute("aria-valuetext",`${R(M,"long")} ${E}`);let V=!f&&Math.abs(M-l)>9,$=zt("live");$.dataset.f!==String(V)&&($.dataset.f=V,$.disabled=!V,$.textContent=V?"Now":"Live",$.setAttribute("aria-label",V?"Back to now":"The map shows this minute"));for(let rt of hl)rt.e.classList.toggle("on",rt.m===Math.floor(M/qt)*qt);{let rt=Math.max(0,ss(Math.floor(M/qt)*qt)),yt=Math.min(Kn,ss((Math.floor(M/qt)+1)*qt)),gt=zt("col").style;gt.transform=`translateX(${rt.toFixed(1)}px)`,gt.width=Math.max(0,yt-rt).toFixed(1)+"px"}dl(zt("title"),f||!V?"Switzerland right now":`Switzerland at ${E}`),dl(zt("date"),N(M));let[dt,Y]=ie?wa(ie.x,ie.y):[7.44,46.95],[H,Q]=Go(S+Math.floor(M/qt)*qt*6e4,dt,Y);dl(zt("sunny"),`Sunrise ${A(_(H/1e3))}, sunset ${A(_(Q/1e3))}${ie?"":" in Bern"}`);let q=zt("play");q.dataset.r!==String(y)&&(q.dataset.r=y,q.firstElementChild.innerHTML=y?F0:U0,q.setAttribute("aria-label",y?"Pause":"Play the forecast"))}let ie=null,Nr="",Af=["north","north-east","east","south-east","south","south-west","west","north-west"],iu='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l12 12M14 2L2 14"/></svg>',su=l=>l.nm.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),ru=()=>{Oi||history.replaceState(null,"",Gt||ie?`#${Gs[Gt][0]}${ie?"/"+su(ie):""}`:location.pathname+location.search)},O0=l=>I.names.find(f=>f.name===l)||oe?.find(f=>f.name===l),fl=null,au=()=>{let l=fl;fl=null,l?(Ts(),Object.assign(Ht,l)):al()};async function as(l,f=.12,y){We(),Ue=null,y?ie||(fl=Ht.d<mn*.6?{...Ht}:null):fl=null,ie=l,zt("q").value="",Ha([]),document.body.classList.remove("lay");{let b=Math.min(mn,900);Ht.d=Math.min(Ht.d,b*f),f<.3&&(Ht.e=50,Ht.d=b*(l.ski?Le(.055+Math.sqrt(l.all)*.0085,.08,.17):f))}l.ski&&Gt!==Yn&&Ei(Yn),(qe||ke<1180)&&Qt&&(Qt=null,La()),Ht.x=l.x,Ht.z=-l.y,Js(),zt("card").innerHTML=`<header><div><h2>${en(l.nm)}</h2></div></header>`,zt("card").hidden=!1,document.body.classList.add("placed"),ru(),Pn=0;let E=(Ye.d.last||[]).filter(b=>b!==l.name);if(Ye.d.last=[l.name,...E].slice(0,4),Ye.save(),!l.v||l.v.run!==me.map.run)try{l.v=await ts(fi+"live/place?i="+l.i)}catch{Pr("The forecast for this place could not be loaded. Try again in a minute.")}ie===l&&(Ur(!0),rs(),Ss(),Fr())}let B0=l=>{let f=Z(),y=Re(l),E=y.t==null?0:_(y.t),b=Y=>Ee(I.val(l,0,Y,f)),L=Y=>b(Y)?"snow":"rain",B=Array.from({length:19},(Y,H)=>[I.mm(l,f+H*600,f),b(f+H*600)]),O=L(f),V=y.t==null||Math.floor(E/qt)===Math.floor(u()/qt)?"":Ra(E)+" ",$=y.wet?y.t==null?`The ${O} goes on for a long time.`:`The ${O} stops ${V}${y.t-f>5400?"at ":"at about "}${Qn(y)}.`:y.t==null?`Dry for the next ${Math.max(1,Math.floor(((y.end||f+86400)-f)/86400))} days.`:`The next ${L(y.t)} comes ${V}${y.t-f>5400?"at ":"at about "}${Qn(y)}.`,dt=B.some(Y=>Y[0]>.1);return`<p class="turn">${$}</p>${dt?`<div class="soon" role="img" aria-label="Rain and snow in the next three hours">${B.slice(0,18).map(([Y,H])=>`<i class="${H?"sn":""}" style="height:${Y>.1?Math.round(10+90*Math.sqrt(Le(Y/6))):0}%"></i>`).join("")}</div><div class="soont"><span>now</span><span>1 hour</span><span>2 hours</span><span>3 hours</span></div>`:""}`};function Ts(){ie&&(ie=null,Nr="",zt("card").hidden=!0,document.body.classList.remove("placed"),ru(),rs(),Ss(),Pn=0,Fr())}function pl(l,f=ie){if(!f?.v)return null;let y=Z(),E=99,b=-99,L=0,B=0,O=0,V=0,$=0,dt=0,Y=Math.max(g(l)/1e3,f.v.t0);for(let rt=Y;rt<g(l+qt)/1e3&&rt<f.v.t0+f.v.n*3600;rt+=3600){let yt=I.val(f,0,rt,y),gt=f.v.v[1][Math.round((rt-f.v.t0)/3600)+1]||0,st=Math.round((rt-g(l)/1e3)/3600),ee=Fh(I.sym(f,rt));E=Math.min(E,yt),b=Math.max(b,yt),gt>=.05&&(Ee(yt)?B+=gt:L+=gt),st>=7&&st<20&&ee&&(V++,O+=ee.s-(ee.c===2?.3:0),$+=ee.g?1:0,dt+=ee.t)}if(b<-90)return null;let H=L+B,Q=V?O/V:1,q=rt=>rt<.3?0:rt<3?1:rt<12?2:3;return{lo:E,hi:b,r:L,f:B,S:Q,fog:V?$/V:0,l:{s:Q>1.5?2:Q>.45?1:0,c:H>=.5?2:Q>1.75?0:Q>.9?1:2,r:H>=.5?q(L):0,f:H>=.5?q(B):0,t:dt>1?1:0,g:H<.5&&$>V*.5?1:0}}}let k0=l=>[l.r>=.3&&`<span class="w">${l.r<1?l.r.toFixed(1):Math.round(l.r)} mm rain</span>`,l.f>=.3&&`<span class="s">${Math.max(1,Math.round(l.f))} cm snow</span>`].filter(Boolean).join(", "),cS=null,Ef=l=>{if(l.hub!==void 0)return l.hub;let f=null,y=0,E=l.type===3?1.6:4;for(let b of[o,c]){for(let L of b.stops().values()){let B=Math.hypot(L.x-l.x,L.y-l.y);if(B>(b===o?E:1.8))continue;let O=(L.n+4)/(.6+B*B);O>y&&(y=O,f={N:b,s:L})}if(f)break}return l.hub=f};function Ur(l){let f=ie,y=zt("card");if(!f)return;if(f.ski)return z0(l);let E=Math.abs(M-u())<9,b=Z(),L=de(),B=I.val(f,0,L,b),O=Ee(B??5),V=Math.floor(M/60),$=[f.i,E,V,Math.round(B),!!f.v,Math.floor(M/5)].join();if($===Nr&&!l)return;Nr=$;let dt=I.mm(f,L,b),Y=G0(f,L,dt,O,E),H=I.val(f,1,L,b),Q=I.wind(f,L),q=I.dir(f,L),rt=Mn(f),[yt,gt]=wa(f.x,f.y),[st,ee]=Go(S+Math.floor(M/qt)*qt*6e4,yt,gt),wt=y.querySelector(".hrs")?.scrollLeft,re=y.scrollTop,Ce=Ye.d.me===f.name,Je=Math.floor(u()/60)*60,Wn=f.v?Array.from({length:48},(wn,As)=>{let yi=Je+(As+1)*60,os=g(yi)/1e3,Vf=I.val(f,0,os,b),vl=f.v.v[1][Math.round((os-f.v.t0)/3600)]||0,pu=Fh(I.sym(f,os));return pu&&(pu.night=zo(g(yi),yt,gt)<-1),`<button data-m="${yi}" aria-current="${Math.floor(yi/60)===V&&!E}"><span>${yi%qt===0?R(yi):A(yi).slice(0,2)}</span>${Ta(pu)}<b>${Bt(Vf)}</b><em class="${Ee(Vf)?"s":"w"}">${vl>=.1?vl<1?vl.toFixed(1):Math.round(vl):""}</em></button>`}).join(""):"",Ri=f.v?Array.from({length:9},(wn,As)=>{let yi=(Math.floor(u()/qt)+As)*qt;if(yi+780>bs())return"";let os=pl(yi);return os?`<button data-m="${As?yi+780:u()}"><span>${As?R(yi):"Today"}</span>${Ta(os.l)}<span>${k0(os)}</span><span>${Bt(os.lo)} to ${Bt(os.hi)}</span></button>`:""}).join(""):"",ei=Ef(f),vi=ei?ei.N.board(ei.s.k,P(M),5):[],pn=M-P(M);y.innerHTML=`<header><div><h2>${en(f.nm)}</h2><p>${f.zip?`Postcode ${f.zip}, `:""}${_n(f.h)} m high</p></div><button class="x" aria-label="Close">${iu}</button></header>
      <div class="big">${Ta(Y)}<b>${Bt(B)}</b><span>${Y?Y.say:""}<br>${E?"right now":`${R(M,"long")} at ${A(M)}`}</span></div>${E&&f.v?B0(f):""}
      <dl>${dt>.05?`<dt>${O?"Snowfall":"Rain"}</dt><dd>${Xe(dt,O)} an hour</dd>`:""}${Q!=null?`<dt>Wind${q!=null&&Q>3?" from the "+Af[Math.round(q/45)%8]:""}</dt><dd>${Math.round(Q)} km/h</dd>`:""}${H!=null?`<dt>Strongest gusts</dt><dd>${Math.round(H)} km/h</dd>`:""}<dt>Snow on the ground</dt><dd>${He(rt)||"none"}</dd><dt>Sunrise and sunset</dt><dd>${A(_(st/1e3))} and ${A(_(ee/1e3))}</dd></dl>
      ${Wn?`<h3>Hour by hour <small>rain in mm, snow in cm</small></h3><div class="hrs">${Wn}</div><h3>The next days</h3><div class="days">${Ri}</div>`:""}<div class="ad">Space for a sponsor</div>
      ${vi.length?`<h3>Leaving from ${en(ei.s.name)}</h3><ul class="go">${vi.map(wn=>`<li><span>${A(wn.at)}</span><b>${en(wn.line||Oh[wn.mode])}</b><span>${en(wn.to)}</span></li>`).join("")}</ul>`:""}
      <button class="keep" role="checkbox" aria-checked="${Ce}"><i></i><span>Open the map here next time</span></button>`,y.querySelector(".x").onclick=()=>{We(),au()},y.querySelectorAll("[data-m]").forEach(wn=>wn.onclick=()=>{We(),Cf(+wn.dataset.m)});let Ke=y.querySelector(".keep");Ke.innerHTML=`${on}<span>Open the map here next time</span>`,Ke.querySelector("path").setAttribute("stroke","#0d1a3a"),Ke.onclick=()=>{Ye.d.me=Ce?null:f.name,Ye.save(),Nr="",Ur(!0)};let Xn=y.querySelector(".hrs");if(Xn&&(wt&&(Xn.scrollLeft=wt),!E&&l!==!0)){let wn=Xn.querySelector("[aria-current=true]");wn&&(wn.offsetLeft<Xn.scrollLeft+10||wn.offsetLeft>Xn.scrollLeft+290)&&(Xn.scrollLeft=wn.offsetLeft-130)}y.scrollTop=l===!0&&!wt?0:re}function z0(l){let f=ie,y=zt("card");if(!Me)return;let E=Ia(),b=Me.days,[,L,B,O,V,$,dt,Y,H,Q]=b[E].a[f.ski-1],q=me.aval?.regions[Me.aval[f.ski-1]],rt=b[E].t+43200,yt=["s",f.ski,E,Me.made,!!f.v].join();if(yt===Nr&&!l)return;Nr=yt;let gt=y.scrollTop,st=jo(),ee=b.reduce((pn,Ke,Xn)=>Ke.a[f.ski-1][0]>b[pn].a[f.ski-1][0]?Xn:pn,0),wt=Ef({x:f.bot[0],y:f.bot[1],type:2}),re=wt?wt.N.board(wt.s.k,P(M),4):[],[Ce,Je]=wa(f.bot[0],f.bot[1]),Wn=b.map((pn,Ke)=>{let Xn=pn.a[f.ski-1],wn=_(pn.t),As=f.v&&pl(Math.round(wn));return`<button data-m="${Ke?wn+720:Math.max(u(),Math.min(wn+720,u()+1))}" aria-current="${Ke===E}"><span>${Ke?R(wn+5):"Today"}</span>${As?Ta(As.l):"<svg></svg>"}<span>${Ke===ee?"Best day":Xn[4]>2?`<span class="s">${Xn[4]} cm fresh</span>`:Xn[6]>80?"Strong wind":""}</span><span>${Xn[5]==null?"":Xn[5]<.1?"no sun":Xn[5].toFixed(1)+" h sun"}</span></button>`}).join(""),[Ri,ei,vi]=f.km.map(Math.round);y.innerHTML=`<header><div><h2>${en(f.nm)}</h2><p>Slopes from ${_n(f.lo)} to ${_n(f.hi)} m</p></div><button class="x" aria-label="Close">${iu}</button></header>
      <div class="big sk"><b>${L}<small> cm</small></b><span>of snow at the top,<br>${B}&nbsp;cm in the middle, ${O<1?"none":O+"&nbsp;cm"} at the bottom</span></div>
      <h3>${st[0].toUpperCase()+st.slice(1).replace(/^on /,"n ").replace(/^n n /,"n ")}</h3>
      <dl>${$==null?"":`<dt>Sunshine from 9 to 16</dt><dd>${$<.1?"none":$.toFixed(1)+" hours"}</dd>`}<dt>Fresh snow overnight</dt><dd>${V?V+" cm":"none"}</dd><dt>Strongest gusts at the top</dt><dd>${dt} km/h</dd><dt>Temperature at the top</dt><dd>${Bt(Y)}</dd><dt>Temperature at the bottom</dt><dd>${Bt(H)}</dd>${Q>=.5?`<dt>Rain</dt><dd>${Xe(Q)}</dd>`:""}${q&&rt<me.aval.end+14400?`<dt>Avalanche danger, 1 to 5</dt><dd>${q.l}, ${oS[q.l]}</dd>`:""}</dl>
      <h3>Slopes and lifts</h3><div class="km"><i style="flex:${Ri};background:#0d5cfa"></i><i style="flex:${ei};background:#eb1724"></i><i style="flex:${vi};background:#0d0f1a"></i></div><p class="kt">${Ri} km easy, ${ei} km medium, ${vi} km hard<br>${f.nl} lifts</p>
      <h3>The next days</h3><div class="days ski">${Wn}</div><div class="ad">Space for a sponsor</div>
      <p class="note">${f.web?`This map does not know which lifts run. <a href="${en(f.web)}" target="_blank" rel="noopener">The ski area says so on its website</a>.`:"This map does not know which lifts run today."}</p>
      ${re.length?`<h3>Leaving from ${en(wt.s.name)}</h3><ul class="go">${re.map(pn=>`<li><span>${A(pn.at)}</span><b>${en(pn.line||Oh[pn.mode])}</b><span>${en(pn.to)}</span></li>`).join("")}</ul>`:""}
      <p class="note"><a href="https://www.google.com/maps/dir/?api=1&destination=${Je.toFixed(5)},${Ce.toFixed(5)}&travelmode=transit" target="_blank" rel="noopener">Find the way there by train and bus</a></p>`,y.querySelector(".x").onclick=()=>{We(),au()},y.querySelectorAll("[data-m]").forEach(pn=>pn.onclick=()=>{We(),Cf(+pn.dataset.m)}),y.scrollTop=l===!0&&!gt?0:gt}function G0(l,f,y,E,b){let L=Fh(I.sym(l,f));if(!L)return L;let[B,O]=wa(l.x,l.y);L.night=zo(f*1e3,B,O)<-1;let V=y>.1,$=y>4?3:y>1?2:1;if(f<=Z()+600){if(V&&!(E?L.f:L.r))return{...L,s:0,c:2,g:0,r:E?0:$,f:E?$:0,say:["Light ","","Heavy "][$-1]+(E?"snow":"rain")};if(!V&&(L.r||L.f))return{...L,r:0,f:0,t:0,c:2,say:"Cloudy"}}return L.night&&/sun/i.test(L.say)&&(L.say=L.c>1?"Mostly cloudy":L.c?"Partly cloudy":"Clear"),L.say=L.say[0].toUpperCase()+L.say.slice(1),L}let Cf=l=>ws(l),Hn=zt("q"),Va=zt("hits"),er=[],nr=0,V0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" aria-hidden="true"><path d="M9 16.500c3.600-4 5.200-6.700 5.200-9A5.200 5.200 0 0 0 3.800 7.500c0 2.300 1.600 5 5.200 9z"/><circle cx="9" cy="7.300" r="1.700"/></svg>',H0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" aria-hidden="true"><path d="M1.500 15L7 4.500l3.300 6 1.900-2.700L16.500 15z"/></svg>';function Ha(l,f){er=l,nr=0,Va.hidden=!l.length&&!f,Hn.setAttribute("aria-expanded",!Va.hidden),Va.innerHTML=l.map((y,E)=>`<li role="option" id="h${E}" aria-selected="${!E}" data-i="${E}">${y.ask?y.ic:y.ski?W0:y.type===3?H0:V0}${en(y.nm)}<span>${y.ask?"":y.ski?"ski area":y.type===3?_n(y.h)+" m":y.zip}</span></li>`).join("")||(f?"<li>No place with this name</li>":""),l.length?Hn.setAttribute("aria-activedescendant","h0"):Hn.removeAttribute("aria-activedescendant")}let W0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12.500l13 3.300M6 4.500l3.500 3-2.200 3.300 3 2.700M9.500 7.500l3 .8"/><circle cx="8" cy="2.500" r="1.200"/></svg>',X0='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" aria-hidden="true"><path d="M6.500 4.500h9M6.500 9h9M6.500 13.500h9M2.500 4.500h.1M2.500 9h.1M2.500 13.500h.1"/></svg>',$0=()=>Me?[[`Best ski areas ${jo()}`,Yn,"ski"],["Warmest and coldest places",2,"top"],["Heaviest rain and snow",1,"top"],["Latest earthquakes",0,"quake"]].map(([l,f,y])=>({ask:1,nm:l,ic:X0,run:()=>{We(),ie&&Ts(),Ei(f),Rr(y),Ht.d<mn*.6&&al()}})):[],Rf=()=>(Ye.d.last||[]).map(O0).filter(Boolean).slice(0,3).concat($0()),If=l=>{let f=I.find(l),y=l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),E=/^\d+$/.test(y)||y.length<2?[]:(oe||[]).filter(b=>(" "+b.n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()).includes(" "+y)).slice(0,3);return Gt===Yn?E.concat(f).slice(0,7):f.slice(0,7-E.length).concat(E)},Pf=l=>{l.ask?(Ha([]),l.run()):as(l)};Hn.oninput=()=>{We();let l=Hn.value.trim(),f=l?If(l):Rf();Ha(f,l.length>1&&I.places.length)},Hn.onfocus=()=>{Hn.value||Ha(Rf())},Hn.onblur=()=>setTimeout(()=>Ha([]),160),Hn.onkeydown=l=>{l.key==="Escape"&&(Hn.value="",Hn.blur()),l.key==="Enter"&&er[nr]&&(Pf(er[nr]),Hn.blur()),/^Arrow(Up|Down)$/.test(l.key)&&er.length&&(l.preventDefault(),nr=(nr+(l.key==="ArrowDown"?1:-1)+er.length)%er.length,[...Va.children].forEach((f,y)=>f.setAttribute("aria-selected",y===nr)),Hn.setAttribute("aria-activedescendant","h"+nr))},Va.onpointerdown=l=>{let f=l.target.closest("[data-i]");f&&(l.preventDefault(),Pf(er[+f.dataset.i]),Hn.blur())};let ir=[],Wa=0,ou=0,lu=l=>l.peak??l.type===3?"on":"in",q0=l=>{l=Math.round(l);let f=l/60|0,y=l%60;return[f&&`${f} hour${f>1?"s":""}`,y&&`${y} minute${y>1?"s":""}`].filter(Boolean).join(" ")};function Fr(){if(!me||!I.F)return;let l=Z(),f=u(),y=[],E=me.stations.map(wt=>[wt,I.stat(wt,0,l),I.stat(wt,1,l)]).filter(wt=>wt[1]!=null),b=E.reduce((wt,re)=>re[1]>wt[1]?re:wt),L=E.reduce((wt,re)=>re[1]<wt[1]?re:wt),B=E.filter(wt=>wt[2]!=null),O=B.reduce((wt,re)=>re[2]>wt[2]?re:wt,B[0]),V=wt=>()=>{let[re]=I.closest(wt.X??wt.x,wt.Y??wt.y);return re},$=wt=>`<u>${en(wt)}</u>`,dt=Na(f);y.push({v:2,h:M0(l)},{v:2,h:`It is warmest ${lu(b[0])} ${$(b[0].nm)} with ${Bt(b[1])}.`,go:V(b[0])},{v:2,h:`It is coldest ${lu(L[0])} ${$(L[0].nm)} with ${Bt(L[1])}.`,go:V(L[0])}),O&&y.push({v:3,h:`The strongest gusts are ${lu(O[0])} ${$(O[0].nm)}, ${Math.round(O[2])} km/h.`,go:V(O[0])});let Y=me.rain?.speed;if(Y&&dt[0]+dt[1]>=2){let wt=Math.hypot(...Y),re=dt[1]>dt[0]*2?"snow":dt[1]>3?"rain and snow":"rain";y.push({v:1,h:wt<9?`The ${re} hardly move${re.includes(" ")?"":"s"}.`:`The ${re} move${re.includes(" ")?"":"s"} ${Af[Math.round(Math.atan2(Y[0],Y[1])/Math.PI*4+8)%8]} at about ${Math.round(wt/5)*5} km/h.`})}dt[1]>=1?y.push({v:1,h:`It is ${$("snowing")} on ${Math.round(dt[1])}% of the country${dt[0]>=1?` and raining on ${Math.round(dt[0])}%`:""}.`}):dt[0]>=1&&y.push({v:1,h:`It is ${$("raining")} on ${Math.round(dt[0])}% of the country.`});let H=wt=>wt[0]+wt[1]>=4,Q=Math.max(0,Math.ceil((l-I.map.t0)/3600));if(H(dt)){for(;Q<I.wet.length&&H(I.wet[Q]);)Q++;if(Q<I.wet.length){let wt=_(I.map.t0+Q*3600);y.push({m:wt,v:1,h:`Almost everywhere is dry from ${$(`${Math.floor(wt/qt)===Math.floor(f/qt)?"today":R(wt,"long")} at ${A(wt)}`)}.`})}}else{for(;Q<I.wet.length&&!H(I.wet[Q]);)Q++;if(Q<I.wet.length){let wt=_(I.map.t0+Q*3600),re=I.wet[Q][1]>I.wet[Q][0]?"snow":"rain";y.push({m:wt,v:1,h:`The next ${re} comes ${$(`${Math.floor(wt/qt)===Math.floor(f/qt)?"today":"on "+R(wt,"long")} at ${A(wt)}`)}.`})}else y.push({v:1,h:`It stays ${$("dry")} for the next ${Math.floor((I.wet.length-24)/24)} days.`})}let q=me.snow.filter(wt=>wt.hs>0).reduce((wt,re)=>!wt||re.hs>wt.hs?re:wt,null);if(q){let{x:wt,y:re}=q;y.push({v:4,h:`The deepest snow is measured at ${$(q.name.split(",")[0])}, ${q.hs>=100?(q.hs/100).toFixed(1)+" m":q.hs+" cm"}.`,go:V({x:wt,y:re})})}let[rt,yt]=Go(S+Math.floor(f/qt)*qt*6e4,7.44,46.95).map(wt=>_(wt/1e3)),gt=f<rt?[rt,"rises"]:f<yt?[yt,"sets"]:[Go(S+(Math.floor(f/qt)+1)*qt*6e4,7.44,46.95)[0]/6e4-S/6e4,"rises"];if(y.push({m:gt[0],v:0,h:`The sun ${$(gt[1])} in Bern in ${q0(gt[0]-f)}.`}),oe&&Me){let wt=Me.days[Ia()].a,re=oe.reduce((Je,Wn)=>wt[Wn.ski-1][0]>wt[Je.ski-1][0]?Wn:Je),Ce=wt[re.ski-1];y.push({v:Yn,h:`Best for skiing ${jo()} is ${$(re.nm)}, with ${Ce[1]} cm of snow at the top${Ce[5]>=1?` and ${Math.round(Ce[5])} hours of sun`:""}.`,go:()=>re})}Ln.train>5&&Math.abs(M-f)<9&&y.push({v:0,h:`${_n(Ln.train)} ${$("trains")} are on the way.`});let st=me.quakes.filter(wt=>wt.m0<=f).sort((wt,re)=>re.t-wt.t)[0];st&&y.push({v:0,h:`The last ${$("earthquake")} was near ${en(Gh(st))}, ${Math.floor(st.m0/qt)===Math.floor(f/qt)?"today":"on "+R(st.m0,"long")} at ${A(st.m0)}, magnitude ${st.m}.`,list:"quake"}),ir=[y.find(wt=>wt.h.includes("snowing")||wt.h.includes("raining")),...y].filter((wt,re,Ce)=>wt&&Ce.indexOf(wt)===re),zt("fact").hidden&&Xa(0);let ee=ie&&!ie.ski?ie:I.names.find(wt=>wt.name===Ye.d.me);document.title=ee?`${Bt(I.near(ee,0,l))} ${ee.nm}, Switzerland right now`:"Switzerland right now"}let Lf=()=>{let l=Qt&&ir.filter(y=>y.list===Qt);if(l?.length)return l;let f=ir.filter(y=>y.v===Gt);return Gt&&f.length?f:ir};function Xa(l){let f=Lf();if(!f.length||sr)return;Wa=(l+f.length)%f.length,ou=performance.now();let y=zt("fact");y.hidden=!1,y.style.opacity=0,setTimeout(()=>{sr||(y.innerHTML=f[Wa].h),y.style.opacity=1,Pn=0},Oi?0:380)}let sr="";function Y0(){let l=U!=="live"&&Math.abs(M-u())>9&&I.F,f=zt("fact");if(!l){sr&&(sr="",Xa(Wa));return}let[y,E]=Na(M).map(Math.round),b=M<u(),L=b?"was":"is",B=`${b?"This is how it was.":"This is the forecast."} ${y+E<1?`It ${L} dry almost everywhere.`:`It ${L} ${[y>=1&&`raining on ${y}%`,E>=1&&`snowing on ${E}%`].filter(Boolean).join(" and ")} of the country.`}`;B!==sr&&(f.hidden=!1,f.style.opacity=1,f.textContent=sr=B)}zt("fact").onclick=()=>{if(We(),sr)return;let l=Lf()[Wa];if(!l)return;l.v!==Gt&&Ei(l.v),l.list&&Rr(l.list),l.m!=null&&ws(l.m);let f=l.go?.();f?as(f):l.m==null&&al(),ou=performance.now()+9e3};let fn=0,bn=null,Or=0,$a=0,ml=null,Z0=zt("big").firstElementChild,Df=zt("big").lastElementChild,qa=l=>ir.filter(f=>f.v===l).map(f=>f.h.replace(/<\/?u>/g,"")),J0=()=>{let l=[];return o.each(P(M),(f,y,E)=>{if(o.mode(f)===0&&It(E.x,E.y)&&E.f>.02&&E.f<.3){let b=o.about(f,y,P(M));b&&/^(IC|EC|IR|PE|GEX|BEX)/.test(b.line)&&l.push([b.at,f,y])}}),l.sort((f,y)=>y[0]-f[0]),l[Math.floor(Math.random()*Math.min(6,l.length))]},Nf=[{s:22,v:0,say:()=>qa(0).filter(l=>/trains|sun/.test(l)).join(" ")},{s:20,v:2,say:()=>qa(2).join(" ")},{s:26,v:1,run:1,say:()=>`Rain and snow in the next 24 hours. The map shows ${Math.floor(M/qt)===Math.floor(u()/qt)?"today":R(M,"long")} at ${A(M)}.`},{s:34,v:0,ride:1,say:()=>{let l=Ue&&Ue.N.about(Ue.r,Ue.s,P(M));return l?`${l.line} to ${l.to}. Next stop ${l.next}, ${A(l.at)}.`:""}},{s:20,v:3,say:()=>qa(3).join(" ")},{s:24,v:0,at:()=>I.names.find(l=>l.name===Ye.d.me)||I.names[Math.floor(Math.random()*14)],say:()=>bn.p?`${bn.p.nm}, ${Bt(I.near(bn.p,0,de()))}. ${_n(bn.p.h)} m high.`:""},{s:18,v:4,say:()=>qa(4).join(" ")},{s:24,v:Yn,say:()=>qa(Yn).join(" ")}];function gl(l){if(Or=l%Nf.length,bn={...Nf[Or]},$a=performance.now(),Ue=null,ie=null,Qt=null,Gt=bn.v,Ae={...Er(bn.v),aval:0,...bn.v?{}:{train:1,bus:1,boat:1,plane:1,fall:1,quake:1}},La(),At.av.value=0,W=null,gi=!0,bn.run?(M=u(),U="tour"):(M=u(),U="live"),Object.assign(Ht,xi),Ht.d=xi.d*(ke>760?1.05:1),Ht.a=xi.a+(Or%2?3:-3),bn.ride){let f=J0();if(!f)return gl(Or+1);Ue={k:"r",N:o,r:f[1],s:f[2]},Ht.d=mn*.15,Ht.e=40,Ht.a=20}bn.at&&(bn.p=bn.at(),bn.p&&(Ht.x=bn.p.x,Ht.z=-bn.p.y,Ht.d=mn*.16,Ht.e=38,Ht.a=-24)),Pn=0}async function cu(l){if(!fn){if(Ts(),fn=1,_l=0,gl(0),document.body.classList.add("show"),Ss(),l)try{await document.documentElement.requestFullscreen?.()}catch{}try{ml=await navigator.wakeLock?.request("screen")}catch{}_l=0,$a=performance.now()}}function xl(){fn&&(fn=0,bn=null,document.body.classList.remove("show"),ml?.release?.().catch(()=>{}),ml=null,document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Ue=null,Object.assign(Ht,xi),M=u(),U="live",Ei(+(Ye.d.view||0)),ki=performance.now(),setTimeout(Ss,700))}let _l=0;zt("full").onclick=()=>{Ye.d.view=Gt,cu(!0)},addEventListener("pointermove",l=>{if(!fn){ki=performance.now();return}_l+=Math.abs(l.movementX||0)+Math.abs(l.movementY||0),_l>60&&performance.now()-$a>1200&&xl()}),addEventListener("pointerdown",()=>{ki=performance.now(),fn&&xl()},!0),addEventListener("keydown",()=>{ki=performance.now(),fn&&xl()},!0),document.addEventListener("visibilitychange",async()=>{if(!document.hidden&&fn)try{ml=await navigator.wakeLock?.request("screen")}catch{}});let Uf="",hu=0,Ff=-1,Of=0,Bf=0,Br=1,kr=0,kf=0,zr=[0,0],zf=()=>{let l=P(M);l-5>=Br&&l+1<=kr||(Br=l-300,kr=l+900,o.range(Br,kr),c.range(Br,kr))},uu=()=>{let l=g(M)/1e3;if(I.map){let f=Le((l-I.map.t0)/3600,0,I.map.n-1);At.gt.value=(f+.5)/I.map.n;let[y,E,b]=I.step(l,1);At.fA.value.set((y+.5)/I.map.n,(y+1.5)/I.map.n,E),At.fv.value.set(b[0],-b[1]),I.map.snow&&(At.pt.value=(I.sk(l)+.5)/I.map.snow.n)}if(I.r0){let[f,y,E]=I.step(l);At.rA.value.set((f+.5)/I.rn,(f+1.5)/I.rn,y),At.rv.value.set(E[0],-E[1]),At.fm.value=I.map?I.fm(l):0}};function Gf(l){if(requestAnimationFrame(Gf),document.hidden||!(ns.size||l-ki<5e3||U!=="live"&&U!=="still"||Math.abs(Math.log(Ht.d/Ne.d))>.002||Math.hypot(Ht.x-Ne.x,Ht.z-Ne.z)>Ne.d*.002)&&l-hu<30)return;let y=Math.min(.1,(l-hu)/1e3||0);hu=l,du(l,y)}function du(l,f){let y=u(),E=bs();if(U==="live")M=y;else if(U==="back")M+=(y-M)*(1-Math.exp(-f*5)),Math.abs(y-M)<.4&&(M=y,U="live");else if(U==="play")M+=f*(Gt===1&&M>y-9&&M<y+330?18:60),M>=E&&ws(y);else if(U==="tour")M=Math.min(E,y+qt*Ze(0,1,(l-$a)/25e3));else if(U==="intro"){kf+=f/(window.loaded||performance.now()>14e3?7:60);let st=Le(kf);M=y-720*(1-st*st*(3-2*st)),st>=1&&(M=y,U="live")}else U==="still"&&(W!=null?(M+=(W-M)*(1-Math.exp(-f*11)),Math.abs(W-M)<.3&&(M=W+.01,W=null)):M+=f/60,Math.abs(M-y)<.5&&W==null&&(U="live"));if(zf(),fn)if(l-$a>bn.s*1e3)gl(Or+1);else{dl(Z0,A(y));let st=bn.say();Df.textContent!==st&&(Df.textContent=st,(qh.length!==2||l-Pn>200)&&Ss())}else!Oi&&l-ki>18e4&&U==="live"&&!document.querySelector("dialog[open]")&&document.activeElement!==Hn&&!ie&&!tf&&(Ye.d.view=Gt,cu(!1));if(Ue){let st=ll(Ue);if(st){let ee=1-Math.exp(-f*3);Ht.x+=(st[0]-Ht.x)*ee,Ht.z+=(-st[2]-Ht.z)*ee}}let b=1-Math.exp(-f*(fn?1.3:7)),L=1-Math.exp(-f*6);for(let st of["x","z","a","e"])Ne[st]+=(Ht[st]-Ne[st])*b;Ne.d*=Math.exp(Math.log(Ht.d/Ne.d)*b),ln=Ne.d/mn;let B=0;ye.forEach((st,ee)=>{let wt=ee+1===Gt?1:0;if(st!==wt){let re=Math.abs(wt-st)<.004?wt:st+(wt-st)*L;B=1,ye[ee]=re}}),B&&(Oa(),Ir=-1);let O=tf||Oi?0:Math.sin(l/9e3)*5*Ze(.7,.95,ln)*Ze(1500,6e3,l-ki),V=1-Ze(.55,.95,ln),$=ke<=760,dt=$?0:(ie?-192:0)+(Qt?185:0),Y=$&&(ie||Qt)?nn*.19:0;zr[0]+=(sn(Jh[0]-(fn&&!$?ke*.05:0),0,V)+dt*V-zr[0])*(Oi?1:b),zr[1]+=(sn(Jh[1]-(fn?nn*.055:0),$?0:20,V)+Y*V-zr[1])*(Oi?1:b),Yh({...Ne,a:Ne.a+O}),nt.setViewOffset(ke,nn,zr[0],zr[1],ke,nn),$h(M),uu(),At.time.value=Oi?3.3:l/1e3%3600;let H=Le(1/Math.sqrt(ln),.9,4.2),Q=ke<760?.8:1,q=(1+.75*(1-Ze(60,420,an.n)))*(Bi()?1.35:1);an.u.size.value=4.7*H*Q*q,Ve.u.size.value=2.6*H*Q,rn.u.size.value=(Bi()?1.6:1)*1.7*Math.pow(H,1.25)*Q,vn.u.size.value=1.8*Math.sqrt(H),un.size.value=(Bi()?1.35:1)*8.5*Math.sqrt(H)*Q/(nn*.5)*Math.tan(nt.fov*br/2),ce.material.uniforms.col.value.w=(.1+.34*(1-Ze(.15,.9,ln)))*(Ms("train")?1:.35);let rt=me&&Ae.fall&&Gt<2&&!Bi()?1:0;{let st=Bi()&&Gt===0?.25+.6*Ze(.12,.5,ln):Bi()?.5:0;At.dim.value+=(st-At.dim.value)*b,Math.abs(st-At.dim.value)<.004&&(At.dim.value=st)}K&&(tt.op.value=ye[4],K.visible=ye[4]>.02,tt.size.value=(qe?1.5:1.9)*Math.pow(1/Math.max(ln,.04),.42)),At.rainOn.value+=(rt-At.rainOn.value)*b,w.op.value=At.rainOn.value*sn(.5,.85,Ze(.12,.75,ln)),j.visible=At.rainOn.value>.02,D.instanceCount=fe*sn(qe?.3:.6,qe?1:Gt===1?.3:.42,Ze(.25,.8,ln))|0;{let st=ln>.62?0:Math.min(4,Math.ceil(Math.log2(.62/ln)));w.dom.value=400/2**st,st?w.mid.value.set(Ne.x,Ne.z):w.mid.value.set(60,15)}Ut.mn.value=ln*7.5;let yt=((1-Ze(.55,.92,ln))*(fn?0:1)).toFixed(2);yt!==Uf&&(zt("veil").style.opacity=Uf=yt),w.wide.value=(qe?1.3:1.7)*Math.pow(H,.32);let gt=2*Ne.d*Math.tan(nt.fov*br/2)/nn;w.big.value=Le((qe?12:17)*gt/2.8,.03,1.2),bt.op.value=ye[2]*.95,Rt.visible=ye[2]>.02&&!!I.F,Rt.visible&&Vt(Oi?.02:f,gt),bt.size.value=(qe?1.5:2)*Math.pow(H,.4),(gi||Math.abs(M-Ff)>(U==="live"?.004+.05*Ze(.2,.9,ln):0))&&(Ff=M,gi=!1,cf(M)),l-Of>160&&(Of=l,Da(),b0(),Y0(),ie&&Ur(),Ci&&!ns.size?gf():Ci||(Dn=null)),!fn&&l-ou>9e3&&ir.length&&Xa(Wa+1),l-Bf>6e4&&(Bf=l,rs(),Fr()),D0(f),Tf(),es(l),T0(),J.render(ot,nt)}function fu(){fu.done=!0;let[l,f]=ef.split("/"),y=Gs.findIndex(b=>b[0]===l);y>0&&Ei(y,!0);let E=f?l==="ski"&&oe?.find(b=>su(b)===f)||I.names.find(b=>su(b)===f):I.names.find(b=>b.name===Ye.d.me);E&&!Oi&&(U="live",M=u(),as(E,f?.12:.3))}document.body.classList.toggle("ads",p0.has("ads")),Ei(0,!0),zf(),Tf(),Da(),Ba(!0),du(performance.now(),.016),document.body.classList.add("ready"),window.ready=!0,setTimeout(()=>{!window.loaded&&!zt("say").textContent&&(zt("say").textContent=f0,zt("say").style.opacity=1,document.body.classList.add("wet"))},500),it(),setInterval(it,6e4),document.addEventListener("visibilitychange",()=>{document.hidden||(yn.length&&Tr(),it())}),document.fonts?.ready.then(()=>{ie||Ba(!0),rs()}),addEventListener("resize",()=>{document.body.classList.remove("lay"),Ba()}),window.now={box:()=>{let l=[],f=[];for(let y of df)ne.set(...y).project(nt),l.push((ne.x+1)/2*ke),f.push((1-ne.y)/2*nn);return[Math.min(...l),Math.min(...f),Math.max(...l),Math.max(...f)]},rad:()=>I.RAD,set:(l,f,y,E)=>{Ue=null,Ci=null,E===null&&Ts(),y!=null&&Ei(y,!0),Ne.x=Ht.x,l==null?(M=u(),U="live"):(M=Math.floor(u()/qt)*qt+l,M<u()-qt&&(M+=qt),U="hold"),gi=!0,f?Object.assign(Ht,xi,f.d?{...f,d:f.d*mn}:f):Object.assign(Ht,xi),Object.assign(Ne,Ht)},state:()=>({M,state:U,el:ti,view:Gt,on:Ae,cnt:Ln,zoom:ln,FIT:mn,sel:ie?.nm,showing:fn,si:Or,n:{TL:Ve.n,BUS:rn.n,PT:vn.n},share:I.F&&Na(M),looks:yn.length,list:Object.values($s).filter(l=>!l.li.hidden).map(l=>l.b.innerText.trim().replace(/\n/g," ")),facts:ir.map(l=>l.h),fo:Qt,flags:qs.filter(l=>l.f).map(l=>l.d.innerText.replace(/\n/g," ")),items:Qt&&nl(Qt).L.slice(0,20).map(l=>[l.t,l.s,l.v].join(" | "))}),focus:Rr,turnOf:l=>{let f=I.find(l)[0];return Qn(Re(f),1)},pick:l=>{let f=If(l)[0];return f&&as(f)},show:cu,unshow:xl,scene:gl,train:()=>{let l=1e9,f=null,y=P(M);return o.each(y,(E,b,L)=>{if(o.mode(E)||!It(L.x,L.y)||L.f<.2||L.f>.8)return;let B=ge(L.x,L.z*2,-L.y),O=Math.hypot(B[0]-ke/2,B[1]-nn*.45);O<l&&(l=O,f=B)}),f},step:du,cost:()=>{let l=performance.now();for(let f=0;f<20;f++)cf(M+f);return(performance.now()-l)/20},G:At,cam:nt,A:Ht,C:Ne,WX:I},!Oi&&!tf&&!Ye.d.seen&&!ef&&(U="intro",M=u()-720),Ye.d.seen=Date.now(),Oi||Ye.save(),requestAnimationFrame(Gf)}lS().catch(i=>{console.error(i),window.failed=i.stack,window.noMap?.()});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
