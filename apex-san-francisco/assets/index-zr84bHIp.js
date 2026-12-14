const rn="srgb",Di="srgb-linear",Oa="linear",nt="srgb";const Ps="300 es";class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,o=a.length;r<o;r++)a[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nr=Math.PI/180,jr=180/Math.PI;function Bn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Ge(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function La(i,e,t){return(1-t)*i+t*e}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wc={clamp:Ge,lerp:La};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*a+e.x,this.y=r*a+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,o,s){let c=n[a+0],l=n[a+1],h=n[a+2],u=n[a+3];const f=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(s===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(s===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==f||l!==d||h!==g){let m=1-s;const p=c*f+l*d+h*g+u*b,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const w=Math.sqrt(E),A=Math.atan2(w,p*y);m=Math.sin(m*A)/w,s=Math.sin(s*A)/w}const v=s*y;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+b*v,m===1-s){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,a,r,o){const s=n[a],c=n[a+1],l=n[a+2],h=n[a+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=s*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-s*d,e[t+2]=l*g+h*d+s*f-c*u,e[t+3]=h*g-s*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,o=e._order,s=Math.cos,c=Math.sin,l=s(n/2),h=s(a/2),u=s(r/2),f=c(n/2),d=c(a/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],o=t[1],s=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+s+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-a)*d}else if(n>s&&n>u){const d=2*Math.sqrt(1+n-s-u);this._w=(h-c)/d,this._x=.25*d,this._y=(a+o)/d,this._z=(r+l)/d}else if(s>u){const d=2*Math.sqrt(1+s-n-u);this._w=(r-l)/d,this._x=(a+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-s);this._w=(o-a)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,o=e._w,s=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*s+a*l-r*c,this._y=a*h+o*c+r*s-n*l,this._z=r*h+o*l+n*c-a*s,this._w=o*h-n*s-a*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,a=this._y,r=this._z,o=this._w;let s=o*e._w+n*e._x+a*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=n,this._y=a,this._z=r,this;const c=1-s*s;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*a+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,s),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=a*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ds.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ds.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,o=e.y,s=e.z,c=e.w,l=2*(o*a-s*n),h=2*(s*t-r*a),u=2*(r*n-o*t);return this.x=t+c*l+o*u-s*h,this.y=n+c*h+s*l-r*u,this.z=a+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,o=t.x,s=t.y,c=t.z;return this.x=a*c-r*s,this.y=r*o-n*c,this.z=n*s-a*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new k,Ds=new It;class Be{constructor(e,t,n,a,r,o,s,c,l){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,o,s,c,l)}set(e,t,n,a,r,o,s,c,l){const h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,o=n[0],s=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=a[0],m=a[3],p=a[6],y=a[1],E=a[4],v=a[7],w=a[2],A=a[5],D=a[8];return r[0]=o*b+s*y+c*w,r[3]=o*m+s*E+c*A,r[6]=o*p+s*v+c*D,r[1]=l*b+h*y+u*w,r[4]=l*m+h*E+u*A,r[7]=l*p+h*v+u*D,r[2]=f*b+d*y+g*w,r[5]=f*m+d*E+g*A,r[8]=f*p+d*v+g*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],o=e[4],s=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*s*l-n*r*h+n*s*c+a*r*l-a*o*c}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],o=e[4],s=e[5],c=e[6],l=e[7],h=e[8],u=h*o-s*l,f=s*c-h*r,d=l*r-o*c,g=t*u+n*f+a*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(a*l-h*n)*b,e[2]=(s*n-a*o)*b,e[3]=f*b,e[4]=(h*t-a*c)*b,e[5]=(a*r-s*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,o,s){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*s)+o+e,-a*l,a*c,-a*(-l*o+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(ar.makeScale(e,t)),this}rotate(e){return this.premultiply(ar.makeRotation(-e)),this}translate(e,t){return this.premultiply(ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ar=new Be;function Bo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rc(){const i=ta("canvas");return i.style.display="block",i}const Ls={};function na(i){i in Ls||(Ls[i]=!0,console.warn(i))}function Cc(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Fs=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Us=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pc(){const i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(a,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(a.r=En(a.r),a.g=En(a.g),a.b=En(a.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(a.r=Pi(a.r),a.g=Pi(a.g),a.b=Pi(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?Oa:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,o){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return na("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return na("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:e,whitePoint:n,transfer:Oa,toXYZ:Fs,fromXYZ:Us,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Fs,fromXYZ:Us,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const Je=Pc();function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hi;class Dc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=ta("canvas")),hi.width=e.width,hi.height=e.height;const a=hi.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let o=0;o<r.length;o++)r[o]=En(r[o]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(En(t[n]/255)*255):t[n]=En(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lc=0;class ns{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?r.push(rr(a[o].image)):r.push(rr(a[o]))}else r=rr(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function rr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fc=0;const sr=new k;class Lt extends Ni{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=1001,a=1001,r=1006,o=1008,s=1023,c=1009,l=Lt.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=Bn(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=300;Lt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,a=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*a+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*a+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*a+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*a+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,v=(d+1)/2,w=(p+1)/2,A=(h+f)/4,D=(u+b)/4,L=(g+m)/4;return E>v&&E>w?E<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(E),a=A/n,r=D/n):v>w?v<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(v),n=A/a,r=L/a):w<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(w),n=D/r,a=L/r),this.set(n,a,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-b)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uc extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const a={width:e,height:t,depth:n.depth},r=new Lt(a);this.textures=[];const o=n.count;for(let s=0;s<o;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ko extends Lt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ic extends Lt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hn{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=r.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const a=e.children;for(let r=0,o=a.length;r<o;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hi),ha.subVectors(this.max,Hi),ui.subVectors(e.a,Hi),fi.subVectors(e.b,Hi),di.subVectors(e.c,Hi),Pn.subVectors(fi,ui),Dn.subVectors(di,fi),Xn.subVectors(ui,di);let t=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-Xn.z,Xn.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,Xn.z,0,-Xn.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-Xn.y,Xn.x,0];return!or(t,ui,fi,di,ha)||(t=[1,0,0,0,1,0,0,0,1],!or(t,ui,fi,di,ha))?!1:(ua.crossVectors(Pn,Dn),t=[ua.x,ua.y,ua.z],or(t,ui,fi,di,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _n=[new k,new k,new k,new k,new k,new k,new k,new k],on=new k,la=new Hn,ui=new k,fi=new k,di=new k,Pn=new k,Dn=new k,Xn=new k,Hi=new k,ha=new k,ua=new k,jn=new k;function or(i,e,t,n,a){for(let r=0,o=i.length-3;r<=o;r+=3){jn.fromArray(i,r);const s=a.x*Math.abs(jn.x)+a.y*Math.abs(jn.y)+a.z*Math.abs(jn.z),c=e.dot(jn),l=t.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>s)return!1}return!0}const Nc=new Hn,Vi=new k,cr=new k;class aa{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nc.setFromPoints(e).getCenter(n);let a=0;for(let r=0,o=e.length;r<o;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);const t=Vi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Vi,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(cr)),this.expandByPoint(Vi.copy(e.center).sub(cr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const vn=new k,lr=new k,fa=new k,Ln=new k,hr=new k,da=new k,ur=new k;class zo{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){lr.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(lr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),s=Ln.dot(this.direction),c=-Ln.dot(fa),l=Ln.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-s,f=o*s-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const b=1/h;u*=b,f*=b,d=u*(u+o*f+2*s)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+s)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+s)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+s)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+s)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+s)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(lr).addScaledVector(fa,f),d}intersectSphere(e,t){vn.subVectors(e.center,this.origin);const n=vn.dot(this.direction),a=vn.dot(vn)-n*n,r=e.radius*e.radius;if(a>r)return null;const o=Math.sqrt(r-a),s=n-o,c=n+o;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,o,s,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,a=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,a=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>a||((r>n||isNaN(n))&&(n=r),(o<a||isNaN(a))&&(a=o),u>=0?(s=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(s=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||s>a)||((s>n||n!==n)&&(n=s),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,a,r){hr.subVectors(t,e),da.subVectors(n,e),ur.crossVectors(hr,da);let o=this.direction.dot(ur),s;if(o>0){if(a)return null;s=1}else if(o<0)s=-1,o=-o;else return null;Ln.subVectors(this.origin,e);const c=s*this.direction.dot(da.crossVectors(Ln,da));if(c<0)return null;const l=s*this.direction.dot(hr.cross(Ln));if(l<0||c+l>o)return null;const h=-s*Ln.dot(ur);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,a,r,o,s,c,l,h,u,f,d,g,b,m){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,o,s,c,l,h,u,f,d,g,b,m)}set(e,t,n,a,r,o,s,c,l,h,u,f,d,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=a,p[1]=r,p[5]=o,p[9]=s,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,a=1/pi.setFromMatrixColumn(e,0).length(),r=1/pi.setFromMatrixColumn(e,1).length(),o=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,o=Math.cos(n),s=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,g=s*h,b=s*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-s*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*s,t[4]=g*s-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-s,t[2]=d*s-g,t[6]=b+f*s,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*s,t[4]=-o*u,t[8]=g+d*s,t[1]=d+g*s,t[5]=o*h,t[9]=b-f*s,t[2]=-o*l,t[6]=s,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=s*h,b=s*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=s*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=s*c,b=s*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-s*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=s*c,b=s*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=s*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oc,e,Bc)}lookAt(e,t,n){const a=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Fn.crossVectors(n,Yt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Fn.crossVectors(n,Yt)),Fn.normalize(),pa.crossVectors(Yt,Fn),a[0]=Fn.x,a[4]=pa.x,a[8]=Yt.x,a[1]=Fn.y,a[5]=pa.y,a[9]=Yt.y,a[2]=Fn.z,a[6]=pa.z,a[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,o=n[0],s=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],y=n[3],E=n[7],v=n[11],w=n[15],A=a[0],D=a[4],L=a[8],S=a[12],M=a[1],C=a[5],F=a[9],U=a[13],N=a[2],G=a[6],H=a[10],K=a[14],V=a[3],ie=a[7],oe=a[11],me=a[15];return r[0]=o*A+s*M+c*N+l*V,r[4]=o*D+s*C+c*G+l*ie,r[8]=o*L+s*F+c*H+l*oe,r[12]=o*S+s*U+c*K+l*me,r[1]=h*A+u*M+f*N+d*V,r[5]=h*D+u*C+f*G+d*ie,r[9]=h*L+u*F+f*H+d*oe,r[13]=h*S+u*U+f*K+d*me,r[2]=g*A+b*M+m*N+p*V,r[6]=g*D+b*C+m*G+p*ie,r[10]=g*L+b*F+m*H+p*oe,r[14]=g*S+b*U+m*K+p*me,r[3]=y*A+E*M+v*N+w*V,r[7]=y*D+E*C+v*G+w*ie,r[11]=y*L+E*F+v*H+w*oe,r[15]=y*S+E*U+v*K+w*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],o=e[1],s=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-a*l*u-r*s*f+n*l*f+a*s*d-n*c*d)+b*(+t*c*d-t*l*f+r*o*f-a*o*d+a*l*h-r*c*h)+m*(+t*l*u-t*s*d-r*o*u+n*o*d+r*s*h-n*l*h)+p*(-a*s*h-t*c*u+t*s*f+a*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],o=e[4],s=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],y=u*m*l-b*f*l+b*c*d-s*m*d-u*c*p+s*f*p,E=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*b*l-g*u*l+g*s*d-o*b*d-h*s*p+o*u*p,w=g*u*c-h*b*c-g*s*f+o*b*f+h*s*m-o*u*m,A=t*y+n*E+a*v+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/A;return e[0]=y*D,e[1]=(b*f*r-u*m*r-b*a*d+n*m*d+u*a*p-n*f*p)*D,e[2]=(s*m*r-b*c*r+b*a*l-n*m*l-s*a*p+n*c*p)*D,e[3]=(u*c*r-s*f*r-u*a*l+n*f*l+s*a*d-n*c*d)*D,e[4]=E*D,e[5]=(h*m*r-g*f*r+g*a*d-t*m*d-h*a*p+t*f*p)*D,e[6]=(g*c*r-o*m*r-g*a*l+t*m*l+o*a*p-t*c*p)*D,e[7]=(o*f*r-h*c*r+h*a*l-t*f*l-o*a*d+t*c*d)*D,e[8]=v*D,e[9]=(g*u*r-h*b*r-g*n*d+t*b*d+h*n*p-t*u*p)*D,e[10]=(o*b*r-g*s*r+g*n*l-t*b*l-o*n*p+t*s*p)*D,e[11]=(h*s*r-o*u*r-h*n*l+t*u*l+o*n*d-t*s*d)*D,e[12]=w*D,e[13]=(h*b*a-g*u*a+g*n*f-t*b*f-h*n*m+t*u*m)*D,e[14]=(g*s*a-o*b*a-g*n*c+t*b*c+o*n*m-t*s*m)*D,e[15]=(o*u*a-h*s*a+h*n*c-t*u*c-o*n*f+t*s*f)*D,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,o=e.x,s=e.y,c=e.z,l=r*o,h=r*s;return this.set(l*o+n,l*s-a*c,l*c+a*s,0,l*s+a*c,h*s+n,h*c-a*o,0,l*c-a*s,h*c+a*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,o){return this.set(1,n,r,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,o=t._y,s=t._z,c=t._w,l=r+r,h=o+o,u=s+s,f=r*l,d=r*h,g=r*u,b=o*h,m=o*u,p=s*u,y=c*l,E=c*h,v=c*u,w=n.x,A=n.y,D=n.z;return a[0]=(1-(b+p))*w,a[1]=(d+v)*w,a[2]=(g-E)*w,a[3]=0,a[4]=(d-v)*A,a[5]=(1-(f+p))*A,a[6]=(m+y)*A,a[7]=0,a[8]=(g+E)*D,a[9]=(m-y)*D,a[10]=(1-(f+b))*D,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;let r=pi.set(a[0],a[1],a[2]).length();const o=pi.set(a[4],a[5],a[6]).length(),s=pi.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],cn.copy(this);const l=1/r,h=1/o,u=1/s;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=s,this}makePerspective(e,t,n,a,r,o,s=2e3,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-a),f=(t+e)/(t-e),d=(n+a)/(n-a);let g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(s===2e3)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(s===2001)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,o,s=2e3,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-a),f=-(t+e)/(t-e),d=-(n+a)/(n-a);let g,b;if(c)g=1/(o-r),b=o/(o-r);else if(s===2e3)g=-2/(o-r),b=-(o+r)/(o-r);else if(s===2001)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const pi=new k,cn=new Qe,Oc=new k(0,0,0),Bc=new k(1,1,1),Fn=new k,pa=new k,Yt=new k,Is=new Qe,Ns=new It;class Tn{constructor(e=0,t=0,n=0,a=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],o=a[4],s=a[8],c=a[1],l=a[5],h=a[9],u=a[2],f=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(Ge(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Is.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Is,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ns.setFromEuler(this),this.setFromQuaternion(Ns,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class Go{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kc=0;const Os=new k,mi=new It,xn=new Qe,ma=new k,Wi=new k,zc=new k,Gc=new It,Bs=new k(1,0,0),ks=new k(0,1,0),zs=new k(0,0,1),Gs={type:"added"},Hc={type:"removed"},gi={type:"childadded",child:null},fr={type:"childremoved",child:null};class $t extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new k,t=new Tn,n=new It,a=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Be}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(Bs,e)}rotateY(e){return this.rotateOnAxis(ks,e)}rotateZ(e){return this.rotateOnAxis(zs,e)}translateOnAxis(e,t){return Os.copy(e).applyQuaternion(this.quaternion),this.position.add(Os.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bs,e)}translateY(e){return this.translateOnAxis(ks,e)}translateZ(e){return this.translateOnAxis(zs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Wi,ma,this.up):xn.lookAt(ma,Wi,this.up),this.quaternion.setFromRotationMatrix(xn),a&&(xn.extractRotation(a.matrixWorld),mi.setFromRotationMatrix(xn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gs),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hc),fr.child=e,this.dispatchEvent(fr),fr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gs),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,e,zc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Gc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const c=s.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let c=0,l=this.material.length;c<l;c++)s.push(r(e.materials,this.material[c]));a.material=s}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){const c=this.animations[s];a.animations.push(r(e.animations,c))}}if(t){const s=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);s.length>0&&(n.geometries=s),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=a,n;function o(s){const c=[];for(const l in s){const h=s[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}$t.DEFAULT_UP=new k(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new k,Mn=new k,dr=new k,Sn=new k,bi=new k,_i=new k,Hs=new k,pr=new k,mr=new k,gr=new k,br=new pt,_r=new pt,vr=new pt;class hn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),ln.subVectors(e,t),a.cross(ln);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){ln.subVectors(a,t),Mn.subVectors(n,t),dr.subVectors(e,t);const o=ln.dot(ln),s=ln.dot(Mn),c=ln.dot(dr),l=Mn.dot(Mn),h=Mn.dot(dr),u=o*l-s*s;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-s*h)*f,g=(o*h-s*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,a,r,o,s,c){return this.getBarycoord(e,t,n,a,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(o,Sn.y),c.addScaledVector(s,Sn.z),c)}static getInterpolatedAttribute(e,t,n,a,r,o){return br.setScalar(0),_r.setScalar(0),vr.setScalar(0),br.fromBufferAttribute(e,t),_r.fromBufferAttribute(e,n),vr.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(br,r.x),o.addScaledVector(_r,r.y),o.addScaledVector(vr,r.z),o}static isFrontFacing(e,t,n,a){return ln.subVectors(n,t),Mn.subVectors(e,t),ln.cross(Mn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),ln.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let o,s;bi.subVectors(a,n),_i.subVectors(r,n),pr.subVectors(e,n);const c=bi.dot(pr),l=_i.dot(pr);if(c<=0&&l<=0)return t.copy(n);mr.subVectors(e,a);const h=bi.dot(mr),u=_i.dot(mr);if(h>=0&&u<=h)return t.copy(a);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(bi,o);gr.subVectors(e,r);const d=bi.dot(gr),g=_i.dot(gr);if(g>=0&&d<=g)return t.copy(r);const b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return s=l/(l-g),t.copy(n).addScaledVector(_i,s);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Hs.subVectors(r,a),s=(u-h)/(u-h+(d-g)),t.copy(a).addScaledVector(Hs,s);const p=1/(m+b+f);return o=b*p,s=f*p,t.copy(n).addScaledVector(bi,o).addScaledVector(_i,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ho={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ga={h:0,s:0,l:0};function xr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Je.workingColorSpace){if(e=Ac(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xr(o,r,e+1/3),this.g=xr(o,r,e),this.b=xr(o,r,e-1/3)}return Je.colorSpaceToWorking(this,a),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=Ho[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Je.workingToColorSpace(Ut.copy(this),e),Math.round(Ge(Ut.r*255,0,255))*65536+Math.round(Ge(Ut.g*255,0,255))*256+Math.round(Ge(Ut.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,a=Ut.g,r=Ut.b,o=Math.max(n,a,r),s=Math.min(n,a,r);let c,l;const h=(s+o)/2;if(s===o)c=0,l=0;else{const u=o-s;switch(l=h<=.5?u/(o+s):u/(2-o-s),o){case n:c=(a-r)/u+(a<r?6:0);break;case a:c=(r-n)/u+2;break;case r:c=(n-a)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=rn){Je.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,a=Ut.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(ga);const n=La(Un.h,ga.h,t),a=La(Un.s,ga.s,t),r=La(Un.l,ga.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new qe;qe.NAMES=Ho;let Vc=0;class Ha extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const o=[];for(const s in r){const c=r[s];delete c.metadata,o.push(c)}return o}if(t){const r=a(e.textures),o=a(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Va extends Ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new k,ba=new je;let Wc=0;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),a=it(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),a=it(a,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Vo extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wo extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Dt extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let qc=0;const an=new Qe,Mr=new $t,vi=new k,Kt=new Hn,qi=new Hn,Ct=new k;class Vt extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bo(e)?Wo:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Mr.lookAt(e),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const o=e[a];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const s=t[r];qi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(Kt.min,qi.min),Kt.expandByPoint(Ct),Ct.addVectors(Kt.max,qi.max),Kt.expandByPoint(Ct)):(Kt.expandByPoint(qi.min),Kt.expandByPoint(qi.max))}Kt.getCenter(n);let a=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const s=t[r],c=this.morphTargetsRelative;for(let l=0,h=s.count;l<h;l++)Ct.fromBufferAttribute(s,l),c&&(vi.fromBufferAttribute(e,l),Ct.add(vi)),a=Math.max(a,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),s=[],c=[];for(let L=0;L<n.count;L++)s[L]=new k,c[L]=new k;const l=new k,h=new k,u=new k,f=new je,d=new je,g=new je,b=new k,m=new k;function p(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),s[L].add(b),s[S].add(b),s[M].add(b),c[L].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,S=y.length;L<S;++L){const M=y[L],C=M.start,F=M.count;for(let U=C,N=C+F;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const E=new k,v=new k,w=new k,A=new k;function D(L){w.fromBufferAttribute(a,L),A.copy(w);const S=s[L];E.copy(S),E.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(A,S);const C=v.dot(c[L])<0?-1:1;o.setXYZW(L,E.x,E.y,E.z,C)}for(let L=0,S=y.length;L<S;++L){const M=y[L],C=M.start,F=M.count;for(let U=C,N=C+F;U<N;U+=3)D(e.getX(U+0)),D(e.getX(U+1)),D(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const a=new k,r=new k,o=new k,s=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(a,r),h.cross(u),s.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),s.add(h),c.add(h),l.add(h),n.setXYZ(g,s.x,s.y,s.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)a.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(a,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(s,c){const l=s.array,h=s.itemSize,u=s.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let b=0,m=c.length;b<m;b++){s.isInterleavedBufferAttribute?d=c[b]*s.data.stride+s.offset:d=c[b]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ht(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,a=this.attributes;for(const s in a){const c=a[s],l=e(c,n);t.setAttribute(s,l)}const r=this.morphAttributes;for(const s in r){const c=[],l=r[s];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,c=o.length;s<c;s++){const l=o[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const a={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(a[c]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const l in a){const h=a[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vs=new Qe,Yn=new zo,_a=new aa,Ws=new k,va=new k,xa=new k,Ma=new k,Sr=new k,Sa=new k,qs=new k,ya=new k;class yt extends $t{constructor(e=new Vt,t=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){const s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const s=this.morphTargetInfluences;if(r&&s){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=s[c],u=r[c];h!==0&&(Sr.fromBufferAttribute(u,e),o?Sa.addScaledVector(Sr,h):Sa.addScaledVector(Sr.sub(t),h))}t.add(Sa)}return t}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Yn.copy(e.ray).recast(e.near),!(_a.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(_a,Ws)===null||Yn.origin.distanceToSquared(Ws)>(e.far-e.near)**2))&&(Vs.copy(r).invert(),Yn.copy(e.ray).applyMatrix4(Vs),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,n){let a;const r=this.geometry,o=this.material,s=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(s.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=E;v<w;v+=3){const A=s.getX(v),D=s.getX(v+1),L=s.getX(v+2);a=Ea(this,p,e,n,l,h,u,A,D,L),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,d.start),b=Math.min(s.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const y=s.getX(m),E=s.getX(m+1),v=s.getX(m+2);a=Ea(this,o,e,n,l,h,u,y,E,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=E;v<w;v+=3){const A=v,D=v+1,L=v+2;a=Ea(this,p,e,n,l,h,u,A,D,L),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const y=m,E=m+1,v=m+2;a=Ea(this,o,e,n,l,h,u,y,E,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Xc(i,e,t,n,a,r,o,s){let c;if(e.side===1?c=n.intersectTriangle(o,r,a,!0,s):c=n.intersectTriangle(a,r,o,e.side===0,s),c===null)return null;ya.copy(s),ya.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ya);return l<t.near||l>t.far?null:{distance:l,point:ya.clone(),object:i}}function Ea(i,e,t,n,a,r,o,s,c,l){i.getVertexPosition(s,va),i.getVertexPosition(c,xa),i.getVertexPosition(l,Ma);const h=Xc(i,e,t,n,va,xa,Ma,qs);if(h){const u=new k;hn.getBarycoord(qs,va,xa,Ma,u),a&&(h.uv=hn.getInterpolatedAttribute(a,s,c,l,u,new je)),r&&(h.uv1=hn.getInterpolatedAttribute(r,s,c,l,u,new je)),o&&(h.normal=hn.getInterpolatedAttribute(o,s,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:s,b:c,c:l,normal:new k,materialIndex:0};hn.getNormal(va,xa,Ma,f.normal),h.face=f,h.barycoord=u}return h}class oi extends Vt{constructor(e=1,t=1,n=1,a=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:o};const s=this;a=Math.floor(a),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,a,o,2),g("x","z","y",1,-1,e,n,-t,a,o,3),g("x","y","z",1,-1,e,t,n,a,r,4),g("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(b,m,p,y,E,v,w,A,D,L,S){const M=v/D,C=w/L,F=v/2,U=w/2,N=A/2,G=D+1,H=L+1;let K=0,V=0;const ie=new k;for(let oe=0;oe<H;oe++){const me=oe*C-U;for(let Ue=0;Ue<G;Ue++){const Ve=Ue*M-F;ie[b]=Ve*y,ie[m]=me*E,ie[p]=N,l.push(ie.x,ie.y,ie.z),ie[b]=0,ie[m]=0,ie[p]=A>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ue/D),u.push(1-oe/L),K+=1}}for(let oe=0;oe<L;oe++)for(let me=0;me<D;me++){const Ue=f+me+G*oe,Ve=f+me+G*(oe+1),et=f+(me+1)+G*(oe+1),Xe=f+(me+1)+G*oe;c.push(Ue,Ve,Xe),c.push(Ve,et,Xe),V+=6}s.addGroup(d,V,S),d+=V,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Li(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=Li(i[t]);for(const a in n)e[a]=n[a]}return e}function jc(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qo(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Yc={clone:Li,merge:Gt};var Kc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Et extends Ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kc,this.fragmentShader=Jc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=jc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xo extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new k,Xs=new je,js=new je;class Jt extends Xo{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Xs,js),t.subVectors(js,Xs)}setViewOffset(e,t,n,a,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*a/c,t-=o.offsetY*n/l,a*=o.width/c,n*=o.height/l}const s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const xi=-90,Mi=1;class Qc extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Jt(xi,Mi,e,t);a.layers=this.layers,this.add(a);const r=new Jt(xi,Mi,e,t);r.layers=this.layers,this.add(r);const o=new Jt(xi,Mi,e,t);o.layers=this.layers,this.add(o);const s=new Jt(xi,Mi,e,t);s.layers=this.layers,this.add(s);const c=new Jt(xi,Mi,e,t);c.layers=this.layers,this.add(c);const l=new Jt(xi,Mi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,o,s,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,s,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,o),e.setRenderTarget(n,2,a),e.render(t,s),e.setRenderTarget(n,3,a),e.render(t,c),e.setRenderTarget(n,4,a),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,a),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jo extends Lt{constructor(e=[],t=301,n,a,r,o,s,c,l,h){super(e,t,n,a,r,o,s,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zc extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new jo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new oi(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const o=new yt(a,r),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Qc(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,a);e.setRenderTarget(r)}}class wi extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $c={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,o=null;const s=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent($c)))}return s!==null&&(s.visible=a!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class el extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class tl{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zt=new k;class Zi{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),a=it(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),a=it(a,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yo extends Lt{constructor(e=null,t=1,n=1,a,r,o,s,c,l=1003,h=1003,u,f){super(null,o,s,c,l,h,a,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ia extends Ht{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Si=new Qe,Ys=new Qe,Ta=[],Ks=new Hn,nl=new Qe,Xi=new yt,ji=new aa;class is extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,nl)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Si),Ks.copy(e.boundingBox).applyMatrix4(Si),this.boundingBox.union(Ks)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new aa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Si),ji.copy(e.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let s=0;s<n.length;s++)n[s]=a[o+s]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),e.ray.intersectsSphere(ji)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Si),Ys.multiplyMatrices(n,Si),Xi.matrixWorld=Ys,Xi.raycast(e,Ta);for(let o=0,s=Ta.length;o<s;o++){const c=Ta[o];c.instanceId=r,c.object=this,t.push(c)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(a*this.count),a,this.count,1028,1015));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const s=this.geometry.morphTargetsRelative?1:1-o,c=a*e;r[c]=s,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Er=new k,il=new k,al=new Be;class ei{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=Er.subVectors(n,t).cross(il.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Er),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||al.getNormalMatrix(e),a=this.coplanarPoint(Er).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new aa,rl=new je(.5,.5),Aa=new k;class Ko{constructor(e=new ei,t=new ei,n=new ei,a=new ei,r=new ei,o=new ei){this.planes=[e,t,n,a,r,o]}set(e,t,n,a,r,o){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(a),s[4].copy(r),s[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const a=this.planes,r=e.elements,o=r[0],s=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],y=r[12],E=r[13],v=r[14],w=r[15];if(a[0].setComponents(l-o,d-h,p-g,w-y).normalize(),a[1].setComponents(l+o,d+h,p+g,w+y).normalize(),a[2].setComponents(l+s,d+u,p+b,w+E).normalize(),a[3].setComponents(l-s,d-u,p-b,w-E).normalize(),n)a[4].setComponents(c,f,m,v).normalize(),a[5].setComponents(l-c,d-f,p-m,w-v).normalize();else if(a[4].setComponents(l-c,d-f,p-m,w-v).normalize(),t===2e3)a[5].setComponents(l+c,d+f,p+m,w+v).normalize();else if(t===2001)a[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);const t=rl.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Aa.x=a.normal.x>0?e.max.x:e.min.x,Aa.y=a.normal.y>0?e.max.y:e.min.y,Aa.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sl extends Lt{constructor(e,t,n,a,r,o,s,c,l){super(e,t,n,a,r,o,s,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends Lt{constructor(e,t,n=1014,a,r,o,s=1003,c=1003,l,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,a,r,o,s,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jo extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ra extends Vt{constructor(e=1,t=1,n=1,a=32,r=1,o=!1,s=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:c};const l=this;a=Math.floor(a),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const b=[],m=n/2;let p=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function y(){const v=new k,w=new k;let A=0;const D=(t-e)/n;for(let L=0;L<=r;L++){const S=[],M=L/r,C=M*(t-e)+e;for(let F=0;F<=a;F++){const U=F/a,N=U*c+s,G=Math.sin(N),H=Math.cos(N);w.x=C*G,w.y=-M*n+m,w.z=C*H,u.push(w.x,w.y,w.z),v.set(G,D,H).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-M),S.push(g++)}b.push(S)}for(let L=0;L<a;L++)for(let S=0;S<r;S++){const M=b[S][L],C=b[S+1][L],F=b[S+1][L+1],U=b[S][L+1];(e>0||S!==0)&&(h.push(M,C,U),A+=3),(t>0||S!==r-1)&&(h.push(C,F,U),A+=3)}l.addGroup(p,A,0),p+=A}function E(v){const w=g,A=new je,D=new k;let L=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let F=1;F<=a;F++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const C=g;for(let F=0;F<=a;F++){const N=F/a*c+s,G=Math.cos(N),H=Math.sin(N);D.x=S*H,D.y=m*M,D.z=S*G,u.push(D.x,D.y,D.z),f.push(0,M,0),A.x=G*.5+.5,A.y=H*.5*M+.5,d.push(A.x,A.y),g++}for(let F=0;F<a;F++){const U=w+F,N=C+F;v===!0?h.push(N,N+1,U):h.push(N+1,N,U),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ol{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,a=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(a),t.push(r),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let a=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let s=0,c=r-1,l;for(;s<=c;)if(a=Math.floor(s+(c-s)/2),l=n[a]-o,l<0)s=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===o)return a/(r-1);const h=n[a],f=n[a+1]-h,d=(o-h)/f;return(a+d)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const o=this.getPoint(a),s=this.getPoint(r),c=t||(o.isVector2?new je:new k);return c.copy(s).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,a=[],r=[],o=[],s=new k,c=new Qe;for(let d=0;d<=e;d++){const g=d/e;a[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const h=Math.abs(a[0].x),u=Math.abs(a[0].y),f=Math.abs(a[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),s.crossVectors(a[0],n).normalize(),r[0].crossVectors(a[0],s),o[0].crossVectors(a[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),s.crossVectors(a[d-1],a[d]),s.length()>Number.EPSILON){s.normalize();const g=Math.acos(Ge(a[d-1].dot(a[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(s,g))}o[d].crossVectors(a[d],r[d])}if(t===!0){let d=Math.acos(Ge(r[0].dot(r[e]),-1,1));d/=e,a[0].dot(s.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(a[g],d*g)),o[g].crossVectors(a[g],r[g])}return{tangents:a,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function rs(){let i=0,e=0,t=0,n=0;function a(r,o,s,c){i=r,e=s,t=-3*r+3*o-2*s-c,n=2*r-2*o+s+c}return{initCatmullRom:function(r,o,s,c,l){a(o,s,l*(s-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,s,c,l,h,u){let f=(o-r)/l-(s-r)/(l+h)+(s-o)/h,d=(s-o)/h-(c-o)/(h+u)+(c-s)/u;f*=h,d*=h,a(o,s,f,d)},calc:function(r){const o=r*r,s=o*r;return i+e*r+t*o+n*s}}}const wa=new k,Tr=new rs,Ar=new rs,wr=new rs;class cl extends ol{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new k){const n=t,a=this.points,r=a.length,o=(r-(this.closed?0:1))*e;let s=Math.floor(o),c=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:c===0&&s===r-1&&(s=r-2,c=1);let l,h;this.closed||s>0?l=a[(s-1)%r]:(wa.subVectors(a[0],a[1]).add(a[0]),l=wa);const u=a[s%r],f=a[(s+1)%r];if(this.closed||s+2<r?h=a[(s+2)%r]:(wa.subVectors(a[r-1],a[r-2]).add(a[r-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Tr.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,b,m),Ar.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,b,m),wr.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Tr.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ar.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),wr.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Tr.calc(c),Ar.calc(c),wr.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new k().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Cn extends Vt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,o=t/2,s=Math.floor(n),c=Math.floor(a),l=s+1,h=c+1,u=e/s,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let E=0;E<l;E++){const v=E*u-r;g.push(v,-y,0),b.push(0,0,1),m.push(E/s),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<s;y++){const E=y+l*p,v=y+l*(p+1),w=y+1+l*(p+1),A=y+1+l*p;d.push(E,v,A),d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(b,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ss extends Vt{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+s,Math.PI);let l=0;const h=[],u=new k,f=new k,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const y=[],E=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const A=w/t;u.x=-e*Math.cos(a+A*r)*Math.sin(o+E*s),u.y=e*Math.cos(o+E*s),u.z=e*Math.sin(a+A*r)*Math.sin(o+E*s),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(A+v,1-E),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const E=h[p][y+1],v=h[p][y],w=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&d.push(E,v,A),(p!==n-1||c<Math.PI)&&d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(b,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ll extends Ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hl extends Ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Rr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ul{constructor(e,t,n){const a=this;let r=!1,o=0,s=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){s++,r===!1&&a.onStart!==void 0&&a.onStart(h,o,s),r=!0},this.itemEnd=function(h){o++,a.onProgress!==void 0&&a.onProgress(h,o,s),o===s&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fl=new ul;class os{constructor(e){this.manager=e!==void 0?e:fl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}os.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi=new WeakMap;class dl extends os{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Rr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=yi.get(o);u===void 0&&(u=[],yi.set(o,u)),u.push({onLoad:t,onError:a})}return o}const s=ta("img");function c(){h(),t&&t(this);const u=yi.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}yi.delete(this),r.manager.itemEnd(e)}function l(u){h(),a&&a(u),Rr.remove(`image:${e}`);const f=yi.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){s.removeEventListener("load",c,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",c,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Rr.add(`image:${e}`,s),r.manager.itemStart(e),s.src=e,s}}class pl extends os{constructor(e){super(e)}load(e,t,n,a){const r=new Lt,o=new dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(s){r.image=s,r.needsUpdate=!0,t!==void 0&&t(r)},n,a),r}}class Qo extends Xo{constructor(e=-1,t=1,n=1,a=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,o=n+e,s=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,s-=h*this.view.offsetY,c=s-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ml extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class gl extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Js(i,e,t,n){const a=bl(n);switch(t){case 1021:return i*e;case 1028:return i*e/a.components*a.byteLength;case 1029:return i*e/a.components*a.byteLength;case 1030:return i*e*2/a.components*a.byteLength;case 1031:return i*e*2/a.components*a.byteLength;case 1022:return i*e*3/a.components*a.byteLength;case 1023:return i*e*4/a.components*a.byteLength;case 1033:return i*e*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bl(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zo(){let i=null,e=!1,t=null,n=null;function a(r,o){t(r,o),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _l(i){const e=new WeakMap;function t(s,c){const l=s.array,h=s.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),s.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:u}}function n(s,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,s),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const b=u[d];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=e.get(s);c&&(i.deleteBuffer(c.buffer),e.delete(s))}function o(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,s,c),l.version=s.version}}return{get:a,remove:r,update:o}}var vl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xl=`#ifdef USE_ALPHAHASH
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
#endif`,Ml=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,El=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tl=`#ifdef USE_AOMAP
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
#endif`,Al=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wl=`#ifdef USE_BATCHING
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
#endif`,Rl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ll=`#ifdef USE_IRIDESCENCE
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
#endif`,Fl=`#ifdef USE_BUMPMAP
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
#endif`,Ul=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Il=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ol=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hl=`#define PI 3.141592653589793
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
} // validated`,Vl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wl=`vec3 transformedNormal = objectNormal;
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
#endif`,ql=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ql=`#ifdef USE_ENVMAP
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
#endif`,Zl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$l=`#ifdef USE_ENVMAP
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
#endif`,eh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,th=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ih=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ah=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sh=`#ifdef USE_GRADIENTMAP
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
}`,oh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ch=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hh=`uniform bool receiveShadow;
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
#endif`,uh=`#ifdef USE_ENVMAP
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
#endif`,fh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ph=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gh=`PhysicalMaterial material;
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
#endif`,bh=`struct PhysicalMaterial {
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
}`,_h=`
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
#endif`,vh=`#if defined( RE_IndirectDiffuse )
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Th=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ah=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rh=`#if defined( USE_POINTS_UV )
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
#endif`,Ch=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ph=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uh=`#ifdef USE_MORPHTARGETS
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
#endif`,Ih=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gh=`#ifdef USE_NORMALMAP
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
#endif`,Hh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$h=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iu=`float getShadowMask() {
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
}`,au=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,su=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,du=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _u=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vu=`uniform sampler2D t2D;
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
}`,xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eu=`#include <common>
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
}`,Tu=`#if DEPTH_PACKING == 3200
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
}`,Au=`#define DISTANCE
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
}`,wu=`#define DISTANCE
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
}`,Ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pu=`uniform float scale;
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
}`,Du=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Uu=`#define LAMBERT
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
}`,Iu=`#define LAMBERT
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
}`,Nu=`#define MATCAP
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
}`,Ou=`#define MATCAP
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
}`,Bu=`#define NORMAL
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
}`,ku=`#define NORMAL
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
}`,zu=`#define PHONG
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
}`,Gu=`#define PHONG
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
}`,Hu=`#define STANDARD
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
}`,Vu=`#define STANDARD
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
}`,Wu=`#define TOON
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
}`,qu=`#define TOON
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
}`,Xu=`uniform float size;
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
}`,ju=`uniform vec3 diffuse;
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
}`,Yu=`#include <common>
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
}`,Ku=`uniform vec3 color;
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
}`,Ju=`uniform float rotation;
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
}`,Qu=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:vl,alphahash_pars_fragment:xl,alphamap_fragment:Ml,alphamap_pars_fragment:Sl,alphatest_fragment:yl,alphatest_pars_fragment:El,aomap_fragment:Tl,aomap_pars_fragment:Al,batching_pars_vertex:wl,batching_vertex:Rl,begin_vertex:Cl,beginnormal_vertex:Pl,bsdfs:Dl,iridescence_fragment:Ll,bumpmap_pars_fragment:Fl,clipping_planes_fragment:Ul,clipping_planes_pars_fragment:Il,clipping_planes_pars_vertex:Nl,clipping_planes_vertex:Ol,color_fragment:Bl,color_pars_fragment:kl,color_pars_vertex:zl,color_vertex:Gl,common:Hl,cube_uv_reflection_fragment:Vl,defaultnormal_vertex:Wl,displacementmap_pars_vertex:ql,displacementmap_vertex:Xl,emissivemap_fragment:jl,emissivemap_pars_fragment:Yl,colorspace_fragment:Kl,colorspace_pars_fragment:Jl,envmap_fragment:Ql,envmap_common_pars_fragment:Zl,envmap_pars_fragment:$l,envmap_pars_vertex:eh,envmap_physical_pars_fragment:uh,envmap_vertex:th,fog_vertex:nh,fog_pars_vertex:ih,fog_fragment:ah,fog_pars_fragment:rh,gradientmap_pars_fragment:sh,lightmap_pars_fragment:oh,lights_lambert_fragment:ch,lights_lambert_pars_fragment:lh,lights_pars_begin:hh,lights_toon_fragment:fh,lights_toon_pars_fragment:dh,lights_phong_fragment:ph,lights_phong_pars_fragment:mh,lights_physical_fragment:gh,lights_physical_pars_fragment:bh,lights_fragment_begin:_h,lights_fragment_maps:vh,lights_fragment_end:xh,logdepthbuf_fragment:Mh,logdepthbuf_pars_fragment:Sh,logdepthbuf_pars_vertex:yh,logdepthbuf_vertex:Eh,map_fragment:Th,map_pars_fragment:Ah,map_particle_fragment:wh,map_particle_pars_fragment:Rh,metalnessmap_fragment:Ch,metalnessmap_pars_fragment:Ph,morphinstance_vertex:Dh,morphcolor_vertex:Lh,morphnormal_vertex:Fh,morphtarget_pars_vertex:Uh,morphtarget_vertex:Ih,normal_fragment_begin:Nh,normal_fragment_maps:Oh,normal_pars_fragment:Bh,normal_pars_vertex:kh,normal_vertex:zh,normalmap_pars_fragment:Gh,clearcoat_normal_fragment_begin:Hh,clearcoat_normal_fragment_maps:Vh,clearcoat_pars_fragment:Wh,iridescence_pars_fragment:qh,opaque_fragment:Xh,packing:jh,premultiplied_alpha_fragment:Yh,project_vertex:Kh,dithering_fragment:Jh,dithering_pars_fragment:Qh,roughnessmap_fragment:Zh,roughnessmap_pars_fragment:$h,shadowmap_pars_fragment:eu,shadowmap_pars_vertex:tu,shadowmap_vertex:nu,shadowmask_pars_fragment:iu,skinbase_vertex:au,skinning_pars_vertex:ru,skinning_vertex:su,skinnormal_vertex:ou,specularmap_fragment:cu,specularmap_pars_fragment:lu,tonemapping_fragment:hu,tonemapping_pars_fragment:uu,transmission_fragment:fu,transmission_pars_fragment:du,uv_pars_fragment:pu,uv_pars_vertex:mu,uv_vertex:gu,worldpos_vertex:bu,background_vert:_u,background_frag:vu,backgroundCube_vert:xu,backgroundCube_frag:Mu,cube_vert:Su,cube_frag:yu,depth_vert:Eu,depth_frag:Tu,distanceRGBA_vert:Au,distanceRGBA_frag:wu,equirect_vert:Ru,equirect_frag:Cu,linedashed_vert:Pu,linedashed_frag:Du,meshbasic_vert:Lu,meshbasic_frag:Fu,meshlambert_vert:Uu,meshlambert_frag:Iu,meshmatcap_vert:Nu,meshmatcap_frag:Ou,meshnormal_vert:Bu,meshnormal_frag:ku,meshphong_vert:zu,meshphong_frag:Gu,meshphysical_vert:Hu,meshphysical_frag:Vu,meshtoon_vert:Wu,meshtoon_frag:qu,points_vert:Xu,points_frag:ju,shadow_vert:Yu,shadow_frag:Ku,sprite_vert:Ju,sprite_frag:Qu},se={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},pn={basic:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Gt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Gt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Gt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Gt([se.points,se.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Gt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Gt([se.common,se.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Gt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Gt([se.sprite,se.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Gt([se.common,se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Gt([se.lights,se.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};pn.physical={uniforms:Gt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Ra={r:0,b:0,g:0},Jn=new Tn,Zu=new Qe;function $u(i,e,t,n,a,r,o){const s=new qe(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function b(E){let v=!1;const w=g(E);w===null?p(s,c):w&&w.isColor&&(p(w,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,v){const w=g(v);w&&(w.isCubeTexture||w.mapping===306)?(h===void 0&&(h=new yt(new oi(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Li(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Jn.copy(v.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zu.makeRotationFromEuler(Jn)),h.material.toneMapped=Je.getTransfer(w.colorSpace)!==nt,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new yt(new Cn(2,2),new Et({name:"BackgroundMaterial",uniforms:Li(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Je.getTransfer(w.colorSpace)!==nt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,v){E.getRGB(Ra,qo(i)),n.buffers.color.setClear(Ra.r,Ra.g,Ra.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(E,v=1){s.set(E),c=v,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(s,c)},render:b,addToRenderList:m,dispose:y}}function ef(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null);let r=a,o=!1;function s(M,C,F,U,N){let G=!1;const H=u(U,F,C);r!==H&&(r=H,l(r.object)),G=d(M,U,F,N),G&&g(M,U,F,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(M,C,F,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,F){const U=F.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let G=N[C.id];G===void 0&&(G={},N[C.id]=G);let H=G[U];return H===void 0&&(H=f(c()),G[U]=H),H}function f(M){const C=[],F=[],U=[];for(let N=0;N<t;N++)C[N]=0,F[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,C,F,U){const N=r.attributes,G=C.attributes;let H=0;const K=F.getAttributes();for(const V in K)if(K[V].location>=0){const oe=N[V];let me=G[V];if(me===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(M,C,F,U){const N={},G=C.attributes;let H=0;const K=F.getAttributes();for(const V in K)if(K[V].location>=0){let oe=G[V];oe===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));const me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),N[V]=me,H++}r.attributes=N,r.attributesNum=H,r.index=U}function b(){const M=r.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const F=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;F[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),N[M]!==C&&(i.vertexAttribDivisor(M,C),N[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let F=0,U=C.length;F<U;F++)C[F]!==M[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function E(M,C,F,U,N,G,H){H===!0?i.vertexAttribIPointer(M,C,F,N,G):i.vertexAttribPointer(M,C,F,U,N,G)}function v(M,C,F,U){b();const N=U.attributes,G=F.getAttributes(),H=C.defaultAttributeValues;for(const K in G){const V=G[K];if(V.location>=0){let ie=N[K];if(ie===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const oe=ie.normalized,me=ie.itemSize,Ue=e.get(ie);if(Ue===void 0)continue;const Ve=Ue.buffer,et=Ue.type,Xe=Ue.bytesPerElement,Y=et===i.INT||et===i.UNSIGNED_INT||ie.gpuType===1013;if(ie.isInterleavedBufferAttribute){const Q=ie.data,ue=Q.stride,Ce=ie.offset;if(Q.isInstancedInterleavedBuffer){for(let _e=0;_e<V.locationSize;_e++)p(V.location+_e,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<V.locationSize;_e++)m(V.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let _e=0;_e<V.locationSize;_e++)E(V.location+_e,me/V.locationSize,et,oe,ue*Xe,(Ce+me/V.locationSize*_e)*Xe,Y)}else{if(ie.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,ie.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Q=0;Q<V.locationSize;Q++)E(V.location+Q,me/V.locationSize,et,oe,me*Xe,me/V.locationSize*Q*Xe,Y)}}else if(H!==void 0){const oe=H[K];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}y()}function w(){L();for(const M in n){const C=n[M];for(const F in C){const U=C[F];for(const N in U)h(U[N].object),delete U[N];delete C[F]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const F in C){const U=C[F];for(const N in U)h(U[N].object),delete U[N];delete C[F]}delete n[M.id]}function D(M){for(const C in n){const F=n[C];if(F[M.id]===void 0)continue;const U=F[M.id];for(const N in U)h(U[N].object),delete U[N];delete F[M.id]}}function L(){S(),o=!0,r!==a&&(r=a,l(r.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:L,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function tf(i,e,t){let n;function a(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function s(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*f[b];t.update(g,n,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function nf(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(D){return!(D!==1023&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(D){const L=D===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==1009&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==1015&&!L)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function af(i){const e=this;let t=null,n=0,a=!1,r=!1;const o=new ei,s=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||a;return a=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!a||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,E=y*4;let v=p.clippingState||null;c.value=v,v=h(g,f,E,d);for(let w=0;w!==E;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const b=u!==null?u.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=d+b*4,y=f.matrixWorldInverse;s.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=d;E!==b;++E,v+=4)o.copy(u[E]).applyMatrix4(y,s),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function rf(i){let e=new WeakMap;function t(o,s){return s===303?o.mapping=301:s===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const s=o.mapping;if(s===303||s===304)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Zc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",a),t(l.texture,o.mapping)}else return null}}return o}function a(o){const s=o.target;s.removeEventListener("dispose",a);const c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ri=4,Qs=[.125,.215,.35,.446,.526,.582],ni=20,Cr=new Qo,Zs=new qe;let Pr=null,Dr=0,Lr=0,Fr=!1;const ti=(1+Math.sqrt(5))/2,Ei=1/ti,$s=[new k(-ti,Ei,0),new k(ti,Ei,0),new k(-Ei,0,ti),new k(Ei,0,ti),new k(0,ti,-Ei),new k(0,ti,Ei),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],sf=new k;class eo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100,r={}){const{size:o=256,position:s=sf}=r;Pr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,a,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=io(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=no(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pr,Dr,Lr),this._renderer.xr.enabled=Fr,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Di,depthBuffer:!1},a=to(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=to(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=of(r)),this._blurMaterial=cf(r,e,t)}return a}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Cr)}_sceneToCubeUV(e,t,n,a,r){const c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zs),u.toneMapping=0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(a),u.clearDepth(),u.setRenderTarget(null));const b=new Va({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new yt(new oi,b);let p=!1;const y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,p=!0):(b.color.copy(Zs),p=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):v===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const w=this._cubeSize;Ca(a,v*w,E>2?w:0,w,w),u.setRenderTarget(a),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===301||e.mapping===302;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=io()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=no());const r=a?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=e;const c=this._cubeSize;Ca(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Cr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=$s[(a-r-1)%$s.length];this._blur(e,r-1,r,o,s)}t.autoClear=n}_blur(e,t,n,a,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,a,"latitudinal",r),this._halfBlur(o,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,o,s){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new yt(this._lodPlanes[a],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ni-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):ni;m>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);const p=[];let y=0;for(let D=0;D<ni;++D){const L=D/b,S=Math.exp(-L*L/2);p.push(S),D===0?y+=S:D<m&&(y+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",s&&(f.poleAxis.value=s);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const v=this._sizeLods[a],w=3*v*(a>E-Ri?a-E+Ri:0),A=4*(this._cubeSize-v);Ca(t,w,A,3*v,2*v),c.setRenderTarget(t),c.render(u,Cr)}}function of(i){const e=[],t=[],n=[];let a=i;const r=i-Ri+1+Qs.length;for(let o=0;o<r;o++){const s=Math.pow(2,a);t.push(s);let c=1/s;o>i-Ri?c=Qs[o-i+Ri-1]:o===0&&(c=0),n.push(c);const l=1/(s-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,b=3,m=2,p=1,y=new Float32Array(b*g*d),E=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){const D=A%3*2/3-1,L=A>2?0:-1,S=[D,L,0,D+2/3,L,0,D+2/3,L+1,0,D,L,0,D+2/3,L+1,0,D,L+1,0];y.set(S,b*g*A),E.set(f,m*g*A);const M=[A,A,A,A,A,A];v.set(M,p*g*A)}const w=new Vt;w.setAttribute("position",new Ht(y,b)),w.setAttribute("uv",new Ht(E,m)),w.setAttribute("faceIndex",new Ht(v,p)),e.push(w),a>Ri&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function to(i,e,t){const n=new zn(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ca(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function cf(i,e,t){const n=new Float32Array(ni),a=new k(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:cs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function no(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function io(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cs(){return`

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
	`}function lf(i){let e=new WeakMap,t=null;function n(s){if(s&&s.isTexture){const c=s.mapping,l=c===303||c===304,h=c===301||c===302;if(l||h){let u=e.get(s);const f=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==f)return t===null&&(t=new eo(i)),u=l?t.fromEquirectangular(s,u):t.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),u.texture;if(u!==void 0)return u.texture;{const d=s.image;return l&&d&&d.height>0||h&&d&&a(d)?(t===null&&(t=new eo(i)),u=l?t.fromEquirectangular(s):t.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),s.addEventListener("dispose",r),u.texture):null}}}return s}function a(s){let c=0;const l=6;for(let h=0;h<l;h++)s[h]!==void 0&&c++;return c===l}function r(s){const c=s.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&na("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function uf(i,e,t,n){const a={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete a[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function s(u,f){return a[f.id]===!0||(f.addEventListener("dispose",o),a[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let b=0;if(d!==null){const y=d.array;b=d.version;for(let E=0,v=y.length;E<v;E+=3){const w=y[E+0],A=y[E+1],D=y[E+2];f.push(w,A,A,D,D,w)}}else if(g!==void 0){const y=g.array;b=g.version;for(let E=0,v=y.length/3-1;E<v;E+=3){const w=E+0,A=E+1,D=E+2;f.push(w,A,A,D,D,w)}}else return;const m=new(Bo(f)?Wo:Vo)(f,1);m.version=b;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:s,update:c,getWireframeAttribute:h}}function ff(i,e,t){let n;function a(f){n=f}let r,o;function s(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*b[y];t.update(p,n,1)}}this.setMode=a,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function df(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,s){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=s*(r/3);break;case i.LINES:t.lines+=s*(r/2);break;case i.LINE_STRIP:t.lines+=s*(r-1);break;case i.LINE_LOOP:t.lines+=s*r;break;case i.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function pf(i,e,t){const n=new WeakMap,a=new pt;function r(o,s,c){const l=o.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(s);if(f===void 0||f.count!==u){let S=function(){D.dispose(),n.delete(s),s.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,b=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],y=s.morphAttributes.color||[];let E=0;d===!0&&(E=1),g===!0&&(E=2),b===!0&&(E=3);let v=s.attributes.position.count*E,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*w*4*u),D=new ko(A,v,w,u);D.type=1015,D.needsUpdate=!0;const L=E*4;for(let M=0;M<u;M++){const C=m[M],F=p[M],U=y[M],N=v*w*4*M;for(let G=0;G<C.count;G++){const H=G*L;d===!0&&(a.fromBufferAttribute(C,G),A[N+H+0]=a.x,A[N+H+1]=a.y,A[N+H+2]=a.z,A[N+H+3]=0),g===!0&&(a.fromBufferAttribute(F,G),A[N+H+4]=a.x,A[N+H+5]=a.y,A[N+H+6]=a.z,A[N+H+7]=0),b===!0&&(a.fromBufferAttribute(U,G),A[N+H+8]=a.x,A[N+H+9]=a.y,A[N+H+10]=a.z,A[N+H+11]=U.itemSize===4?a.w:1)}}f={count:u,texture:D,size:new je(v,w)},n.set(s,f),s.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];const g=s.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mf(i,e,t,n){let a=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),a.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==l&&(f.update(),a.set(f,l))}return u}function o(){a=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const $o=new Lt,ao=new as(1,1),ec=new ko,tc=new Ic,nc=new jo,ro=[],so=[],oo=new Float32Array(16),co=new Float32Array(9),lo=new Float32Array(4);function Oi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=ro[a];if(r===void 0&&(r=new Float32Array(a),ro[a]=r),e!==0){n.toArray(r,0);for(let o=1,s=0;o!==e;++o)s+=t,i[o].toArray(r,s)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=so[e];t===void 0&&(t=new Int32Array(e),so[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function _f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function xf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;lo.set(n),i.uniformMatrix2fv(this.addr,!1,lo),At(t,n)}}function Mf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;co.set(n),i.uniformMatrix3fv(this.addr,!1,co),At(t,n)}}function Sf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;oo.set(n),i.uniformMatrix4fv(this.addr,!1,oo),At(t,n)}}function yf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ef(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Tf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Af(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function wf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Cf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Pf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Df(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(ao.compareFunction=515,r=ao):r=$o,t.setTexture2D(e||r,a)}function Lf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||tc,a)}function Ff(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||nc,a)}function Uf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||ec,a)}function If(i){switch(i){case 5126:return gf;case 35664:return bf;case 35665:return _f;case 35666:return vf;case 35674:return xf;case 35675:return Mf;case 35676:return Sf;case 5124:case 35670:return yf;case 35667:case 35671:return Ef;case 35668:case 35672:return Tf;case 35669:case 35673:return Af;case 5125:return wf;case 36294:return Rf;case 36295:return Cf;case 36296:return Pf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return Lf;case 35680:case 36300:case 36308:case 36293:return Ff;case 36289:case 36303:case 36311:case 36292:return Uf}}function Nf(i,e){i.uniform1fv(this.addr,e)}function Of(i,e){const t=Oi(e,this.size,2);i.uniform2fv(this.addr,t)}function Bf(i,e){const t=Oi(e,this.size,3);i.uniform3fv(this.addr,t)}function kf(i,e){const t=Oi(e,this.size,4);i.uniform4fv(this.addr,t)}function zf(i,e){const t=Oi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gf(i,e){const t=Oi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hf(i,e){const t=Oi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vf(i,e){i.uniform1iv(this.addr,e)}function Wf(i,e){i.uniform2iv(this.addr,e)}function qf(i,e){i.uniform3iv(this.addr,e)}function Xf(i,e){i.uniform4iv(this.addr,e)}function jf(i,e){i.uniform1uiv(this.addr,e)}function Yf(i,e){i.uniform2uiv(this.addr,e)}function Kf(i,e){i.uniform3uiv(this.addr,e)}function Jf(i,e){i.uniform4uiv(this.addr,e)}function Qf(i,e,t){const n=this.cache,a=e.length,r=Wa(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==a;++o)t.setTexture2D(e[o]||$o,r[o])}function Zf(i,e,t){const n=this.cache,a=e.length,r=Wa(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||tc,r[o])}function $f(i,e,t){const n=this.cache,a=e.length,r=Wa(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||nc,r[o])}function ed(i,e,t){const n=this.cache,a=e.length,r=Wa(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||ec,r[o])}function td(i){switch(i){case 5126:return Nf;case 35664:return Of;case 35665:return Bf;case 35666:return kf;case 35674:return zf;case 35675:return Gf;case 35676:return Hf;case 5124:case 35670:return Vf;case 35667:case 35671:return Wf;case 35668:case 35672:return qf;case 35669:case 35673:return Xf;case 5125:return jf;case 36294:return Yf;case 36295:return Kf;case 36296:return Jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return ed}}class nd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=If(t.type)}}class id{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=td(t.type)}}class ad{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const s=a[r];s.setValue(e,t[s.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function ho(i,e){i.seq.push(e),i.map[e.id]=e}function rd(i,e,t){const n=i.name,a=n.length;for(Ur.lastIndex=0;;){const r=Ur.exec(n),o=Ur.lastIndex;let s=r[1];const c=r[2]==="]",l=r[3];if(c&&(s=s|0),l===void 0||l==="["&&o+2===a){ho(t,l===void 0?new nd(s,i,e):new id(s,i,e));break}else{let u=t.map[s];u===void 0&&(u=new ad(s),ho(t,u)),t=u}}}class Fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const r=e.getActiveUniform(t,a),o=e.getUniformLocation(t,r.name);rd(r,o,this)}}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,o=t.length;r!==o;++r){const s=t[r],c=n[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const o=e[a];o.id in t&&n.push(o)}return n}}function uo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sd=37297;let od=0;function cd(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=a;o<r;o++){const s=o+1;n.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return n.join(`
`)}const fo=new Be;function ld(i){Je._getMatrix(fo,Je.workingColorSpace,i);const e=`mat3( ${fo.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Oa:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function po(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+cd(i.getShaderSource(e),s)}else return r}function hd(i,e){const t=ld(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ud(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pa=new k;function fd(){Je.getLuminanceCoefficients(Pa);const i=Pa.x.toFixed(4),e=Pa.y.toFixed(4),t=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dd(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function pd(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function md(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),o=r.name;let s=1;r.type===i.FLOAT_MAT2&&(s=2),r.type===i.FLOAT_MAT3&&(s=3),r.type===i.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:s}}return t}function Ji(i){return i!==""}function mo(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function go(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yr(i){return i.replace(gd,_d)}const bd=new Map;function _d(i,e){let t=ze[e];if(t===void 0){const n=bd.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yr(t)}const vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bo(i){return i.replace(vd,xd)}function xd(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function _o(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Md(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function Sd(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yd(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function Ed(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Td(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ad(i,e,t,n){const a=i.getContext(),r=t.defines;let o=t.vertexShader,s=t.fragmentShader;const c=Md(t),l=Sd(t),h=yd(t),u=Ed(t),f=Td(t),d=dd(t),g=pd(r),b=a.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ji).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ji).join(`
`),p.length>0&&(p+=`
`)):(m=[_o(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),p=[_o(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ze.tonemapping_pars_fragment:"",t.toneMapping!==0?ud("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,hd("linearToOutputTexel",t.outputColorSpace),fd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),o=Yr(o),o=mo(o,t),o=go(o,t),s=Yr(s),s=mo(s,t),s=go(s,t),o=bo(o),s=bo(s),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ps?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ps?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+m+o,v=y+p+s,w=uo(a,a.VERTEX_SHADER,E),A=uo(a,a.FRAGMENT_SHADER,v);a.attachShader(b,w),a.attachShader(b,A),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function D(C){if(i.debug.checkShaderErrors){const F=a.getProgramInfoLog(b)||"",U=a.getShaderInfoLog(w)||"",N=a.getShaderInfoLog(A)||"",G=F.trim(),H=U.trim(),K=N.trim();let V=!0,ie=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,b,w,A);else{const oe=po(a,w,"vertex"),me=po(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+oe+`
`+me)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||K==="")&&(ie=!1);ie&&(C.diagnostics={runnable:V,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:K,prefix:p}})}a.deleteShader(w),a.deleteShader(A),L=new Fa(a,b),S=md(a,b)}let L;this.getUniforms=function(){return L===void 0&&D(this),L};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(b,sd)),M},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=od++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=A,this}let wd=0;class Rd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Cd(e),t.set(e,n)),n}}class Cd{constructor(e){this.id=wd++,this.code=e,this.usedTimes=0}}function Pd(i,e,t,n,a,r,o){const s=new Go,c=new Rd,l=new Set,h=[],u=a.logarithmicDepthBuffer,f=a.vertexTextures;let d=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,F,U){const N=F.fog,G=U.geometry,H=S.isMeshStandardMaterial?F.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),V=K&&K.mapping===306?K.image.height:null,ie=g[S.type];S.precision!==null&&(d=a.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,me=oe!==void 0?oe.length:0;let Ue=0;G.morphAttributes.position!==void 0&&(Ue=1),G.morphAttributes.normal!==void 0&&(Ue=2),G.morphAttributes.color!==void 0&&(Ue=3);let Ve,et,Xe,Y;if(ie){const Ze=pn[ie];Ve=Ze.vertexShader,et=Ze.fragmentShader}else Ve=S.vertexShader,et=S.fragmentShader,c.update(S),Xe=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);const Q=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,_e=U.isBatchedMesh===!0,He=!!S.map,wt=!!S.matcap,P=!!K,ct=!!S.aoMap,Ne=!!S.lightMap,Le=!!S.bumpMap,ve=!!S.normalMap,lt=!!S.displacementMap,xe=!!S.emissiveMap,ke=!!S.metalnessMap,Rt=!!S.roughnessMap,gt=S.anisotropy>0,T=S.clearcoat>0,_=S.dispersion>0,z=S.iridescence>0,j=S.sheen>0,Z=S.transmission>0,X=gt&&!!S.anisotropyMap,Ee=T&&!!S.clearcoatMap,ae=T&&!!S.clearcoatNormalMap,Me=T&&!!S.clearcoatRoughnessMap,Se=z&&!!S.iridescenceMap,te=z&&!!S.iridescenceThicknessMap,he=j&&!!S.sheenColorMap,De=j&&!!S.sheenRoughnessMap,ye=!!S.specularMap,ce=!!S.specularColorMap,Oe=!!S.specularIntensityMap,I=Z&&!!S.transmissionMap,ne=Z&&!!S.thicknessMap,re=!!S.gradientMap,pe=!!S.alphaMap,$=S.alphaTest>0,J=!!S.alphaHash,be=!!S.extensions;let Ie=0;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ie=i.toneMapping);const rt={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Ve,fragmentShader:et,defines:S.defines,customVertexShaderID:Xe,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:_e,batchingColor:_e&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Di,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:wt,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:V,aoMap:ct,lightMap:Ne,bumpMap:Le,normalMap:ve,displacementMap:f&&lt,emissiveMap:xe,normalMapObjectSpace:ve&&S.normalMapType===1,normalMapTangentSpace:ve&&S.normalMapType===0,metalnessMap:ke,roughnessMap:Rt,anisotropy:gt,anisotropyMap:X,clearcoat:T,clearcoatMap:Ee,clearcoatNormalMap:ae,clearcoatRoughnessMap:Me,dispersion:_,iridescence:z,iridescenceMap:Se,iridescenceThicknessMap:te,sheen:j,sheenColorMap:he,sheenRoughnessMap:De,specularMap:ye,specularColorMap:ce,specularIntensityMap:Oe,transmission:Z,transmissionMap:I,thicknessMap:ne,gradientMap:re,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:$,alphaHash:J,combine:S.combine,mapUv:He&&b(S.map.channel),aoMapUv:ct&&b(S.aoMap.channel),lightMapUv:Ne&&b(S.lightMap.channel),bumpMapUv:Le&&b(S.bumpMap.channel),normalMapUv:ve&&b(S.normalMap.channel),displacementMapUv:lt&&b(S.displacementMap.channel),emissiveMapUv:xe&&b(S.emissiveMap.channel),metalnessMapUv:ke&&b(S.metalnessMap.channel),roughnessMapUv:Rt&&b(S.roughnessMap.channel),anisotropyMapUv:X&&b(S.anisotropyMap.channel),clearcoatMapUv:Ee&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&b(S.sheenRoughnessMap.channel),specularMapUv:ye&&b(S.specularMap.channel),specularColorMapUv:ce&&b(S.specularColorMap.channel),specularIntensityMapUv:Oe&&b(S.specularIntensityMap.channel),transmissionMapUv:I&&b(S.transmissionMap.channel),thicknessMapUv:ne&&b(S.thicknessMap.channel),alphaMapUv:pe&&b(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||gt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(He||pe),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===nt,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),E(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function E(S,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),M.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),S.push(s.mask)}function v(S){const M=g[S.type];let C;if(M){const F=pn[M];C=Yc.clone(F.uniforms)}else C=S.uniforms;return C}function w(S,M){let C;for(let F=0,U=h.length;F<U;F++){const N=h[F];if(N.cacheKey===M){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Ad(i,M,S,r),h.push(C)),C}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function D(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:D,programs:h,dispose:L}}function Dd(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let s=i.get(o);return s===void 0&&(s={},i.set(o,s)),s}function n(o){i.delete(o)}function a(o,s,c){i.get(o)[s]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function Ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xo(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function o(u,f,d,g,b,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function s(u,f,d,g,b,m){const p=o(u,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?a.push(p):t.push(p)}function c(u,f,d,g,b,m){const p=o(u,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?a.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Ld),n.length>1&&n.sort(f||vo),a.length>1&&a.sort(f||vo)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:s,unshift:c,finish:h,sort:l}}function Fd(){let i=new WeakMap;function e(n,a){const r=i.get(n);let o;return r===void 0?(o=new xo,i.set(n,[o])):a>=r.length?(o=new xo,r.push(o)):o=r[a],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ud(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new qe};break;case"SpotLight":t={position:new k,direction:new k,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Id(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Nd=0;function Od(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bd(i){const e=new Ud,t=Id(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const a=new k,r=new Qe,o=new Qe;function s(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,y=0,E=0,v=0,w=0,A=0,D=0;l.sort(Od);for(let S=0,M=l.length;S<M;S++){const C=l[S],F=C.color,U=C.intensity,N=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*U,u+=F.g*U,f+=F.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],U);D++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=H,d++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(F).multiplyScalar(U),H.distance=N,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[b]=H;const K=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,K.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[b]=K.matrix,C.castShadow){const V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[b]=V,n.spotShadowMap[b]=G,v++}b++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(F).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=H,g++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==b||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=D,L.directionalLength=d,L.pointLength=g,L.spotLength=b,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=D,n.version=Nd++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const E=l[p];if(E.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),u++}else if(E.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const v=n.hemi[b];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:s,setupView:c,state:n}}function Mo(i){const e=new Bd(i),t=[],n=[];function a(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function s(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:o}}function kd(i){let e=new WeakMap;function t(a,r=0){const o=e.get(a);let s;return o===void 0?(s=new Mo(i),e.set(a,[s])):r>=o.length?(s=new Mo(i),o.push(s)):s=o[r],s}function n(){e=new WeakMap}return{get:t,dispose:n}}const zd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gd=`uniform sampler2D shadow_pass;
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
}`;function Hd(i,e,t){let n=new Ko;const a=new je,r=new je,o=new pt,s=new ll({depthPacking:3201}),c=new hl,l={},h=t.maxTextureSize,u={0:1,1:0,2:2},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:zd,fragmentShader:Gd}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(A,D,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(0),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==3&&this.type===3,N=p===3&&this.type!==3;for(let G=0,H=A.length;G<H;G++){const K=A[G],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ie=V.getFrameExtents();if(a.multiply(ie),r.copy(V.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/ie.x),a.x=r.x*ie.x,V.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/ie.y),a.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||U===!0||N===!0){const me=this.type!==3?{minFilter:1003,magFilter:1003}:{};V.map!==null&&V.map.dispose(),V.map=new zn(a.x,a.y,me),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const oe=V.getViewportCount();for(let me=0;me<oe;me++){const Ue=V.getViewport(me);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),F.viewport(o),V.updateMatrices(K,me),n=V.getFrustum(),v(D,L,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===3&&y(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function y(A,D){const L=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zn(a.x,a.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(D,null,L,f,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(D,null,L,d,b,null)}function E(A,D,L,S){let M=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)M=C;else if(M=L.isPointLight===!0?c:s,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const F=M.uuid,U=D.uuid;let N=l[F];N===void 0&&(N={},l[F]=N);let G=N[U];G===void 0&&(G=M.clone(),N[U]=G,D.addEventListener("dispose",w)),M=G}if(M.visible=D.visible,M.wireframe=D.wireframe,S===3?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=i.properties.get(M);F.light=L}return M}function v(A,D,L,S,M){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const U=e.update(A),N=A.material;if(Array.isArray(N)){const G=U.groups;for(let H=0,K=G.length;H<K;H++){const V=G[H],ie=N[V.materialIndex];if(ie&&ie.visible){const oe=E(A,ie,S,M);A.onBeforeShadow(i,A,D,L,U,oe,V),i.renderBufferDirect(L,null,U,oe,A,V),A.onAfterShadow(i,A,D,L,U,oe,V)}}}else if(N.visible){const G=E(A,N,S,M);A.onBeforeShadow(i,A,D,L,U,G,null),i.renderBufferDirect(L,null,U,G,A,null),A.onAfterShadow(i,A,D,L,U,G,null)}}const F=A.children;for(let U=0,N=F.length;U<N;U++)v(F[U],D,L,S,M)}function w(A){A.target.removeEventListener("dispose",w);for(const L in l){const S=l[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Vd={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Wd(i,e){function t(){let I=!1;const ne=new pt;let re=null;const pe=new pt(0,0,0,0);return{setMask:function($){re!==$&&!I&&(i.colorMask($,$,$,$),re=$)},setLocked:function($){I=$},setClear:function($,J,be,Ie,rt){rt===!0&&($*=Ie,J*=Ie,be*=Ie),ne.set($,J,be,Ie),pe.equals(ne)===!1&&(i.clearColor($,J,be,Ie),pe.copy(ne))},reset:function(){I=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,ne=!1,re=null,pe=null,$=null;return{setReversed:function(J){if(ne!==J){const be=e.get("EXT_clip_control");J?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=J;const Ie=$;$=null,this.setClear(Ie)}},getReversed:function(){return ne},setTest:function(J){J?Q(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(J){re!==J&&!I&&(i.depthMask(J),re=J)},setFunc:function(J){if(ne&&(J=Vd[J]),pe!==J){switch(J){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=J}},setLocked:function(J){I=J},setClear:function(J){$!==J&&(ne&&(J=1-J),i.clearDepth(J),$=J)},reset:function(){I=!1,re=null,pe=null,$=null,ne=!1}}}function a(){let I=!1,ne=null,re=null,pe=null,$=null,J=null,be=null,Ie=null,rt=null;return{setTest:function(Ze){I||(Ze?Q(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ze){ne!==Ze&&!I&&(i.stencilMask(Ze),ne=Ze)},setFunc:function(Ze,bn,dn){(re!==Ze||pe!==bn||$!==dn)&&(i.stencilFunc(Ze,bn,dn),re=Ze,pe=bn,$=dn)},setOp:function(Ze,bn,dn){(J!==Ze||be!==bn||Ie!==dn)&&(i.stencilOp(Ze,bn,dn),J=Ze,be=bn,Ie=dn)},setLocked:function(Ze){I=Ze},setClear:function(Ze){rt!==Ze&&(i.clearStencil(Ze),rt=Ze)},reset:function(){I=!1,ne=null,re=null,pe=null,$=null,J=null,be=null,Ie=null,rt=null}}}const r=new t,o=new n,s=new a,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,y=null,E=null,v=null,w=null,A=null,D=new qe(0,0,0),L=0,S=!1,M=null,C=null,F=null,U=null,N=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=K>=2);let ie=null,oe={};const me=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Ve=new pt().fromArray(me),et=new pt().fromArray(Ue);function Xe(I,ne,re,pe){const $=new Uint8Array(4),J=i.createTexture();i.bindTexture(I,J),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<re;be++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(ne+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return J}const Y={};Y[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),Q(i.DEPTH_TEST),o.setFunc(3),Le(!1),ve(1),Q(i.CULL_FACE),ct(0);function Q(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ue(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ce(I,ne){return u[I]!==ne?(i.bindFramebuffer(I,ne),u[I]=ne,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function _e(I,ne){let re=d,pe=!1;if(I){re=f.get(ne),re===void 0&&(re=[],f.set(ne,re));const $=I.textures;if(re.length!==$.length||re[0]!==i.COLOR_ATTACHMENT0){for(let J=0,be=$.length;J<be;J++)re[J]=i.COLOR_ATTACHMENT0+J;re.length=$.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function He(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const wt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};wt[103]=i.MIN,wt[104]=i.MAX;const P={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function ct(I,ne,re,pe,$,J,be,Ie,rt,Ze){if(I===0){b===!0&&(ue(i.BLEND),b=!1);return}if(b===!1&&(Q(i.BLEND),b=!0),I!==5){if(I!==m||Ze!==S){if((p!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,v=100),Ze)switch(I){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,E=null,w=null,A=null,D.set(0,0,0),L=0,m=I,S=Ze}return}$=$||ne,J=J||re,be=be||pe,(ne!==p||$!==v)&&(i.blendEquationSeparate(wt[ne],wt[$]),p=ne,v=$),(re!==y||pe!==E||J!==w||be!==A)&&(i.blendFuncSeparate(P[re],P[pe],P[J],P[be]),y=re,E=pe,w=J,A=be),(Ie.equals(D)===!1||rt!==L)&&(i.blendColor(Ie.r,Ie.g,Ie.b,rt),D.copy(Ie),L=rt),m=I,S=!1}function Ne(I,ne){I.side===2?ue(i.CULL_FACE):Q(i.CULL_FACE);let re=I.side===1;ne&&(re=!re),Le(re),I.blending===1&&I.transparent===!1?ct(0):ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const pe=I.stencilWrite;s.setTest(pe),pe&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function ve(I){I!==0?(Q(i.CULL_FACE),I!==C&&(I===1?i.cullFace(i.BACK):I===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),C=I}function lt(I){I!==F&&(H&&i.lineWidth(I),F=I)}function xe(I,ne,re){I?(Q(i.POLYGON_OFFSET_FILL),(U!==ne||N!==re)&&(i.polygonOffset(ne,re),U=ne,N=re)):ue(i.POLYGON_OFFSET_FILL)}function ke(I){I?Q(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Rt(I){I===void 0&&(I=i.TEXTURE0+G-1),ie!==I&&(i.activeTexture(I),ie=I)}function gt(I,ne,re){re===void 0&&(ie===null?re=i.TEXTURE0+G-1:re=ie);let pe=oe[re];pe===void 0&&(pe={type:void 0,texture:void 0},oe[re]=pe),(pe.type!==I||pe.texture!==ne)&&(ie!==re&&(i.activeTexture(re),ie=re),i.bindTexture(I,ne||Y[I]),pe.type=I,pe.texture=ne)}function T(){const I=oe[ie];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(I){Ve.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ve.copy(I))}function De(I){et.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),et.copy(I))}function ye(I,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let pe=re.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(ne,I.name),re.set(I,pe))}function ce(I,ne){const pe=l.get(ne).get(I);c.get(ne)!==pe&&(i.uniformBlockBinding(ne,pe,I.__bindingPointIndex),c.set(ne,pe))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,oe={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,y=null,E=null,v=null,w=null,A=null,D=new qe(0,0,0),L=0,S=!1,M=null,C=null,F=null,U=null,N=null,Ve.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:Q,disable:ue,bindFramebuffer:Ce,drawBuffers:_e,useProgram:He,setBlending:ct,setMaterial:Ne,setFlipSided:Le,setCullFace:ve,setLineWidth:lt,setPolygonOffset:xe,setScissorTest:ke,activeTexture:Rt,bindTexture:gt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Se,texImage3D:te,updateUBOMapping:ye,uniformBlockBinding:ce,texStorage2D:ae,texStorage3D:Me,texSubImage2D:j,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:Ee,scissor:he,viewport:De,reset:Oe}}function qd(i,e,t,n,a,r,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return d?new OffscreenCanvas(T,_):ta("canvas")}function b(T,_,z){let j=1;const Z=gt(T);if((Z.width>z||Z.height>z)&&(j=z/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(j*Z.width),Ee=Math.floor(j*Z.height);u===void 0&&(u=g(X,Ee));const ae=_?g(X,Ee):u;return ae.width=X,ae.height=Ee,ae.getContext("2d").drawImage(T,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+Ee+")."),ae}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,_,z,j,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=_;if(_===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),_===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){const Ee=Z?Oa:Je.getTransfer(j);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=Ee===nt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(T,_){let z;return T?_===null||_===1014||_===1020?z=i.DEPTH24_STENCIL8:_===1015?z=i.DEPTH32F_STENCIL8:_===1012&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===1014||_===1020?z=i.DEPTH_COMPONENT24:_===1015?z=i.DEPTH_COMPONENT32F:_===1012&&(z=i.DEPTH_COMPONENT16),z}function w(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){const _=T.target;_.removeEventListener("dispose",A),L(_),_.isVideoTexture&&h.delete(_)}function D(T){const _=T.target;_.removeEventListener("dispose",D),M(_)}function L(T){const _=n.get(T);if(_.__webglInit===void 0)return;const z=T.source,j=f.get(z);if(j){const Z=j[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(j).length===0&&f.delete(z)}n.remove(T)}function S(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const z=T.source,j=f.get(z);delete j[_.__cacheKey],o.memory.textures--}function M(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let Z=0;Z<_.__webglFramebuffer[j].length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[j][Z]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=T.textures;for(let j=0,Z=z.length;j<Z;j++){const X=n.get(z[j]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(z[j])}n.remove(T)}let C=0;function F(){C=0}function U(){const T=C;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),C+=1,T}function N(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function G(T,_){const z=n.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,T,_);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function H(T,_){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Y(z,T,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function K(T,_){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Y(z,T,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function V(T,_){const z=n.get(T);if(T.version>0&&z.__version!==T.version){Q(z,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}const ie={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},oe={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},me={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Ue(T,_){if(_.type===1015&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===1006||_.magFilter===1007||_.magFilter===1005||_.magFilter===1008||_.minFilter===1006||_.minFilter===1007||_.minFilter===1005||_.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ie[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ie[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ie[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,oe[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,oe[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,me[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===1003||_.minFilter!==1005&&_.minFilter!==1008||_.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ve(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",A));const j=_.source;let Z=f.get(j);Z===void 0&&(Z={},f.set(j,Z));const X=N(_);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Z[X].usedTimes++;const Ee=Z[T.__cacheKey];Ee!==void 0&&(Z[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(_)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return z}function et(T,_,z){return Math.floor(Math.floor(T/z)/_)}function Xe(T,_,z,j){const X=T.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,j,_.data);else{X.sort((te,he)=>te.start-he.start);let Ee=0;for(let te=1;te<X.length;te++){const he=X[Ee],De=X[te],ye=he.start+he.count,ce=et(De.start,_.width,4),Oe=et(he.start,_.width,4);De.start<=ye+1&&ce===Oe&&et(De.start+De.count-1,_.width,4)===ce?he.count=Math.max(he.count,De.start+De.count-he.start):(++Ee,X[Ee]=De)}X.length=Ee+1;const ae=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let te=0,he=X.length;te<he;te++){const De=X[te],ye=Math.floor(De.start/4),ce=Math.ceil(De.count/4),Oe=ye%_.width,I=Math.floor(ye/_.width),ne=ce,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Oe,I,ne,re,z,j,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Y(T,_,z){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);const Z=Ve(T,_),X=_.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+z);const Ee=n.get(X);if(X.version!==Ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+z);const ae=Je.getPrimaries(Je.workingColorSpace),Me=_.colorSpace===""?null:Je.getPrimaries(_.colorSpace),Se=_.colorSpace===""||ae===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let te=b(_.image,!1,a.maxTextureSize);te=Rt(_,te);const he=r.convert(_.format,_.colorSpace),De=r.convert(_.type);let ye=E(_.internalFormat,he,De,_.colorSpace,_.isVideoTexture);Ue(j,_);let ce;const Oe=_.mipmaps,I=_.isVideoTexture!==!0,ne=Ee.__version===void 0||Z===!0,re=X.dataReady,pe=w(_,te);if(_.isDepthTexture)ye=v(_.format===1027,_.type),ne&&(I?t.texStorage2D(i.TEXTURE_2D,1,ye,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ye,te.width,te.height,0,he,De,null));else if(_.isDataTexture)if(Oe.length>0){I&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,ye,Oe[0].width,Oe[0].height);for(let $=0,J=Oe.length;$<J;$++)ce=Oe[$],I?re&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ce.width,ce.height,he,De,ce.data):t.texImage2D(i.TEXTURE_2D,$,ye,ce.width,ce.height,0,he,De,ce.data);_.generateMipmaps=!1}else I?(ne&&t.texStorage2D(i.TEXTURE_2D,pe,ye,te.width,te.height),re&&Xe(_,te,he,De)):t.texImage2D(i.TEXTURE_2D,0,ye,te.width,te.height,0,he,De,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){I&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ye,Oe[0].width,Oe[0].height,te.depth);for(let $=0,J=Oe.length;$<J;$++)if(ce=Oe[$],_.format!==1023)if(he!==null)if(I){if(re)if(_.layerUpdates.size>0){const be=Js(ce.width,ce.height,_.format,_.type);for(const Ie of _.layerUpdates){const rt=ce.data.subarray(Ie*be/ce.data.BYTES_PER_ELEMENT,(Ie+1)*be/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Ie,ce.width,ce.height,1,he,rt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,he,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,ye,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,he,De,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,ye,ce.width,ce.height,te.depth,0,he,De,ce.data)}else{I&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,ye,Oe[0].width,Oe[0].height);for(let $=0,J=Oe.length;$<J;$++)ce=Oe[$],_.format!==1023?he!==null?I?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,$,ye,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?re&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ce.width,ce.height,he,De,ce.data):t.texImage2D(i.TEXTURE_2D,$,ye,ce.width,ce.height,0,he,De,ce.data)}else if(_.isDataArrayTexture)if(I){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ye,te.width,te.height,te.depth),re)if(_.layerUpdates.size>0){const $=Js(te.width,te.height,_.format,_.type);for(const J of _.layerUpdates){const be=te.data.subarray(J*$/te.data.BYTES_PER_ELEMENT,(J+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,he,De,be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,De,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,te.width,te.height,te.depth,0,he,De,te.data);else if(_.isData3DTexture)I?(ne&&t.texStorage3D(i.TEXTURE_3D,pe,ye,te.width,te.height,te.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,De,te.data)):t.texImage3D(i.TEXTURE_3D,0,ye,te.width,te.height,te.depth,0,he,De,te.data);else if(_.isFramebufferTexture){if(ne)if(I)t.texStorage2D(i.TEXTURE_2D,pe,ye,te.width,te.height);else{let $=te.width,J=te.height;for(let be=0;be<pe;be++)t.texImage2D(i.TEXTURE_2D,be,ye,$,J,0,he,De,null),$>>=1,J>>=1}}else if(Oe.length>0){if(I&&ne){const $=gt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,pe,ye,$.width,$.height)}for(let $=0,J=Oe.length;$<J;$++)ce=Oe[$],I?re&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,he,De,ce):t.texImage2D(i.TEXTURE_2D,$,ye,he,De,ce);_.generateMipmaps=!1}else if(I){if(ne){const $=gt(te);t.texStorage2D(i.TEXTURE_2D,pe,ye,$.width,$.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,De,te)}else t.texImage2D(i.TEXTURE_2D,0,ye,he,De,te);m(_)&&p(j),Ee.__version=X.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Q(T,_,z){if(_.image.length!==6)return;const j=Ve(T,_),Z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const X=n.get(Z);if(Z.version!==X.__version||j===!0){t.activeTexture(i.TEXTURE0+z);const Ee=Je.getPrimaries(Je.workingColorSpace),ae=_.colorSpace===""?null:Je.getPrimaries(_.colorSpace),Me=_.colorSpace===""||Ee===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Se=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,he=[];for(let J=0;J<6;J++)!Se&&!te?he[J]=b(_.image[J],!0,a.maxCubemapSize):he[J]=te?_.image[J].image:_.image[J],he[J]=Rt(_,he[J]);const De=he[0],ye=r.convert(_.format,_.colorSpace),ce=r.convert(_.type),Oe=E(_.internalFormat,ye,ce,_.colorSpace),I=_.isVideoTexture!==!0,ne=X.__version===void 0||j===!0,re=Z.dataReady;let pe=w(_,De);Ue(i.TEXTURE_CUBE_MAP,_);let $;if(Se){I&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Oe,De.width,De.height);for(let J=0;J<6;J++){$=he[J].mipmaps;for(let be=0;be<$.length;be++){const Ie=$[be];_.format!==1023?ye!==null?I?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,Ie.width,Ie.height,ye,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,Oe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,Ie.width,Ie.height,ye,ce,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,Oe,Ie.width,Ie.height,0,ye,ce,Ie.data)}}}else{if($=_.mipmaps,I&&ne){$.length>0&&pe++;const J=gt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Oe,J.width,J.height)}for(let J=0;J<6;J++)if(te){I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,he[J].width,he[J].height,ye,ce,he[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Oe,he[J].width,he[J].height,0,ye,ce,he[J].data);for(let be=0;be<$.length;be++){const rt=$[be].image[J].image;I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,rt.width,rt.height,ye,ce,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,Oe,rt.width,rt.height,0,ye,ce,rt.data)}}else{I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye,ce,he[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Oe,ye,ce,he[J]);for(let be=0;be<$.length;be++){const Ie=$[be];I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,ye,ce,Ie.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,Oe,ye,ce,Ie.image[J])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),X.__version=Z.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ue(T,_,z,j,Z,X){const Ee=r.convert(z.format,z.colorSpace),ae=r.convert(z.type),Me=E(z.internalFormat,Ee,ae,z.colorSpace),Se=n.get(_),te=n.get(z);if(te.__renderTarget=_,!Se.__hasExternalTextures){const he=Math.max(1,_.width>>X),De=Math.max(1,_.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,X,Me,he,De,_.depth,0,Ee,ae,null):t.texImage2D(Z,X,Me,he,De,0,Ee,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),xe(_)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Z,te.__webglTexture,0,lt(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Z,te.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const j=_.depthTexture,Z=j&&j.isDepthTexture?j.type:null,X=v(_.stencilBuffer,Z),Ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=lt(_);xe(_)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,X,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,T)}else{const j=_.textures;for(let Z=0;Z<j.length;Z++){const X=j[Z],Ee=r.convert(X.format,X.colorSpace),ae=r.convert(X.type),Me=E(X.internalFormat,Ee,ae,X.colorSpace),Se=lt(_);z&&xe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Me,_.width,_.height):xe(_)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,Me,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Me,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);const Z=j.__webglTexture,X=lt(_);if(_.depthTexture.format===1026)xe(_)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(_.depthTexture.format===1027)xe(_)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function He(T){const _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=j}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const j=T.texture.mipmaps;j&&j.length>0?_e(_.__webglFramebuffer[0],T):_e(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),Ce(_.__webglDepthbuffer[j],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else{const j=T.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ce(_.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(T,_,z){const j=n.get(T);_!==void 0&&ue(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&He(T)}function P(T){const _=T.texture,z=n.get(T),j=n.get(_);T.addEventListener("dispose",D);const Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,Ee=Z.length>1;if(Ee||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[ae]=[];for(let Me=0;Me<_.mipmaps.length;Me++)z.__webglFramebuffer[ae][Me]=i.createFramebuffer()}else z.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let ae=0;ae<_.mipmaps.length;ae++)z.__webglFramebuffer[ae]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ae=0,Me=Z.length;ae<Me;ae++){const Se=n.get(Z[ae]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&xe(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ae=0;ae<Z.length;ae++){const Me=Z[ae];z.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);const Se=r.convert(Me.format,Me.colorSpace),te=r.convert(Me.type),he=E(Me.internalFormat,Se,te,Me.colorSpace,T.isXRRenderTarget===!0),De=lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,he,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,z.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,_);for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)ue(z.__webglFramebuffer[ae][Me],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me);else ue(z.__webglFramebuffer[ae],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ae=0,Me=Z.length;ae<Me;ae++){const Se=Z[ae],te=n.get(Se);let he=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(he=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Ue(he,Se),ue(z.__webglFramebuffer,T,Se,i.COLOR_ATTACHMENT0+ae,he,0),m(Se)&&p(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ae=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,j.__webglTexture),Ue(ae,_),_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)ue(z.__webglFramebuffer[Me],T,_,i.COLOR_ATTACHMENT0,ae,Me);else ue(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,ae,0);m(_)&&p(ae),t.unbindTexture()}T.depthBuffer&&He(T)}function ct(T){const _=T.textures;for(let z=0,j=_.length;z<j;z++){const Z=_[z];if(m(Z)){const X=y(T),Ee=n.get(Z).__webglTexture;t.bindTexture(X,Ee),p(X),t.unbindTexture()}}}const Ne=[],Le=[];function ve(T){if(T.samples>0){if(xe(T)===!1){const _=T.textures,z=T.width,j=T.height;let Z=i.COLOR_BUFFER_BIT;const X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(T),ae=_.length>1;if(ae)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Me=T.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);const te=n.get(_[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,Z,i.NEAREST),c===!0&&(Ne.length=0,Le.length=0,Ne.push(i.COLOR_ATTACHMENT0+Se),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ne.push(X),Le.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);const te=n.get(_[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(T){return Math.min(a.maxSamples,T.samples)}function xe(T){const _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ke(T){const _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Rt(T,_){const z=T.colorSpace,j=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Di&&z!==""&&(Je.getTransfer(z)===nt?(j!==1023||Z!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function gt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=wt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=xe}function Xd(i,e){function t(n,a=""){let r;const o=Je.getTransfer(a);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yd=`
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

}`;class Kd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Et({vertexShader:jd,fragmentShader:Yd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jd extends Ni{constructor(e,t){super();const n=this;let a=null,r=1,o=null,s="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const b=typeof XRWebGLBinding<"u",m=new Kd,p={},y=t.getContextAttributes();let E=null,v=null;const w=[],A=[],D=new je;let L=null;const S=new Jt;S.viewport=new pt;const M=new Jt;M.viewport=new pt;const C=[S,M],F=new gl;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=w[Y];return Q===void 0&&(Q=new yr,w[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=w[Y];return Q===void 0&&(Q=new yr,w[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=w[Y];return Q===void 0&&(Q=new yr,w[Y]=Q),Q.getHandSpace()};function G(Y){const Q=A.indexOf(Y.inputSource);if(Q===-1)return;const ue=w[Q];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,l||o),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){a.removeEventListener("select",G),a.removeEventListener("selectstart",G),a.removeEventListener("selectend",G),a.removeEventListener("squeeze",G),a.removeEventListener("squeezestart",G),a.removeEventListener("squeezeend",G),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",K);for(let Y=0;Y<w.length;Y++){const Q=A[Y];Q!==null&&(A[Y]=null,w[Y].disconnect(Q))}U=null,N=null,m.reset();for(const Y in p)delete p[Y];e.setRenderTarget(E),d=null,f=null,u=null,a=null,v=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(a,t)),u},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(E=e.getRenderTarget(),a.addEventListener("select",G),a.addEventListener("selectstart",G),a.addEventListener("selectend",G),a.addEventListener("squeeze",G),a.addEventListener("squeezestart",G),a.addEventListener("squeezeend",G),a.addEventListener("end",H),a.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ce=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?1027:1026,Ce=y.stencil?1020:1014);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new zn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new as(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(a,t,ue),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new zn(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await a.requestReferenceSpace(s),Xe.setContext(a),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let Q=0;Q<Y.removed.length;Q++){const ue=Y.removed[Q],Ce=A.indexOf(ue);Ce>=0&&(A[Ce]=null,w[Ce].disconnect(ue))}for(let Q=0;Q<Y.added.length;Q++){const ue=Y.added[Q];let Ce=A.indexOf(ue);if(Ce===-1){for(let He=0;He<w.length;He++)if(He>=A.length){A.push(ue),Ce=He;break}else if(A[He]===null){A[He]=ue,Ce=He;break}if(Ce===-1)break}const _e=w[Ce];_e&&_e.connect(ue)}}const V=new k,ie=new k;function oe(Y,Q,ue){V.setFromMatrixPosition(Q.matrixWorld),ie.setFromMatrixPosition(ue.matrixWorld);const Ce=V.distanceTo(ie),_e=Q.projectionMatrix.elements,He=ue.projectionMatrix.elements,wt=_e[14]/(_e[10]-1),P=_e[14]/(_e[10]+1),ct=(_e[9]+1)/_e[5],Ne=(_e[9]-1)/_e[5],Le=(_e[8]-1)/_e[0],ve=(He[8]+1)/He[0],lt=wt*Le,xe=wt*ve,ke=Ce/(-Le+ve),Rt=ke*-Le;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Rt),Y.translateZ(ke),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_e[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const gt=wt+ke,T=P+ke,_=lt-Rt,z=xe+(Ce-Rt),j=ct*P/T*gt,Z=Ne*P/T*gt;Y.projectionMatrix.makePerspective(_,z,j,Z,gt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function me(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let Q=Y.near,ue=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),F.near=M.near=S.near=Q,F.far=M.far=S.far=ue,(U!==F.near||N!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,N=F.far),F.layers.mask=Y.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;const Ce=Y.parent,_e=F.cameras;me(F,Ce);for(let He=0;He<_e.length;He++)me(_e[He],Ce);_e.length===2?oe(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),Ue(Y,F,Ce)};function Ue(Y,Q,ue){ue===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=jr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let Ve=null;function et(Y,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ce=!1;ue.length!==F.cameras.length&&(F.cameras.length=0,Ce=!0);for(let P=0;P<ue.length;P++){const ct=ue[P];let Ne=null;if(d!==null)Ne=d.getViewport(ct);else{const ve=u.getViewSubImage(f,ct);Ne=ve.viewport,P===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let Le=C[P];Le===void 0&&(Le=new Jt,Le.layers.enable(P),Le.viewport=new pt,C[P]=Le),Le.matrix.fromArray(ct.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ct.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),P===0&&(F.matrix.copy(Le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ce===!0&&F.cameras.push(Le)}const _e=a.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){u=n.getBinding();const P=u.getDepthInformation(ue[0]);P&&P.isValid&&P.texture&&m.init(P,a.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<ue.length;P++){const ct=ue[P].camera;if(ct){let Ne=p[ct];Ne||(Ne=new Jo,p[ct]=Ne);const Le=u.getCameraImage(ct);Ne.sourceTexture=Le}}}}for(let ue=0;ue<w.length;ue++){const Ce=A[ue],_e=w[ue];Ce!==null&&_e!==void 0&&_e.update(Ce,Q,l||o)}Ve&&Ve(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Xe=new Zo;Xe.setAnimationLoop(et),this.setAnimationLoop=function(Y){Ve=Y},this.dispose=function(){}}}const Qn=new Tn,Qd=new Qe;function Zd(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qo(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,y,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&s(m,p)):p.isPointsMaterial?c(m,p,y,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,v=y.envMapRotation;E&&(m.envMap.value=E,Qn.copy(v),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),m.envMapRotation.value.setFromMatrix4(Qd.makeRotationFromEuler(Qn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function s(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function $d(i,e,t,n){let a={},r={},o=[];const s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,E){const v=E.program;n.uniformBlockBinding(y,v)}function l(y,E){let v=a[y.id];v===void 0&&(g(y),v=h(y),a[y.id]=v,y.addEventListener("dispose",m));const w=E.program;n.updateUBOMapping(y,w);const A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){const E=u();y.__bindingPointIndex=E;const v=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,v),v}function u(){for(let y=0;y<s;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const E=a[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,D=v.length;A<D;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,M=L.length;S<M;S++){const C=L[S];if(d(C,A,S,w)===!0){const F=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let G=0;G<U.length;G++){const H=U[G],K=b(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,F+N,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,E,v,w){const A=y.value,D=E+"_"+v;if(w[D]===void 0)return typeof A=="number"||typeof A=="boolean"?w[D]=A:w[D]=A.clone(),!0;{const L=w[D];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return w[D]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){const E=y.uniforms;let v=0;const w=16;for(let D=0,L=E.length;D<L;D++){const S=Array.isArray(E[D])?E[D]:[E[D]];for(let M=0,C=S.length;M<C;M++){const F=S[M],U=Array.isArray(F.value)?F.value:[F.value];for(let N=0,G=U.length;N<G;N++){const H=U[N],K=b(H),V=v%w,ie=V%K.boundary,oe=V+ie;v+=ie,oe!==0&&w-oe<K.storage&&(v+=w-oe),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=K.storage}}}const A=v%w;return A>0&&(v+=w-A),y.__size=v,y.__cache={},this}function b(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){const E=y.target;E.removeEventListener("dispose",m);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(a[E.id]),delete a[E.id],delete r[E.id]}function p(){for(const y in a)i.deleteBuffer(a[y]);o=[],a={},r={}}return{bind:c,update:l,dispose:p}}class ep{constructor(e={}){const{canvas:t=Rc(),context:n=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=rn;let A=0,D=0,L=null,S=-1,M=null;const C=new pt,F=new pt;let U=null;const N=new qe(0);let G=0,H=t.width,K=t.height,V=1,ie=null,oe=null;const me=new pt(0,0,H,K),Ue=new pt(0,0,H,K);let Ve=!1;const et=new Ko;let Xe=!1,Y=!1;const Q=new Qe,ue=new k,Ce=new pt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function wt(){return L===null?V:1}let P=n;function ct(x,O){return t.getContext(x,O)}try{const x={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",$,!1),P===null){const O="webgl2";if(P=ct(O,x),P===null)throw ct(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ne,Le,ve,lt,xe,ke,Rt,gt,T,_,z,j,Z,X,Ee,ae,Me,Se,te,he,De,ye,ce,Oe;function I(){Ne=new hf(P),Ne.init(),ye=new Xd(P,Ne),Le=new nf(P,Ne,e,ye),ve=new Wd(P,Ne),Le.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),lt=new df(P),xe=new Dd,ke=new qd(P,Ne,ve,xe,Le,ye,lt),Rt=new rf(v),gt=new lf(v),T=new _l(P),ce=new ef(P,T),_=new uf(P,T,lt,ce),z=new mf(P,_,T,lt),te=new pf(P,Le,ke),ae=new af(xe),j=new Pd(v,Rt,gt,Ne,Le,ce,ae),Z=new Zd(v,xe),X=new Fd,Ee=new kd(Ne),Se=new $u(v,Rt,gt,ve,z,d,c),Me=new Hd(v,z,Le),Oe=new $d(P,lt,Le,ve),he=new tf(P,Ne,lt),De=new ff(P,Ne,lt),lt.programs=j.programs,v.capabilities=Le,v.extensions=Ne,v.properties=xe,v.renderLists=X,v.shadowMap=Me,v.state=ve,v.info=lt}I();const ne=new Jd(v,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const x=Ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(H,K,!1))},this.getSize=function(x){return x.set(H,K)},this.setSize=function(x,O,W=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=x,K=O,t.width=Math.floor(x*V),t.height=Math.floor(O*V),W===!0&&(t.style.width=x+"px",t.style.height=O+"px"),this.setViewport(0,0,x,O)},this.getDrawingBufferSize=function(x){return x.set(H*V,K*V).floor()},this.setDrawingBufferSize=function(x,O,W){H=x,K=O,V=W,t.width=Math.floor(x*W),t.height=Math.floor(O*W),this.setViewport(0,0,x,O)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(me)},this.setViewport=function(x,O,W,q){x.isVector4?me.set(x.x,x.y,x.z,x.w):me.set(x,O,W,q),ve.viewport(C.copy(me).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(Ue)},this.setScissor=function(x,O,W,q){x.isVector4?Ue.set(x.x,x.y,x.z,x.w):Ue.set(x,O,W,q),ve.scissor(F.copy(Ue).multiplyScalar(V).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(x){ve.setScissorTest(Ve=x)},this.setOpaqueSort=function(x){ie=x},this.setTransparentSort=function(x){oe=x},this.getClearColor=function(x){return x.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(x=!0,O=!0,W=!0){let q=0;if(x){let B=!1;if(L!==null){const ee=L.texture.format;B=ee===1033||ee===1031||ee===1029}if(B){const ee=L.texture.type,le=ee===1009||ee===1014||ee===1012||ee===1020||ee===1017||ee===1018,ge=Se.getClearColor(),fe=Se.getClearAlpha(),Pe=ge.r,Fe=ge.g,we=ge.b;le?(g[0]=Pe,g[1]=Fe,g[2]=we,g[3]=fe,P.clearBufferuiv(P.COLOR,0,g)):(b[0]=Pe,b[1]=Fe,b[2]=we,b[3]=fe,P.clearBufferiv(P.COLOR,0,b))}else q|=P.COLOR_BUFFER_BIT}O&&(q|=P.DEPTH_BUFFER_BIT),W&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",$,!1),Se.dispose(),X.dispose(),Ee.dispose(),xe.dispose(),Rt.dispose(),gt.dispose(),z.dispose(),ce.dispose(),Oe.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",dn),ne.removeEventListener("sessionend",Es),Wn.stop()};function re(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const x=lt.autoReset,O=Me.enabled,W=Me.autoUpdate,q=Me.needsUpdate,B=Me.type;I(),lt.autoReset=x,Me.enabled=O,Me.autoUpdate=W,Me.needsUpdate=q,Me.type=B}function $(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function J(x){const O=x.target;O.removeEventListener("dispose",J),be(O)}function be(x){Ie(x),xe.remove(x)}function Ie(x){const O=xe.get(x).programs;O!==void 0&&(O.forEach(function(W){j.releaseProgram(W)}),x.isShaderMaterial&&j.releaseShaderCache(x))}this.renderBufferDirect=function(x,O,W,q,B,ee){O===null&&(O=_e);const le=B.isMesh&&B.matrixWorld.determinant()<0,ge=xc(x,O,W,q,B);ve.setMaterial(q,le);let fe=W.index,Pe=1;if(q.wireframe===!0){if(fe=_.getWireframeAttribute(W),fe===void 0)return;Pe=2}const Fe=W.drawRange,we=W.attributes.position;let We=Fe.start*Pe,tt=(Fe.start+Fe.count)*Pe;ee!==null&&(We=Math.max(We,ee.start*Pe),tt=Math.min(tt,(ee.start+ee.count)*Pe)),fe!==null?(We=Math.max(We,0),tt=Math.min(tt,fe.count)):we!=null&&(We=Math.max(We,0),tt=Math.min(tt,we.count));const dt=tt-We;if(dt<0||dt===1/0)return;ce.setup(B,q,ge,W,fe);let ot,at=he;if(fe!==null&&(ot=T.get(fe),at=De,at.setIndex(ot)),B.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*wt()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(B.isLine){let Re=q.linewidth;Re===void 0&&(Re=1),ve.setLineWidth(Re*wt()),B.isLineSegments?at.setMode(P.LINES):B.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else B.isPoints?at.setMode(P.POINTS):B.isSprite&&at.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)na("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))at.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Re=B._multiDrawStarts,ht=B._multiDrawCounts,Ye=B._multiDrawCount,Xt=fe?T.get(fe).bytesPerElement:1,li=xe.get(q).currentProgram.getUniforms();for(let jt=0;jt<Ye;jt++)li.setValue(P,"_gl_DrawID",jt),at.render(Re[jt]/Xt,ht[jt])}else if(B.isInstancedMesh)at.renderInstances(We,dt,B.count);else if(W.isInstancedBufferGeometry){const Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ht=Math.min(W.instanceCount,Re);at.renderInstances(We,dt,ht)}else at.render(We,dt)};function rt(x,O,W){x.transparent===!0&&x.side===2&&x.forceSinglePass===!1?(x.side=1,x.needsUpdate=!0,ca(x,O,W),x.side=0,x.needsUpdate=!0,ca(x,O,W),x.side=2):ca(x,O,W)}this.compile=function(x,O,W=null){W===null&&(W=x),p=Ee.get(W),p.init(O),E.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),x!==W&&x.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ee=B.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const ge=ee[le];rt(ge,W,B),q.add(ge)}else rt(ee,W,B),q.add(ee)}),p=E.pop(),q},this.compileAsync=function(x,O,W=null){const q=this.compile(x,O,W);return new Promise(B=>{function ee(){if(q.forEach(function(le){xe.get(le).currentProgram.isReady()&&q.delete(le)}),q.size===0){B(x);return}setTimeout(ee,10)}Ne.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ze=null;function bn(x){Ze&&Ze(x)}function dn(){Wn.stop()}function Es(){Wn.start()}const Wn=new Zo;Wn.setAnimationLoop(bn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(x){Ze=x,ne.setAnimationLoop(x),x===null?Wn.stop():Wn.start()},ne.addEventListener("sessionstart",dn),ne.addEventListener("sessionend",Es),this.render=function(x,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(O),O=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(v,x,O,L),p=Ee.get(x,E.length),p.init(O),E.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et.setFromProjectionMatrix(Q,2e3,O.reversedDepth),Y=this.localClippingEnabled,Xe=ae.init(this.clippingPlanes,Y),m=X.get(x,y.length),m.init(),y.push(m),ne.enabled===!0&&ne.isPresenting===!0){const ee=v.xr.getDepthSensingMesh();ee!==null&&er(ee,O,-1/0,v.sortObjects)}er(x,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,oe),He=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,He&&Se.addToRenderList(m,x),this.info.render.frame++,Xe===!0&&ae.beginShadows();const W=p.state.shadowsArray;Me.render(W,x,O),Xe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ee=O.cameras;if(B.length>0)for(let le=0,ge=ee.length;le<ge;le++){const fe=ee[le];As(q,B,x,fe)}He&&Se.render(x);for(let le=0,ge=ee.length;le<ge;le++){const fe=ee[le];Ts(m,x,fe,fe.viewport)}}else B.length>0&&As(q,B,x,O),He&&Se.render(x),Ts(m,x,O);L!==null&&D===0&&(ke.updateMultisampleRenderTarget(L),ke.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(v,x,O),ce.resetDefaultState(),S=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],Xe===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function er(x,O,W,q){if(x.visible===!1)return;if(x.layers.test(O.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(O);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||et.intersectsSprite(x)){q&&Ce.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Q);const le=z.update(x),ge=x.material;ge.visible&&m.push(x,le,ge,W,Ce.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||et.intersectsObject(x))){const le=z.update(x),ge=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ce.copy(x.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ce.copy(le.boundingSphere.center)),Ce.applyMatrix4(x.matrixWorld).applyMatrix4(Q)),Array.isArray(ge)){const fe=le.groups;for(let Pe=0,Fe=fe.length;Pe<Fe;Pe++){const we=fe[Pe],We=ge[we.materialIndex];We&&We.visible&&m.push(x,le,We,W,Ce.z,we)}}else ge.visible&&m.push(x,le,ge,W,Ce.z,null)}}const ee=x.children;for(let le=0,ge=ee.length;le<ge;le++)er(ee[le],O,W,q)}function Ts(x,O,W,q){const B=x.opaque,ee=x.transmissive,le=x.transparent;p.setupLightsView(W),Xe===!0&&ae.setGlobalState(v.clippingPlanes,W),q&&ve.viewport(C.copy(q)),B.length>0&&oa(B,O,W),ee.length>0&&oa(ee,O,W),le.length>0&&oa(le,O,W),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function As(x,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new zn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ee=p.state.transmissionRenderTarget[q.id],le=q.viewport||C;ee.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);const ge=v.getRenderTarget(),fe=v.getActiveCubeFace(),Pe=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(N),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),He&&Se.render(W);const Fe=v.toneMapping;v.toneMapping=0;const we=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Xe===!0&&ae.setGlobalState(v.clippingPlanes,q),oa(x,W,q),ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let tt=0,dt=O.length;tt<dt;tt++){const ot=O[tt],at=ot.object,Re=ot.geometry,ht=ot.material,Ye=ot.group;if(ht.side===2&&at.layers.test(q.layers)){const Xt=ht.side;ht.side=1,ht.needsUpdate=!0,ws(at,W,q,Re,ht,Ye),ht.side=Xt,ht.needsUpdate=!0,We=!0}}We===!0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee))}v.setRenderTarget(ge,fe,Pe),v.setClearColor(N,G),we!==void 0&&(q.viewport=we),v.toneMapping=Fe}function oa(x,O,W){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ee=x.length;B<ee;B++){const le=x[B],ge=le.object,fe=le.geometry,Pe=le.group;let Fe=le.material;Fe.allowOverride===!0&&q!==null&&(Fe=q),ge.layers.test(W.layers)&&ws(ge,O,W,fe,Fe,Pe)}}function ws(x,O,W,q,B,ee){x.onBeforeRender(v,O,W,q,B,ee),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(v,O,W,q,x,ee),B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=1,B.needsUpdate=!0,v.renderBufferDirect(W,O,q,B,x,ee),B.side=0,B.needsUpdate=!0,v.renderBufferDirect(W,O,q,B,x,ee),B.side=2):v.renderBufferDirect(W,O,q,B,x,ee),x.onAfterRender(v,O,W,q,B,ee)}function ca(x,O,W){O.isScene!==!0&&(O=_e);const q=xe.get(x),B=p.state.lights,ee=p.state.shadowsArray,le=B.state.version,ge=j.getParameters(x,B.state,ee,O,W),fe=j.getProgramCacheKey(ge);let Pe=q.programs;q.environment=x.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(x.isMeshStandardMaterial?gt:Rt).get(x.envMap||q.environment),q.envMapRotation=q.environment!==null&&x.envMap===null?O.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",J),Pe=new Map,q.programs=Pe);let Fe=Pe.get(fe);if(Fe!==void 0){if(q.currentProgram===Fe&&q.lightsStateVersion===le)return Cs(x,ge),Fe}else ge.uniforms=j.getUniforms(x),x.onBeforeCompile(ge,v),Fe=j.acquireProgram(ge,fe),Pe.set(fe,Fe),q.uniforms=ge.uniforms;const we=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=ae.uniform),Cs(x,ge),q.needsLights=Sc(x),q.lightsStateVersion=le,q.needsLights&&(we.ambientLightColor.value=B.state.ambient,we.lightProbe.value=B.state.probe,we.directionalLights.value=B.state.directional,we.directionalLightShadows.value=B.state.directionalShadow,we.spotLights.value=B.state.spot,we.spotLightShadows.value=B.state.spotShadow,we.rectAreaLights.value=B.state.rectArea,we.ltc_1.value=B.state.rectAreaLTC1,we.ltc_2.value=B.state.rectAreaLTC2,we.pointLights.value=B.state.point,we.pointLightShadows.value=B.state.pointShadow,we.hemisphereLights.value=B.state.hemi,we.directionalShadowMap.value=B.state.directionalShadowMap,we.directionalShadowMatrix.value=B.state.directionalShadowMatrix,we.spotShadowMap.value=B.state.spotShadowMap,we.spotLightMatrix.value=B.state.spotLightMatrix,we.spotLightMap.value=B.state.spotLightMap,we.pointShadowMap.value=B.state.pointShadowMap,we.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Fe,q.uniformsList=null,Fe}function Rs(x){if(x.uniformsList===null){const O=x.currentProgram.getUniforms();x.uniformsList=Fa.seqWithValue(O.seq,x.uniforms)}return x.uniformsList}function Cs(x,O){const W=xe.get(x);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function xc(x,O,W,q,B){O.isScene!==!0&&(O=_e),ke.resetTextureUnits();const ee=O.fog,le=q.isMeshStandardMaterial?O.environment:null,ge=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Di,fe=(q.isMeshStandardMaterial?gt:Rt).get(q.envMap||le),Pe=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Fe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),we=!!W.morphAttributes.position,We=!!W.morphAttributes.normal,tt=!!W.morphAttributes.color;let dt=0;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(dt=v.toneMapping);const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=ot!==void 0?ot.length:0,Re=xe.get(q),ht=p.state.lights;if(Xe===!0&&(Y===!0||x!==M)){const kt=x===M&&q.id===S;ae.setState(q,x,kt)}let Ye=!1;q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ht.state.version||Re.outputColorSpace!==ge||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==fe||q.fog===!0&&Re.fog!==ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ae.numPlanes||Re.numIntersection!==ae.numIntersection)||Re.vertexAlphas!==Pe||Re.vertexTangents!==Fe||Re.morphTargets!==we||Re.morphNormals!==We||Re.morphColors!==tt||Re.toneMapping!==dt||Re.morphTargetsCount!==at)&&(Ye=!0):(Ye=!0,Re.__version=q.version);let Xt=Re.currentProgram;Ye===!0&&(Xt=ca(q,O,B));let li=!1,jt=!1,Gi=!1;const ut=Xt.getUniforms(),tn=Re.uniforms;if(ve.useProgram(Xt.program)&&(li=!0,jt=!0,Gi=!0),q.id!==S&&(S=q.id,jt=!0),li||M!==x){ve.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ut.setValue(P,"projectionMatrix",x.projectionMatrix),ut.setValue(P,"viewMatrix",x.matrixWorldInverse);const qt=ut.map.cameraPosition;qt!==void 0&&qt.setValue(P,ue.setFromMatrixPosition(x.matrixWorld)),Le.logarithmicDepthBuffer&&ut.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,jt=!0,Gi=!0)}if(B.isSkinnedMesh){ut.setOptional(P,B,"bindMatrix"),ut.setOptional(P,B,"bindMatrixInverse");const kt=B.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ut.setValue(P,"boneTexture",kt.boneTexture,ke))}B.isBatchedMesh&&(ut.setOptional(P,B,"batchingTexture"),ut.setValue(P,"batchingTexture",B._matricesTexture,ke),ut.setOptional(P,B,"batchingIdTexture"),ut.setValue(P,"batchingIdTexture",B._indirectTexture,ke),ut.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&ut.setValue(P,"batchingColorTexture",B._colorsTexture,ke));const nn=W.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&te.update(B,W,Xt),(jt||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,ut.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(tn.envMap.value=fe,tn.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),jt&&(ut.setValue(P,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&Mc(tn,Gi),ee&&q.fog===!0&&Z.refreshFogUniforms(tn,ee),Z.refreshMaterialUniforms(tn,q,V,K,p.state.transmissionRenderTarget[x.id]),Fa.upload(P,Rs(Re),tn,ke)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fa.upload(P,Rs(Re),tn,ke),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(P,"center",B.center),ut.setValue(P,"modelViewMatrix",B.modelViewMatrix),ut.setValue(P,"normalMatrix",B.normalMatrix),ut.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const kt=q.uniformsGroups;for(let qt=0,tr=kt.length;qt<tr;qt++){const qn=kt[qt];Oe.update(qn,Xt),Oe.bind(qn,Xt)}}return Xt}function Mc(x,O){x.ambientLightColor.needsUpdate=O,x.lightProbe.needsUpdate=O,x.directionalLights.needsUpdate=O,x.directionalLightShadows.needsUpdate=O,x.pointLights.needsUpdate=O,x.pointLightShadows.needsUpdate=O,x.spotLights.needsUpdate=O,x.spotLightShadows.needsUpdate=O,x.rectAreaLights.needsUpdate=O,x.hemisphereLights.needsUpdate=O}function Sc(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,O,W){const q=xe.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),xe.get(x.texture).__webglTexture=O,xe.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,O){const W=xe.get(x);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const yc=P.createFramebuffer();this.setRenderTarget=function(x,O=0,W=0){L=x,A=O,D=W;let q=!0,B=null,ee=!1,le=!1;if(x){const fe=xe.get(x);if(fe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(fe.__webglFramebuffer===void 0)ke.setupRenderTarget(x);else if(fe.__hasExternalTextures)ke.rebindTextures(x,xe.get(x.texture).__webglTexture,xe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const we=x.depthTexture;if(fe.__boundDepthTexture!==we){if(we!==null&&xe.has(we)&&(x.width!==we.image.width||x.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(x)}}const Pe=x.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(le=!0);const Fe=xe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?B=Fe[O][W]:B=Fe[O],ee=!0):x.samples>0&&ke.useMultisampledRTT(x)===!1?B=xe.get(x).__webglMultisampledFramebuffer:Array.isArray(Fe)?B=Fe[W]:B=Fe,C.copy(x.viewport),F.copy(x.scissor),U=x.scissorTest}else C.copy(me).multiplyScalar(V).floor(),F.copy(Ue).multiplyScalar(V).floor(),U=Ve;if(W!==0&&(B=yc),ve.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&ve.drawBuffers(x,B),ve.viewport(C),ve.scissor(F),ve.setScissorTest(U),ee){const fe=xe.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,fe.__webglTexture,W)}else if(le){const fe=O;for(let Pe=0;Pe<x.textures.length;Pe++){const Fe=xe.get(x.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,W,fe)}}else if(x!==null&&W!==0){const fe=xe.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fe.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(x,O,W,q,B,ee,le,ge=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=xe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&le!==void 0&&(fe=fe[le]),fe){ve.bindFramebuffer(P.FRAMEBUFFER,fe);try{const Pe=x.textures[ge],Fe=Pe.format,we=Pe.type;if(!Le.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=x.width-q&&W>=0&&W<=x.height-B&&(x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(O,W,q,B,ye.convert(Fe),ye.convert(we),ee))}finally{const Pe=L!==null?xe.get(L).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(x,O,W,q,B,ee,le,ge=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=xe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&le!==void 0&&(fe=fe[le]),fe)if(O>=0&&O<=x.width-q&&W>=0&&W<=x.height-B){ve.bindFramebuffer(P.FRAMEBUFFER,fe);const Pe=x.textures[ge],Fe=Pe.format,we=Pe.type;if(!Le.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.bufferData(P.PIXEL_PACK_BUFFER,ee.byteLength,P.STREAM_READ),x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(O,W,q,B,ye.convert(Fe),ye.convert(we),0);const tt=L!==null?xe.get(L).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,tt);const dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cc(P,dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ee),P.deleteBuffer(We),P.deleteSync(dt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,O=null,W=0){const q=Math.pow(2,-W),B=Math.floor(x.image.width*q),ee=Math.floor(x.image.height*q),le=O!==null?O.x:0,ge=O!==null?O.y:0;ke.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,le,ge,B,ee),ve.unbindTexture()};const Ec=P.createFramebuffer(),Tc=P.createFramebuffer();this.copyTextureToTexture=function(x,O,W=null,q=null,B=0,ee=null){ee===null&&(B!==0?(na("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=B,B=0):ee=0);let le,ge,fe,Pe,Fe,we,We,tt,dt;const ot=x.isCompressedTexture?x.mipmaps[ee]:x.image;if(W!==null)le=W.max.x-W.min.x,ge=W.max.y-W.min.y,fe=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,Fe=W.min.y,we=W.isBox3?W.min.z:0;else{const nn=Math.pow(2,-B);le=Math.floor(ot.width*nn),ge=Math.floor(ot.height*nn),x.isDataArrayTexture?fe=ot.depth:x.isData3DTexture?fe=Math.floor(ot.depth*nn):fe=1,Pe=0,Fe=0,we=0}q!==null?(We=q.x,tt=q.y,dt=q.z):(We=0,tt=0,dt=0);const at=ye.convert(O.format),Re=ye.convert(O.type);let ht;O.isData3DTexture?(ke.setTexture3D(O,0),ht=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ke.setTexture2DArray(O,0),ht=P.TEXTURE_2D_ARRAY):(ke.setTexture2D(O,0),ht=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const Ye=P.getParameter(P.UNPACK_ROW_LENGTH),Xt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),li=P.getParameter(P.UNPACK_SKIP_PIXELS),jt=P.getParameter(P.UNPACK_SKIP_ROWS),Gi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,we);const ut=x.isDataArrayTexture||x.isData3DTexture,tn=O.isDataArrayTexture||O.isData3DTexture;if(x.isDepthTexture){const nn=xe.get(x),kt=xe.get(O),qt=xe.get(nn.__renderTarget),tr=xe.get(kt.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,qt.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let qn=0;qn<fe;qn++)ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(x).__webglTexture,B,we+qn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(O).__webglTexture,ee,dt+qn)),P.blitFramebuffer(Pe,Fe,le,ge,We,tt,le,ge,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||xe.has(x)){const nn=xe.get(x),kt=xe.get(O);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Ec),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tc);for(let qt=0;qt<fe;qt++)ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,B,we+qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,B),tn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,ee,dt+qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,kt.__webglTexture,ee),B!==0?P.blitFramebuffer(Pe,Fe,le,ge,We,tt,le,ge,P.COLOR_BUFFER_BIT,P.NEAREST):tn?P.copyTexSubImage3D(ht,ee,We,tt,dt+qt,Pe,Fe,le,ge):P.copyTexSubImage2D(ht,ee,We,tt,Pe,Fe,le,ge);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tn?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(ht,ee,We,tt,dt,le,ge,fe,at,Re,ot.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(ht,ee,We,tt,dt,le,ge,fe,at,ot.data):P.texSubImage3D(ht,ee,We,tt,dt,le,ge,fe,at,Re,ot):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,We,tt,le,ge,at,Re,ot.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,We,tt,ot.width,ot.height,at,ot.data):P.texSubImage2D(P.TEXTURE_2D,ee,We,tt,le,ge,at,Re,ot);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ye),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,li),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gi),ee===0&&O.generateMipmaps&&P.generateMipmap(ht),ve.unbindTexture()},this.initRenderTarget=function(x){xe.get(x).__webglFramebuffer===void 0&&ke.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ke.setTextureCube(x,0):x.isData3DTexture?ke.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ke.setTexture2DArray(x,0):ke.setTexture2D(x,0),ve.unbindTexture()},this.resetState=function(){A=0,D=0,L=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const{clamp:Te,lerp:ls}=wc,An=(i,e)=>i-Math.floor(i/e)*e,Mt=(i,e,t)=>{let n=Te((t-i)/(e-i),0,1);return n*n*(3-2*n)},gn=new k(0,1,0),Ae=(...i)=>new k(...i),hs=[[0,29,0],[0,29,-242],[0,29,-440],[0,28,-620],[21,24,-760],[113,18,-848],[244,16,-883],[360,14,-939],[496,10,-1090],[627,8,-1134],[810,8,-1134],[897,8,-1098],[924,9,-1015],[884,11,-932],[767,14,-889],[678,20,-841],[654,26,-747],[702,33,-650],[830,36,-566],[909,32,-482],[915,25,-364],[886,17,-209],[927,13,-112],[1071,12,5],[1108,12,111],[1063,12,199],[876,16,284],[827,20,358],[816,22,512],[758,22,606],[664,22,631],[571,21,596],[536,19,507],[490,14,428],[382,12,425],[311,12,499],[289,15,692],[232,21,802],[118,26,842],[32,29,786],[0,29,655],[0,29,410],[0,29,209]];class tp extends cl{getPoint(e,t){const n=super.getPoint(e,t);return n.x<50&&(n.x*=Mt(575,731,Math.abs(n.z))),n}}const us=new tp(hs.map(i=>Ae(...i)),!0,"centripetal");us.arcLengthDivisions=hs.length*512;const mt=us.getLength(),un=Math.ceil(mt/1.6),wn=us.getSpacedPoints(un),So=i=>wn[An(i,un)],Ba=wn.map((i,e)=>So(e+1).clone().sub(So(e-1)).normalize()),Kr=wn.map((i,e)=>{let t=Ba[An(e-3,un)],n=Ba[An(e+3,un)];return(t.x*n.z-t.z*n.x)/(6*mt/un)}),yo=Kr.map((i,e)=>{let t=0,n=0;for(let a=-10;a<=10;a++){const r=Math.exp(-a*a/42);t+=Kr[An(e+a,un)]*r,n+=r}return t/n}),yn=hs.map(i=>{let e=1/0,t=0;const n=Ae(...i);for(let a=0;a<un;a++){const r=n.distanceToSquared(wn[a]);r<e&&(e=r,t=a)}return t*mt/un}),Zt=[{name:"Golden Gate",from:0,view:0},{name:"Embarcadero",from:yn[4],view:yn[8]+38},{name:"Financial District",from:yn[12],view:yn[18]+38},{name:"Presidio Tunnel",from:yn[23]-38,view:yn[26]-45},{name:"Marin Headlands",from:yn[29],view:yn[37]},{name:"Golden Gate",from:yn[40],view:0}];function ic(i){return Zt.findLastIndex(e=>e.from<=An(i,mt))}function ii(i){const e=An(i,mt);return Mt(Zt[3].from-10,Zt[3].from+22,e)*Mt(Zt[4].from+6,Zt[4].from-24,e)}const Ir=9.4;function Pt(i){let e=An(i,mt)*un/mt,t=Math.floor(e),n=e-t;t===un&&(t=0,n=0);const a=wn[t].clone().lerp(wn[t+1],n),r=Ba[t].clone().lerp(Ba[t+1],n).normalize(),o=ls(yo[t],yo[t+1],n),s=r.clone().cross(gn).normalize().applyAxisAngle(r,Te(o*7.2,-.126,.126)),c=s.clone().cross(r).normalize(),l=new It().setFromRotationMatrix(new Qe().makeBasis(s,c,r.clone().negate()));return{p:a,f:r,r:s,h:c,q:l,k:o,d:i,at:(h=0,u=0,f=0)=>a.clone().addScaledVector(s,h).addScaledVector(c,u).addScaledVector(r,f)}}function ka(i){return Kr[Math.round(An(i,mt)*un/mt)]}function Bi(i=1127){let e=i;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function np(){return wn.filter((i,e)=>e%8===0).map((i,e)=>(e?"L":"M")+i.x.toFixed(1)+" "+i.z.toFixed(1)).join("")+"Z"}function Ua(i,e){let t=1/0;for(let n=0;n<wn.length;n+=5){const a=wn[n];t=Math.min(t,(a.x-i)**2+(a.z-e)**2)}return Math.sqrt(t)}class ip{constructor(e){const t=Bi(816252);this.n=211;const n=new ml,a=new Cn(1,1);n.index=a.index,n.setAttribute("position",a.attributes.position);const r=[];for(let c=0;c<this.n;c++)r.push(t(),t(),t(),t());n.setAttribute("seeds",new ia(new Float32Array(r),4)),n.instanceCount=this.n;const o=this.uniforms={clock:{value:0},density:{value:0},velocity:{value:0}},s=new Et({uniforms:o,transparent:!0,blending:2,side:2,depthWrite:!1,vertexShader:`attribute vec4 seeds;
        uniform float clock,density,velocity;
        varying vec2 co; varying float intensity,heat;
        void main(){
          float t=fract(seeds.x+clock*(1.45+seeds.z*1.21));
          float life=.25+.32*seeds.w;
          float s=t*life;
          float vy=1.28+seeds.y*5.24;
          float h=.042+vy*s-9.81*s*s;
          if(h<.0)h=abs(h)*.24;
          float z=1.71+s*(velocity*(.18+.35*seeds.z)+2.);
          float side=seeds.w>.52?1.:-1.;
          float x=(.095+seeds.z*.29+s*(.31+seeds.x*3.49))*side;
          vec3 p=vec3(x,h,z);
          vec3 trail=vec3(side*(.16+seeds.x*.8),vy-19.62*s,velocity*.43);
          vec4 point=modelViewMatrix*vec4(p,1.);
          vec4 next=modelViewMatrix*vec4(p+trail*(.0036+.0108*seeds.y),1.);
          vec2 tangent=normalize(next.xy*point.z-point.xy*next.z+vec2(.00001));
          co=position.xy*2.;
          float width=.0027+.0037*seeds.z;
          vec4 q=mix(point,next,.5+position.x);
          q.xy+=vec2(-tangent.y,tangent.x)*width*co.y;
          gl_Position=projectionMatrix*q;
          intensity=step(seeds.x*.32+seeds.w*.68,density)*(1.-t)*.81;
          heat=1.-t*t;
        }`,fragmentShader:`varying vec2 co;varying float intensity,heat;
        void main(){
          float a=intensity*(1.-abs(co.y))*(1.-co.x*.72);
          gl_FragColor=vec4(vec3(5.1,1.48*heat,.22*heat),a);
        }`});this.mesh=new yt(n,s),this.mesh.name="Titanium sparks",this.mesh.frustumCulled=!1,this.mesh.renderOrder=21,e.add(this.mesh)}update(e,t,n,a){this.mesh.visible=a>.014&&n>10,this.mesh.visible&&(this.mesh.position.copy(e.root.position),this.mesh.quaternion.copy(e.root.quaternion),this.uniforms.clock.value=t,this.uniforms.density.value=a,this.uniforms.velocity.value=n)}}class ap{constructor(e){const t=Bi(372);this.units=[];const n=new qe(2304825),a=new qe(5926008),r=new qe(2.5,1.53,.7),o=new qe(.28,1.06,2.4),s=new qe(3,.124,.05),c=new oi,l=new Va,h=(d,g)=>{const b=new is(c,l,g.length),m=new Qe;return g.forEach(([p,y,E,v,w,A,D,L=0],S)=>{m.makeRotationY(L).scale(Ae(v,w,A)).setPosition(p,y,E),b.setMatrixAt(S,m),b.setColorAt(S,D)}),b.name=d,b.computeBoundingSphere(),e.add(b),b},u=[[0,0,0,4.96,.62,1.71,n],[1.24,.087,0,3.17,.48,1.49,n],[.14,.434,0,2.68,.31,1.33,a],[.36,-.31,0,3.7,.15,1.43,o],[-1.4,.21,0,1.14,.48,1.26,n]];for(const d of[-1,1])u.push([-.24,.02,d*1.65,1.32,.115,2.34,n,-d*.24],[-.51,.051,d*2.754,.88,.192,.29,r],[-1.98,.252,d*.826,.64,.74,.08,n],[-2.09,.072,d*.826,.35,.21,.33,s],[-4.517,.072,d*.826,4.41,.036,.04,s]);for(let d=0;d<9;d++){const g=h("Sky traffic "+d,u);this.units.push({g,seed:t(),d:t(),i:d})}const f=[];for(let d=-1;d<=1;d++){const g=d*9.49;f.push([0,0,g,3.44,2.34,9.28,n],[0,.19,g,3.49,.4,8.795,o],[0,-.86,g,3.52,.115,9,r],[0,1.18,g,3.24,.112,8.94,a]);for(let b=-3;b<=3;b++)f.push([0,.19,g+b*1.14,3.5,.42,.107,n])}f.push([0,0,14.16,3.23,.944,.1,s],[0,0,-14.16,3.23,.944,.1,r]),this.shuttle=h("Pacific transit",f)}update(e,t,n=!1){for(const{g:o,seed:s,d:c,i:l}of this.units){if(n){o.visible=!1;continue}let h=295+Math.sin(s*9+e*.039)*406,u=71+c*65+Math.sin(s*13+e*.34)*3,f=[545,482,-683,-712,681,-359,70,343,568][l]+Math.cos(s*12+e*.08)*42;o.position.set(h,u,f),o.rotation.y=Math.cos(s*9+e*.039)<0?Math.PI:0,o.visible=o.position.distanceToSquared(t)<850**2}const a=1627+Math.sin(e*.41)*167,r=Pt(a);this.shuttle.position.copy(r.at(16,18.93+3.3*Math.cos(Math.PI*2*(a-1430)/520))),this.shuttle.quaternion.copy(r.q),this.shuttle.visible=!n&&t.distanceToSquared(this.shuttle.position)<440**2}}const ci=`
uniform sampler2D uSky,uRidge;
uniform float uShutter;
uniform vec3 uSun;
uniform float uNight;
uniform float uSignal;
uniform float uTime;
uniform float uTunnel;
uniform float uMeters;
uniform float uMotion;
const vec3 amber=vec3(1.,.395,.115);
const vec3 skyBlue=vec3(.21,.42,.79);
float sat(float a){return clamp(a,0.,1.);}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec3 air(vec3 color,vec3 p){
  vec3 v=p-cameraPosition;
  float dist=length(v);
  float luminous=pow(max(0.,dot(v/dist,uSun)),5.);
  vec3 fog=mix(vec3(.227,.248,.302),vec3(.938,.283,.088),luminous);
  fog=mix(fog,vec3(.019,.057,.131),uNight);
  fog=mix(fog,vec3(.07,.14,.22),uTunnel);
  float a=1.-exp(-dist*(.00092+uTunnel*.0041));
  return mix(color,fog,a);
}
vec3 sky(vec3 d){
  float theta=atan(d.x,d.z);
  float lon=atan(sin(theta+.199),cos(theta+.199));
  float elevation=asin(clamp(d.y,-1.,1.));
  float h=.202+elevation/.64;
  float strip=1.-abs(mod(.5-lon/1.347,2.)-1.);
  // Overlap the two horizon plates in angular space. The reverse view is
  // centred over the headlands with no repeated skyline or mirrored sun.
  float back=atan(-sin(lon),-cos(lon));
  float ridge=.5-.182*back-.083*sin(back*1.213);
  float blend=smoothstep(.553,.792,abs(lon));
  vec3 rgb=texture2D(uSky,vec2(clamp(strip,.005,.995),clamp(h,.013,.993))).rgb;
  float h2=.16+elevation/1.04;
  rgb=mix(rgb,texture2D(uRidge,vec2(clamp(ridge,.001,.999),clamp(h2,.013,.989))).rgb,blend);
  h=mix(h,h2,blend);
  rgb=pow(rgb,vec3(2.2));
  rgb*=1.36;
  rgb=mix(rgb,vec3(.09,.152,.22),smoothstep(.83,1.24,h));
  rgb=mix(rgb,vec3(.046,.088,.16),smoothstep(.60,1.48,elevation));
  float sun=distance(d,uSun);
  rgb+=vec3(1.,.49,.179)*(.036/(.022+sun)+.27*exp(-sun*11.)+6.*exp(-sun*sun*1700.));
  rgb+=vec3(5.,3.5,1.7)*(1.-smoothstep(.008,.010,sun));
  return mix(rgb,rgb*vec3(.095,.24,.53)+vec3(.004,.013,.028),uNight);
}
`,rp=`
varying vec3 direction;
void main(){
  direction=position;
  vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
  gl_Position=p.xyww;
}`,sp=`
varying vec3 direction;
${ci}
void main(){gl_FragColor=vec4(sky(normalize(direction)),1.);}
`,op=`
attribute vec4 surface;
varying vec4 surf;
varying vec3 P,N,L;
void main(){
  mat4 world=modelMatrix*instanceMatrix;
  P=(world*vec4(position,1.)).xyz;
  vec3 dims=vec3(length(world[0].xyz),length(world[1].xyz),length(world[2].xyz));
  N=normalize(mat3(world)*(normal/(dims*dims)));
  L=surface.a>=12.?position:position*dims;
  surf=surface;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,cp=`
varying vec4 surf;
varying vec3 P,N,L;
${ci}
void main(){
  vec3 n=normalize(N), v=normalize(cameraPosition-P),r=reflect(-v,n);
  float day=1.-uNight;
  float diffuse=max(dot(n,uSun),0.);
  float f=pow(1.-max(dot(n,v),0.),4.);
  float type=surf.a;
  vec3 key=vec3(2.8,1.13,.51)*diffuse;
  vec3 ambient=vec3(.296,.361,.505)*(.91+.66*n.y);
  vec3 color=surf.rgb*((ambient+key)*mix(.19,1.,day));
  color+=vec3(.052,.067,.085)*f*mix(.24,1.,day);
  if(type>.5&&type<1.5)color=surf.rgb;
  if(type>1.5&&type<2.5){
    // Window mullions, structural bays, louvres and individually lit offices.
    vec2 st=vec2(abs(n.x)>.7?L.z:L.x,P.y);
    vec2 cell=st/vec2(1.84,3.48);
    vec2 q=fract(cell);
    float salt=dot(surf.rgb,vec3(123.,431.,234.));
    float id=hash(floor(cell)+salt);
    float floorId=hash(vec2(floor(cell.y),salt));
    float lintel=step(.28,q.y)*step(.066,q.x)*step(q.x,.973);
    float pane=step(.032,fract(cell.x*2.))*step(.075,fract(cell.y*2.));
    float light=step(.936-.214*uNight-.19*floorId,id);
    float band=step(.06,fract(cell.x/5.));
    float flare=pow(sat(dot(r,uSun)),72.);
    vec3 reflected=mix(vec3(.102,.138,.205),vec3(.78,.28,.12),pow(sat(dot(r,uSun)),6.));
    reflected*=mix(.14,1.,day);
    color*=.55;
    color+=lintel*(reflected*(.47+f)*(.26+.41*id)+amber*flare*day*.72)*(.7+.3*pane);
    color+=.025*step(.935,q.y);
    color+=lintel*band*light*(.067+.57*floorId*floorId)*(.45+.55*pane)*mix(vec3(1.,.625,.29),vec3(.53,.82,1.),step(.66,floorId));
    color*=.58+.42*band;
    color*=.74+.26*step(.039,fract(cell.y/6.));
    color+=.061*step(.95,fract(cell.x/3.))*skyBlue*lintel;
    color*=.26+.74*smoothstep(-6.,49.,P.y);
  }
  if(type>2.5&&type<3.5){
    color*=.91+.125*hash(floor(P.xz*13.+P.y*51.));
    color*=.62+.38*smoothstep(-7.,27.,P.y);
  }
  if(type>3.5&&type<4.5){
    color=mix(surf.rgb*.066,surf.rgb*.23,.5+.5*sin(P.z*3.));
    color+=vec3(.027,.055,.11)*f;
  }
  if(type>4.5&&type<5.5){
    color=surf.rgb*(.93+.06*sin(P.y*32.))*(.68+.32*sin(P.z*.14+P.x*.21+uTime*1.62));
  }
  if(type>=12.){
    float variant=type-12.;
    vec3 face=mix(vec3(.225,.093,.061),vec3(.757,.454,.247),variant*.25);
    if(L.y>.181)color=face*(key+ambient)*.81*(1.-.805*uNight);
    if(L.y>.362&&variant<3.)color=surf.rgb*(key+ambient*1.45)*day;
    if(L.y>.389&&variant>=3.)color=vec3(.035,.027,.023)*day;
    if(abs(L.y-.028)<.034&&variant>2.5)color+=vec3(.28,.24,.21)*day;
    color*=.52+.48*smoothstep(-.48,.211,L.y);
    color+=vec3(.052,.077,.102)*(.25+sat(n.y))*(.29+uNight);
  }
  else if(type>6.5)color=surf.rgb*(uSignal>=type-6.01?8.5:.047);
  else if(type>5.5)color+=vec3(.5,.07,.014)*(.18+.82*diffuse)*day;
  gl_FragColor=vec4(air(color,P),1.);
}`,lp=`
varying vec3 P,N;
varying vec2 coord;
varying vec4 refl;
uniform mat4 uMirror;
void main(){
  P=position;N=normal;coord=uv;refl=uMirror*vec4(P,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,hp=`
varying vec3 P,N;
varying vec2 coord;
varying vec4 refl;
uniform sampler2D uReflection;
uniform sampler2D uNoise;
uniform vec3 uCars[6];
uniform vec3 uDirs[6];
uniform float uReflect;
${ci}
float stripe(float x,float w){return 1.-smoothstep(w-fwidth(x)*.56,w+fwidth(x)*.56,abs(x));}
void main(){
  vec3 delta=cameraPosition-P;
  vec3 v=normalize(delta);
  float dist=length(delta);
  vec2 moving=coord+vec2(0.,uMotion);
  float x=coord.x,y=moving.y;
  float ax=abs(x);
  vec3 g=texture2D(uNoise,moving*.43).rgb;
  vec3 g2=texture2D(uNoise,moving*vec2(.087,.022)).rgb;
  vec3 rough=texture2D(uNoise,moving*vec2(.028,.017)).rgb;
  vec3 n=normalize(N);
  float facing=clamp(dot(v,n),0.,1.);
  float shine=pow(1.-facing,3.);
  vec3 reflected=reflect(-v,n);
  float tire=abs(fract((x+.085*sin(y*.05))*.256+.5)-.5);
  float rubber=1.-smoothstep(.034,.128,abs(tire-.212));
  vec3 asphalt=mix(vec3(.021,.025,.036),vec3(.133,.131,.148),g.x*g.x);
  asphalt*=.79+g2.g*.38-.17*rubber;
  float dash=stripe(ax-3.23,.052)*step(.48,fract(y/9.));
  float edge=stripe(ax-8.33,.103);
  float edge2=stripe(ax-8.64,.027);
  float seam=stripe(fract(y/33.)-.5,.0012);
  float curb=step(8.8,ax);
  float start=(1.-step(1.,coord.y))*mod(floor(x*2.)+floor(y*2.),2.);
  float paint=max(max(max(dash,edge),edge2),start);
  asphalt=mix(asphalt,vec3(.46,.46,.435),paint*(.42+g.y*.51));
  asphalt=mix(asphalt,mix(vec3(.58,.047,.012),vec3(.58,.56,.49),step(.54,fract(y/4.6))),curb);
  asphalt*=1.-seam*.48;
  float illum=1.-uTunnel*.7-uNight*.43;
  vec3 light=vec3(.6,.73,1.04)*illum+vec3(.66,.28,.095)*pow(sat(dot(-v,uSun)),4.)*(1.-uTunnel)*(1.-uNight);
  float grains=(g.r-.5)*.12+(g2.b-.5)*.23;
  vec3 base=asphalt*light*(.82+grains*1.8);
  vec2 uv=refl.xy/refl.w*.5+.5;
  float wetness=.4+.51*rough.y+.2*g2.y;
  vec2 jitter=(g.rg-.5)*vec2(.0024,.018)+(g2.br-.5)*vec2(.0018,.006);
  jitter*=clamp(10./dist,.13,1.);
  vec3 spec=texture2D(uReflection,clamp(uv+jitter,.001,.999)).rgb;
  float visible=smoothstep(.0,.07,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)))*uReflect;
  spec=mix(vec3(.121,.137,.197)*illum,spec,visible);
  float specWeight=(.081+.43*shine)*wetness*(1.-paint*.75)*(1.-.1*rubber);
  base+=spec*specWeight*(.78+.33*g.x);
  float sun=sat(dot(reflected,uSun));
  base+=vec3(.93,.299,.072)*pow(sun,123.)*shine*(.36+g.g)*(1.-uTunnel)*(1.-uNight);
  float shadow=1.;
  for(int i=0;i<6;i++){
    vec3 a=P-uCars[i];vec3 dir=uDirs[i];
    vec2 q=vec2(dot(a,vec3(-dir.z,0.,dir.x)),dot(a,dir));
    float core=length(q*vec2(.697,.274));
    shadow*=mix(.062,1.,smoothstep(.51,1.14,core));
    float wheel=length(vec2(abs(q.x)-.821,min(abs(q.y+1.928),abs(q.y-1.66)))*vec2(3.16,1.86));
    shadow*=mix(.08,1.,smoothstep(.11,1.56,wheel));
    vec3 b=a+uSun*1.21;
    shadow*=.52+.48*smoothstep(.3,1.41,length(vec2(dot(b,vec3(-dir.z,0.,dir.x))*.72,dot(b,dir)*.304)));
  }
  base*=shadow;
  vec3 toCar=P-uCars[0];
  vec3 cd=uDirs[0];
  float taillight=abs(dot(toCar,vec3(-cd.z,0.,cd.x)));
  float rear=-dot(toCar,cd);
  base+=vec3(.52,.012,.002)*exp(-taillight*5.3-abs(rear-2.77)*1.45)*(.27+.73*g.b);
  base*=.58+.42*smoothstep(0.,1.9,9.45-ax);
  base+=vec3(.005,.026,.044)*pow(max(0.,1.-abs(ax-8.88)*.63),2.);
  gl_FragColor=vec4(air(base,P),1.);
}
`,up=`
attribute float occlusion;
attribute vec4 lacquer;
attribute vec4 properties;
varying vec3 P,N,local;
varying vec4 albedo,params;
varying float aoBake;
uniform vec3 uPaint;
uniform float uRoll;
uniform float uSteer;
uniform float uWheel;
void main(){
  vec3 pos=position;
  vec3 n=normal;
  if(uWheel>.5){
    float a=uRoll;
    mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
    pos.yz=turn*pos.yz;
    n.yz=turn*n.yz;
    if(uWheel<1.5){
      turn=mat2(cos(uSteer),sin(uSteer),-sin(uSteer),cos(uSteer));
      pos.xz=turn*pos.xz;n.xz=turn*n.xz;
    }
  }
  local=pos;
  P=(modelMatrix*vec4(pos,1.)).xyz;
  N=normalize(mat3(modelMatrix)*n);
  albedo=vec4(mix(lacquer.rgb,uPaint,properties.a),lacquer.a);
  params=properties;aoBake=occlusion;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`,fp=`
varying vec3 P,N,local;
varying vec4 albedo,params;
varying float aoBake;
uniform float uWheel;
uniform float uSpeed;
${ci}
vec3 showroom(vec3 r,float rough){
  float day=1.-uNight;
  float edge=.025+.17*rough;
  float skyline=smoothstep(-.09-edge,.12+edge,r.y);
  vec3 color=mix(vec3(.075,.076,.081),vec3(.38,.51,.76),skyline);
  float facing=pow(sat(dot(uSun,r)),4.);
  color+=vec3(1.6,.49,.135)*facing*skyline;
  float strip=1.-smoothstep(.015,.12+edge,abs(r.y-.09));
  color+=strip*vec3(1.,.78,.55)*(.48+facing);
  float block=sin(r.z*13.+r.x*3.+uMeters*.045);
  color*=.68+.32*smoothstep(-.11,.43+edge,block);
  color*=.36+.64*day;
  color=mix(color,vec3(.012,.03,.058),uTunnel*.95);
  float bar=1.-smoothstep(.025,.064+rough*.25,abs(abs(r.x)-.71)+.11*abs(r.y-.48));
  color+=bar*vec3(.82,1.3,1.82)*(.86+2.*uTunnel);
  float softbox=pow(sat(dot(r,normalize(vec3(-.53,.77,.27)))),14.);
  color+=vec3(1.9,2.38,3.35)*softbox*(1.-.43*uTunnel);
  color+=vec3(1.8,1.47,1.13)*pow(sat(dot(r,normalize(vec3(-.95,.22,-.29)))),32.);
  float passing=pow(.5+.5*cos((uMeters+P.z*.13)*.384),6.);
  color+=passing*vec3(.85,1.06,1.28)*pow(sat(r.y),5.)*(.6+3.*uTunnel);
  return color;
}
void main(){
  vec3 v=normalize(cameraPosition-P);
  vec3 n=normalize(N);
  if(!gl_FrontFacing)n=-n;
  vec3 r=reflect(-v,n);
  float ndv=sat(dot(n,v));
  float metallic=params.r,rough=albedo.a,emit=params.g;
  float coat=params.b;
  vec3 base=albedo.rgb;
  if(uWheel>.5){
    float radius=length(local.yz);
    float moving=smoothstep(.061,.37,uSpeed*uShutter);
    if(radius>.258&&radius<.308&&abs(local.x)>.12)
      base=mix(base,vec3(.056,.049,.048),moving*.945);
    if(radius>.331) {
      float grain=hash(floor(vec2(local.x*1325.,radius*590.)));
      base*=.76+.46*grain;
    }
  }
  float height=local.y+step(.5,uWheel)*.362;
  float ao=.18+.82*smoothstep(-.01,.365,height);
  float edge=pow(1.-ndv,4.);
  vec3 hemi=mix(vec3(.19,.129,.108),vec3(.89,1.06,1.35),.5+.5*n.y);
  vec3 key=vec3(2.15,1.23,.67)*max(0.,dot(n,uSun));
  vec3 soft=vec3(.66,.66,.72)*max(0.,dot(n,normalize(vec3(-.84,.55,-.42))));
  vec3 fill=mix(hemi+key+soft,hemi*vec3(.24,.31,.58)+soft*.5,uNight);
  fill=mix(fill,hemi*vec3(.45,.61,.9)+soft*.48,uTunnel);
  vec3 color=base*fill*(1.-metallic*.66);
  vec3 f0=mix(vec3(.021+coat*.031),base,metallic);
  vec3 F=mix(f0,vec3(.74),edge);
  vec3 env=showroom(r,rough);
  // Reflections follow the azimuth of the bay and the lights along the
  // elevated road. The clear coat carries more detail than the rubber.
  float clear=smoothstep(.12,.85,coat);
  if(clear>.01){
    float noon=(1.-uTunnel)*(1.-uNight);
    vec3 reflectedSky=sky(r);
    vec3 plate=reflectedSky*1.16+vec3(.081,.086,.139);
    env=mix(env,plate,clear*noon*(.16+.35*(1.-ndv))*smoothstep(-.85,.16,r.y));
    float line=1.-smoothstep(.016,.081,abs(r.y+.089-.062*sin(r.x*9.+uMeters*.021)));
    float overhead=pow(sat(r.y),3.)*pow(.5+.5*cos(r.x*14.+r.z*4.+uMeters*.494),11.);
    env+=(vec3(.57,.91,1.35)*line*(.61+uTunnel*1.53)+vec3(.412,.822,1.14)*overhead*(.99+uTunnel*3.08))*clear;
  }
  if(uWheel<.5&&rough>.39&&metallic>.39&&metallic<.55){
    vec2 texel=(local.xz+local.y*vec2(.22,.82))*197.;
    vec2 slope=fwidth(texel);
    vec2 threads=cos(vec2(texel.x+texel.y,texel.x-texel.y)*6.283);
    float weave=threads.x*threads.y*(1.-smoothstep(.17,.91,max(slope.x,slope.y)));
    env*=.92+.15*weave;
    color*=1.+.13*weave;
  }
  color+=F*env*(1.-.89*rough);
  float peak=pow(sat(dot(r,uSun)),mix(290.,10.,rough));
  peak*=pow(1.-rough*.88,2.);
  color+=peak*(vec3(3.1,1.52,.56)*(.192+F))*(1.-uTunnel)*(1.-uNight);
  color+=pow(1.-ndv,3.)*vec3(1.,.437,.15)*(.97-rough)*sat(dot(n,uSun)+.42)*.78*(1.-uTunnel)*(1.-uNight);
  color*=ao*mix(.197,1.,aoBake);
  color+=base*emit*5.;
  gl_FragColor=vec4(air(color,P),0.);
}
`,Nr=`
varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,dp=`
varying vec2 st;
uniform sampler2D tex;
uniform vec2 axis;
uniform float pre;
vec3 fetch(vec2 q){
  vec3 c=texture2D(tex,q).rgb;
  if(pre>.5)c=max(c-.79,vec3(0.));
  return min(c,vec3(7.));
}
void main(){
  vec3 c=fetch(st)*.227027;
  c+=.316216*(fetch(st+axis*1.384615)+fetch(st-axis*1.384615));
  c+=.07027*(fetch(st+axis*3.230769)+fetch(st-axis*3.230769));
  gl_FragColor=vec4(c,1.);
}`,Eo=`
varying vec2 st;
uniform sampler2D tex,depthMap,glow;
uniform vec4 flow;
uniform mat4 transform;
uniform float reproject;
uniform float near,far,amount,grain,exposure;
uniform vec2 px;
uniform vec2 lens;
float rnd(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 film(vec3 c){
  c*=exposure;
  vec3 a=c*(2.51*c+.03);
  vec3 b=c*(2.43*c+.59)+.14;
  c=clamp(a/b,0.,1.);
  return pow(c,vec3(.454545));
}
void main(){
  vec4 raw=texture2D(tex,st);
  float z=texture2D(depthMap,st).r;
  float w=near*far/(far-(far-near)*z);
  vec2 vel=(flow.xy-(st*2.-1.)*flow.w)*.5/max(.1,w+flow.w);
  if(reproject>.5){
    vec4 prev=transform*vec4(st*2.-1.,z*2.-1.,1.);
    vel=prev.xy*.5/max(.0001,prev.w)+.5-st;
  }
  vel*=min(1.,.109/max(.0001,length(vel)))*raw.a*amount;
  vec3 c=raw.rgb;
  if(dot(vel,vel)>.00000071){
    float noise=rnd(gl_FragCoord.xy);
    float total=1.;
    for(int i=0;i<BLUR_TAPS;i++){
      float t=(float(i)+noise)/float(BLUR_TAPS)-.5;
      vec4 q=texture2D(tex,st+vel*t);
      float f=q.a*(1.-abs(t));
      c+=q.rgb*f;total+=f;
    }
    c/=total;
  }
  #ifdef CINEMA
  // Integrate a thin-lens aperture on distant scenery. The G-buffer mask
  // keeps the lead car in focus, even through the suspension gaps.
  float blur=lens.y*smoothstep(lens.x,lens.x*3.8,w)*raw.a;
  if(blur>.00022){
    vec3 sum=c;float count=1.;
    float phase=rnd(gl_FragCoord.xy)*6.283185;
    for(int j=0;j<24;j++){
      float th=float(j)*2.39996+phase;
      float t=(float(j)+.5)/24.;
      vec2 rot=vec2(cos(th),sin(th))*sqrt(t)*vec2(px.x/px.y,1.);
      vec2 uv=st+rot*blur+vel*(t-.5);
      vec4 q=texture2D(tex,uv);
      sum+=q.rgb*q.a;
      count+=q.a;
    }
    c=mix(c,sum/count,.91);
  }
  #endif
  vec3 light=texture2D(glow,st).rgb;
  c+=light*.245;
  #ifdef CINEMA
    vec3 stretch=vec3(0.);
    for(int i=1;i<=7;i++){
      vec2 off=vec2(float(i)*.0041,0.);
      stretch+=texture2D(glow,st+off).rgb+texture2D(glow,st-off).rgb;
    }
    c+=stretch*.0055;
  #endif
  vec2 q=st-.5;
  c*=1.04-.81*dot(q,q);
  c=film(max(vec3(.00002),c));
  c=(c-.5)*1.045+.5;
  c+=vec3(.012,.013,.023);
  c+=vec3(.0,.011,.025)*max(0.,.5-c.r);
  c+=grain*(rnd(gl_FragCoord.xy*1.47)-.5);
  gl_FragColor=vec4(c,1.);
}`,Ia=12905471,ac=5166591,Or=16753742,Ai=16725013,Qt=1845560,pp=(i,e=gn)=>new It().setFromRotationMatrix(new Qe().makeBasis(e.clone().cross(i).normalize(),e,i));function mp(){const i=document.createElement("canvas"),e=2048,t=2048;i.width=e,i.height=t;const n=i.getContext("2d"),a=(l,h,u,f,d="#fff",g="center",b=980)=>{n.font=f,n.fillStyle=d,n.textAlign=g,n.textBaseline="middle",n.fillText(l,h,u,b)};function r(l,h,u,f,d){n.save(),n.translate(l,h),n.transform(1,0,-.42,1,0,0);for(let g=0;g<f;g++)n.fillStyle=d,n.fillRect(g*u*.56,0,u*.37,u);n.restore()}const o=(l,h,u,f)=>{n.fillStyle="white";for(let d=0;d<u;d++)for(let g=0;g<u;g++)(d+g)%2===0&&n.fillRect(l+d*f,h+g*f,f,f)},s=["SAN FRANCISCO","EMBARCADERO","FINANCIAL DISTRICT","PRESIDIO TUNNEL","MARIN HEADLANDS","GOLDEN GATE","APEX","2086","100","50","APEX","SAN FRANCISCO","APEX","PACIFIC","07","SF"];for(let l=0;l<16;l++)n.save(),n.translate(l%2*1024,Math.floor(l/2)*256),n.beginPath(),n.rect(0,0,1024,256),n.clip(),n.fillStyle=["#0b111e","#1c2737","#081326","#ff3e13","#122634","#0c1021","#fa3d17","#121525","#e6ebed","#e6ebed","#111522","#101520","#101520","#142139","#fc4114","#173755"][l],n.fillRect(0,0,1024,256),l<6?(l===0?(o(30,49,6,26),o(838,49,6,26)):(r(75,74,102,3,l===3?"#fff":"#ff4916"),r(853,74,102,3,l===3?"#fff":"#ff4916")),a(s[l],512,111,"italic 900 109px Inter","#fcfdff","center",580),a(l===0?"G R A N D    P R I X     /     2 0 8 6":"A P E X    /    S E C T O R    0 "+l,512,194,"600 33px Inter","#e6f2ff"),n.fillStyle="#fff3",n.fillRect(0,8,1024,3),n.fillRect(0,244,1024,3)):l===8||l===9?a(s[l],512,128,"900 254px Inter","#0b1526","center",870):l===11||l===12?a(l===11?"S A N   F R A N C I S C O":"P O R T    O F",512,132,"800 200px Inter","#ffeeb5","center",960):l===13?(a("PACIFIC",512,112,"italic 920 187px Inter","#d7f7ff"),a("T R A N S I T   /   S A N   F R A N C I S C O",512,212,"700 34px Inter","#66e0ff")):l===14||l===15?a(s[l],512,130,"italic 900 268px Inter","#ffffff","center",932):(r(88,57,138,3,l===10?"#ff4916":"#ffffff"),a(s[l],613,130,"italic 900 226px Inter","#fff","center",646)),n.restore();const c=new sl(i);return c.anisotropy=8,c}class gp{constructor(e){this.city=e,this.map=mp(),this.signs=[]}add(e,t,n,a,r,o=1){const s=new Qe().compose(t,n,Ae(a,r,1));this.signs.push({m:s,id:e,g:o})}finish(){const e=new is(new Cn(1,1),new Et({uniforms:{...this.city.material.uniforms,sheet:{value:this.map}},side:2,vertexShader:`attribute vec2 style;varying vec2 st;varying float gain;varying vec3 P;
      void main(){P=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      vec2 tile=vec2(mod(style.x,2.),7.-floor(style.x/2.));
      st=(tile+mix(vec2(.006),vec2(.994),uv))/vec2(2.,8.);
      gain=style.y;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:ci+`varying vec2 st;varying vec3 P;varying float gain;uniform sampler2D sheet;
      void main(){vec3 albedo=pow(texture2D(sheet,st).rgb,vec3(2.2));
        vec3 c=albedo*(gain+.06*sin(st.y*5600.));
        gl_FragColor=vec4(air(c,P),1.);}`}),this.signs.length),t=[];this.signs.forEach(({m:n,id:a,g:r},o)=>{e.setMatrixAt(o,n),t.push(a,r)}),e.geometry.setAttribute("style",new ia(new Float32Array(t),2)),e.name="Circuit signage",this.city.scene.add(e),this.mesh=e}}function bp(i,e){const t=new It().setFromAxisAngle(gn,Math.PI);function n(a,r){const o=Pt(a),s=(l,h,u,f,d,g,b,m=0,p=1)=>i.add(o.at(l,h,u),f,d,g,b,m,o.q,p),c=r===0?8.3:7.5;s(0,c,0,22.6,2.98,1.44,Qt),s(0,c+1.51,0,23,.148,1.71,5400953),s(0,c-1.43,0,23,.114,1.81,Qt),s(0,c-1.6,0,20,.071,.633,r===3?Ai:Ia,1,3.2),e.add(r,o.at(0,c,-.757),o.q,16.62,2.7,1.42),e.add(10,o.at(0,c,.757),o.q.clone().multiply(t),10.1,2.57,1.54);for(const l of[-1,1]){s(l*10.49,c*.5,0,.85,c,1.22,4016215),s(l*10.49,c*.5,-.67,.17,c,.1,r===0?Ai:ac,1,4);for(let h=0;h<3;h++){const u=l*(8.83+h*.72);i.bar(o.at(u-.29,c-.85,-.84),o.at(u+.29,c+.85,-.84),.21,Ai,1,2.21,!0)}if(i.bar(o.at(l*10.21,4.17,0),o.at(l*8.2,c-1,0),.354,5399155,0,1,!0),r===0)for(let h=0;h<5;h++)s(l*10.38,1.84+.69*h,-.76,.46,.368,.16,Ai,1,2.9)}if(r===0){s(0,c-2.051,0,4.8,1.176,1.02,725019);for(let l=-2;l<=2;l++)s(l*.89,c-2.09,-.532,.645,.628,.104,5441801,1,.74),s(l*.89,c-2.09,-.648,.36,.391,.174,Ai,9+l,1.73)}}i.part("08 • Race gantries",620);for(let[a,r]of[[mt-6,0],[778,1],[1870,2],[3187,3],[4037,4],[5310,5]])n(a,r);for(let a of[742,1736,2112,2662,3355,4158,4802,5068])for(let[r,o]of[[100,8],[50,9]]){const s=Pt(a-r),c=Math.sign(s.k)||1;i.add(s.at(-c*10.08,2.17),.094,2.42,.096,Qt,0,s.q),i.add(s.at(-c*10.08,3.3),1.62,1.23,.135,Qt,0,s.q),e.add(o,s.at(-c*10.08,3.3,-.083),s.q,1.54,1.14,.923)}i.part("09 • Circuit displays",369);for(let[a,r]of[[792,910],[1208,1421],[1605,1713],[1981,2105],[2300,2475],[2540,2645],[2776,3064],[4108,4211],[4455,4611],[4785,4908],[5076,5216]])for(let o=a;o<r;o+=10){const s=Pt(o),c=o<1e3?1:Math.sign(Pt(a).k)||1,l=s.q.clone().multiply(new It().setFromAxisAngle(gn,-c*Math.PI*.5)),h=[10,6,7,10,13,10,6][Math.floor(o/27)%7];i.add(s.at(c*10.2,1.864),.27,2.05,10.47,Qt,0,s.q),e.add(h,s.at(c*10,1.85),l,9.95,1.787,1.12),(o-a)%30===0&&(i.add(s.at(c*10.36,4.51),.121,4.3,.12,7505048,0,s.q),e.add(h===10?14:15,s.at(c*10.45,5.07,-.08),s.q,1.25,2.731,1.43))}}function _p(i,e){i.part("10 • Ferry Building",1e3);const a=new It().setFromAxisAngle(gn,.39),r=a.clone().multiply(new It().setFromAxisAngle(Ae(1,0,0),Math.PI*.5)),o=Ae(320,0,-1001),s=(l,h,u)=>Ae(l,h,u).applyQuaternion(a).add(o);function c(l,h,u,f,d,g,b=13546136,m=3,p=1,y="box"){i.add(s(l,h,u),f,d,g,b,m,a,p,y)}c(0,0,-2,185,8,68,6838099),c(0,9,-2,165,13,29),c(0,15.46,-2,169,.912,31,4679526),c(0,19,0,159,6.6,23),c(0,22.81,0,166,1.29,25,4679526),c(0,25.03,-1,162,3,18,4679526),c(0,16.34,12.72,164,.42,1.6,11900276),c(0,22.05,12.08,162,.45,1.23,15783853),c(0,22.41,12.12,164,.23,1.78,9593925),c(0,15.67,14.17,167,.091,.39,Or,1,1.37);for(let l=-12;l<=12;l++){let h=l*6.34;c(h,8,12.62,4.03,9,.527,3617590),c(h,8,13,2.93,6,.37,16762509,1,.61);const u=(f,d,g,b=0,m=1)=>i.add(s(h,19.39,d),f,.151,f,g,b,r,m,"round");u(4.54,11.89,11768696,3),u(3.99,12.05,4733752),u(3.21,12.16,15768923,1,.544),c(h,18.063,11.97,4.01,2.71,.4,4733752),c(h,18.158,12.211,3.21,2.51,.15,16759673,1,.47),c(h,18.86,12.36,.149,4.44,.181,5257263),c(h,19.411,12.36,3.48,.19,.187,6375476),c(h,16.835,12.054,4.52,.24,1.01,14858897),c(h+3.16,18.924,11.671,.56,5.59,1.08,14796198),c(h+3.16,21.456,11.956,1.07,.46,.853,15324081),c(h+2.71,11.03,13,.62,12,1.22),c(h,23.72,11,.63,2.27,.46,14994092),l%4===0&&c(h,15.1,13.5,1.46,.22,.54,Or,1,2)}for(let l of[-1,1])c(l*43,26,8,51,4.5,.31,Qt),e.add(l<0?12:11,s(l*43,26,8.27),a,51,4.4,2.5);c(0,28,0,16,32,16),c(0,43,0,18,2.08,18),c(0,53,0,14,19,14),c(0,62.4,0,16,1.19,16);for(let l=-1;l<=1;l++)for(let h of[-1,1])c(l*3.8,35,h*8.06,2.18,11,.55,5785149),c(h*8.06,35,l*3.8,.55,11,2.18,5785149),c(l*3.8,59.7,h*7.07,1.46,2.91,.35,7164736);for(let l=0;l<4;l++){const h=a.clone().multiply(new It().setFromAxisAngle(gn,l*Math.PI/2)),u=Ae(0,0,1).applyQuaternion(h),f=Ae(1,0,0).applyQuaternion(h),d=s(0,51.76,0).addScaledVector(u,7.491);i.bar(d.clone().addScaledVector(u,-.44),d,10.7,Qt),i.add(d.clone().addScaledVector(u,.12),9.47,.32,9.47,16768705,1,h.clone().multiply(new It().setFromAxisAngle(Ae(1,0,0),Math.PI*.5)),1.7,"round");const g=(b,m)=>d.clone().addScaledVector(u,.37).addScaledVector(gn,m*Math.cos(b)).addScaledVector(f,m*Math.sin(b));for(let b=0;b<12;b++)i.bar(g(b*Math.PI/6,3.68),g(b*Math.PI/6,4.33),.22,Qt);for(let b of[-1,.47])i.bar(g(b,0),g(b,b<0?2.36:3.34),.321,Qt)}for(let l of[-1,1])for(let h of[-1,1])c(l*7.685,34.53,h*7.685,.92,17.1,.92,15126700),c(l*6.82,53,h*6.82,.79,18.92,.79,14731948),c(l*6.82,60.73,h*6.82,.067,5.43,.872,Or,1,2.2);for(let l of[27.4,41.68,44.52,57.71,61.53]){const h=l<43?17.6:15.21;c(0,l,0,h,.42,h,11243115),c(0,l+.34,0,h+.275,.152,h+.275,15916723)}c(0,64,0,10.74,4,10.74),c(0,71.47,0,16.16,13.12,16.16,4679526,0,1,"spire"),c(0,80.1,0,.267,8.43,.267,Qt),c(0,84.14,0,.91,.91,.91,Ai,1,6)}function vp(i){const e=Bi(816);i.part("11 • Grandstands",294);for(let[t,n,a]of[[905,1065,1],[1405,1681,-1],[2776,3035,1],[4655,4816,-1]])for(let r=t;r<n;r+=12){const o=Pt(r),s=a,c=(l,h,u,f,d,g,b,m=0,p=1)=>i.add(o.at(l*s,h,u),f,d,g,b,m,o.q,p);c(16.94,-1,0,13,2.14,12.9,1647665),c(21.3,4.2,0,.51,17.31,.49,4346982),c(17.1,11.04,0,12.75,.47,12.9,3556695),i.bar(o.at(s*21.31,8.83),o.at(s*11.04,10.975),.16,10659757),c(11,10.7,0,.22,.161,11.71,Ia,1,3.3),c(10.72,.96,0,.18,2.77,12.34,2634566),c(10.54,2.22,0,.17,.127,12.1,7701912),c(10.6,.678,0,.107,.074,11.75,16755834,1,2.09),c(10.83,2.826,0,.05,.066,12.54,8887213);for(const l of[-5.96,-3,0,3])c(10.85,2.52,l,.068,.79,.078,8491678),i.bar(o.at(s*11,10.94,l),o.at(s*21.4,9.56,l),.055,9674670);for(let l=0;l<8;l++){const h=12+l*1.135,u=1+l*.686;c(h,u-1.08,0,1.2,2.25,12.91,3883603),c(h-.66,u,0,.075,.076,12.61,5726323),c(h+.23,u+.424,0,.083,.891,11.335,2437185),c(h+.075,u+.128,0,.421,.094,11.31,4281197),c(h-.46,u+.058,5.71,.704,.079,.215,14084095,1,1.43);for(let f=0;f<13;f++){const d=[4281711,10565676,1120294,13357276,14965046,2701641,4229795,6704714,4403812][Math.floor(e()*9)];if(e()<.091)continue;let g=-5.28+f*.874+e()*.16,b=.821+e()*.329;const m=e()<.5?-1:1;let p=h-.08;if(i.add(o.at(p*s,u+.186+b*.5,g),.52,b,.552,d,12+Math.floor(e()*5),o.q,1.12,"fan"),e()<.24){const y=e()<.5,E=o.at((p-.13)*s,u+.81,g+m*.37),v=o.at((p-.31)*s,u+b+(y?.417:.036),g+m*(y?.53:.21));i.bar(o.at(p*s,u+.767,g+m*.17),E,.127,d),i.bar(E,v,.111,d),i.add(v,.116,.145,.122,12881e3),e()<.34&&(c(p-.36,u+b+(y?.541:.151),g+m*(y?.53:.21),.063,.189,.109,Qt),c(p-.41,u+b+(y?.573:.193),g+m*(y?.53:.21),.026,.065,.043,Ia,5,5.8))}}}(r-t)%36===0&&c(15,10.49,.02,2.73,.32,.271,Ia,1,3.96)}}function xp(i){const e=Bi(839),t=new Cn(3250,4300,144,186);t.rotateX(-Math.PI/2);const n=t.attributes.position;for(let s=0;s<n.count;s++){let c=n.getX(s),l=n.getZ(s);const h=(b,m,p,y)=>y*Math.exp(-(b*b+m*m)/(p*p));let u=h(c+737,l+944,336,98)+h(c-1366,l-1048,303,110)+h(c-721,l+1690,311,108);const f=Math.sin(c*.012+l*.005)+.55*Math.sin(c*.037-l*.011)+.56*Math.sin(l*.05),d=h(c+546,l+801,219,61)+h(c+1014,l+774,286,117)+h(c+336,l+1588,238,77),g=1+.067*Math.sin(c*.069)*Math.cos(l*.047)+.043*Math.cos(c*.158+l*.232);u=(u+d)*g*(1+.13*f)-30+e()*4.1,c>-165&&l<955&&c<1136&&l>-1294&&(u=Math.min(-7,u)),n.setY(s,u)}t.computeVertexNormals();const a=[],r=t.index.array;for(let s=0;s<r.length;s+=3){let c=r[s],l=r[s+1],h=r[s+2];Math.max(n.getY(c),n.getY(l),n.getY(h))>=-3.2&&a.push(c,l,h)}t.setIndex(a);const o=new Et({uniforms:i.material.uniforms,vertexShader:"varying vec3 P,N;void main(){P=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:ci+`varying vec3 P,N;uniform sampler2D uNoise;
    void main(){
      vec3 n=normalize(N);
      vec2 s=P.xz+P.y*vec2(.8,.37);
      vec3 b=texture2D(uNoise,s*.000194).rgb;
      vec3 g=texture2D(uNoise,s*.00071).rgb;
      float relief=dot(n,normalize(vec3(-.36,.11,.923)))+.42*(b.r+g.g-1.);
      vec3 cliff=mix(vec3(.012,.019,.036),vec3(.098,.052,.049),smoothstep(-.1,.81,relief));
      float trees=smoothstep(.16,.68,g.x+b.y*.28);
      cliff*=.66+.63*trees;
      float haze=smoothstep(280.,1540.,length(cameraPosition-P));
      vec3 distant=vec3(.072,.072,.106)+vec3(.12,.049,.03)*(1.-smoothstep(0.,171.,P.y));
      cliff=mix(cliff,distant,.66*haze);
      cliff*=1.-.65*uNight;
      vec2 cell=P.xz*vec2(.144,.113);
      float homes=smoothstep(.955,1.,hash(floor(cell)))*smoothstep(3.,31.,P.y)*(1.-smoothstep(.52,.966,P.y*.007))*smoothstep(.1,.91,n.y);
      homes*=1.-smoothstep(.03,.26,length(fract(cell)-.5));
      cliff+=homes*vec3(1.,.46,.18)*1.7;
      gl_FragColor=vec4(cliff,1.);
    }`});i.headlands=new yt(t,o),i.headlands.name="Marin hills",i.scene.add(i.headlands)}function Mp(i,e){i.part("12 • Sky rail",599);for(let[t,n,a,r]of[[1430,1950,1,1],[2113,2482,1,-1],[2503,2799,-1,1],[2786,3190,1,-1],[4266,4580,1,-1]]){const o=s=>{const c=Pt(s),l=(s-t)/(n-t),h=16*(a+(r-a)*(.5-.5*Math.cos(Math.PI*l)));return c.at(h,17+3.3*Math.cos(2*Math.PI*l))};for(let s=t;s<n;s+=8){const c=o(s),l=o(s+8),h=l.clone().sub(c).normalize(),u=pp(h),f=c.clone().lerp(l,.5),d=c.distanceTo(l);i.add(f,4.74,1.42,d+.46,2174522,0,u);for(let g of[-1,1]){const b=Ae(2.39*g,.071,0).applyQuaternion(u);i.add(f.clone().add(b),.068,.175,d+.56,ac,1,u,3.11)}(s-t)%48===0&&Ua(c.x,c.z)>13.75&&(i.add(c.clone().add(Ae(0,-28,0)),1.44,56,2.43,5527909),i.add(c.clone().add(Ae(0,-1.11,0)),5.6,1.36,3.5,8885411))}}i.part("13 • Digital facades",509);for(let[t,n,a,r,o,s]of[[1540,1,21,24,15,19],[1771,-1,13,36,14,25],[1953,-1,27,9,13,21],[2192,1,37,9,6,27],[2382,-1,21,39,15,25],[2710,-1,15,29,14,23],[2920,-1,25,15,10,19],[3102,1,24,12,13,20],[4340,1,36,12,6,22]]){const c=Pt(t),l=c.at(n*21,s),h=c.q.clone().multiply(new It().setFromAxisAngle(gn,-n*1.13)),u=Ae(0,0,.49).applyQuaternion(h);i.add(l,a+.56,r+.56,.88,Qt,0,h),i.add(l.clone().add(Ae(0,-r*.32,0)),a*.59,r*.56,2,Qt,0,h),e.add(o,l.clone().add(u).add(u).add(u),h,a,r,1.64);for(let f of[-.46,.46]){const d=Ae(f*a,-31,-1.34).applyQuaternion(h);i.add(l.clone().add(d),.66,63,.66,5267574,0,h)}}}function Sp(i){const e=i.screens=new gp(i);bp(i,e),_p(i,e),vp(i),xp(i),Mp(i,e),e.finish()}const Yi=16756071,Br=12115967,kr=16725011,yp=new oi,Ep=new ra(.5,.5,1,12),Tp=new ra(.5,.5,1,6),Ap=new ra(.024,.5,1,4,1,!1,Math.PI*.25);function rc(i=!1){const e=new Vt,t=[],n=[],a=i?4:7,r=i?[[-.5,.51,.514],[.116,.469,.535],[.197,.232,.243],[.36,.286,.297],[.497,.179,.177]]:[[-.5,.41,.423],[-.165,.44,.49],[.105,.39,.46],[.184,.217,.258],[.203,.127,.142],[.228,.204,.212],[.346,.251,.237],[.426,.231,.241],[.489,.157,.16],[.506,.04,.041]];for(let o=0;o<r.length;o++){const[s,c,l]=r[o];for(let h=0;h<a;h++){let u=(h+.5)*2*Math.PI/a;t.push(c*Math.cos(u),s,l*Math.sin(u));const f=o*a+h,d=o*a+(h+1)%a;o&&n.push(f-a,f,d-a,d,d-a,f)}}return e.setAttribute("position",new Dt(t,3)),e.setIndex(n),e.computeVertexNormals(),e}const wp={box:yp,round:Ep,thin:Tp,spire:Ap,fan:rc()},Rp=rc(!0),Zn=new It,Cp=(i,e=1)=>new qe(i).multiplyScalar(e);class Pp{constructor(e,t){this.scene=e,this.batches=new Map,this.parts=[],this.grandstands=[],this.material=new Et({uniforms:t,vertexShader:op,fragmentShader:cp}),this.random=Bi(728),this.makeRoad(t),this.bridge(),this.railings(),this.downtown(),this.subway(),Sp(this),this.bake()}part(e,t){this.label=e,this.cull=t}add(e,t,n,a,r,o=0,s=Zn,c=1,l="box"){if(!s.isQuaternion||!Number.isFinite(t+n+a+e.x+e.y+e.z+s.w+c))throw new RangeError("Invalid transform in "+this.label);if(Math.min(t,n,a)<1e-4)return;const h=l==="fan"?48:158,u=this.cull>0?Math.floor(e.x/h)+":"+Math.floor(e.z/h):"global",f=this.label+" "+u+" "+l;this.batches.has(f)||this.batches.set(f,{shape:l,items:[],range:this.cull,label:this.label});const d=Cp(r,c);this.batches.get(f).items.push({matrix:new Qe().compose(e,s,Ae(t,n,a)),color:[d.r,d.g,d.b,o]})}bar(e,t,n,a,r=0,o=1,s=!1,c=n){const l=t.clone().sub(e),h=e.clone().lerp(t,.5);this.add(h,n,l.length(),c,a,r,new It().setFromUnitVectors(gn,l.normalize()),o,s?"box":"thin")}bake(){for(const[e,{shape:t,items:n,range:a,label:r}]of this.batches){const o=wp[t].clone(),s=new Float32Array(n.length*4),c=new is(o,this.material,n.length);for(let l=0;l<n.length;l++)c.setMatrixAt(l,n[l].matrix),s.set(n[l].color,l*4);if(o.setAttribute("surface",new ia(s,4)),c.computeBoundingSphere(),c.name=e,c.userData={label:r,shape:t,range:a,underground:/^(02 |03 |07 |08 |09 )/.test(r)},t==="fan"){const l=Rp.clone();l.setAttribute("surface",o.attributes.surface),c.userData.full=o,c.userData.low=l,this.grandstands.push(c)}this.parts.push(c),this.scene.add(c)}this.batches.clear()}update(e,t,n=!1){const a=t>Zt[3].from+193&&t<Zt[4].from-184;this.enclosed=a,this.water.visible=this.headlands.visible=!a;for(const r of this.parts){const{range:o,underground:s}=r.userData;r.visible=(!a||s)&&(!o||r.boundingSphere.center.distanceToSquared(e)<(o+r.boundingSphere.radius)**2)}for(const r of this.grandstands){const{full:o,low:s}=r.userData,c=r.boundingSphere;r.geometry=n||c.center.distanceToSquared(e)<(81+c.radius)**2?o:s}}makeRoad(e){const t=Math.ceil(mt/3.1),n=[],a=[],r=[],o=[];for(let l=0;l<=t;l++){const h=mt*l/t,u=Pt(h);for(const f of[-1,1])n.push(...u.at(f*(Ir+.14)).toArray()),a.push(...u.h.toArray()),r.push(f*(Ir+.14),h);if(l){let f=l*2;o.push(f-2,f-1,f,f-1,f+1,f)}}const s=new Vt;s.setIndex(o),s.setAttribute("position",new Dt(n,3)),s.setAttribute("normal",new Dt(a,3)),s.setAttribute("uv",new Dt(r,2));const c=new Et({uniforms:e,vertexShader:lp,fragmentShader:hp,side:2});this.road=new yt(s,c),this.road.name="Pacific circuit",this.scene.add(this.road),this.water=new yt(new Cn(10500,10500),new Et({uniforms:e,vertexShader:"varying vec3 P; void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:`varying vec3 P; uniform sampler2D uNoise;
`+ci+`
void main(){
        vec3 D=normalize(P-cameraPosition);
        vec2 st=P.xz*vec2(.00084,.00397);
        vec3 g=texture2D(uNoise,st+uTime*.00012).rgb*.56+texture2D(uNoise,st*2.41-uTime*.00024).rgb*.31+texture2D(uNoise,st*6.+uTime*.001).rgb*.13;
        vec3 d=reflect(D,normalize(vec3(.119*(g.x-.5),1.,.27*(g.y-.5))));
        vec3 c=sky(d)*(.064+.41*pow(1.-abs(D.y),4.))*vec3(.41,.574,.83)+vec3(.006,.029,.048);
        c*=.79+.45*g.z;
        c+=vec3(.96,.47,.173)*pow(max(0.,dot(d,uSun)),271.)*(.35+g.r)*.553;
        float farHaze=smoothstep(1400.,3660.,length(P-cameraPosition));
        gl_FragColor=vec4(mix(mix(air(c,P),c,.27),sky(D),farHaze),1.);
      }`})),this.water.rotation.x=-Math.PI*.5,this.water.position.y=-3,this.scene.add(this.water)}bridge(){this.part("01 • Golden Gate",0);for(const a of[-321,321]){const r=(o,s,c,l,h,u=13646624,f=0,d=0,g=1)=>this.add(Ae(o,29+s,a+d),c,l,h,u,f,Zn,g);r(0,-30,39,13,20,5064261,3),r(0,-23,36,3,15,7674899);for(const o of[-1,1]){const s=o*14.55;for(let c=0;c<5;c++){const l=-22+c*26,h=5.37-c*.37,u=8.4-.72*c;r(s,l+13.1,h,26.23,u,13646624);for(const f of[-1,1]){r(s+o*(h*.5),l+13,.42,26.16,u+.23,7674899);for(let d=-1;d<=1;d++)r(s+d*(h*.37),l+13,.36,26.28,.31,16013864,0,f*(u*.5+.07));r(s,l+25.84,h+.56,.44,u+.51,7674899),r(s+o*(h*.5-.28),l+13,.073,25.72,.086,16743489,1,f*(u*.5+.24),2.64)}}r(s,108.71,4.96,1.87,6.53,13646624),r(s,110.09,3.22,1.03,4.71,16013864),r(s,111.4,.14,1.76,.14,7674899),r(s,112.3,.64,.73,.64,kr,1,0,12);for(let c=0;c<14;c++)r(s,105.41+c*.26,4.23,.09,5.91,7674899)}for(const[o,s]of[[-6,6],[21,4.4],[48,4.8],[74,5.2],[99,6.8]]){r(0,o,29,s,4.86,13646624);for(let c of[-1,1]){r(0,o+c*(s*.5-.07),28,.31,5.51,16013864),r(0,o+.14,25,.19,.21,7674899,0,c*2.44);for(let l=-6;l<=6;l++)r(l*1.907,o,.18,s,.21,16013864,0,c*2.44);r(0,o-s*.5-.17,24,.072,.138,Yi,1,c*2.67,2)}}for(const o of[-1,1])this.bar(Ae(o*12.5,9,a),Ae(-o*12.5,23,a),2.2,13646624,0,1,!0),this.bar(Ae(o*12.5,23,a),Ae(-o*12.5,28,a),1.8,13646624,0,1,!0)}for(const a of[-1,1]){const r=o=>Ae(a*13.69,29+(Math.abs(o)<=321?8.6+101.2*(o/321)**2:6+103.8*((647-Math.abs(o))/326)**2),o);for(let o=-645;o<645;o+=6){const s=r(o),c=r(o+6);this.bar(s,c,.767,13646624),this.bar(s.clone().add(Ae(-a*.25,.24,0)),c.clone().add(Ae(-a*.25,.24,0)),.159,16013864),(o+645)%12===0&&(this.bar(s,Ae(s.x,28.2,o),.136,13646624),this.add(s,1.04,1.03,.42,7674899),this.add(s.clone().add(Ae(-a*.59,.12,0)),.225,.225,.226,Yi,1,Zn,5.82))}for(let o=-642;o<642;o+=12){let s=a*12.52;this.add(Ae(s,27.33,o+6),3.07,2.01,12.03,7674899),this.add(Ae(s,28.76,o+6),3.62,.8,12.05,13646624),this.add(Ae(s,29.186,o+6),3.21,.061,11.92,4864571,3),this.add(Ae(s+a*1.55,29.96,o+6),.087,.09,12.13,13646624),this.add(Ae(s+a*1.55,29.62,o+6),.07,.067,12.13,13646624);for(let c=0;c<4;c++)this.add(Ae(s+a*1.55,29.53,o+3*c),.103,.97,.12,7674899);this.add(Ae(s,29.234,o+6),.052,.027,11.85,Yi,1,Zn,1.26),this.add(Ae(s,23.51,o+6),1.1,.8,12.07,13646624),this.bar(Ae(s,23.66,o),Ae(s,27.44,o+6),.58,13646624,0,1,!0),this.bar(Ae(s,27.44,o+6),Ae(s,23.66,o+12),.58,13646624,0,1,!0)}}}railings(){const e=Ir,t=Math.ceil(mt/6.1),n=mt/t;for(let a=0;a<t;a++){const r=(a+.5)*n,o=Pt(r),s=r<640||r>mt-640,c=ii(r)>.42,l=(h,u,f,d,g,b,m=0,p=1,y=0)=>this.add(o.at(h,u,y),f,d,g,b,m,o.q,p);this.part("02 • Guideway",880),l(0,-1.31,e*2+2.4,1.84,n+1.41,2436924,3),a%6===0&&!s&&(this.add(o.at(0,-16),3.2,31,4.46,4343125,3),l(0,-2.9,16.8,1.77,4.68,5923440,3));for(const h of[-1,1]){this.part("02 • Guideway",880);const u=e*h,f=c?644351:s?16732959:6344703,d=a%7===0?Br:f;if(l(u+h*.46,.387,1,1.077,n+1.31,4608867,3),l(u+h*.35,.903,.831,.11,n+1.1,1383463),l(u+h*.12,1.052,.235,.202,n+1.2,1976115),l(u+h*.467,-.117,1.068,.187,n+1.37,2173236),this.part("03 • Light rails",438),l(u-h*.091,.714,.078,.072,n+.1,d,1,2.1),a%4!==0&&l(u-h*.098,.197,.089,.045,n*.923,d,1,3.1),l(u+h*.019,1.164,.049,.026,n+1.23,9412006),a%2===0&&(l(u+h*.194,.627,.35,1.21,.198,1251360),l(u-h*.122,.665,.104,.257,.145,Yi,1,2.1)),Math.abs(o.k)>.006&&Math.sign(o.k)===-h&&a%2===0){l(u+h*.28,1.69,.184,1.74,2.44,725019);for(let g of[-1,1])this.bar(o.at(u+h*.12,1.68,-.5),o.at(u+h*.12,1.68+g*.66,.22),.24,16735252,1,4,!0)}if(a%5===0&&!c){const g=o.at(u+h*1.11,.92),b=o.at(u+h*1.41,7.5),m=o.at(u-h*.56,8.28);this.bar(g,b,.181,2369073),this.bar(b,m,.12,2369073),this.bar(m,o.at(u-h*1.71,8.29),.209,2830658,0,1,!0),this.bar(m,o.at(u-h*1.7,8.27),.129,s?Yi:Br,1,9),l(u+h*1.12,6.3,.068,1.66,.087,d,1,4)}}}}tower(e,t,n,a,r,o,s=0){const c=this.random,l=-2.8,h=(g,b,m,p,y=2,E=o,v=1,w=0,A=0,D="box")=>this.add(Ae(e+w,g+l,t+A),b,m,p,E,y,Zn,v,D),u=c()<.3?16747340:c()<.45?6416381:10467309,f=s===2?"round":"box",d=s===3?1.04:1;if(h(1.38,n*d+5.4,4.31,a*d+5.4,3,3226440),h(3.69,n*d+5.66,.34,a*d+5.66,0,6714499),h(4.52,n*d+2.75,1.35,a*d+2.75,0,2106418),h(5.14,n*d+2.92,.094,a*d+2.92,1,16756328,.87),h(5.37,n*d+3.06,.33,a*d+3.06,0,4409686),s===3){h(r*.5,n*1.346,r,a*1.346,2,11384249,1,0,0,"spire"),h(r*.47,n*.656,r*.093,a*.22,2,8752794),h(r*.93,1.91,r*.18,1.91,0,14280175),h(r,1,1.8,1,1,kr,7);return}if(h(r*.5,n,r,a,2,o,1,0,0,f),h(r-1,n+.22,2,a+.22,0,2107189,1,0,0,f),h(r+1.27,n*.76,2.56,a*.72,2,o,1,0,0,f),s===2)for(let g=0;g<9;g++){const b=1-(g/9)**2*.76;h(r+(g+.5)*r*.015,n*b,r*.0154,a*b,2,o,1,0,0,f),h(r+(g+.97)*r*.015,n*b+.13,.27,a*b+.13,1,g>5?Br:u,1.42,0,0,f)}else{s===1&&(h(r*.498,n*.78,r*1.09,a*.78,2,o),h(r*1.039,n*.78+.15,.58,a*.78+.15,1,u,2.25));for(let g of[-1,1])h(r*.67,.46,r*.651,.46,0,10462637,1,n*.5*g,a*.5),c()<.47&&h(r*.72,.332,r*.54,.344,1,u,1.9,n*.502*g,-a*.503);c()<.59&&h(r-.66,n+.36,.474,a+.36,1,u,1.37),c()<.48&&(h(r+6,.44,15,.44,0,5924465),h(r+13.6,.52,.86,.52,1,kr,5.42))}if(r>44&&c()<.4)for(let g=1;g<=4;g++)h(r*(.24+g*.14),n+.4,.91,a+.4,0,3752528,1,0,0,f)}downtown(){const e=this.random;this.part("04a • Downtown quays",1160);for(const[t,n,a,r]of[[-1360,-1134,882,1518],[-1134,-941,441,1518],[-941,-668,184,1518],[-668,289,289,1518],[289,342,294,1185],[342,796,337,1185]]){const s=(c,l,h,u,f,d,g,b=3,m=1)=>this.add(Ae(c,l,h),u,f,d,g,b,Zn,m);s((a+r)/2,-1.81,(t+n)/2,r-a,4.25,n-t,3226182),s(a-.153,-.17,(t+n)/2,.71,1.86,n-t,5726314),s(a-.47,.609,(t+n)/2,.35,.119,n-t,16752482,1,1.6);for(let c=t+15;c<n-11;c+=26)s(a+2.25,2.27,c,.157,4.37,.157,3094083),s(a+2.25,4.45,c,.32,.73,.32,16761742,1,5.4)}this.part("04b • Street grid",395);for(let t=222;t<1495;t+=52)for(let n=-1309;n<766;n+=52){if(t<340&&n>300||t<296&&n>-648||t>1150&&n>270||t<455&&n<-945||t<890&&n<-1130||Ua(t,n)>164)continue;this.add(Ae(t+4,.346,n+4),7.82,.062,52.12,2302762),this.add(Ae(t+4,.346,n+4),52.12,.066,7.82,2302762);for(let r of[-1,1])this.add(Ae(t+4+3.97*r,.473,n+4),.152,.18,43.7,10988200),this.add(Ae(t+4,.455,n+4+3.97*r),43.7,.18,.15,6648195);const a=(t+n)%17<7;this.add(Ae(t+4,.385,n+7.9),7.55,.014,.183,a?16755531:7379657,1,Zn,.65)}this.part("04 • Transamerica and Salesforce",0),this.tower(498,-553,51,51,284,6518663,3),this.tower(588,-485,65,65,292,3756136,2),this.tower(1024,-715,52,53,226,3361121,2),this.part("05 • Financial District",1190);for(let t=196;t<=1480;t+=52)for(let n=-1335;n<=785;n+=52){if(t<368&&n>331||t<305&&n>-670||t<238&&n<-790||t>1140&&n>290)continue;const a=t+e()*9,r=n+e()*9,o=Ua(a,r);if(o<49||o>492||a<462&&r<-960||a<905&&r<-1156||[[498,-553],[588,-485],[1024,-715]].some(([h,u])=>Math.hypot(a-h,r-u)<66))continue;const s=Mt(490,26,Math.hypot(a-631,r+513))+.39*Mt(603,120,Math.hypot(a-914,r+430));let c=18+e()**1.76*(57+132*s),l=e()<.066?2:e()<.287?1:0;r>350&&(c*=.47),a<300&&r<-911&&(c*=.58),this.tower(a,r,21+e()*19,21+e()*21,c,[4612731,5069667,3622996,3425879,6253171,7369338][Math.floor(e()*6)],l)}this.part("06 • Waterfront",740);for(let t=-930;t<=333;t+=32){let n=t<-660?188:299;if(Ua(n,t)>54){this.add(Ae(n+75,-2,t),172,6,34,3752526,3),this.add(Ae(n-37,-1,t),68,2.4,16,6442564,3);for(let a=0;a<3;a++)this.add(Ae(n-9-a*24,-2,t),3,8,16,3225668,3)}}}subway(){this.part("07 • Presidio",385);const e=Zt[3].from,t=Zt[4].from;for(let n=e;n<t;n+=4.2){const a=Pt(n),r=Math.floor((n-e)/4.2+.01),o=r%26<4?16726036:8578559,s=(c,l,h,u,f,d,g=4,b=1)=>this.add(a.at(c,l),h,u,f,d,g,a.q,b);s(0,8.48,23,1.03,5.68,4410978);for(let c of[-1,1])s(c*10.4,3.82,1,8.93,5.25,4213601),s(c*8.97,7.21,2.48,2.12,5.61,4213601),s(c*6.4,7.92,.44,.13,3.81,o,1,3.12),s(c*9.867,4.78,.31,.086,4.36,8644351,1,2.1),s(c*9.831,1.56,.24,.22,4.82,16726797,1,3.1),r%3===0&&(s(c*9.69,3.52,.53,6.75,.62,7436168,0),s(c*9.41,3.66,.06,4.89,.129,o,1,2.72),this.bar(a.at(c*9.43,5.6),a.at(c*6.87,7.76),.153,o,1,3.1));r%3===0&&s(0,7.78,14,.188,.282,o,1,3.6)}}}var zr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?s(e):s(i),r,o=WebAssembly.instantiate(a,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function s(p){for(var y=new Uint8Array(p.length),E=0;E<p.length;++E){var v=p.charCodeAt(E);y[E]=v>96?v-97:v>64?v-39:v+4}for(var w=0,E=0;E<p.length;++E)y[w++]=y[E]<60?n[y[E]]:(y[E]-60)*64+y[++E];return y.buffer.slice(0,w)}function c(p,y,E,v,w,A,D){var L=p.exports.sbrk,S=v+3&-4,M=L(S*w),C=L(A.length),F=new Uint8Array(p.exports.memory.buffer);F.set(A,C);var U=y(M,v,w,C,A.length);if(U==0&&D&&D(M,S,w),E.set(F.subarray(M,M+v*w)),L(M-L(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(E){var v=E.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function g(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),E=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(E),w=u.length;w<p;++w)u[w]=d(v);for(var w=p;w<u.length;++w)u[w].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function b(p,y,E,v,w){for(var A=u[0],D=1;D<u.length;++D)u[D].pending<A.pending&&(A=u[D]);return new Promise(function(L,S){var M=new Uint8Array(E),C=++f;A.pending+=p,A.requests[C]={resolve:L,reject:S},A.object.postMessage({id:C,count:p,size:y,source:M,mode:v,filter:w},[M.buffer])})}function m(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(E){try{var v=new Uint8Array(y.count*y.size);c(E,E.exports[y.mode],v,y.count,y.size,y.source,E.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:y.id,count:y.count,action:"reject",value:w})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,E,v,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,E,v,r.exports[l[w]])},decodeIndexBuffer:function(p,y,E,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,E,v)},decodeIndexSequence:function(p,y,E,v){c(r,r.exports.meshopt_decodeIndexSequence,p,y,E,v)},decodeGltfBuffer:function(p,y,E,v,w,A){c(r,r.exports[h[w]],p,y,E,v,r.exports[l[A]])},decodeGltfBufferAsync:function(p,y,E,v,w){return u.length>0?b(p,y,E,h[v],l[w]):o.then(function(){var A=new Uint8Array(p*y);return c(r,r.exports[h[v]],A,p,y,E,r.exports[l[w]]),A})}}})();const To={Rosso:[16724236,.19,.29,0,.94,1],Flare:[16736809,.24,.29,0,.8,.74],Oxblood:[9969931,.25,.38,0,.68,.69],Carbon:[2237740,.42,.46,0,.23],Graphite:[1514016,.29,.57,0,.37],Occlusion:[460810,.62,.05],Titanium:[9738400,.32,.86],Machined:[14673135,.18,.84],Magnesium:[11240531,.28,.84],Slick:[2368810,.61,.035],Sidewall:[1645088,.5,.055],Graining:[1579292,.64,.04],Ice:[16776697,.31,.17,.029,.46],Ink:[14539215,.58,.02,.025],Soft:[16724753,.42,.11,.036],"Rain LEDs":[16720388,.24,.23,1],Beacon:[16772107,.23,.13,.041,.49],Iridium:[16421152,.113,.78,0,1],Midnight:[1123138,.21,.55,0,.9]};async function Dp(i,e){const[t,n]=await Promise.all([fetch(i).then(l=>l.arrayBuffer()),fetch(e).then(l=>l.json()),zr.ready]);let a=new Uint8Array(t),r=a.indexOf(10)+1;const o=JSON.parse(new TextDecoder().decode(a.subarray(0,r-1))),s=o.materials.map(l=>{const[h,u,f,d=0,g=0,b=0]=To[l]||To.Carbon;return[...new qe(h).toArray(),u,f,d,g,b]}),c=[[],[],[]];for(const l of o.parts){const{count:h,ni:u,origin:f,lod:d,name:g,vlen:b,ilen:m}=l,p=new Uint8Array(h*12),y=new DataView(p.buffer);zr.decodeVertexBuffer(p,h,12,a.subarray(r,r+b)),r+=b;const E=new Uint32Array(u);zr.decodeIndexBuffer(new Uint8Array(E.buffer),u,4,a.subarray(r,r+m)),r+=m;const v=new Vt,w=new Float32Array(h*3),A=new Int8Array(h*3),D=new Float32Array(h*9),L=new Uint8Array(h);for(let C=0;C<h;C++){let F=C*12;for(let U=0;U<3;U++)w[3*C+U]=y.getInt16(F+2*U,!0)*1e-4,A[3*C+U]=y.getInt8(F+6+U);D.set(s[p[F+9]],C*9),D[C*9+8]=p[F+10]/255,L[C]=p[F+11]}v.setAttribute("position",new Ht(w,3)),v.setAttribute("normal",new Ht(A,3,!0));const S=new tl(D,9);v.setAttribute("occlusion",new Zi(S,1,8)),v.setAttribute("lacquer",new Zi(S,4,0)),v.setAttribute("properties",new Zi(S,4,4)),v.setIndex(new Ht(h<65536?new Uint16Array(E):E,1)),v.computeBoundingSphere();let M=v;if(g==="Body"){const C=[];for(let F=0;F<E.length;F+=3)!L[E[F]]&&!L[E[F+1]]&&!L[E[F+2]]&&C.push(E[F],E[F+1],E[F+2]);M=new Vt;for(const F of Object.keys(v.attributes))M.setAttribute(F,v.getAttribute(F));M.setIndex(C),M.boundingSphere=v.boundingSphere}c[d].push({geom:v,plain:M,origin:f,name:g})}return c.numbers=n,c}class Lp{constructor(e,t,n,a,r){if(this.root=new wi,this.uniforms={...n,uPaint:{value:new qe(a)},uSpeed:{value:0},uRoll:{value:0},uSteer:{value:0}},this.lods=e.map(o=>{const s=new wi;for(const{geom:c,plain:l,origin:h,name:u}of o){let f=u==="Body"?0:h[2]<0?1:2;const d=new Et({vertexShader:up,fragmentShader:fp,side:2,uniforms:{...this.uniforms,uWheel:{value:f}}}),g=new yt(r?l:c,d);g.position.fromArray(h),g.name=u,s.add(g)}return this.root.add(s),s}),r){const o=["07","12","23","36","44","81"][r],[s,c]=e.numbers[o],l=new Vt;l.setAttribute("position",new Dt(s.map(u=>u*1e-4),3)),l.setIndex(c);const h=this.decals=new yt(l,new Va({color:16644330,side:2}));h.name="Car number "+o,this.root.add(h)}t.add(this.root)}place(e,t,n,a=0,r=0,o=0,s=e.d){this.root.position.copy(e.at(t,.009)),this.root.quaternion.copy(e.q),this.root.rotateY(-o),this.root.rotateZ(r),this.uniforms.uRoll.value=-s/.362%(Math.PI*2),this.uniforms.uSteer.value=a,this.uniforms.uSpeed.value=n,this.dir=Ae(0,0,-1).applyQuaternion(this.root.quaternion),this.f=e,this.x=t,this.spin=s}choose(e,t=!1,n=!1){let a=this.root.position.distanceTo(e.position);this.root.visible=a<300,this.decals&&(this.decals.visible=!n&&a<65);const r=n?a<17?1:2:a<(t?45:12)?0:a<(t?97:36)?1:2;this.lods.forEach((o,s)=>o.visible=s===r)}}const Gr=[16722183,1886200,16759067,14871283,3726517,5400063],Hr=new Map;function Ci(i){if(Hr.has(i))return Hr.get(i);const e=document.getElementById("apex:"+i);if(!e)return new URL("assets/"+i,location.href).href;const t=atob(e.textContent),n=new Uint8Array(t.length);for(let r=0;r<n.length;r++)n[r]=t.charCodeAt(r);const a=URL.createObjectURL(new Blob([n],{type:e.type}));return Hr.set(i,a),e.remove(),a}const Ke=i=>({value:i});function Fp(){const e=new Uint8Array(1048576),t=Bi(245);for(let a=0;a<e.length;a++)e[a]=t()*255;let n=new Yo(e,512,512);return n.wrapS=n.wrapT=1e3,n.minFilter=1008,n.magFilter=1006,n.generateMipmaps=!0,n.needsUpdate=!0,n}class Up{async init(e,t=!1){this.master=t,this.renderer=new ep({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:t});const n=this.renderer;n.info.autoReset=!1;const a=new pl,[r,o,s]=await Promise.all([Dp(Ci("apx07.bin"),Ci("field.json")),a.loadAsync(Ci("pacific.png")),a.loadAsync(Ci("marin.png"))]);this.camera=new Jt(38,1,.077,4050),this.mirror=new Jt;const c=this.scene=new el;this.uniforms={uSky:Ke(o),uRidge:Ke(s),uNoise:Ke(Fp()),uSun:Ke(Ae(-.198,.066,.978).normalize()),uShutter:Ke(1/80),uSignal:Ke(0),uNight:Ke(0),uTime:Ke(0),uTunnel:Ke(0),uMeters:Ke(0),uMotion:Ke(0),uCars:Ke(Gr.map(()=>Ae())),uDirs:Ke(Gr.map(()=>Ae())),uMirror:Ke(new Qe),uReflection:Ke(null),uReflect:Ke(1)};const l=new yt(new ss(16,36,20),new Et({side:1,depthWrite:!1,uniforms:this.uniforms,vertexShader:rp,fragmentShader:sp}));l.frustumCulled=!1,l.renderOrder=10,c.add(l),document.fonts&&await document.fonts.load("900 48px Inter"),this.city=new Pp(c,this.uniforms),this.sparks=new ip(c),this.transit=new ap(c),this.scrape=0,this.cars=Gr.map((f,d)=>new Lp(r,c,this.uniforms,f,d));const h=n.extensions.has("EXT_color_buffer_float"),u=(f=!1)=>new zn(1,1,{type:h?1016:1009,depthBuffer:f});return this.hdr=u(!0),this.hdr.depthTexture=new as(1,1,1014),this.reflection=u(!0),this.bloomX=u(),this.bloomY=u(),this.hdr.samples=Math.min(t?4:2,n.capabilities.maxSamples),this.uniforms.uReflection.value=this.reflection.texture,this.screen=new Qo(-1,1,1,-1,0,1),this.quad=new yt(new Cn(2,2)),this.quad.frustumCulled=!1,this.bloom=new Et({vertexShader:Nr,fragmentShader:dp,uniforms:{tex:Ke(null),axis:Ke(new je),pre:Ke(1)}}),this.post=new Et({vertexShader:Nr,fragmentShader:Eo,defines:t?{BLUR_TAPS:23,CINEMA:1}:{BLUR_TAPS:9},uniforms:{tex:Ke(this.hdr.texture),glow:Ke(this.bloomY.texture),depthMap:Ke(this.hdr.depthTexture),near:Ke(this.camera.near),far:Ke(this.camera.far),amount:Ke(1),flow:Ke(new pt),lens:Ke(new je(50,0)),transform:Ke(new Qe),reproject:Ke(0),px:Ke(new je),grain:Ke(.023),exposure:Ke(.71)}}),this.still=!1,this.stillPost=new Et({vertexShader:Nr,fragmentShader:Eo,uniforms:this.post.uniforms,defines:{BLUR_TAPS:27,CINEMA:1}}),this.size(innerWidth,innerHeight,1),this.speed=80,this.shutter=.016,this.night=0,this.clock=0,this}size(e,t,n=1,a=this.hdr.samples){e=Math.max(e,1),t=Math.max(t,1);const r=Math.min(a,this.renderer.capabilities.maxSamples);r!==this.hdr.samples&&(this.hdr.dispose(),this.hdr.samples=r),this.w=e,this.h=t,this.scale=n;const o=Math.max(2,Math.round(e*n)),s=Math.max(2,Math.round(t*n));this.renderer.setSize(o,s,!1),this.camera.aspect=e/t,this.hdr.setSize(o,s);const c=this.master||this.still?.62:.42;this.reflection.setSize(Math.ceil(o*c),Math.ceil(s*c));const l=this.master?5:4;this.bloomX.setSize(Math.ceil(o/l),Math.ceil(s/l)),this.bloomY.setSize(this.bloomX.width,this.bloomX.height),this.post.uniforms.px.value.set(1/o,1/s)}lens(e,t,n,a=0,r=0,o=0){const s=this.camera;s.position.copy(e),s.fov=n,s.up.copy(gn),s.lookAt(t),s.rotateZ(o),s.setViewOffset(this.w,this.h,-a*this.w,-r*this.h,this.w,this.h),s.updateProjectionMatrix(),s.updateMatrixWorld()}formation(e,t,n,a,r){this.speed=n;const o=[0,-18,-27,-45,-59,-79],s=[t,-3.8,3.7,-.64,3.35,-2.36];this.cars.forEach((c,l)=>{const h=(3.4+l*.56)*Math.sin(a*(.513-l*.049))+1.22*Math.sin(a*(.62+l*.039)),u=l>=3?h*.47:l?h:0,f=l?(.49+Math.abs(Math.cos(l*1.2)))*Math.sin(a*(.34+l*.063)):.106*Math.sin(a*.429),d=Pt(e+o[l]+u),g=(l?.017:.004)*Math.sin(a*(.648+l*.119));c.place(d,s[l]+f,n,g*.39,g*.13,g,r+u),c.root.position.y+=.0034*Math.sin(a*(7+l*.67))+.00161*Math.sin(a*14.539)})}hero(e=0,t=0,n=0,a=0){const r=this.w/this.h,o=r<=1.05,s=Te((r-.52)/.48,0,1),c=Te((r-2.14)/1.34,0,1),l=Te((561-this.h)/125,0,1),h=Math.sin(e*.115)*12,u=[180,Zt[2].view,Zt[3].view][t]+h;this.clock=e,this.uniforms.uSignal.value=0,this.uniforms.uMotion.value=e*18.1,this.scrape=0,this.night=[0,.32,.66][t];const f=t===0?1.97:0;this.formation(u,f,t===0?76:61,e,this.uniforms.uMotion.value+h);const d=this.cars[0].f,g=[o?-.196:-.351,-.67,-.439][t]+.017*Math.sin(.22*e)+n*.031,b=[6.98,8.2,7.7][t]+.094*Math.sin(.31*e);let m=[1.107,1.04,1.39][t]+.038*Math.sin(e*.29)+a*.06,p=2*Math.atan(Math.tan(.554+c*.123)/this.camera.aspect)*180/Math.PI,y=.422;return o&&(p=2*Math.atan(Math.tan((t===1?.415:.362)+s*.032+l*.038)/this.camera.aspect)*180/Math.PI,m+=.13,y=.49),this.lens(d.at(f-Math.sin(g)*b,m,Math.cos(g)*b),d.at(f,y,.56),p,o?-.042+s*.039:t===1?.184:.154,o?-.118-s*.061-l*.053:.103-c*.046,-.018),this.shutter=.016,this.render()}reflectionPass(e){let{camera:t,mirror:n,scene:a,renderer:r,city:o,uniforms:s}=this;const c=e.h,l=f=>f.clone().addScaledVector(c,-2*c.dot(f.clone().sub(e.p))),h=t.getWorldDirection(Ae()).add(t.position);n.copy(t),n.position.copy(l(t.position)),n.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(c).negate(),n.lookAt(l(h)),n.projectionMatrix.elements[9]*=-1,n.updateMatrixWorld(),s.uMirror.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const u=!this.master&&!this.still;if(u){for(const f of this.cars)f.choose(n,!1,!0);for(const f of o.grandstands)f.userData.direct=f.geometry,f.geometry=f.userData.low}if(o.road.visible=!1,o.water.visible=!1,r.setRenderTarget(this.reflection),r.render(a,n),o.road.visible=!0,o.water.visible=!o.enclosed,u){for(const f of this.cars)f.choose(t);for(const f of o.grandstands)f.geometry=f.userData.direct}}render(){const{uniforms:e,bloom:t,city:n,cars:a,camera:r,scene:o,renderer:s}=this,c=this.still?this.stillPost:this.post;s.info.reset();const l=a[0].f;n.update(r.position,l.d,this.master||this.still),this.sparks.update(a[0],this.clock,this.speed,this.scrape),this.transit.update(this.clock,r.position,n.enclosed),e.uTunnel.value=ii(l.d),e.uNight.value=this.night,e.uTime.value=this.clock,e.uMeters.value=l.d+e.uMotion.value,e.uShutter.value=this.shutter,a.forEach((g,b)=>{g.choose(r,this.master||this.still),e.uCars.value[b].copy(g.root.position),e.uDirs.value[b].copy(g.dir)}),e.uReflect.value>.5&&this.reflectionPass(l),s.setRenderTarget(this.hdr),s.render(o,r);const h=c.uniforms;h.reproject.value=+!!this.previous,this.previous&&h.transform.value.copy(this.previous).multiply(r.matrixWorld).multiply(r.projectionMatrixInverse);const u=a[0].dir.clone().multiplyScalar(this.speed*this.shutter);h.flow.value.set(u.x,u.y,u.z,0).applyMatrix4(r.matrixWorldInverse).applyMatrix4(r.projectionMatrix);const f=t.uniforms;this.quad.material=t,f.tex.value=this.hdr.texture,f.pre.value=1,f.axis.value.set(1.28/this.bloomX.width,0),s.setRenderTarget(this.bloomX),s.render(this.quad,this.screen),f.tex.value=this.bloomX.texture,f.pre.value=0,f.axis.value.set(0,1.28/this.bloomX.height),s.setRenderTarget(this.bloomY),s.render(this.quad,this.screen),this.quad.material=c,s.setRenderTarget(null),s.render(this.quad,this.screen);const d=s.info.render;return[d.triangles,d.calls]}}const Ip=["#ff4d25","#28d3ff","#ffc542","#f0f3ff","#30ebc9","#788cff"],Jr=-52,$i=34,ai=mt+440,St=1/120,sc=3.5;function ri(i,e=3){if(!Number.isFinite(i))return"—";const t=10**e,n=Math.floor(Math.max(0,i)*t+1e-4);return Math.floor(n/(60*t))+":"+String(Math.floor(n/t)%60).padStart(2,"0")+(e?"."+String(n%t).padStart(e,"0"):"")}const oc=Object.freeze([0,23,33,44,55,66,76,83,100]);function Qr(i){for(let e=1;e<8;e++)if(i<oc[e])return e;return 8}function Np(i,e,t){return 8.008-2.71*Math.abs(Math.sin(i))-.82*Math.abs(e)-4.23*Math.abs(t)}const Ki=(i,e,t,n)=>({grip:32.9*i,ceiling:81.95*e,power:t,zones:n}),Op=[null,Ki(.992,.992,.65,[1250,1330,3510,3610,4710,4840]),Ki(.992,.998,.467,[110,204,1080,1160,2340,2430,3540,3610,4220,4320,5130,5190]),Ki(1.002,1.002,.443,[92,214,353,462,961,1060,1790,1900,2320,2405,3210,3340,4060,4255,4840,4930]),Ki(1.005,1.009,.746,[109,268,624,772,1051,1138,1460,1640,2082,2180,2540,2697,3459,3642,4310,4420,4840,4960]),Ki(1.008,1.004,.672,[36,124,746,835,1400,1470,1794,1908,2320,2490,2835,2970,3380,3460,3895,4010,4478,4560,4904,4955,5360,5410])];function cc(i,e,t=!1){i.cooldown=Math.max(0,i.cooldown-St);const n=!!e&&!t&&i.cooldown===0&&i.energy>0;return i.energy=Te(i.energy+St*(n?-19.3:t?15.2:4.14),0,100),i.energy||(i.cooldown=1.76),n}function Bp(i,e){return i.zone<e.length&&i.d>=e[i.zone+1]&&(i.zone+=2),cc(i,i.zone<e.length&&i.d>=e[i.zone])}const kp=(i,e,t)=>({number:i,d:e,x:t,v:$i,dx:0,heading:0,slip:0,tilt:0,steer:0,spin:e,boost:0,finish:0,bump:0,limit:8.008,zone:0,energy:100,cooldown:0}),Na=["d","x","v","heading","tilt","steer","spin","boost","bump"],$n=2+6*Na.length,Ti=(i,e)=>1-Math.exp(-.008333333333333333*e),Ao=i=>Te((ka(i+6)*1.003-ka(i+90)*.76)*550,-3.73,3.73);function zp(i,e,t){let n=t*t;for(let a=0;a<=171;a+=9){const r=Math.abs(ka(i+a));r>7e-4&&(n=Math.min(n,e/r+Math.max(0,a-9)*33))}return Math.sqrt(n)}class Gp{constructor(){this.frames=new Float32Array(7200*$n),this.size=0}push(e){if(this.size>=this.frames.length/$n){const n=new Float32Array(this.frames.length*2);n.set(this.frames),this.frames=n}e.finished&&(this.end=e.time);let t=this.size++*$n;this.frames[t++]=e.time,this.frames[t++]=e.energy;for(const n of e.cars)for(const a of Na)this.frames[t++]=n[a]}laneAt(e){const t=Te(Math.floor(e*60),0,this.size-1);return this.frames[t*$n+3]}read(e){if(!this.size)return;let t=Te(60*e,0,this.size-1);const n=(this.size-2)/60;this.end>n&&e>n&&(t=this.size-2+Te((e-n)/(this.end-n),0,1));const a=Math.floor(t)*$n,r=Math.min(a+$n,(this.size-1)*$n),o=t%1,s=l=>ls(this.frames[a+l],this.frames[r+l],o);let c=[];for(let l=0;l<6;l++){const h={number:l};Na.forEach((u,f)=>h[u]=s(2+l*Na.length+f)),c.push(h)}return{time:e,energy:s(1),cars:c,tape:this}}}class lc{constructor(){this.cars=[-2.5,2.5,-2.5,2.5,-2.5,2.5].map((e,t)=>kp(t,Jr+9*t,e)),this.time=0,this.energy=100,this.cooldown=0,this.frames=0,this.position=6,this.best=6,this.wallHits=0,this.overtakes=0,this.tape=new Gp,this.tape.push(this),this.finished=!1,this.impact=0,this.draft=!1}tick(e={}){if(this.finished)return;this.time+=St,this.frames++;let[t,...n]=this.cars;const a=e.steer||0,r=cc(this,e.boost,e.brake);this.draft=n.some(s=>s.d-t.d>5&&s.d-t.d<30&&Math.abs(s.x-t.x)<1.7),this.impact=Math.max(0,this.impact-St*3.21);for(let s=0;s<6;s++){const c=this.cars[s];if(c.d>=ai)continue;const l=ka(c.d),h=Math.sign(l),u=s===0,f=Te(1-Math.abs(c.x)*.005,0,1),d=Op[s],g=u?r:Bp(c,d.zones),b=u?1:d.power,m=u?33.4:d.grip,p=u?82.45+12.46*g+2.24*this.draft:d.ceiling+12.46*b*g;let y=zp(c.d,m,p);if(g&&(y=Math.min(p,y+10.6*b)),u){e.brake&&(y=15);const L=Te(a,-1,1),S=Math.max(0,l*h*c.v*c.v-26),M=-h*Te(S*.163,0,5),C=Te(-c.x*.13+Te(Ao(c.d)-c.x,-4,4)*.14,-1.13,1.13);let F=L*(8.7+c.v*.046)+M+C*(1-Math.abs(L));e.lane!=null&&(F=Te((e.lane-c.x)*4.8,-12.6,12.6)+M*.56),c.dx+=Ti(St,7.4)*(F-c.dx)}else{const L=[0,3.02,-3.75,1.19,-1.68,1.02][s],S=Ao(c.d)*.57+L;let M=Te(S+1.28*Math.sin(.0051*c.d+s*2.12)+.86*Math.sin(.0069*c.d+s*1.39),-6.52,6.52);for(let F of this.cars){if(c===F||F.d>=ai)continue;const U=F.d-c.d,N=c.x-F.x;if(U>34||U<-5||Math.abs(N)>3.51)continue;const G=Math.abs(N)<.27?c.x>0?-1:1:Math.sign(N);U<19&&Math.abs(N)<2.88&&(M=F.x+G*3.35),U>0&&U<10&&Math.abs(N)<2.24&&(y=Math.min(y,F.v-1.1))}let C=Te((Te(M,-6.93,6.93)-c.x)*1.485,-6.93,6.93);c.dx+=Ti(St,4.82)*(C-c.dx),y*=1+.0044*Math.sin(c.d*.013+s)}const E=c.v*.066,v=13.33-E+(g?8.47:0),w=Te((y-c.v)*2.19,-(u&&e.brake?24:18.9),v*f);c.v=Te(c.v+St*(w-Math.abs(c.dx)*.108),12.4,96.3),c.boost+=(Number(g)-c.boost)*Ti(St,7.33),c.x+=c.dx*St;const A=c.limit=Np(c.heading,c.tilt,l);if(Math.abs(c.x)>A){const L=Math.sign(c.x);if(c.x=L*(A-.016),c.dx*L>0){let S=Math.min(Math.abs(c.dx)*.086,1);c.v*=1-.113*S,c.dx*=-.39,c.bump=Math.max(c.bump,S),u&&S>.213&&(this.impact=S,this.wallHits++)}u&&(c.v=Math.max(12,c.v-5*St))}c.bump=Math.max(0,c.bump-St*3.5),c.heading+=(Math.atan2(c.dx,Math.max(31,c.v))-c.heading)*Ti(St,12),c.tilt+=(l*c.v*c.v*74e-5+c.dx*.00185-c.tilt)*Ti(St,8.9),c.steer+=(l*3.49+c.heading*.34-c.steer)*Ti(St,13),c.spin+=c.v*St;const D=c.v*St*Te(1+c.x*l*.54,.89,1.092)*Math.cos(c.heading);c.d+=D,!c.finish&&c.d>=mt&&(c.finish=this.time-(c.d-mt)*St/D)}for(let s=0;s<5;s++)for(let c=s+1;c<6;c++)this.resolve(this.cars[s],this.cars[c]);const o=1+n.filter(s=>t.finish?s.finish>0&&s.finish<t.finish:s.finish>0||s.d>t.d).length;this.overtakes+=Math.max(0,this.position-o),this.position=o,this.best=Math.min(this.best,o),t.finish&&(this.finished=!0,this.time=t.finish,t.spin-=Math.max(0,t.d-mt),t.d=mt),(this.frames%2===0||this.finished)&&this.tape.push(this)}resolve(e,t){if(e.d>=ai||t.d>=ai)return;e.d>t.d&&([e,t]=[t,e]);const n=t.d-e.d,a=e.x-t.x,r=Math.abs(a);if(n>=5.54||r>2.94)return;const o=2.085+Math.min(.795,2.45*Math.abs(Math.sin(e.heading-t.heading))+.21*Math.abs(e.tilt-t.tilt));if(!(r>=o))if(n>4.1&&r<2.015){const s=e.v-t.v;s>.56&&((!e.number||!t.number)&&(this.impact=Math.max(this.impact,Te(s*.048,.11,.8))),e.v-=s*.83+.51,t.v+=s*.14),e.d=t.d-5.546}else{const s=a>=0?1:-1,c=o+.012-r,l=e.limit-e.x*s,h=t.limit+t.x*s,u=Te(c*.5,Math.max(0,c-h),l);e.x=Te(e.x+s*u,-e.limit,e.limit),t.x=Te(t.x-s*(c-u),-t.limit,t.limit);let f=(t.dx-e.dx)*s;f>.06&&(e.dx+=s*f*.74,t.dx-=s*f*.74,e.v=Math.max(12,e.v-f*.11),t.v=Math.max(12,t.v-f*.11),(!e.number||!t.number)&&(this.impact=Math.max(this.impact,Te(f*.052,.04,.74))))}}}const Hp=i=>Te((i.d-Jr)/(mt-Jr),0,1),Da=(i,e,t,n)=>new Hn(new k(-i,0,t),new k(i,e,n)),wo=[Da(1.08,.79,-2.68,2.08),Da(.46,1.19,-1.69,.41),Da(1.015,1.02,-2.71,-1.99),Da(1.061,.27,1.93,2.76)],Ro=[[-.84,.22,2.54],[.84,.22,2.54],[0,.34,2.28],[-.91,.48,1.53],[.91,.48,1.53],[0,.58,.92],[0,.879,.04],[0,1.05,-.37],[-.76,.38,-.59],[.76,.38,-.59],[-.89,.42,-1.77],[.89,.42,-1.77],[0,.93,-2.47]];function Co(i,e){const t=Math.cos(i.heading),n=Math.sin(i.heading),a=e.r.clone().multiplyScalar(t).addScaledVector(e.f,-n),r=e.f.clone().multiplyScalar(t).addScaledVector(e.r,n);return new Qe().makeBasis(a,e.h,r).setPosition(e.at(i.x,.009))}function hc(i,e,t){const n=i.cars[0],a=h=>h.d-e*$i+t*h.v,r=Pt(a(n)),o=Co(n,r),s=i.cars.slice(1).filter(h=>Math.abs(a(h)-a(n))<14).map(h=>{const u=Co(h,Pt(a(h))).invert(),f=Ro.map(d=>new k(...d).applyMatrix4(o).applyMatrix4(u));return{inv:u,points:f}}),c=new zo,l=new k;return(h,u,f)=>{let d=0;const g=r.at(h,u,f);for(const{inv:b,points:m}of s){if(c.origin.copy(g).applyMatrix4(b),wo.some(p=>p.containsPoint(c.origin)))return Ro.length*2;for(const p of m){const y=c.origin.distanceToSquared(p);c.direction.subVectors(p,c.origin).normalize(),wo.some(E=>c.intersectBox(E,l)&&l.distanceToSquared(c.origin)<y-.01)&&d++}}return d}}function Vp(i,e=0,t=0){const n=i.cars[0].x,a=n>0?-1:1,r=7.55,o=hc(i,e,t);let s=null,c=1/0;for(const l of[.105,.232,.362,.514]){const h=r*Math.cos(l);for(const u of[.51,.29,.741,.15,.976,1.35,2.58])for(const f of[a,-a]){const d=f*(Math.PI-u),g=n+h*Math.sin(d);if(Math.abs(g)>8.33)continue;const b=-h*Math.cos(d)+.23,m=.48+r*Math.sin(l),p=Math.abs(u-.51)*.32+(l-.105)*.84+(f===a?0:.04);if(p>=c)continue;const y=p+o(g,m,b);if(y<c&&(s={photo:!0,yaw:d,pitch:l,radius:r},c=y,c===0))return s}}return s}function Wp(i){return i<1.12?30:Te(Math.round(98/i),18,45)}const Po=new WeakMap;function qp(i){const e=i.time,t=Po.get(i);if(t?.end===e)return t;const n=[0,.15,.48,.88].map(o=>{const s=i.tape.read(Math.max(0,e-o));return{x:s.cars[0].x,test:hc(s,0,0)}});let a,r=1/0;for(const o of[1.12,1.85,2.67,3.6])for(const s of[.405,.294,.548,.151,.66])for(const c of[1,-1]){const l=c*s,h=7.41*Math.sin(l),u=7.41*Math.cos(l);let f=(o-1.12)*.32+Math.abs(s-.405)+(c===1?0:.083);for(let d=0;d<n.length;d++){const{x:g,test:b}=n[d],m=Te(g+h,-8.27,8.27);f+=Math.abs(m-g-h)*.38,f+=b(m,o,u)*(d===0?1:.18)}f<r&&(a={angle:l,height:o,end:e},r=f)}return Po.set(i,a),a}const qa=["Chase","Onboard","Front wing","Aerial","Director"],Do=(i,e)=>1-Math.exp(-3.8*i),Fi=2.18;function Xp(i,e){const t=Te(e/Fi,0,1),n=Math.min(i,.93);return{u:t,time:i-n*(1-t)**2.34,rate:2.34*n/Fi*(1-t)**1.34}}function Xa(i,e,t){const n=Xp(e.time,t),a=e.tape.read(n.time);return si(i,a,0,null,0,{...qp(e),...n}),{replay:a,rate:n.rate}}function si(i,e,t=0,n=null,a=0,r=null){const{cars:o,time:s}=e,c=o[0],l=s-a,h=c.d-a*$i,u=c.x,f=Pt(h),d=f.k,g=ii(h),b=.68*Mt(.49,.997,Math.cos(h*.1413))+.32*Mt(.8,.98,Math.cos(h*.3965));i.scrape=Math.min(1,(.28+.71*c.boost)*b*(.3+Mt(53,83,c.v))+.81*(c.bump||0)),i.uniforms.uSignal.value=a>0?Te(1+Math.floor((3-a)/.55),0,5):0,i.clock=l+12,i.night=.055+.403*Mt(1220,2250,h)-.44*Mt(3860,4920,h),i.speed=c.v,i.shutter=.0109+.0035*c.boost,i.uniforms.uMotion.value=0,i.cars.forEach((U,N)=>{const G=o[N],H=G.d-a*$i;let K=N?Pt(H):f;U.place(K,G.x,G.v,G.steer,G.tilt,G.heading,G.spin-a*$i),G.d>=ai&&U.root.position.set(-1e4,-1e4,-1e4),U.root.position.y+=.0025*Math.sin(l*53+N)+.0019*Math.cos(l*81+N),U.root.rotateX(-.0027*Math.min(G.boost,1))});const m=i.camera.aspect<1.12,p=c.boost,y=e.impact||0,E=Math.sin(l*57)*(.0017+y*.026)+Math.sin(l*74)*.001;let v=-d*5.6+E*.28,w=Te(.91*u,-7.6,7.6);const A=(U,N,G=u)=>Pt(h+U).at(G,N),D=U=>m?Math.min(102,U+23):U,L=(U,N,G,H=v,K=0,V=0)=>i.lens(U,N,D(G),K,V,H),S=Math.floor((l+.01)/4.4),M=t===4&&e.tape?.laneAt(S*4.4)>0?-1:1,C=(U,N,G)=>{U=Te(U,-8.47,8.47);for(let K=1;K<o.length;K++){const V=o[K],ie=Mt(2.27,1.27,Math.abs(V.x-U))*Mt(4.56,3.17,Math.abs(V.d-c.d-G));N=ls(N,Math.max(1.9,N),ie)}const H=Math.sqrt(Math.max(0,10.2-(U-u)**2-G*G));return f.at(U,Te(Math.max(N,H+.38),.417,g>.015?5.6:11.74),G)};let F=t;if(t===4){const U=An(S,9);F=[0,5,1,3,6,2,7,0,8][U],g>.05&&[3,6,7].includes(F)&&(F=0)}if(n?.photo){const{yaw:U,pitch:N,radius:G,focal:H,fStop:K,exposure:V,shutter:ie}=n,oe=G*Math.cos(N),me=Te(u+oe*Math.sin(U),-8.55,8.55),Ue=-oe*Math.cos(U)+.23;let Ve=.48+G*Math.sin(N);const et=(me-u)**2+(Ue-.23)**2;Ve=Math.max(Ve,.48+Math.sqrt(Math.max(0,15.7-et)));for(let _e=1;_e<o.length;_e++){const He=o[_e],wt=Math.hypot((He.x-me)*1.32,(He.d-c.d-Ue)*.59);Ve=Math.max(Ve,1.83*(1-Mt(.76,1.88,wt)))}Ve=Math.min(g>.015?5.75:7.74,Ve);const Xe=f.at(me,Ve,Ue),Y=f.at(u,.49,.19),ue=2*Math.atan((m?24:36)/(H*2*i.camera.aspect))*180/Math.PI;i.lens(Xe,Y,ue,0,0,m?-.041:.016);const Ce=i.post.uniforms;Ce.exposure.value=.71*2**V,Ce.lens.value.set(Xe.distanceTo(Y)+.58,Math.min(.018,.016/K*(H/44)**1.27)),Ce.grain.value=.013,i.shutter=1/ie}else if(a>0){let U=Mt(1.48,sc,a);const N=f.at(u,1.76+U*1.54,-5.89-U*3.07),G=A(5,.784+U*.184);L(N,G,56+U*5,v)}else if(r){const{u:U,angle:N,height:G}=r,H=1-(1-U)**2,K=i.camera.aspect,V=K<=1.05,ie=Te((K-2.14)/1.25,0,1),oe=N*(.564+.436*H),me=7.41+.51*(1-H),Ue=V?0:.445*Mt(1.71,1.05,K),Ve=C(u+Math.sin(oe)*me,G+Ue+.327*(1-H),Math.cos(oe)*me),et=f.at(u,.469,.43),Xe=V?.379+Te((K-.52)*.117,0,.063):.574+.137*ie,Y=2*Math.atan(Math.tan(Xe+.024*(1-H))/K)*180/Math.PI,Q=V?-.13*Math.sin(oe):.037+(.157+Math.max(0,-N)*.061)*H,ue=V?-H*(.151+.046*Mt(.47,.692,K)):.026-.092*Ue-.031*ie;i.lens(Ve,et,Y,Q,ue,-.029+.044*H),i.shutter=.0136-.0055*H}else if(n?.active){let U=n.yaw,N=n.pitch;const G=n.radius;let H=C(u+Math.sin(U)*G,.38+N*G,-Math.cos(U)*G);L(H,f.at(u,.48),m?62:48,0),i.shutter=.0084}else if(F===0){const U=f.at(w-1.08*c.heading,1.816+p*.065+E,-5.92-.19*p),N=A(6.68,.78,Te(u+c.heading*1.53,-7.8,7.8));L(U,N,53.95+p*5.91+c.v*.042,v-.081*c.heading)}else if(F===1){const U=f.at(u,1.184+E*.5,-.356),N=A(9.49,.706,u+c.heading*4.4);L(U,N,64+p*8,v-.066*c.heading),i.shutter=.0084}else if(F===2)L(f.at(u+.225,.345+E*.21,2.71),A(16,.424,u+.225+c.heading*4.51),67+p*6,v);else if(F===3){const U=1-Math.max(ii(h),ii(h+34),ii(h-34)),N=[-6,778,1870,3187,4037,5310,5963].reduce((K,V)=>Math.min(K,Mt(20,75,Math.abs(h-V))),1),G=U*N,H=Math.sin(s*.39)*1.91;L(f.at(Te(u*.65+H,-6.1,6.1),4.919+G*6.02,-8.43-G*3.18),A(6.97,.182,u*.79),53+1.5*p,v*.6)}else if(F===5){const U=M*(.41+.15*Math.sin(l*.99));L(C(u+Math.sin(U)*7.32,1.184+.213*Math.sin(l*1.21),Math.cos(U)*7.32),f.at(u,.49,.49),m?54:40,-.024)}else if(F===6)L(C(u+M*3.84,.91,-4.32-.62*Math.cos(l*1.31)),f.at(u,.441,-.41),m?61:43,-.02);else if(F===7){const U=Te(8.41-M*u,.21,6.92),N=Math.sqrt(Math.max(0,6.92**2-U**2));L(C(u+M*U,1.42,N+.61+Math.sin(l*.76)*1.11),f.at(u,.518,0),m?68:35,-.019)}else L(C(u+M*1.461,.704,-3.31),f.at(u+.63*M,.63,1.482),57,v);return i.render()}const jp=[.5,1.5,3,1.006],Lo=(i,e)=>Te(i/oc[e],.43,1)*13800;function Yp(i,e,t=null,n=null){const a=e.x-i.x,r=e.d-i.d,o=Math.hypot(a,r,1.1);if(o>86||e.d>=ai)return null;const s=e.v*Math.sin(e.heading||0)-i.v*Math.sin(i.heading||0),c=e.v*Math.cos(e.heading||0)-i.v*Math.cos(i.heading||0),l=Te((s*a+c*r)/o,-51,51);let h=a;if(t&&n){const f=n[0].root.position,d=n[e.number].root.position;h=(d.x-f.x)*t[0]+(d.y-f.y)*t[1]+(d.z-f.z)*t[2]}const u=1/(1+.009*o*o);return{pan:Te(1.32*h/(o+1.24),-.935,.935),gain:u*(1-Mt(49,86,o)),pitch:343/(343+l),hz:1020+3e3*u}}class Kp{constructor(e=null){this.on=!1,this.lastGear=0,this.lastTone=-1,this.lastBump=-1,this.musicAsset=e,this.mix="cinematic"}create(e=new AudioContext){if(this.ctx)return;this.ctx=e;const t=u=>{const f=e.createGain();return f.gain.value=u,f},n=(u,f,d=.62)=>{const g=e.createBiquadFilter();return g.type=u,g.frequency.value=f,g.Q.value=d,g},a=(u,f,d,g=0)=>{const b=e.createOscillator(),m=new Float32Array(f.length+1),p=new Float32Array(m.length);return f.forEach((y,E)=>{const v=g*Math.sin(E*1.742);m[E+1]=y*Math.sin(v),p[E+1]=y*Math.cos(v)}),b.setPeriodicWave(e.createPeriodicWave(m,p)),b.connect(t(d)).connect(u),b.start(),b},r=u=>{const f=e.createStereoPanner();return f.pan.value=u,f};this.bus=t(0);const o=e.createDynamicsCompressor();o.threshold.value=-14,o.ratio.value=4.5,o.attack.value=.004,o.release.value=.17,o.knee.value=10,this.bus.connect(o).connect(e.destination),this.trackside=t(0),this.trackside.connect(this.bus),this.musicBus=t(0),this.musicBus.connect(this.bus),this.parts=Array.from({length:3},()=>{const u=t(0);return u.connect(this.musicBus),u}),this.setMix(this.mix),this.drive=t(0),this.filter=n("lowpass",2150),this.drive.connect(this.filter).connect(this.trackside),this.reflections=[];for(let u of[-1,1]){const f=e.createDelay(.4);f.delayTime.value=u===-1?.114:.167;const d=t(0);this.filter.connect(f).connect(n("lowpass",2160)).connect(d).connect(r(u*.72)).connect(this.trackside),d.connect(f),this.reflections.push(d)}this.motor=[a(this.drive,[.81,.21,.57,.125,.075,.22,.05,.075,.041,.066,.024,.019],.168,1.7),a(this.drive,[.53,.33,.27,.16,.12,.09,.04,.059,.032,.023],.115,2.1),a(this.drive,[.91,.22,.16,.083,.048],.058,.92),a(this.drive,[.74,.19,.26,.18,.14,.11,.086,.053,.031],.091,1.3)],this.boost=t(0),this.boost.connect(this.drive),this.whine=a(this.boost,[.76,.09,.023],.052);const s=e.createBuffer(2,e.sampleRate*3,e.sampleRate);let c=2086;for(let u=0;u<2;u++){let f=s.getChannelData(u);for(let d=0;d<f.length;d++)c=Math.imul(1664525,c)+1013904223>>>0,f[d]=c/2147483648-1}const l=e.createBufferSource();l.buffer=s,l.loop=!0,this.wind=n("bandpass",514,.52),this.air=t(0),l.connect(this.wind).connect(this.air).connect(this.trackside),this.intake=n("bandpass",690,.72);const h=t(.158);this.motor[0].connect(t(.127)).connect(h.gain),l.connect(this.intake).connect(h).connect(this.drive),this.cut=t(0),l.connect(n("lowpass",586)).connect(this.cut).connect(this.trackside),this.rubber=t(0),l.connect(n("bandpass",1840,1.79)).connect(this.rubber).connect(this.trackside),l.start(),this.rivals=Array.from({length:5},(u,f)=>{const d=t(0),g=r(0),b=n("lowpass",1450),m=1.29+.157*f,p=a(d,[.66,.27,.49,.114,.24,.24,.12,.085,.06,.046,.024],.162,m),y=a(d,[.72,.46,.29,.081,.11,.067,.032],.103,2.2-m);return d.connect(b).connect(g).connect(this.trackside),{bank:p,whirr:y,panner:g,tone:b,mix:d}}),this.ambience=t(0),this.ambience.connect(this.bus);for(let[u,f]of[55,82.40689,110.02,164.81,220.13,246.94,329.61].entries()){const d=r((u%2?1:-1)*Math.min(.67,u*.23));d.connect(this.ambience),a(d,[.8,.12,.022],f<110?.093:.029).frequency.value=f}}setMix(e){if(this.mix=e,!this.ctx)return;const t=this.ctx.currentTime;this.trackside.gain.setTargetAtTime(e==="score"?0:e==="engines"?.906:.672,t,.081),this.musicBus.gain.setTargetAtTime(e==="engines"?0:e==="score"?1.52:1,t,.083),this.on&&e!=="engines"&&this.loadMusic()}loadMusic(){if(!(!this.musicAsset||!this.ctx))return this.loading||(this.loading=this.buildLoops().catch(()=>{this.loading=null,this.mix==="score"&&this.setMix("engines")})),this.loading}async buildLoops(){const e=this.ctx,t=await fetch(this.musicAsset());if(!t.ok)throw Error("Audio asset unavailable");const n=await e.decodeAudioData(await t.arrayBuffer());if(n.duration<106.2)throw Error("Audio file incomplete");const a=e.currentTime+.036;this.loops=this.parts.map((r,o)=>{const s=e.createBufferSource();return s.buffer=n,s.loop=!0,s.loopStart=o*36+2,s.loopEnd=s.loopStart+32,s.connect(r),s.start(a,s.loopStart),s})}async toggle(){return this.ctx||this.create(),this.on=!this.on,clearTimeout(this.muteTimer),this.ctx.state==="suspended"&&this.on&&await this.ctx.resume(),this.on&&this.mix!=="engines"&&this.loadMusic(),this.on||(this.muteTimer=setTimeout(()=>{this.on||this.ctx.suspend().catch(()=>{})},355)),this.volume(this.on),this.on}volume(e,t=this.ctx?.currentTime){this.ctx&&this.bus.gain.setTargetAtTime(e&&this.on?.826:0,t,.043)}tone(e,t=.131,n=.19,a=0,r=this.ctx?.currentTime){if(!this.on)return;const o=this.ctx,s=o.createOscillator();s.type="sine";const c=o.createGain();s.connect(c).connect(this.bus),s.frequency.value=e,a&&s.frequency.exponentialRampToValueAtTime(a,r+t),c.gain.setValueAtTime(.001,r),c.gain.exponentialRampToValueAtTime(n,r+.008),c.gain.exponentialRampToValueAtTime(1e-4,r+t),s.start(r),s.stop(r+t+.02)}victory(e=this.ctx?.currentTime){if(this.on){this.update({},e),this.volume(!0,e);for(const[t,n]of[440,660,880].entries())this.tone(n,.41,.115,0,e+.106*t)}}update({speed:e=0,boost:t=0,playing:n=!1,home:a=!1,tunnel:r=0,impact:o=0,braking:s=!1,cars:c=null,roots:l=null,cameraRight:h=null,view:u=0,rate:f=1},d=this.ctx?.currentTime){if(!this.on)return;const g=(N,G,H=.045)=>N.setTargetAtTime(G,d,H),b=Qr(e),m=f**.406,p=(Lo(e,b)+41*Math.sin(51*d)+39*Math.sin(d*39)+16*Math.sin(d*83))*m/60,y=Te(e/89,.1,1),E=u===1,v=u===3?.695:u===2?.85:1;b!==this.lastGear&&n&&this.lastGear>0&&d-this.lastTone>.126&&(this.tone(b>this.lastGear?111:157,.127,.092,39,d),this.lastTone=d),this.lastGear=n?b:0;for(let N=0;N<4;N++)g(this.motor[N].frequency,p*jp[N],.029);const w=d-this.lastTone<.076;g(this.drive.gain,n?v*(.44+y*.37+t*.129)*(w?.42:s?.62:1):0,.045),g(this.boost.gain,t*.745,.065),g(this.whine.frequency,p*4.276,.139),g(this.intake.frequency,382+p*2.42+164*t),g(this.cut.gain,n&&w?.186:0,.026),g(this.filter.frequency,((E?810:1190)+y*1280+t*920)*m);for(const N of this.reflections)g(N.gain,r*.313,.126);g(this.wind.frequency,a?440:411+y*732),g(this.air.gain,n?(.059+.112*y+t*.022)*(E?.493:v):a?.054:0,.22);const A=Te(Math.abs(c?.[0]?.heading||0)*3.7,0,1);g(this.rubber.gain,n?(A*.098+(s?.096:0))*y:0,.13);const D=this.mix==="engines"||!this.musicAsset;g(this.ambience.gain,a?D?.84:.176:n?.069:0,.38);const[L,S,M]=this.parts,C=c?.[0]?.d||0,F=n?Mt(30,78,e):0,U=n?Mt(4250,5540,C):0;g(L.gain,a?.345:n?.186+.071*r:0,.35),g(S.gain,n?.104+F*.198+U*.037:0,.194),g(M.gain,n?.024+F*.094+t*.142+U*.085+r*.066:0,.19);for(let N=0;N<this.rivals.length;N++){const G=this.rivals[N],H=c?.[N+1],K=n&&H?Yp(c[0],H,h,l):null,V=K?K.gain*(E?.564:.85):0;if(K){const ie=Lo(H.v,Qr(H.v))*m*K.pitch*(.985+.008*N)/60;g(G.bank.frequency,ie*.5,.039),g(G.whirr.frequency,ie*1.503,.032),g(G.panner.pan,K.pan,.037),g(G.tone.frequency,K.hz,.078)}g(G.mix.gain,V,.058)}n&&o>.21&&d-this.lastBump>.34&&(this.lastBump=d,this.tone(136,.225,.34,29,d))}}const xt=i=>document.getElementById(i),Jp=[1.4,2,2.8,4,5.6,8,11,16],Qp=[30,48,80,125,250,500,1e3,2e3];class Zp{constructor(e,t,n,a){this.e=e,this.canvas=t,this.exit=n,this.notify=a,this.active=!1,this.points=new Map,this.request=0,xt("closePhoto").onclick=()=>this.leave(),xt("resetPhoto").onclick=()=>this.reset(),xt("savePhoto").onclick=()=>this.save();for(const o of document.querySelectorAll(".photoKnobs input"))o.oninput=()=>this.settings();const r=o=>{if(!this.active||!this.points.has(o.pointerId))return;const s=this.points.get(o.pointerId);this.points.size===1&&(this.lens.yaw-=(o.clientX-s.x)/innerWidth*Math.PI*2,this.lens.pitch=Te(this.lens.pitch+(o.clientY-s.y)/innerHeight*1.62,-.041,1.43)),s.x=o.clientX,s.y=o.clientY,this.points.size===2?(xt("focal").value=this.pinchFocal*this.gap()/this.pinchGap,this.settings()):this.invalidate()};t.addEventListener("pointerdown",o=>{!this.active||o.button!==0||(t.setPointerCapture(o.pointerId),this.points.set(o.pointerId,{x:o.clientX,y:o.clientY}),this.points.size===2&&(this.pinchGap=Math.max(1,this.gap()),this.pinchFocal=this.lens.focal))}),t.addEventListener("pointermove",r),t.addEventListener("lostpointercapture",o=>this.points.delete(o.pointerId)),t.addEventListener("wheel",o=>{this.active&&(o.preventDefault(),xt("focal").value=this.lens.focal-Math.sign(o.deltaY)*Math.max(1,Math.abs(o.deltaY)*.027),this.settings())},{passive:!1})}gap(){const[e,t]=this.points.values();return Math.hypot(e.x-t.x,e.y-t.y)}open(e,t=0,n=0){this.active=!0,this.e.still=!0,this.race=e,this.intro=t,this.outro=n,this.points.clear(),document.body.classList.add("photographing"),xt("photo").hidden=!1;const a=Zt[ic(Math.max(0,e.cars[0].d))].name;xt("photoStamp").textContent=a+"  /  "+ri(e.time),this.reset(),this.draw(),xt("closePhoto").focus({preventScroll:!0}),xt("closePhoto").blur()}reset(){this.lens=Vp(this.race,this.intro,this.outro),xt("focal").value=Wp(innerWidth/Math.max(innerHeight,1)),xt("fStop").value=2,xt("shutter").value=2,xt("ev").value=0,this.settings()}settings(){const e=a=>xt(a).valueAsNumber,t=(a,r,o)=>{const s=xt(a);s.style.setProperty("--level",(s.valueAsNumber-s.min)/(s.max-s.min)*100+"%"),s.setAttribute("aria-valuetext",o),xt(r).value=o},n=this.lens;n.focal=e("focal"),n.fStop=Jp[e("fStop")],n.shutter=Qp[e("shutter")],n.exposure=e("ev"),t("focal","lensText",n.focal+" mm"),t("fStop","fStopText","ƒ/"+n.fStop),t("shutter","shutterText","1/"+n.shutter),t("ev","evText",(n.exposure>0?"+":"")+n.exposure.toFixed(1)),this.invalidate()}invalidate(){this.request||(this.request=requestAnimationFrame(()=>{this.request=0,this.active&&this.draw()}))}key(e){const t=e.code;if(t==="Escape"||t==="KeyV"){e.preventDefault(),e.repeat||this.leave();return}if(t==="KeyR"){this.reset();return}if(!(e.target instanceof HTMLInputElement)){if(t==="ArrowLeft"||t==="ArrowRight")this.lens.yaw+=(t==="ArrowLeft"?1:-1)*.074;else if(t==="ArrowUp"||t==="ArrowDown")this.lens.pitch=Te(this.lens.pitch+(t==="ArrowUp"?1:-1)*.041,-.041,1.43);else return;e.preventDefault(),this.invalidate()}}draw(){si(this.e,this.race,0,this.lens,this.intro,this.outro)}save(){const e=this.e,t=this.canvas,{w:n,h:a,scale:r}=e,o=e.hdr.samples,s=innerWidth,c=innerHeight,l=matchMedia("(hover:none)").matches,h=Math.min(l?2160:3840,e.renderer.capabilities.maxTextureSize),u=Math.min(h/Math.max(s,c),Math.sqrt((l?321e4:83e5)/(s*c))),f="APEX-"+ri(this.race.time).replace(/[:.]/g,"-")+".png",d=xt("savePhoto");d.disabled=!0;const g=b=>{if(d.disabled=!1,!b){this.notify("Image unavailable. Try again at a smaller size.");return}const m=document.createElement("a"),p=URL.createObjectURL(b);m.href=p,m.download=f,document.body.appendChild(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(p),45e3)};try{e.size(s,c,u,l?0:2),this.draw(),t.toBlob(g,"image/png");const b=xt("flash");b.classList.remove("expose"),b.offsetWidth,b.classList.add("expose")}catch{g(null)}finally{e.size(n,a,r,o),this.draw()}}leave(){if(!this.active)return;this.active=!1,this.points.clear(),xt("photo").contains(document.activeElement)&&document.activeElement.blur(),this.e.still=!1;const e=this.e.post.uniforms;e.exposure.value=.71,e.lens.value.set(50,0),e.grain.value=.023,document.body.classList.remove("photographing"),xt("photo").hidden=!0,this.race=null,this.exit()}}const ft=i=>document.getElementById(i);function Vr(i,e=.135){if(!Number.isFinite(i)||Math.abs(i)<=e)return 0;const t=Te((Math.abs(i)-e)/(1-e),0,1);return Math.sign(i)*t*(.52+.48*t)}function $p(i,e=0){let t=0;i.buttons.slice(0,17).forEach((l,h)=>{(l.pressed||l.value>.33)&&(t|=1<<h)});const n=l=>!!(t&1<<l),a=l=>!!(t&~e&1<<l),r=Vr(i.axes[0]),o=Number(n(15))-Number(n(14))||r,s=Vr(i.axes[2],.19),c=Vr(i.axes[3],.19);return{mask:t,pressed:a,look:s,lift:c,steer:o,brake:n(6)||n(1),boost:n(7)||n(0),active:!!t||!!(o||s||c)}}function Fo(i,e){const t=[...i.querySelectorAll("select,input[type=range],button")].filter(c=>!c.disabled&&c.getClientRects().length);if(!t.length)return;const n=document.activeElement,a=t.indexOf(n),r=Number(e.pressed(13))-Number(e.pressed(12)),o=Number(e.pressed(15))-Number(e.pressed(14));if(!r&&o&&a>=0){if(n.tagName==="SELECT"){n.selectedIndex=(n.selectedIndex+n.options.length+o)%n.options.length,n.dispatchEvent(new Event("change",{bubbles:!0}));return}if(n.tagName==="INPUT"){o>0?n.stepUp():n.stepDown(),n.dispatchEvent(new Event("input",{bubbles:!0}));return}}const s=r||o;if(s||a<0){const c=i.id==="photo"?ft("focal"):ft("resume"),l=a<0?c:t[(a+s+t.length)%t.length];l.focus({preventScroll:!0}),l.scrollIntoView({block:"nearest"})}else e.pressed(0)&&n.tagName==="BUTTON"&&n.click()}class em{constructor(e,t,n,a){this.state=e,this.photo=t,this.toast=n,this.redraw=a,this.drive=null,this.index=null,this.mask=0,this.nextScan=0,this.orbiting=!1,this.enabled=!0,window.addEventListener("gamepadconnected",()=>this.nextScan=0),window.addEventListener("gamepaddisconnected",o=>{this.index===o.gamepad.index&&this.release(!0)}),window.addEventListener("blur",()=>this.release(!1));const r=()=>{this.using&&this.release(!1)};window.addEventListener("keydown",r,{capture:!0}),window.addEventListener("pointerdown",r,{capture:!0})}release(e){const t=this.using;this.using=!1,this.drive=null,this.index=null,this.nextScan=0,e&&(this.mask=0),this.orbiting&&(this.state.orbit.active=!1,this.redraw()),this.orbiting=!1,document.body.classList.remove("controller"),e&&t&&this.state.mode==="race"&&!this.state.paused&&!this.state.curtain&&!this.state.race?.finished&&ft("pause").click()}activate(e){this.using=!0;const n=/playstation|dualshock|dualsense|054c/i.test(e.id||"")?["×","○","□","△","L2","R2"]:["A","B","X","Y","LT","RT"];this.label=n,document.body.classList.add("controller");const a=["Left stick",n[5],n[4],"Right stick"];document.querySelectorAll(".guideRow").forEach((r,o)=>r.dataset.pad=a[o]),document.querySelectorAll("[data-pad-key]").forEach(r=>r.textContent=n[Number(r.dataset.padKey)]),this.state.mode==="home"&&!ft("film").open&&this.toast(n[0]+"   Start race   ·   "+n[2]+"   Trailer   ·   D-pad   Scenes",3100)}poll(e,t){if(!this.enabled||e<this.nextScan||!navigator.getGamepads||document.hidden||!document.hasFocus())return;let n;try{n=navigator.getGamepads()}catch{this.enabled=!1,this.release(!1);return}const a=h=>h&&h.connected!==!1&&h.mapping==="standard";let r=this.index!=null?n[this.index]:null;if(!a(r)&&(this.index!=null&&this.release(!0),r=Array.from(n).find(a),!r)){this.nextScan=e+600;return}this.index=r.index;const o=$p(r,this.mask);this.mask=o.mask;const s=this.state;if(s.curtain){this.drive=null,this.orbiting=!1;return}if(!o.active&&!this.using)return;this.using||this.activate(r),this.drive=o,(s.paused||s.mode==="home")&&(this.orbiting=!1);const c=o.pressed,l=Number(c(15)||c(5))-Number(c(14)||c(4));if(ft("film").open){const h=ft("movie");c(1)||c(9)?ft("filmClose").click():c(0)?h.paused?h.play().catch(()=>{}):h.pause():l&&h.duration&&(h.currentTime=Te(h.currentTime+l*5,0,h.duration));return}if(this.photo.active){const h=this.photo;if(c(1)||c(3)||c(9)){h.leave();return}if(c(2)){h.reset();return}(o.look||o.lift)&&(h.lens.yaw-=o.look*t*2.08,h.lens.pitch=Te(h.lens.pitch-o.lift*t*1.19,-.041,1.43),h.invalidate()),Fo(ft("photo"),o);return}if(ft("menu").open){const h=ft("menu").classList.contains("complete");c(1)?ft(h?"exit":"resume").click():c(9)?ft("resume").click():!h&&c(3)?ft("takePhoto").click():Fo(ft("menu"),o);return}if(s.ready){if(s.mode==="home"){c(0)||c(9)?ft("start").click():c(2)?ft("trailer").click():l&&ft(l>0?"next":"previous").click();return}if(c(9)||s.mode==="replay"&&c(1)){ft("pause").click();return}if(c(3)){ft(s.mode==="race"?"takePhoto":"replayPhoto").click();return}if(c(2)&&ft("camera").click(),s.mode==="replay"&&(o.active&&this.redraw(!0),c(0)&&ft("replayToggle").click(),c(5)&&ft("rate").click(),c(14)||c(15))){const h=ft("timeline");h.value=s.replayTime+(c(15)?5:-5),h.dispatchEvent(new Event("input")),h.dispatchEvent(new Event("change"))}if(o.look||o.lift){this.orbiting||(s.orbit.yaw=0,s.orbit.pitch=.26),this.orbiting=!0,s.orbit.active=!0;const h=1-Math.exp(-12*t);s.orbit.yaw+=(-o.look*Math.PI-s.orbit.yaw)*h,s.orbit.pitch+=(Te(.26-o.lift*.84,.017,1.1)-s.orbit.pitch)*h,this.redraw()}else if(this.orbiting){const h=1-Math.exp(-16*t);s.orbit.yaw*=1-h,s.orbit.pitch+=(.26-s.orbit.pitch)*h,Math.abs(s.orbit.yaw)+Math.abs(.26-s.orbit.pitch)<.024&&(s.orbit.active=!1,this.orbiting=!1),this.redraw()}}}}const de=i=>document.getElementById(i),ja=(i,e)=>{i.textContent!==String(e)&&(i.textContent=e)},bt=(i,e)=>ja(de(i),e),uc=new URLSearchParams(location.search),fs=uc.has("movie"),ea=fs||uc.has("test"),ds=matchMedia("(prefers-reduced-motion:reduce)"),za=()=>matchMedia("(hover:none),(max-width:740px)").matches,Wr=["Golden Gate","Financial District","Presidio Tunnel"],Ya=new Set,Ga=new Map,$e=new Kp(()=>Ci("slipstream.mp3")),kn=de("track"),st=new Up,Nt=document.body,ps=(i,e)=>{try{return localStorage.getItem("apex."+i)||e}catch{return e}},ms=(i,e)=>{try{localStorage.setItem("apex."+i,e)}catch{}},R={mode:"home",ready:!1,paused:!1,pending:!1,shot:0,heroTime:0,pointerX:0,pointerY:0,px:0,py:0,intro:0,outro:0,race:null,rate:1,view:0,scrubbing:!1,replayTime:0,acc:0,quality:ps("graphics","auto"),orbit:{active:!1,yaw:0,pitch:.26,radius:6.4},toast:0,sceneTime:0,curtain:!1},Ot=R.orbit,_t=de("menu"),Wt=de("film"),en=new Zp(st,kn,am,Gn),Ui=new em(R,en,Gn,i=>{sn=!0,i&&fn()});let Zr=!1,On=null,sn=!0,Rn=performance.now(),qr=0,$r="",Uo=0,Nn=1,Qi=[],Io=0,No=0,fc=0;function gs(i){Nt.classList.contains("clean")!==i&&Nt.classList.toggle("clean",i)}function fn(){fc=performance.now()+3300,gs(!1)}function dc(){R.mode==="replay"&&!en.active&&fn()}addEventListener("pointermove",dc,{passive:!0});addEventListener("pointerdown",fn,{capture:!0,passive:!0});addEventListener("focusin",fn);const tm="http://www.w3.org/2000/svg",nm=np();for(const i of["route","completed","routeShadow"])de(i).setAttribute("d",nm);const pc=de("completed").getTotalLength();de("completed").style.strokeDasharray=pc;const Xr=Ip.map((i,e)=>{const t=document.createElementNS(tm,"circle");return t.setAttribute("fill",e?i:"#fff"),t.setAttribute("r",e?"43":"72"),de("dots").prepend(t),t});for(let[i,e]of qa.entries())de("viewSelect").add(new Option(e,i));de("quality").value=R.quality;const Oo=ps("mix","cinematic");["score","cinematic","engines"].includes(Oo)&&$e.setMix(Oo);function Ka(i){Nt.dataset.mode=i,R.mode=i,Nt.classList.remove("finishing"),fn(),Nt.classList.toggle("watching",i==="replay"),bt("lap",i==="replay"?"Replay":"Lap 1 / 1"),ja(document.querySelector(".leaderboard .micro"),i==="replay"?"APX-07":"Position"),de("pause").setAttribute("aria-label",i==="replay"?"Replay menu":"Pause race"),de("pause").title=i==="replay"?"Replay menu (P)":"Pause (P)",de("pause").querySelector("use").setAttribute("href",i==="replay"?"#close":"#ico-pause"),Qi=[],ki()}function ki(){Ya.clear(),Ga.clear(),Ot.active=!1,On=null,sn=!0,document.querySelectorAll("[data-key]").forEach(i=>i.classList.remove("down"))}function Gn(i,e=1700){clearTimeout(No),bt("status",i),de("status").classList.add("visible"),No=setTimeout(()=>de("status").classList.remove("visible"),e)}function mc(){const i=R.mode==="home",e=R.quality==="eco",t=R.quality==="high",n=e?112e4:t?za()?24e5:468e4:za()?157e4:i?321e4:272e4,a=e?1:Math.max(devicePixelRatio||1,t?1.65:i?1.53:1.23);return Math.min(a,2.1,Math.sqrt(n/Math.max(1,innerWidth*innerHeight)))}function Vn(){if(!R.ready)return;sn=!0;const i=R.quality==="eco";Nn=ea?1:mc(),st.size(innerWidth,innerHeight,Nn,fs?4:i?0:za()?2:4),st.uniforms.uReflect.value=i?0:1,en.active?en.draw():R.mode==="home"?st.hero(R.heroTime,R.shot,R.px,R.py):R.paused&&R.race&&(_t.open&&_t.classList.contains("complete")?Xa(st,R.race,Fi):si(st,R.mode==="replay"?R.race.tape.read(R.replayTime):R.race,R.view,Ot,R.intro))}function im(i,e){if(ea||R.quality!=="auto"||R.paused||R.mode==="home"||document.hidden||i>.18||i<.003)return;if(Qi.length<82){Qi.push(i);return}const t=Qi.sort((c,l)=>c-l),n=t[41],a=t[73];if(Qi=[],e-Uo<2350)return;const r=mc();let o=n>.026||a>.039?.83:n<.0187&&a<.023?1.09:1,s=Te(Nn*o,Math.min(.655,r),r);Math.abs(s-Nn)>.036&&(Nn=s,st.size(innerWidth,innerHeight,Nn),Uo=e),Nn<=.71&&n>.031&&(st.uniforms.uReflect.value=0),Nn>.94&&n<.021&&(st.uniforms.uReflect.value=1)}function bs(i){if(R.curtain)return;const e=de("curtain");R.curtain=!0,e.style.opacity=1,setTimeout(()=>{i(),requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.opacity=0,R.curtain=!1,Rn=performance.now()}))},ds.matches?0:284)}function Ja(i){R.mode!=="home"||Wt.open||R.curtain||bs(()=>{R.shot=(R.shot+i+Wr.length)%Wr.length,R.heroTime=0,bt("sceneName",Wr[R.shot]),bt("sceneNumber","0"+(R.shot+1)),R.ready&&st.hero(0,R.shot,R.px,R.py)})}function Qa(){Wt.open&&Ss(),R.mode!=="home"&&(_t.open&&_t.close(),bs(()=>{R.paused=!1,R.race=null,R.heroTime=0,R.pending=!1,Ka("home"),Vn(),$e.volume(!0),$e.update({home:!0}),de("start").focus({preventScroll:!0}),de("start").blur()}))}function Ii(){if(!R.ready){Nt.classList.contains("unavailable")?_c():(R.pending=!0,om());return}Wt.open||R.curtain||(_t.open&&_t.close(),bs(()=>{R.race=new lc,R.paused=!1,R.acc=0,R.intro=sc,R.outro=0,R.view=0,R.replayTime=0,$r="",R.pending=!1,Ka("race"),Vn(),de("viewSelect").value="0",de("status").classList.remove("visible"),Ui.using?Gn("Left stick to steer  ·  "+Ui.label[5]+" to boost",2750):za()&&Gn("Auto throttle on  ·  Tap ⚡ to boost",3250),$e.volume(!0),si(st,R.race,R.view,Ot,R.intro),xs(R.race),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}))}function Za(){if(!R.race||en.active||R.curtain||!R.ready||Wt.open||R.mode==="race"&&R.race.finished||_t.open&&_t.classList.contains("complete"))return;fn(),Zr=_t.open,Zr&&_t.close(),R.paused=!0,ki(),$e.volume(!1),de("status").classList.remove("visible");const i=R.mode==="replay",e=i?R.race.tape.read(R.replayTime):R.race;en.open(e,i?0:R.intro,i?0:R.outro)}function am(){Rn=performance.now(),ki(),Vn(),R.paused=!1,Zr||document.hidden?R.mode==="replay"?zi(!1):sa(!1):$e.volume(R.mode!=="replay"||!R.frozen)}function sa(i=!1){if(R.mode==="home"||_t.open||Wt.open)return;fn(),R.paused=!0,ki(),$e.volume(!1);const e=R.race;if(_t.classList.toggle("complete",i),bt("menuEyebrow",i?"San Francisco  /  Race result":"San Francisco 2086"),bt("menuTitle",i?e.position===1?"Victory":"P"+e.position+" finish":"Race paused"),i){Nt.classList.add("finishing"),de("status").classList.remove("visible"),R.ready&&Xa(st,e,Fi);const t=Math.min(+ps("best",1/0)||1/0,e.time);ms("best",t),bt("resultTime",ri(e.time)),bt("record",ri(t)),bt("passes",e.overtakes)}ja(de("resume").querySelector("span"),i?"Watch replay":"Resume"),de("resume").querySelector("use").setAttribute("href",i?"#play":"#arrow"),de("viewSelect").value=String(R.view),_t.showModal(),Ui.using&&de("resume").focus({preventScroll:!0}),i&&e.position===1&&R.mode==="race"&&$e.victory()}function _s(){if(!_t.open||!R.ready)return;let i=_t.classList.contains("complete");_t.close(),_t.contains(document.activeElement)&&document.activeElement.blur(),R.paused=!1,$e.volume(!0),Rn=performance.now(),i&&(Ka("replay"),R.rate=1,R.outro=0,R.view=4,R.replayTime=0,R.scrubbing=!1,de("timeline").max=Math.ceil(R.race.time*100)/100,bt("duration",ri(R.race.time,0)),bt("rate","1×"),zi(!0),Gn(Ui.using?"Director  ·  Right stick to orbit":"Director  ·  Drag to orbit"))}function vs(){R.mode!=="home"&&sa(R.race.finished)}function zi(i){R.frozen=!i,sn=!0,fn(),de("replayToggle").querySelector("use").setAttribute("href",i?"#ico-pause":"#play"),de("replayToggle").setAttribute("aria-label",(i?"Pause":"Play")+" replay"),$e.volume(i&&!R.scrubbing&&!R.paused)}function $a(i){R.view=Number(i),de("viewSelect").value=String(R.view),Ot.active=!1,sn=!0,R.paused&&Vn(),Gn(qa[R.view])}function xs(i){const e=i.cars[0];let t=ic(Math.max(0,e.d));bt("elapsed",ri(i.time)),bt("pos",i.position),bt("speed",Math.round(e.v*3.6)),bt("gear",Qr(e.v)),bt("sectorName",Zt[t].name);const n=e.boost>.26&&i.cooldown<=0;Nt.classList.toggle("boosting",n),bt("power",Math.ceil(i.energy-1e-6)+"%"),bt("boostStatus",n?"Boost active":i.cooldown>0?"Charging":i.draft?"Slipstream":"Boost"),document.querySelector(".charge i").style.transform="scaleX("+i.energy/100+")",document.querySelector("#progress i").style.transform="scaleX("+Hp(e)+")",de("completed").style.strokeDashoffset=pc*(1-Te(e.d/mt,0,1));for(let a=0;a<6;a++){Xr[a].style.display=i.cars[a].d>=ai?"none":"";const{p:r}=st.cars[a].f;Xr[a].setAttribute("cx",r.x),Xr[a].setAttribute("cy",r.z)}document.querySelector(".tips").style.opacity=i.time<6?1:0}function rm(){let i=R.intro>3?"":R.intro>0?String(Math.ceil(R.intro)):R.race.time<.98?"GO":"";i!==$r&&($r=i,de("count").classList.remove("animate"),bt("count",i),de("count").offsetWidth,i&&(de("count").classList.add("animate"),$e.tone(i==="GO"?1046:523,i==="GO"?.349:.147)))}function sm(){const i=t=>Ya.has(t)||Array.from(Ga.values()).includes(t),e=Ui.drive;return{steer:Number(i("KeyD")||i("ArrowRight"))-Number(i("KeyA")||i("ArrowLeft"))||e?.steer||0,brake:i("KeyS")||i("ArrowDown")||!!e?.brake,boost:i("KeyW")||i("ArrowUp")||i("Space")||!!e?.boost}}function es(i,e=!1,t=R.mode==="replay"?R.rate:1){if(!$e.on||R.paused)return;const n=i.cars[0];$e.update({speed:n.v,boost:n.boost,playing:!0,tunnel:ii(n.d),impact:i.impact,cars:i.cars,roots:st.cars,cameraRight:st.camera.matrixWorld.elements,braking:e,view:Ot.active?0:R.view,rate:t})}function gc(i){let e=R.race,t=!1;if(R.mode==="race"){if(R.intro>0)R.intro=Math.max(0,R.intro-i);else if(e.finished){if(R.outro||(Nt.classList.add("finishing"),de("status").classList.remove("visible"),ki()),R.outro+=i,R.outro>=Fi||ds.matches){sa(!0);return}const{replay:n,rate:a}=Xa(st,e,R.outro);es(n,!1,Math.max(.145,a));return}else{R.acc+=i;const n=sm();for(t=n.brake;R.acc>=St&&!e.finished;)e.tick(n),R.acc-=St}rm(),si(st,e,R.view,Ot,R.intro),xs(e)}else{!R.frozen&&!R.scrubbing&&(R.replayTime+=i*R.rate),R.replayTime>e.time&&(R.replayTime=e.time,zi(!1)),sn=!1;let n=e.tape.read(R.replayTime);si(st,n,R.view,Ot),de("timeline").value=String(R.replayTime),bt("replayTime",ri(R.replayTime,0)),e=n}(R.mode!=="replay"||!R.frozen&&!R.scrubbing)&&es(e,t)}function ts(i){requestAnimationFrame(ts);const e=Math.min((i-Rn)/1e3,.125);if(Rn=i,Ui.poll(i,Math.max(0,e)),!(document.hidden||R.paused||Wt.open||R.curtain||!R.ready)){if(R.mode==="home"){if(ds.matches||i-qr<1e3/32)return;const t=Math.min(.075,(i-qr)/1e3);R.heroTime+=t,R.px+=Do(t)*(R.pointerX-R.px),R.py+=Do(t)*(R.pointerY-R.py),st.hero(R.heroTime,R.shot,R.px,R.py),$e.update({home:!0})}else{if(R.mode==="replay"&&i>fc&&!R.frozen&&!R.scrubbing&&!On&&(document.activeElement?.matches("button:focus-visible, input:focus-visible, a:focus-visible")||gs(!0)),R.mode==="replay"&&(R.frozen||R.scrubbing)){if(!sn)return}else im(e,i);gc(Math.max(0,e))}qr=i}}function Ms(){$e.toggle().then(i=>{de("sound").setAttribute("aria-pressed",String(i)),de("mix").value=i?$e.mix:"off",ja(document.querySelector(".soundLabel"),"Sound "+(i?"on":"off")),i&&(R.paused||Wt.open||document.hidden||R.mode==="replay"&&(R.frozen||R.scrubbing)?$e.volume(!1):R.mode==="home"?$e.update({home:!0}):es(R.mode==="replay"?R.race.tape.read(R.replayTime):R.race))}).catch(()=>Gn("Audio unavailable"))}async function bc(){if(!de("fullscreen").hidden)try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.webkitRequestFullscreen()}catch{de("fullscreen").hidden=!0,Gn("Full screen is unavailable in this window")}}function _c(){if(Wt.open)return;R.pending=!1,$e.volume(!1);const i=de("movie");i.getAttribute("src")||(i.src=Ci("APEX.mp4")),Wt.showModal(),i.currentTime=0,i.play().catch(()=>{})}function Ss(){de("movie").pause(),Wt.close(),$e.volume(!0),Rn=performance.now()}function Bt(i,e){de(i).addEventListener("click",t=>{t.detail>0&&t.currentTarget.blur(),e(t)})}Bt("start",Ii);Bt("trailer",_c);Bt("filmClose",Ss);Bt("previous",()=>Ja(-1));Bt("next",()=>Ja(1));Bt("sound",Ms);Bt("fullscreen",bc);Bt("camera",()=>$a((R.view+1)%qa.length));Bt("pause",vs);Bt("exit",Qa);Bt("again",Ii);Bt("resume",_s);Bt("takePhoto",Za);Bt("replayPhoto",Za);Bt("replayToggle",()=>{R.replayTime>=R.race.time-.005&&(R.replayTime=0),zi(R.frozen)});Bt("rate",()=>{R.rate=R.rate===1?.5:R.rate===.5?.25:1,bt("rate",R.rate+"×")});de("timeline").oninput=i=>{R.replayTime=Math.min(R.race.time,Number(i.target.value)),sn=!0,R.scrubbing||(R.scrubbing=!0,$e.volume(!1))};function ys(){R.scrubbing&&(fn(),R.scrubbing=!1,sn=!0,$e.volume(!R.frozen&&!R.paused&&!document.hidden))}de("timeline").onchange=ys;de("timeline").onpointercancel=ys;de("timeline").onblur=ys;de("viewSelect").onchange=i=>$a(i.target.value);de("quality").onchange=i=>{R.quality=i.target.value,ms("graphics",R.quality),Vn()};de("mix").onchange=i=>{const e=i.target.value;e!=="off"&&($e.setMix(e),ms("mix",e)),$e.on!==(e!=="off")&&Ms()};document.querySelector(".brand").onclick=i=>{i.preventDefault(),R.mode!=="home"?Qa():R.shot&&Ja(-R.shot)};Wt.oncancel=i=>{i.preventDefault(),Ss()};_t.oncancel=i=>{i.preventDefault(),_t.classList.contains("complete")?Qa():_s()};function vc(){const i=!!(document.fullscreenElement||document.webkitFullscreenElement);de("fullscreen").setAttribute("aria-label",i?"Exit full screen":"Enter full screen"),de("fullscreen").title=i?"Exit full screen (F)":"Enter full screen (F)",de("fullscreen").querySelector("use").setAttribute("href",i?"#reduce":"#full")}document.addEventListener("fullscreenchange",vc);document.addEventListener("webkitfullscreenchange",vc);!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(de("fullscreen").hidden=!0);addEventListener("keydown",i=>{if(i.metaKey||i.altKey||i.ctrlKey||Wt.open)return;if(en.active){en.key(i);return}const e=i.code;if(!_t.open&&R.mode!=="home"&&e==="KeyH"){if(i.preventDefault(),i.repeat)return;Nt.classList.contains("clean")?fn():(gs(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur());return}if(e==="Tab"?fn():dc(),e==="KeyV"&&!i.repeat&&R.mode!=="home"){i.preventDefault(),Za();return}if(_t.open){!i.repeat&&e==="KeyP"&&!R.race.finished&&_s();return}R.mode==="race"&&R.race.finished&&!["KeyP","Escape","KeyM","KeyF"].includes(e)||R.mode==="replay"&&i.target===de("timeline")&&e.startsWith("Arrow")||i.target instanceof HTMLButtonElement&&["Space","Enter"].includes(e)&&i.target.matches(":focus-visible")&&i.target.getClientRects().length||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&i.preventDefault(),!i.repeat&&(Ya.add(e),e==="KeyM"&&Ms(),e==="KeyF"&&bc(),R.mode==="home"?((e==="ArrowLeft"||e==="ArrowRight")&&Ja(e==="ArrowRight"?1:-1),(e==="Enter"||e==="Space")&&Ii()):(e==="KeyC"&&$a((R.view+1)%qa.length),(e==="KeyP"||e==="Escape")&&(i.preventDefault(),vs()),e==="Space"&&R.mode==="replay"&&de("replayToggle").click())))});addEventListener("keyup",i=>Ya.delete(i.code));for(const i of document.querySelectorAll("[data-key]"))i.addEventListener("pointerdown",e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),Ga.set(e.pointerId,i.dataset.key),i.classList.add("down")}),i.addEventListener("lostpointercapture",e=>{Ga.delete(e.pointerId),i.classList.remove("down")}),i.oncontextmenu=e=>e.preventDefault();kn.addEventListener("pointerdown",i=>{en.active||i.button!==0||R.mode==="home"||(kn.setPointerCapture(i.pointerId),On={id:i.pointerId,x:i.clientX,y:i.clientY},Ot.yaw=0,Ot.pitch=.26)});kn.addEventListener("lostpointercapture",()=>{Ot.active=!1,On=null,sn=!0});addEventListener("pointermove",i=>{if(R.pointerX=i.clientX*2/innerWidth-1,R.pointerY=i.clientY*2/innerHeight-1,en.active||!On||i.pointerId!==On.id)return;const e=(i.clientX-On.x)/innerWidth,t=(i.clientY-On.y)/innerHeight;Math.abs(e)+Math.abs(t)>.012&&(Ot.active=!0),sn=!0,Ot.yaw=-e*6.28,Ot.pitch=Te(.26+t*1.32,.017,1.12)});kn.addEventListener("wheel",i=>{Ot.active&&(Ot.radius=Te(Ot.radius+i.deltaY*.011,4.31,8.1),sn=!0)});addEventListener("resize",()=>{cancelAnimationFrame(Io),Io=requestAnimationFrame(()=>Vn())});addEventListener("blur",()=>ki());document.addEventListener("visibilitychange",()=>{Rn=performance.now(),document.hidden?($e.volume(!1),Wt.open&&de("movie").pause(),R.mode==="race"&&!R.paused&&!R.race.finished&&vs(),R.mode==="replay"&&zi(!1)):!R.paused&&!Wt.open&&$e.volume(R.mode!=="replay"||!R.frozen)});function om(){R.pending&&(de("start").firstChild.textContent="Loading… ")}function cm(i){i.preventDefault(),R.ready=!1;for(const e of[st.hdr,st.reflection,st.bloomX,st.bloomY])e.dispose();en.active&&en.leave(),R.mode==="race"&&R.race&&sa(R.race.finished),R.mode==="replay"&&zi(!1),$e.volume(!1),Nt.classList.add("boot");for(const e of["resume","again","takePhoto"])de(e).disabled=!0}function lm(){R.ready=!0;for(const i of["resume","again","takePhoto"])de(i).disabled=!1;Nt.classList.remove("boot"),de("start").firstChild.textContent="Start race",Vn(),Rn=performance.now(),R.pending?Ii():R.mode==="home"&&!Wt.open&&!document.hidden&&$e.volume(!0)}Nt.classList.add("boot");try{await st.init(kn,fs),kn.addEventListener("webglcontextlost",cm),kn.addEventListener("webglcontextrestored",lm),R.ready=!0,Vn(),ea&&(window.apex=st),ea&&(window.lab={state:R,engine:st,photo:en,openPhoto:Za,Race:lc,drawRace:si,drawFinish:Xa,finishDuration:Fi,raceFrame:gc,display:xs,loop:ts,start:Ii,home:Qa,menu:sa,setMode:Ka,camera:$a,frame:Pt,sound:$e}),Nt.classList.remove("boot"),de("start").firstChild.textContent="Start race",R.pending&&Ii(),Rn=performance.now(),ea||requestAnimationFrame(ts)}catch(i){console.error(i),R.ready=!1,Nt.classList.remove("boot"),Nt.classList.add("unavailable"),de("fallback").hidden=!1,de("start").style.display="none",document.querySelector(".shots").style.display="none",de("trailer").classList.add("primary")}
