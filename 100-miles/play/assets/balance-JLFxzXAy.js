import{t as me,l as Lh,n as Ph}from"./i-video-AXgZr4fB.js";const ya="180",Ih=0,qa=1,kh=2,Mc=1,Dh=2,gn=3,Pn=0,Te=1,_n=2,Fn=0,Ei=1,$a=2,ja=3,Ya=4,Bh=5,Xn=100,Uh=101,Nh=102,Oh=103,Hh=104,zh=200,Vh=201,Gh=202,Wh=203,So=204,wo=205,Xh=206,Zh=207,qh=208,$h=209,jh=210,Yh=211,Jh=212,Kh=213,Qh=214,bo=0,Eo=1,Co=2,Ti=3,Ao=4,To=5,Ro=6,Fo=7,Ms=0,td=1,ed=2,Ln=0,nd=1,id=2,rd=3,sd=4,od=5,ad=6,ld=7,Ja="attached",cd="detached",Sc=300,Ri=301,Fi=302,Lo=303,Po=304,Ss=306,Io=1e3,qn=1001,ko=1002,De=1003,hd=1004,Mr=1005,nn=1006,Ps=1007,$n=1008,sn=1009,wc=1010,bc=1011,ir=1012,Ma=1013,Yn=1014,Ye=1015,mr=1016,Sa=1017,wa=1018,rr=1020,Ec=35902,Cc=35899,Ac=1021,Tc=1022,He=1023,sr=1026,or=1027,ba=1028,Ea=1029,Rc=1030,Ca=1031,Aa=1033,os=33776,as=33777,ls=33778,cs=33779,Do=35840,Bo=35841,Uo=35842,No=35843,Oo=36196,Ho=37492,zo=37496,Vo=37808,Go=37809,Wo=37810,Xo=37811,Zo=37812,qo=37813,$o=37814,jo=37815,Yo=37816,Jo=37817,Ko=37818,Qo=37819,ta=37820,ea=37821,na=36492,ia=36494,ra=36495,sa=36283,oa=36284,aa=36285,la=36286,dd=2200,ud=2201,fd=2202,ds=2300,ca=2301,Is=2302,Si=2400,wi=2401,us=2402,Ta=2500,Fc=2501,F_=0,L_=1,P_=2,pd=3200,md=3201,ws=0,gd=1,Rn="",Oe="srgb",Li="srgb-linear",fs="linear",re="srgb",ei=7680,Ka=519,_d=512,vd=513,xd=514,Lc=515,yd=516,Md=517,Sd=518,wd=519,ha=35044,I_=35048,Qa="300 es",rn=2e3,ps=2001;class Qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const Ci=Math.PI/180,Pi=180/Math.PI;function Ve(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[r&255]+Se[r>>8&255]+Se[r>>16&255]+Se[r>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function Gt(r,t,e){return Math.max(t,Math.min(e,r))}function Ra(r,t){return(r%t+t)%t}function bd(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ed(r,t,e){return r!==t?(e-r)/(t-r):0}function tr(r,t,e){return(1-e)*r+e*t}function Cd(r,t,e,n){return tr(r,t,1-Math.exp(-e*n))}function Ad(r,t=1){return t-Math.abs(Ra(r,t*2)-t)}function Td(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Rd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Fd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Ld(r,t){return r+Math.random()*(t-r)}function Pd(r){return r*(.5-Math.random())}function Id(r){r!==void 0&&(tl=r);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(r){return r*Ci}function Dd(r){return r*Pi}function Bd(r){return(r&r-1)===0&&r!==0}function Ud(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Nd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Od(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*d,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*d,a*l);break;case"ZXZ":r.set(c*d,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const k_={DEG2RAD:Ci,RAD2DEG:Pi,generateUUID:Ve,clamp:Gt,euclideanModulo:Ra,mapLinear:bd,inverseLerp:Ed,lerp:tr,damp:Cd,pingpong:Ad,smoothstep:Td,smootherstep:Rd,randInt:Fd,randFloat:Ld,randFloatSpread:Pd,seededRandom:Id,degToRad:kd,radToDeg:Dd,isPowerOfTwo:Bd,ceilPowerOfTwo:Ud,floorPowerOfTwo:Nd,setQuaternionFromProperEuler:Od,normalize:ee,denormalize:je};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*v,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const E=Math.sqrt(S),C=Math.atan2(E,p*y);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}const _=a*y;if(c=c*m+u*_,l=l*m+f*_,h=h*m+g*_,d=d*m+v*_,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(el.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(el.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ks.copy(this).projectOnVector(t),this.sub(ks)}reflect(t){return this.sub(ks.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ks=new F,el=new Je;class zt{constructor(t,e,n,i,s,o,a,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],S=i[4],_=i[7],E=i[2],C=i[5],T=i[8];return s[0]=o*v+a*y+c*E,s[3]=o*m+a*S+c*C,s[6]=o*p+a*_+c*T,s[1]=l*v+h*y+d*E,s[4]=l*m+h*S+d*C,s[7]=l*p+h*_+d*T,s[2]=u*v+f*y+g*E,s[5]=u*m+f*S+g*C,s[8]=u*p+f*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ds.makeScale(t,e)),this}rotate(t){return this.premultiply(Ds.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ds.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ds=new zt;function Pc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ar(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hd(){const r=ar("canvas");return r.style.display="block",r}const nl={};function lr(r){r in nl||(nl[r]=!0,console.warn(r))}function zd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const il=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const r={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===re&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?fs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Li]:{primaries:t,whitePoint:n,transfer:fs,toXYZ:il,fromXYZ:rl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:il,fromXYZ:rl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}const Jt=Vd();function yn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ai(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ni;class Gd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ni===void 0&&(ni=ar("canvas")),ni.width=t.width,ni.height=t.height;const i=ni.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=yn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wd=0;class Fa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ve(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Bs(i[o].image)):s.push(Bs(i[o]))}else s=Bs(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Bs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;const Us=new F;class Me extends Qn{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,n=qn,i=qn,s=nn,o=$n,a=He,c=sn,l=Me.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ve(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Us).x}get height(){return this.source.getSize(Us).y}get depth(){return this.source.getSize(Us).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Sc;Me.DEFAULT_ANISOTROPY=1;class Kt{constructor(t=0,e=0,n=0,i=1){Kt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(f+1)/2,E=(p+1)/2,C=(h+u)/4,T=(d+v)/4,L=(g+m)/4;return S>_&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=C/n,s=T/n):_>E?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=C/i,s=L/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=T/s,i=L/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Me(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ic extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(s,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oi),wr.subVectors(this.max,Oi),ii.subVectors(t.a,Oi),ri.subVectors(t.b,Oi),si.subVectors(t.c,Oi),Sn.subVectors(ri,ii),wn.subVectors(si,ri),Un.subVectors(ii,si);let e=[0,-Sn.z,Sn.y,0,-wn.z,wn.y,0,-Un.z,Un.y,Sn.z,0,-Sn.x,wn.z,0,-wn.x,Un.z,0,-Un.x,-Sn.y,Sn.x,0,-wn.y,wn.x,0,-Un.y,Un.x,0];return!Ns(e,ii,ri,si,wr)||(e=[1,0,0,0,1,0,0,0,1],!Ns(e,ii,ri,si,wr))?!1:(br.crossVectors(Sn,wn),e=[br.x,br.y,br.z],Ns(e,ii,ri,si,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const cn=[new F,new F,new F,new F,new F,new F,new F,new F],Xe=new F,Sr=new kn,ii=new F,ri=new F,si=new F,Sn=new F,wn=new F,Un=new F,Oi=new F,wr=new F,br=new F,Nn=new F;function Ns(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Nn.fromArray(r,s);const a=i.x*Math.abs(Nn.x)+i.y*Math.abs(Nn.y)+i.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),h=n.dot(Nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $d=new kn,Hi=new F,Os=new F;class Mn{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);const e=Hi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Os.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(Os)),this.expandByPoint(Hi.copy(t.center).sub(Os))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const hn=new F,Hs=new F,Er=new F,bn=new F,zs=new F,Cr=new F,Vs=new F;class gr{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Hs.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(Hs);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=bn.dot(this.direction),c=-bn.dot(Er),l=bn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Hs).addScaledVector(Er,u),f}intersectSphere(t,e){hn.subVectors(t.center,this.origin);const n=hn.dot(this.direction),i=hn.dot(hn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,i,s){zs.subVectors(e,t),Cr.subVectors(n,t),Vs.crossVectors(zs,Cr);let o=this.direction.dot(Vs),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bn.subVectors(this.origin,t);const c=a*this.direction.dot(Cr.crossVectors(bn,Cr));if(c<0)return null;const l=a*this.direction.dot(zs.cross(bn));if(l<0||c+l>o)return null;const h=-a*bn.dot(Vs);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,i,s,o,a,c,l,h,d,u,f,g,v,m){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,d,u,f,g,v,m)}set(t,e,n,i,s,o,a,c,l,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/oi.setFromMatrixColumn(t,0).length(),s=1/oi.setFromMatrixColumn(t,1).length(),o=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Yd)}lookAt(t,e,n){const i=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),En.crossVectors(n,Le),En.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),En.crossVectors(n,Le)),En.normalize(),Ar.crossVectors(Le,En),i[0]=En.x,i[4]=Ar.x,i[8]=Le.x,i[1]=En.y,i[5]=Ar.y,i[9]=Le.y,i[2]=En.z,i[6]=Ar.z,i[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],S=n[7],_=n[11],E=n[15],C=i[0],T=i[4],L=i[8],w=i[12],M=i[1],P=i[5],B=i[9],O=i[13],G=i[2],Z=i[6],W=i[10],nt=i[14],V=i[3],dt=i[7],_t=i[11],yt=i[15];return s[0]=o*C+a*M+c*G+l*V,s[4]=o*T+a*P+c*Z+l*dt,s[8]=o*L+a*B+c*W+l*_t,s[12]=o*w+a*O+c*nt+l*yt,s[1]=h*C+d*M+u*G+f*V,s[5]=h*T+d*P+u*Z+f*dt,s[9]=h*L+d*B+u*W+f*_t,s[13]=h*w+d*O+u*nt+f*yt,s[2]=g*C+v*M+m*G+p*V,s[6]=g*T+v*P+m*Z+p*dt,s[10]=g*L+v*B+m*W+p*_t,s[14]=g*w+v*O+m*nt+p*yt,s[3]=y*C+S*M+_*G+E*V,s[7]=y*T+S*P+_*Z+E*dt,s[11]=y*L+S*B+_*W+E*_t,s[15]=y*w+S*O+_*nt+E*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*d-i*l*d-s*a*u+n*l*u+i*a*f-n*c*f)+v*(+e*c*f-e*l*u+s*o*u-i*o*f+i*l*h-s*c*h)+m*(+e*l*d-e*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*l-v*u*l+v*c*f-a*m*f-d*c*p+a*u*p,S=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,_=h*v*l-g*d*l+g*a*f-o*v*f-h*a*p+o*d*p,E=g*d*c-h*v*c-g*a*u+o*v*u+h*a*m-o*d*m,C=e*y+n*S+i*_+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return t[0]=y*T,t[1]=(v*u*s-d*m*s-v*i*f+n*m*f+d*i*p-n*u*p)*T,t[2]=(a*m*s-v*c*s+v*i*l-n*m*l-a*i*p+n*c*p)*T,t[3]=(d*c*s-a*u*s-d*i*l+n*u*l+a*i*f-n*c*f)*T,t[4]=S*T,t[5]=(h*m*s-g*u*s+g*i*f-e*m*f-h*i*p+e*u*p)*T,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*T,t[7]=(o*u*s-h*c*s+h*i*l-e*u*l-o*i*f+e*c*f)*T,t[8]=_*T,t[9]=(g*d*s-h*v*s-g*n*f+e*v*f+h*n*p-e*d*p)*T,t[10]=(o*v*s-g*a*s+g*n*l-e*v*l-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*d*s-h*n*l+e*d*l+o*n*f-e*a*f)*T,t[12]=E*T,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*m+e*d*m)*T,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*T,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,g=s*d,v=o*h,m=o*d,p=a*d,y=c*l,S=c*h,_=c*d,E=n.x,C=n.y,T=n.z;return i[0]=(1-(v+p))*E,i[1]=(f+_)*E,i[2]=(g-S)*E,i[3]=0,i[4]=(f-_)*C,i[5]=(1-(u+p))*C,i[6]=(m+y)*C,i[7]=0,i[8]=(g+S)*T,i[9]=(m-y)*T,i[10]=(1-(u+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=oi.set(i[0],i[1],i[2]).length();const o=oi.set(i[4],i[5],i[6]).length(),a=oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ze.copy(this);const l=1/s,h=1/o,d=1/a;return Ze.elements[0]*=l,Ze.elements[1]*=l,Ze.elements[2]*=l,Ze.elements[4]*=h,Ze.elements[5]*=h,Ze.elements[6]*=h,Ze.elements[8]*=d,Ze.elements[9]*=d,Ze.elements[10]*=d,e.setFromRotationMatrix(Ze),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=rn,c=!1){const l=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===rn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ps)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=rn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===rn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ps)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const oi=new F,Ze=new Wt,jd=new F(0,0,0),Yd=new F(1,1,1),En=new F,Ar=new F,Le=new F,sl=new Wt,ol=new Je;class We{constructor(t=0,e=0,n=0,i=We.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ol.setFromEuler(this),this.setFromQuaternion(ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}We.DEFAULT_ORDER="XYZ";class La{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jd=0;const al=new F,ai=new Je,dn=new Wt,Tr=new F,zi=new F,Kd=new F,Qd=new Je,ll=new F(1,0,0),cl=new F(0,1,0),hl=new F(0,0,1),dl={type:"added"},tu={type:"removed"},li={type:"childadded",child:null},Gs={type:"childremoved",child:null};class fe extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ve(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new F,e=new We,n=new Je,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(zi,Tr,this.up):dn.lookAt(Tr,zi,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),ai.setFromRotationMatrix(dn),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}fe.DEFAULT_UP=new F(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qe=new F,un=new F,Ws=new F,fn=new F,ci=new F,hi=new F,ul=new F,Xs=new F,Zs=new F,qs=new F,$s=new Kt,js=new Kt,Ys=new Kt;class ke{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){qe.subVectors(i,e),un.subVectors(n,e),Ws.subVectors(t,e);const o=qe.dot(qe),a=qe.dot(un),c=qe.dot(Ws),l=un.dot(un),h=un.dot(Ws),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fn.x),c.addScaledVector(o,fn.y),c.addScaledVector(a,fn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return $s.setScalar(0),js.setScalar(0),Ys.setScalar(0),$s.fromBufferAttribute(t,e),js.fromBufferAttribute(t,n),Ys.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector($s,s.x),o.addScaledVector(js,s.y),o.addScaledVector(Ys,s.z),o}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),un.subVectors(t,e),qe.cross(un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),qe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ke.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;ci.subVectors(i,n),hi.subVectors(s,n),Xs.subVectors(t,n);const c=ci.dot(Xs),l=hi.dot(Xs);if(c<=0&&l<=0)return e.copy(n);Zs.subVectors(t,i);const h=ci.dot(Zs),d=hi.dot(Zs);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ci,o);qs.subVectors(t,s);const f=ci.dot(qs),g=hi.dot(qs);if(g>=0&&f<=g)return e.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ul.subVectors(s,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(ul,a);const p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(ci,o).addScaledVector(hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Js(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Ra(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Js(o,s,t+1/3),this.g=Js(o,s,t),this.b=Js(o,s,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Jt.workingToColorSpace(we.copy(this),t),Math.round(Gt(we.r*255,0,255))*65536+Math.round(Gt(we.g*255,0,255))*256+Math.round(Gt(we.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(we.copy(this),e);const n=we.r,i=we.g,s=we.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Oe){Jt.workingToColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Rr);const n=tr(Cn.h,Rr.h,e),i=tr(Cn.s,Rr.s,e),s=tr(Cn.l,Rr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Bt;Bt.NAMES=kc;let eu=0;class on extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Ve(),this.name="",this.type="Material",this.blending=Ei,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=wo,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ka&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Dc extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new F,Fr=new et;let nu=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ha,this.updateRanges=[],this.gpuType=Ye,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=je(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=je(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=je(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=je(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=je(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ha&&(t.usage=this.usage),t}}class Bc extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uc extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let iu=0;const Ne=new Wt,Ks=new fe,di=new F,Pe=new kn,Vi=new kn,ye=new F;class ge extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Ve(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pc(t)?Uc:Bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,n){return Ne.makeTranslation(t,e,n),this.applyMatrix4(Ne),this}scale(t,e,n){return Ne.makeScale(t,e,n),this.applyMatrix4(Ne),this}lookAt(t){return Ks.lookAt(t),Ks.updateMatrix(),this.applyMatrix4(Ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Pe.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Pe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Vi.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Pe.min,Vi.min),Pe.expandByPoint(ye),ye.addVectors(Pe.max,Vi.max),Pe.expandByPoint(ye)):(Pe.expandByPoint(Vi.min),Pe.expandByPoint(Vi.max))}Pe.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ye.fromBufferAttribute(a,l),c&&(di.fromBufferAttribute(t,l),ye.add(di)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new F,c[L]=new F;const l=new F,h=new F,d=new F,u=new et,f=new et,g=new et,v=new F,m=new F;function p(L,w,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,L),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(v),a[w].add(v),a[M].add(v),c[L].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,w=y.length;L<w;++L){const M=y[L],P=M.start,B=M.count;for(let O=P,G=P+B;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new F,_=new F,E=new F,C=new F;function T(L){E.fromBufferAttribute(i,L),C.copy(E);const w=a[L];S.copy(w),S.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(C,w);const P=_.dot(c[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,P)}for(let L=0,w=y.length;L<w;++L){const M=y[L],P=M.start,B=M.count;for(let O=P,G=P+B;O<G;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Ge(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new Wt,On=new gr,Lr=new Mn,pl=new F,Pr=new F,Ir=new F,kr=new F,Qs=new F,Dr=new F,ml=new F,Br=new F;class ze extends fe{constructor(t=new ge,e=new Dc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Dr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],d=s[c];h!==0&&(Qs.fromBufferAttribute(d,t),o?Dr.addScaledVector(Qs,h):Dr.addScaledVector(Qs.sub(e),h))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),On.copy(t.ray).recast(t.near),!(Lr.containsPoint(On.origin)===!1&&(On.intersectSphere(Lr,pl)===null||On.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(s).invert(),On.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=S;_<E;_+=3){const C=a.getX(_),T=a.getX(_+1),L=a.getX(_+2);i=Ur(this,p,t,n,l,h,d,C,T,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);i=Ur(this,o,t,n,l,h,d,y,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=S;_<E;_+=3){const C=_,T=_+1,L=_+2;i=Ur(this,p,t,n,l,h,d,C,T,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,S=m+1,_=m+2;i=Ur(this,o,t,n,l,h,d,y,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function ru(r,t,e,n,i,s,o,a){let c;if(t.side===Te?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Pn,a),c===null)return null;Br.copy(a),Br.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Br);return l<e.near||l>e.far?null:{distance:l,point:Br.clone(),object:r}}function Ur(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Pr),r.getVertexPosition(c,Ir),r.getVertexPosition(l,kr);const h=ru(r,t,e,n,Pr,Ir,kr,ml);if(h){const d=new F;ke.getBarycoord(ml,Pr,Ir,kr,d),i&&(h.uv=ke.getInterpolatedAttribute(i,a,c,l,d,new et)),s&&(h.uv1=ke.getInterpolatedAttribute(s,a,c,l,d,new et)),o&&(h.normal=ke.getInterpolatedAttribute(o,a,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new F,materialIndex:0};ke.getNormal(Pr,Ir,kr,u.normal),h.face=u,h.barycoord=d}return h}class _r extends ge{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function g(v,m,p,y,S,_,E,C,T,L,w){const M=_/T,P=E/L,B=_/2,O=E/2,G=C/2,Z=T+1,W=L+1;let nt=0,V=0;const dt=new F;for(let _t=0;_t<W;_t++){const yt=_t*P-O;for(let Ot=0;Ot<Z;Ot++){const $t=Ot*M-B;dt[v]=$t*y,dt[m]=yt*S,dt[p]=G,l.push(dt.x,dt.y,dt.z),dt[v]=0,dt[m]=0,dt[p]=C>0?1:-1,h.push(dt.x,dt.y,dt.z),d.push(Ot/T),d.push(1-_t/L),nt+=1}}for(let _t=0;_t<L;_t++)for(let yt=0;yt<T;yt++){const Ot=u+yt+Z*_t,$t=u+yt+Z*(_t+1),te=u+(yt+1)+Z*(_t+1),jt=u+(yt+1)+Z*_t;c.push(Ot,$t,jt),c.push($t,te,jt),V+=6}a.addGroup(f,V,w),f+=V,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(r){const t={};for(let e=0;e<r.length;e++){const n=Ii(r[e]);for(const i in n)t[i]=n[i]}return t}function su(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Nc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const ou={clone:Ii,merge:Ce};var au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Oc extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const An=new F,gl=new et,_l=new et;class Ie extends Oc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ci*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pi*2*Math.atan(Math.tan(Ci*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,gl,_l),e.subVectors(_l,gl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ci*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ui=-90,fi=1;class cu extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ie(ui,fi,t,e);i.layers=this.layers,this.add(i);const s=new Ie(ui,fi,t,e);s.layers=this.layers,this.add(s);const o=new Ie(ui,fi,t,e);o.layers=this.layers,this.add(o);const a=new Ie(ui,fi,t,e);a.layers=this.layers,this.add(a);const c=new Ie(ui,fi,t,e);c.layers=this.layers,this.add(c);const l=new Ie(ui,fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hc extends Me{constructor(t=[],e=Ri,n,i,s,o,a,c,l,h){super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hu extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _r(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Fn});s.uniforms.tEquirect.value=e;const o=new ze(i,s),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=nn),new cu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Nr extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const du={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(du)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class D_ extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ha,this.updateRanges=[],this.version=0,this.uuid=Ve()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ve()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ve()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ee=new F;class ms{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=je(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=je(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=je(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=je(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=je(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ms(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fu extends on{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let pi;const Gi=new F,mi=new F,gi=new F,_i=new et,Wi=new et,Vc=new Wt,Or=new F,Xi=new F,Hr=new F,vl=new et,eo=new et,xl=new et;class B_ extends fe{constructor(t=new fu){if(super(),this.isSprite=!0,this.type="Sprite",pi===void 0){pi=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uu(e,5);pi.setIndex([0,1,2,0,2,3]),pi.setAttribute("position",new ms(n,3,0,!1)),pi.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=pi,this.material=t,this.center=new et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mi.setFromMatrixScale(this.matrixWorld),Vc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mi.multiplyScalar(-gi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;zr(Or.set(-.5,-.5,0),gi,o,mi,i,s),zr(Xi.set(.5,-.5,0),gi,o,mi,i,s),zr(Hr.set(.5,.5,0),gi,o,mi,i,s),vl.set(0,0),eo.set(1,0),xl.set(1,1);let a=t.ray.intersectTriangle(Or,Xi,Hr,!1,Gi);if(a===null&&(zr(Xi.set(-.5,.5,0),gi,o,mi,i,s),eo.set(0,1),a=t.ray.intersectTriangle(Or,Hr,Xi,!1,Gi),a===null))return;const c=t.ray.origin.distanceTo(Gi);c<t.near||c>t.far||e.push({distance:c,point:Gi.clone(),uv:ke.getInterpolation(Gi,Or,Xi,Hr,vl,eo,xl,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zr(r,t,e,n,i,s){_i.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Wi.x=s*_i.x-i*_i.y,Wi.y=i*_i.x+s*_i.y):Wi.copy(_i),r.copy(t),r.x+=Wi.x,r.y+=Wi.y,r.applyMatrix4(Vc)}const yl=new F,Ml=new Kt,Sl=new Kt,pu=new F,wl=new Wt,Vr=new F,no=new Mn,bl=new Wt,io=new gr;class U_ extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ja,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),t.ray.intersectsSphere(no)!==!1&&(bl.copy(i).invert(),io.copy(t.ray).applyMatrix4(bl),!(this.boundingBox!==null&&io.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,io)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Kt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ja?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Ml.fromBufferAttribute(i.attributes.skinIndex,t),Sl.fromBufferAttribute(i.attributes.skinWeight,t),yl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Sl.getComponent(s);if(o!==0){const a=Ml.getComponent(s);wl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(pu.copy(yl).applyMatrix4(wl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class mu extends fe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gc extends Me{constructor(t=null,e=1,n=1,i,s,o,a,c,l=De,h=De,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const El=new Wt,gu=new Wt;class Wc{constructor(t=[],e=[]){this.uuid=Ve(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:gu;El.multiplyMatrices(a,e[s]),El.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Gc(e,t,t,He,Ye);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new mu),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Cl extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vi=new Wt,Al=new Wt,Gr=[],Tl=new kn,_u=new Wt,Zi=new ze,qi=new Mn;class N_ extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_u)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),Tl.copy(t.boundingBox).applyMatrix4(vi),this.boundingBox.union(Tl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),qi.copy(t.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,vi),Al.multiplyMatrices(n,vi),Zi.matrixWorld=Al,Zi.raycast(t,Gr);for(let o=0,a=Gr.length;o<a;o++){const c=Gr[o];c.instanceId=s,c.object=this,e.push(c)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gc(new Float32Array(i*this.count),i,this.count,ba,Ye));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ro=new F,vu=new F,xu=new zt;class Gn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ro.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xu.getNormalMatrix(t),i=this.coplanarPoint(ro).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new Mn,yu=new et(.5,.5),Wr=new F;class Pa{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,s=new Gn,o=new Gn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],S=s[13],_=s[14],E=s[15];if(i[0].setComponents(l-o,f-h,p-g,E-y).normalize(),i[1].setComponents(l+o,f+h,p+g,E+y).normalize(),i[2].setComponents(l+a,f+d,p+v,E+S).normalize(),i[3].setComponents(l-a,f-d,p-v,E-S).normalize(),n)i[4].setComponents(c,u,m,_).normalize(),i[5].setComponents(l-c,f-u,p-m,E-_).normalize();else if(i[4].setComponents(l-c,f-u,p-m,E-_).normalize(),e===rn)i[5].setComponents(l+c,f+u,p+m,E+_).normalize();else if(e===ps)i[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){Hn.center.set(0,0,0);const e=yu.distanceTo(t.center);return Hn.radius=.7071067811865476+e,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Wr.x=i.normal.x>0?t.max.x:t.min.x,Wr.y=i.normal.y>0?t.max.y:t.min.y,Wr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mu extends on{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gs=new F,_s=new F,Rl=new Wt,$i=new gr,Xr=new Mn,so=new F,Fl=new F;class Xc extends fe{constructor(t=new ge,e=new Mu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)gs.fromBufferAttribute(e,i-1),_s.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=gs.distanceTo(_s);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=s,t.ray.intersectsSphere(Xr)===!1)return;Rl.copy(i).invert(),$i.copy(t.ray).applyMatrix4(Rl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),y=h.getX(v+1),S=Zr(this,t,$i,c,p,y,v);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Zr(this,t,$i,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=Zr(this,t,$i,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Zr(this,t,$i,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zr(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(gs.fromBufferAttribute(a,i),_s.fromBufferAttribute(a,s),e.distanceSqToSegment(gs,_s,so,Fl)>n)return;so.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(so);if(!(l<t.near||l>t.far))return{distance:l,point:Fl.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Ll=new F,Pl=new F;class O_ extends Xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ll.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ll.distanceTo(Pl);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H_ extends Xc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Su extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Il=new Wt,da=new gr,qr=new Mn,$r=new F;class z_ extends fe{constructor(t=new ge,e=new Su){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=s,t.ray.intersectsSphere(qr)===!1)return;Il.copy(i).invert(),da.copy(t.ray).applyMatrix4(Il);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const m=l.getX(g);$r.fromBufferAttribute(d,m),kl($r,m,c,i,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)$r.fromBufferAttribute(d,g),kl($r,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function kl(r,t,e,n,i,s,o){const a=da.distanceSqToPoint(r);if(a<e){const c=new F;da.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class V_ extends Me{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zc extends Me{constructor(t,e,n=Yn,i,s,o,a=De,c=De,l,h=sr,d=1){if(h!==sr&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qc extends Me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $c extends ge{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+s,v=i+1,m=new F,p=new F;for(let y=0;y<=g;y++){let S=0,_=0,E=0,C=0;if(y<=n){const w=y/n,M=w*Math.PI/2;_=-h-t*Math.cos(M),E=t*Math.sin(M),C=-t*Math.cos(M),S=w*d}else if(y<=n+s){const w=(y-n)/s;_=-h+w*e,E=t,C=0,S=d+w*u}else{const w=(y-n-s)/n,M=w*Math.PI/2;_=h+t*Math.sin(M),E=t*Math.cos(M),C=t*Math.sin(M),S=d+u+w*d}const T=Math.max(0,Math.min(1,S/f));let L=0;y===0?L=.5/i:y===g&&(L=-.5/i);for(let w=0;w<=i;w++){const M=w/i,P=M*Math.PI*2,B=Math.sin(P),O=Math.cos(P);p.x=-E*O,p.y=_,p.z=E*B,a.push(p.x,p.y,p.z),m.set(-E*O,C,E*B),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+L,T)}if(y>0){const w=(y-1)*v;for(let M=0;M<i;M++){const P=w+M,B=w+M+1,O=y*v+M,G=y*v+M+1;o.push(P,B,O),o.push(B,G,O)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class jc extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new F,h=new et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ia extends ge{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function y(){const _=new F,E=new F;let C=0;const T=(e-t)/n;for(let L=0;L<=s;L++){const w=[],M=L/s,P=M*(e-t)+t;for(let B=0;B<=i;B++){const O=B/i,G=O*c+a,Z=Math.sin(G),W=Math.cos(G);E.x=P*Z,E.y=-M*n+m,E.z=P*W,d.push(E.x,E.y,E.z),_.set(Z,T,W).normalize(),u.push(_.x,_.y,_.z),f.push(O,1-M),w.push(g++)}v.push(w)}for(let L=0;L<i;L++)for(let w=0;w<s;w++){const M=v[w][L],P=v[w+1][L],B=v[w+1][L+1],O=v[w][L+1];(t>0||w!==0)&&(h.push(M,P,O),C+=3),(e>0||w!==s-1)&&(h.push(P,B,O),C+=3)}l.addGroup(p,C,0),p+=C}function S(_){const E=g,C=new et,T=new F;let L=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const P=g;for(let B=0;B<=i;B++){const G=B/i*c+a,Z=Math.cos(G),W=Math.sin(G);T.x=w*W,T.y=m*M,T.z=w*Z,d.push(T.x,T.y,T.z),u.push(0,M,0),C.x=Z*.5+.5,C.y=W*.5*M+.5,f.push(C.x,C.y),g++}for(let B=0;B<i;B++){const O=E+B,G=P+B;_===!0?h.push(G,G+1,O):h.push(G+1,G,O),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yc extends Ia{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Yc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bs extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new F,_=new F,E=new F;for(let C=0;C<e.length;C+=3)f(e[C+0],S),f(e[C+1],_),f(e[C+2],E),c(S,_,E,y)}function c(y,S,_,E){const C=E+1,T=[];for(let L=0;L<=C;L++){T[L]=[];const w=y.clone().lerp(_,L/C),M=S.clone().lerp(_,L/C),P=C-L;for(let B=0;B<=P;B++)B===0&&L===C?T[L][B]=w:T[L][B]=w.clone().lerp(M,B/P)}for(let L=0;L<C;L++)for(let w=0;w<2*(C-L)-1;w++){const M=Math.floor(w/2);w%2===0?(u(T[L][M+1]),u(T[L+1][M]),u(T[L][M])):(u(T[L][M+1]),u(T[L+1][M+1]),u(T[L+1][M]))}}function l(y){const S=new F;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(y),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function h(){const y=new F;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];const _=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(_,1-E)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const S=o[y+0],_=o[y+2],E=o[y+4],C=Math.max(S,_,E),T=Math.min(S,_,E);C>.9&&T<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,S){const _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const y=new F,S=new F,_=new F,E=new F,C=new et,T=new et,L=new et;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),S.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),C.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),E.copy(y).add(S).add(_).divideScalar(3);const P=m(E);v(C,M+0,y,P),v(T,M+2,S,P),v(L,M+4,_,P)}}function v(y,S,_,E){E<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.vertices,t.indices,t.radius,t.details)}}class Jc extends bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}const jr=new F,Yr=new F,oo=new F,Jr=new ke;class G_ extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),s=Math.cos(Ci*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:v,b:m,c:p}=Jr;if(v.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Jr.getNormal(oo),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){const S=(y+1)%3,_=d[y],E=d[S],C=Jr[h[y]],T=Jr[h[S]],L=`${_}_${E}`,w=`${E}_${_}`;w in u&&u[w]?(oo.dot(u[w].normal)<=s&&(f.push(C.x,C.y,C.z),f.push(T.x,T.y,T.z)),u[w]=null):L in u||(u[L]={index0:l[y],index1:l[S],normal:oo.clone()})}}for(const g in u)if(u[g]){const{index0:v,index1:m}=u[g];jr.fromBufferAttribute(a,v),Yr.fromBufferAttribute(a,m),f.push(jr.x,jr.y,jr.z),f.push(Yr.x,Yr.y,Yr.z)}this.setAttribute("position",new Xt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class an{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new et:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,i=[],s=[],o=[],a=new F,c=new Wt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Gt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Gt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ka extends an{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wu extends ka{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Da(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Kr=new F,ao=new Da,lo=new Da,co=new Da;class bu extends an{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Kr.subVectors(i[0],i[1]).add(i[0]),l=Kr);const d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Kr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ao.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,v,m),lo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,v,m),co.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),lo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),co.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ao.calc(c),lo.calc(c),co.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function Eu(r,t){const e=1-r;return e*e*t}function Cu(r,t){return 2*(1-r)*r*t}function Au(r,t){return r*r*t}function er(r,t,e,n){return Eu(r,t)+Cu(r,e)+Au(r,n)}function Tu(r,t){const e=1-r;return e*e*e*t}function Ru(r,t){const e=1-r;return 3*e*e*r*t}function Fu(r,t){return 3*(1-r)*r*r*t}function Lu(r,t){return r*r*r*t}function nr(r,t,e,n,i){return Tu(r,t)+Ru(r,e)+Fu(r,n)+Lu(r,i)}class Kc extends an{constructor(t=new et,e=new et,n=new et,i=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new et){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,i.x,s.x,o.x,a.x),nr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pu extends an{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,i.x,s.x,o.x,a.x),nr(t,i.y,s.y,o.y,a.y),nr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qc extends an{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iu extends an{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends an{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(er(t,i.x,s.x,o.x),er(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends an{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(er(t,i.x,s.x,o.x),er(t,i.y,s.y,o.y),er(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Dl(a,c.x,l.x,h.x,d.x),Dl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new et().fromArray(i))}return this}}var ua=Object.freeze({__proto__:null,ArcCurve:wu,CatmullRomCurve3:bu,CubicBezierCurve:Kc,CubicBezierCurve3:Pu,EllipseCurve:ka,LineCurve:Qc,LineCurve3:Iu,QuadraticBezierCurve:th,QuadraticBezierCurve3:ku,SplineCurve:eh});class Du extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ua[i.type]().fromJSON(i))}return this}}class Bl extends Du{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qc(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new th(this.currentPoint.clone(),new et(t,e),new et(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Kc(this.currentPoint.clone(),new et(t,e),new et(n,i),new et(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,o,a,c),this}absellipse(t,e,n,i,s,o,a,c){const l=new ka(t,e,n,i,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nh extends Bl{constructor(t){super(t),this.uuid=Ve(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Bl().fromJSON(i))}return this}}function Bu(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=ih(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=zu(r,t,s,e)),r.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<i;u+=e){const f=r[u],g=r[u+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return cr(s,o,e,a,c,l,0),o}function ih(r,t,e,n,i){let s;if(i===Ku(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Ul(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Ul(o/n|0,r[o],r[o+1],s);return s&&ki(s,s.next)&&(dr(s),s=s.next),s}function Kn(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(ki(e,e.next)||ue(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Zu(r,n,i,s);let a=r;for(;r.prev!==r.next;){const c=r.prev,l=r.next;if(s?Nu(r,n,i,s):Uu(r)){t.push(c.i,r.i,l.i),dr(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=Ou(Kn(r),t),cr(r,t,e,n,i,s,2)):o===2&&Hu(r,t,e,n,i,s):cr(Kn(r),t,e,n,i,s,1);break}}}function Uu(r){const t=r.prev,e=r,n=r.next;if(ue(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,s,o),d=Math.min(a,c,l),u=Math.max(i,s,o),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ji(i,a,s,c,o,l,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nu(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ue(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,h=i.y,d=s.y,u=o.y,f=Math.min(a,c,l),g=Math.min(h,d,u),v=Math.max(a,c,l),m=Math.max(h,d,u),p=fa(f,g,t,e,n),y=fa(v,m,t,e,n);let S=r.prevZ,_=r.nextZ;for(;S&&S.z>=p&&_&&_.z<=y;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&Ji(a,h,c,d,l,u,S.x,S.y)&&ue(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ji(a,h,c,d,l,u,_.x,_.y)&&ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&Ji(a,h,c,d,l,u,S.x,S.y)&&ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ji(a,h,c,d,l,u,_.x,_.y)&&ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ou(r,t){let e=r;do{const n=e.prev,i=e.next.next;!ki(n,i)&&sh(n,e,e.next,i)&&hr(n,i)&&hr(i,n)&&(t.push(n.i,e.i,i.i),dr(e),dr(e.next),e=r=i),e=e.next}while(e!==r);return Kn(e)}function Hu(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ju(o,a)){let c=oh(o,a);o=Kn(o,o.next),c=Kn(c,c.next),cr(o,t,e,n,i,s,0),cr(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function zu(r,t,e,n){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=ih(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push($u(l))}i.sort(Vu);for(let s=0;s<i.length;s++)e=Gu(i[s],e);return e}function Vu(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Gu(r,t){const e=Wu(r,t);if(!e)return t;const n=oh(e,r);return Kn(n,n.next),Kn(e,e.next)}function Wu(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,o;if(ki(r,e))return e;do{if(ki(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&rh(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){const d=Math.abs(i-e.y)/(n-e.x);hr(e,r)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Xu(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Xu(r,t){return ue(r.prev,r,t.prev)<0&&ue(t.next,r,r.next)<0}function Zu(r,t,e,n){let i=r;do i.z===0&&(i.z=fa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,qu(i)}function qu(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function fa(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function $u(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function rh(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ji(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&rh(r,t,e,n,i,s,o,a)}function ju(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Yu(r,t)&&(hr(r,t)&&hr(t,r)&&Ju(r,t)&&(ue(r.prev,r,t.prev)||ue(r,t.prev,t))||ki(r,t)&&ue(r.prev,r,r.next)>0&&ue(t.prev,t,t.next)>0)}function ue(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ki(r,t){return r.x===t.x&&r.y===t.y}function sh(r,t,e,n){const i=ts(ue(r,t,e)),s=ts(ue(r,t,n)),o=ts(ue(e,n,r)),a=ts(ue(e,n,t));return!!(i!==s&&o!==a||i===0&&Qr(r,e,t)||s===0&&Qr(r,n,t)||o===0&&Qr(e,r,n)||a===0&&Qr(e,t,n))}function Qr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ts(r){return r>0?1:r<0?-1:0}function Yu(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&sh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function hr(r,t){return ue(r.prev,r,r.next)<0?ue(r,t,r.next)>=0&&ue(r,r.prev,t)>=0:ue(r,t,r.prev)<0||ue(r,r.next,t)<0}function Ju(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function oh(r,t){const e=pa(r.i,r.x,r.y),n=pa(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ul(r,t,e,n){const i=pa(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function dr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function pa(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ku(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Qu{static triangulate(t,e,n=2){return Bu(t,e,n)}}class vn{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return vn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Nl(t),Ol(n,t);let o=t.length;e.forEach(Nl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Ol(n,e[c]);const a=Qu.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Nl(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ol(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ah extends ge{constructor(t=new nh([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:tf;let S,_=!1,E,C,T,L;p&&(S=p.getSpacedPoints(h),_=!0,u=!1,E=p.computeFrenetFrames(h,!1),C=new F,T=new F,L=new F),u||(m=0,f=0,g=0,v=0);const w=a.extractPoints(l);let M=w.shape;const P=w.holes;if(!vn.isClockWise(M)){M=M.reverse();for(let Q=0,Y=P.length;Q<Y;Q++){const j=P[Q];vn.isClockWise(j)&&(P[Q]=j.reverse())}}function O(Q){const j=10000000000000001e-36;let $=Q[0];for(let ct=1;ct<=Q.length;ct++){const it=ct%Q.length,ht=Q[it],Ut=ht.x-$.x,Dt=ht.y-$.y,A=Ut*Ut+Dt*Dt,x=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs($.x),Math.abs($.y)),U=j*x*x;if(A<=U){Q.splice(it,1),ct--;continue}$=ht}}O(M),P.forEach(O);const G=P.length,Z=M;for(let Q=0;Q<G;Q++){const Y=P[Q];M=M.concat(Y)}function W(Q,Y,j){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Y,j)}const nt=M.length;function V(Q,Y,j){let $,ct,it;const ht=Q.x-Y.x,Ut=Q.y-Y.y,Dt=j.x-Q.x,A=j.y-Q.y,x=ht*ht+Ut*Ut,U=ht*A-Ut*Dt;if(Math.abs(U)>Number.EPSILON){const z=Math.sqrt(x),K=Math.sqrt(Dt*Dt+A*A),X=Y.x-Ut/z,At=Y.y+ht/z,lt=j.x-A/K,bt=j.y+Dt/K,Et=((lt-X)*A-(bt-At)*Dt)/(ht*A-Ut*Dt);$=X+ht*Et-Q.x,ct=At+Ut*Et-Q.y;const rt=$*$+ct*ct;if(rt<=2)return new et($,ct);it=Math.sqrt(rt/2)}else{let z=!1;ht>Number.EPSILON?Dt>Number.EPSILON&&(z=!0):ht<-Number.EPSILON?Dt<-Number.EPSILON&&(z=!0):Math.sign(Ut)===Math.sign(A)&&(z=!0),z?($=-Ut,ct=ht,it=Math.sqrt(x)):($=ht,ct=Ut,it=Math.sqrt(x/2))}return new et($/it,ct/it)}const dt=[];for(let Q=0,Y=Z.length,j=Y-1,$=Q+1;Q<Y;Q++,j++,$++)j===Y&&(j=0),$===Y&&($=0),dt[Q]=V(Z[Q],Z[j],Z[$]);const _t=[];let yt,Ot=dt.concat();for(let Q=0,Y=G;Q<Y;Q++){const j=P[Q];yt=[];for(let $=0,ct=j.length,it=ct-1,ht=$+1;$<ct;$++,it++,ht++)it===ct&&(it=0),ht===ct&&(ht=0),yt[$]=V(j[$],j[it],j[ht]);_t.push(yt),Ot=Ot.concat(yt)}let $t;if(m===0)$t=vn.triangulateShape(Z,P);else{const Q=[],Y=[];for(let j=0;j<m;j++){const $=j/m,ct=f*Math.cos($*Math.PI/2),it=g*Math.sin($*Math.PI/2)+v;for(let ht=0,Ut=Z.length;ht<Ut;ht++){const Dt=W(Z[ht],dt[ht],it);Rt(Dt.x,Dt.y,-ct),$===0&&Q.push(Dt)}for(let ht=0,Ut=G;ht<Ut;ht++){const Dt=P[ht];yt=_t[ht];const A=[];for(let x=0,U=Dt.length;x<U;x++){const z=W(Dt[x],yt[x],it);Rt(z.x,z.y,-ct),$===0&&A.push(z)}$===0&&Y.push(A)}}$t=vn.triangulateShape(Q,Y)}const te=$t.length,jt=g+v;for(let Q=0;Q<nt;Q++){const Y=u?W(M[Q],Ot[Q],jt):M[Q];_?(T.copy(E.normals[0]).multiplyScalar(Y.x),C.copy(E.binormals[0]).multiplyScalar(Y.y),L.copy(S[0]).add(T).add(C),Rt(L.x,L.y,L.z)):Rt(Y.x,Y.y,0)}for(let Q=1;Q<=h;Q++)for(let Y=0;Y<nt;Y++){const j=u?W(M[Y],Ot[Y],jt):M[Y];_?(T.copy(E.normals[Q]).multiplyScalar(j.x),C.copy(E.binormals[Q]).multiplyScalar(j.y),L.copy(S[Q]).add(T).add(C),Rt(L.x,L.y,L.z)):Rt(j.x,j.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){const Y=Q/m,j=f*Math.cos(Y*Math.PI/2),$=g*Math.sin(Y*Math.PI/2)+v;for(let ct=0,it=Z.length;ct<it;ct++){const ht=W(Z[ct],dt[ct],$);Rt(ht.x,ht.y,d+j)}for(let ct=0,it=P.length;ct<it;ct++){const ht=P[ct];yt=_t[ct];for(let Ut=0,Dt=ht.length;Ut<Dt;Ut++){const A=W(ht[Ut],yt[Ut],$);_?Rt(A.x,A.y+S[h-1].y,S[h-1].x+j):Rt(A.x,A.y,d+j)}}}q(),tt();function q(){const Q=i.length/3;if(u){let Y=0,j=nt*Y;for(let $=0;$<te;$++){const ct=$t[$];wt(ct[2]+j,ct[1]+j,ct[0]+j)}Y=h+m*2,j=nt*Y;for(let $=0;$<te;$++){const ct=$t[$];wt(ct[0]+j,ct[1]+j,ct[2]+j)}}else{for(let Y=0;Y<te;Y++){const j=$t[Y];wt(j[2],j[1],j[0])}for(let Y=0;Y<te;Y++){const j=$t[Y];wt(j[0]+nt*h,j[1]+nt*h,j[2]+nt*h)}}n.addGroup(Q,i.length/3-Q,0)}function tt(){const Q=i.length/3;let Y=0;xt(Z,Y),Y+=Z.length;for(let j=0,$=P.length;j<$;j++){const ct=P[j];xt(ct,Y),Y+=ct.length}n.addGroup(Q,i.length/3-Q,1)}function xt(Q,Y){let j=Q.length;for(;--j>=0;){const $=j;let ct=j-1;ct<0&&(ct=Q.length-1);for(let it=0,ht=h+m*2;it<ht;it++){const Ut=nt*it,Dt=nt*(it+1),A=Y+$+Ut,x=Y+ct+Ut,U=Y+ct+Dt,z=Y+$+Dt;Zt(A,x,U,z)}}}function Rt(Q,Y,j){c.push(Q),c.push(Y),c.push(j)}function wt(Q,Y,j){oe(Q),oe(Y),oe(j);const $=i.length/3,ct=y.generateTopUV(n,i,$-3,$-2,$-1);R(ct[0]),R(ct[1]),R(ct[2])}function Zt(Q,Y,j,$){oe(Q),oe(Y),oe($),oe(Y),oe(j),oe($);const ct=i.length/3,it=y.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);R(it[0]),R(it[1]),R(it[3]),R(it[1]),R(it[2]),R(it[3])}function oe(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function R(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ef(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ua[i.type]().fromJSON(i)),new ah(n,t.options)}}const tf={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new et(s,o),new et(a,c),new et(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new et(o,1-c),new et(l,1-d),new et(u,1-g),new et(v,1-p)]:[new et(a,1-c),new et(h,1-d),new et(f,1-g),new et(m,1-p)]}};function ef(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class lh extends bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lh(t.radius,t.detail)}}class ch extends ge{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Gt(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,d=new F,u=new et,f=new F,g=new F,v=new F;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const S=n+y*h*i,_=Math.sin(S),E=Math.cos(S);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*_,d.y=t[C].y,d.z=t[C].x*E,o.push(d.x,d.y,d.z),u.x=y/e,u.y=C/(t.length-1),a.push(u.x,u.y);const T=c[3*C+0]*_,L=c[3*C+1],w=c[3*C+0]*E;l.push(T,L,w)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const _=S+y*t.length,E=_,C=_+t.length,T=_+t.length+1,L=_+1;s.push(E,C,L),s.push(T,L,C)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.points,t.segments,t.phiStart,t.phiLength)}}class Es extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*u-o;for(let S=0;S<l;S++){const _=S*d-s;g.push(_,-y,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const S=y+l*p,_=y+l*(p+1),E=y+1+l*(p+1),C=y+1+l*p;f.push(S,_,C),f.push(_,E,C)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.width,t.height,t.widthSegments,t.heightSegments)}}class hh extends ge{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/i,f=new F,g=new et;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,S=y,_=y+n+1,E=y+n+2,C=y+1;a.push(S,_,C),a.push(_,E,C)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class dh extends ge{constructor(t=new nh([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(s,3)),this.setAttribute("uv",new Xt(o,2));function l(h){const d=i.length/3,u=h.extractPoints(e);let f=u.shape;const g=u.holes;vn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];vn.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=vn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],S=y[0]+d,_=y[1]+d,E=y[2]+d;n.push(S,_,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return nf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new dh(n,t.curveSegments)}}function nf(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class uh extends ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new F,u=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],S=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const C=E/e;d.x=-t*Math.cos(i+C*s)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(i+C*s)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+_,1-S),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const S=h[p][y+1],_=h[p][y],E=h[p+1][y],C=h[p+1][y+1];(p!==0||o>0)&&f.push(S,_,C),(p!==n-1||c<Math.PI)&&f.push(_,E,C)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fh extends ge{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new F,d=new F,u=new F;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rf extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class W_ extends rf{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class X_ extends on{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Z_ extends on{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sf extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class of extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function jn(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ph(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mh(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ma(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Ba(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}function af(r,t,e,n,i=30){const s=r.clone();s.name=t;const o=[];for(let c=0;c<s.tracks.length;++c){const l=s.tracks[c],h=l.getValueSize(),d=[],u=[];for(let f=0;f<l.times.length;++f){const g=l.times[f]*i;if(!(g<e||g>=n)){d.push(l.times[f]);for(let v=0;v<h;++v)u.push(l.values[f*h+v])}}d.length!==0&&(l.times=jn(d,l.times.constructor),l.values=jn(u,l.values.constructor),o.push(l))}s.tracks=o;let a=1/0;for(let c=0;c<s.tracks.length;++c)a>s.tracks[c].times[0]&&(a=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*a);return s.resetDuration(),s}function lf(r,t=0,e=r,n=30){n<=0&&(n=30);const i=e.tracks.length,s=t/n;for(let o=0;o<i;++o){const a=e.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;const l=r.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0;const d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0;const f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);const g=a.times.length-1;let v;if(s<=a.times[0]){const p=h,y=d-h;v=a.values.slice(p,y)}else if(s>=a.times[g]){const p=g*d+h,y=p+d-h;v=a.values.slice(p,y)}else{const p=a.createInterpolant(),y=h,S=d-h;p.evaluate(s),v=p.resultBuffer.slice(y,S)}c==="quaternion"&&new Je().fromArray(v).normalize().conjugate().toArray(v);const m=l.times.length;for(let p=0;p<m;++p){const y=p*f+u;if(c==="quaternion")Je.multiplyQuaternionsFlat(l.values,y,v,0,l.values,y);else{const S=f-u*2;for(let _=0;_<S;++_)l.values[y+_]-=v[_]}}}return r.blendMode=Fc,r}class q_{static convertArray(t,e){return jn(t,e)}static isTypedArray(t){return ph(t)}static getKeyframeOrder(t){return mh(t)}static sortedArray(t,e,n){return ma(t,e,n)}static flattenJSON(t,e,n,i){Ba(t,e,n,i)}static subclip(t,e,n,i,s=30){return af(t,e,n,i,s)}static makeClipAdditive(t,e=0,n=t,i=30){return lf(t,e,n,i)}}class Cs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class cf extends Cs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Si,endingEnd:Si}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wi:s=t,a=2*e-n;break;case us:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wi:o=t,c=2*n-e;break;case us:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,S=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+y*o[l+E]+S*o[c+E]+_*o[d+E];return s}}class gh extends Cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}}class hf extends Cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ke{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jn(e,this.TimeBufferType),this.values=jn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jn(t.times,Array),values:jn(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ds:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case Is:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Is}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&ph(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Is,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const v=e[d+g];if(v!==e[u+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=ca;class Di extends Ke{constructor(t,e,n){super(t,e,n)}}Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ds;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;class _h extends Ke{constructor(t,e,n,i){super(t,e,n,i)}}_h.prototype.ValueTypeName="color";class vs extends Ke{constructor(t,e,n,i){super(t,e,n,i)}}vs.prototype.ValueTypeName="number";class df extends Cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(s,0,o,l-a,o,l,c);return s}}class As extends Ke{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new df(this.times,this.values,this.getValueSize(),t)}}As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;class Bi extends Ke{constructor(t,e,n){super(t,e,n)}}Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ds;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Ke{constructor(t,e,n,i){super(t,e,n,i)}}xs.prototype.ValueTypeName="vector";class Hl{constructor(t="",e=-1,n=[],i=Ta){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ve(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(ff(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(Ke.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=mh(c);c=ma(c,1,h),l=ma(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new vs(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,v){if(f.length!==0){const m=[],p=[];Ba(f,m,p,g),m.length!==0&&v.push(new d(u,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let y=0;y!==u[g].morphTargets.length;++y){const S=u[g];m.push(S.time),p.push(S.morphTarget===v?1:0)}i.push(new vs(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{const f=".bones["+e[d].name+"]";n(xs,f+".position",u,"pos",i),n(As,f+".quaternion",u,"rot",i),n(xs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function uf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vs;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return _h;case"quaternion":return As;case"bool":case"boolean":return Di;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function ff(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=uf(r.type);if(r.times===void 0){const e=[],n=[];Ba(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const xn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class pf{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const mf=new pf;class vr{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}vr.DEFAULT_MATERIAL_NAME="__DEFAULT";const pn={};class gf extends Error{constructor(t,e){super(t),this.response=e}}class $_ extends vr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=xn.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(pn[t]!==void 0){pn[t].push({onLoad:e,onProgress:n,onError:i});return}pn[t]=[],pn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=pn[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){y();function y(){d.read().then(({done:S,value:_})=>{if(S)p.close();else{v+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let C=0,T=h.length;C<T;C++){const L=h[C];L.onProgress&&L.onProgress(E)}p.enqueue(_),y()}},S=>{p.error(S)})}}});return new Response(m)}else throw new gf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{xn.add(`file:${t}`,l);const h=pn[t];delete pn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=pn[t];if(h===void 0)throw this.manager.itemError(t),l;delete pn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xi=new WeakMap;class _f extends vr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=xn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=xi.get(o);d===void 0&&(d=[],xi.set(o,d)),d.push({onLoad:e,onError:i})}return o}const a=ar("img");function c(){h(),e&&e(this);const d=xi.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}xi.delete(this),s.manager.itemEnd(t)}function l(d){h(),i&&i(d),xn.remove(`image:${t}`);const u=xi.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}xi.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class j_ extends vr{constructor(t){super(t)}load(t,e,n,i){const s=new Me,o=new _f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Ts extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Y_ extends Ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ho=new Wt,zl=new F,Vl=new F;class Ua{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(zl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vf extends Ua{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Pi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class J_ extends Ts{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gl=new Wt,ji=new F,uo=new F;class xf extends Ua{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ji.setFromMatrixPosition(t.matrixWorld),n.position.copy(ji),uo.copy(n.position),uo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(uo),n.updateMatrixWorld(),i.makeTranslation(-ji.x,-ji.y,-ji.z),Gl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl,n.coordinateSystem,n.reversedDepth)}}class K_ extends Ts{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vh extends Oc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yf extends Ua{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Q_ extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tv{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const fo=new WeakMap;class ev extends vr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=xn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{if(fo.has(o)===!0)i&&i(fo.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return xn.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),fo.set(c,l),xn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});xn.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Mf extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class nv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class Sf{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Je.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;Je.multiplyQuaternionsFlat(t,o,t,e,t,n),Je.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Na="\\[\\]\\.:\\/",wf=new RegExp("["+Na+"]","g"),Oa="[^"+Na+"]",bf="[^"+Na.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",Oa),Cf=/(WCOD+)?/.source.replace("WCOD",bf),Af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oa),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oa),Rf=new RegExp("^"+Ef+Cf+Af+Tf+"$"),Ff=["material","materials","bones","map"];class Lf{constructor(t,e,n){const i=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ne{constructor(t,e,n){this.path=e,this.parsedPath=n||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ne.Composite(t,e,n):new ne(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(t){const e=Rf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Ff.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=Lf;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Pf{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),c={endingStart:Si,endingEnd:Si};for(let l=0;l!==o;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ud,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const c=(t-s)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Fc:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Ta:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===fd;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===dd){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=wi,i.endingEnd=wi):(t?i.endingStart=this.zeroSlopeAtStart?wi:Si:i.endingStart=us,e?i.endingEnd=this.zeroSlopeAtEnd?wi:Si:i.endingEnd=us)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=e,a[1]=s+t,c[1]=n,this}}const If=new Float32Array(1);class iv extends Qn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==s;++d){const u=i[d],f=u.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[d].binding.parsedPath;g=new Sf(ne.create(n,f,v),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;const d=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new gh(new Float32Array(2),new Float32Array(2),1,If),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?Hl.findByName(i,t):t;const a=o!==null?o.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ta),c!==void 0){const d=c.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new Pf(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Hl.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,d=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Wl=new Wt;class rv{constructor(t,e,n=0,i=1/0){this.ray=new gr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new La,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(t,e=!0,n=[]){return ga(t,this,n,e),n.sort(Xl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ga(t[i],this,n,e);return n.sort(Xl),n}}function Xl(r,t){return r.distance-t.distance}function ga(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ga(s[o],t,e,!0)}}function Zl(r,t,e,n){const i=kf(n);switch(e){case Ac:return r*t;case ba:return r*t/i.components*i.byteLength;case Ea:return r*t/i.components*i.byteLength;case Rc:return r*t*2/i.components*i.byteLength;case Ca:return r*t*2/i.components*i.byteLength;case Tc:return r*t*3/i.components*i.byteLength;case He:return r*t*4/i.components*i.byteLength;case Aa:return r*t*4/i.components*i.byteLength;case os:case as:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ls:case cs:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bo:case No:return Math.max(r,16)*Math.max(t,8)/4;case Do:case Uo:return Math.max(r,8)*Math.max(t,8)/2;case Oo:case Ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case jo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ta:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ea:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case na:case ia:case ra:return Math.ceil(r/4)*Math.ceil(t/4)*16;case sa:case oa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case aa:case la:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kf(r){switch(r){case sn:case wc:return{byteLength:1,components:1};case ir:case bc:case mr:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case Yn:case Ma:case Ye:return{byteLength:4,components:1};case Ec:case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);function xh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Df(r){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(r.bindBuffer(l,a),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sp=`#define PI 3.141592653589793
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
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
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
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,kp=`struct PhysicalMaterial {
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
}`,Dp=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yp=`#ifdef USE_MORPHNORMALS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Zm=`uniform sampler2D tEquirect;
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,r0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,d0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,Vt={alphahash_fragment:Bf,alphahash_pars_fragment:Uf,alphamap_fragment:Nf,alphamap_pars_fragment:Of,alphatest_fragment:Hf,alphatest_pars_fragment:zf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:Zf,beginnormal_vertex:qf,bsdfs:$f,iridescence_fragment:jf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:rp,common:sp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:dp,colorspace_fragment:up,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Tp,envmap_vertex:vp,fog_vertex:xp,fog_pars_vertex:yp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Cp,lights_pars_begin:Ap,lights_toon_fragment:Rp,lights_toon_pars_fragment:Fp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Ip,lights_physical_pars_fragment:kp,lights_fragment_begin:Dp,lights_fragment_maps:Bp,lights_fragment_end:Up,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:zp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:qp,morphinstance_vertex:$p,morphcolor_vertex:jp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Kp,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:dm,project_vertex:um,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:xm,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:wm,skinnormal_vertex:bm,specularmap_fragment:Em,specularmap_pars_fragment:Cm,tonemapping_fragment:Am,tonemapping_pars_fragment:Tm,transmission_fragment:Rm,transmission_pars_fragment:Fm,uv_pars_fragment:Lm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:km,background_vert:Dm,background_frag:Bm,backgroundCube_vert:Um,backgroundCube_frag:Nm,cube_vert:Om,cube_frag:Hm,depth_vert:zm,depth_frag:Vm,distanceRGBA_vert:Gm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:Zm,linedashed_vert:qm,linedashed_frag:$m,meshbasic_vert:jm,meshbasic_frag:Ym,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:Qm,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:r0,meshphysical_vert:s0,meshphysical_frag:o0,meshtoon_vert:a0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:d0,shadow_frag:u0,sprite_vert:f0,sprite_frag:p0},ft={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},en={basic:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ce([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ce([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ce([ft.points,ft.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ce([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ce([ft.common,ft.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ce([ft.sprite,ft.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ce([ft.common,ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ce([ft.lights,ft.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};en.physical={uniforms:Ce([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const es={r:0,b:0,g:0},zn=new We,m0=new Wt;function g0(r,t,e,n,i,s,o){const a=new Bt(0);let c=s===!0?0:1,l,h,d=null,u=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const E=g(S);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===Ss)?(h===void 0&&(h=new ze(new _r(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ii(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zn.copy(_.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(zn)),h.material.toneMapped=Jt.getTransfer(E.colorSpace)!==re,(d!==E||u!==E.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ze(new Es(2,2),new In({name:"BackgroundMaterial",uniforms:Ii(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(E.colorSpace)!==re,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=E,u=E.version,f=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(es,Nc(r)),n.buffers.color.setClear(es.r,es.g,es.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:m,dispose:y}}function _0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(M,P,B,O,G){let Z=!1;const W=d(O,B,P);s!==W&&(s=W,l(s.object)),Z=f(M,O,B,G),Z&&g(M,O,B,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(M,P,B,O),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,P,B){const O=B.wireframe===!0;let G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Z=G[P.id];Z===void 0&&(Z={},G[P.id]=Z);let W=Z[O];return W===void 0&&(W=u(c()),Z[O]=W),W}function u(M){const P=[],B=[],O=[];for(let G=0;G<e;G++)P[G]=0,B[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,P,B,O){const G=s.attributes,Z=P.attributes;let W=0;const nt=B.getAttributes();for(const V in nt)if(nt[V].location>=0){const _t=G[V];let yt=Z[V];if(yt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),_t===void 0||_t.attribute!==yt||yt&&_t.data!==yt.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(M,P,B,O){const G={},Z=P.attributes;let W=0;const nt=B.getAttributes();for(const V in nt)if(nt[V].location>=0){let _t=Z[V];_t===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));const yt={};yt.attribute=_t,_t&&_t.data&&(yt.data=_t.data),G[V]=yt,W++}s.attributes=G,s.attributesNum=W,s.index=O}function v(){const M=s.newAttributes;for(let P=0,B=M.length;P<B;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const B=s.newAttributes,O=s.enabledAttributes,G=s.attributeDivisors;B[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),G[M]!==P&&(r.vertexAttribDivisor(M,P),G[M]=P)}function y(){const M=s.newAttributes,P=s.enabledAttributes;for(let B=0,O=P.length;B<O;B++)P[B]!==M[B]&&(r.disableVertexAttribArray(B),P[B]=0)}function S(M,P,B,O,G,Z,W){W===!0?r.vertexAttribIPointer(M,P,B,G,Z):r.vertexAttribPointer(M,P,B,O,G,Z)}function _(M,P,B,O){v();const G=O.attributes,Z=B.getAttributes(),W=P.defaultAttributeValues;for(const nt in Z){const V=Z[nt];if(V.location>=0){let dt=G[nt];if(dt===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){const _t=dt.normalized,yt=dt.itemSize,Ot=t.get(dt);if(Ot===void 0)continue;const $t=Ot.buffer,te=Ot.type,jt=Ot.bytesPerElement,q=te===r.INT||te===r.UNSIGNED_INT||dt.gpuType===Ma;if(dt.isInterleavedBufferAttribute){const tt=dt.data,xt=tt.stride,Rt=dt.offset;if(tt.isInstancedInterleavedBuffer){for(let wt=0;wt<V.locationSize;wt++)p(V.location+wt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let wt=0;wt<V.locationSize;wt++)m(V.location+wt);r.bindBuffer(r.ARRAY_BUFFER,$t);for(let wt=0;wt<V.locationSize;wt++)S(V.location+wt,yt/V.locationSize,te,_t,xt*jt,(Rt+yt/V.locationSize*wt)*jt,q)}else{if(dt.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)p(V.location+tt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let tt=0;tt<V.locationSize;tt++)m(V.location+tt);r.bindBuffer(r.ARRAY_BUFFER,$t);for(let tt=0;tt<V.locationSize;tt++)S(V.location+tt,yt/V.locationSize,te,_t,yt*jt,yt/V.locationSize*tt*jt,q)}}else if(W!==void 0){const _t=W[nt];if(_t!==void 0)switch(_t.length){case 2:r.vertexAttrib2fv(V.location,_t);break;case 3:r.vertexAttrib3fv(V.location,_t);break;case 4:r.vertexAttrib4fv(V.location,_t);break;default:r.vertexAttrib1fv(V.location,_t)}}}}y()}function E(){L();for(const M in n){const P=n[M];for(const B in P){const O=P[B];for(const G in O)h(O[G].object),delete O[G];delete P[B]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const B in P){const O=P[B];for(const G in O)h(O[G].object),delete O[G];delete P[B]}delete n[M.id]}function T(M){for(const P in n){const B=n[P];if(B[M.id]===void 0)continue;const O=B[M.id];for(const G in O)h(O[G].object),delete O[G];delete B[M.id]}}function L(){w(),o=!0,s!==i&&(s=i,l(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function v0(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(r.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function x0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==He&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==sn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ye&&!L)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:E,maxSamples:C}}function y0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Gn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,S=y*4;let _=p.clippingState||null;c.value=_,_=h(g,u,S,f);for(let E=0;E!==S;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=f;S!==v;++S,_+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function M0(r){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=Ri:a===Po&&(o.mapping=Fi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lo||a===Po)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hu(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const bi=4,ql=[.125,.215,.35,.446,.526,.582],Zn=20,po=new vh,$l=new Bt;let mo=null,go=0,_o=0,vo=!1;const Wn=(1+Math.sqrt(5))/2,yi=1/Wn,jl=[new F(-Wn,yi,0),new F(Wn,yi,0),new F(-yi,0,Wn),new F(yi,0,Wn),new F(0,Wn,-yi),new F(0,Wn,yi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],S0=new F;class Yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=S0}=s;mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mo,go,_o),this._renderer.xr.enabled=vo,t.scissorTest=!1,ns(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ri||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:mr,format:He,colorSpace:Li,depthBuffer:!1},i=Jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(s)),this._blurMaterial=b0(s,t,e)}return i}_compileMaterial(t){const e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,po)}_sceneToCubeUV(t,e,n,i,s){const c=new Ie(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor($l),d.toneMapping=Ln,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const v=new Dc({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),m=new ze(new _r,v);let p=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy($l),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));const E=this._cubeSize;ns(i,_*E,S>2?E:0,E,E),d.setRenderTarget(i),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ri||t.mapping===Fi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ns(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jl[(i-s-1)%jl.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ze(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zn-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Zn;m>Zn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zn}`);const p=[];let y=0;for(let T=0;T<Zn;++T){const L=T/v,w=Math.exp(-L*L/2);p.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const _=this._sizeLods[i],E=3*_*(i>S-bi?i-S+bi:0),C=4*(this._cubeSize-_);ns(e,E,C,3*_,2*_),c.setRenderTarget(e),c.render(d,po)}}function w0(r){const t=[],e=[],n=[];let i=r;const s=r-bi+1+ql.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>r-bi?c=ql[o-r+bi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),S=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let C=0;C<f;C++){const T=C%3*2/3-1,L=C>2?0:-1,w=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set(w,v*g*C),S.set(u,m*g*C);const M=[C,C,C,C,C,C];_.set(M,p*g*C)}const E=new ge;E.setAttribute("position",new Ge(y,v)),E.setAttribute("uv",new Ge(S,m)),E.setAttribute("faceIndex",new Ge(_,p)),t.push(E),i>bi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jl(r,t,e){const n=new Jn(r,t,e);return n.texture.mapping=Ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ns(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function b0(r,t,e){const n=new Float32Array(Zn),i=new F(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Kl(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ql(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function E0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Lo||c===Po,h=c===Ri||c===Fi;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Yl(r)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Yl(r)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function C0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function A0(r,t,e,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let S=0,_=y.length;S<_;S+=3){const E=y[S+0],C=y[S+1],T=y[S+2];u.push(E,C,C,T,T,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const E=S+0,C=S+1,T=S+2;u.push(E,C,C,T,T,E)}}else return;const m=new(Pc(u)?Uc:Bc)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function T0(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function R0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F0(r,t,e){const n=new WeakMap,i=new Kt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const C=new Float32Array(_*E*4*d),T=new Ic(C,_,E,d);T.type=Ye,T.needsUpdate=!0;const L=S*4;for(let M=0;M<d;M++){const P=m[M],B=p[M],O=y[M],G=_*E*4*M;for(let Z=0;Z<P.count;Z++){const W=Z*L;f===!0&&(i.fromBufferAttribute(P,Z),C[G+W+0]=i.x,C[G+W+1]=i.y,C[G+W+2]=i.z,C[G+W+3]=0),g===!0&&(i.fromBufferAttribute(B,Z),C[G+W+4]=i.x,C[G+W+5]=i.y,C[G+W+6]=i.z,C[G+W+7]=0),v===!0&&(i.fromBufferAttribute(O,Z),C[G+W+8]=i.x,C[G+W+9]=i.y,C[G+W+10]=i.z,C[G+W+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:T,size:new et(_,E)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function L0(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const yh=new Me,tc=new Zc(1,1),Mh=new Ic,Sh=new qd,wh=new Hc,ec=[],nc=[],ic=new Float32Array(16),rc=new Float32Array(9),sc=new Float32Array(4);function Ui(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=ec[i];if(s===void 0&&(s=new Float32Array(i),ec[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function xe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Rs(r,t){let e=nc[t];e===void 0&&(e=new Int32Array(t),nc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function P0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function I0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2fv(this.addr,t),xe(e,t)}}function k0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;r.uniform3fv(this.addr,t),xe(e,t)}}function D0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4fv(this.addr,t),xe(e,t)}}function B0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;sc.set(n),r.uniformMatrix2fv(this.addr,!1,sc),xe(e,n)}}function U0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;rc.set(n),r.uniformMatrix3fv(this.addr,!1,rc),xe(e,n)}}function N0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;ic.set(n),r.uniformMatrix4fv(this.addr,!1,ic),xe(e,n)}}function O0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function H0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2iv(this.addr,t),xe(e,t)}}function z0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;r.uniform3iv(this.addr,t),xe(e,t)}}function V0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4iv(this.addr,t),xe(e,t)}}function G0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function W0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2uiv(this.addr,t),xe(e,t)}}function X0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;r.uniform3uiv(this.addr,t),xe(e,t)}}function Z0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4uiv(this.addr,t),xe(e,t)}}function q0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(tc.compareFunction=Lc,s=tc):s=yh,e.setTexture2D(t||s,i)}function $0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Sh,i)}function j0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wh,i)}function Y0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Mh,i)}function J0(r){switch(r){case 5126:return P0;case 35664:return I0;case 35665:return k0;case 35666:return D0;case 35674:return B0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return O0;case 35667:case 35671:return H0;case 35668:case 35672:return z0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return W0;case 36295:return X0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Y0}}function K0(r,t){r.uniform1fv(this.addr,t)}function Q0(r,t){const e=Ui(t,this.size,2);r.uniform2fv(this.addr,e)}function t1(r,t){const e=Ui(t,this.size,3);r.uniform3fv(this.addr,e)}function e1(r,t){const e=Ui(t,this.size,4);r.uniform4fv(this.addr,e)}function n1(r,t){const e=Ui(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function i1(r,t){const e=Ui(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function r1(r,t){const e=Ui(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function s1(r,t){r.uniform1iv(this.addr,t)}function o1(r,t){r.uniform2iv(this.addr,t)}function a1(r,t){r.uniform3iv(this.addr,t)}function l1(r,t){r.uniform4iv(this.addr,t)}function c1(r,t){r.uniform1uiv(this.addr,t)}function h1(r,t){r.uniform2uiv(this.addr,t)}function d1(r,t){r.uniform3uiv(this.addr,t)}function u1(r,t){r.uniform4uiv(this.addr,t)}function f1(r,t,e){const n=this.cache,i=t.length,s=Rs(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||yh,s[o])}function p1(r,t,e){const n=this.cache,i=t.length,s=Rs(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Sh,s[o])}function m1(r,t,e){const n=this.cache,i=t.length,s=Rs(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||wh,s[o])}function g1(r,t,e){const n=this.cache,i=t.length,s=Rs(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),xe(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Mh,s[o])}function _1(r){switch(r){case 5126:return K0;case 35664:return Q0;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return r1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return d1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}class v1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J0(e.type)}}class x1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_1(e.type)}}class y1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function oc(r,t){r.seq.push(t),r.map[t.id]=t}function M1(r,t,e){const n=r.name,i=n.length;for(xo.lastIndex=0;;){const s=xo.exec(n),o=xo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){oc(e,l===void 0?new v1(a,r,t):new x1(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new y1(a),oc(e,d)),e=d}}}class hs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);M1(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ac(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const S1=37297;let w1=0;function b1(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lc=new zt;function E1(r){Jt._getMatrix(lc,Jt.workingColorSpace,r);const t=`mat3( ${lc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(r)){case fs:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function cc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+b1(r.getShaderSource(t),a)}else return s}function C1(r,t){const e=E1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A1(r,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case rd:e="Cineon";break;case sd:e="ACESFilmic";break;case ad:e="AgX";break;case ld:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const is=new F;function T1(){Jt.getLuminanceCoefficients(is);const r=is.x.toFixed(4),t=is.y.toFixed(4),e=is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function F1(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L1(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ki(r){return r!==""}function hc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _a(r){return r.replace(P1,k1)}const I1=new Map;function k1(r,t){let e=Vt[t];if(e===void 0){const n=I1.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _a(e)}const D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(r){return r.replace(D1,B1)}function B1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function U1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function N1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ri:case Fi:t="ENVMAP_TYPE_CUBE";break;case Ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O1(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Fi&&(t="ENVMAP_MODE_REFRACTION"),t}function H1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ms:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function z1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function V1(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=U1(e),l=N1(e),h=O1(e),d=H1(e),u=z1(e),f=R1(e),g=F1(s),v=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ki).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ki).join(`
`),p.length>0&&(p+=`
`)):(m=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),p=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?A1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),T1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ki).join(`
`)),o=_a(o),o=hc(o,e),o=dc(o,e),a=_a(a),a=hc(a,e),a=dc(a,e),o=uc(o),a=uc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+m+o,_=y+p+a,E=ac(i,i.VERTEX_SHADER,S),C=ac(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,C),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(P){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(E)||"",G=i.getShaderInfoLog(C)||"",Z=B.trim(),W=O.trim(),nt=G.trim();let V=!0,dt=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,E,C);else{const _t=cc(i,E,"vertex"),yt=cc(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+_t+`
`+yt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(W===""||nt==="")&&(dt=!1);dt&&(P.diagnostics={runnable:V,programLog:Z,vertexShader:{log:W,prefix:m},fragmentShader:{log:nt,prefix:p}})}i.deleteShader(E),i.deleteShader(C),L=new hs(i,v),w=L1(i,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,S1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}let G1=0;class W1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new X1(t),e.set(t,n)),n}}class X1{constructor(t){this.id=G1++,this.code=t,this.usedTimes=0}}function Z1(r,t,e,n,i,s,o){const a=new La,c=new W1,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,B,O){const G=B.fog,Z=O.geometry,W=w.isMeshStandardMaterial?B.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),V=nt&&nt.mapping===Ss?nt.image.height:null,dt=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const _t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=_t!==void 0?_t.length:0;let Ot=0;Z.morphAttributes.position!==void 0&&(Ot=1),Z.morphAttributes.normal!==void 0&&(Ot=2),Z.morphAttributes.color!==void 0&&(Ot=3);let $t,te,jt,q;if(dt){const Qt=en[dt];$t=Qt.vertexShader,te=Qt.fragmentShader}else $t=w.vertexShader,te=w.fragmentShader,c.update(w),jt=c.getVertexShaderID(w),q=c.getFragmentShaderID(w);const tt=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Rt=O.isInstancedMesh===!0,wt=O.isBatchedMesh===!0,Zt=!!w.map,oe=!!w.matcap,R=!!nt,Q=!!w.aoMap,Y=!!w.lightMap,j=!!w.bumpMap,$=!!w.normalMap,ct=!!w.displacementMap,it=!!w.emissiveMap,ht=!!w.metalnessMap,Ut=!!w.roughnessMap,Dt=w.anisotropy>0,A=w.clearcoat>0,x=w.dispersion>0,U=w.iridescence>0,z=w.sheen>0,K=w.transmission>0,X=Dt&&!!w.anisotropyMap,At=A&&!!w.clearcoatMap,lt=A&&!!w.clearcoatNormalMap,bt=A&&!!w.clearcoatRoughnessMap,Et=U&&!!w.iridescenceMap,rt=U&&!!w.iridescenceThicknessMap,gt=z&&!!w.sheenColorMap,It=z&&!!w.sheenRoughnessMap,Tt=!!w.specularMap,pt=!!w.specularColorMap,Ht=!!w.specularIntensityMap,I=K&&!!w.transmissionMap,at=K&&!!w.thicknessMap,ut=!!w.gradientMap,Mt=!!w.alphaMap,st=w.alphaTest>0,J=!!w.alphaHash,Ct=!!w.extensions;let Nt=Ln;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Nt=r.toneMapping);const ae={shaderID:dt,shaderType:w.type,shaderName:w.name,vertexShader:$t,fragmentShader:te,defines:w.defines,customVertexShaderID:jt,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:wt,batchingColor:wt&&O._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&O.instanceColor!==null,instancingMorph:Rt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?r.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Li,alphaToCoverage:!!w.alphaToCoverage,map:Zt,matcap:oe,envMap:R,envMapMode:R&&nt.mapping,envMapCubeUVHeight:V,aoMap:Q,lightMap:Y,bumpMap:j,normalMap:$,displacementMap:u&&ct,emissiveMap:it,normalMapObjectSpace:$&&w.normalMapType===gd,normalMapTangentSpace:$&&w.normalMapType===ws,metalnessMap:ht,roughnessMap:Ut,anisotropy:Dt,anisotropyMap:X,clearcoat:A,clearcoatMap:At,clearcoatNormalMap:lt,clearcoatRoughnessMap:bt,dispersion:x,iridescence:U,iridescenceMap:Et,iridescenceThicknessMap:rt,sheen:z,sheenColorMap:gt,sheenRoughnessMap:It,specularMap:Tt,specularColorMap:pt,specularIntensityMap:Ht,transmission:K,transmissionMap:I,thicknessMap:at,gradientMap:ut,opaque:w.transparent===!1&&w.blending===Ei&&w.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:J,combine:w.combine,mapUv:Zt&&v(w.map.channel),aoMapUv:Q&&v(w.aoMap.channel),lightMapUv:Y&&v(w.lightMap.channel),bumpMapUv:j&&v(w.bumpMap.channel),normalMapUv:$&&v(w.normalMap.channel),displacementMapUv:ct&&v(w.displacementMap.channel),emissiveMapUv:it&&v(w.emissiveMap.channel),metalnessMapUv:ht&&v(w.metalnessMap.channel),roughnessMapUv:Ut&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:At&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&v(w.sheenRoughnessMap.channel),specularMapUv:Tt&&v(w.specularMap.channel),specularColorMapUv:pt&&v(w.specularColorMap.channel),specularIntensityMapUv:Ht&&v(w.specularIntensityMap.channel),transmissionMapUv:I&&v(w.transmissionMap.channel),thicknessMapUv:at&&v(w.thicknessMap.channel),alphaMapUv:Mt&&v(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&($||Dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Zt||Mt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Zt&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:it&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===Te,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ct&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(y(M,w),S(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let P;if(M){const B=en[M];P=ou.clone(B.uniforms)}else P=w.uniforms;return P}function E(w,M){let P;for(let B=0,O=h.length;B<O;B++){const G=h[B];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new V1(r,M,w,s),h.push(P)),P}function C(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:L}}function q1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function $1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function pc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function mc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,v,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||$1),n.length>1&&n.sort(u||pc),i.length>1&&i.sort(u||pc)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function j1(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new mc,r.set(n,[o])):i>=s.length?(o=new mc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Y1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Bt};break;case"SpotLight":e={position:new F,direction:new F,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function J1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let K1=0;function Q1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function tg(r){const t=new Y1,e=J1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const i=new F,s=new Wt,o=new Wt;function a(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,S=0,_=0,E=0,C=0,T=0;l.sort(Q1);for(let w=0,M=l.length;w<M;w++){const P=l[w],B=P.color,O=P.intensity,G=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*O,d+=B.g*O,u+=B.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],O);T++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const nt=P.shadow,V=e.get(P);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=W,f++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;const nt=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,nt.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=nt.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,_++}v++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(B).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const nt=P.shadow,V=e.get(P);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=W,g++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==E||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=E,L.numLightProbes=T,n.version=K1++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(S.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function gc(r){const t=new tg(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function eg(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new gc(r),t.set(i,[a])):s>=o.length?(a=new gc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function rg(r,t,e){let n=new Pa;const i=new et,s=new et,o=new Kt,a=new sf({depthPacking:md}),c=new of,l={},h=e.maxTextureSize,d={[Pn]:Te,[Te]:Pn,[_n]:_n},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ze(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let p=this.type;this.render=function(C,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),B=r.state;B.setBlending(Fn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=p!==gn&&this.type===gn,G=p===gn&&this.type!==gn;for(let Z=0,W=C.length;Z<W;Z++){const nt=C[Z],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const dt=V.getFrameExtents();if(i.multiply(dt),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/dt.x),i.x=s.x*dt.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/dt.y),i.y=s.y*dt.y,V.mapSize.y=s.y)),V.map===null||O===!0||G===!0){const yt=this.type!==gn?{minFilter:De,magFilter:De}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(i.x,i.y,yt),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const _t=V.getViewportCount();for(let yt=0;yt<_t;yt++){const Ot=V.getViewport(yt);o.set(s.x*Ot.x,s.y*Ot.y,s.x*Ot.z,s.y*Ot.w),B.viewport(o),V.updateMatrices(nt,yt),n=V.getFrustum(),_(T,L,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===gn&&y(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,M,P)};function y(C,T){const L=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Jn(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(T,null,L,u,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(T,null,L,f,v,null)}function S(C,T,L,w){let M=null;const P=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const B=M.uuid,O=T.uuid;let G=l[B];G===void 0&&(G={},l[B]=G);let Z=G[O];Z===void 0&&(Z=M.clone(),G[O]=Z,T.addEventListener("dispose",E)),M=Z}if(M.visible=T.visible,M.wireframe=T.wireframe,w===gn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=r.properties.get(M);B.light=L}return M}function _(C,T,L,w,M){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===gn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const O=t.update(C),G=C.material;if(Array.isArray(G)){const Z=O.groups;for(let W=0,nt=Z.length;W<nt;W++){const V=Z[W],dt=G[V.materialIndex];if(dt&&dt.visible){const _t=S(C,dt,w,M);C.onBeforeShadow(r,C,T,L,O,_t,V),r.renderBufferDirect(L,null,O,_t,C,V),C.onAfterShadow(r,C,T,L,O,_t,V)}}}else if(G.visible){const Z=S(C,G,w,M);C.onBeforeShadow(r,C,T,L,O,Z,null),r.renderBufferDirect(L,null,O,Z,C,null),C.onAfterShadow(r,C,T,L,O,Z,null)}}const B=C.children;for(let O=0,G=B.length;O<G;O++)_(B[O],T,L,w,M)}function E(C){C.target.removeEventListener("dispose",E);for(const L in l){const w=l[L],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const sg={[bo]:Eo,[Co]:Ro,[Ao]:Fo,[Ti]:To,[Eo]:bo,[Ro]:Co,[Fo]:Ao,[To]:Ti};function og(r,t){function e(){let I=!1;const at=new Kt;let ut=null;const Mt=new Kt(0,0,0,0);return{setMask:function(st){ut!==st&&!I&&(r.colorMask(st,st,st,st),ut=st)},setLocked:function(st){I=st},setClear:function(st,J,Ct,Nt,ae){ae===!0&&(st*=Nt,J*=Nt,Ct*=Nt),at.set(st,J,Ct,Nt),Mt.equals(at)===!1&&(r.clearColor(st,J,Ct,Nt),Mt.copy(at))},reset:function(){I=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let I=!1,at=!1,ut=null,Mt=null,st=null;return{setReversed:function(J){if(at!==J){const Ct=t.get("EXT_clip_control");J?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),at=J;const Nt=st;st=null,this.setClear(Nt)}},getReversed:function(){return at},setTest:function(J){J?tt(r.DEPTH_TEST):xt(r.DEPTH_TEST)},setMask:function(J){ut!==J&&!I&&(r.depthMask(J),ut=J)},setFunc:function(J){if(at&&(J=sg[J]),Mt!==J){switch(J){case bo:r.depthFunc(r.NEVER);break;case Eo:r.depthFunc(r.ALWAYS);break;case Co:r.depthFunc(r.LESS);break;case Ti:r.depthFunc(r.LEQUAL);break;case Ao:r.depthFunc(r.EQUAL);break;case To:r.depthFunc(r.GEQUAL);break;case Ro:r.depthFunc(r.GREATER);break;case Fo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Mt=J}},setLocked:function(J){I=J},setClear:function(J){st!==J&&(at&&(J=1-J),r.clearDepth(J),st=J)},reset:function(){I=!1,ut=null,Mt=null,st=null,at=!1}}}function i(){let I=!1,at=null,ut=null,Mt=null,st=null,J=null,Ct=null,Nt=null,ae=null;return{setTest:function(Qt){I||(Qt?tt(r.STENCIL_TEST):xt(r.STENCIL_TEST))},setMask:function(Qt){at!==Qt&&!I&&(r.stencilMask(Qt),at=Qt)},setFunc:function(Qt,ln,Qe){(ut!==Qt||Mt!==ln||st!==Qe)&&(r.stencilFunc(Qt,ln,Qe),ut=Qt,Mt=ln,st=Qe)},setOp:function(Qt,ln,Qe){(J!==Qt||Ct!==ln||Nt!==Qe)&&(r.stencilOp(Qt,ln,Qe),J=Qt,Ct=ln,Nt=Qe)},setLocked:function(Qt){I=Qt},setClear:function(Qt){ae!==Qt&&(r.clearStencil(Qt),ae=Qt)},reset:function(){I=!1,at=null,ut=null,Mt=null,st=null,J=null,Ct=null,Nt=null,ae=null}}}const s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,S=null,_=null,E=null,C=null,T=new Bt(0,0,0),L=0,w=!1,M=null,P=null,B=null,O=null,G=null;const Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,nt=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=nt>=2);let dt=null,_t={};const yt=r.getParameter(r.SCISSOR_BOX),Ot=r.getParameter(r.VIEWPORT),$t=new Kt().fromArray(yt),te=new Kt().fromArray(Ot);function jt(I,at,ut,Mt){const st=new Uint8Array(4),J=r.createTexture();r.bindTexture(I,J),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<ut;Ct++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(at,0,r.RGBA,1,1,Mt,0,r.RGBA,r.UNSIGNED_BYTE,st):r.texImage2D(at+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return J}const q={};q[r.TEXTURE_2D]=jt(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=jt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=jt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=jt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(r.DEPTH_TEST),o.setFunc(Ti),j(!1),$(qa),tt(r.CULL_FACE),Q(Fn);function tt(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function xt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Rt(I,at){return d[I]!==at?(r.bindFramebuffer(I,at),d[I]=at,I===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=at),I===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=at),!0):!1}function wt(I,at){let ut=f,Mt=!1;if(I){ut=u.get(at),ut===void 0&&(ut=[],u.set(at,ut));const st=I.textures;if(ut.length!==st.length||ut[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Ct=st.length;J<Ct;J++)ut[J]=r.COLOR_ATTACHMENT0+J;ut.length=st.length,Mt=!0}}else ut[0]!==r.BACK&&(ut[0]=r.BACK,Mt=!0);Mt&&r.drawBuffers(ut)}function Zt(I){return g!==I?(r.useProgram(I),g=I,!0):!1}const oe={[Xn]:r.FUNC_ADD,[Uh]:r.FUNC_SUBTRACT,[Nh]:r.FUNC_REVERSE_SUBTRACT};oe[Oh]=r.MIN,oe[Hh]=r.MAX;const R={[zh]:r.ZERO,[Vh]:r.ONE,[Gh]:r.SRC_COLOR,[So]:r.SRC_ALPHA,[jh]:r.SRC_ALPHA_SATURATE,[qh]:r.DST_COLOR,[Xh]:r.DST_ALPHA,[Wh]:r.ONE_MINUS_SRC_COLOR,[wo]:r.ONE_MINUS_SRC_ALPHA,[$h]:r.ONE_MINUS_DST_COLOR,[Zh]:r.ONE_MINUS_DST_ALPHA,[Yh]:r.CONSTANT_COLOR,[Jh]:r.ONE_MINUS_CONSTANT_COLOR,[Kh]:r.CONSTANT_ALPHA,[Qh]:r.ONE_MINUS_CONSTANT_ALPHA};function Q(I,at,ut,Mt,st,J,Ct,Nt,ae,Qt){if(I===Fn){v===!0&&(xt(r.BLEND),v=!1);return}if(v===!1&&(tt(r.BLEND),v=!0),I!==Bh){if(I!==m||Qt!==w){if((p!==Xn||_!==Xn)&&(r.blendEquation(r.FUNC_ADD),p=Xn,_=Xn),Qt)switch(I){case Ei:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $a:r.blendFunc(r.ONE,r.ONE);break;case ja:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ya:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ei:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $a:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ja:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,S=null,E=null,C=null,T.set(0,0,0),L=0,m=I,w=Qt}return}st=st||at,J=J||ut,Ct=Ct||Mt,(at!==p||st!==_)&&(r.blendEquationSeparate(oe[at],oe[st]),p=at,_=st),(ut!==y||Mt!==S||J!==E||Ct!==C)&&(r.blendFuncSeparate(R[ut],R[Mt],R[J],R[Ct]),y=ut,S=Mt,E=J,C=Ct),(Nt.equals(T)===!1||ae!==L)&&(r.blendColor(Nt.r,Nt.g,Nt.b,ae),T.copy(Nt),L=ae),m=I,w=!1}function Y(I,at){I.side===_n?xt(r.CULL_FACE):tt(r.CULL_FACE);let ut=I.side===Te;at&&(ut=!ut),j(ut),I.blending===Ei&&I.transparent===!1?Q(Fn):Q(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const Mt=I.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),it(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?tt(r.SAMPLE_ALPHA_TO_COVERAGE):xt(r.SAMPLE_ALPHA_TO_COVERAGE)}function j(I){M!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),M=I)}function $(I){I!==Ih?(tt(r.CULL_FACE),I!==P&&(I===qa?r.cullFace(r.BACK):I===kh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xt(r.CULL_FACE),P=I}function ct(I){I!==B&&(W&&r.lineWidth(I),B=I)}function it(I,at,ut){I?(tt(r.POLYGON_OFFSET_FILL),(O!==at||G!==ut)&&(r.polygonOffset(at,ut),O=at,G=ut)):xt(r.POLYGON_OFFSET_FILL)}function ht(I){I?tt(r.SCISSOR_TEST):xt(r.SCISSOR_TEST)}function Ut(I){I===void 0&&(I=r.TEXTURE0+Z-1),dt!==I&&(r.activeTexture(I),dt=I)}function Dt(I,at,ut){ut===void 0&&(dt===null?ut=r.TEXTURE0+Z-1:ut=dt);let Mt=_t[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},_t[ut]=Mt),(Mt.type!==I||Mt.texture!==at)&&(dt!==ut&&(r.activeTexture(ut),dt=ut),r.bindTexture(I,at||q[I]),Mt.type=I,Mt.texture=at)}function A(){const I=_t[dt];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function x(){try{r.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function U(){try{r.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{r.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{r.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{r.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{r.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{r.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{r.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{r.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(I){$t.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),$t.copy(I))}function It(I){te.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),te.copy(I))}function Tt(I,at){let ut=l.get(at);ut===void 0&&(ut=new WeakMap,l.set(at,ut));let Mt=ut.get(I);Mt===void 0&&(Mt=r.getUniformBlockIndex(at,I.name),ut.set(I,Mt))}function pt(I,at){const Mt=l.get(at).get(I);c.get(at)!==Mt&&(r.uniformBlockBinding(at,Mt,I.__bindingPointIndex),c.set(at,Mt))}function Ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},dt=null,_t={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,S=null,_=null,E=null,C=null,T=new Bt(0,0,0),L=0,w=!1,M=null,P=null,B=null,O=null,G=null,$t.set(0,0,r.canvas.width,r.canvas.height),te.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:xt,bindFramebuffer:Rt,drawBuffers:wt,useProgram:Zt,setBlending:Q,setMaterial:Y,setFlipSided:j,setCullFace:$,setLineWidth:ct,setPolygonOffset:it,setScissorTest:ht,activeTexture:Ut,bindTexture:Dt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:U,texImage2D:Et,texImage3D:rt,updateUBOMapping:Tt,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:bt,texSubImage2D:z,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:gt,viewport:It,reset:Ht}}function ag(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):ar("canvas")}function v(A,x,U){let z=1;const K=Dt(A);if((K.width>U||K.height>U)&&(z=U/Math.max(K.width,K.height)),z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(z*K.width),At=Math.floor(z*K.height);d===void 0&&(d=g(X,At));const lt=x?g(X,At):d;return lt.width=X,lt.height=At,lt.getContext("2d").drawImage(A,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+At+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(A,x,U,z,K=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=x;if(x===r.RED&&(U===r.FLOAT&&(X=r.R32F),U===r.HALF_FLOAT&&(X=r.R16F),U===r.UNSIGNED_BYTE&&(X=r.R8)),x===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(X=r.R8UI),U===r.UNSIGNED_SHORT&&(X=r.R16UI),U===r.UNSIGNED_INT&&(X=r.R32UI),U===r.BYTE&&(X=r.R8I),U===r.SHORT&&(X=r.R16I),U===r.INT&&(X=r.R32I)),x===r.RG&&(U===r.FLOAT&&(X=r.RG32F),U===r.HALF_FLOAT&&(X=r.RG16F),U===r.UNSIGNED_BYTE&&(X=r.RG8)),x===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(X=r.RG8UI),U===r.UNSIGNED_SHORT&&(X=r.RG16UI),U===r.UNSIGNED_INT&&(X=r.RG32UI),U===r.BYTE&&(X=r.RG8I),U===r.SHORT&&(X=r.RG16I),U===r.INT&&(X=r.RG32I)),x===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(X=r.RGB8UI),U===r.UNSIGNED_SHORT&&(X=r.RGB16UI),U===r.UNSIGNED_INT&&(X=r.RGB32UI),U===r.BYTE&&(X=r.RGB8I),U===r.SHORT&&(X=r.RGB16I),U===r.INT&&(X=r.RGB32I)),x===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),U===r.UNSIGNED_INT&&(X=r.RGBA32UI),U===r.BYTE&&(X=r.RGBA8I),U===r.SHORT&&(X=r.RGBA16I),U===r.INT&&(X=r.RGBA32I)),x===r.RGB&&(U===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),U===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),x===r.RGBA){const At=K?fs:Jt.getTransfer(z);U===r.FLOAT&&(X=r.RGBA32F),U===r.HALF_FLOAT&&(X=r.RGBA16F),U===r.UNSIGNED_BYTE&&(X=At===re?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(A,x){let U;return A?x===null||x===Yn||x===rr?U=r.DEPTH24_STENCIL8:x===Ye?U=r.DEPTH32F_STENCIL8:x===ir&&(U=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Yn||x===rr?U=r.DEPTH_COMPONENT24:x===Ye?U=r.DEPTH_COMPONENT32F:x===ir&&(U=r.DEPTH_COMPONENT16),U}function E(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==nn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){const x=A.target;x.removeEventListener("dispose",C),L(x),x.isVideoTexture&&h.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),M(x)}function L(A){const x=n.get(A);if(x.__webglInit===void 0)return;const U=A.source,z=u.get(U);if(z){const K=z[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(A),Object.keys(z).length===0&&u.delete(U)}n.remove(A)}function w(A){const x=n.get(A);r.deleteTexture(x.__webglTexture);const U=A.source,z=u.get(U);delete z[x.__cacheKey],o.memory.textures--}function M(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let K=0;K<x.__webglFramebuffer[z].length;K++)r.deleteFramebuffer(x.__webglFramebuffer[z][K]);else r.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)r.deleteFramebuffer(x.__webglFramebuffer[z]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const U=A.textures;for(let z=0,K=U.length;z<K;z++){const X=n.get(U[z]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(U[z])}n.remove(A)}let P=0;function B(){P=0}function O(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function G(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){const U=n.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){const z=A.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(U,A,x);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+x)}function W(A,x){const U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){q(U,A,x);return}e.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+x)}function nt(A,x){const U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){q(U,A,x);return}e.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+x)}function V(A,x){const U=n.get(A);if(A.version>0&&U.__version!==A.version){tt(U,A,x);return}e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+x)}const dt={[Io]:r.REPEAT,[qn]:r.CLAMP_TO_EDGE,[ko]:r.MIRRORED_REPEAT},_t={[De]:r.NEAREST,[hd]:r.NEAREST_MIPMAP_NEAREST,[Mr]:r.NEAREST_MIPMAP_LINEAR,[nn]:r.LINEAR,[Ps]:r.LINEAR_MIPMAP_NEAREST,[$n]:r.LINEAR_MIPMAP_LINEAR},yt={[_d]:r.NEVER,[wd]:r.ALWAYS,[vd]:r.LESS,[Lc]:r.LEQUAL,[xd]:r.EQUAL,[Sd]:r.GEQUAL,[yd]:r.GREATER,[Md]:r.NOTEQUAL};function Ot(A,x){if(x.type===Ye&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===nn||x.magFilter===Ps||x.magFilter===Mr||x.magFilter===$n||x.minFilter===nn||x.minFilter===Ps||x.minFilter===Mr||x.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,dt[x.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,dt[x.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,dt[x.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,_t[x.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,_t[x.minFilter]),x.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===De||x.minFilter!==Mr&&x.minFilter!==$n||x.type===Ye&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function $t(A,x){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));const z=x.source;let K=u.get(z);K===void 0&&(K={},u.set(z,K));const X=G(x);if(X!==A.__cacheKey){K[X]===void 0&&(K[X]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,U=!0),K[X].usedTimes++;const At=K[A.__cacheKey];At!==void 0&&(K[A.__cacheKey].usedTimes--,At.usedTimes===0&&w(x)),A.__cacheKey=X,A.__webglTexture=K[X].texture}return U}function te(A,x,U){return Math.floor(Math.floor(A/U)/x)}function jt(A,x,U,z){const X=A.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,U,z,x.data);else{X.sort((rt,gt)=>rt.start-gt.start);let At=0;for(let rt=1;rt<X.length;rt++){const gt=X[At],It=X[rt],Tt=gt.start+gt.count,pt=te(It.start,x.width,4),Ht=te(gt.start,x.width,4);It.start<=Tt+1&&pt===Ht&&te(It.start+It.count-1,x.width,4)===pt?gt.count=Math.max(gt.count,It.start+It.count-gt.start):(++At,X[At]=It)}X.length=At+1;const lt=r.getParameter(r.UNPACK_ROW_LENGTH),bt=r.getParameter(r.UNPACK_SKIP_PIXELS),Et=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,x.width);for(let rt=0,gt=X.length;rt<gt;rt++){const It=X[rt],Tt=Math.floor(It.start/4),pt=Math.ceil(It.count/4),Ht=Tt%x.width,I=Math.floor(Tt/x.width),at=pt,ut=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ht),r.pixelStorei(r.UNPACK_SKIP_ROWS,I),e.texSubImage2D(r.TEXTURE_2D,0,Ht,I,at,ut,U,z,x.data)}A.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,lt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,bt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Et)}}function q(A,x,U){let z=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=r.TEXTURE_3D);const K=$t(A,x),X=x.source;e.bindTexture(z,A.__webglTexture,r.TEXTURE0+U);const At=n.get(X);if(X.version!==At.__version||K===!0){e.activeTexture(r.TEXTURE0+U);const lt=Jt.getPrimaries(Jt.workingColorSpace),bt=x.colorSpace===Rn?null:Jt.getPrimaries(x.colorSpace),Et=x.colorSpace===Rn||lt===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let rt=v(x.image,!1,i.maxTextureSize);rt=Ut(x,rt);const gt=s.convert(x.format,x.colorSpace),It=s.convert(x.type);let Tt=S(x.internalFormat,gt,It,x.colorSpace,x.isVideoTexture);Ot(z,x);let pt;const Ht=x.mipmaps,I=x.isVideoTexture!==!0,at=At.__version===void 0||K===!0,ut=X.dataReady,Mt=E(x,rt);if(x.isDepthTexture)Tt=_(x.format===or,x.type),at&&(I?e.texStorage2D(r.TEXTURE_2D,1,Tt,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Tt,rt.width,rt.height,0,gt,It,null));else if(x.isDataTexture)if(Ht.length>0){I&&at&&e.texStorage2D(r.TEXTURE_2D,Mt,Tt,Ht[0].width,Ht[0].height);for(let st=0,J=Ht.length;st<J;st++)pt=Ht[st],I?ut&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,It,pt.data):e.texImage2D(r.TEXTURE_2D,st,Tt,pt.width,pt.height,0,gt,It,pt.data);x.generateMipmaps=!1}else I?(at&&e.texStorage2D(r.TEXTURE_2D,Mt,Tt,rt.width,rt.height),ut&&jt(x,rt,gt,It)):e.texImage2D(r.TEXTURE_2D,0,Tt,rt.width,rt.height,0,gt,It,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){I&&at&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Tt,Ht[0].width,Ht[0].height,rt.depth);for(let st=0,J=Ht.length;st<J;st++)if(pt=Ht[st],x.format!==He)if(gt!==null)if(I){if(ut)if(x.layerUpdates.size>0){const Ct=Zl(pt.width,pt.height,x.format,x.type);for(const Nt of x.layerUpdates){const ae=pt.data.subarray(Nt*Ct/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Ct/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,Nt,pt.width,pt.height,1,gt,ae)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,rt.depth,gt,pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,Tt,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ut&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,rt.depth,gt,It,pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,Tt,pt.width,pt.height,rt.depth,0,gt,It,pt.data)}else{I&&at&&e.texStorage2D(r.TEXTURE_2D,Mt,Tt,Ht[0].width,Ht[0].height);for(let st=0,J=Ht.length;st<J;st++)pt=Ht[st],x.format!==He?gt!==null?I?ut&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(r.TEXTURE_2D,st,Tt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ut&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,It,pt.data):e.texImage2D(r.TEXTURE_2D,st,Tt,pt.width,pt.height,0,gt,It,pt.data)}else if(x.isDataArrayTexture)if(I){if(at&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Tt,rt.width,rt.height,rt.depth),ut)if(x.layerUpdates.size>0){const st=Zl(rt.width,rt.height,x.format,x.type);for(const J of x.layerUpdates){const Ct=rt.data.subarray(J*st/rt.data.BYTES_PER_ELEMENT,(J+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,gt,It,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,It,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Tt,rt.width,rt.height,rt.depth,0,gt,It,rt.data);else if(x.isData3DTexture)I?(at&&e.texStorage3D(r.TEXTURE_3D,Mt,Tt,rt.width,rt.height,rt.depth),ut&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,It,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Tt,rt.width,rt.height,rt.depth,0,gt,It,rt.data);else if(x.isFramebufferTexture){if(at)if(I)e.texStorage2D(r.TEXTURE_2D,Mt,Tt,rt.width,rt.height);else{let st=rt.width,J=rt.height;for(let Ct=0;Ct<Mt;Ct++)e.texImage2D(r.TEXTURE_2D,Ct,Tt,st,J,0,gt,It,null),st>>=1,J>>=1}}else if(Ht.length>0){if(I&&at){const st=Dt(Ht[0]);e.texStorage2D(r.TEXTURE_2D,Mt,Tt,st.width,st.height)}for(let st=0,J=Ht.length;st<J;st++)pt=Ht[st],I?ut&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,gt,It,pt):e.texImage2D(r.TEXTURE_2D,st,Tt,gt,It,pt);x.generateMipmaps=!1}else if(I){if(at){const st=Dt(rt);e.texStorage2D(r.TEXTURE_2D,Mt,Tt,st.width,st.height)}ut&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,It,rt)}else e.texImage2D(r.TEXTURE_2D,0,Tt,gt,It,rt);m(x)&&p(z),At.__version=X.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function tt(A,x,U){if(x.image.length!==6)return;const z=$t(A,x),K=x.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+U);const X=n.get(K);if(K.version!==X.__version||z===!0){e.activeTexture(r.TEXTURE0+U);const At=Jt.getPrimaries(Jt.workingColorSpace),lt=x.colorSpace===Rn?null:Jt.getPrimaries(x.colorSpace),bt=x.colorSpace===Rn||At===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Et=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!Et&&!rt?gt[J]=v(x.image[J],!0,i.maxCubemapSize):gt[J]=rt?x.image[J].image:x.image[J],gt[J]=Ut(x,gt[J]);const It=gt[0],Tt=s.convert(x.format,x.colorSpace),pt=s.convert(x.type),Ht=S(x.internalFormat,Tt,pt,x.colorSpace),I=x.isVideoTexture!==!0,at=X.__version===void 0||z===!0,ut=K.dataReady;let Mt=E(x,It);Ot(r.TEXTURE_CUBE_MAP,x);let st;if(Et){I&&at&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,Ht,It.width,It.height);for(let J=0;J<6;J++){st=gt[J].mipmaps;for(let Ct=0;Ct<st.length;Ct++){const Nt=st[Ct];x.format!==He?Tt!==null?I?ut&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,0,0,Nt.width,Nt.height,Tt,Nt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,Ht,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,0,0,Nt.width,Nt.height,Tt,pt,Nt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,Ht,Nt.width,Nt.height,0,Tt,pt,Nt.data)}}}else{if(st=x.mipmaps,I&&at){st.length>0&&Mt++;const J=Dt(gt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,Ht,J.width,J.height)}for(let J=0;J<6;J++)if(rt){I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,Tt,pt,gt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ht,gt[J].width,gt[J].height,0,Tt,pt,gt[J].data);for(let Ct=0;Ct<st.length;Ct++){const ae=st[Ct].image[J].image;I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,0,0,ae.width,ae.height,Tt,pt,ae.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,Ht,ae.width,ae.height,0,Tt,pt,ae.data)}}else{I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Tt,pt,gt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ht,Tt,pt,gt[J]);for(let Ct=0;Ct<st.length;Ct++){const Nt=st[Ct];I?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,0,0,Tt,pt,Nt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,Ht,Tt,pt,Nt.image[J])}}}m(x)&&p(r.TEXTURE_CUBE_MAP),X.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function xt(A,x,U,z,K,X){const At=s.convert(U.format,U.colorSpace),lt=s.convert(U.type),bt=S(U.internalFormat,At,lt,U.colorSpace),Et=n.get(x),rt=n.get(U);if(rt.__renderTarget=x,!Et.__hasExternalTextures){const gt=Math.max(1,x.width>>X),It=Math.max(1,x.height>>X);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?e.texImage3D(K,X,bt,gt,It,x.depth,0,At,lt,null):e.texImage2D(K,X,bt,gt,It,0,At,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),it(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,z,K,rt.__webglTexture,0,ct(x)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,z,K,rt.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(A,x,U){if(r.bindRenderbuffer(r.RENDERBUFFER,A),x.depthBuffer){const z=x.depthTexture,K=z&&z.isDepthTexture?z.type:null,X=_(x.stencilBuffer,K),At=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=ct(x);it(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,X,x.width,x.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,X,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,X,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,A)}else{const z=x.textures;for(let K=0;K<z.length;K++){const X=z[K],At=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),bt=S(X.internalFormat,At,lt,X.colorSpace),Et=ct(x);U&&it(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,bt,x.width,x.height):it(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et,bt,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,bt,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=n.get(x.depthTexture);z.__renderTarget=x,(!z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);const K=z.__webglTexture,X=ct(x);if(x.depthTexture.format===sr)it(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else if(x.depthTexture.format===or)it(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Zt(A){const x=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const z=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",K)};z.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=z}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const z=A.texture.mipmaps;z&&z.length>0?wt(x.__webglFramebuffer[0],A):wt(x.__webglFramebuffer,A)}else if(U){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=r.createRenderbuffer(),Rt(x.__webglDepthbuffer[z],A,!1);else{const K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[z];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,X)}}else{const z=A.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Rt(x.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(A,x,U){const z=n.get(A);x!==void 0&&xt(z.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&Zt(A)}function R(A){const x=A.texture,U=n.get(A),z=n.get(x);A.addEventListener("dispose",T);const K=A.textures,X=A.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||(z.__webglTexture===void 0&&(z.__webglTexture=r.createTexture()),z.__version=x.version,o.memory.textures++),X){U.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[lt]=[];for(let bt=0;bt<x.mipmaps.length;bt++)U.__webglFramebuffer[lt][bt]=r.createFramebuffer()}else U.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)U.__webglFramebuffer[lt]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(At)for(let lt=0,bt=K.length;lt<bt;lt++){const Et=n.get(K[lt]);Et.__webglTexture===void 0&&(Et.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&it(A)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let lt=0;lt<K.length;lt++){const bt=K[lt];U.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[lt]);const Et=s.convert(bt.format,bt.colorSpace),rt=s.convert(bt.type),gt=S(bt.internalFormat,Et,rt,bt.colorSpace,A.isXRRenderTarget===!0),It=ct(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,gt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,U.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),Rt(U.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)xt(U.__webglFramebuffer[lt][bt],A,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt);else xt(U.__webglFramebuffer[lt],A,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let lt=0,bt=K.length;lt<bt;lt++){const Et=K[lt],rt=n.get(Et);let gt=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),Ot(gt,Et),xt(U.__webglFramebuffer,A,Et,r.COLOR_ATTACHMENT0+lt,gt,0),m(Et)&&p(gt)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,z.__webglTexture),Ot(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)xt(U.__webglFramebuffer[bt],A,x,r.COLOR_ATTACHMENT0,lt,bt);else xt(U.__webglFramebuffer,A,x,r.COLOR_ATTACHMENT0,lt,0);m(x)&&p(lt),e.unbindTexture()}A.depthBuffer&&Zt(A)}function Q(A){const x=A.textures;for(let U=0,z=x.length;U<z;U++){const K=x[U];if(m(K)){const X=y(A),At=n.get(K).__webglTexture;e.bindTexture(X,At),p(X),e.unbindTexture()}}}const Y=[],j=[];function $(A){if(A.samples>0){if(it(A)===!1){const x=A.textures,U=A.width,z=A.height;let K=r.COLOR_BUFFER_BIT;const X=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(A),lt=x.length>1;if(lt)for(let Et=0;Et<x.length;Et++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const bt=A.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<x.length;Et++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);const rt=n.get(x[Et]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,rt,0)}r.blitFramebuffer(0,0,U,z,0,0,U,z,K,r.NEAREST),c===!0&&(Y.length=0,j.length=0,Y.push(r.COLOR_ATTACHMENT0+Et),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Y.push(X),j.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,j)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let Et=0;Et<x.length;Et++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);const rt=n.get(x[Et]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,rt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function ct(A){return Math.min(i.maxSamples,A.samples)}function it(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ht(A){const x=o.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Ut(A,x){const U=A.colorSpace,z=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==Li&&U!==Rn&&(Jt.getTransfer(U)===re?(z!==He||K!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function Dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=oe,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=it}function lg(r,t){function e(n,i=Rn){let s;const o=Jt.getTransfer(i);if(n===sn)return r.UNSIGNED_BYTE;if(n===Sa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return r.BYTE;if(n===bc)return r.SHORT;if(n===ir)return r.UNSIGNED_SHORT;if(n===Ma)return r.INT;if(n===Yn)return r.UNSIGNED_INT;if(n===Ye)return r.FLOAT;if(n===mr)return r.HALF_FLOAT;if(n===Ac)return r.ALPHA;if(n===Tc)return r.RGB;if(n===He)return r.RGBA;if(n===sr)return r.DEPTH_COMPONENT;if(n===or)return r.DEPTH_STENCIL;if(n===ba)return r.RED;if(n===Ea)return r.RED_INTEGER;if(n===Rc)return r.RG;if(n===Ca)return r.RG_INTEGER;if(n===Aa)return r.RGBA_INTEGER;if(n===os||n===as||n===ls||n===cs)if(o===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Bo||n===Uo||n===No)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Do)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Ho||n===zo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oo||n===Ho)return o===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===zo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Wo||n===Xo||n===Zo||n===qo||n===$o||n===jo||n===Yo||n===Jo||n===Ko||n===Qo||n===ta||n===ea)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ta)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return o===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===ia||n===ra)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===na)return o===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sa||n===oa||n===aa||n===la)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===la)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`;class dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new In({vertexShader:cg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ug extends Qn{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new dg,p={},y=e.getContextAttributes();let S=null,_=null;const E=[],C=[],T=new et;let L=null;const w=new Ie;w.viewport=new Kt;const M=new Ie;M.viewport=new Kt;const P=[w,M],B=new Mf;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=E[q];return tt===void 0&&(tt=new to,E[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=E[q];return tt===void 0&&(tt=new to,E[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=E[q];return tt===void 0&&(tt=new to,E[q]=tt),tt.getHandSpace()};function Z(q){const tt=C.indexOf(q.inputSource);if(tt===-1)return;const xt=E[tt];xt!==void 0&&(xt.update(q.inputSource,q.frame,l||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",nt);for(let q=0;q<E.length;q++){const tt=C[q];tt!==null&&(C[q]=null,E[q].disconnect(tt))}O=null,G=null,m.reset();for(const q in p)delete p[q];t.setRenderTarget(S),f=null,u=null,d=null,i=null,_=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Rt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?or:sr,Rt=y.stencil?rr:Yn);const Zt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Jn(u.textureWidth,u.textureHeight,{format:He,type:sn,depthTexture:new Zc(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Jn(f.framebufferWidth,f.framebufferHeight,{format:He,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(q){for(let tt=0;tt<q.removed.length;tt++){const xt=q.removed[tt],Rt=C.indexOf(xt);Rt>=0&&(C[Rt]=null,E[Rt].disconnect(xt))}for(let tt=0;tt<q.added.length;tt++){const xt=q.added[tt];let Rt=C.indexOf(xt);if(Rt===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=C.length){C.push(xt),Rt=Zt;break}else if(C[Zt]===null){C[Zt]=xt,Rt=Zt;break}if(Rt===-1)break}const wt=E[Rt];wt&&wt.connect(xt)}}const V=new F,dt=new F;function _t(q,tt,xt){V.setFromMatrixPosition(tt.matrixWorld),dt.setFromMatrixPosition(xt.matrixWorld);const Rt=V.distanceTo(dt),wt=tt.projectionMatrix.elements,Zt=xt.projectionMatrix.elements,oe=wt[14]/(wt[10]-1),R=wt[14]/(wt[10]+1),Q=(wt[9]+1)/wt[5],Y=(wt[9]-1)/wt[5],j=(wt[8]-1)/wt[0],$=(Zt[8]+1)/Zt[0],ct=oe*j,it=oe*$,ht=Rt/(-j+$),Ut=ht*-j;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ut),q.translateZ(ht),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),wt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Dt=oe+ht,A=R+ht,x=ct-Ut,U=it+(Rt-Ut),z=Q*R/A*Dt,K=Y*R/A*Dt;q.projectionMatrix.makePerspective(x,U,z,K,Dt,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function yt(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,xt=q.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),B.near=M.near=w.near=tt,B.far=M.far=w.far=xt,(O!==B.near||G!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,G=B.far),B.layers.mask=q.layers.mask|6,w.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;const Rt=q.parent,wt=B.cameras;yt(B,Rt);for(let Zt=0;Zt<wt.length;Zt++)yt(wt[Zt],Rt);wt.length===2?_t(B,w,M):B.projectionMatrix.copy(w.projectionMatrix),Ot(q,B,Rt)};function Ot(q,tt,xt){xt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Pi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(q){return p[q]};let $t=null;function te(q,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Rt=!1;xt.length!==B.cameras.length&&(B.cameras.length=0,Rt=!0);for(let R=0;R<xt.length;R++){const Q=xt[R];let Y=null;if(f!==null)Y=f.getViewport(Q);else{const $=d.getViewSubImage(u,Q);Y=$.viewport,R===0&&(t.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(_))}let j=P[R];j===void 0&&(j=new Ie,j.layers.enable(R),j.viewport=new Kt,P[R]=j),j.matrix.fromArray(Q.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Q.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Y.x,Y.y,Y.width,Y.height),R===0&&(B.matrix.copy(j.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Rt===!0&&B.cameras.push(j)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const R=d.getDepthInformation(xt[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let R=0;R<xt.length;R++){const Q=xt[R].camera;if(Q){let Y=p[Q];Y||(Y=new qc,p[Q]=Y);const j=d.getCameraImage(Q);Y.sourceTexture=j}}}}for(let xt=0;xt<E.length;xt++){const Rt=C[xt],wt=E[xt];Rt!==null&&wt!==void 0&&wt.update(Rt,tt,l||o)}$t&&$t(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const jt=new xh;jt.setAnimationLoop(te),this.setAnimationLoop=function(q){$t=q},this.dispose=function(){}}}const Vn=new We,fg=new Wt;function pg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Te&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Te&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,Vn.copy(_),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),m.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Vn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Te&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mg(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const _=S.program;n.uniformBlockBinding(y,_)}function l(y,S){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const E=S.program;n.updateUBOMapping(y,E);const C=t.render.frame;s[y.id]!==C&&(u(y),s[y.id]=C)}function h(y){const S=d();y.__bindingPointIndex=S;const _=r.createBuffer(),E=y.__size,C=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,E,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const S=i[y.id],_=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let C=0,T=_.length;C<T;C++){const L=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,M=L.length;w<M;w++){const P=L[w];if(f(P,C,w,E)===!0){const B=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let Z=0;Z<O.length;Z++){const W=O[Z],nt=v(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,B+G,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,G),G+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,S,_,E){const C=y.value,T=S+"_"+_;if(E[T]===void 0)return typeof C=="number"||typeof C=="boolean"?E[T]=C:E[T]=C.clone(),!0;{const L=E[T];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return E[T]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(y){const S=y.uniforms;let _=0;const E=16;for(let T=0,L=S.length;T<L;T++){const w=Array.isArray(S[T])?S[T]:[S[T]];for(let M=0,P=w.length;M<P;M++){const B=w[M],O=Array.isArray(B.value)?B.value:[B.value];for(let G=0,Z=O.length;G<Z;G++){const W=O[G],nt=v(W),V=_%E,dt=V%nt.boundary,_t=V+dt;_+=dt,_t!==0&&E-_t<nt.storage&&(_+=E-_t),B.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=nt.storage}}}const C=_%E;return C>0&&(_+=E-C),y.__size=_,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class sv{constructor(t={}){const{canvas:e=Hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=Oe;let C=0,T=0,L=null,w=-1,M=null;const P=new Kt,B=new Kt;let O=null;const G=new Bt(0);let Z=0,W=e.width,nt=e.height,V=1,dt=null,_t=null;const yt=new Kt(0,0,W,nt),Ot=new Kt(0,0,W,nt);let $t=!1;const te=new Pa;let jt=!1,q=!1;const tt=new Wt,xt=new F,Rt=new Kt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function oe(){return L===null?V:1}let R=n;function Q(b,k){return e.getContext(b,k)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ya}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),R===null){const k="webgl2";if(R=Q(k,b),R===null)throw Q(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Y,j,$,ct,it,ht,Ut,Dt,A,x,U,z,K,X,At,lt,bt,Et,rt,gt,It,Tt,pt,Ht;function I(){Y=new C0(R),Y.init(),Tt=new lg(R,Y),j=new x0(R,Y,t,Tt),$=new og(R,Y),j.reversedDepthBuffer&&u&&$.buffers.depth.setReversed(!0),ct=new R0(R),it=new q1,ht=new ag(R,Y,$,it,j,Tt,ct),Ut=new M0(_),Dt=new E0(_),A=new Df(R),pt=new _0(R,A),x=new A0(R,A,ct,pt),U=new L0(R,x,A,ct),rt=new F0(R,j,ht),lt=new y0(it),z=new Z1(_,Ut,Dt,Y,j,pt,lt),K=new pg(_,it),X=new j1,At=new eg(Y),Et=new g0(_,Ut,Dt,$,U,f,c),bt=new rg(_,U,j),Ht=new mg(R,ct,j,$),gt=new v0(R,Y,ct),It=new T0(R,Y,ct),ct.programs=z.programs,_.capabilities=j,_.extensions=Y,_.properties=it,_.renderLists=X,_.shadowMap=bt,_.state=$,_.info=ct}I();const at=new ug(_,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=Y.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Y.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(W,nt,!1))},this.getSize=function(b){return b.set(W,nt)},this.setSize=function(b,k,N=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,nt=k,e.width=Math.floor(b*V),e.height=Math.floor(k*V),N===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(W*V,nt*V).floor()},this.setDrawingBufferSize=function(b,k,N){W=b,nt=k,V=N,e.width=Math.floor(b*N),e.height=Math.floor(k*N),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(yt)},this.setViewport=function(b,k,N,H){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,k,N,H),$.viewport(P.copy(yt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Ot)},this.setScissor=function(b,k,N,H){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,k,N,H),$.scissor(B.copy(Ot).multiplyScalar(V).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(b){$.setScissorTest($t=b)},this.setOpaqueSort=function(b){dt=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,N=!0){let H=0;if(b){let D=!1;if(L!==null){const ot=L.texture.format;D=ot===Aa||ot===Ca||ot===Ea}if(D){const ot=L.texture.type,mt=ot===sn||ot===Yn||ot===ir||ot===rr||ot===Sa||ot===wa,St=Et.getClearColor(),vt=Et.getClearAlpha(),Pt=St.r,kt=St.g,Ft=St.b;mt?(g[0]=Pt,g[1]=kt,g[2]=Ft,g[3]=vt,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Pt,v[1]=kt,v[2]=Ft,v[3]=vt,R.clearBufferiv(R.COLOR,0,v))}else H|=R.COLOR_BUFFER_BIT}k&&(H|=R.DEPTH_BUFFER_BIT),N&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Et.dispose(),X.dispose(),At.dispose(),it.dispose(),Ut.dispose(),Dt.dispose(),U.dispose(),pt.dispose(),Ht.dispose(),z.dispose(),at.dispose(),at.removeEventListener("sessionstart",Qe),at.removeEventListener("sessionend",za),Dn.stop()};function ut(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=ct.autoReset,k=bt.enabled,N=bt.autoUpdate,H=bt.needsUpdate,D=bt.type;I(),ct.autoReset=b,bt.enabled=k,bt.autoUpdate=N,bt.needsUpdate=H,bt.type=D}function st(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function J(b){const k=b.target;k.removeEventListener("dispose",J),Ct(k)}function Ct(b){Nt(b),it.remove(b)}function Nt(b){const k=it.get(b).programs;k!==void 0&&(k.forEach(function(N){z.releaseProgram(N)}),b.isShaderMaterial&&z.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,N,H,D,ot){k===null&&(k=wt);const mt=D.isMesh&&D.matrixWorld.determinant()<0,St=Eh(b,k,N,H,D);$.setMaterial(H,mt);let vt=N.index,Pt=1;if(H.wireframe===!0){if(vt=x.getWireframeAttribute(N),vt===void 0)return;Pt=2}const kt=N.drawRange,Ft=N.attributes.position;let qt=kt.start*Pt,ie=(kt.start+kt.count)*Pt;ot!==null&&(qt=Math.max(qt,ot.start*Pt),ie=Math.min(ie,(ot.start+ot.count)*Pt)),vt!==null?(qt=Math.max(qt,0),ie=Math.min(ie,vt.count)):Ft!=null&&(qt=Math.max(qt,0),ie=Math.min(ie,Ft.count));const pe=ie-qt;if(pe<0||pe===1/0)return;pt.setup(D,H,St,N,vt);let ce,se=gt;if(vt!==null&&(ce=A.get(vt),se=It,se.setIndex(ce)),D.isMesh)H.wireframe===!0?($.setLineWidth(H.wireframeLinewidth*oe()),se.setMode(R.LINES)):se.setMode(R.TRIANGLES);else if(D.isLine){let Lt=H.linewidth;Lt===void 0&&(Lt=1),$.setLineWidth(Lt*oe()),D.isLineSegments?se.setMode(R.LINES):D.isLineLoop?se.setMode(R.LINE_LOOP):se.setMode(R.LINE_STRIP)}else D.isPoints?se.setMode(R.POINTS):D.isSprite&&se.setMode(R.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))se.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Lt=D._multiDrawStarts,he=D._multiDrawCounts,Yt=D._multiDrawCount,Re=vt?A.get(vt).bytesPerElement:1,ti=it.get(H).currentProgram.getUniforms();for(let Fe=0;Fe<Yt;Fe++)ti.setValue(R,"_gl_DrawID",Fe),se.render(Lt[Fe]/Re,he[Fe])}else if(D.isInstancedMesh)se.renderInstances(qt,pe,D.count);else if(N.isInstancedBufferGeometry){const Lt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,he=Math.min(N.instanceCount,Lt);se.renderInstances(qt,pe,he)}else se.render(qt,pe)};function ae(b,k,N){b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=Te,b.needsUpdate=!0,yr(b,k,N),b.side=Pn,b.needsUpdate=!0,yr(b,k,N),b.side=_n):yr(b,k,N)}this.compile=function(b,k,N=null){N===null&&(N=b),p=At.get(N),p.init(k),S.push(p),N.traverseVisible(function(D){D.isLight&&D.layers.test(k.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),b!==N&&b.traverseVisible(function(D){D.isLight&&D.layers.test(k.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const H=new Set;return b.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const ot=D.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){const St=ot[mt];ae(St,N,D),H.add(St)}else ae(ot,N,D),H.add(ot)}),p=S.pop(),H},this.compileAsync=function(b,k,N=null){const H=this.compile(b,k,N);return new Promise(D=>{function ot(){if(H.forEach(function(mt){it.get(mt).currentProgram.isReady()&&H.delete(mt)}),H.size===0){D(b);return}setTimeout(ot,10)}Y.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Qt=null;function ln(b){Qt&&Qt(b)}function Qe(){Dn.stop()}function za(){Dn.start()}const Dn=new xh;Dn.setAnimationLoop(ln),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(b){Qt=b,at.setAnimationLoop(b),b===null?Dn.stop():Dn.start()},at.addEventListener("sessionstart",Qe),at.addEventListener("sessionend",za),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,k,L),p=At.get(b,S.length),p.init(k),S.push(p),tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),te.setFromProjectionMatrix(tt,rn,k.reversedDepth),q=this.localClippingEnabled,jt=lt.init(this.clippingPlanes,q),m=X.get(b,y.length),m.init(),y.push(m),at.enabled===!0&&at.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&Fs(ot,k,-1/0,_.sortObjects)}Fs(b,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(dt,_t),Zt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Zt&&Et.addToRenderList(m,b),this.info.render.frame++,jt===!0&&lt.beginShadows();const N=p.state.shadowsArray;bt.render(N,b,k),jt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,D=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ot=k.cameras;if(D.length>0)for(let mt=0,St=ot.length;mt<St;mt++){const vt=ot[mt];Ga(H,D,b,vt)}Zt&&Et.render(b);for(let mt=0,St=ot.length;mt<St;mt++){const vt=ot[mt];Va(m,b,vt,vt.viewport)}}else D.length>0&&Ga(H,D,b,k),Zt&&Et.render(b),Va(m,b,k);L!==null&&T===0&&(ht.updateMultisampleRenderTarget(L),ht.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(_,b,k),pt.resetDefaultState(),w=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],jt===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Fs(b,k,N,H){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)N=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||te.intersectsSprite(b)){H&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(tt);const mt=U.update(b),St=b.material;St.visible&&m.push(b,mt,St,N,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||te.intersectsObject(b))){const mt=U.update(b),St=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(tt)),Array.isArray(St)){const vt=mt.groups;for(let Pt=0,kt=vt.length;Pt<kt;Pt++){const Ft=vt[Pt],qt=St[Ft.materialIndex];qt&&qt.visible&&m.push(b,mt,qt,N,Rt.z,Ft)}}else St.visible&&m.push(b,mt,St,N,Rt.z,null)}}const ot=b.children;for(let mt=0,St=ot.length;mt<St;mt++)Fs(ot[mt],k,N,H)}function Va(b,k,N,H){const D=b.opaque,ot=b.transmissive,mt=b.transparent;p.setupLightsView(N),jt===!0&&lt.setGlobalState(_.clippingPlanes,N),H&&$.viewport(P.copy(H)),D.length>0&&xr(D,k,N),ot.length>0&&xr(ot,k,N),mt.length>0&&xr(mt,k,N),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ga(b,k,N,H){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Jn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?mr:sn,minFilter:$n,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ot=p.state.transmissionRenderTarget[H.id],mt=H.viewport||P;ot.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);const St=_.getRenderTarget(),vt=_.getActiveCubeFace(),Pt=_.getActiveMipmapLevel();_.setRenderTarget(ot),_.getClearColor(G),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&Et.render(N);const kt=_.toneMapping;_.toneMapping=Ln;const Ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),jt===!0&&lt.setGlobalState(_.clippingPlanes,H),xr(b,N,H),ht.updateMultisampleRenderTarget(ot),ht.updateRenderTargetMipmap(ot),Y.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ie=0,pe=k.length;ie<pe;ie++){const ce=k[ie],se=ce.object,Lt=ce.geometry,he=ce.material,Yt=ce.group;if(he.side===_n&&se.layers.test(H.layers)){const Re=he.side;he.side=Te,he.needsUpdate=!0,Wa(se,N,H,Lt,he,Yt),he.side=Re,he.needsUpdate=!0,qt=!0}}qt===!0&&(ht.updateMultisampleRenderTarget(ot),ht.updateRenderTargetMipmap(ot))}_.setRenderTarget(St,vt,Pt),_.setClearColor(G,Z),Ft!==void 0&&(H.viewport=Ft),_.toneMapping=kt}function xr(b,k,N){const H=k.isScene===!0?k.overrideMaterial:null;for(let D=0,ot=b.length;D<ot;D++){const mt=b[D],St=mt.object,vt=mt.geometry,Pt=mt.group;let kt=mt.material;kt.allowOverride===!0&&H!==null&&(kt=H),St.layers.test(N.layers)&&Wa(St,k,N,vt,kt,Pt)}}function Wa(b,k,N,H,D,ot){b.onBeforeRender(_,k,N,H,D,ot),b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),D.onBeforeRender(_,k,N,H,b,ot),D.transparent===!0&&D.side===_n&&D.forceSinglePass===!1?(D.side=Te,D.needsUpdate=!0,_.renderBufferDirect(N,k,H,D,b,ot),D.side=Pn,D.needsUpdate=!0,_.renderBufferDirect(N,k,H,D,b,ot),D.side=_n):_.renderBufferDirect(N,k,H,D,b,ot),b.onAfterRender(_,k,N,H,D,ot)}function yr(b,k,N){k.isScene!==!0&&(k=wt);const H=it.get(b),D=p.state.lights,ot=p.state.shadowsArray,mt=D.state.version,St=z.getParameters(b,D.state,ot,k,N),vt=z.getProgramCacheKey(St);let Pt=H.programs;H.environment=b.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(b.isMeshStandardMaterial?Dt:Ut).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Pt===void 0&&(b.addEventListener("dispose",J),Pt=new Map,H.programs=Pt);let kt=Pt.get(vt);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===mt)return Za(b,St),kt}else St.uniforms=z.getUniforms(b),b.onBeforeCompile(St,_),kt=z.acquireProgram(St,vt),Pt.set(vt,kt),H.uniforms=St.uniforms;const Ft=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=lt.uniform),Za(b,St),H.needsLights=Ah(b),H.lightsStateVersion=mt,H.needsLights&&(Ft.ambientLightColor.value=D.state.ambient,Ft.lightProbe.value=D.state.probe,Ft.directionalLights.value=D.state.directional,Ft.directionalLightShadows.value=D.state.directionalShadow,Ft.spotLights.value=D.state.spot,Ft.spotLightShadows.value=D.state.spotShadow,Ft.rectAreaLights.value=D.state.rectArea,Ft.ltc_1.value=D.state.rectAreaLTC1,Ft.ltc_2.value=D.state.rectAreaLTC2,Ft.pointLights.value=D.state.point,Ft.pointLightShadows.value=D.state.pointShadow,Ft.hemisphereLights.value=D.state.hemi,Ft.directionalShadowMap.value=D.state.directionalShadowMap,Ft.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ft.spotShadowMap.value=D.state.spotShadowMap,Ft.spotLightMatrix.value=D.state.spotLightMatrix,Ft.spotLightMap.value=D.state.spotLightMap,Ft.pointShadowMap.value=D.state.pointShadowMap,Ft.pointShadowMatrix.value=D.state.pointShadowMatrix),H.currentProgram=kt,H.uniformsList=null,kt}function Xa(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=hs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Za(b,k){const N=it.get(b);N.outputColorSpace=k.outputColorSpace,N.batching=k.batching,N.batchingColor=k.batchingColor,N.instancing=k.instancing,N.instancingColor=k.instancingColor,N.instancingMorph=k.instancingMorph,N.skinning=k.skinning,N.morphTargets=k.morphTargets,N.morphNormals=k.morphNormals,N.morphColors=k.morphColors,N.morphTargetsCount=k.morphTargetsCount,N.numClippingPlanes=k.numClippingPlanes,N.numIntersection=k.numClipIntersection,N.vertexAlphas=k.vertexAlphas,N.vertexTangents=k.vertexTangents,N.toneMapping=k.toneMapping}function Eh(b,k,N,H,D){k.isScene!==!0&&(k=wt),ht.resetTextureUnits();const ot=k.fog,mt=H.isMeshStandardMaterial?k.environment:null,St=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Li,vt=(H.isMeshStandardMaterial?Dt:Ut).get(H.envMap||mt),Pt=H.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,kt=!!N.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!N.morphAttributes.position,qt=!!N.morphAttributes.normal,ie=!!N.morphAttributes.color;let pe=Ln;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pe=_.toneMapping);const ce=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=ce!==void 0?ce.length:0,Lt=it.get(H),he=p.state.lights;if(jt===!0&&(q===!0||b!==M)){const be=b===M&&H.id===w;lt.setState(H,b,be)}let Yt=!1;H.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==he.state.version||Lt.outputColorSpace!==St||D.isBatchedMesh&&Lt.batching===!1||!D.isBatchedMesh&&Lt.batching===!0||D.isBatchedMesh&&Lt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Lt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Lt.instancing===!1||!D.isInstancedMesh&&Lt.instancing===!0||D.isSkinnedMesh&&Lt.skinning===!1||!D.isSkinnedMesh&&Lt.skinning===!0||D.isInstancedMesh&&Lt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Lt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Lt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Lt.instancingMorph===!1&&D.morphTexture!==null||Lt.envMap!==vt||H.fog===!0&&Lt.fog!==ot||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==lt.numPlanes||Lt.numIntersection!==lt.numIntersection)||Lt.vertexAlphas!==Pt||Lt.vertexTangents!==kt||Lt.morphTargets!==Ft||Lt.morphNormals!==qt||Lt.morphColors!==ie||Lt.toneMapping!==pe||Lt.morphTargetsCount!==se)&&(Yt=!0):(Yt=!0,Lt.__version=H.version);let Re=Lt.currentProgram;Yt===!0&&(Re=yr(H,k,D));let ti=!1,Fe=!1,Ni=!1;const de=Re.getUniforms(),Be=Lt.uniforms;if($.useProgram(Re.program)&&(ti=!0,Fe=!0,Ni=!0),H.id!==w&&(w=H.id,Fe=!0),ti||M!==b){$.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),de.setValue(R,"projectionMatrix",b.projectionMatrix),de.setValue(R,"viewMatrix",b.matrixWorldInverse);const Ae=de.map.cameraPosition;Ae!==void 0&&Ae.setValue(R,xt.setFromMatrixPosition(b.matrixWorld)),j.logarithmicDepthBuffer&&de.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Fe=!0,Ni=!0)}if(D.isSkinnedMesh){de.setOptional(R,D,"bindMatrix"),de.setOptional(R,D,"bindMatrixInverse");const be=D.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),de.setValue(R,"boneTexture",be.boneTexture,ht))}D.isBatchedMesh&&(de.setOptional(R,D,"batchingTexture"),de.setValue(R,"batchingTexture",D._matricesTexture,ht),de.setOptional(R,D,"batchingIdTexture"),de.setValue(R,"batchingIdTexture",D._indirectTexture,ht),de.setOptional(R,D,"batchingColorTexture"),D._colorsTexture!==null&&de.setValue(R,"batchingColorTexture",D._colorsTexture,ht));const Ue=N.morphAttributes;if((Ue.position!==void 0||Ue.normal!==void 0||Ue.color!==void 0)&&rt.update(D,N,Re),(Fe||Lt.receiveShadow!==D.receiveShadow)&&(Lt.receiveShadow=D.receiveShadow,de.setValue(R,"receiveShadow",D.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Be.envMap.value=vt,Be.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(Be.envMapIntensity.value=k.environmentIntensity),Fe&&(de.setValue(R,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Ch(Be,Ni),ot&&H.fog===!0&&K.refreshFogUniforms(Be,ot),K.refreshMaterialUniforms(Be,H,V,nt,p.state.transmissionRenderTarget[b.id]),hs.upload(R,Xa(Lt),Be,ht)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(hs.upload(R,Xa(Lt),Be,ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(R,"center",D.center),de.setValue(R,"modelViewMatrix",D.modelViewMatrix),de.setValue(R,"normalMatrix",D.normalMatrix),de.setValue(R,"modelMatrix",D.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const be=H.uniformsGroups;for(let Ae=0,Ls=be.length;Ae<Ls;Ae++){const Bn=be[Ae];Ht.update(Bn,Re),Ht.bind(Bn,Re)}}return Re}function Ch(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Ah(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,k,N){const H=it.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),it.get(b.texture).__webglTexture=k,it.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:N,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const N=it.get(b);N.__webglFramebuffer=k,N.__useDefaultFramebuffer=k===void 0};const Th=R.createFramebuffer();this.setRenderTarget=function(b,k=0,N=0){L=b,C=k,T=N;let H=!0,D=null,ot=!1,mt=!1;if(b){const vt=it.get(b);if(vt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)ht.setupRenderTarget(b);else if(vt.__hasExternalTextures)ht.rebindTextures(b,it.get(b.texture).__webglTexture,it.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ft=b.depthTexture;if(vt.__boundDepthTexture!==Ft){if(Ft!==null&&it.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(b)}}const Pt=b.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(mt=!0);const kt=it.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?D=kt[k][N]:D=kt[k],ot=!0):b.samples>0&&ht.useMultisampledRTT(b)===!1?D=it.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?D=kt[N]:D=kt,P.copy(b.viewport),B.copy(b.scissor),O=b.scissorTest}else P.copy(yt).multiplyScalar(V).floor(),B.copy(Ot).multiplyScalar(V).floor(),O=$t;if(N!==0&&(D=Th),$.bindFramebuffer(R.FRAMEBUFFER,D)&&H&&$.drawBuffers(b,D),$.viewport(P),$.scissor(B),$.setScissorTest(O),ot){const vt=it.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,N)}else if(mt){const vt=k;for(let Pt=0;Pt<b.textures.length;Pt++){const kt=it.get(b.textures[Pt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Pt,kt.__webglTexture,N,vt)}}else if(b!==null&&N!==0){const vt=it.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vt.__webglTexture,N)}w=-1},this.readRenderTargetPixels=function(b,k,N,H,D,ot,mt,St=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt){$.bindFramebuffer(R.FRAMEBUFFER,vt);try{const Pt=b.textures[St],kt=Pt.format,Ft=Pt.type;if(!j.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-H&&N>=0&&N<=b.height-D&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+St),R.readPixels(k,N,H,D,Tt.convert(kt),Tt.convert(Ft),ot))}finally{const Pt=L!==null?it.get(L).__webglFramebuffer:null;$.bindFramebuffer(R.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,k,N,H,D,ot,mt,St=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt)if(k>=0&&k<=b.width-H&&N>=0&&N<=b.height-D){$.bindFramebuffer(R.FRAMEBUFFER,vt);const Pt=b.textures[St],kt=Pt.format,Ft=Pt.type;if(!j.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,qt),R.bufferData(R.PIXEL_PACK_BUFFER,ot.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+St),R.readPixels(k,N,H,D,Tt.convert(kt),Tt.convert(Ft),0);const ie=L!==null?it.get(L).__webglFramebuffer:null;$.bindFramebuffer(R.FRAMEBUFFER,ie);const pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await zd(R,pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ot),R.deleteBuffer(qt),R.deleteSync(pe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,N=0){const H=Math.pow(2,-N),D=Math.floor(b.image.width*H),ot=Math.floor(b.image.height*H),mt=k!==null?k.x:0,St=k!==null?k.y:0;ht.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,N,0,0,mt,St,D,ot),$.unbindTexture()};const Rh=R.createFramebuffer(),Fh=R.createFramebuffer();this.copyTextureToTexture=function(b,k,N=null,H=null,D=0,ot=null){ot===null&&(D!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=D,D=0):ot=0);let mt,St,vt,Pt,kt,Ft,qt,ie,pe;const ce=b.isCompressedTexture?b.mipmaps[ot]:b.image;if(N!==null)mt=N.max.x-N.min.x,St=N.max.y-N.min.y,vt=N.isBox3?N.max.z-N.min.z:1,Pt=N.min.x,kt=N.min.y,Ft=N.isBox3?N.min.z:0;else{const Ue=Math.pow(2,-D);mt=Math.floor(ce.width*Ue),St=Math.floor(ce.height*Ue),b.isDataArrayTexture?vt=ce.depth:b.isData3DTexture?vt=Math.floor(ce.depth*Ue):vt=1,Pt=0,kt=0,Ft=0}H!==null?(qt=H.x,ie=H.y,pe=H.z):(qt=0,ie=0,pe=0);const se=Tt.convert(k.format),Lt=Tt.convert(k.type);let he;k.isData3DTexture?(ht.setTexture3D(k,0),he=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ht.setTexture2DArray(k,0),he=R.TEXTURE_2D_ARRAY):(ht.setTexture2D(k,0),he=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);const Yt=R.getParameter(R.UNPACK_ROW_LENGTH),Re=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ti=R.getParameter(R.UNPACK_SKIP_PIXELS),Fe=R.getParameter(R.UNPACK_SKIP_ROWS),Ni=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ce.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ce.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pt),R.pixelStorei(R.UNPACK_SKIP_ROWS,kt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ft);const de=b.isDataArrayTexture||b.isData3DTexture,Be=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const Ue=it.get(b),be=it.get(k),Ae=it.get(Ue.__renderTarget),Ls=it.get(be.__renderTarget);$.bindFramebuffer(R.READ_FRAMEBUFFER,Ae.__webglFramebuffer),$.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ls.__webglFramebuffer);for(let Bn=0;Bn<vt;Bn++)de&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.get(b).__webglTexture,D,Ft+Bn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.get(k).__webglTexture,ot,pe+Bn)),R.blitFramebuffer(Pt,kt,mt,St,qt,ie,mt,St,R.DEPTH_BUFFER_BIT,R.NEAREST);$.bindFramebuffer(R.READ_FRAMEBUFFER,null),$.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(D!==0||b.isRenderTargetTexture||it.has(b)){const Ue=it.get(b),be=it.get(k);$.bindFramebuffer(R.READ_FRAMEBUFFER,Rh),$.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fh);for(let Ae=0;Ae<vt;Ae++)de?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.__webglTexture,D,Ft+Ae):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ue.__webglTexture,D),Be?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,be.__webglTexture,ot,pe+Ae):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,be.__webglTexture,ot),D!==0?R.blitFramebuffer(Pt,kt,mt,St,qt,ie,mt,St,R.COLOR_BUFFER_BIT,R.NEAREST):Be?R.copyTexSubImage3D(he,ot,qt,ie,pe+Ae,Pt,kt,mt,St):R.copyTexSubImage2D(he,ot,qt,ie,Pt,kt,mt,St);$.bindFramebuffer(R.READ_FRAMEBUFFER,null),$.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Be?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(he,ot,qt,ie,pe,mt,St,vt,se,Lt,ce.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(he,ot,qt,ie,pe,mt,St,vt,se,ce.data):R.texSubImage3D(he,ot,qt,ie,pe,mt,St,vt,se,Lt,ce):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ot,qt,ie,mt,St,se,Lt,ce.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ot,qt,ie,ce.width,ce.height,se,ce.data):R.texSubImage2D(R.TEXTURE_2D,ot,qt,ie,mt,St,se,Lt,ce);R.pixelStorei(R.UNPACK_ROW_LENGTH,Yt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Re),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ti),R.pixelStorei(R.UNPACK_SKIP_ROWS,Fe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ni),ot===0&&k.generateMipmaps&&R.generateMipmap(he),$.unbindTexture()},this.initRenderTarget=function(b){it.get(b).__webglFramebuffer===void 0&&ht.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ht.setTextureCube(b,0):b.isData3DTexture?ht.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ht.setTexture2DArray(b,0):ht.setTexture2D(b,0),$.unbindTexture()},this.resetState=function(){C=0,T=0,L=null,$.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}function gg(r,t=""){const e=new Map,n=new Map,i=new Set;let s=!1,o=!1;const a=()=>{const l=s||n.size>0;if(o!==l){o=l;for(const h of i)h(l)}},c=(l,h)=>{e.set(l,h),n.set(l,h);try{const d=r();h===null?d.removeItem(t+l):d.setItem(t+l,h),n.delete(l),s=!1}catch{}return a(),!n.has(l)};return{getItem(l){if(e.has(l))return e.get(l);try{const h=r().getItem(t+l);return e.set(l,h),h}catch{return s=!0,a(),null}},setItem:(l,h)=>c(l,String(h)),removeItem:l=>c(l,null),retry(){for(const[l,h]of[...n])c(l,h);return!o},get unavailable(){return o},subscribe(l){return i.add(l),l(o),()=>i.delete(l)}}}let ur=gg(()=>globalThis.localStorage,"hundred-miles:public:");const fr="hundred-miles-demo-v1";let pr=null,va=0;async function ov(r){if(pr=r,!r)return;const t=await r.load();if(!t)return;let e={};try{e=JSON.parse(ur.getItem(fr)||"{}")}catch{}if((t.savedAt||0)>(e.savedAt||0))try{ur.setItem(fr,JSON.stringify(t))}catch{}}const xa={version:1,bestMiles:0,runs:0,tutorialDone:!1,muted:!1,sfxOn:!0,sfxVol:.8,musicOn:!0,musicVol:.7,lang:"",quality:""};function av(){try{return{...xa,...JSON.parse(ur.getItem(fr)||"{}")}}catch{return{...xa}}}const _g=["muted","sfxOn","sfxVol","musicOn","musicVol","lang","quality","shake"];function lv(){let r={};try{r=JSON.parse(ur.getItem(fr)||"{}")}catch{}const t={...xa};for(const e of _g)e in r&&(t[e]=r[e]);try{const e=globalThis.localStorage;if(e)for(const n of Object.keys(e))n.startsWith("hundred-miles")&&e.removeItem(n)}catch{}return vg(t),t}function cv(r,t=2e3){return clearTimeout(va),pr?Promise.race([Promise.resolve(pr.save(r)).catch(()=>{}),new Promise(e=>setTimeout(e,t))]):Promise.resolve()}function vg(r){r.savedAt=Date.now();try{ur.setItem(fr,JSON.stringify(r))}catch{}pr&&(clearTimeout(va),va=setTimeout(()=>pr.save(r),2500))}const xg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#1689BD" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactboard-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19.0 16.0) scale(1.2778)"><g>\r
<path d="M9.5625 5.625H7.3125C5.7592 5.625 4.5 6.8842 4.5 8.4375V27.5625C4.5 29.1158 5.7592 30.375 7.3125 30.375H9.5625C11.1158 30.375 12.375 29.1158 12.375 27.5625V8.4375C12.375 6.8842 11.1158 5.625 9.5625 5.625Z" fill="url(#hactboard-iicon_raft-paint0_linear_0_11)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M19.125 5.625H16.875C15.3217 5.625 14.0625 6.8842 14.0625 8.4375V27.5625C14.0625 29.1158 15.3217 30.375 16.875 30.375H19.125C20.6783 30.375 21.9375 29.1158 21.9375 27.5625V8.4375C21.9375 6.8842 20.6783 5.625 19.125 5.625Z" fill="url(#hactboard-iicon_raft-paint1_linear_0_11)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M28.6875 5.625H26.4375C24.8842 5.625 23.625 6.8842 23.625 8.4375V27.5625C23.625 29.1158 24.8842 30.375 26.4375 30.375H28.6875C30.2408 30.375 31.5 29.1158 31.5 27.5625V8.4375C31.5 6.8842 30.2408 5.625 28.6875 5.625Z" fill="url(#hactboard-iicon_raft-paint2_linear_0_11)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M2.25 13.5H33.75ZM2.25 23.625H33.75Z" fill="black" />\r
<path d="M2.25 13.5H33.75M2.25 23.625H33.75" stroke-width="2.8125" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M2.25 13.5H33.75ZM2.25 23.625H33.75Z" fill="black" />\r
<path d="M2.25 13.5H33.75M2.25 23.625H33.75" stroke-width="1.125" stroke-linecap="round" stroke="#E5C9A0" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactboard-iicon_raft-paint0_linear_0_11" x1="4.5" y1="5.625" x2="4.5" y2="30.375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#A86A33" />\r
</linearGradient>\r
<linearGradient id="hactboard-iicon_raft-paint1_linear_0_11" x1="14.0625" y1="5.625" x2="14.0625" y2="30.375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#A86A33" />\r
</linearGradient>\r
<linearGradient id="hactboard-iicon_raft-paint2_linear_0_11" x1="23.625" y1="5.625" x2="23.625" y2="30.375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#A86A33" />\r
</linearGradient>\r
</defs>\r
</g></g>\r
<defs>\r
<linearGradient id="hactboard-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#36B8F5" />\r
</linearGradient>\r
<linearGradient id="hactboard-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hactboard-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,yg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D98300" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactbuild-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19.0 16.0) scale(1.5333)">\r
<defs>\r
<linearGradient id="hactbuild-ih-wood" x1="12.6" y1="0" x2="17.4" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F0C38C" /><stop offset="1" stop-color="#9A6532" /></linearGradient>\r
<linearGradient id="hactbuild-ih-steel" x1="0" y1="3" x2="0" y2="11.6" gradientUnits="userSpaceOnUse"><stop stop-color="white" /><stop offset="0.5" stop-color="#D3E2F7" /><stop offset="1" stop-color="#8FA6C9" /></linearGradient>\r
</defs>\r
<rect x="12.6" y="9.4" width="4.8" height="19" rx="2.4" fill="url(#hactbuild-ih-wood)" stroke="#1B1F3B" stroke-width="1.875" />\r
<path d="M13.5 21.6H16.5M13.5 24.2H16.5" stroke="#7A4A22" stroke-width="1.2" stroke-linecap="round" />\r
<rect x="3.4" y="3.2" width="23.2" height="8.4" rx="2.2" fill="url(#hactbuild-ih-steel)" stroke="#1B1F3B" stroke-width="1.875" stroke-linejoin="round" />\r
<rect x="11.9" y="2.1" width="6.2" height="10.6" rx="1.5" fill="#9DB0CF" stroke="#1B1F3B" stroke-width="1.6" />\r
<path d="M6.2 5.6H10M20 5.6H23.8" stroke="white" stroke-width="1.4" stroke-linecap="round" />\r
</g></g>\r
<defs>\r
<linearGradient id="hactbuild-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FFC312" />\r
</linearGradient>\r
<linearGradient id="hactbuild-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hactbuild-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,Mg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#12A150" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactcast-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<g>\r
<path d="M24.75 57.6875L54.9375 23.1875Z" fill="black" />\r
<path d="M24.75 57.6875L54.9375 23.1875" stroke-width="6.46875" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M24.75 57.6875L54.9375 23.1875Z" fill="black" />\r
<path d="M24.75 57.6875L54.9375 23.1875" stroke-width="2.51562" stroke-linecap="round" stroke="#4A7BD8" />\r
</g>\r
<path d="M54.9375 23.1875C59.7292 32.7708 60.6875 40.9167 57.8125 47.625" stroke-width="1.79688" stroke="#1B1F3B" />\r
<path d="M33.375 52.6562C36.1537 52.6562 38.4062 50.4037 38.4062 47.625C38.4062 44.8463 36.1537 42.5938 33.375 42.5938C30.5963 42.5938 28.3438 44.8463 28.3438 47.625C28.3438 50.4037 30.5963 52.6562 33.375 52.6562Z" fill="#FFC312" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M57.8125 54.8125C60.1942 54.8125 62.125 52.8817 62.125 50.5C62.125 48.1183 60.1942 46.1875 57.8125 46.1875C55.4308 46.1875 53.5 48.1183 53.5 50.5C53.5 52.8817 55.4308 54.8125 57.8125 54.8125Z" fill="#FF4757" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M53.8594 50.5H61.7656Z" fill="black" />\r
<path d="M53.8594 50.5H61.7656" stroke-width="2.15625" stroke="white" />\r
</g>\r
<path d="M62.125 50.5C62.125 52.8817 60.1942 54.8125 57.8125 54.8125C55.4308 54.8125 53.5 52.8817 53.5 50.5C53.5 48.1183 55.4308 46.1875 57.8125 46.1875C60.1942 46.1875 62.125 48.1183 62.125 50.5Z" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactcast-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#8CF5B5" />\r
<stop offset="0.5" stop-color="#2ED573" />\r
<stop offset="1" stop-color="#2ED573" />\r
</linearGradient>\r
</defs>\r
</svg>`,Sg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#12A150" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactchop-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<g>\r
<path d="M29.0625 56.25L50.625 28.9375Z" fill="black" />\r
<path d="M29.0625 56.25L50.625 28.9375" stroke-width="8.625" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M29.0625 56.25L50.625 28.9375Z" fill="black" />\r
<path d="M29.0625 56.25L50.625 28.9375" stroke-width="3.59375" stroke-linecap="round" stroke="url(#hactchop-paint1_linear_0_4)" />\r
</g>\r
<path d="M43.4375 24.625C49.1875 20.7917 54.9375 20.7917 60.6875 24.625C61.6458 32.2917 59.25 37.5625 53.5 40.4375C51.5833 36.6042 48.2292 33.7292 43.4375 31.8125V24.625Z" fill="url(#hactchop-paint2_linear_0_4)" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M47.75 25.3437C51.5833 23.4271 54.9375 23.6667 57.8125 26.0625" stroke-width="2.15625" stroke-linecap="round" stroke="white" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactchop-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#8CF5B5" />\r
<stop offset="0.5" stop-color="#2ED573" />\r
<stop offset="1" stop-color="#2ED573" />\r
</linearGradient>\r
<linearGradient id="hactchop-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hactchop-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,wg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D2601A" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactcook-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19.0 16.0) scale(1.0)"><g>\r
<path d="M10.0625 37.375C18.6875 26.8333 27.3125 26.8333 35.9375 37.375H10.0625Z" fill="#FF8A3D" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M17.25 37.375C21.0833 30.6667 24.9167 30.6667 28.75 37.375H17.25Z" fill="#FFE14D" />\r
<path d="M5.75 15.8125C12.4583 8.14583 19.6458 7.1875 27.3125 12.9375L34.5 7.1875V24.4375L27.3125 18.6875C19.6458 24.4375 12.4583 23.4792 5.75 15.8125Z" fill="#E0A266" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M12.2188 16.5312C13.4096 16.5312 14.375 15.5659 14.375 14.375C14.375 13.1841 13.4096 12.2188 12.2188 12.2188C11.0279 12.2188 10.0625 13.1841 10.0625 14.375C10.0625 15.5659 11.0279 16.5312 12.2188 16.5312Z" fill="#1B1F3B" />\r
<g>\r
<path d="M4.3125 41.6875H41.6875Z" fill="black" />\r
<path d="M4.3125 41.6875H41.6875" stroke-width="3.59375" stroke-linecap="round" stroke="#8A5A2B" />\r
</g>\r
</g>\r
</g></g>\r
<defs>\r
<linearGradient id="hactcook-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC59A" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#FF8A3D" />\r
</linearGradient>\r
<linearGradient id="hactcook-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hactcook-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,bg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D2601A" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hacteat-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19 15) scale(1.28)"><g>\r
<path d="M3.5 33L32.5 4" stroke-width="5" stroke-linecap="round" stroke="#1B1F3B" />\r
<path d="M3.5 33L32.5 4" stroke-width="2.2" stroke-linecap="round" stroke="#C98A4B" />\r
<g transform="rotate(-45 18 18)">\r
<path d="M4.5 18C11.25 9.75 18.375 8.625 25.875 14.625L32.625 9V27L25.875 21.375C18.375 27.375 11.25 26.25 4.5 18Z" fill="url(#hacteat-fish)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M10.8 17.6C11.8 17.6 12.6 16.8 12.6 15.8C12.6 14.8 11.8 14 10.8 14C9.8 14 9 14.8 9 15.8C9 16.8 9.8 17.6 10.8 17.6Z" fill="#1B1F3B" />\r
<path d="M15.5 13.5L17.5 22.5M19.5 13.2L21.3 21.8" stroke-width="1.6" stroke-linecap="round" stroke="#6B3410" />\r
<path d="M14.5 12.6C16.8 12.2 18.8 12.6 20.8 13.8" stroke-width="1.5" stroke-linecap="round" stroke="#FFE2B0" />\r
</g>\r
</g>\r
</g></g>\r
<defs>\r
<linearGradient id="hacteat-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC59A" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#FF8A3D" />\r
</linearGradient>\r
<linearGradient id="hacteat-fish" x1="4.5" y1="9" x2="4.5" y2="27" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC56B" />\r
<stop offset="0.55" stop-color="#E0812F" />\r
<stop offset="1" stop-color="#A4501C" />\r
</linearGradient>\r
</defs>\r
</svg>\r
`,Eg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D2601A" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactfeed-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19.0 16.0) scale(1.0)"><g>\r
<path d="M29.4688 14.375H13.6562C8.49584 14.375 4.3125 18.5583 4.3125 23.7188C4.3125 28.8792 8.49584 33.0625 13.6562 33.0625H29.4688C34.6292 33.0625 38.8125 28.8792 38.8125 23.7188C38.8125 18.5583 34.6292 14.375 29.4688 14.375Z" fill="url(#hactfeed-iicon_log2-paint0_linear_0_6)" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M33.0625 33.0625C37.032 33.0625 40.25 28.8792 40.25 23.7188C40.25 18.5583 37.032 14.375 33.0625 14.375C29.093 14.375 25.875 18.5583 25.875 23.7188C25.875 28.8792 29.093 33.0625 33.0625 33.0625Z" fill="#F7D29E" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M36.6562 23.7188C36.6562 26.4974 35.0473 28.75 33.0625 28.75C31.0777 28.75 29.4688 26.4974 29.4688 23.7188C29.4688 20.9401 31.0777 18.6875 33.0625 18.6875C35.0473 18.6875 36.6562 20.9401 36.6562 23.7188Z" stroke-width="1.79688" stroke="#C98A4B" />\r
<g opacity="0.8">\r
<path d="M10.0625 18.6875H24.4375Z" fill="black" />\r
<path d="M10.0625 18.6875H24.4375" stroke-width="2.15625" stroke-linecap="round" stroke="#F7D29E" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactfeed-iicon_log2-paint0_linear_0_6" x1="4.3125" y1="14.375" x2="4.3125" y2="33.0625" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#E0A266" />\r
<stop offset="1" stop-color="#8A5A2B" />\r
</linearGradient>\r
</defs>\r
</g></g>\r
<defs>\r
<linearGradient id="hactfeed-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC59A" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#FF8A3D" />\r
</linearGradient>\r
<linearGradient id="hactfeed-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hactfeed-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,Cg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#5B32C9" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hacthand-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19.0 16.0) scale(2.3)"><g clip-path="url(#hacthand-iicon_hand-clip0_0_76)">\r
<path d="M7.1875 2.5C7.1875 1.45833 7.70833 0.9375 8.75 0.9375C9.79167 0.9375 10.3125 1.45833 10.3125 2.5V10.625H7.1875V2.5Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M10.3125 8.125C10.3125 7.29167 10.8333 6.875 11.875 6.875C12.9167 6.875 13.4375 7.29167 13.4375 8.125V11.25H10.3125V8.125Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M13.4375 9.375C13.4375 8.54167 13.8542 8.125 14.6875 8.125C15.7292 8.125 16.25 8.54167 16.25 9.375V12.5H13.4375V9.375Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M3.75 10.625C3.75 9.58333 4.27083 9.16667 5.3125 9.375L7.1875 10.625V12.5L3.75 10.625Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M4.375 11.25L7.1875 10.625H16.25V15C16.25 17.7083 14.7917 19.0625 11.875 19.0625H9.375C7.29167 19.0625 5.625 17.7083 4.375 15V11.25Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M7.1875 2.5C7.1875 1.45833 7.70833 0.9375 8.75 0.9375C9.79167 0.9375 10.3125 1.45833 10.3125 2.5V10.625H7.1875V2.5Z" fill="white" />\r
<path d="M10.3125 8.125C10.3125 7.29167 10.8333 6.875 11.875 6.875C12.9167 6.875 13.4375 7.29167 13.4375 8.125V11.25H10.3125V8.125Z" fill="white" />\r
<path d="M13.4375 9.375C13.4375 8.54167 13.8542 8.125 14.6875 8.125C15.7292 8.125 16.25 8.54167 16.25 9.375V12.5H13.4375V9.375Z" fill="white" />\r
<path d="M3.75 10.625C3.75 9.58333 4.27083 9.16667 5.3125 9.375L7.1875 10.625V12.5L3.75 10.625Z" fill="white" />\r
<path d="M4.375 11.25L7.1875 10.625H16.25V15C16.25 17.7083 14.7917 19.0625 11.875 19.0625H9.375C7.29167 19.0625 5.625 17.7083 4.375 15V11.25Z" fill="white" />\r
<g>\r
<path d="M10.3125 9.375V11.25ZM13.4375 10.3125V11.875Z" fill="black" />\r
<path d="M10.3125 9.375V11.25M13.4375 10.3125V11.875" stroke-width="0.78125" stroke-linecap="round" stroke="#C6D0E6" />\r
</g>\r
</g>\r
<defs>\r
<clipPath id="hacthand-iicon_hand-clip0_0_76">\r
<rect width="20" height="20" fill="white" />\r
</clipPath>\r
</defs>\r
</g></g>\r
<defs>\r
<linearGradient id="hacthand-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#C9B5FF" />\r
<stop offset="0.5" stop-color="#8B5CF6" />\r
<stop offset="1" stop-color="#8B5CF6" />\r
</linearGradient>\r
<linearGradient id="hacthand-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hacthand-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,Ag=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D2601A" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactlight-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g transform="translate(19.0 16.0) scale(1.9167)"><g>\r
<path d="M12 22.5C6 22.5 3.375 18.375 4.125 13.875C4.875 10.125 7.875 8.25 8.25 4.5C11.25 6.75 12 9.375 11.625 11.25C13.125 9.75 13.875 7.5 13.875 5.25C18 8.25 20.625 12.375 19.875 16.5C19.125 20.25 16.125 22.5 12 22.5Z" fill="url(#hactlight-iicon_flame-paint0_linear_0_59)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M12 21C9.375 21 7.875 19.125 8.25 16.875C8.625 15 10.5 13.875 10.875 12C12.375 13.5 12.75 14.625 12.375 15.75C13.5 15.375 14.25 14.25 14.625 13.125C16.125 15 16.5 16.875 15.75 18.375C15 20.25 13.875 21 12 21Z" fill="#FFE680" />\r
</g>\r
<defs>\r
<linearGradient id="hactlight-iicon_flame-paint0_linear_0_59" x1="4" y1="4.5" x2="4" y2="22.5" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFD34D" />\r
<stop offset="0.5" stop-color="#FF7A1A" />\r
<stop offset="1" stop-color="#FF3D00" />\r
</linearGradient>\r
</defs>\r
</g></g>\r
<defs>\r
<linearGradient id="hactlight-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC59A" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#FF8A3D" />\r
</linearGradient>\r
<linearGradient id="hactlight-paint1_linear_0_4" x1="29.0625" y1="28.9375" x2="50.625" y2="28.9375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hactlight-paint2_linear_0_4" x1="43.4375" y1="21.75" x2="43.4375" y2="40.4375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,Tg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D98300" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactopen-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<path d="M57.0938 34.6875H26.9062C24.9215 34.6875 23.3125 36.2965 23.3125 38.2812V52.6562C23.3125 54.641 24.9215 56.25 26.9062 56.25H57.0938C59.0785 56.25 60.6875 54.641 60.6875 52.6562V38.2812C60.6875 36.2965 59.0785 34.6875 57.0938 34.6875Z" fill="#C98A4B" stroke-width="2.875" stroke="#1B1F3B" />\r
<path d="M23.3125 36.125C23.3125 27.5 29.5417 23.1875 42 23.1875C54.4583 23.1875 60.6875 27.5 60.6875 36.125H23.3125Z" fill="#E0A266" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M44.1562 33.25H39.8438C38.6529 33.25 37.6875 34.2154 37.6875 35.4062V41.1562C37.6875 42.3471 38.6529 43.3125 39.8438 43.3125H44.1562C45.3471 43.3125 46.3125 42.3471 46.3125 41.1562V35.4062C46.3125 34.2154 45.3471 33.25 44.1562 33.25Z" fill="#FFC312" stroke-width="2.51562" stroke="#1B1F3B" />\r
<path d="M29.0625 28.9375C32.8958 26.5417 36.7292 25.3438 40.5625 25.3438" stroke-width="2.15625" stroke-linecap="round" stroke="#FFE1B5" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactopen-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FFC312" />\r
</linearGradient>\r
</defs>\r
</svg>`,Rg=`<svg xmlns="http://www.w3.org/2000/svg" width="102" height="102" viewBox="0 0 102 102" fill="none">\r
<g>\r
<path d="M98 51C98 76.9574 76.9574 98 51 98C25.0426 98 4 76.9574 4 51C4 25.0426 25.0426 4 51 4C76.9574 4 98 25.0426 98 51Z" stroke-width="8" stroke="#1B1F3B" stroke-opacity="0.55" />\r
<path d="M51 96C73.0914 96 91 78.0914 91 56C91 33.9086 73.0914 16 51 16C28.9086 16 11 33.9086 11 56C11 78.0914 28.9086 96 51 96Z" fill="#1B1F3B" />\r
<path d="M51 91C73.0914 91 91 73.0914 91 51C91 28.9086 73.0914 11 51 11C28.9086 11 11 28.9086 11 51C11 73.0914 28.9086 91 51 91Z" fill="#D98300" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M51 83C70.33 83 86 67.33 86 48C86 28.67 70.33 13 51 13C31.67 13 16 28.67 16 48C16 67.33 31.67 83 51 83Z" fill="url(#hactpull-paint0_linear_0_88)" />\r
<path d="M51 42.2C64.2548 42.2 75 37.1856 75 31C75 24.8144 64.2548 19.8 51 19.8C37.7452 19.8 27 24.8144 27 31C27 37.1856 37.7452 42.2 51 42.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<g>\r
<path d="M33.75 66.6875L63.9375 32.1875Z" fill="black" />\r
<path d="M33.75 66.6875L63.9375 32.1875" stroke-width="6.46875" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M33.75 66.6875L63.9375 32.1875Z" fill="black" />\r
<path d="M33.75 66.6875L63.9375 32.1875" stroke-width="2.51562" stroke-linecap="round" stroke="#4A7BD8" />\r
</g>\r
<path d="M63.9375 32.1875C68.7292 41.7708 69.6875 49.9167 66.8125 56.625" stroke-width="1.79688" stroke="#1B1F3B" />\r
<path d="M42.375 61.6562C45.1537 61.6562 47.4062 59.4037 47.4062 56.625C47.4062 53.8463 45.1537 51.5938 42.375 51.5938C39.5963 51.5938 37.3438 53.8463 37.3438 56.625C37.3438 59.4037 39.5963 61.6562 42.375 61.6562Z" fill="#FFC312" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M66.8125 63.8125C69.1942 63.8125 71.125 61.8817 71.125 59.5C71.125 57.1183 69.1942 55.1875 66.8125 55.1875C64.4308 55.1875 62.5 57.1183 62.5 59.5C62.5 61.8817 64.4308 63.8125 66.8125 63.8125Z" fill="#FF4757" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M62.8594 59.5H70.7656Z" fill="black" />\r
<path d="M62.8594 59.5H70.7656" stroke-width="2.15625" stroke="white" />\r
</g>\r
<path d="M71.125 59.5C71.125 61.8817 69.1942 63.8125 66.8125 63.8125C64.4308 63.8125 62.5 61.8817 62.5 59.5C62.5 57.1183 64.4308 55.1875 66.8125 55.1875C69.1942 55.1875 71.125 57.1183 71.125 59.5Z" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactpull-paint0_linear_0_88" x1="16" y1="13" x2="16" y2="83" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FFC312" />\r
</linearGradient>\r
</defs>\r
</svg>`,Fg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D98300" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactread-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<path d="M29.0625 20.3125H49.1875L56.375 27.5V57.6875H29.0625V20.3125Z" fill="#FFF6DD" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M49.1875 20.3125V27.5H56.375" fill="#E8D7A8" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M34.0938 34.6875H50.625ZM34.0938 41.1562H50.625ZM34.0938 47.625H44.875Z" fill="black" />\r
<path d="M34.0938 34.6875H50.625M34.0938 41.1562H50.625M34.0938 47.625H44.875" stroke-width="2.51562" stroke-linecap="round" stroke="#8A5A2B" />\r
</g>\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactread-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FFC312" />\r
</linearGradient>\r
</defs>\r
</svg>`,Lg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<!-- п.102 (owner 09.12): «Чинить» — a hammer over a plank with a nail, orange (the repair colour of the raft HP bar) -->\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D9531E" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactrepair-bg)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<rect x="20" y="49" width="44" height="10" rx="2.5" fill="url(#hactrepair-wood)" stroke="#1B1F3B" stroke-width="2.6" />\r
<path d="M26 54H34M44 54H58" stroke="#8A5527" stroke-width="1.6" stroke-linecap="round" />\r
<path d="M39.5 41V50" stroke="#1B1F3B" stroke-width="3.6" stroke-linecap="round" /><path d="M39.5 41V50" stroke="#C9D6EA" stroke-width="1.6" stroke-linecap="round" />\r
<rect x="36" y="38.6" width="7" height="3.2" rx="1.2" fill="#C9D6EA" stroke="#1B1F3B" stroke-width="1.6" />\r
<g transform="rotate(-38 46 30)">\r
<rect x="43.6" y="24" width="5.6" height="24" rx="2.8" fill="url(#hactrepair-wood)" stroke="#1B1F3B" stroke-width="2.4" />\r
<rect x="33" y="15.5" width="27" height="9.6" rx="2.4" fill="url(#hactrepair-steel)" stroke="#1B1F3B" stroke-width="2.4" stroke-linejoin="round" />\r
<rect x="42.6" y="14.2" width="7.4" height="12.2" rx="1.6" fill="#9DB0CF" stroke="#1B1F3B" stroke-width="2" />\r
<path d="M36 18.6H40.4M52.4 18.6H56.8" stroke="white" stroke-width="1.6" stroke-linecap="round" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactrepair-bg" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse"><stop stop-color="#FFC9A0" /><stop offset="0.5" stop-color="#FF7A3D" /><stop offset="1" stop-color="#FF7A3D" /></linearGradient>\r
<linearGradient id="hactrepair-wood" x1="0" y1="0" x2="0" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#F0C38C" /><stop offset="1" stop-color="#B57A3E" /></linearGradient>\r
<linearGradient id="hactrepair-steel" x1="0" y1="15" x2="0" y2="25" gradientUnits="userSpaceOnUse"><stop stop-color="white" /><stop offset="0.5" stop-color="#D3E2F7" /><stop offset="1" stop-color="#8FA6C9" /></linearGradient>\r
</defs>\r
</svg>\r
`,Pg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#1689BD" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactrow-paint0_linear_0_75)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<g>\r
<path d="M27.625 56.25L47.75 33.25Z" fill="black" />\r
<path d="M27.625 56.25L47.75 33.25" stroke-width="7.90625" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M27.625 56.25L47.75 33.25Z" fill="black" />\r
<path d="M27.625 56.25L47.75 33.25" stroke-width="2.875" stroke-linecap="round" stroke="#D9A066" />\r
</g>\r
<path d="M44.875 34.6875C43.9167 27.9792 46.3125 23.1875 52.0625 20.3125C57.8125 18.3958 61.1667 19.8333 62.125 24.625C62.125 30.375 59.25 34.6875 53.5 37.5625C50.625 38.5208 47.75 37.5625 44.875 34.6875Z" fill="url(#hactrow-paint1_linear_0_75)" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M50.625 23.1875C54.4583 21.2708 57.3333 21.75 59.25 24.625" stroke-width="2.15625" stroke-linecap="round" stroke="#FFF3DD" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactrow-paint0_linear_0_75" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#36B8F5" />\r
</linearGradient>\r
<linearGradient id="hactrow-paint1_linear_0_75" x1="44.6696" y1="19.4911" x2="44.6696" y2="37.9219" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F7D29E" />\r
<stop offset="1" stop-color="#B5763A" />\r
</linearGradient>\r
</defs>\r
</svg>`,Ig=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#1689BD" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hactsail-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g><!-- п.115 (@ui): «Отчалить» = a sail boat (was the paddle, same as «Грести») -->\r
<path d="M41 18V52" stroke-width="3" stroke-linecap="round" stroke="#1B1F3B" />\r
<path d="M43.5 19.5L60 48H43.5Z" fill="url(#hactsail-paint1_linear_0_4)" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M38.5 25L25 48H38.5Z" fill="#FFFFFF" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M22 53H62L57 61H27Z" fill="#B5763A" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M47 27L55 41" stroke-width="2" stroke-linecap="round" stroke="#FFFFFF" stroke-opacity="0.7" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hactsail-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#36B8F5" />\r
</linearGradient>\r
<linearGradient id="hactsail-paint1_linear_0_4" x1="44.6696" y1="19.4911" x2="44.6696" y2="37.9219" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFE9C2" />\r
<stop offset="1" stop-color="#F2B36B" />\r
</linearGradient>\r
</defs>\r
</svg>`,kg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#1689BD" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hacttake-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<path d="M24.75 39C33.375 28.4583 42.4792 27.0208 52.0625 34.6875L60.6875 27.5V50.5L52.0625 43.3125C42.4792 50.9792 33.375 49.5417 24.75 39Z" fill="url(#hacttake-paint1_linear_0_4)" stroke-width="2.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M33.375 39.3594C34.7643 39.3594 35.8906 38.2331 35.8906 36.8438C35.8906 35.4544 34.7643 34.3281 33.375 34.3281C31.9857 34.3281 30.8594 35.4544 30.8594 36.8438C30.8594 38.2331 31.9857 39.3594 33.375 39.3594Z" fill="#1B1F3B" />\r
<path d="M39.125 31.8125C42 31.8125 44.3958 32.7708 46.3125 34.6875" stroke-width="2.15625" stroke-linecap="round" stroke="white" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hacttake-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#36B8F5" />\r
</linearGradient>\r
<linearGradient id="hacttake-paint1_linear_0_4" x1="24.75" y1="27.5" x2="24.75" y2="50.5" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#1689BD" />\r
</linearGradient>\r
</defs>\r
</svg>`,Dg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#5B32C9" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hacttalk-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g clip-path="url(#hacttalk-clip0_0_4)">\r
<!-- #508 (owner 08.12): a speech bubble, not a finger -->\r
<path d="M42 19C53.6 19 62 25.8 62 34.2C62 42.6 53.6 49.4 42 49.4C40.2 49.4 38.5 49.2 36.9 48.9L27.5 55.5L29.6 46.2C25 43.4 22 39.1 22 34.2C22 25.8 30.4 19 42 19Z" fill="#1B1F3B" stroke="#1B1F3B" stroke-width="5.75" stroke-linejoin="round"/>\r
<path d="M42 19C53.6 19 62 25.8 62 34.2C62 42.6 53.6 49.4 42 49.4C40.2 49.4 38.5 49.2 36.9 48.9L27.5 55.5L29.6 46.2C25 43.4 22 39.1 22 34.2C22 25.8 30.4 19 42 19Z" fill="white"/>\r
<circle cx="33.5" cy="34.4" r="3.1" fill="#1B1F3B"/><circle cx="42" cy="34.4" r="3.1" fill="#1B1F3B"/><circle cx="50.5" cy="34.4" r="3.1" fill="#1B1F3B"/>\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hacttalk-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#C9B5FF" />\r
<stop offset="0.5" stop-color="#8B5CF6" />\r
<stop offset="1" stop-color="#8B5CF6" />\r
</linearGradient>\r
<clipPath id="hacttalk-clip0_0_4">\r
<rect width="46" height="46" fill="white" transform="translate(19 16)" />\r
</clipPath>\r
</defs>\r
</svg>`,Bg=`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none">\r
<g>\r
<path d="M42 87C64.0914 87 82 69.0914 82 47C82 24.9086 64.0914 7 42 7C19.9086 7 2 24.9086 2 47C2 69.0914 19.9086 87 42 87Z" fill="#1B1F3B" />\r
<path d="M42 82C64.0914 82 82 64.0914 82 42C82 19.9086 64.0914 2 42 2C19.9086 2 2 19.9086 2 42C2 64.0914 19.9086 82 42 82Z" fill="#D98300" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M42 74C61.33 74 77 58.33 77 39C77 19.67 61.33 4 42 4C22.67 4 7 19.67 7 39C7 58.33 22.67 74 42 74Z" fill="url(#hacttrade-paint0_linear_0_4)" />\r
<path d="M42 33.2C55.2548 33.2 66 28.1856 66 22C66 15.8144 55.2548 10.8 42 10.8C28.7452 10.8 18 15.8144 18 22C18 28.1856 28.7452 33.2 42 33.2Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<!-- п.97 (owner 09.12): a market stall (striped awning + counter), not a coin -->\r
<path d="M27 36H57V56H27Z" fill="#FFF6C8" stroke="#1B1F3B" stroke-width="2.6" stroke-linejoin="round"/>\r
<path d="M31 41H53V48H31Z" fill="#7ACBF0" stroke="#1B1F3B" stroke-width="2"/>\r
<path d="M23 48H61V55C61 56.1 60.1 57 59 57H25C23.9 57 23 56.1 23 55Z" fill="#B5651D" stroke="#1B1F3B" stroke-width="2.6" stroke-linejoin="round"/>\r
<path d="M26 20H58L64 33H20Z" fill="#E8412C" stroke="#1B1F3B" stroke-width="2.6" stroke-linejoin="round"/>\r
<path d="M36.7 20H47.3L49.3 33H34.7Z" fill="white"/>\r
<path d="M26 20H58L64 33H20Z" fill="none" stroke="#1B1F3B" stroke-width="2.6" stroke-linejoin="round"/>\r
<path d="M20 33C20 36.3 22.7 38.5 25.3 38.5C27.9 38.5 30.6 36.3 30.6 33C30.6 36.3 33.3 38.5 35.9 38.5C38.5 38.5 41.2 36.3 41.2 33H42.8C42.8 36.3 45.5 38.5 48.1 38.5C50.7 38.5 53.4 36.3 53.4 33C53.4 36.3 56.1 38.5 58.7 38.5C61.3 38.5 64 36.3 64 33Z" fill="#E8412C" stroke="#1B1F3B" stroke-width="2.4" stroke-linejoin="round"/>\r
<path d="M30.6 33C30.6 36.3 33.3 38.5 35.9 38.5C38.5 38.5 41.2 36.3 41.2 33M42.8 33C42.8 36.3 45.5 38.5 48.1 38.5C50.7 38.5 53.4 36.3 53.4 33" fill="white" stroke="#1B1F3B" stroke-width="2.4" stroke-linejoin="round"/>\r
<circle cx="36" cy="45" r="2.4" fill="#FFC312" stroke="#1B1F3B" stroke-width="1.4"/><circle cx="48" cy="45" r="2.4" fill="#FFC312" stroke="#1B1F3B" stroke-width="1.4"/>\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hacttrade-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="74" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FFC312" />\r
</linearGradient>\r
<linearGradient id="hacttrade-paint1_linear_0_4" x1="23.3125" y1="20.3125" x2="23.3125" y2="57.6875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#E89A00" />\r
</linearGradient>\r
</defs>\r
</svg>`,Ug=`<svg xmlns="http://www.w3.org/2000/svg" width="62.5" height="65.5" viewBox="0 0 62.5 65.5" fill="none">\r
<g>\r
<path d="M34.5 65.5C48.8594 65.5 60.5 53.8594 60.5 39.5C60.5 25.1406 48.8594 13.5 34.5 13.5C20.1406 13.5 8.5 25.1406 8.5 39.5C8.5 53.8594 20.1406 65.5 34.5 65.5Z" fill="#1B1F3B" />\r
<path d="M34.5 60.5C48.8594 60.5 60.5 48.8594 60.5 34.5C60.5 20.1406 48.8594 8.5 34.5 8.5C20.1406 8.5 8.5 20.1406 8.5 34.5C8.5 48.8594 20.1406 60.5 34.5 60.5Z" fill="#5B32C9" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M34.5 52.5C46.098 52.5 55.5 43.098 55.5 31.5C55.5 19.902 46.098 10.5 34.5 10.5C22.902 10.5 13.5 19.902 13.5 31.5C13.5 43.098 22.902 52.5 34.5 52.5Z" fill="url(#hbackpack-paint0_linear_0_45)" />\r
<path d="M34.5 28.78C43.1156 28.78 50.1 25.5206 50.1 21.5C50.1 17.4794 43.1156 14.22 34.5 14.22C25.8844 14.22 18.9 17.4794 18.9 21.5C18.9 25.5206 25.8844 28.78 34.5 28.78Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<path d="M29.9125 24C29.9125 20.875 31.475 19.3125 34.6 19.3125C37.725 19.3125 39.2875 20.875 39.2875 24" stroke-width="2.34375" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M39.2875 24H29.9125C26.8059 24 24.2875 26.5184 24.2875 29.625V38.0625C24.2875 41.1691 26.8059 43.6875 29.9125 43.6875H39.2875C42.3941 43.6875 44.9125 41.1691 44.9125 38.0625V29.625C44.9125 26.5184 42.3941 24 39.2875 24Z" fill="url(#hbackpack-paint1_linear_0_45)" stroke-width="1.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M24.2875 30.5625H44.9125V33.375C38.0375 35.875 31.1625 35.875 24.2875 33.375V30.5625Z" fill="#12A150" stroke-width="1.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M36.0063 32.4375H33.1938C32.4171 32.4375 31.7875 33.0671 31.7875 33.8438V35.25C31.7875 36.0267 32.4171 36.6562 33.1938 36.6562H36.0063C36.7829 36.6562 37.4125 36.0267 37.4125 35.25V33.8438C37.4125 33.0671 36.7829 32.4375 36.0063 32.4375Z" fill="#FFC312" stroke-width="1.875" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M27.1 26.8125C28.975 25.875 30.85 25.5625 32.725 25.875" stroke-width="1.40625" stroke-linecap="round" stroke="white" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hbackpack-paint0_linear_0_45" x1="13.5" y1="10.5" x2="13.5" y2="52.5" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#C9B5FF" />\r
<stop offset="0.5" stop-color="#8B5CF6" />\r
<stop offset="1" stop-color="#8B5CF6" />\r
</linearGradient>\r
<linearGradient id="hbackpack-paint1_linear_0_45" x1="24.2875" y1="24" x2="24.2875" y2="43.6875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#8CF5B5" />\r
<stop offset="0.45" stop-color="#2ED573" />\r
<stop offset="1" stop-color="#12A150" />\r
</linearGradient>\r
<linearGradient id="hbackpack-paint2_linear_0_45" x1="8.3125" y1="9.6875" x2="18.625" y2="9.6875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#9A6532" />\r
</linearGradient>\r
<linearGradient id="hbackpack-paint3_linear_0_45" x1="15.1875" y1="6.25" x2="15.1875" y2="15.1875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="white" />\r
<stop offset="0.5" stop-color="#D3E2F7" />\r
<stop offset="1" stop-color="#8FA6C9" />\r
</linearGradient>\r
</defs>\r
</svg>`,Ng=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4B5FD"/><stop offset=".5" stop-color="#8B6CFF"/><stop offset="1" stop-color="#5B3FD9"/></linearGradient><path d="M32 4 L55 12 V30 C55 46 45 56 32 61 C19 56 9 46 9 30 V12 Z" fill="url(#g)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M32 12 L47 17 V30 C47 41 41 48 32 52 Z" fill="#fff" opacity=".22"/><ellipse cx="22" cy="17" rx="6" ry="3" fill="#fff" opacity=".6" transform="rotate(-25 22 17)"/></svg>\r
`,Og='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="xa-w" x1="29" y1="0" x2="35" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F0C38C"/><stop offset="1" stop-color="#9A6532"/></linearGradient><linearGradient id="xa-s" x1="30" y1="-2" x2="30" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF"/><stop offset=".5" stop-color="#D3E2F7"/><stop offset="1" stop-color="#8FA6C9"/></linearGradient></defs><g data-fit="1" transform="translate(3.67 2.65) scale(0.8154)"><g transform="translate(-6 4) rotate(30 32 32)"><g fill="#1B1F3B" stroke="#1B1F3B" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><rect x="29.5" y="-1" width="5" height="66" rx="2.5"/><rect x="22" y="6.5" width="8" height="12" rx="2"/><rect x="27" y="3" width="10" height="20" rx="2.5"/><path d="M35 5 C42 3.5 48 0 53 -2 C57.5 5 57.5 22 53 30 C48 27 42 23.5 35 22 Z"/></g><rect x="29.5" y="-1" width="5" height="66" rx="2.5" fill="url(#xa-w)"/><rect x="22" y="6.5" width="8" height="12" rx="2" fill="#5B6477"/><rect x="27" y="3" width="10" height="20" rx="2.5" fill="url(#xa-s)"/><path d="M35 5 C42 3.5 48 0 53 -2 C57.5 5 57.5 22 53 30 C48 27 42 23.5 35 22 Z" fill="url(#xa-s)"/><rect x="29.5" y="48" width="5" height="15" fill="#3A3346"/><path d="M29.5 51.8H34.5M29.5 55.5H34.5M29.5 59.2H34.5" stroke="#6A6280" stroke-width="1.2"/><path d="M52 2 C55 9 55 20 51.5 26" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M38 8 C43 6.5 46 5 49 3.5" stroke="#FFFFFF" stroke-opacity=".8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M31 26V45" stroke="#FFF3DD" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/></g></g></svg>',Hg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="gclock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A9A"/><stop offset=".5" stop-color="#FF3B3B"/><stop offset="1" stop-color="#C3122A"/></linearGradient><path d="M32 6 V13" stroke="#1B1F3B" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M32 6 V13" stroke="#FFC312" stroke-width="3" stroke-linecap="round"/><path d="M48 13 L52 17" stroke="#1B1F3B" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="32" cy="36" r="22" fill="url(#gclock)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="32" cy="36" r="14.5" fill="#FFFDF2" stroke="#1B1F3B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M32 36 V27 M32 36 L38 39" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/><ellipse cx="18.5" cy="25" rx="4.5" ry="2.2" fill="#fff" opacity=".6" transform="rotate(-50 18.5 25)"/></svg>',zg=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<circle cx="12" cy="12.6" r="10" fill="#1B1F3B"/>\r
<circle cx="12" cy="11.6" r="10" fill="url(#icoin-g)" stroke="#1B1F3B" stroke-width="1.5"/>\r
<circle cx="12" cy="11.6" r="7" fill="url(#icoin-in)" stroke="#D98A00" stroke-width="1"/>\r
<path d="M12 7.3L16.3 15.1H7.7Z" fill="#B86A00" stroke="#B86A00" stroke-width="1.3" stroke-linejoin="round" transform="translate(0 .6)"/>\r
<path d="M12 7.3L16.3 15.1H7.7Z" fill="url(#icoin-t)" stroke="#FFF6C8" stroke-width="1.1" stroke-linejoin="round"/>\r
<path d="M6.4 8.4C7.2 6.9 8.5 5.9 10 5.4" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/>\r
<defs>\r
<linearGradient id="icoin-g" x1="12" y1="1.6" x2="12" y2="21.6" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF1A6"/><stop offset=".5" stop-color="#FFC312"/><stop offset="1" stop-color="#FF9A00"/></linearGradient>\r
<linearGradient id="icoin-in" x1="12" y1="4.6" x2="12" y2="18.6" gradientUnits="userSpaceOnUse"><stop stop-color="#FFB300"/><stop offset="1" stop-color="#FFD84D"/></linearGradient>\r
<linearGradient id="icoin-t" x1="12" y1="7.3" x2="12" y2="15.1" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFBE0"/><stop offset="1" stop-color="#FFE27A"/></linearGradient>\r
</defs>\r
</svg>\r
`,Vg=`<svg xmlns="http://www.w3.org/2000/svg" width="46" height="46" viewBox="0 0 46 46" fill="none">\r
<g>\r
<path d="M10.0625 37.375C18.6875 26.8333 27.3125 26.8333 35.9375 37.375H10.0625Z" fill="#FF8A3D" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M17.25 37.375C21.0833 30.6667 24.9167 30.6667 28.75 37.375H17.25Z" fill="#FFE14D" />\r
<path d="M5.75 15.8125C12.4583 8.14583 19.6458 7.1875 27.3125 12.9375L34.5 7.1875V24.4375L27.3125 18.6875C19.6458 24.4375 12.4583 23.4792 5.75 15.8125Z" fill="#E0A266" stroke-width="2.875" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M12.2188 16.5312C13.4096 16.5312 14.375 15.5659 14.375 14.375C14.375 13.1841 13.4096 12.2188 12.2188 12.2188C11.0279 12.2188 10.0625 13.1841 10.0625 14.375C10.0625 15.5659 11.0279 16.5312 12.2188 16.5312Z" fill="#1B1F3B" />\r
<g>\r
<path d="M4.3125 41.6875H41.6875Z" fill="black" />\r
<path d="M4.3125 41.6875H41.6875" stroke-width="3.59375" stroke-linecap="round" stroke="#8A5A2B" />\r
</g>\r
</g>\r
</svg>`,Gg=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">\r
<g>\r
<path d="M17 3.5v4" stroke-width="2" stroke-linecap="round" stroke="#1B1F3B" />\r
<path d="M4.5 18C11.25 9.75 18.375 8.625 25.875 14.625L32.625 9V27L25.875 21.375C18.375 27.375 11.25 26.25 4.5 18Z" fill="url(#hidried-paint0)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M11.25 18.2812C12.3373 18.2812 13.2188 17.3998 13.2188 16.3125C13.2188 15.2252 12.3373 14.3438 11.25 14.3438C10.1627 14.3438 9.28125 15.2252 9.28125 16.3125C9.28125 17.3998 10.1627 18.2812 11.25 18.2812Z" fill="#1B1F3B" />\r
<path d="M17 13.5v9M20.5 14.2v7.6" stroke-width="1.5" stroke-linecap="round" stroke="#7A4A1E" />\r
<rect x="14.2" y="18.4" width="1.8" height="1.8" rx=".3" fill="white" transform="rotate(20 15 19.3)" />\r
<rect x="22.6" y="16.2" width="1.6" height="1.6" rx=".3" fill="white" transform="rotate(-15 23.4 17)" />\r
<rect x="18.6" y="21.4" width="1.5" height="1.5" rx=".3" fill="white" />\r
</g>\r
<defs>\r
<linearGradient id="hidried-paint0" x1="4.5" y1="9" x2="4.5" y2="27" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F7D79A" />\r
<stop offset="0.5" stop-color="#D99A4E" />\r
<stop offset="1" stop-color="#9C5F25" />\r
</linearGradient>\r
</defs>\r
</svg>\r
`,Wg=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">\r
<g>\r
<path d="M4.5 18C11.25 9.75 18.375 8.625 25.875 14.625L32.625 9V27L25.875 21.375C18.375 27.375 11.25 26.25 4.5 18Z" fill="url(#hifish-paint0_linear_0_30)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M11.25 18.2812C12.3373 18.2812 13.2188 17.3998 13.2188 16.3125C13.2188 15.2252 12.3373 14.3438 11.25 14.3438C10.1627 14.3438 9.28125 15.2252 9.28125 16.3125C9.28125 17.3998 10.1627 18.2812 11.25 18.2812Z" fill="#1B1F3B" />\r
<path d="M15.75 12.375C18 12.375 19.875 13.125 21.375 14.625" stroke-width="1.6875" stroke-linecap="round" stroke="white" />\r
</g>\r
<defs>\r
<linearGradient id="hifish-paint0_linear_0_30" x1="4.5" y1="9" x2="4.5" y2="27" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#1689BD" />\r
</linearGradient>\r
</defs>\r
</svg>`,Xg=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<g>\r
<path d="M12 22.5C6 22.5 3.375 18.375 4.125 13.875C4.875 10.125 7.875 8.25 8.25 4.5C11.25 6.75 12 9.375 11.625 11.25C13.125 9.75 13.875 7.5 13.875 5.25C18 8.25 20.625 12.375 19.875 16.5C19.125 20.25 16.125 22.5 12 22.5Z" fill="url(#hiflame-paint0_linear_0_59)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M12 21C9.375 21 7.875 19.125 8.25 16.875C8.625 15 10.5 13.875 10.875 12C12.375 13.5 12.75 14.625 12.375 15.75C13.5 15.375 14.25 14.25 14.625 13.125C16.125 15 16.5 16.875 15.75 18.375C15 20.25 13.875 21 12 21Z" fill="#FFE680" />\r
</g>\r
<defs>\r
<linearGradient id="hiflame-paint0_linear_0_59" x1="4" y1="4.5" x2="4" y2="22.5" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFD34D" />\r
<stop offset="0.5" stop-color="#FF7A1A" />\r
<stop offset="1" stop-color="#FF3D00" />\r
</linearGradient>\r
</defs>\r
</svg>`,Zg=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">\r
<!-- owner 09.12 #31: cooked food = a fried fish on a skewer (was a drumstick) -->\r
<g>\r
<path d="M3.5 33L32.5 4" stroke-width="5" stroke-linecap="round" stroke="#1B1F3B" />\r
<path d="M3.5 33L32.5 4" stroke-width="2.2" stroke-linecap="round" stroke="#C98A4B" />\r
<g transform="rotate(-45 18 18)">\r
<path d="M4.5 18C11.25 9.75 18.375 8.625 25.875 14.625L32.625 9V27L25.875 21.375C18.375 27.375 11.25 26.25 4.5 18Z" fill="url(#hifood-fish)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M10.8 17.6C11.8 17.6 12.6 16.8 12.6 15.8C12.6 14.8 11.8 14 10.8 14C9.8 14 9 14.8 9 15.8C9 16.8 9.8 17.6 10.8 17.6Z" fill="#1B1F3B" />\r
<path d="M15.5 13.5L17.5 22.5M19.5 13.2L21.3 21.8" stroke-width="1.6" stroke-linecap="round" stroke="#6B3410" />\r
<path d="M14.5 12.6C16.8 12.2 18.8 12.6 20.8 13.8" stroke-width="1.5" stroke-linecap="round" stroke="#FFE2B0" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hifood-fish" x1="4.5" y1="9" x2="4.5" y2="27" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC56B" />\r
<stop offset="0.55" stop-color="#E0812F" />\r
<stop offset="1" stop-color="#A4501C" />\r
</linearGradient>\r
</defs>\r
</svg>\r
`,qg=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<path d="M8 3.5V9.5M5.5 3.5V8.5C5.5 9.9 6.6 11 8 11C9.4 11 10.5 9.9 10.5 8.5V3.5M8 11V20.5" stroke="#1B1F3B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>\r
<path d="M8 3.5V9.5M5.5 3.5V8.5C5.5 9.9 6.6 11 8 11C9.4 11 10.5 9.9 10.5 8.5V3.5M8 11V20.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>\r
<path d="M16.5 20.5V13.5H14.5C14.5 13.5 14.2 5.8 16.5 3.5V13.5" stroke="#1B1F3B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>\r
<path d="M16.5 20.5V13.5H14.5C14.5 13.5 14.2 5.8 16.5 3.5V13.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>\r
</svg>\r
`,$g=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9D6EE"/></linearGradient></defs><path d="M27 4h10l2 7a22 22 0 0 1 6 3l7-3 5 9-6 5a22 22 0 0 1 0 7l6 5-5 9-7-3a22 22 0 0 1-6 3l-2 7H27l-2-7a22 22 0 0 1-6-3l-7 3-5-9 6-5a22 22 0 0 1 0-7l-6-5 5-9 7 3a22 22 0 0 1 6-3z" fill="url(#g)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="32" r="9" fill="#2F6BFF" stroke="#1B1F3B" stroke-width="4"/></svg>\r
`,jg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="gghost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9CCFF"/><stop offset=".5" stop-color="#9B7BEA"/><stop offset="1" stop-color="#5B3BB0"/></linearGradient><path d="M32 6 C18 6 11 17 11 30 V55 C11 58 14 58.5 16 56.5 L21 51 L26.5 57 C27.8 58.4 29 58.4 30 57 L32 54 L34 57 C35 58.4 36.2 58.4 37.5 57 L43 51 L48 56.5 C50 58.5 53 58 53 55 V30 C53 17 46 6 32 6 Z" fill="url(#gghost)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="24" cy="28" rx="5" ry="6.5" fill="#FFD34D" stroke="#1B1F3B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="40" cy="28" rx="5" ry="6.5" fill="#FFD34D" stroke="#1B1F3B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 41 Q32 46 38 41" stroke="#1B1F3B" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none"/><ellipse cx="22" cy="15" rx="5" ry="2.5" fill="#fff" opacity=".6" transform="rotate(-35 22 15)"/></svg>',Yg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="ha-w" x1="29" y1="0" x2="35" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F0C38C"/><stop offset="1" stop-color="#9A6532"/></linearGradient><linearGradient id="ha-s" x1="0" y1="0" x2="0" y2="15" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF"/><stop offset=".5" stop-color="#D3E2F7"/><stop offset="1" stop-color="#8FA6C9"/></linearGradient></defs><g data-fit="1" transform="translate(13.07 8.74) scale(0.7211)"><g transform="translate(1 3) rotate(-28 32 32)"><g fill="#1B1F3B" stroke="#1B1F3B" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><rect x="29.5" y="10" width="5" height="56" rx="2.5"/><rect x="13" y="0" width="38" height="15" rx="3.5"/></g><rect x="29.5" y="10" width="5" height="56" rx="2.5" fill="url(#ha-w)"/><rect x="13" y="0" width="38" height="15" rx="3.5" fill="url(#ha-s)"/><rect x="29.5" y="49" width="5" height="15" fill="#3A3346"/><path d="M29.5 52.8H34.5M29.5 56.5H34.5M29.5 60.2H34.5" stroke="#6A6280" stroke-width="1.2"/><rect x="13" y="0" width="5.5" height="15" rx="2" fill="#8FA6C9"/><rect x="45.5" y="0" width="5.5" height="15" rx="2" fill="#8FA6C9"/><path d="M18.5 0V15M45.5 0V15" stroke="#1B1F3B" stroke-width="1.6"/><path d="M21 3.4H43" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/><path d="M31 18V45" stroke="#FFF3DD" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/></g></g></svg>',Jg=`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">\r
<g clip-path="url(#hihand-clip0_0_76)">\r
<path d="M7.1875 2.5C7.1875 1.45833 7.70833 0.9375 8.75 0.9375C9.79167 0.9375 10.3125 1.45833 10.3125 2.5V10.625H7.1875V2.5Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M10.3125 8.125C10.3125 7.29167 10.8333 6.875 11.875 6.875C12.9167 6.875 13.4375 7.29167 13.4375 8.125V11.25H10.3125V8.125Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M13.4375 9.375C13.4375 8.54167 13.8542 8.125 14.6875 8.125C15.7292 8.125 16.25 8.54167 16.25 9.375V12.5H13.4375V9.375Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M3.75 10.625C3.75 9.58333 4.27083 9.16667 5.3125 9.375L7.1875 10.625V12.5L3.75 10.625Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M4.375 11.25L7.1875 10.625H16.25V15C16.25 17.7083 14.7917 19.0625 11.875 19.0625H9.375C7.29167 19.0625 5.625 17.7083 4.375 15V11.25Z" fill="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M7.1875 2.5C7.1875 1.45833 7.70833 0.9375 8.75 0.9375C9.79167 0.9375 10.3125 1.45833 10.3125 2.5V10.625H7.1875V2.5Z" fill="white" />\r
<path d="M10.3125 8.125C10.3125 7.29167 10.8333 6.875 11.875 6.875C12.9167 6.875 13.4375 7.29167 13.4375 8.125V11.25H10.3125V8.125Z" fill="white" />\r
<path d="M13.4375 9.375C13.4375 8.54167 13.8542 8.125 14.6875 8.125C15.7292 8.125 16.25 8.54167 16.25 9.375V12.5H13.4375V9.375Z" fill="white" />\r
<path d="M3.75 10.625C3.75 9.58333 4.27083 9.16667 5.3125 9.375L7.1875 10.625V12.5L3.75 10.625Z" fill="white" />\r
<path d="M4.375 11.25L7.1875 10.625H16.25V15C16.25 17.7083 14.7917 19.0625 11.875 19.0625H9.375C7.29167 19.0625 5.625 17.7083 4.375 15V11.25Z" fill="white" />\r
<g>\r
<path d="M10.3125 9.375V11.25ZM13.4375 10.3125V11.875Z" fill="black" />\r
<path d="M10.3125 9.375V11.25M13.4375 10.3125V11.875" stroke-width="0.78125" stroke-linecap="round" stroke="#C6D0E6" />\r
</g>\r
</g>\r
<defs>\r
<clipPath id="hihand-clip0_0_76">\r
<rect width="20" height="20" fill="white" />\r
</clipPath>\r
</defs>\r
</svg>`,Kg=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<path d="M12 20.2C12 20.2 3.2 15 3.2 8.9C3.2 6.2 5.2 4.3 7.6 4.3C9.4 4.3 11 5.3 12 6.9C13 5.3 14.6 4.3 16.4 4.3C18.8 4.3 20.8 6.2 20.8 8.9C20.8 15 12 20.2 12 20.2Z" fill="url(#iheart-g)" stroke="#1B1F3B" stroke-width="1.5" stroke-linejoin="round"/>\r
<path d="M6.4 8.4C6.6 7.4 7.3 6.7 8.2 6.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>\r
<defs><linearGradient id="iheart-g" x1="12" y1="4" x2="12" y2="20" gradientUnits="userSpaceOnUse"><stop stop-color="#FF8A9A"/><stop offset="1" stop-color="#E8364A"/></linearGradient></defs>\r
</svg>\r
`,Qg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="bl-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5BD38E"/><stop offset=".45" stop-color="#2E9A60"/><stop offset="1" stop-color="#1B6640"/></linearGradient><radialGradient id="bl-glass" cx=".5" cy=".58" r=".62"><stop offset="0" stop-color="#FFF8C4"/><stop offset=".45" stop-color="#FFCB3A"/><stop offset="1" stop-color="#F27A10"/></radialGradient><linearGradient id="bl-flame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFE14A"/></linearGradient></defs><path d="M21 19 C21 7 43 7 43 19" fill="none" stroke="#1B1F3B" stroke-width="6" stroke-linecap="round"/><path d="M21 19 C21 7 43 7 43 19" fill="none" stroke="#3FB574" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="5.5" r="3.4" fill="none" stroke="#1B1F3B" stroke-width="5"/><circle cx="32" cy="5.5" r="3.4" fill="none" stroke="#FFC312" stroke-width="1.8"/><path d="M20 21 L25 13 H39 L44 21 Z" fill="url(#bl-metal)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round"/><rect x="15" y="20" width="34" height="5.5" rx="1.5" fill="#2E9A60" stroke="#1B1F3B" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 25.5 C13.5 31 13.5 41 20 46.5 H44 C50.5 41 50.5 31 44 25.5 Z" fill="url(#bl-glass)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round"/><path d="M32 29.5 C36.5 33.5 36.5 39 32 41.5 C27.5 39 27.5 33.5 32 29.5 Z" fill="url(#bl-flame)" stroke="#E86A0C" stroke-width="1.5" stroke-linejoin="round"/><path d="M24.5 26 C21.5 32 21.5 40 24.5 46 M39.5 26 C42.5 32 42.5 40 39.5 46 M16 36 H48" fill="none" stroke="#1B1F3B" stroke-width="2.2" stroke-linecap="round"/><path d="M13 46.5 H51 L48 56 H16 Z" fill="url(#bl-metal)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round"/><path d="M17.5 51 H46.5" stroke="#1B6640" stroke-width="2" opacity=".8"/><ellipse cx="19.5" cy="32" rx="1.8" ry="4" fill="#fff" opacity=".75" transform="rotate(12 19.5 32)"/><ellipse cx="28" cy="16" rx="2.6" ry="1.2" fill="#fff" opacity=".6"/><ellipse cx="20" cy="49.5" rx="2.8" ry="1.1" fill="#fff" opacity=".5"/></svg>\r
`,t2=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<g>\r
<path d="M9 21.75L10.5 6.75H13.5L15 21.75H9Z" fill="white" stroke-width="1.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M9.9375 12H14.0625L14.475 16.5H9.525L9.9375 12Z" fill="#FF4757" />\r
<path d="M9 21.75L10.5 6.75H13.5L15 21.75H9Z" stroke-width="1.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M13.875 3.75H10.125C9.71079 3.75 9.375 4.08579 9.375 4.5V6.75C9.375 7.16421 9.71079 7.5 10.125 7.5H13.875C14.2892 7.5 14.625 7.16421 14.625 6.75V4.5C14.625 4.08579 14.2892 3.75 13.875 3.75Z" fill="#FFE14D" stroke-width="1.5" stroke="#1B1F3B" />\r
<path d="M8.25 3.75L12 1.125L15.75 3.75H8.25Z" fill="#FF4757" stroke-width="1.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M15 5.25L22.5 3ZM15 6L22.5 8.25ZM9 5.25L1.5 3ZM9 6L1.5 8.25Z" fill="black" />\r
<path d="M15 5.25L22.5 3M15 6L22.5 8.25M9 5.25L1.5 3M9 6L1.5 8.25" stroke-width="1.3125" stroke-linecap="round" stroke="#FFE14D" />\r
</g>\r
<g>\r
<path d="M6 21.75H18Z" fill="black" />\r
<path d="M6 21.75H18" stroke-width="1.875" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
</g>\r
</svg>`,e2=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<path d="M20.6 3.4L3.6 10.6L10.6 13.4L13.4 20.4L20.6 3.4Z" fill="#FFFFFF" stroke="#1B1F3B" stroke-width="1.6" stroke-linejoin="round"/>\r
<path d="M20.6 3.4L10.6 13.4L13.4 20.4Z" fill="#C9D6FF"/>\r
<path d="M20.6 3.4L3.6 10.6L10.6 13.4L13.4 20.4L20.6 3.4Z" stroke="#1B1F3B" stroke-width="1.6" stroke-linejoin="round"/>\r
</svg>\r
`,n2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE680"/><stop offset="1" stop-color="#E8A100"/></linearGradient><path d="M21 30 V22 A11 11 0 0 1 43 22 V30" fill="none" stroke="#1B1F3B" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 30 V22 A11 11 0 0 1 43 22 V30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 30 H52 V54 Q52 58 48 58 H16 Q12 58 12 54 Z" fill="url(#g)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M29 40 A3 3 0 1 1 35 40 L34 48 H30 Z" fill="#1B1F3B" stroke="#1B1F3B" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" /><ellipse cx="20" cy="35" rx="5" ry="2" fill="#fff" opacity=".6" transform="rotate(-25 20 35)"/></svg>\r
`,i2=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">\r
<g>\r
<path d="M23.0625 11.25H10.6875C6.64892 11.25 3.375 14.5239 3.375 18.5625C3.375 22.6011 6.64892 25.875 10.6875 25.875H23.0625C27.1011 25.875 30.375 22.6011 30.375 18.5625C30.375 14.5239 27.1011 11.25 23.0625 11.25Z" fill="url(#hilog-paint0_linear_0_54)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M25.875 25.875C28.9816 25.875 31.5 22.6011 31.5 18.5625C31.5 14.5239 28.9816 11.25 25.875 11.25C22.7684 11.25 20.25 14.5239 20.25 18.5625C20.25 22.6011 22.7684 25.875 25.875 25.875Z" fill="#F7D29E" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M28.6875 18.5625C28.6875 20.7371 27.4283 22.5 25.875 22.5C24.3217 22.5 23.0625 20.7371 23.0625 18.5625C23.0625 16.3879 24.3217 14.625 25.875 14.625C27.4283 14.625 28.6875 16.3879 28.6875 18.5625Z" stroke-width="1.40625" stroke="#C98A4B" />\r
<g opacity="0.8">\r
<path d="M7.875 14.625H19.125Z" fill="black" />\r
<path d="M7.875 14.625H19.125" stroke-width="1.6875" stroke-linecap="round" stroke="#F7D29E" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hilog-paint0_linear_0_54" x1="3.375" y1="11.25" x2="3.375" y2="25.875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#E0A266" />\r
<stop offset="1" stop-color="#8A5A2B" />\r
</linearGradient>\r
</defs>\r
</svg>`,r2=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<g>\r
<path d="M15 2.25C13.1702 1.78065 11.2435 1.85295 9.45403 2.45811C7.66457 3.06327 6.08944 4.17523 4.9201 5.65882C3.75076 7.14241 3.03757 8.93373 2.86723 10.8151C2.69689 12.6964 3.07673 14.5867 3.96058 16.2562C4.84443 17.9257 6.19422 19.3024 7.84588 20.2192C9.49755 21.1359 11.38 21.5531 13.2643 21.42C15.1486 21.287 16.9537 20.6094 18.4602 19.4697C19.9666 18.3299 21.1095 16.7771 21.75 15C20.9124 15.803 19.9 16.4006 18.7923 16.746C17.6846 17.0914 16.5119 17.1751 15.3664 16.9905C14.2208 16.8058 13.1338 16.358 12.1907 15.6821C11.2476 15.0061 10.4742 14.1206 9.93133 13.0952C9.38844 12.0697 9.09088 10.9323 9.06205 9.77237C9.03322 8.61244 9.27391 7.46163 9.76518 6.41048C10.2565 5.35932 10.9849 4.43649 11.8933 3.71456C12.8016 2.99263 13.8651 2.4913 15 2.25Z" fill="url(#himoon-paint0_linear_0_4)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M9 16.125C9.62132 16.125 10.125 15.6213 10.125 15C10.125 14.3787 9.62132 13.875 9 13.875C8.37868 13.875 7.875 14.3787 7.875 15C7.875 15.6213 8.37868 16.125 9 16.125Z" fill="#E8B830" />\r
<path d="M12 19.5C12.4142 19.5 12.75 19.1642 12.75 18.75C12.75 18.3358 12.4142 18 12 18C11.5858 18 11.25 18.3358 11.25 18.75C11.25 19.1642 11.5858 19.5 12 19.5Z" fill="#E8B830" />\r
</g>\r
<defs>\r
<linearGradient id="himoon-paint0_linear_0_4" x1="2.8275" y1="1.94426" x2="2.8275" y2="21.4443" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF6C8" />\r
<stop offset="1" stop-color="#FFD34D" />\r
</linearGradient>\r
</defs>\r
</svg>`,s2='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="gmouse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#E6ECF5"/><stop offset="1" stop-color="#AEB9CC"/></linearGradient><rect x="14" y="6" width="36" height="52" rx="18" fill="url(#gmouse)"/><path d="M32 6 C22 6 14 14 14 24 V28 H32 Z" fill="#FFC312"/><path d="M14 28 H50 M32 6 V28" stroke="#1B1F3B" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none"/><rect x="14" y="6" width="36" height="52" rx="18" fill="none" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><rect x="28" y="13" width="8" height="12" rx="4" fill="#3BA7FF" stroke="#1B1F3B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="21" cy="16" rx="4" ry="2.2" fill="#fff" opacity=".6" transform="rotate(-50 21 16)"/></svg>',o2='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="pb-blade" x1="20" y1="0" x2="44" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#FBDDA8"/><stop offset=".55" stop-color="#E0A562"/><stop offset="1" stop-color="#A8692F"/></linearGradient><linearGradient id="pb-shaft" x1="28" y1="0" x2="36" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#E2AE72"/><stop offset="1" stop-color="#8A5527"/></linearGradient></defs><g data-fit="1" transform="translate(9.49 8.40) scale(0.7260)"><g transform="rotate(40 32 32)"><g fill="#1B1F3B" stroke="#1B1F3B" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><rect x="29.5" y="0" width="5" height="36" rx="2.5"/><rect x="23" y="-4.5" width="18" height="7.5" rx="3.5"/><path d="M29.5 29 C24 31.5 20 34.5 20 39 L20 63 Q20 68 25 68 L39 68 Q44 68 44 63 L44 39 C44 34.5 40 31.5 34.5 29Z"/></g><rect x="29.5" y="0" width="5" height="36" rx="2.5" fill="url(#pb-shaft)"/><rect x="23" y="-4.5" width="18" height="7.5" rx="3.5" fill="url(#pb-shaft)"/><path d="M29.5 29 C24 31.5 20 34.5 20 39 L20 63 Q20 68 25 68 L39 68 Q44 68 44 63 L44 39 C44 34.5 40 31.5 34.5 29Z" fill="url(#pb-blade)"/><clipPath id="pb-c"><path d="M29.5 29 C24 31.5 20 34.5 20 39 L20 63 Q20 68 25 68 L39 68 Q44 68 44 63 L44 39 C44 34.5 40 31.5 34.5 29Z"/></clipPath><rect x="18" y="57" width="28" height="4.5" fill="#E5483B" clip-path="url(#pb-c)"/><rect x="29.5" y="9" width="5" height="10" fill="#3A3346"/><path d="M29.5 12.3H34.5M29.5 15.6H34.5" stroke="#6A6280" stroke-width="1.2"/><path d="M32 34V54" stroke="#9A6532" stroke-width="1.6" stroke-linecap="round"/><path d="M24 39V54" stroke="#FFF3DD" stroke-width="2" stroke-linecap="round"/><path d="M25.5 -2H35" stroke="#FFF3DD" stroke-width="1.6" stroke-linecap="round"/></g></g></svg>',a2='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE0FF"/><stop offset=".5" stop-color="#3BA7FF"/><stop offset="1" stop-color="#1F6FD6"/></linearGradient><circle cx="32" cy="20" r="12" fill="#FFD9A8" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 58 C10 42 19 35 32 35 C45 35 54 42 54 58 Z" fill="url(#g)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="27" cy="14" rx="4" ry="2" fill="#fff" opacity=".6" transform="rotate(-25 27 14)"/><ellipse cx="22" cy="42" rx="5" ry="2.5" fill="#fff" opacity=".6" transform="rotate(-25 22 42)"/></svg>',l2=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">\r
<g>\r
<path d="M9.5625 5.625H7.3125C5.7592 5.625 4.5 6.8842 4.5 8.4375V27.5625C4.5 29.1158 5.7592 30.375 7.3125 30.375H9.5625C11.1158 30.375 12.375 29.1158 12.375 27.5625V8.4375C12.375 6.8842 11.1158 5.625 9.5625 5.625Z" fill="url(#hiraft-paint0_linear_0_11)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M19.125 5.625H16.875C15.3217 5.625 14.0625 6.8842 14.0625 8.4375V27.5625C14.0625 29.1158 15.3217 30.375 16.875 30.375H19.125C20.6783 30.375 21.9375 29.1158 21.9375 27.5625V8.4375C21.9375 6.8842 20.6783 5.625 19.125 5.625Z" fill="url(#hiraft-paint1_linear_0_11)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M28.6875 5.625H26.4375C24.8842 5.625 23.625 6.8842 23.625 8.4375V27.5625C23.625 29.1158 24.8842 30.375 26.4375 30.375H28.6875C30.2408 30.375 31.5 29.1158 31.5 27.5625V8.4375C31.5 6.8842 30.2408 5.625 28.6875 5.625Z" fill="url(#hiraft-paint2_linear_0_11)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M2.25 13.5H33.75ZM2.25 23.625H33.75Z" fill="black" />\r
<path d="M2.25 13.5H33.75M2.25 23.625H33.75" stroke-width="2.8125" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M2.25 13.5H33.75ZM2.25 23.625H33.75Z" fill="black" />\r
<path d="M2.25 13.5H33.75M2.25 23.625H33.75" stroke-width="1.125" stroke-linecap="round" stroke="#E5C9A0" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hiraft-paint0_linear_0_11" x1="4.5" y1="5.625" x2="4.5" y2="30.375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#A86A33" />\r
</linearGradient>\r
<linearGradient id="hiraft-paint1_linear_0_11" x1="14.0625" y1="5.625" x2="14.0625" y2="30.375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#A86A33" />\r
</linearGradient>\r
<linearGradient id="hiraft-paint2_linear_0_11" x1="23.625" y1="5.625" x2="23.625" y2="30.375" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#F0C38C" />\r
<stop offset="1" stop-color="#A86A33" />\r
</linearGradient>\r
</defs>\r
</svg>`,c2=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none">\r
<g>\r
<g>\r
<path d="M4.5 32.625L28.125 5.625Z" fill="black" />\r
<path d="M4.5 32.625L28.125 5.625" stroke-width="5.0625" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M4.5 32.625L28.125 5.625Z" fill="black" />\r
<path d="M4.5 32.625L28.125 5.625" stroke-width="1.96875" stroke-linecap="round" stroke="#4A7BD8" />\r
</g>\r
<path d="M28.125 5.625C31.875 13.125 32.625 19.5 30.375 24.75" stroke-width="1.40625" stroke="#1B1F3B" />\r
<path d="M11.25 28.6875C13.4246 28.6875 15.1875 26.9246 15.1875 24.75C15.1875 22.5754 13.4246 20.8125 11.25 20.8125C9.07538 20.8125 7.3125 22.5754 7.3125 24.75C7.3125 26.9246 9.07538 28.6875 11.25 28.6875Z" fill="#FFC312" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M30.375 30.375C32.239 30.375 33.75 28.864 33.75 27C33.75 25.136 32.239 23.625 30.375 23.625C28.511 23.625 27 25.136 27 27C27 28.864 28.511 30.375 30.375 30.375Z" fill="#FF4757" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M27.2812 27H33.4688Z" fill="black" />\r
<path d="M27.2812 27H33.4688" stroke-width="1.6875" stroke="white" />\r
</g>\r
<path d="M33.75 27C33.75 28.864 32.239 30.375 30.375 30.375C28.511 30.375 27 28.864 27 27C27 25.136 28.511 23.625 30.375 23.625C32.239 23.625 33.75 25.136 33.75 27Z" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
</g>\r
</svg>`,h2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0A15A"/><stop offset="1" stop-color="#A8642B"/></linearGradient></defs><path d="M30 6h7v40h-7z" fill="#1B1F3B"/><path d="M32 8h3v36h-3z" fill="#7A4A24"/><path d="M14 38h36a4 4 0 0 1 4 4v10a8 8 0 0 1-8 8H22a12 12 0 0 1-12-12v-6a4 4 0 0 1 4-4z" fill="url(#w)" stroke="#1B1F3B" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 43h28" stroke="#FFE3B8" stroke-width="3" stroke-linecap="round" opacity=".7"/><rect x="22" y="3" width="23" height="9" rx="4.5" fill="url(#w)" stroke="#1B1F3B" stroke-width="3.5"/></svg>\r
`,d2='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F2F4FA"/><stop offset="1" stop-color="#C8D0E0"/></linearGradient><path d="M30 4 V54" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M33 8 C46 18 52 34 50 46 H33 Z" fill="url(#g)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M27 14 C20 24 16 36 17 46 H27 Z" fill="#E8462A" stroke="#1B1F3B" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 52 H56 L50 60 H14 Z" fill="#B8692E" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="39" cy="20" rx="3" ry="1.5" fill="#fff" opacity=".6" transform="rotate(30 39 20)"/></svg>',u2='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDE0"/><stop offset=".5" stop-color="#C8FF5A"/><stop offset="1" stop-color="#5FD12A"/></linearGradient><path d="M32 4 L38 24 L58 32 L38 40 L32 60 L26 40 L6 32 L26 24 Z" fill="url(#g)" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="32" cy="32" r="5" fill="#fff"/><ellipse cx="28" cy="18" rx="3" ry="1.5" fill="#fff" opacity=".6" transform="rotate(-25 28 18)"/></svg>',f2=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<g clip-path="url(#hisun-clip0_0_74)">\r
<g>\r
<path d="M12 12H22.5Z" fill="black" />\r
<path d="M12 12H22.5" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12H22.5Z" fill="black" />\r
<path d="M12 12H22.5" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12L19.425 19.425Z" fill="black" />\r
<path d="M12 12L19.425 19.425" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12L19.425 19.425Z" fill="black" />\r
<path d="M12 12L19.425 19.425" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12V22.5Z" fill="black" />\r
<path d="M12 12V22.5" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12V22.5Z" fill="black" />\r
<path d="M12 12V22.5" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12L4.575 19.425Z" fill="black" />\r
<path d="M12 12L4.575 19.425" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12L4.575 19.425Z" fill="black" />\r
<path d="M12 12L4.575 19.425" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12H1.5Z" fill="black" />\r
<path d="M12 12H1.5" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12H1.5Z" fill="black" />\r
<path d="M12 12H1.5" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12L4.575 4.575Z" fill="black" />\r
<path d="M12 12L4.575 4.575" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12L4.575 4.575Z" fill="black" />\r
<path d="M12 12L4.575 4.575" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12V1.5Z" fill="black" />\r
<path d="M12 12V1.5" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12V1.5Z" fill="black" />\r
<path d="M12 12V1.5" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<g>\r
<path d="M12 12L19.425 4.575Z" fill="black" />\r
<path d="M12 12L19.425 4.575" stroke-width="3.375" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M12 12L19.425 4.575Z" fill="black" />\r
<path d="M12 12L19.425 4.575" stroke-width="1.5" stroke-linecap="round" stroke="#FFC312" />\r
</g>\r
<path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z" fill="url(#hisun-paint0_linear_0_74)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M9 9.75C9.75 8.75 10.75 8.125 12 7.875" stroke-width="1.125" stroke-linecap="round" stroke="white" />\r
</g>\r
<defs>\r
<linearGradient id="hisun-paint0_linear_0_74" x1="6" y1="6" x2="6" y2="18" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FF9A00" />\r
</linearGradient>\r
<clipPath id="hisun-clip0_0_74">\r
<rect width="24" height="24" fill="white" />\r
</clipPath>\r
</defs>\r
</svg>`,p2=`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">\r
<g>\r
<path d="M3.5 19.25C3.5 16.4652 4.60625 13.7945 6.57538 11.8254C8.54451 9.85625 11.2152 8.75 14 8.75C16.7848 8.75 19.4555 9.85625 21.4246 11.8254C23.3938 13.7945 24.5 16.4652 24.5 19.25H3.5Z" fill="url(#hisunset-paint0_linear_0_4)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M1.75 20.125H26.25ZM6.125 23.625H21.875Z" fill="black" />\r
<path d="M1.75 20.125H26.25M6.125 23.625H21.875" stroke-width="1.75" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hisunset-paint0_linear_0_4" x1="3.5" y1="8.75" x2="3.5" y2="19.25" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFE680" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#E0243B" />\r
</linearGradient>\r
</defs>\r
</svg>`,m2=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">\r
<g>\r
<path d="M2.25 20.25L12 3.75L21.75 20.25H2.25Z" fill="#FF8A3D" stroke-width="1.5" stroke-linejoin="round" stroke="#1B1F3B" />\r
<g>\r
<path d="M12 3.75L16.5 20.25Z" fill="black" />\r
<path d="M12 3.75L16.5 20.25" stroke-width="1.125" stroke="#D2601A" />\r
</g>\r
<path d="M9 20.25L12 12.75L15 20.25H9Z" fill="#1B1F3B" />\r
<g>\r
<path d="M12 3.75L9.75 1.125ZM12 3.75L14.25 1.125Z" fill="black" />\r
<path d="M9.75 1.125L12 3.75L14.25 1.125" stroke-width="1.3125" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
<g>\r
<path d="M0.75 21H23.25Z" fill="black" />\r
<path d="M0.75 21H23.25" stroke-width="1.5" stroke-linecap="round" stroke="#1B1F3B" />\r
</g>\r
</g>\r
</svg>`,g2='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><linearGradient id="gumbrella" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE0FF"/><stop offset=".5" stop-color="#3BA7FF"/><stop offset="1" stop-color="#1F6FD6"/></linearGradient><path d="M32 33 V50 C32 58 44 58 44 50" fill="none" stroke="#1B1F3B" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M32 33 V50 C32 58 44 58 44 50" fill="none" stroke="#FFC312" stroke-width="3.5" stroke-linecap="round"/><path d="M32 6 V10" stroke="#1B1F3B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M6 35 C6 19 17 10 32 10 C47 10 58 19 58 35 Q52 29 45 35 Q39 29 32 35 Q25 29 19 35 Q12 29 6 35 Z" fill="url(#gumbrella)"/><path d="M32 10 C23 15 19 25 19 35 Q25 29 32 35 Q39 29 45 35 C45 25 41 15 32 10 Z" fill="#fff" opacity=".85"/><path d="M6 35 C6 19 17 10 32 10 C47 10 58 19 58 35 Q52 29 45 35 Q39 29 32 35 Q25 29 19 35 Q12 29 6 35 Z" fill="none" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="16" cy="22" rx="4.5" ry="2.2" fill="#fff" opacity=".6" transform="rotate(-45 16 22)"/></svg>',_2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs></defs><path d="M5 17 Q5 13 9 13 H39 Q43 13 43 17 V47 Q43 51 39 51 H9 Q5 51 5 47 Z" fill="#fff" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M43 27 L59 18 V46 L43 37 Z" fill="#fff" stroke="#1B1F3B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /><path d="M19 23 L31 32 L19 41 Z" fill="#8B5CF6" stroke="#1B1F3B" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" /></svg>\r
`,v2=`<svg xmlns="http://www.w3.org/2000/svg" width="68" height="71" viewBox="0 0 68 71" fill="none">\r
<g>\r
<path d="M34 71C51.6731 71 66 56.6731 66 39C66 21.3269 51.6731 7 34 7C16.3269 7 2 21.3269 2 39C2 56.6731 16.3269 71 34 71Z" fill="#1B1F3B" />\r
<path d="M34 66C51.6731 66 66 51.6731 66 34C66 16.3269 51.6731 2 34 2C16.3269 2 2 16.3269 2 34C2 51.6731 16.3269 66 34 66Z" fill="#1689BD" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M34 58C48.9117 58 61 45.9117 61 31C61 16.0883 48.9117 4 34 4C19.0883 4 7 16.0883 7 31C7 45.9117 19.0883 58 34 58Z" fill="url(#hjump-paint0_linear_0_4)" />\r
<path d="M34 26.96C44.6039 26.96 53.2 22.9485 53.2 18C53.2 13.0515 44.6039 9.03998 34 9.03998C23.3961 9.03998 14.8 13.0515 14.8 18C14.8 22.9485 23.3961 26.96 34 26.96Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<path d="M34.1 43.8187V20.6937M24.2719 29.9437L34.1 20.1156L43.9281 29.9437" stroke-width="9.25" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path d="M34.1 43.8187V20.6937M24.2719 29.9437L34.1 20.1156L43.9281 29.9437" stroke-width="5.20312" stroke-linecap="round" stroke-linejoin="round" stroke="white" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hjump-paint0_linear_0_4" x1="7" y1="4" x2="7" y2="58" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#A8E6FF" />\r
<stop offset="0.5" stop-color="#36B8F5" />\r
<stop offset="1" stop-color="#36B8F5" />\r
</linearGradient>\r
</defs>\r
</svg>`,x2=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">\r
<g>\r
<path d="M27 1H13C6.37258 1 1 6.37258 1 13V27C1 33.6274 6.37258 39 13 39H27C33.6274 39 39 33.6274 39 27V13C39 6.37258 33.6274 1 27 1Z" fill="#1B1F3B" fill-opacity="0.55" stroke-width="2" stroke="white" stroke-opacity="0.35" />\r
<path d="M16 11H15C13.8954 11 13 11.8954 13 13V27C13 28.1046 13.8954 29 15 29H16C17.1046 29 18 28.1046 18 27V13C18 11.8954 17.1046 11 16 11Z" fill="white" />\r
<path d="M25 11H24C22.8954 11 22 11.8954 22 13V27C22 28.1046 22.8954 29 24 29H25C26.1046 29 27 28.1046 27 27V13C27 11.8954 26.1046 11 25 11Z" fill="white" />\r
</g>\r
</svg>`,y2=`<svg xmlns="http://www.w3.org/2000/svg" width="56" height="61" viewBox="0 0 56 61" fill="none"><g transform="translate(2 9) scale(1.0)"><path d="M26 52C40.3594 52 52 40.3594 52 26C52 11.6406 40.3594 0 26 0C11.6406 0 0 11.6406 0 26C0 40.3594 11.6406 52 26 52Z" fill="#1B1F3B" />\r
</g><g transform="translate(0 2) scale(1.0)"><path d="M28 54C42.3594 54 54 42.3594 54 28C54 13.6406 42.3594 2 28 2C13.6406 2 2 13.6406 2 28C2 42.3594 13.6406 54 28 54Z" fill="#D98300" stroke-width="4" stroke="#1B1F3B" />\r
</g><g transform="translate(7 6) scale(1.0)"><path d="M21 42C32.598 42 42 32.598 42 21C42 9.40202 32.598 0 21 0C9.40202 0 0 9.40202 0 21C0 32.598 9.40202 42 21 42Z" fill="url(#hrepair-rep_face-paint0_linear_0_9)" />\r
<defs>\r
<linearGradient id="hrepair-rep_face-paint0_linear_0_9" x1="0" y1="0" x2="0" y2="42" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF1A6" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FFC312" />\r
</linearGradient>\r
</defs>\r
</g><g transform="translate(12.4 9.72) scale(1.0)"><path d="M15.6 14.56C24.2156 14.56 31.2 11.3006 31.2 7.28C31.2 3.25937 24.2156 0 15.6 0C6.98436 0 0 3.25937 0 7.28C0 11.3006 6.98436 14.56 15.6 14.56Z" fill="white" fill-opacity="0.45" />\r
</g><g transform="translate(13.1 12.1) scale(1.0)">\r
<defs>\r
<linearGradient id="hrepair-ih-wood" x1="12.6" y1="0" x2="17.4" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F0C38C" /><stop offset="1" stop-color="#9A6532" /></linearGradient>\r
<linearGradient id="hrepair-ih-steel" x1="0" y1="3" x2="0" y2="11.6" gradientUnits="userSpaceOnUse"><stop stop-color="white" /><stop offset="0.5" stop-color="#D3E2F7" /><stop offset="1" stop-color="#8FA6C9" /></linearGradient>\r
</defs>\r
<rect x="12.6" y="9.4" width="4.8" height="19" rx="2.4" fill="url(#hrepair-ih-wood)" stroke="#1B1F3B" stroke-width="1.875" />\r
<path d="M13.5 21.6H16.5M13.5 24.2H16.5" stroke="#7A4A22" stroke-width="1.2" stroke-linecap="round" />\r
<rect x="3.4" y="3.2" width="23.2" height="8.4" rx="2.2" fill="url(#hrepair-ih-steel)" stroke="#1B1F3B" stroke-width="1.875" stroke-linejoin="round" />\r
<rect x="11.9" y="2.1" width="6.2" height="10.6" rx="1.5" fill="#9DB0CF" stroke="#1B1F3B" stroke-width="1.6" />\r
<path d="M6.2 5.6H10M20 5.6H23.8" stroke="white" stroke-width="1.4" stroke-linecap="round" />\r
</g></svg>`,M2=`<svg xmlns="http://www.w3.org/2000/svg" width="86" height="86" viewBox="0 0 86 86" fill="none">\r
<g>\r
<path d="M82 43C82 64.5391 64.5391 82 43 82C21.4609 82 4 64.5391 4 43C4 21.4609 21.4609 4 43 4C64.5391 4 82 21.4609 82 43Z" stroke-width="8" stroke="#1B1F3B" stroke-opacity="0.55" />\r
<circle class="m-charge" cx="43" cy="43" r="39" pathLength="100" stroke="#FFE14D" stroke-width="5" stroke-linecap="round" fill="none" transform="rotate(-90 43 43)" stroke-dasharray="100" stroke-dashoffset="70" /><path d="M43 80C60.6731 80 75 65.6731 75 48C75 30.3269 60.6731 16 43 16C25.3269 16 11 30.3269 11 48C11 65.6731 25.3269 80 43 80Z" fill="#1B1F3B" />\r
<path d="M43 75C60.6731 75 75 60.6731 75 43C75 25.3269 60.6731 11 43 11C25.3269 11 11 25.3269 11 43C11 60.6731 25.3269 75 43 75Z" fill="#D2601A" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M43 67C57.9117 67 70 54.9117 70 40C70 25.0883 57.9117 13 43 13C28.0883 13 16 25.0883 16 40C16 54.9117 28.0883 67 43 67Z" fill="url(#hturbo-paint0_linear_0_4)" />\r
<path d="M43 35.96C53.6039 35.96 62.2 31.9485 62.2 27C62.2 22.0515 53.6039 18.04 43 18.04C32.3961 18.04 23.8 22.0515 23.8 27C23.8 31.9485 32.3961 35.96 43 35.96Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<rect x="25" y="20" width="30" height="20" rx="5" fill="#E8463A" stroke="#1B1F3B" stroke-width="2.4"/>\r
<rect x="29" y="23" width="12" height="4" rx="2" fill="white" fill-opacity="0.55"/>\r
<rect x="47" y="25" width="12" height="6" rx="2" fill="#3A3F5C" stroke="#1B1F3B" stroke-width="2"/>\r
<rect x="36" y="40" width="7" height="17" fill="#3A3F5C" stroke="#1B1F3B" stroke-width="2.2"/>\r
<path d="M30 57h20" stroke="#1B1F3B" stroke-width="3" stroke-linecap="round"/>\r
<ellipse cx="33" cy="62" rx="3.2" ry="6" fill="#FFD54A" stroke="#1B1F3B" stroke-width="2"/>\r
<ellipse cx="47" cy="62" rx="3.2" ry="6" fill="#FFD54A" stroke="#1B1F3B" stroke-width="2"/>\r
<circle cx="40" cy="62" r="3" fill="#FFD54A" stroke="#1B1F3B" stroke-width="2"/>\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hturbo-paint0_linear_0_4" x1="16" y1="13" x2="16" y2="67" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC59A" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#FF8A3D" />\r
</linearGradient>\r
<linearGradient id="hturbo-paint1_linear_0_4" x1="31.5375" y1="23.9125" x2="31.5375" y2="56.2875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF07A" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FF8A00" />\r
</linearGradient>\r
</defs>\r
</svg>`,S2=`<svg xmlns="http://www.w3.org/2000/svg" width="86" height="86" viewBox="0 0 86 86" fill="none">\r
<g>\r
<path d="M82 43C82 64.5391 64.5391 82 43 82C21.4609 82 4 64.5391 4 43C4 21.4609 21.4609 4 43 4C64.5391 4 82 21.4609 82 43Z" stroke-width="8" stroke="#1B1F3B" stroke-opacity="0.55" />\r
<circle class="m-charge" cx="43" cy="43" r="39" pathLength="100" stroke="#FFE14D" stroke-width="5" stroke-linecap="round" fill="none" transform="rotate(-90 43 43)" stroke-dasharray="100" stroke-dashoffset="70" /><path d="M43 80C60.6731 80 75 65.6731 75 48C75 30.3269 60.6731 16 43 16C25.3269 16 11 30.3269 11 48C11 65.6731 25.3269 80 43 80Z" fill="#1B1F3B" />\r
<path d="M43 75C60.6731 75 75 60.6731 75 43C75 25.3269 60.6731 11 43 11C25.3269 11 11 25.3269 11 43C11 60.6731 25.3269 75 43 75Z" fill="#D2601A" stroke-width="4" stroke="#1B1F3B" />\r
<path d="M43 67C57.9117 67 70 54.9117 70 40C70 25.0883 57.9117 13 43 13C28.0883 13 16 25.0883 16 40C16 54.9117 28.0883 67 43 67Z" fill="url(#hturbo-paint0_linear_0_4)" />\r
<path d="M43 35.96C53.6039 35.96 62.2 31.9485 62.2 27C62.2 22.0515 53.6039 18.04 43 18.04C32.3961 18.04 23.8 22.0515 23.8 27C23.8 31.9485 32.3961 35.96 43 35.96Z" fill="white" fill-opacity="0.45" />\r
<g>\r
<path d="M45.9906 23.9125L31.5375 42.9906H40.7875L37.8969 56.2875L55.2406 35.475H45.4125L48.8813 23.9125H45.9906Z" fill="url(#hturbo-paint1_linear_0_4)" stroke-width="2.3125" stroke-linecap="round" stroke-linejoin="round" stroke="#1B1F3B" />\r
<path opacity="0.6" d="M43.1327 31.0036C44.5796 30.3289 45.479 29.1955 45.1417 28.4721C44.8043 27.7487 43.3579 27.7091 41.9111 28.3838C40.4642 29.0585 39.5647 30.1919 39.9021 30.9154C40.2394 31.6388 41.6858 31.6783 43.1327 31.0036Z" fill="white" />\r
</g>\r
</g>\r
<defs>\r
<linearGradient id="hturbo-paint0_linear_0_4" x1="16" y1="13" x2="16" y2="67" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFC59A" />\r
<stop offset="0.5" stop-color="#FF8A3D" />\r
<stop offset="1" stop-color="#FF8A3D" />\r
</linearGradient>\r
<linearGradient id="hturbo-paint1_linear_0_4" x1="31.5375" y1="23.9125" x2="31.5375" y2="56.2875" gradientUnits="userSpaceOnUse">\r
<stop stop-color="#FFF07A" />\r
<stop offset="0.5" stop-color="#FFC312" />\r
<stop offset="1" stop-color="#FF8A00" />\r
</linearGradient>\r
</defs>\r
</svg>`,w2=[" — "," – "," - ","! ","? ",". ",": ",", "];function b2(r,t=24){if(r=String(r).trim(),r.length<=t)return[r,""];for(const i of w2){const s=r.indexOf(i);if(s>0&&s<=t+6&&r.length-s-i.length>1){const o=/[!?]/.test(i[0])?i[0]:"";return[r.slice(0,s)+o,E2(r.slice(s+i.length))]}}const e=r.split(" ");let n="";for(;e.length&&(n+" "+e[0]).trim().length<=t;)n=(n+" "+e.shift()).trim();return n?[n,e.join(" ")]:[r,""]}const E2=r=>r.charAt(0).toUpperCase()+r.slice(1);class C2{constructor(t,{art:e=()=>"",tr:n=i=>i}={}){this.art=e,this.tr=n;const i=document.createElement("div");i.className="m-pushz",i.innerHTML='<div class="m-push" role="status"><i class="m-push-ico"></i><div class="m-push-txt"><b></b><small></small></div><em class="m-push-rw" hidden></em></div>',t.append(i),this.zone=i,this.el=i.firstChild,this.q=[],this.cur=null,this.t=0,this.outT=0,this.tipItem=null,this.hold=!1,this.quiet=!1;let s=null;this.el.addEventListener("pointerdown",o=>{o.stopPropagation(),s=o.clientY}),this.el.addEventListener("pointermove",o=>{s!=null&&o.clientY-s>14&&(s=null,this.out())}),this.el.addEventListener("pointerup",o=>{s!=null&&(s=null,this.out())})}say(t,{icon:e,kind:n="info",sec:i=2.5,reward:s}={}){const[o,a]=b2(this.tr(t));this.add({title:o,sub:a,icon:e,kind:n,sec:i,reward:s,raw:!0})}add(t){if(t={kind:"info",...t},t.raw||(t.title=this.tr(t.title),t.sub=t.sub?this.tr(t.sub):""),t.sec??=t.kind==="danger"?4:2.5,t.key=t.title+"|"+(t.sub||""),this.cur?.key===t.key){this.t=Math.max(this.t,t.sec);return}if(!this.q.some(e=>e.key===t.key)){if(t.kind==="danger"){let e=0;for(;e<this.q.length&&this.q[e].kind==="danger";)e++;this.q.splice(e,0,t)}else for(this.q.push(t);this.q.filter(e=>e.kind!=="danger").length>3;)this.q.splice(this.q.findIndex(e=>e.kind!=="danger"),1);this.cur&&(this.cur.tip||t.kind==="danger"&&this.cur.kind!=="danger")?this.out():!this.cur&&this.outT<=0&&this.next()}}tip(t){const e=t?t.icon+t.text:"";this._tipK!==e&&(this._tipK=e,this.tipItem=t?{title:t.text,sub:t.sub||"",icon:t.icon,kind:"hint",sec:1/0,tip:!0,key:"tip|"+e}:null,this.cur?.tip?t&&!this.quiet?this.show(this.tipItem):this.out():!this.cur&&this.outT<=0&&this.next())}pick(){const t=this.q.findIndex(e=>!(this.hold&&e.wait)&&!(this.quiet&&e.kind!=="danger"));return t<0?null:this.q.splice(t,1)[0]}next(){const t=this.pick()||(this.quiet?null:this.tipItem);if(!t){this.cur=null,this.el.classList.remove("in","out");return}this.show(t)}show(t){const e=this.el;this.cur=t,this.t=t.sec,e.dataset.k=t.kind;const n=e.querySelector(".m-push-ico");/^i-|^act-/.test(t.icon||"")?n.innerHTML=this.art(t.icon):n.textContent=t.icon||"",n.hidden=!t.icon,e.querySelector("b").textContent=t.title;const i=e.querySelector("small");i.textContent=t.sub||"",i.hidden=!t.sub;const s=e.querySelector(".m-push-rw");s.hidden=!t.reward,t.reward&&(s.textContent=`+${t.reward}`),e.classList.remove("in","out"),e.offsetWidth,e.classList.add("in")}clear(){this.q=this.q.filter(t=>t.kind==="danger"),this.cur&&!this.cur.tip&&this.cur.kind!=="danger"&&this.out()}out(){this.cur&&(this.cur=null,this.t=0,this.el.classList.add("out"),this.el.classList.remove("in"),this.outT=.3)}update(t){this.cur?this.cur.tip&&this.q.some(e=>!(this.hold&&e.wait))?this.out():this.t!==1/0&&(this.t-=t,this.t<=0&&this.out()):this.outT>0?(this.outT-=t,this.outT<=0&&this.next()):(this.q.length||this.tipItem)&&this.next()}drop(t){this.q=this.q.filter(e=>!t(e)),this.cur&&t(this.cur)&&this.out()}clear(){this.q.length=0,this.tipItem=null,this._tipK="",this.out()}}const A2={camp:"i-tent",lh:"i-lighthouse",cp:"i-flame"},Yi=.35,yo=2.4,_c=.4;class T2{constructor(t,{art:e,push:n,sfx:i,overlap:s=()=>!1}){this.art=e,this.push=n,this.sfx=i,this.overlap=s,this.q=[],this.cur=null,this.t=0;const o=document.createElement("div");o.className="m-zone",o.hidden=!0,o.setAttribute("aria-live","polite"),o.innerHTML='<i class="m-zone-ico"></i><div class="m-zone-band"><small></small><b></b><span class="m-zone-dots"></span></div>',t.append(o),this.el=o}show(t){const e=t.kind+t.label+t.name;this.cur?.k===e||this.q.some(n=>n.k===e)||this.q.push({...t,k:e})}clear(){this.q.length=0,this.cur=null,this.el.hidden=!0,this.push&&(this.push.quiet=!1)}busy(){const t=this.push?.cur;return!!(t&&!t.tip)}update(t){if(!this.cur){if(!this.q.length||this.busy())return;this.start(this.q.shift())}this.t+=t;const e=this.el,n=this.t;if(n>=Yi+yo+_c){this.cur=null,e.hidden=!0,this.push&&(this.push.quiet=!1);return}let i=0,s=1,o=1;if(n<Yi){const a=n/Yi,c=1-Math.pow(1-a,3);i=-40*(1-c),s=.9+.1*c+Math.sin(a*Math.PI)*.04,o=Math.min(1,a*2)}else if(n>Yi+yo){const a=(n-Yi-yo)/_c;i=-30*a,o=1-a}e.style.transform=`translate(-50%,${i.toFixed(1)}px) scale(${s.toFixed(3)})`,e.style.opacity=o.toFixed(3)}start(t){this.cur=t,this.t=0;const e=this.el;e.dataset.kind=t.kind,e.querySelector(".m-zone-ico").innerHTML=this.art(A2[t.kind]??"i-tent"),e.querySelector("small").textContent=t.label||"",e.querySelector("b").textContent=t.name||"";const n=e.querySelector(".m-zone-dots");if(n.hidden=!t.dots,t.dots){const[s,o]=t.dots;n.innerHTML=Array.from({length:o},(a,c)=>`<i${c<s?' class="on"':""}></i>`).join("")}e.hidden=!1,e.style.opacity="0",this.sfx?.ding?.();const i=this.push;i&&this.overlap()&&(i.quiet=!0,i.cur?.tip&&i.out())}}const vc=(r,t,e)=>r.replace(/<svg([^>]*)>/,(n,i)=>`<svg${i.replace(/\s(width|height|x|y)="[^"]*"/g,"")} x="${(+t).toFixed(2)}" y="${(+e).toFixed(2)}" width="22" height="22">`),Tn=[{id:null,icon:"i-hand",name:"Пустые руки"},{id:"axe",icon:"i-axe",name:"Топор"},{id:"rod",icon:"i-rod",name:"Удочка"},{id:"paddle",icon:"i-paddle",name:"Весло"},{id:"log",icon:"i-log",name:"Бревно",inv:"wood"},{id:"food",icon:"i-food",name:"Жареная рыба",inv:"cooked"},{id:"fish",icon:"i-fish",name:"Рыба",inv:"fish"},{id:"dried",icon:"i-dried",name:"Сушёная рыба",inv:"dried"}],R2=new Set(["food","dried","fish"]),F2=Tn.length,$e=360/F2,tn=100,Mi=36,mn=9,ys=r=>(r-90)*Math.PI/180,Qi=(r,t)=>[r*Math.cos(ys(t)),r*Math.sin(ys(t))];function L2(r,t,e,n){const[s,o]=Qi(t,e+1.1/t*40),[a,c]=Qi(t,n-1.1/t*40),[l,h]=Qi(r,n-1.1/r*40),[d,u]=Qi(r,e+1.1/r*40);return`M${s.toFixed(2)} ${o.toFixed(2)}A${t} ${t} 0 0 1 ${a.toFixed(2)} ${c.toFixed(2)}L${l.toFixed(2)} ${h.toFixed(2)}A${r} ${r} 0 0 0 ${d.toFixed(2)} ${u.toFixed(2)}Z`}class P2{constructor(t,{art:e,tr:n,touch:i}){this.art=e,this.tr=n,this.touch=i,this.open=!1,this.hover=-1,this.state=null;const s=document.createElement("div");s.className="m-wheel",s.hidden=!0;const o=Tn.map((a,c)=>{const l=c*$e-$e/2,h=l+$e,[d,u]=Qi((Mi+tn)/2+2,c*$e);return`<g class="w-slot" data-i="${c}" style="--dx:${(Math.cos(ys(c*$e))*mn).toFixed(2)}px;--dy:${(Math.sin(ys(c*$e))*mn).toFixed(2)}px">
        <path class="w-bg" d="${L2(Mi+3,tn,l,h)}"/>
        <circle class="w-disc" cx="${d.toFixed(2)}" cy="${u.toFixed(2)}" r="15"/>
        <g class="w-ico" data-x="${(d-11).toFixed(2)}" data-y="${(u-11).toFixed(2)}">${vc(e(a.icon),d-11,u-11)}</g>
        <text class="w-n" x="${(d+12).toFixed(2)}" y="${(u+17).toFixed(2)}"></text>
        <g class="w-tick" transform="translate(${(d-11).toFixed(2)} ${(u-13).toFixed(2)})"><circle r="5.2"/><path d="M-2.6 0l1.8 1.9 3.4-3.6"/></g></g>`}).join("");s.innerHTML=`<div class="w-chip"><span></span></div>
      <div class="m-coins w-coins"><span class="m-coin-disc">${e("i-coin")}</span><b>0</b></div>
      <div class="w-box"><svg class="w-svg" viewBox="-${tn+mn+6} -${tn+mn+6} ${2*(tn+mn+6)} ${2*(tn+mn+6)}"><circle class="w-under" r="${tn+1}"/><circle class="w-mid" r="${Mi}"/>${o}
        <!-- п.54: the hub is drawn under the slots — it covered the «×0» count of the slot by it --><path class="w-arrow" d="M0 0l-4-7h8z"/></svg>
        <div class="w-centre"><i class="w-held"></i></div></div>
      <div class="w-hint"></div>`,t.append(s),this.el=s,this.svg=s.querySelector(".w-svg"),this.slots=[...s.querySelectorAll(".w-slot")]}show(t,e){this.state=t,this.how=e,this.open=!0,this.hover=-1,this.moved=!1;const n=this.el;n.hidden=!1,n.dataset.how=e,n.classList.remove("in"),n.offsetWidth,n.classList.add("in"),n.querySelector(".w-coins b").textContent=t.coins|0;const i=this.tr;n.querySelector(".w-chip span").textContent=`${i("Замедление")} ×0.25`,n.querySelector(".w-hint").innerHTML=e==="touch"?`<b>${i("Тапни по предмету — в руки")}</b><small>${i("Тап в центр или мимо — закрыть")}</small>`:e==="toggle"?`<i class="w-mouse"></i><span>${i("клик — в руки")}</span><span>·</span><kbd class="wide">Esc</kbd><span>${i("закрыть")}</span>`:e==="hold"?`<span>${i("Держи")}</span><kbd>F</kbd><span>·</span><i class="w-mouse"></i><span>${i("клик — в руки")}</span>`:`<span>${i("Держи")}</span><kbd>Q</kbd><span>·</span><i class="w-mouse"></i><span>${i("наведи · отпусти — в руки")}</span>`;const s=this.current();this.slots.forEach((o,a)=>{const c=Tn[a],l=this.count(c);o.classList.toggle("off",!this.can(c)),o.classList.toggle("cur",a===s),o.classList.remove("hot"),o.classList.toggle("want",!!t.want&&c.id===t.want&&a!==s&&this.can(c));{const h=c.inv&&t.caps?.[c.inv];o.querySelector(".w-n").textContent=l!=null?h?`${l}/${h}`:`×${l}`:"",o.classList.toggle("full",!!h&&l>=h)}if(c.id==="axe"){const h=t.hammer,d=o.querySelector(".w-ico");d.innerHTML=vc(this.art(h?"i-hammer":"i-axe"),+d.dataset.x,+d.dataset.y)}}),this.setHover(-1)}hide(){this.open=!1,this.el.hidden=!0,this.state=null}count(t){return t.inv?this.state.inv[t.inv]|0:null}current(){const t=this.state;if(t.raft&&t.hand==="hammer")return 1;if(t.sailing)return 3;const e=t.hand;return e==null?0:e==="hammer"?1:Tn.findIndex(i=>i.id===e)}can(t){const e=this.state;return e.raft&&t.id==="axe"?!0:(t.id==="axe"||t.id==="rod")&&e.tools?.[t.id]===!1?!1:t.id==="paddle"?!!e.sailing||!!e.raft&&e.hand==="hammer":e.sailing?R2.has(t.id)&&this.count(t)>0:t.inv?this.count(t)>0:!0}at(t,e){const n=this.svg.getBoundingClientRect(),i=n.width/(2*(tn+mn+6)),s=(t-n.left-n.width/2)/i,o=(e-n.top-n.height/2)/i,a=Math.hypot(s,o);if(a<Mi)return{i:-1,off:!1};if(a>tn+mn+4)return{i:-1,off:!0,far:a};let c=Math.atan2(o,s)*180/Math.PI+90;return c=(c+360+$e/2)%360,{i:Math.floor(c/$e),off:!1}}aim(t,e){const n=this.svg.getBoundingClientRect(),i=n.width/(2*(tn+mn+6)),s=(t-n.left-n.width/2)/i,o=(e-n.top-n.height/2)/i;if(Math.hypot(s,o)<Mi)return-1;let a=Math.atan2(o,s)*180/Math.PI+90;return a=(a+360+$e/2)%360,Math.floor(a/$e)}setHover(t){t>=0&&!this.can(Tn[t])&&(t=-1),t!==this.hover&&(this.hover=t,this.slots.forEach((l,h)=>l.classList.toggle("hot",h===t)),t>=0&&this.onTick?.());const e=this.el.querySelector(".w-centre"),n=t>=0?Tn[t]:Tn[this.current()]??null,i=this.tr,s=n?this.count(n):null,o=n&&n.id?n.id==="axe"&&this.state.hammer?"i-hammer":n.icon:"",a=e.querySelector(".w-held");a._ic!==o&&(a._ic=o,a.innerHTML=o?this.art(o):""),e.title=n?i(n.id==="axe"&&this.state.hammer?"Молоток":n.name)+(s!=null&&t>=0?` ×${s}`:""):"",e.classList.toggle("dim",t<0);const c=this.el.querySelector(".w-arrow");c.style.display=t>=0?"":"none",t>=0&&c.setAttribute("transform",`rotate(${t*$e}) translate(0 ${-Mi+1})`)}picked(){if(this.hover<0)return;const t=Tn[this.hover];return t.id==="axe"&&this.state.hammer?"hammer":t.id}}const I2=Object.assign({"./hud-art/act-board.svg":xg,"./hud-art/act-build.svg":yg,"./hud-art/act-cast.svg":Mg,"./hud-art/act-chop.svg":Sg,"./hud-art/act-cook.svg":wg,"./hud-art/act-eat.svg":bg,"./hud-art/act-feed.svg":Eg,"./hud-art/act-hand.svg":Cg,"./hud-art/act-light.svg":Ag,"./hud-art/act-open.svg":Tg,"./hud-art/act-pull.svg":Rg,"./hud-art/act-read.svg":Fg,"./hud-art/act-repair.svg":Lg,"./hud-art/act-row.svg":Pg,"./hud-art/act-sail.svg":Ig,"./hud-art/act-take.svg":kg,"./hud-art/act-talk.svg":Dg,"./hud-art/act-trade.svg":Bg,"./hud-art/backpack.svg":Ug,"./hud-art/i-armor.svg":Ng,"./hud-art/i-axe.svg":Og,"./hud-art/i-bot.svg":Ph,"./hud-art/i-clock.svg":Hg,"./hud-art/i-coin.svg":zg,"./hud-art/i-cook.svg":Vg,"./hud-art/i-dried.svg":Gg,"./hud-art/i-fish.svg":Wg,"./hud-art/i-flame.svg":Xg,"./hud-art/i-food.svg":Zg,"./hud-art/i-fork.svg":qg,"./hud-art/i-gear.svg":$g,"./hud-art/i-ghost.svg":jg,"./hud-art/i-hammer.svg":Yg,"./hud-art/i-hand.svg":Jg,"./hud-art/i-heart.svg":Kg,"./hud-art/i-lantern.svg":Qg,"./hud-art/i-lighthouse.svg":t2,"./hud-art/i-locate.svg":e2,"./hud-art/i-lock.svg":n2,"./hud-art/i-log.svg":i2,"./hud-art/i-moon.svg":r2,"./hud-art/i-mouse.svg":s2,"./hud-art/i-paddle.svg":o2,"./hud-art/i-person.svg":a2,"./hud-art/i-raft.svg":l2,"./hud-art/i-rod.svg":c2,"./hud-art/i-rudder.svg":h2,"./hud-art/i-sail.svg":d2,"./hud-art/i-sparkle.svg":u2,"./hud-art/i-sun.svg":f2,"./hud-art/i-sunset.svg":p2,"./hud-art/i-tent.svg":m2,"./hud-art/i-umbrella.svg":g2,"./hud-art/i-video.svg":_2,"./hud-art/jump.svg":v2,"./hud-art/pause.svg":x2,"./hud-art/repair.svg":y2,"./hud-art/turbo-motor.svg":M2,"./hud-art/turbo.svg":S2});let k2=0;const le=r=>{const t=I2[`./hud-art/${r}.svg`]??"",e=++k2;return t.replace(/id="([^"]+)"/g,`id="$1-${e}"`).replace(/url\(#([^)]+)\)/g,`url(#$1-${e})`)},D2={Поговорить:"Говорить",Торговать:"Говорить","Взять рыбу":"Взять","Читать записку":"Читать","Подбросить дрова":"В костёр","Жарить рыбу":"Жарить",Ловить:"Рыбачить","На плот":"Залезть","Открыть сундук":"Открыть",Торговать:"Торговец"},B2={"Встать за руль":"i-rudder","Отпустить руль":"i-rudder","Заправить фонарь":"i-lantern",Рубить:"act-chop","Подбросить дрова":"act-feed","Жарить рыбу":"act-cook",Поговорить:"act-talk",Торговать:"act-trade",Съесть:"act-eat","Открыть сундук":"act-open","Читать записку":"act-read","Взять рыбу":"act-take",Рыбачить:"act-cast",Ловить:"act-cast","Тяни!":"act-pull",Грести:"act-row",Чинить:"act-build",Отчалить:"act-sail",Строить:"act-build","На плот":"act-board",Залезть:"act-board","Зажечь маяк":"act-light",Подобрать:"act-hand","Взять дрова":"i-log","Нужен топор":"act-chop","Нужен молоток":"act-build","Нужно весло":"act-board"},U2={"Подбросить дрова":"log","Жарить рыбу":"fish"},N2={axe:"Топор",rod:"Удочка",log:"Бревно",fish:"Рыба",food:"Жареная рыба",dried:"Сушёная рыба",hammer:"Молоток"},rs={axe:"i-axe",rod:"i-rod",paddle:"i-paddle",log:"i-log",fish:"i-fish",food:"i-food",dried:"i-dried",hammer:"i-hammer",torch:"i-flame"},bh={day:["#7FD3FF","#2F8FE0","#FFE14D","i-sun"],dusk:["#FFD08A","#FF7A3D","#FF8A3D","i-sunset"],night:["#3E5AA8","#22336E","#9FB4FF","i-moon"],lh:["#A8E6FF","#36B8F5","#7FD3FF","i-lighthouse"],fire:["#FFE1B5","#FF8A3D","#FF8A3D","i-flame"],camp:["#FFE1B5","#FF8A3D","#FF8A3D","i-tent"],lamp:["#FFF3B0","#E0A400","#FFD23F","i-lantern"]},O2={log:"Брёвен нет — сруби дерево",fish:"Рыбы нет — порыбачь у воды",food:"Жареной рыбы нет — пожарь у костра",dried:"Сушёной рыбы нет"},Mo=r=>(r=Math.max(0,Math.ceil(r)),`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`),xc=()=>Lh()==="ru"?"км":"mi";function ss(r){return`<div class="m-chip ${r}"><div class="m-ring"><svg viewBox="0 0 46 46" aria-hidden="true">
      <circle cx="23" cy="23" r="23" fill="#1B1F3B"/><circle cx="23" cy="22.5" r="21" fill="#262B52" stroke="#1B1F3B" stroke-width="3"/>
      <circle cx="23" cy="23" r="17.5" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="5"/>
      <circle class="m-arc" cx="23" cy="23" r="17.5" fill="none" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 23 23)"/>
      <circle class="m-in" cx="23" cy="23" r="13"/></svg><i class="m-ico"></i></div>
    <div class="m-pill"><b></b><small></small><i class="m-hbar"><s></s></i></div></div>`}typeof location<"u"&&new URLSearchParams(location.search).get("vit")==="col"&&document.body.classList.add("vit-col");function yc(r,t){return`<div role="img" class="m-vital ${r}" aria-label="${me(r==="m-hunger"?"Голод":"Здоровье")}"><svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="22" fill="#1B1F3B"/><circle cx="22" cy="22" r="17" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="5"/>
      <circle class="m-arc" cx="22" cy="22" r="17" fill="none" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0" transform="rotate(-90 22 22)"/>
      <circle class="m-in" cx="22" cy="22" r="12.5"/></svg><i>${le(t)}</i><b></b><span class="m-hbar"><s></s></span></div>`}class hv{constructor(t,e){{const o=document.body.classList;o.add("m-on"),o.toggle("m-land",innerWidth>innerHeight),o.toggle("m-pc",!e.touch)}this.hud=t,this.input=e;const n=document.createElement("div");n.className="m-hud",this.root=n,addEventListener("resize",()=>{document.body.classList.toggle("m-land",innerWidth>innerHeight),this.pcZoom()}),n.innerHTML=H2()+`
      <div class="m-chips">${ss("m-lh")}${ss("m-clock")}${ss("m-third")}${ss("m-lamp")}
        <div class="m-vitals">${yc("m-hunger","i-fork")}${yc("m-health","i-heart")}</div>
        <div class="m-goal" hidden><i class="m-gico"></i><b></b></div></div>
      <div class="m-coins"><span class="m-coin-disc">${le("i-coin")}</span><b>0</b><em hidden></em></div>
      <button type="button" class="m-pause" aria-label="${me("Пауза")}">${le("pause")}<kbd class="m-key">Esc</kbd></button>
      <div class="m-glow m-bag-glow" hidden></div>
      <div class="m-itemhint" hidden><span></span><b class="m-ih-t"></b><i></i><kbd class="m-key">E</kbd></div>
      <button type="button" class="m-bag" aria-label="${me("Рюкзак")}">${le("backpack")}<span class="m-held" hidden></span><kbd class="m-key">F</kbd></button> <!-- п.92: F = the wheel (B opens it too) -->
      <div class="m-inv" hidden><i class="m-tail"></i><div class="m-slots"></div><div class="m-inv-coins">${le("i-coin")}<b>0</b></div><button type="button" class="m-inv-x" aria-label="${me("Закрыть")}"><i>✕</i></button></div>
      <div class="m-point" hidden>👉</div>
      <button type="button" class="m-fix" hidden><i class="m-fix-ico"></i><span class="m-fix-txt"><b></b><small></small></span><kbd class="m-key"></kbd><span class="m-fix-tap">${le("i-hand")}</span></button>
      <div class="m-hit" hidden><div class="m-hit-frame"></div><div class="m-hit-row"><span class="m-hit-disc"></span>
        <div class="m-hit-bar"><i class="m-hit-fill"></i><i class="m-hit-lost"></i><b></b></div></div></div>
      <div class="m-glow m-act-glow" hidden></div>
      <div class="m-word" hidden><b></b><i></i></div>
      <div class="m-keyhint" hidden><span class="m-kh-ico"></span><i class="m-kh-mouse"><svg viewBox="0 0 24 32" width="22" height="30"><rect x="2" y="2" width="20" height="28" rx="10" fill="#fff" stroke="#1B1F3B" stroke-width="2.5"/><path d="M12 2v11H2.5A10 10 0 0 1 12 2z" fill="#FFC531" stroke="#1B1F3B" stroke-width="2"/><path d="M12 3v10" stroke="#1B1F3B" stroke-width="2"/></svg></i><span class="m-kh-or">/</span><kbd>E</kbd><b></b></div> <!-- п.87: PC — rowing / fishing hint at the bottom centre instead of the corner button -->
      <button type="button" class="m-act ctx-off" aria-label=""><span></span><em hidden></em><kbd class="m-key">E</kbd></button>
      <button type="button" class="m-jump">${le("jump")}<kbd class="m-key m-key-wide"></kbd></button>
      <button type="button" class="m-turbo ctx-off">${le("turbo")}<kbd class="m-key">T</kbd><i class="m-rud">${le("i-rudder")}</i></button>
      <div class="m-steer ctx-off" aria-hidden="true"><span class="m-st-l">‹</span><i class="m-st-ico"></i><span class="m-st-r">›</span></div>`,t.root.append(n);const i=o=>n.querySelector(o);this.el={clock:i(".m-clock"),lh:i(".m-lh"),third:i(".m-third"),lamp:i(".m-lamp"),goal:i(".m-goal"),bag:i(".m-bag"),held:i(".m-held"),inv:i(".m-inv"),slots:i(".m-slots"),bagGlow:i(".m-bag-glow"),itemHint:i(".m-itemhint"),hit:i(".m-hit"),fix:i(".m-fix"),act:i(".m-act"),actGlow:i(".m-act-glow"),word:i(".m-word"),keyhint:i(".m-keyhint"),jump:i(".m-jump"),turbo:i(".m-turbo"),point:i(".m-point"),coins:i(".m-coins"),hunger:i(".m-hunger"),health:i(".m-health"),invCoins:i(".m-inv-coins b")},n.append(i(".m-vitals")),this.push=new C2(n,{art:le,tr:me}),this.zone=new T2(n,{art:le,push:this.push,sfx:{ding:()=>this.sfx?.ding?.()},overlap:()=>!document.body.classList.contains("m-land")}),i(".m-hit-disc").innerHTML=le("i-raft");const s=(o,a)=>o.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),a(c)});s(i(".m-pause"),()=>e.press("pause")),s(this.el.jump,()=>e.press("jump")),s(this.el.fix,()=>e.press(this.el.fix.dataset.step==="1"?"actionAll":"action")),s(this.el.act,o=>{e.press("action"),e.actHold=o.pointerId}),s(this.el.keyhint,o=>{e.press("action"),e.actHold=o.pointerId});for(const o of["pointerup","pointercancel"])addEventListener(o,a=>{a.pointerId===e.actHold&&(e.actHold=null),a.pointerId===e.turboHold&&(this.steerAt!=null&&!this.slid&&t.onTurboTap?.(),e.turboHold=null,e.motorSteer=0,this.steerAt=null,this.el.turbo.style.setProperty("--sk","0"))},!0);s(this.el.turbo,o=>{e.turboHold=o.pointerId,t.onTurbo?.(),this.steerAt=null,this.slid=!1});{const o=this.root.querySelector(".m-steer");this.el.steer=o,o.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),e.steerHold=a.pointerId,this.stAt=a.clientX},!0),addEventListener("pointermove",a=>{if(a.pointerId!==e.steerHold)return;const c=Math.max(-1,Math.min(1,(a.clientX-this.stAt)/55));e.motorSteer=c,o.style.setProperty("--sk",c.toFixed(2))},!0);for(const a of["pointerup","pointercancel"])addEventListener(a,c=>{c.pointerId===e.steerHold&&(e.steerHold=null,e.motorSteer=0,o.style.setProperty("--sk","0"))},!0)}addEventListener("pointermove",o=>{if(o.pointerId!==e.turboHold||this.steerAt==null)return;const a=Math.max(-1,Math.min(1,(o.clientX-this.steerAt)/55));e.motorSteer=a,Math.abs(a)>.15&&(this.slid=!0),this.el.turbo.style.setProperty("--sk",a.toFixed(2))},!0),this.wheel=new P2(t.root,{art:le,tr:me}),this.wheel.onTick=()=>this.sfx?.wheelTick?.(),this.el.bag.addEventListener("pointerdown",o=>{if(o.preventDefault(),o.stopPropagation(),!this.wheel.open){if(!this.el.inv.hidden){this.openInv(!1);return}this.bagHold={id:o.pointerId,wheel:!0},this.openWheel(this.input.touch?"touch":"toggle")}}),addEventListener("pointerup",o=>{const a=this.bagHold;if(!(!a||a.id!==o.pointerId)&&(this.bagHold=null,clearTimeout(a.timer),this.el.bag.classList.remove("holding"),this.wheel.open)){const c=this.wheel.at(o.clientX,o.clientY);c.i>=0&&(this.wheel.setHover(c.i),this.wheel.picked()!==void 0&&this.closeWheel(!0))}},!0),addEventListener("pointercancel",o=>{const a=this.bagHold;a&&a.id===o.pointerId&&(this.bagHold=null)},!0),addEventListener("pointermove",o=>{const a=this.wheel;a.open&&(a.how==="touch"?this.bagHold?.id===o.pointerId&&a.setHover(a.at(o.clientX,o.clientY).i):a.how==="toggle"||a.how==="hold"?a.setHover(a.at(o.clientX,o.clientY).i):a.setHover(a.aim(o.clientX,o.clientY)))},!0),addEventListener("pointerdown",o=>{const a=this.wheel;if(!a.open||this.bagHold?.id===o.pointerId)return;if(o.preventDefault(),o.stopPropagation(),o.button===2){this.closeWheel(!1);return}const c=a.at(o.clientX,o.clientY);c.i>=0?(a.setHover(c.i),this.closeWheel(a.picked()!==void 0)):c.off?this.closeWheel(!1):a.how!=="key"&&(a.setHover(-1),this.closeWheel(!1))},!0),addEventListener("contextmenu",o=>{this.wheel.open&&o.preventDefault()},!0),s(i(".m-inv-x"),()=>this.openInv(!1)),addEventListener("pointerdown",o=>{this.el.inv.hidden||this.el.inv.contains(o.target)||this.el.bag.contains(o.target)||this.openInv(!1)},!0),s(this.el.hunger,()=>this.onEat?.()),s(this.el.itemHint,()=>{const o=this._want?.[0];o&&((o==="axe"||o==="rod"||o==="hammer")&&this.onTool?this.onTool(o):this.onPick?.(o))}),this.queue=[],this.toastT=0,this.hitT=0,this.goalKey=null,this.v={},this.mq=matchMedia("(orientation:portrait)"),n.querySelector(".m-key-wide").textContent=me("Пробел"),addEventListener("keydown",o=>{if(!(!document.body.classList.contains("m-pc")||o.repeat||t.screenOpen)){if(this.wheel.open&&o.code==="Escape"){o.preventDefault(),o.stopImmediatePropagation(),this.closeWheel(!1);return}if(o.code==="KeyQ"){o.preventDefault(),this.wheel.open||(this.openInv(!1),this.openWheel("key"));return}if(o.code==="KeyF"){o.preventDefault(),o.stopImmediatePropagation(),this.wheel.open?this.closeWheel(!1):(this.openInv(!1),this.openWheel("hold"));return}o.code==="KeyI"?(o.preventDefault(),this.wheel.open?this.closeWheel(!1):(this.openInv(!1),this.openWheel("toggle"))):o.code==="Escape"&&!this.el.inv.hidden&&(o.stopImmediatePropagation(),this.openInv(!1))}},!0),addEventListener("keyup",o=>{if(o.code==="KeyF"&&this.wheel.open&&this.wheel.how==="hold"){o.preventDefault(),this.closeWheel(!1);return}o.code==="KeyQ"&&this.wheel.open&&this.wheel.how==="key"&&(o.preventDefault(),this.closeWheel(!0))},!0),addEventListener("blur",()=>{this.wheel.open&&this.closeWheel(!1)})}get on(){return document.body.classList.contains("m-on")}openWheel(t){const e=this.s;!e||this.hud.screenOpen||!this.on||this.wheelBlocked?.()||(this.openInv(!1),this.wheel.show({coins:this.v?.coinTo??e.coins,want:e.wantSlot,inv:e.inv,caps:e.bagCaps,hand:e.hand,tools:e.tools,sailing:!!e.wheelRaft,raft:!!e.raftHammer,hammer:e.slot1==="hammer"||!!e.raftHammer},t),this.sfx?.wheelOpen?.(),this.sfx?.duck?.(!0))}closeWheel(t){const e=this.wheel;if(!e.open)return;const n=e.picked();e.hide(),this.sfx?.duck?.(!1),t&&n!==void 0?this.onWheel?.(n):this.sfx?.close?.()}openInv(t){t=!1,this.el.inv.hidden===t&&this.sfx?.[t?"open":"close"]?.(),this.el.inv.hidden=!t,this.el.bag.classList.toggle("open",t),t?this.drawInv(!0):this.seen&&(this.fresh=null)}cycle(t,e,n=!1){let i=this.el.cyc;i||(i=this.el.cyc=document.createElement("div"),i.className="m-cyc",this.root.append(i),i.addEventListener("pointerdown",u=>{const f=u.target.closest("i.dim,kbd");if(!f)return;u.preventDefault(),u.stopPropagation();const g=[...i.querySelectorAll("i.dim,kbd")];this.onCycle?.(g.indexOf(f)<2?-1:1)}));{const u=t.join()+e+n;if(n&&i._k===u&&i.classList.contains("show"))return;i._k=u}const s=u=>le(u?rs[u]:"i-hand"),o=t.length,a=t[(e-1+o)%o],c=t[(e+1)%o],l=t[e],[h,d]=document.body.classList.contains("m-pc")?["1","2"]:["‹","›"];i.innerHTML=`<kbd>${h}</kbd><i class="dim">${s(a)}</i><b>${s(l)}</b><i class="dim">${s(c)}</i><kbd>${d}</kbd><span>${me(l?N2[l]??l:"Пустые руки")}</span>`,i.classList.add("show"),i.classList.toggle("keep",n),clearTimeout(this.cycT),n||(this.cycT=setTimeout(()=>i.classList.remove("show"),2e3))}cycleOff(){const t=this.el.cyc;t?.classList.contains("keep")&&t.classList.remove("keep","show")}flyToBag(t,e,n,i=1){const s=this.el.bag;if(!this.on||!s||s.closest("[hidden]"))return;const o=s.getBoundingClientRect();if(!o.width)return;const a=o.left+o.width/2,c=o.top+o.height/2;for(let l=0;l<Math.min(i,3);l++){const h=document.createElement("div");h.className="m-fly",h.innerHTML=le(rs[t]??"i-hand"),h.style.left=`${e+(l-1)*14}px`,h.style.top=`${n-l*6}px`,this.root.append(h),setTimeout(()=>{h.style.transform=`translate(${a-e-(l-1)*14}px,${c-n+l*6}px) scale(.45)`,h.style.opacity=".35"},30+l*90),setTimeout(()=>{h.remove(),l===Math.min(i,3)-1&&(s.classList.remove("gulp"),s.offsetWidth,s.classList.add("gulp"))},620+l*90)}}flash(t){this.fresh=t,this.seen=!1;const e=this.el.bag;e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"),this.el.inv.hidden||this.drawInv(!0)}drawInv(t){const e=this.s;if(!e)return;const n=e.inv,i=e.hand,s=[...e.tools?.axe===!1?[]:[["axe",null]],...e.tools?.rod===!1?[]:[["rod",null]],["log",n.wood],["fish",n.fish],["food",n.cooked],["dried",n.dried|0]],o=s.map(([a,c])=>a+c).join()+i+(e.needItems||[]).join()+this.fresh+(this.eatIds||[]).join();this.fresh&&(this.seen=!0),!(!t&&o===this._invK)&&(this._invK=o,this.el.slots.innerHTML=s.map(([a,c])=>`<button type="button" class="m-slot${a===i?" sel":""}${c===0?" empty":""}${(e.needItems||[]).includes(a)||(this.eatIds||[]).includes(a)?" want":""}${a===this.fresh?" new":""}" data-id="${a}">${le(rs[a])}${c!=null?`<b>${c}</b>`:""}</button>`).join(""),this.el.slots.querySelectorAll(".m-slot").forEach(a=>a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation();const l=a.dataset.id;if(a.classList.contains("empty")){a.classList.remove("nope"),a.offsetWidth,a.classList.add("nope"),this.toast(O2[l]??"Пусто",1.8),this.sfx?.ui?.();return}this.onPick?.(l)==="keep"||l==="food"||l==="dried"?this.drawInv(!0):this.openInv(!1)})))}tip(t){const e=t?t.icon+t.text:"";this._tipK!==e&&(this._tipK=e,this.push.tip(t&&{icon:/^i-/.test(t.icon||"")?t.icon:"",text:t.text})),this.el.point.hidden=!(t&&t.low&&!this.el.act.classList.contains("ctx-off"))}layoutCards(){if(!this.on)return;const t=parseFloat(getComputedStyle(this.hud.root).zoom)||1,e=d=>{if(!d||d.hidden||d.classList.contains("ctx-off"))return null;const u=d.getBoundingClientRect();return u.width>0&&u.height>0?u:null},n=[this.el.act,this.el.jump,this.el.bag,this.el.turbo,this.root.querySelector(".m-pause")].map(e).filter(Boolean),i=(d,u)=>d.left<u.right+6&&d.right>u.left-6&&d.top<u.bottom+6&&d.bottom>u.top-6,s=(d,u)=>{let f=e(u);if(!f)return null;for(let g=0;g<3;g++){const v=n.find(m=>i(f,m));if(!v)break;v.left-f.left>=200||innerWidth>innerHeight||v.left<=f.left+40?d.style.right=`${(innerWidth-v.left+8)/t}px`:d.style.top=`${(v.bottom+8)/t}px`,f=u.getBoundingClientRect()}return f},o=this.push.zone,a=this.push.el,c=this.el.fix;if(o.style.right="",o.style.top="",c.style.right="",c.style.top="",!document.body.classList.contains("m-pc"))return;const l=a.classList.contains("in")?s(o,a):null;let h=e(c);h&&l&&h.top<l.bottom+8&&h.bottom>l.top&&(c.style.top=`${(l.bottom+8)/t}px`),h&&s(c,c)}notify(t,e="",{icon:n="i-flame",kind:i="warn",sec:s,reward:o}={}){this.on&&this.push.add({title:t,sub:e,icon:n,kind:i,sec:s,reward:o,wait:!0})}set hold(t){this.push.hold=t}get hold(){return this.push.hold}toast(t,e=2.2,n){const i=/!|Ночь|погас|трещ|развал|Сильный/i.test(t)&&!/^\+|готова|твои|залатан|Молоток в руках|пролетела/i.test(t);this.push.say(t,{icon:n||(i?/ноч|темн/i.test(t)?"i-moon":"i-raft":"i-hand"),kind:i?"danger":"info",sec:Math.max(e,i?3:1.6)})}coinPlace(){const t=this.el.coins,e=this.el.bag;if(!t||!e)return;const n=e.getBoundingClientRect();if(!n.width)return;const i=parseFloat(getComputedStyle(this.root).zoom)||1,s=document.body.classList.contains("m-land"),o=t.getBoundingClientRect(),a=o.height||40,c=(t.offsetParent||document.documentElement).getBoundingClientRect(),l=(s?n.top+(n.height-a)/2:n.bottom+10)-c.top,h=c.right-(s?n.left-12:n.right);t.style.setProperty("top",`${Math.round(l/i)}px`,"important"),t.style.setProperty("right",`${Math.round(h/i)}px`,"important")}coinShow(t=2.4){const e=this.el.coins;this.coinPlace(),e.classList.add("show"),clearTimeout(this.coinShowT),this.coinShowT=setTimeout(()=>e.classList.remove("show"),t*1e3)}coinFly(t,e,n){const i=this.el.coins;if(!this.on||!i)return;this.coinShow(3);const s=(this.el.bag&&!this.el.bag.closest("[hidden]")?this.el.bag:i.querySelector(".m-coin-disc")).getBoundingClientRect();if(!s.width)return;const o=s.left+s.width/2,a=s.top+s.height/2,c=Math.min(6,Math.max(3,Math.round(t/4)));this.coinWait=.75;for(let l=0;l<c;l++){const h=document.createElement("div");h.className="m-fly m-fly-coin",h.innerHTML=le("i-coin");const d=(Math.random()-.5)*40,u=(Math.random()-.5)*30;h.style.left=`${e+d}px`,h.style.top=`${n+u}px`,this.root.append(h);const f=400+Math.random()*200;h.style.transition=`transform ${f}ms cubic-bezier(.55,0,1,.45),opacity ${f}ms ease-in`,setTimeout(()=>{h.style.transform=`translate(${o-e-d}px,${a-n-u}px) scale(.6)`,h.style.opacity=".6"},30+l*60),setTimeout(()=>{h.remove();const g=this.el.bag;g&&(g.classList.remove("gulp"),g.offsetWidth,g.classList.add("gulp"))},30+l*60+f)}}coinsSet(t){this.v.coinShown=this.v.coinTo=t,this.coinWait=0}updCoins(t,e){const n=this.el.coins,i=this.v;if(i.coinShown==null&&(i.coinShown=e,n.querySelector("b").textContent=e),this.coinWait>0){this.coinWait-=t;return}if(e!==i.coinTo){const s=e-(i.coinTo??e);if(i.coinTo=e,i.coinRate=Math.abs(e-i.coinShown)/.6,s>0){const o=n.querySelector("em");o.textContent=`+${s}`,o.hidden=!1,o.classList.remove("pop"),o.offsetWidth,o.classList.add("pop"),clearTimeout(this.coinPopT),this.coinPopT=setTimeout(()=>{o.hidden=!0},1e3),n.classList.remove("gain"),n.offsetWidth,n.classList.add("gain"),this.sfx?.coin?.(),this.coinShow()}else i.coinShown=e}if(i.coinShown!==i.coinTo){const s=i.coinTo-i.coinShown,o=Math.max(1,Math.ceil((i.coinRate||1)*t));i.coinShown+=Math.sign(s)*Math.min(Math.abs(s),o),n.querySelector("b").textContent=i.coinShown}else n.querySelector("b").textContent!==String(e)&&(n.querySelector("b").textContent=e);this.el.invCoins.textContent!==String(e)&&(this.el.invCoins.textContent=e)}setVital(t,e){const n=Math.round(Math.max(0,Math.min(100,e))),i=this.v[t.classList[1]]??={};if(i.p===n)return;i.p=n,t.querySelector(".m-arc").setAttribute("stroke-dashoffset",String(100-n)),t.querySelector(".m-hbar s").style.width=n+"%";const s=n<25;i.low!==s&&(i.low=s,t.classList.toggle("low",s)),t.querySelector("b").textContent=""}ate(t){const e=this.el.hunger;if(!e)return;e.classList.remove("ate"),e.offsetWidth,e.classList.add("ate"),clearTimeout(this._ateT),this._ateT=setTimeout(()=>e.classList.remove("ate"),900);const n=document.createElement("div");n.className="m-ate-plus",n.textContent=`+${t}`,e.append(n),setTimeout(()=>n.remove(),1e3);let i=document.querySelector(".eat-glow");i||(i=document.createElement("div"),i.className="eat-glow",document.body.append(i)),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}raftHit(t,e,n){if(!this.on)return;this.hitT>2.55&&(e+=this._lost||0),this._lost=e;const i=this.el.hit;i.hidden=!1,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),i.querySelector(".m-hit-fill").style.width=(t*100).toFixed(1)+"%";const s=i.querySelector(".m-hit-lost");s.style.left=(t*100).toFixed(1)+"%",s.style.width=(Math.min(e,1-t)*100).toFixed(1)+"%",i.querySelector(".m-hit-bar b").textContent=`−${Math.max(1,Math.round(e*100))}%`,this.hitT=2.6,this.hitWood=n,this.updRepair(n)}updRepair(){}setChip(t,e,n,i,s,o=""){const a=bh[e],c=this.v[t.className]??={};if(c.k!==e&&(c.k=e,t.dataset.k=e,t.querySelector(".m-arc").setAttribute("stroke",a[2]),t.querySelector(".m-in").setAttribute("fill",`url(#mg-${e})`),t.querySelector(".m-ico").innerHTML=le(a[3])),c.val!==n&&(c.val=n,t.querySelector(".m-pill b").textContent=n),c.u!==i){c.u=i;const h=t.querySelector(".m-pill small");h.textContent=i,h.hidden=!i}const l=Math.round(Math.max(0,Math.min(1,s))*1e3)/10;if(c.p!==l){c.p=l,t.querySelector(".m-arc").setAttribute("stroke-dashoffset",String(100-l));{const h=t.querySelector(".m-hbar s");h.style.width=l+"%",h.style.background=a[2]}}t.querySelector(".m-pill b").className=o}pcZoom(){const t=!this.input.touch,e=innerWidth,n=innerHeight,i=e>n,s=t?Math.max(1,Math.min(1.9,i?Math.min(n/560,e/992):Math.min(e/430,n/900))).toFixed(2):"";this._z!==s&&(this._z=s,this.root.style.zoom=s,document.body.style.setProperty("--pcz",s||"1"))}update(t,e){this.push.update(t),(this.cardT=(this.cardT??0)-t)<=0&&(this.cardT=.12,this.layoutCards()),this.wheel?.open&&(this.hud.screenOpen||!this.on)&&this.closeWheel(!1),this.zone.update(this.wheel?.open?t*4:t);const n=this.input.touch,i=!0,s=!n,o=innerWidth,a=innerHeight,c=o>a,l=document.body.classList;l.contains("m-on")!==i&&l.toggle("m-on",i),l.contains("m-land")!==c&&(l.toggle("m-land",c),this.openInv(!1)),l.contains("m-pc")!==s&&l.toggle("m-pc",s),this.pcZoom();{const _=s?(Math.max(56,Math.min(112,.1*Math.min(o,a)))/(84*(+this._z||1))).toFixed(3):"";this._bz!==_&&(this._bz=_,document.body.style.setProperty("--pcbz",_||"1"))}if(n){const _=c?92:86,E=c?72:126,C=96;this.input.stickZone=(T,L)=>Math.hypot(T-_,innerHeight-L-E)<C}else this.input.stickZone=null;this.s=e;const h=this.el,d=e.night?"night":e.dusk?"dusk":"day";this.setChip(h.clock,d,e.clockTimed?e.clockText:me(e.night?"Ночь":"День"),"",e.clockProgress??1,e.night?"nite":"sun"),this.setChip(h.lh,"lh",e.mile.toFixed(1),`/100 ${xc()}`,e.mile/100);const u=e.sailing&&e.toCamp!=null?["camp",e.toCamp.toFixed(1),xc(),e.tripProgress]:e.torchSec!=null?["fire",Mo(e.torchSec),e.torchLit?"":me("погас"),e.torchPct/100]:e.fireSec!=null?["fire",Mo(e.fireSec),e.fireLit?"":me("погас"),e.firePct/100]:null;h.third.hidden=!u,u&&this.setChip(h.third,...u),h.lamp.hidden=e.lampSec==null,e.lampSec!=null&&this.setChip(h.lamp,"lamp",Mo(e.lampSec),e.lampLit?"":me("погас"),e.lampPct/100);{const _=e.goal||"",E=_.match(/(\d+)\s*\/\s*(\d+)/),C=_.replace(/\d+/g,"#");if(C!==this.goalKey&&(this.goalKey=C,_&&this.push.say(_,{sec:3,icon:/рыб|fish/i.test(_)?"i-fish":/дров|дерев|бревн|wood|log/i.test(_)?"i-log":"i-flame"})),h.goal.hidden=!E,E){const T=/рыб|fish/i.test(_)?"i-fish":/борт|board/i.test(_)?"i-raft":"i-log";h.goal._ic!==T&&(h.goal._ic=T,h.goal.querySelector("i").innerHTML=le(T)),h.goal.querySelector("b").textContent=`${E[1]}/${E[2]}`}}this.v.held!==null&&(this.v.held=null,h.held.hidden=!0,h.held.innerHTML=""),h.inv.hidden||this.drawInv(!1),e.action?(this.lastAct=e.action,this.actGrace=.8):this.actGrace>0&&(this.actGrace-=t);const f=e.action||(this.actGrace>0&&this.lastAct==="Рубить"?this.lastAct:null),g=f&&U2[f],v=f&&(!g||e.hand===g||g==="torch"),m=e.hunger<25&&!e.dead?[(e.inv?.cooked|0)>0&&"food",(e.inv?.dried|0)>0&&"dried"].filter(Boolean):[];this.eatIds=m;{const _=e.fix,E=h.fix;if(E.hidden=!_,_?.fish){const C=_.step+(this.input.touch?"t":"k");if(E._k!==C){E._k=C,E.dataset.step=_.step,E.querySelector(".m-fix-ico").innerHTML=le(_.icon),E.querySelector("b").textContent=me(_.title),E.querySelector("small").textContent=me(_.sub);const T=E.querySelector("kbd");T.hidden=this.input.touch||!_.key,T.textContent="E"}}else if(_){const C=_.step+"|"+_.wood+"|"+Math.round(_.hp*100)+(this.input.touch?"t":"k");if(E._k!==C){E._k=C,E.dataset.step=_.step,E.querySelector(".m-fix-ico").innerHTML=le(_.step===1?"i-hammer":"i-log"),E.querySelector("b").textContent=me(_.step===1?"Плот повреждён — почини!":"Чини плот"),E.querySelector("small").textContent=_.step===1?me(this.input.touch?"Нажми сюда, чтобы взять молоток":"Возьми молоток — у тебя есть брёвна"):`${me("1 бревно за удар")} · ${me("брёвен")}: ${_.wood} · ${me("плот")} ${Math.round(_.hp*100)} %`;const T=E.querySelector("kbd");T.hidden=this.input.touch,T.textContent=_.step===1?"R":"E"}}}h.itemHint.classList.toggle("by-turbo",!!e.showTurbo);const p=e.wantTool?[e.wantTool]:g&&!v?e.needItems:m.length?m:null;if(this._want=p,h.bagGlow.hidden=!p,p){const _=p[0],E=e.wantTool==="hammer"||_==="hammer"?"Почини плот":g&&!v?_==="log"?"Подкинь полено":_==="fish"?"Пожарь рыбу":"":"Съешь",C=p.join()+E;h.itemHint._k!==C&&(h.itemHint._k=C,h.itemHint.querySelector("span").innerHTML=le(rs[_]),h.itemHint.querySelector(".m-ih-t").textContent=me(E))}h.itemHint.hidden=!p||!h.inv.hidden;{const _=h.itemHint.querySelector("kbd");_&&(_.hidden=!e.wantTool)}const y=v?e.actIcon??B2[f]??"act-hand":null;if(y&&h.act._a!==y&&(h.act._a=y,h.act.querySelector("span").innerHTML=y.startsWith("act-")?le(y):G2(y),h.act.classList.toggle("big",y==="act-pull")),v){h.act.setAttribute("aria-label",me(D2[f]??f));const _=f==="Подбросить дрова"?e.inv.wood:f==="Жарить рыбу"?e.inv.fish:0,E=h.act.querySelector("em");E.hidden=!_,_&&(E.textContent=_)}const S=!!v;{const _=this.hud.root.classList.contains("coaching"),E=null;!s||!v||this.wheel?.open||e.bite,h.keyhint.hidden!==!E&&(h.keyhint.hidden=!E),h.keyhint.classList.toggle("bite",E==="Тяни!")}{const _=this.hud.root.querySelector(".tut.in:not([hidden])");let E="";if(_&&!h.keyhint.hidden){const C=_.getBoundingClientRect(),T=parseFloat(getComputedStyle(this.root??h.keyhint.parentElement).zoom)||1;C.height>0&&(E=Math.round((innerHeight-C.top+10)/T)+"px")}h.keyhint.style.bottom!==E&&(h.keyhint.style.bottom=E)}this.hud.ctx(h.act,S),this.hud.ring(h.act,S?e.ring:null),v||(this.input.actHold=null),h.act.classList.toggle("pulse",!!(v&&e.actionPulse&&!e.bite));{const _=S&&this.input.touch&&["Рыбачить","Ловить","Тяни!"].includes(f);this.root.classList.toggle("m-fishing",_),h.actGlow.hidden=!(S&&e.bite),h.word.hidden=!0,e.bite&&S&&!this._biteSaid&&(this._biteSaid=!0,this.push.say(me("Тяни!"),{icon:"i-fish",kind:"danger",sec:2.5})),e.bite||(this._biteSaid=!1)}{const _=!!e.sailing&&!s;l.contains("m-sail")!==_&&l.toggle("m-sail",_)}this.hud.ctx(h.jump,e.showJump!==!1&&!s&&!e.sailing),this.hud.ctx(h.turbo,!!e.showTurbo);{const _=!!(e.showTurbo&&e.helm&&this.input.touch),E=this.el.steer;this.root.classList.toggle("m-helm",_),this.hud.ctx(E,_),_&&E._m!==!!e.motor&&(E._m=!!e.motor,E.querySelector(".m-st-ico").innerHTML=le("i-rudder"))}if(e.showTurbo&&h.turbo.dataset.motor!==String(!!e.motor)){h.turbo.dataset.motor=String(!!e.motor);const _=h.turbo.querySelector("kbd"),E=h.turbo.querySelector(".m-rud");h.turbo.innerHTML=le("turbo"),_&&h.turbo.append(_),E&&h.turbo.append(E)}if(e.showTurbo){const _=h.turbo.querySelector(".m-charge"),E=Math.max(0,Math.min(1,e.turboK??0));_&&_.setAttribute("stroke-dashoffset",String(100-E*100)),h.turbo.classList.toggle("ready",!!e.turboReady),h.turbo.classList.toggle("on",!!e.turboOn)}this.updCoins(t,e.coins|0),this.setVital(h.hunger,e.hunger??100),this.setVital(h.health,e.health??100);{const _=e.health??100,E=this.vt??={h:_,up:0,dn:0},C=_-E.h;E.h=_,E.up=C>1e-4?.6:Math.max(0,E.up-t),E.dn=C<-1e-4?.6:Math.max(0,E.dn-t);const T=E.up>0&&_<99.5,L=E.dn>0;h.health._up!==T&&(h.health._up=T,h.health.classList.toggle("regen",T)),h.health._dn!==L&&(h.health._dn=L,h.health.classList.toggle("drain",L))}this.hitT>0&&(this.hitT-=t,this.updRepair(e.inv.wood),this.hitT<=0&&(h.hit.classList.remove("show"),h.hit.hidden=!0))}}function H2(){return`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(bh).map(([r,t])=>`<linearGradient id="mg-${r}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient>`).join("")}</defs></svg>`}const z2={"i-rudder":"#2F8FE0","i-raft":"#2F8FE0","i-paddle":"#2F8FE0","i-sail":"#2F8FE0","i-log":"#3FA34D","i-fish":"#D2601A","i-food":"#D2601A","i-cook":"#D2601A","i-flame":"#D2601A"};let V2=0;function G2(r){const t=le(r),e=z2[r]??"#D9A21A",n=++V2,i=t.replace(/^<svg\b([^>]*)>/,(s,o)=>"<svg"+o.replace(/\s(width|height|x|y)="[^"]*"/g,"")+' x="19" y="14" width="46" height="46">');return`<svg xmlns="http://www.w3.org/2000/svg" width="84" height="87" viewBox="0 0 84 87" fill="none"><defs><linearGradient id="dsc${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <circle cx="42" cy="47" r="40" fill="#1B1F3B"/><circle cx="42" cy="42" r="40" fill="${e}" stroke="#1B1F3B" stroke-width="4"/><circle cx="42" cy="39" r="35" fill="url(#dsc${n})"/>
    <ellipse cx="42" cy="22" rx="24" ry="11" fill="#fff" fill-opacity=".3"/>${i}</svg>`}const W2={fadeSec:5,windowPause:1.75},X2={hurt:{base:.35,perHp:.03,max:.95,minHp:1},lightning:{near:40,far:140,max:.4}},Z2={pets:!1},q2={hp:.5,shield:2.5,approach:40,approachSec:14,arriveDayShare:.3},$2=125,j2={halfWidth:14,length:12700,meander:[[60,120],[15,60]],wide:[{at:7500,len:210,hw:36,ramp:60,flow:.35,name:"Водохранилище"},{at:9e3,len:220,hw:30,ramp:60,island:12,name:"Развилка",leftFlow:1.5,rightFlow:.85,leftRocks:4}],_wideNote:"wide — разливы: озеро перед плотиной (течение ×flow, надо грести) и развилка с островом (левая протока быстрая с камнями, правая спокойная)",bendsFrom:3700,bends:[[34,46],[10,23]],_shapeNote:"до bendsFrom форма прежняя (к ней привязаны правки лагерей), дальше — чередование прямых и крутых изгибов",bankHeight:.6,bedDepth:-1.6,canyon:{height:17,min:.9},falls:[[330,4.5,26],[1080,4.5,28],[1560,6,32],[2380,4,0],[2860,4.5,26],[3700,4.5,28],[4700,5,30],[5250,4,0],[6250,5,30],[7400,4.5,28],[7800,6,14],[8650,4.5,26],[9850,5,30],[10950,4,0],[11500,4.5,28]],slide:{accel:.9,maxSpeed:15}},Y2={fx:{spray:30,foam:18},charge:10,duration:8,rewardedDuration:30,speedMul:1.8},J2={perEmber:1,perFish:0,chest:[30,40],chestLater:[20,25],hidden:[10,15],hiddenDist:[20,30],hiddenSee:15,chestFromTrader:11,_chests:"п.67: сундук в каждом лагере (лагерь 1 — chest, дальше chestLater), ≥chestFromTrader м от торговца; Брик 12.12: ≈55 в лагере 1, ≈40–45 дальше; в каждом лагере тайник в лесу hiddenDist м от костра (hidden монет); кучки урезаны на тайник",crate:[8,14],startRun:20,piles:{count:[1,2],coins:[3,4],dist:2.6,pick:1.1,_:"#671: кучки монет в каждом лагере у торговца и костра"},crateStartAt:220,crateEvery:150,_note:"Монеты рейса (этап 2): огоньки, сундук у лагеря (1 раз за рейс), ящики на воде. Тратятся у торговца"},K2={rain:1,lightningEvery:[4,8],waveMul:2.6,flowBoost:.2},Q2={coinsPerCamp:70},t_=JSON.parse('{"credits":{"sec":25,"hold":3.5,"clearSec":16,"light":0.82,"sunAngle":0.42,"sky":[1,1.02,1.08],"skyMix":0.65,"fogNear":3,"fogFar":3.5,"_749":"#749 п.25 (владелец 17.12): за clearSec с титров туман рассеивается — дальность тумана ×fogNear/×fogFar, свет растёт до light, солнце до sunAngle, небо и туман тянутся к ясному рассветному sky на skyMix","_":"13.12: длина под утверждённый трек mus_credits (28,4 с); владелец 12.12: титры едут снизу вверх за sec с, последняя строка стоит hold с; без «Пропустить», удержание пальца или пробела ускоряет в 4 раза"},"halfSteps":[24,42,53,88,93],"halfKeep":0.45,"trunkWall":{"r0":3.94,"taper":0.0163,"from":7,"to":60.6},"_half":"п.89/90 (12.12): halfSteps — ступени, от которых с самого начала осталась половина у стены; halfKeep — какая доля остаётся (и после удара гиганта); trunkWall — круглый коллайдер ствола маяка по видимому радиусу","tower":true,"torch":{"burn":45,"radius":3.2,"light":9,"pool":0.5,"_note":"п.76: факел у маяка — burn с горит (зажигается заново у зажжённого фонаря и у низа лестницы), radius м — круг света, куда Тёмные не заходят; light — яркость, pool — пятно на полу"},"lampHint":{"enabled":false,"_749":"#749 п.21 (владелец 17.12): большой значок огня у лампы убран — остаётся одна кнопка-облачко «Зажечь маяк» на верхней площадке","below":7,"dist":14,"up":0.9,"_":"владелец 13.12: значок огня над лампой — виден, когда герой не ниже below м под ней и ближе dist м; рядом с лампой добавляется клавиша E"},"ignite":{"stand":2.9,"reach":0.9,"leap":0.45,"hold":1,"camDist":6.2,"camUp":0.35,"_":"владелец 12.12: герой подходит к лампе (stand м от оси), за reach с подносит факел, огонь загорается, hold с держим кадр — потом общая сцена"},"cut":{"dur":7,"caption":4,"after":0.6,"beamHalf":0.3,"scareFrom":2,"lampShot":2,"footDist":12,"footSide":0.5,"footHeight":4,"tilt":2.2,"_note":"п.75: кат-сцена после зажжения маяка — dur с, caption — когда надпись «Маяк осветил реку», after — пауза до финального окна; beamHalf рад — ширина луча, который пугает Тёмных (с scareFrom с, когда камера уже отъехала); камера: lampShot с — облёт зажжённой лампы, потом план на Тёмных у низа лестницы (footDist м от середины толпы, footSide рад вбок, footHeight м над землёй), за tilt с до конца — подъём взгляда к лампе"},"signs":{"idle":0.6,"lit":"#ffe9a8","rim":0.12,"_note":"п.74: таблички ступеней — свечение цифр (idle — пока не дошёл, lit — цвет после), rim — ширина золотого канта у 99, м"},"bridge":{"rise":0.5,"width":2.2,"height":0.4,"narrow":1.3,"thin":0.2,"padEdge":30,"padIn":14,"overlap":0.15,"mix":[3,4,8,9,12],"_note":"п.72: вместо лифтов и стены — статичные ступени до верха; rise — подъём ступени, м (≤ autostep); width/height — обычная ступень (ширина поперёк пути, толщина); narrow/thin — «сложные» ступени (участок 82→83 весь такой, на витке к лампе — номера из mix); padEdge — от центра площадки фонаря до начала ступеней, °"},"towerBank":2.5,"zone":22,"autostep":0.68,"jumpMul":1.2,"fallDrop":4.5,"climbSpeed":2,"liftSpeed":1.6,"liftWait":1.2,"farDist":170,"_tower":"#506 «Радужный маяк» (модели @3d #531, models/lighthouse/): tower — включить башню-обби; towerBank — низ лестницы от кромки воды, м; zone — радиус вокруг оси башни, где работает подъём; autostep — высота ступени, на которую заходишь без прыжка; jumpMul — прыжок на башне сильнее обычного (×1.2 ≈ 1,5 м вверх); fallDrop — падение больше стольких м = возврат к фонарю; climbSpeed — лазание по стене, м/с; liftSpeed/liftWait — платформы, м/с и пауза на концах; farDist — дальше с камеры показывается лёгкий силуэт","at":12500,"side":1,"back":12,"hill":7,"bonusEnergy":50,"endDelay":7,"nightLight":0.16,"sink":{"enabled":true,"depth":0.4,"down":0.6,"hold":1.5,"up":0.8,"_":"п.23 (владелец 11.12): однотонные ступени проседают на depth м за down с, держатся hold с после ухода, возвращаются за up с"},"menaceCam":{"enabled":true,"dur":3.6,"in":0.6,"out":0.6,"back":10,"up":4.5,"arc":1.5,"lookH":0.6,"lookHero":0.35,"riseMul":1.7,"moanAt":1.1,"drone":0.75,"_":"владелец 12.12: игрок поднялся на первые ступени, из воды встаёт гигант — камера показывает его и Тёмных у подножия (dur с), звук опасности; игрок, погоня и факел ждут. Один раз за прибытие"},"arriveCam":{"dur":2.8,"hold":0.6,"dist":24,"below":6,"goalAfter":3.6,"goalSteps":3,"_":"п.18: при прибытии камера вверх по башне к лампе и обратно; строка «Поднимись на вершину маяка» до goalSteps ступеней"},"milestone":{"sec":1.4,"bell":0.32,"_":"п.33: каждая 10-я ступень — крупная цифра сверху, искры, колокольчик (громкость bell)"},"chaseMusic":{"stems":false,"_stems":"12.12 владелец: вместо слоёв погони на маяке играет его нагнетающая тема (audio.dreadMus). true — вернуть слои","base":1,"perc":1,"percMin":0.35,"percFar":45,"tension":0.9,"near":22,"_":"п.34 (владелец 11.12): громкость слоёв погони (×ползунок музыки). Было 0.55/0.6/0.5 — тонуло в дожде"},"chase":{"band":{"window":2,"moveV":0.35,"runGap":3,"follow":1.15,"standMul":0.55,"standCatch":4.5,"tryMul":0.5,"_":"п.58 резинка: бежишь — гигант на хвосте runGap ступеней; стоишь — ×standMul, но ловит за ~standCatch с"},"enabled":true,"pace":1.2,"paceMul":[1,1.1,1.2,1.3,1.4],"minLag":3,"maxLag":7,"catchLag":1,"warnLag":5,"walkSec":2.5,"repelSteps":8,"repelSec":6,"beatSlow":70,"beatFast":140,"redMax":0.55,"roarEvery":10,"_note":"Погоня на маяке (docs/design/LIGHTHOUSE-CHASE.md, MVP). У гиганта своя позиция g в ступенях: растёт на pace ступ/с × paceMul[секция между факелами]. Не дальше maxLag ступеней от ступени игрока; пока игрок поднимается (новая ступень не реже walkSec с) — не ближе minLag. g ≥ ступень − catchLag → «Тёмный догнал!», назад к факелу (не смерть). При разрыве ≤ warnLag — красный край экрана (до redMax), сердце beatSlow→beatFast уд/мин, рык (не чаще roarEvery с). Зажёг факел — гигант назад на repelSteps, repelSec с темп ×0,5. На площадке зажжённого факела гигант не подбирается (Тёмные боятся огня). Стоишь вне огня ≈ (maxLag−catchLag)/pace = 5 с — догонит. enabled:false — старая механика (lag/standDark/standBack)"},"giant":{"lunge":{"sec":0.7,"warn":0.9,"reachH":9.5,"headAbove":0.4,"follow":9,"grabDist":2,"retry":0.35,"slide":0.5,"giveUp":3,"_":"п.58: хватка только после подлёта (глаза, рык warn с) при реальной дистанции рука/голова → игрок ≤ grabDist и открытой линии; перекрыто — смещается по спирали, нет линии giveUp с — отстаёт"},"camAssist":{"enabled":true,"gap":3,"dist":6,"k":0.35,"pitch":0.08,"lerp":0.5,"hold":1.5,"_":"п.58: гигант близко — камера мягко доворачивает к нему на k (20–35 %), мышь/свайп отключают на hold с"},"enabled":true,"ghost":true,"reach":{"k":0.9,"spread":1.2,"rate":1.5,"lookK":0.85,"lookMax":1.2,"smashSec":0.7,"wind":0.6,"slam":0.16,"holdHit":0.4,"surgeMax":17},"grab":{"reach":0.45,"hang":1,"liftSec":0.5,"holdFwd":3.6,"holdUp":0.6,"open":2.4,"grip":0.85,"wrist":0.7,"curl":1.35,"back":5.5,"darkFrom":1.5,"darkSec":0.45,"dur":2,"camBack":5.5,"camIn":3,"camUp":1.8},"rim":{"color":"#5c86d8","idle":0.45,"near":0.8},"smash":{"enabled":true,"first":2,"every":3,"everyNear":2,"behindMin":1,"behindMax":3,"shake":0.45,"shakeFar":14,"ahead":1,"behind":2,"hitAt":0.35},"_v2":"п.19/37 (владелец 11.12): гигант-призрак без ног; смотрит на игрока, тянет обе руки; smash — бьёт ступень позади игрока (обваливается, на факеле восстанавливается); grab — поимка в руке: тянется reach с, висит, темнеет с darkFrom за darkSec, откат через dur","pier":{"riseU":4.5,"riseV":7.5,"body":4.3,"raft":5,"lift":6,"_":"владелец 12.12: гигант не проходит сквозь пирс и плот — встаёт из воды в riseV м сбоку от пирса (riseU м от берега), низкое тело держится в body м от края, пересекает пирс только над настилом"},"scale":5,"startStep":3,"lag":8,"speed":2.2,"out":3,"headAbove":1,"riseSec":5,"riseShow":0.75,"lean":0.25,"animSpeed":0.6,"standDark":6,"standBack":12,"darkMax":0.85,"moveSpeed":1,"recover":3,"meltSec":2.2,"_note":"п.110 (лёгкая версия): гигантский Тёмный на маяке — та же модель, ×scale. Когда игрок дошёл до ступени startStep, поднимается из реки у подножия за riseSec с (над водой riseShow роста) и ползёт по башне вслед за игроком, отставая на lag ступеней (speed м/с, out м от края ступеней, голова на headAbove м выше ступени). Стоишь (быстрее moveSpeed м/с не двигаешься) дольше standDark с — края экрана темнеют до darkMax и гигант подбирается ближе; дольше standBack с — назад к последнему факелу. Двигаешься — таймер тает со скоростью recover. Лампа зажглась — тает на месте за meltSec с. enabled:false — гиганта нет"},"lit":{"light":0.32,"rate":0.05,"sunAngle":0.12,"sunRise":0.08,"dawnSec":6,"sky":[1.25,1,0.9],"skyMix":0.32,"fogMix":0.35,"glow":0.55,"lampLight":60,"lampRange":90,"beam":0.34,"footLight":30,"footRange":45,"footHeight":8,"footColor":"#ffb060","_note":"п.112 (владелец 09.12): после зажжения лампы — лишь немного светлее ночи. light — потолок яркости (ночь nightLight, день 1), rate — рост за секунду; sunAngle/sunRise — низкое солнце раннего рассвета; за dawnSec с небо и туман тянутся к тёплому цвету sky на skyMix/fogMix (1 = совсем белое, как днём); glow — розово-оранжевый край неба; lampLight/lampRange — свет лампы (сила, м), beam — яркость луча; footLight/footRange/footHeight/footColor — тёплый свет у подножия маяка"},"lanternLight":14,"lanternRange":11,"galleryRail":{"r":5.2,"segs":32,"h":1.1,"floorUp":0.32,"openFrom":94,"gapDeg":40,"_":"п.51: невидимые перила верхней галереи (у лестницы проход)"},"trunkCol":{"from":78,"r":2.55,"below":2,"above":0.25,"_":"п.51: невидимый цилиндр по стволу башни (ступени 78–99) — сквозь стену в нишу под площадкой не пройти"},"lanternHalo":3.2,"lanternPool":3.2,"crowd":{"fadeTime":1.5,"count":0,"_count749":"#749 п.19 (владелец 17.12): мелких Тёмных у подножия нет (0 = не создаются); было 6","maxCp":2,"scale":0.5,"spawnMin":4,"spawnMax":13,"roam":5,"roamSpeed":1.1,"chaseSpeed":3.4,"sight":14,"pierAt":0.5,"huntSec":14,"climbSec":0.9,"arms":0.85,"grabDist":1.15,"coolAfterGrab":4,"lightRadius":3.6,"safeR":3.5,"riseTime":1.3,"_note":"п.50: Тёмные у подножия маяка — count штук вылезают из земли/воды в spawnMin..spawnMax м от низа лестницы, бродят (roam м, roamSpeed м/с), видят игрока за sight м и гонятся (chaseSpeed) по ступеням не выше фонаря maxCp; в свет зажжённого фонаря (lightRadius м) и в стартовую зону у низа лестницы (safeR м) не заходят. Схватили (grabDist) — не смерть: назад к последнему фонарю, coolAfterGrab с передышки. После зажжения маяка тают за fadeTime с"},"_lantern":"п.51: зажжённый фонарь — ореол lanternHalo м и светлое пятно радиусом lanternPool м на площадке; живой свет (сила lanternLight, дальность lanternRange м) — у последнего зажжённого","_night":"п.49: у маяка ночь и гроза, пока не зажгли лампу; nightLight — яркость ночи (0 тьма, 1 день), чтобы ступени было видно; после зажжения — рассвет","_note":"Финал: маяк на миле 100 (at = 100 × mileMeters), причал, плот причаливает сам; зажечь маяк → рассвет → «Рейс пройден» и +bonusEnergy энергии"}'),e_={damAt:7800,damSink:5,breachScale:2.4,gapHalf:4,funnel:70,funnelPull:.9,lockAt:9300,lockSide:-1,fromMile:60,toMile:80,pipeEvery:90,buoyEvery:120,wreckEvery:150,flowBoost:.25},n_={crocStartMile:41,crocEndMile:59,crocEvery:110,crocSight:26,crocSpeed:2.6,crocDamage:10,crocCooldown:9,knockRange:2.6,scareRange:4.5,_note:"Джунгли: крокодилы у берегов плывут к плоту, кусают (прочность −crocDamage), игрока у борта сталкивают в воду; удар веслом рядом (scareRange) отгоняет"},i_={iceStartMile:21,iceEndMile:39,iceEvery:70,iceDamage:12,iceSlow:.6,iceDrift:.35,coldWaterMul:2.5,_note:"Снежное ущелье: льдины на воде бьют плот (прочность −iceDamage, скорость ×iceSlow), в воде здоровье падает в coldWaterMul раз быстрее"},r_={max:100,rockDamage:16,hullPerLevel:40,bumperDamageMul:.4,bumperSlowMul:.5,smashSpeed:12,smashMul:2.5,repairPerLog:12,repairSwing:.6,repairHintSec:6},s_={turn:.55,maxAngle:.6,helmRadius:.9,standX:1.5},o_={fromCamp:0,sail:{price:65,speed:.18},rudder:{price:45,_note:"пачка 4 (владелец 17.12): руль покупается у торговца, на первом плоту его нет; сила поворота — rudder.turn"},bag:{price:60,prices:[60,90,120],levels:3},canopy:{price:90,levels:3,_note:"#743 п.16: the LANTERN (id kept for saves); price per level"},bumper:{price:110},hull:{price:130,levels:2},motor:{price:170,turboDuration:1.6,turboSpeed:1.15,steer:1.1},repair:{price:40},axe:{price:60,hits:2},_note:"Торговец с 1-го лагеря (fromCamp — индекс; владелец 2026-12-01). К 1-му лагерю ~65–75 монет (12 молний, 2 ящика, рыба, сундук 30–40) — ровно на одну вещь: парус 65 или топор 60; две самые дешёвые — 115. Парус → навес → бампер → мотор по порядку (видно на плоту: стадии 2–5), корпус — +прочность, топор — меньше ударов"},a_={rapidsBoost:1.2,currentSpeed:4.5,rowBoost:2.6,botPaddle:.55,brake:2,waitSpeed:1.6,steerSpeed:3.2,dockApproach:90,rockSlowdown:.15,speedToMph:3.2},l_={at:36,side:1,trees:8,pickLock:.4,axeProp:{scale:1.95,tilt:-.65,tiltX:.45,yaw:.9,bite:.04,_note:"п.43: топор в пне под ~45°, ×1.3"},woodGoal:20,spareWood:4,_spare:"владелец 12.12: столько брёвен остаётся в рюкзаке после постройки — на ремонт плота",hitWood:1,fellBonus:3,botShare:.5,buildClicks:4,clockFloor:280,_clock:"#508: на стартовом берегу (нет костра) часы дня не опускаются ниже clockFloor с — запас доплыть до 1-го лагеря",_note:"Старт рейса на берегу: дерево на плот (GDD §5). botShare — какую долю дров могут нарубить боты (остальное рубит игрок), боты начинают, когда игрок взял топор"},c_={window:[-30,150],startAt:150,every:140,jitter:.1,single:.35,perArc:6,spacing:5,_note2:"owner #31: ~+10% bolts, 35% of the groups are single bolts, evenly spaced (every 140 ±10%)",_note:"Огоньки на воде (ref-15/16)"},h_=[{at:650,side:1,name:"Тихая заводь"},{at:1900,side:-1,name:"Сосновый мыс"},{at:3150,side:1,name:"Старый причал"},{at:4400,side:-1,name:"Заснеженная хижина"},{at:5650,side:1,name:"Лагерь у лиан"},{at:6900,side:-1,name:"Туманная заводь"},{at:8150,side:1,name:"Красный утёс"},{at:9400,side:-1,name:"У старого шлюза"},{at:10650,side:1,name:"Последний костёр"},{at:11900,side:-1,name:"Штормовой мыс"}],d_={startAt:120,every:42,pairChance:.35,radius:[1.1,2.2],thin:[.25,.45,.35,.3,.25]},u_=[{length:340,duskShare:.3,_note53:"п.53в (владелец 12.12): было 250 — к лагерю 1 приплывали почти к закату; 340 с, на тропе часы ждут на clockFloor 280, у лагеря 1 остаётся firstDayLeft 158 = закат 68 + 90 с на удочку и 1–2 рыбы",_note:"#508 (owner 08.12): day 1 clock runs from the start bank — tutorial (~60–90 s) + first leg (~105 s drifting) + margin; sunset from 200 s"},{length:200,duskShare:.3},{length:205,duskShare:.3}],f_={after:12,every:12},p_={dayLeft:45,firstDayLeft:200,catchUpTau:2.5},m_=[{length:120,monster:"watch"},{length:115,monster:"hunt"},{length:125,monster:"hunt"},{length:135,monster:"hunt"},{length:145,monster:"hunt"},{length:155,monster:"hunt"},{length:165,monster:"hunt"},{length:175,monster:"hunt"},{length:185,monster:"hunt"},{length:195,monster:"hunt"}],g_={dreadMus:{night:.5,tower:.75,towerNear:1.25,farSteps:8},musicBase:.9,fireRadius:18,fireFalloff:2.2},__={burnSec:60,perLevelSec:45,refill:45,radius:7},v_={log:{sell:2,buy:5},fish:{sell:3,buy:7},food:{sell:5,buy:10},_note:"#743 п.12: buy always dearer than sell (no farming); @gd tunes"},x_={fish:3,cooked:3,wood:4,perLevel:2,_note:"пачка 4 (владелец 17.12): отдельные лимиты — сырая рыба, жареная, поленья; каждый уровень рюкзака у торговца (shop.bag, 3 уровня 60/90/120) +perLevel: 3/5/7/9 рыбы, 4/6/8/10 поленьев. В колесе n/max"},y_={feedRepeat:.3,startFuel:30,nightFuel:40,kindleSec:8,burnPerSecond:1.1,logFuel:22,maxFuel:100,radiusMin:3.5,radiusMax:12,nightSpeedMax:2,dyingBelow:22,burnRadius:1.1,burnH:2.5,burnEvery:.5,burnDamage:5,ringR:.95,ringH:.3,burnFloor:1,burnPush:5,_burn:"п.26: костёр обжигает — урон раз в burnEvery с в радиусе пламени, здоровье не ниже burnFloor, отброс burnPush м/с",botWorkBelow:.5,botRush:.5,botRushEvery:[5,8],botTreeRush:30,_rush:"п.81 (владелец 12.12): ночью огонь ниже botRush — все боты носят дрова: из поленницы раз в botRushEvery с (почти погас — каждые 1–2 с), пуста — рубят до botTreeRush м",throwDur:.73,throwRelease:.55,botThrowBelow:.55,botThrowEvery:[22,30],botWorkers:2,botCarry:3.6,pileMax:5,pileFill:4,_pile:"п.74: поленница у костра — днём боты складывают до pileFill, при огне ниже botThrowBelow один бот бросает полено раз в botThrowEvery с; ночью рубят, только если поленница пуста и огонь ниже botWorkBelow",botTreeNight:18,botRun:5,botTreeDay:25,_botWork:"#672: бот бежит за дровами к ближайшему дереву, только когда костёр ниже botWorkBelow; ночью — лишь деревья в круге света"},M_={hits:3,logs:2,perCamp:9,ringMin:10,ringMax:27,maxWood:6,botHit:1.6,botLogs:1,botRest:[4,7]},S_={hungerPerSecond:.29,startHunger:70,startHungerMul:.3,startHungerFloor:20,starveDamage:2,hungerBubble:{below:0,show:4,every:45},regenAbove:50,regen:.6,coldWaterDamage:1.2,rawFish:{hunger:12,health:-4},cookedFish:{hunger:38,health:6}},w_={rowCost:.075,chopCost:.07,regen:.3,regenDelay:.5,resumeAt:.4},b_={autoTurn:2.6,autoTurnK:3.2,autoTurnPause:.8,raftDist:12},E_={comeSec:1.6,comeDeepSec:2.4,comeNear:12,comeHold:.4,castDist:3.8,castDepth:.35,biteMin:2.5,biteMax:6.5,window:1.3,reelDist:9,stowDist:8},C_={slopeClimb:35,slopeSlide:35,autostep:.3,_slope:"п.46 (владелец 11.12): вверх не круче slopeClimb°, круче — скатывается; autostep м — только низкие пропсы, не скалы",walk:4.6,run:6.8,raftWalkMul:.68,stickRun:.78,raftAccel:12,raftEdgeHold:.6,swim:2.6,jump:6.2,gravity:18,jumpBuffer:.15,coyote:.1,stepWalk:.34,stepRun:.26},A_={meltSec:1.8,rim:{enabled:!0,color:"#6f78d8",width:.03,far:.003,layers:[[.5,.45],[1.4,.18]],tail:1,pow:2},ghostMode:"D",ghostOpacity:.58,mistPuffs:5,fisherAfter:12,mistOpacity:.25,mistColor:"#17151f",eyeColor:"#ffd36a",eyeGlow:2.2,eyeHalo:.8,eyeHaloSize:.26,hipY:1.98,steam:{count:10,opacity:.45,size:3.2,rad:2.2,color:"#9aa6b8"},hipMist:{count:0,opacity:.85,size:1.25,rad:.45,y:-.15,fall:1.4},legCut:.25,tail:{top:2.2,bottom:-.55,mouth:.95,waist:.5,tip:.07,taper:1.25,flare:7,shell:1.18,ridge:.13,sway:.22,twist:24,spin:4.5,tint:"#4f72ad",tintK:.7,color:"#0a0b12",opacity:.85,tipDark:.55,fadeFrom:.9,glow:"#7a78ff",bandGlow:.22,mouthGlow:.45,lean:.08,leanMax:.5},reach:{dist:9,k:1,spread:.55,aimY:1.1,aimUp:.55,aimNear:.45,lookDist:28,lookMax:1.1,lookK:.85,inRate:2.5,outRate:1.5},mistFrom:.3,mistTo:.56,floatHeight:.25,floatBob:.09,floatLean:.035,floatLeanMax:.2,burrowSec:1,riseSec:2.5,diveSec:2.2,sinkDepth:7.5,diveSpeed:3.2,resurfaceSec:6,lurkers:[0,1,2,2,3,3,4,4,5,5,5,5],lurkerScale:[.7,1.35,.9,1.15,.8],spawnBehind:70,waterChase:2.2,landSpeed:3.6,killDistance:4.2,outsideGrace:1.2,watchDistance:24,victimsPerNight:1,botsSafeBeforeCamp:3,minCrew:2,botFleeDist:12,grabFull:3.8,grabShort:2.6},T_=[{name:"Кеша",nameEn:"Kesha",color:"#3fb6a8",kit:"hiker_bot_1"},{name:"Луна",nameEn:"Luna",color:"#c97adf",kit:"hiker_bot_2"}],dv={dawn:W2,fx:X2,features:Z2,revive:q2,mileMeters:$2,river:j2,turbo:Y2,coins:J2,storm:K2,startFrom:Q2,finale:t_,dam:e_,jungle:n_,snow:i_,raftHp:r_,rudder:s_,shop:o_,raft:a_,start:l_,embers:c_,camps:h_,rocks:d_,days:u_,raftCall:f_,dockEvening:p_,nights:m_,audio:g_,lantern:__,trade:v_,bag:x_,fire:y_,trees:M_,survival:S_,stamina:w_,camera:b_,fishing:E_,player:C_,monster:A_,bots:T_};export{Dc as $,Ps as A,dv as B,nv as C,mf as D,hd as E,$_ as F,nn as G,De as H,N_ as I,ko as J,qn as K,vr as L,hv as M,Mr as N,fe as O,Dh as P,Je as Q,Io as R,Vt as S,F_ as T,Su as U,et as V,sv as W,on as X,Mu as Y,rf as Z,_n as _,Oe as a,a2 as a$,ne as a0,U_ as a1,ze as a2,O_ as a3,Xc as a4,H_ as a5,z_ as a6,Nr as a7,k_ as a8,vh as a9,Xt as aA,iv as aB,Fc as aC,dd as aD,ud as aE,q_ as aF,$c as aG,uh as aH,B_ as aI,fu as aJ,$a as aK,hh as aL,S2 as aM,M2 as aN,y2 as aO,x2 as aP,v2 as aQ,_2 as aR,g2 as aS,m2 as aT,p2 as aU,f2 as aV,u2 as aW,d2 as aX,h2 as aY,c2 as aZ,l2 as a_,Wc as aa,Hl as ab,mu as ac,ds as ad,ca as ae,ms as af,Me as ag,xs as ah,vs as ai,As as aj,Jt as ak,Pn as al,Cs as am,kn as an,Mn as ao,Z_ as ap,Jc as aq,V_ as ar,Es as as,jc as at,X_ as au,Ia as av,Yc as aw,_r as ax,We as ay,lh as az,D_ as b,o2 as b0,s2 as b1,r2 as b2,i2 as b3,n2 as b4,e2 as b5,t2 as b6,Qg as b7,Kg as b8,Jg as b9,bg as bA,wg as bB,Sg as bC,Mg as bD,yg as bE,xg as bF,G_ as bG,nh as bH,ah as bI,Te as bJ,dh as bK,I_ as bL,Y_ as bM,Kt as bN,ch as bO,Ti as bP,zc as bQ,In as bR,fh as bS,rv as bT,Yg as ba,jg as bb,$g as bc,qg as bd,Zg as be,Xg as bf,Wg as bg,Gg as bh,Vg as bi,zg as bj,Hg as bk,Og as bl,Ng as bm,Ug as bn,Bg as bo,Dg as bp,kg as bq,Ig as br,Pg as bs,Lg as bt,Fg as bu,Rg as bv,Tg as bw,Ag as bx,Cg as by,Eg as bz,Ie as c,ge as d,Ge as e,cv as f,P_ as g,L_ as h,tv as i,W_ as j,Bt as k,av as l,Li as m,J_ as n,K_ as o,Q_ as p,Wt as q,lv as r,ov as s,F as t,Cl as u,j_ as v,vg as w,ev as x,uu as y,$n as z};
