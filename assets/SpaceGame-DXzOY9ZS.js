const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Championship-DFozVRxB.js","assets/index-BToXFTET.js","assets/index-DF6dX57b.css","assets/Championship-DY6mx0zh.css"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,t as a}from"./index-BToXFTET.js";var o=r(t(),1),s=1e3,c=1001,l=1002,u=1003,d=1004,f=1005,p=1006,m=1007,h=1008,g=1009,_=1010,v=1011,y=1012,b=1013,x=1014,S=1015,C=1016,w=1017,T=1018,E=1020,D=35902,O=35899,k=1021,A=1022,j=1023,M=1026,N=1027,P=1028,F=1029,I=1030,ee=1031,te=1033,ne=33776,re=33777,ie=33778,ae=33779,oe=35840,L=35841,R=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,De=37820,Oe=37821,ke=36492,Ae=36494,z=36495,je=36283,Me=36284,Ne=36285,B=36286,Pe=2300,V=2301,H=2302,Fe=2303,Ie=2400,Le=2401,Re=2402,ze=3200,Be=`srgb`,Ve=`srgb-linear`,He=`linear`,Ue=`srgb`,We=7680,Ge=35044,Ke=35048,qe=2e3;function Je(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ye(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ze(){let e=Xe(`canvas`);return e.style.display=`block`,e}var Qe={};function $e(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tt(...e){let t=e.join(` `);t in Qe||(Qe[t]=!0,U(...e))}function nt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},it=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},at=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(at[e&255]+at[e>>8&255]+at[e>>16&255]+at[e>>24&255]+`-`+at[t&255]+at[t>>8&255]+`-`+at[t>>16&15|64]+at[t>>24&255]+`-`+at[n&63|128]+at[n>>8&255]+`-`+at[n>>16&255]+at[n>>24&255]+at[r&255]+at[r>>8&255]+at[r>>16&255]+at[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n){return(1-n)*e+n*t}function dt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ft(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pt(e,t){if(t.constructor===Float32Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mt(e,t){if(t.constructor===Float32Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_t.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_t.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gt.copy(this).projectOnVector(e),this.sub(gt)}reflect(e){return this.sub(gt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gt=new q,_t=new ht,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vt.makeScale(e,t)),this}rotate(e){return tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vt.makeRotation(-e)),this}translate(e,t){return tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vt=new J,yt=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bt=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xt(){let e={enabled:!0,workingColorSpace:Ve,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wt(e.r),e.g=wt(e.g),e.b=wt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?He:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ve]:{primaries:t,whitePoint:r,transfer:He,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var St=xt();function Ct(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tt,Et=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tt===void 0&&(Tt=Xe(`canvas`)),Tt.width=e.width,Tt.height=e.height;let t=Tt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Xe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ct(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ct(t[e]/255)*255):t[e]=Ct(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Dt=0,Ot=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(kt(r[t].image)):e.push(kt(r[t]))}else e=kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Et.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var At=0,jt=new q,Mt=class e extends it{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=c,i=c,a=p,o=h,s=j,l=g,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:At++}),this.uuid=ct(),this.name=``,this.source=new Ot(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jt).x}get height(){return this.source.getSize(jt).y}get depth(){return this.source.getSize(jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case s:e.x-=Math.floor(e.x);break;case c:e.x=e.x<0?0:1;break;case l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case s:e.y-=Math.floor(e.y);break;case c:e.y=e.y<0?0:1;break;case l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null,Mt.DEFAULT_MAPPING=300,Mt.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pt=class extends it{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:p,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Mt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:p,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ot(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ft=class extends Pt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},It=class extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lt=class extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Rt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/zt.setFromMatrixColumn(e,0).length(),i=1/zt.setFromMatrixColumn(e,1).length(),a=1/zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vt,e,Ht)}lookAt(e,t,n){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Ut.crossVectors(n,Gt),Ut.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Ut.crossVectors(n,Gt)),Ut.normalize(),Wt.crossVectors(Gt,Ut),r[0]=Ut.x,r[4]=Wt.x,r[8]=Gt.x,r[1]=Ut.y,r[5]=Wt.y,r[9]=Gt.y,r[2]=Ut.z,r[6]=Wt.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=zt.set(r[0],r[1],r[2]).length(),o=zt.set(r[4],r[5],r[6]).length(),s=zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Bt.copy(this);let c=1/a,l=1/o,u=1/s;return Bt.elements[0]*=c,Bt.elements[1]*=c,Bt.elements[2]*=c,Bt.elements[4]*=l,Bt.elements[5]*=l,Bt.elements[6]*=l,Bt.elements[8]*=u,Bt.elements[9]*=u,Bt.elements[10]*=u,t.setFromRotationMatrix(Bt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zt=new q,Bt=new Rt,Vt=new q(0,0,0),Ht=new q(1,1,1),Ut=new q,Wt=new q,Gt=new q,Kt=new Rt,qt=new ht,Jt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qt.setFromEuler(this),this.setFromQuaternion(qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER=`XYZ`;var Yt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Xt=0,Zt=new q,Qt=new ht,$t=new Rt,en=new q,tn=new q,nn=new q,rn=new ht,an=new q(1,0,0),on=new q(0,1,0),sn=new q(0,0,1),cn={type:`added`},ln={type:`removed`},un={type:`childadded`,child:null},dn={type:`childremoved`,child:null},fn=class e extends it{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new Jt,r=new ht,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new J}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qt.setFromAxisAngle(e,t),this.quaternion.multiply(Qt),this}rotateOnWorldAxis(e,t){return Qt.setFromAxisAngle(e,t),this.quaternion.premultiply(Qt),this}rotateX(e){return this.rotateOnAxis(an,e)}rotateY(e){return this.rotateOnAxis(on,e)}rotateZ(e){return this.rotateOnAxis(sn,e)}translateOnAxis(e,t){return Zt.copy(e).applyQuaternion(this.quaternion),this.position.add(Zt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(an,e)}translateY(e){return this.translateOnAxis(on,e)}translateZ(e){return this.translateOnAxis(sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?en.copy(e):en.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(tn,en,this.up):$t.lookAt(en,tn,this.up),this.quaternion.setFromRotationMatrix($t),r&&($t.extractRotation(r.matrixWorld),Qt.setFromRotationMatrix($t),this.quaternion.premultiply(Qt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tn,e,nn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tn,rn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fn.DEFAULT_UP=new q(0,1,0),fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mn={type:`move`},hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_n={h:0,s:0,l:0},vn={h:0,s:0,l:0};function yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=St.workingColorSpace){if(e=lt(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yn(i,r,e+1/3),this.g=yn(i,r,e),this.b=yn(i,r,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=gn[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}copyLinearToSRGB(e){return this.r=wt(e.r),this.g=wt(e.g),this.b=wt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return St.workingToColorSpace(bn.copy(this),e),Math.round(G(bn.r*255,0,255))*65536+Math.round(G(bn.g*255,0,255))*256+Math.round(G(bn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,i=bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Be){St.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(vn);let n=ut(_n.h,vn.h,t),r=ut(_n.s,vn.s,t),i=ut(_n.l,vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Y;Y.NAMES=gn;var xn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sn=class extends fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new q,wn=new q,Tn=new q,En=new q,Dn=new q,On=new q,kn=new q,An=new q,jn=new q,Mn=new q,Nn=new Nt,Pn=new Nt,Fn=new Nt,In=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Cn.subVectors(r,t),wn.subVectors(n,t),Tn.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(wn),s=Cn.dot(Tn),c=wn.dot(wn),l=wn.dot(Tn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,En)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,En.x),s.addScaledVector(a,En.y),s.addScaledVector(o,En.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Nn.setScalar(0),Pn.setScalar(0),Fn.setScalar(0),Nn.fromBufferAttribute(e,t),Pn.fromBufferAttribute(e,n),Fn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nn,i.x),a.addScaledVector(Pn,i.y),a.addScaledVector(Fn,i.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),wn.subVectors(e,t),Cn.cross(wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Cn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Dn.subVectors(r,n),On.subVectors(i,n),An.subVectors(e,n);let s=Dn.dot(An),c=On.dot(An);if(s<=0&&c<=0)return t.copy(n);jn.subVectors(e,r);let l=Dn.dot(jn),u=On.dot(jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Dn,a);Mn.subVectors(e,i);let f=Dn.dot(Mn),p=On.dot(Mn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(On,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Dn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,zn):zn.fromBufferAttribute(r,t),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Bn.copy(e.boundingBox)),Bn.applyMatrix4(e.matrixWorld),this.union(Bn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Jn.subVectors(this.max,qn),Vn.subVectors(e.a,qn),Hn.subVectors(e.b,qn),Un.subVectors(e.c,qn),Wn.subVectors(Hn,Vn),Gn.subVectors(Un,Hn),Kn.subVectors(Vn,Un);let t=[0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,0,-Kn.z,Kn.y,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,Kn.z,0,-Kn.x,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0,-Kn.y,Kn.x,0];return!Zn(t,Vn,Hn,Un,Jn)||(t=[1,0,0,0,1,0,0,0,1],!Zn(t,Vn,Hn,Un,Jn))?!1:(Yn.crossVectors(Wn,Gn),t=[Yn.x,Yn.y,Yn.z],Zn(t,Vn,Hn,Un,Jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new q,new q,new q,new q,new q,new q,new q,new q],zn=new q,Bn=new Ln,Vn=new q,Hn=new q,Un=new q,Wn=new q,Gn=new q,Kn=new q,qn=new q,Jn=new q,Yn=new q,Xn=new q;function Zn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Xn.fromArray(e,a);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),s=t.dot(Xn),c=n.dot(Xn),l=r.dot(Xn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Qn=new q,$n=new K,er=0,tr=class extends it{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ge,this.updateRanges=[],this.gpuType=S,this.version=0,this._normalizationScale=e===void 0?void 0:ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.array):Math.round(e*t)}},nr=class extends tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ir=class extends tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ar=new Ln,or=new q,sr=new q,cr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ar.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(or,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(sr)),this.expandByPoint(or.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lr=0,ur=new Rt,dr=new fn,fr=new q,pr=new Ln,mr=new Ln,hr=new q,gr=class e extends it{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Je(e)?rr:nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ur.makeRotationFromQuaternion(e),this.applyMatrix4(ur),this}rotateX(e){return ur.makeRotationX(e),this.applyMatrix4(ur),this}rotateY(e){return ur.makeRotationY(e),this.applyMatrix4(ur),this}rotateZ(e){return ur.makeRotationZ(e),this.applyMatrix4(ur),this}translate(e,t,n){return ur.makeTranslation(e,t,n),this.applyMatrix4(ur),this}scale(e,t,n){return ur.makeScale(e,t,n),this.applyMatrix4(ur),this}lookAt(e){return dr.lookAt(e),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ir(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,pr.min),this.boundingBox.expandByPoint(hr),hr.addVectors(this.boundingBox.max,pr.max),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(pr.min),this.boundingBox.expandByPoint(pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(pr.min,mr.min),pr.expandByPoint(hr),hr.addVectors(pr.max,mr.max),pr.expandByPoint(hr)):(pr.expandByPoint(mr.min),pr.expandByPoint(mr.max))}pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hr.fromBufferAttribute(a,t),o&&(fr.fromBufferAttribute(e,t),hr.add(fr)),r=Math.max(r,n.distanceToSquared(hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hr.fromBufferAttribute(e,t),hr.normalize(),e.setXYZ(t,hr.x,hr.y,hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tr(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ge,this.updateRanges=[],this.version=0,this.uuid=ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ct()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yr=new q,br=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ft(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){$e(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$e(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.data.array):Math.round(e*t)}},xr=new q,Sr=new q,Cr=new J,wr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends it{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=We,this.stencilZFail=We,this.stencilZPass=We,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Er{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,kr=new q,Ar=new q,jr=new q,Mr=new K,Nr=new K,Pr=new Rt,Fr=new q,Ir=new q,Lr=new q,Rr=new K,zr=new K,Br=new K,Vr=class extends fn{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type=`Sprite`,Or===void 0){Or=new gr;let e=new _r(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute(`position`,new br(e,3,0,!1)),Or.setAttribute(`uv`,new br(e,2,3,!1))}this.geometry=Or,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ar.setFromMatrixScale(this.matrixWorld),Pr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Hr(Fr.set(-.5,-.5,0),jr,a,Ar,r,i),Hr(Ir.set(.5,-.5,0),jr,a,Ar,r,i),Hr(Lr.set(.5,.5,0),jr,a,Ar,r,i),Rr.set(0,0),zr.set(1,0),Br.set(1,1);let o=e.ray.intersectTriangle(Fr,Ir,Lr,!1,kr);if(o===null&&(Hr(Ir.set(-.5,.5,0),jr,a,Ar,r,i),zr.set(0,1),o=e.ray.intersectTriangle(Fr,Lr,Ir,!1,kr),o===null))return;let s=e.ray.origin.distanceTo(kr);s<e.near||s>e.far||t.push({distance:s,point:kr.clone(),uv:In.getInterpolation(kr,Fr,Ir,Lr,Rr,zr,Br,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hr(e,t,n,r,i,a){Mr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Nr.copy(Mr):(Nr.x=a*Mr.x-i*Mr.y,Nr.y=i*Mr.x+a*Mr.y),e.copy(t),e.x+=Nr.x,e.y+=Nr.y,e.applyMatrix4(Pr)}var Ur=new q,Wr=new q,Gr=new q,Kr=new q,qr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,L=ee*ae-te*ie,R=ne*te-re*ee;if(r){if(oe<0||L<0||R<0)return null}else if((oe<0||L<0||R<0)&&(oe>0||L>0||R>0))return null;let se=oe+L+R;if(se===0)return null;let ce=I*(oe*D+L*A+R*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new Rt,Xr=new qr,Zr=new cr,Qr=new q,$r=new q,ei=new q,ti=new q,ni=new q,ri=new q,ii=new q,ai=new q,oi=class extends fn{constructor(e=new gr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ni.fromBufferAttribute(s,e),a?ri.addScaledVector(ni,r):ri.addScaledVector(ni.sub(t),r))}t.add(ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2)||(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ai.copy(s),ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ai);return l<n.near||l>n.far?null:{distance:l,point:ai.clone(),object:e}}function ci(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$r),e.getVertexPosition(c,ei),e.getVertexPosition(l,ti);let u=si(e,t,n,r,$r,ei,ti,ii);if(u){let e=new q;In.getBarycoord(ii,$r,ei,ti,e),i&&(u.uv=In.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=In.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=In.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};In.getNormal($r,ei,ti,t.normal),u.face=t,u.barycoord=e}return u}var li=class extends Mt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=u,l=u,d,f){super(null,a,o,s,c,l,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ui=class extends tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},di=new Rt,fi=new Rt,pi=[],mi=new Ln,hi=new Rt,gi=new oi,_i=new cr,vi=class extends oi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),mi.copy(e.boundingBox).applyMatrix4(di),this.boundingBox.union(mi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),_i.copy(e.boundingSphere).applyMatrix4(di),this.boundingSphere.union(_i)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gi.geometry=this.geometry,gi.material=this.material,gi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_i.copy(this.boundingSphere),_i.applyMatrix4(n),e.ray.intersectsSphere(_i)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,di),fi.multiplyMatrices(n,di),gi.matrixWorld=fi,gi.raycast(e,pi);for(let e=0,n=pi.length;e<n;e++){let n=pi[e];n.instanceId=i,n.object=this,t.push(n)}pi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(r*this.count),r,this.count,P,S));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yi=new cr,bi=new K(.5,.5),xi=new q,Si=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476+bi.distanceTo(e.center),yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xi.x=r.normal.x>0?e.max.x:e.min.x,xi.y=r.normal.y>0?e.max.y:e.min.y,xi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new Rt,wi=class e{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ci.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Si),n[e].setFromProjectionMatrix(Ci,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Si),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ti=class extends Er{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ei=new Rt,Di=new qr,Oi=new cr,ki=new q,Ai=class extends fn{constructor(e=new gr,t=new Ti){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere),Oi.applyMatrix4(r),Oi.radius+=i,e.ray.intersectsSphere(Oi)===!1)return;Ei.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ei);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ki.fromBufferAttribute(l,n),ji(ki,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ki.fromBufferAttribute(l,a),ji(ki,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ji(e,t,n,r,i,a,o){let s=Di.distanceSqToPoint(e);if(s<n){let n=new q;Di.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends Mt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends Mt{constructor(e,t,n=x,r,i,a,o=u,s=u,c,l=M,d=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ot(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pi=class extends Ni{constructor(e,t=x,n=301,r,i,a=u,o=u,s,c=M){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fi=class extends Mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class e extends gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class e extends gr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ir(a,3)),this.setAttribute(`normal`,new ir(o,3)),this.setAttribute(`uv`,new ir(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ri=class e extends gr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ir(u,3)),this.setAttribute(`normal`,new ir(d,3)),this.setAttribute(`uv`,new ir(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class e extends Ri{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class e extends gr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ir(i,3)),this.setAttribute(`normal`,new ir(i.slice(),3)),this.setAttribute(`uv`,new ir(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Vi=class e extends Bi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Hi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new Rt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(G(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(G(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ui=class extends Hi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wi=class extends Ui{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Gi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ki=new q,qi=new q,Ji=new Gi,Yi=new Gi,Xi=new Gi,Zi=class extends Hi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(qi.subVectors(r[0],r[1]).add(r[0]),c=qi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ki.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ki),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ji.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Yi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Xi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ji.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Yi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Xi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ji.calc(s),Yi.calc(s),Xi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function $i(e,t){let n=1-e;return n*n*t}function ea(e,t){return 2*(1-e)*e*t}function ta(e,t){return e*e*t}function na(e,t,n,r){return $i(e,t)+ea(e,n)+ta(e,r)}function ra(e,t){let n=1-e;return n*n*n*t}function ia(e,t){let n=1-e;return 3*n*n*e*t}function aa(e,t){return 3*(1-e)*e*e*t}function oa(e,t){return e*e*e*t}function sa(e,t,n,r,i){return ra(e,t)+ia(e,n)+aa(e,r)+oa(e,i)}var ca=class extends Hi{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,r.x,i.x,a.x,o.x),sa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Hi{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,r.x,i.x,a.x,o.x),sa(e,r.y,i.y,a.y,o.y),sa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Hi{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Hi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Hi{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(na(e,r.x,i.x,a.x),na(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Hi{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(na(e,r.x,i.x,a.x),na(e,r.y,i.y,a.y),na(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Qi(o,s.x,c.x,l.x,u.x),Qi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:Wi,CatmullRomCurve3:Zi,CubicBezierCurve:ca,CubicBezierCurve3:la,EllipseCurve:Ui,LineCurve:ua,LineCurve3:da,QuadraticBezierCurve:fa,QuadraticBezierCurve3:pa,SplineCurve:ma}),ga=class extends Hi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ha[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_a=class extends ga{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fa(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ca(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ma([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ui(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},va=class extends _a{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _a().fromJSON(n))}return this}};function ya(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ba(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Da(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sa(a,o,n,s,c,l,0),o}function ba(e,t,n,r,i){let a;if(i===Za(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ja(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ja(i/r|0,e[i],e[i+1],a);return a&&Ba(a,a.next)&&(Ya(a),a=a.next),a}function xa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ba(n,n.next)||za(n.prev,n,n.next)===0)){if(Ya(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Sa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ma(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wa(e,r,i,a):Ca(e))t.push(c.i,e.i,l.i),Ya(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ta(xa(e),t),Sa(e,t,n,r,i,a,2)):o===2&&Ea(e,t,n,r,i,a):Sa(xa(e),t,n,r,i,a,1);break}}}function Ca(e){let t=e.prev,n=e,r=e.next;if(za(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&La(i,s,a,c,o,l,m.x,m.y)&&za(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(za(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Pa(p,m,t,n,r),v=Pa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&La(s,u,c,d,l,f,y.x,y.y)&&za(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&La(s,u,c,d,l,f,b.x,b.y)&&za(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&La(s,u,c,d,l,f,y.x,y.y)&&za(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&La(s,u,c,d,l,f,b.x,b.y)&&za(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ta(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ba(r,i)&&Va(r,n,n.next,i)&&Ga(r,i)&&Ga(i,r)&&(t.push(r.i,n.i,i.i),Ya(n),Ya(n.next),n=e=i),n=n.next}while(n!==e);return xa(n)}function Ea(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ra(o,e)){let s=qa(o,e);o=xa(o,o.next),s=xa(s,s.next),Sa(o,t,n,r,i,a,0),Sa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Da(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ba(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Fa(o))}i.sort(Oa);for(let e=0;e<i.length;e++)n=ka(i[e],n);return n}function Oa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ka(e,t){let n=Aa(e,t);if(!n)return t;let r=qa(n,e);return xa(r,r.next),xa(n,n.next)}function Aa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ba(e,n))return n;do{if(Ba(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ia(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ga(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ja(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ja(e,t){return za(e.prev,e,t.prev)<0&&za(t.next,e,e.next)<0}function Ma(e,t,n,r){let i=e;do i.z===0&&(i.z=Pa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Na(i)}function Na(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Pa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Fa(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ia(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function La(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ia(e,t,n,r,i,a,o,s)}function Ra(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Wa(e,t)&&(Ga(e,t)&&Ga(t,e)&&Ka(e,t)&&(za(e.prev,e,t.prev)||za(e,t.prev,t))||Ba(e,t)&&za(e.prev,e,e.next)>0&&za(t.prev,t,t.next)>0)}function za(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ba(e,t){return e.x===t.x&&e.y===t.y}function Va(e,t,n,r){let i=Ua(za(e,t,n)),a=Ua(za(e,t,r)),o=Ua(za(n,r,e)),s=Ua(za(n,r,t));return!!(i!==a&&o!==s||i===0&&Ha(e,n,t)||a===0&&Ha(e,r,t)||o===0&&Ha(n,e,r)||s===0&&Ha(n,t,r))}function Ha(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ua(e){return e>0?1:e<0?-1:0}function Wa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Va(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ga(e,t){return za(e.prev,e,e.next)<0?za(e,t,e.next)>=0&&za(e,e.prev,t)>=0:za(e,t,e.prev)<0||za(e,e.next,t)<0}function Ka(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function qa(e,t){let n=Xa(e.i,e.x,e.y),r=Xa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ja(e,t,n,r){let i=Xa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ya(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Xa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Za(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Qa=class{static triangulate(e,t,n=2){return ya(e,t,n)}},$a=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];eo(e),to(n,e);let a=e.length;t.forEach(eo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,to(n,t[e]);let o=Qa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function eo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function to(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var no=class e extends gr{constructor(e=new va([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ir(r,3)),this.setAttribute(`uv`,new ir(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ro:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!$a.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];$a.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=$a.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=$a.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}te(),ne();function te(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ae(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ne(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);R(o[0]),R(o[1]),R(o[2])}function oe(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);R(s[0]),R(s[1]),R(s[3]),R(s[1]),R(s[2]),R(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function R(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return io(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ha[i.type]().fromJSON(i)),new e(r,t.options)}},ro={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function io(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ao=class e extends Bi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},oo=class e extends Bi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},so=class e extends gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},co=class e extends gr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new q,p=new K;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ir(s,3)),this.setAttribute(`normal`,new ir(c,3)),this.setAttribute(`uv`,new ir(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},lo=class e extends gr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},uo=class e extends Bi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fo=class e extends gr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function po(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ho(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ho(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mo(e){let t={};for(let n=0;n<e.length;n++){let r=po(e[n]);for(let e in r)t[e]=r[e]}return t}function ho(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function go(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _o(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:St.workingColorSpace}var vo={clone:po,merge:mo},yo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xo=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yo,this.fragmentShader=bo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=go(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Nt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},So=class extends xo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Co=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends Co{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return G(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},To=class extends Er{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ko(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ao=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},jo=class extends Ao{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case Re:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case Re:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Mo=class extends Ao{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},No=class extends Ao{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Po=class extends Ao{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Lo(n,t,g,y,r);i[p]=Fo(x,o,_,b,m)}return i}};function Fo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Io(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Lo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Fo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Io(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ro=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ko(e.settings)&&(n.settings={inTangents:Oo(e.settings.inTangents,Array),outTangents:Oo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case V:t=this.InterpolantFactoryMethodLinear;break;case H:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return V;case this.InterpolantFactoryMethodSmooth:return H;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ko(this.settings)&&(zo(this.settings.inTangents,e),zo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ko(this.settings)&&(Bo(this.settings.inTangents,e),Bo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ye(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===H,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ko(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function zo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Bo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ro.prototype.ValueTypeName=``,Ro.prototype.TimeBufferType=Float32Array,Ro.prototype.ValueBufferType=Float32Array,Ro.prototype.DefaultInterpolation=V;var Vo=class extends Ro{constructor(e,t,n){super(e,t,n)}};Vo.prototype.ValueTypeName=`bool`,Vo.prototype.ValueBufferType=Array,Vo.prototype.DefaultInterpolation=Pe,Vo.prototype.InterpolantFactoryMethodLinear=void 0,Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}};Ho.prototype.ValueTypeName=`color`;var Uo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}};Uo.prototype.ValueTypeName=`number`;var Wo=class extends Ao{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},Go=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName=`quaternion`,Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Ro{constructor(e,t,n){super(e,t,n)}};Ko.prototype.ValueTypeName=`string`,Ko.prototype.ValueBufferType=Array,Ko.prototype.DefaultInterpolation=Pe,Ko.prototype.InterpolantFactoryMethodLinear=void 0,Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName=`vector`;var Jo=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xo=new Rt,Zo=new q,Qo=new q,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=g,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},es=new q,ts=new ht,ns=new q,rs=class extends fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(es,ts,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(es,ts,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new q,as=new K,os=new K,ss=class extends rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,as,os),t.subVectors(os,as)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=class extends $o{constructor(){super(new ss(90,1,.5,500)),this.isPointLightShadow=!0}},ls=class extends Jo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends rs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ds=class extends $o{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new ds}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ps=-90,ms=1,hs=class extends fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ss(ps,ms,e,t);r.layers=this.layers,this.add(r);let i=new ss(ps,ms,e,t);i.layers=this.layers,this.add(i);let a=new ss(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new ss(ps,ms,e,t);o.layers=this.layers,this.add(o);let s=new ss(ps,ms,e,t);s.layers=this.layers,this.add(s);let c=new ss(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gs=class extends ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_s=`\\[\\]\\.:\\/`,vs=RegExp(`[\\[\\]\\.:\\/]`,`g`),ys=`[^\\[\\]\\.:\\/]`,bs=`[^`+_s.replace(`\\.`,``)+`]`,xs=`((?:WC+[\\/:])*)`.replace(`WC`,ys),Ss=`(WCOD+)?`.replace(`WCOD`,bs),Cs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ys),ws=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ys),Ts=RegExp(`^`+xs+Ss+Cs+ws+`$`),Es=[`material`,`materials`,`bones`,`map`],Ds=class{constructor(e,t,n){let r=n||Os.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Os=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vs,``)}static parseTrackName(e){let t=Ts.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Es.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Os.Composite=Ds,Os.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Os.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Os.prototype.GetterByBindingType=[Os.prototype._getValue_direct,Os.prototype._getValue_array,Os.prototype._getValue_arrayElement,Os.prototype._getValue_toArray],Os.prototype.SetterByBindingTypeAndVersioning=[[Os.prototype._setValue_direct,Os.prototype._setValue_direct_setNeedsUpdate,Os.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_array,Os.prototype._setValue_array_setNeedsUpdate,Os.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_arrayElement,Os.prototype._setValue_arrayElement_setNeedsUpdate,Os.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_fromArray,Os.prototype._setValue_fromArray_setNeedsUpdate,Os.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ks(e,t,n,r){let i=As(r);switch(n){case k:return e*t;case P:case F:return e*t/i.components*i.byteLength;case I:case ee:return e*t*2/i.components*i.byteLength;case A:return e*t*3/i.components*i.byteLength;case j:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case se:return Math.max(e,16)*Math.max(t,8)/4;case oe:case R:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ke:case Ae:case z:return Math.ceil(e/4)*Math.ceil(t/4)*16;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ne:case B:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function As(e){switch(e){case g:case _:return{byteLength:1,components:1};case y:case v:case C:return{byteLength:2,components:1};case w:case T:return{byteLength:2,components:4};case x:case b:case S:return{byteLength:4,components:1};case D:case O:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function js(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ms(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},Ns={basic:{uniforms:mo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:mo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:mo([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:mo([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:mo([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:mo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:mo([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:mo([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:mo([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:mo([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:mo([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:mo([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:mo([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Ns.physical={uniforms:mo([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Ps={r:0,b:0,g:0},Fs=new Rt,Is=new J;Is.set(-1,0,0,0,1,0,0,0,1);function Ls(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new oi(new Ii(1,1,1),new xo({name:`BackgroundCubeMaterial`,uniforms:po(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Is),l.material.toneMapped=St.getTransfer(i.colorSpace)!==Ue,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oi(new so(2,2),new xo({name:`BackgroundMaterial`,uniforms:po(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=St.getTransfer(i.colorSpace)!==Ue,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ps,_o(e)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Rs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function zs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Bs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Vs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Hs=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),i=new xo({name:`CubemapFromEquirect`,uniforms:po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=p),new hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Us=256,Ws=3,Gs=20,Ks=256,qs=16,Js=3,Ys=new q,Xs=new Y,Zs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new oi(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ys}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Xs));let h=new hs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Us,dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Us:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qs(e,!1,!1),n=Math.log2(e)-Ws;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ec(),this._integrationMaterial=tc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/qs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Js)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ks*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Qs(e,t,n){return new Hs(e,{minFilter:h,generateMipmaps:t,type:C,colorSpace:Ve,depthBuffer:n})}function $s(e,t,n){return new xo({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ec(){return $s(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ks}u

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
	`)}function tc(){return $s(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qs}},`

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
	`)}function nc(){return $s(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gs}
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
	`)}function rc(){return $s(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ic(){return $s(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ac(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Hs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Zs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Zs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function oc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?rr:nr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function cc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function uc(e,t,n){let r=new WeakMap,i=new Nt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new It(h,p,m,u);g.type=S,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function dc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var fc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pc(e,t,n,r,i,a){let o=new Ft(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gr;u.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ir([0,2,0,0,2,0],2));let d=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oi(u,d),p=new us(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ft(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}),c=new Ft(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ni(t,n),a===!0&&(l.format=N,l.type=E)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},St.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var mc=new Mt,hc=new Ni(1,1),gc=new Pi(1),_c=new It,vc=new Lt,yc=new Mi,bc=[],xc=[],Sc=new Float32Array(16),Cc=new Float32Array(9),wc=new Float32Array(4);function Tc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bc[i];if(a===void 0&&(a=new Float32Array(i),bc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ec(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Dc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Oc(e,t){let n=xc[t];n===void 0&&(n=new Int32Array(t),xc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2fv(this.addr,t),Dc(n,t)}}function jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ec(n,t))return;e.uniform3fv(this.addr,t),Dc(n,t)}}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4fv(this.addr,t),Dc(n,t)}}function Nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;wc.set(r),e.uniformMatrix2fv(this.addr,!1,wc),Dc(n,r)}}function Pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;Cc.set(r),e.uniformMatrix3fv(this.addr,!1,Cc),Dc(n,r)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;Sc.set(r),e.uniformMatrix4fv(this.addr,!1,Sc),Dc(n,r)}}function Ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2iv(this.addr,t),Dc(n,t)}}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ec(n,t))return;e.uniform3iv(this.addr,t),Dc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4iv(this.addr,t),Dc(n,t)}}function Bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2uiv(this.addr,t),Dc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ec(n,t))return;e.uniform3uiv(this.addr,t),Dc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4uiv(this.addr,t),Dc(n,t)}}function Wc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Wc(hc):mc,n.setTexture2D(t||a,i)}function Kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vc,i)}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Wc(gc):yc,n.setTextureCube(t||a,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_c,i)}function Yc(e){switch(e){case 5126:return kc;case 35664:return Ac;case 35665:return jc;case 35666:return Mc;case 35674:return Nc;case 35675:return Pc;case 35676:return Fc;case 5124:case 35670:return Ic;case 35667:case 35671:return Lc;case 35668:case 35672:return Rc;case 35669:case 35673:return zc;case 5125:return Bc;case 36294:return Vc;case 36295:return Hc;case 36296:return Uc;case 35678:case 36198:case 36298:case 36306:case 35682:return Gc;case 35679:case 36299:case 36307:return Kc;case 35680:case 36300:case 36308:case 36293:return qc;case 36289:case 36303:case 36311:case 36292:return Jc}}function Xc(e,t){e.uniform1fv(this.addr,t)}function Zc(e,t){let n=Tc(t,this.size,2);e.uniform2fv(this.addr,n)}function Qc(e,t){let n=Tc(t,this.size,3);e.uniform3fv(this.addr,n)}function $c(e,t){let n=Tc(t,this.size,4);e.uniform4fv(this.addr,n)}function el(e,t){let n=Tc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tl(e,t){let n=Tc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nl(e,t){let n=Tc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rl(e,t){e.uniform1iv(this.addr,t)}function il(e,t){e.uniform2iv(this.addr,t)}function al(e,t){e.uniform3iv(this.addr,t)}function ol(e,t){e.uniform4iv(this.addr,t)}function sl(e,t){e.uniform1uiv(this.addr,t)}function cl(e,t){e.uniform2uiv(this.addr,t)}function ll(e,t){e.uniform3uiv(this.addr,t)}function ul(e,t){e.uniform4uiv(this.addr,t)}function dl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Wc(hc):mc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vc,a[e])}function pl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Wc(gc):yc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_c,a[e])}function hl(e){switch(e){case 5126:return Xc;case 35664:return Zc;case 35665:return Qc;case 35666:return $c;case 35674:return el;case 35675:return tl;case 35676:return nl;case 5124:case 35670:return rl;case 35667:case 35671:return il;case 35668:case 35672:return al;case 35669:case 35673:return ol;case 5125:return sl;case 36294:return cl;case 36295:return ll;case 36296:return ul;case 35678:case 36198:case 36298:case 36306:case 35682:return dl;case 35679:case 36299:case 36307:return fl;case 35680:case 36300:case 36308:case 36293:return pl;case 36289:case 36303:case 36311:case 36292:return ml}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yc(t.type)}},_l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hl(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function bl(e,t){e.seq.push(t),e.map[t.id]=t}function xl(e,t,n){let r=e.name,i=r.length;for(yl.lastIndex=0;;){let a=yl.exec(r),o=yl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bl(n,l===void 0?new gl(s,e,t):new _l(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vl(s),bl(n,e)),n=e}}}var Sl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wl=37297,Tl=0;function El(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Dl=new J;function Ol(e){St._getMatrix(Dl,St.workingColorSpace,e);let t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(St.getTransfer(e)){case He:return[t,`LinearTransferOETF`];case Ue:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function kl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+El(e.getShaderSource(t),r)}return i}function Al(e,t){let n=Ol(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var jl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ml(e,t){let n=jl[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Nl=new q;function Pl(){return St.getLuminanceCoefficients(Nl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Nl.x.toFixed(4)}, ${Nl.y.toFixed(4)}, ${Nl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Fl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Rl).join(`
`)}function Il(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ll(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Rl(e){return e!==``}function zl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(e){return e.replace(Vl,Ul)}function Ul(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Hl(n)}var Wl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(e){return e.replace(Wl,Kl)}function Kl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ql(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Jl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Yl(e){return Jl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xl={302:`ENVMAP_MODE_REFRACTION`};function Zl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Xl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ql={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function $l(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ql[e.combine]||`ENVMAP_BLENDING_NONE`}function eu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Yl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Zl(n),d=$l(n),f=Fl(n),p=Il(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rl).join(`
`),g.length>0&&(g+=`
`)):(h=[ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Rl).join(`
`),g=[ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:Ml(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,Al(`linearToOutputTexel`,n.outputColorSpace),Pl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Rl).join(`
`)),o=Hl(o),o=zl(o,n),o=Bl(o,n),s=Hl(s),s=zl(s,n),s=Bl(s,n),o=Gl(o),s=Gl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cl(i,i.VERTEX_SHADER,v),x=Cl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=kl(i,b,`vertex`),n=kl(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sl(i,m),w=Ll(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tu=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=tu++,this.code=e,this.usedTimes=0}};function iu(e){return e===1030||e===37490||e===36285}function au(e,t,n,r,i,a){let o=new Yt,s=new nu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ns[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=me&&!!i.transmissionMap,Oe=me&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?B.length-1:null,envMapSize:ee?B[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&iu(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&St.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&St.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ns[t];n=vo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new eu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ou(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||su),r.length>1&&r.sort(t||cu),i.length>1&&i.sort(t||cu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function uu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new lu,e.set(t,[i])):n>=r.length?(i=new lu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function fu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var pu=0;function mu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hu(e){let t=new du,n=fu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Rt,o=new Rt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(mu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=pu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function gu(e){let t=new hu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function _u(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gu(e),t.set(n,[a])):r>=i.length?(a=new gu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yu=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bu=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],xu=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Su=new Rt,Cu=new q,wu=new q;function Tu(e,t,n){let r=new Si,i=new K,a=new K,o=new Nt,s=new Eo,c=new Do,l={},d=n.maxTextureSize,f={0:1,1:0,2:2},m=new xo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:vu,fragmentShader:yu}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new gr;g.setAttribute(`position`,new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oi(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Ft(i.x,i.y,{format:I,type:C,minFilter:p,magFilter:p,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new Ni(i.x,i.y,S),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=M,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=u,f.map.depthTexture.magFilter=u}else l.isPointLight?(f.map=new Hs(i.x),f.map.depthTexture=new Pi(i.x,x)):(f.map=new Ft(i.x,i.y),f.map.depthTexture=new Ni(i.x,i.y,x)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=M,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=u,f.map.depthTexture.magFilter=u);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Cu),wu.copy(e.position),wu.add(bu[t]),e.up.copy(xu[t]),e.lookAt(wu),e.updateMatrixWorld(),n.makeTranslation(-Cu.x,-Cu.y,-Cu.z),Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ft(i.x,i.y,{format:I,type:C}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Eu(e,t){function n(){let t=!1,n=new Nt,r=null,i=new Nt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Nt().fromArray(te),ie=new Nt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function be(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function H(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:V,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:H}}function Du(e,t,n,r,i,a,o){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Xe(`canvas`)}function D(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?He:St.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,ee),I(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),I(e),oe(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&Te(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[s]:e.REPEAT,[c]:e.CLAMP_TO_EDGE,[l]:e.MIRRORED_REPEAT},ue={[u]:e.NEAREST,[d]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[p]:e.LINEAR,[m]:e.LINEAR_MIPMAP_NEAREST,[h]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=R(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=St.getPrimaries(St.workingColorSpace),r=o.colorSpace===``?null:St.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ee(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=P(o,t);if(o.isDepthTexture)p=M(o.format===N,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&he(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=ks(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=ks(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=De(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=De(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=St.getPrimaries(St.workingColorSpace),r=o.colorSpace===``?null:St.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=P(o,h);fe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=De(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,Ce(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=Ce(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)we(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(St.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),F(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function Ou(e,t){function n(n,r=``){let i,a=St.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Au=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xo({vertexShader:ku,fragmentShader:Au,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oi(new so(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends it{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ju,_={},v=t.getContextAttributes(),y=null,b=null,S=[],C=[],w=new K,T=null,D=null,O=new ss;O.viewport=new Nt;let k=new ss;k.viewport=new Nt;let A=[O,k],P=new gs,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new hn,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new hn,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new hn,S[e]=t),t.getHandSpace()};function ee(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}F=null,I=null,h.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?N:M,a=v.stencil?E:x);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ft(d.textureWidth,d.textureHeight,{format:j,type:g,depthTexture:new Ni(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ft(f.framebufferWidth,f.framebufferHeight,{format:j,type:g,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),P.near=k.near=O.near=t,P.far=k.far=O.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,O.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new ss,o.layers.enable(n),o.viewport=new Nt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Fi,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let L=new js;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Nu=new Rt,Pu=new J;Pu.set(-1,0,0,0,1,0,0,0,1);function Fu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_o(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Nu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Pu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Iu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Lu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ru=null;function zu(){return Ru===null&&(Ru=new li(Lu,16,16,I,C),Ru.name=`DFG_LUT`,Ru.minFilter=p,Ru.magFilter=p,Ru.wrapS=c,Ru.wrapT=c,Ru.generateMipmaps=!1,Ru.needsUpdate=!0),Ru}var Bu=class{constructor(e={}){let{canvas:t=Ze(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=g}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,_=new Set([te,ee,F]),v=new Set([g,x,y,E,w,T]),b=new Uint32Array(4),S=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Be;let ae=0,oe=0,L=null,R=-1,se=null,ce=new Nt,le=new Nt,ue=null,de=new Y(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Nt(0,0,pe,me),ye=new Nt(0,0,pe,me),be=!1,xe=new Si,Se=new wi,Ce=!1,we=!1,Te=new Rt,Ee=new q,De=new Nt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return L===null?he:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,V,H,Fe,Ie,Le,Re,ze,Ve,He,Ue,We,Ge,Ke,Je,Ye,Xe,Qe,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),W(`WebGLRenderer: `+e.message),e}function rt(){Me=new oc(z),Me.init(),Qe=new Ou(z,Me),Ne=new Bs(z,Me,e,Qe),B=new Eu(z,Me),Ne.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),ne=z.createFramebuffer(),re=z.createFramebuffer(),ie=z.createFramebuffer(),Pe=new lc(z),V=new ou,H=new Du(z,Me,B,V,Ne,Qe,Pe),Fe=new ac(N),Ie=new Ms(z),et=new Rs(z,Ie),Le=new sc(z,Ie,Pe,et),Re=new dc(z,Le,Ie,et,Pe),Je=new uc(z,Ne,H),We=new Vs(V),ze=new au(N,Fe,Me,Ne,et,We),Ve=new Fu(N,V),He=new uu,Ue=new _u(Me),Ke=new Ls(N,Fe,B,Re,p,s),Ge=new Tu(N,Re,Ne),tt=new Iu(z,Pe,Ne,B),Ye=new zs(z,Me,Pe),Xe=new cc(z,Me,Pe),Pe.programs=ze.programs,N.capabilities=Ne,N.extensions=Me,N.properties=V,N.renderLists=He,N.shadowMap=Ge,N.state=B,N.info=Pe}m!==1009&&(M=new pc(m,t.width,t.height,o,r,i));let it=new Mu(N,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){it.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=_.has(t)}if(e){let e=L.texture.type,t=v.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,z.clearBufferuiv(z.COLOR,0,b)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,z.clearBufferiv(z.COLOR,0,S))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ke.dispose(),He.dispose(),Ue.dispose(),H.dispose(),V.dispose(),Fe.dispose(),Re.dispose(),Le.dispose(),et.dispose(),tt.dispose(),ze.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,pt),it.removeEventListener(`sessionend`,mt),K.stop()};function at(e){e.preventDefault(),$e(`WebGLRenderer: Context Lost.`),P=!0}function ot(){$e(`WebGLRenderer: Context Restored.`),P=!1;let e=Pe.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;rt(),Pe.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function st(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),G(t)}function G(e){lt(e),V.remove(e)}function lt(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){ze.releaseProgram(e)}),e.isShaderMaterial&&ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Ie.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ie.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ce===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),k=Ue.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),I!==null&&I.updateLights(k.state.lightsArray),we=this.localClippingEnabled,Ce=We.init(this.clippingPlanes,we),Ce===!0&&We.setGlobalState(this.clippingPlanes,t),I!==null&&Ge.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),k=j.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){K.stop()}function mt(){K.start()}let K=new js;K.setAnimationLoop(ft),typeof self<`u`&&K.setContext(self),this.setAnimationLoop=function(e){dt=e,it.setAnimationLoop(e),e===null?K.stop():K.start()},it.addEventListener(`sessionstart`,pt),it.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;I!==null&&I.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),k=Ue.get(e,j.length),k.init(t),k.state.textureUnits=H.getTextureUnits(),j.push(k),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,qe,t.reversedDepth),we=this.localClippingEnabled,Ce=We.init(this.clippingPlanes,we),O=He.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,N.sortObjects)}ht(e,t,0,N.sortObjects),O.finish(),I!==null&&I.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ge,_e),ke=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ke&&Ke.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&We.beginShadows();let i=k.state.shadowsArray;if(Ge.render(i,e,t),Ce===!0&&We.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);ke&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(O,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),ke&&Ke.render(e),gt(O,e,t)}L!==null&&oe===0&&(H.updateMultisampleRenderTarget(L),H.updateRenderTargetMipmap(L)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),et.resetDefaultState(),R=-1,se=null,j.pop(),j.length>0?(k=j[j.length-1],H.setTextureUnits(k.state.textureUnits),Ce===!0&&We.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,I!==null&&I.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Re.update(e),a=e.material;a.visible&&O.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Re.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,De.z,s,t)}}else a.visible&&O.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ce===!0&&We.setGlobalState(N.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&J(i,t,n),a.length>0&&J(a,t,n),o.length>0&&J(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Ft(1,1,{generateMipmaps:!0,type:e?C:g,minFilter:h,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(de),fe=N.getClearAlpha(),fe<1&&N.setClearColor(0xffffff,.5),N.clear(),ke&&Ke.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ce===!0&&We.setGlobalState(N.clippingPlanes,r),J(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(de,fe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function J(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function yt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bt(e,t,n){t.isScene!==!0&&(t=Oe);let r=V.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=ze.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Fe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=ze.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,N),d=ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),wt(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xt(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:St.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Fe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=k.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===R;We.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?xt(r,t,i,s,h):bt(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==R&&(R=r.id,w=!0),C||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,H),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,H),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Je.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=zu()),w){if(E.setValue(z,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Et(O,T),a&&r.fog===!0&&Ve.refreshFogUniforms(O,a),Ve.refreshMaterialUniforms(O,r,he,me,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Sl.upload(z,Ct(v),O,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sl.upload(z,Ct(v),O,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,S),tt.bind(n,S)}}return S}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),R=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=ne),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}R=-1};function Ot(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{let e=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Qe.convert(l),Qe.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await nt(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,re),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,B.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}},Vu=(e,t,n)=>e+(t-e)*n,Hu=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Uu=Object.freeze([Object.freeze({cx:-480,cz:-600,sx:400,sz:600,seed:79}),Object.freeze({cx:520,cz:-850,sx:410,sz:640,seed:859}),Object.freeze({cx:1e3,cz:370,sx:640,sz:570,seed:90}),Object.freeze({cx:-370,cz:920,sx:710,sz:490,seed:31}),Object.freeze({cx:-610,cz:-1790,sx:660,sz:525,seed:23}),Object.freeze({cx:825,cz:-1880,sx:650,sz:440,seed:72}),Object.freeze({cx:-1570,cz:-760,sx:410,sz:570,seed:16}),Object.freeze({cx:1640,cz:-590,sx:420,sz:545,seed:44}),Object.freeze({cx:-980,cz:-160,sx:250,sz:350,seed:13})]),Wu=4100,Gu=-247;function Ku(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x5f356495);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/0xffffffff}function qu(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(o%n+n)%n,d=(u+1)%n;return Vu(Vu(Ku(u,s,r),Ku(d,s,r),c*c*(3-2*c)),Vu(Ku(u,s+1,r),Ku(d,s+1,r),c*c*(3-2*c)),l*l*(3-2*l))}function Ju(e,t,n,r=3,i=5){let a=0,o=.55,s=0;for(let c=0;c<i;c++)a+=o*qu(e,t,r,n+c*101),s+=o,r*=2,o*=.5;return a/s}function Yu(e,t,n,r,i,a,o,s,c){let l=s/n,u=c/r,d=l*.5+.5,f=u*.5+.5,p=Ju(d,f,i,4,5),m=.2*Math.sin(u*4+i)+.3*(Ju(d,f,i+11,2,3)-.5),h=Math.exp(-((l-m)**2)*10),g=.76+.24*Math.cos(u*8+i*.16),_=1-Math.abs(2*Ju(d+p*.18,f,i+39,7,4)-1),v=Hu((1-Math.hypot(l,u))*(1.6+.8*p)),y=v*v*(3-2*v),b=(n>600||e*e+t*t>1322500?1.72:1)*y*(25+h*g*(210+120*p)+92*_**4+35*p),x=s+e,S=c+t;return{y:o+(-a+Math.sqrt(Math.max(0,a*a-x*x-S*S)))-14+b,elev:b,f:p}}function Xu(e,t){let n=null;for(let r of Uu){let i=e-r.cx,a=t-r.cz;if((i/r.sx)**2+(a/r.sz)**2>1)continue;let o=Yu(r.cx,r.cz,r.sx,r.sz,r.seed,Wu,Gu,i,a);o.elev<=11||(!n||o.y>n.y)&&(n={y:o.y,island:r})}return n}function Zu(e){if(e.y<-4350)return;let t=e.x**2+e.z**2,n=4103;if(t>=n**2)return;let r=-4350+Math.sqrt(n**2-t),i=Xu(e.x,e.z);e.y=Math.max(e.y,r+5,i?i.y+5:-1/0)}var Qu=5520,$u=Qu*2/40,ed=new Map;function td(e){let t=new Float32Array(277**2);for(let n=0;n<=$u;n++)for(let r=0;r<=$u;r++){let i=r*40-Qu,a=n*40-Qu,o=i/3800,s=a/3800,c=Ju(o,s,e*41,6,5),l=Math.abs(Math.sin(a*.003+i*.006+c*3.1)),u=125*Math.sin(a*.0037)+72*Math.sin(a*.008),d=Hu((Math.abs(i-u)-285-c*105)/535),f=(1-l)*.46+c*.73,p=e===2?Hu((Math.abs(a+1700)-420)/490):1,m=d*d*(3-2*d)*p*p*(3-2*p),h=e===1?-312+c*76:-330+c*85,g=e===1?f*760:f*622+58*(Ju(o,s,57,36,3)-.5);t[r+n*277]=h+m*g-27e-6*(i*i+a*a)}return t}function nd(e,t,n){ed.has(e)||ed.set(e,td(e));let r=ed.get(e),i=Hu((t+Qu)/40,0,$u),a=Hu((n+Qu)/40,0,$u),o=Math.min(275,Math.floor(i)),s=Math.min(275,Math.floor(a)),c=i-o,l=a-s,u=o+277*s;return c+l<=1?r[u]*(1-c-l)+r[u+1]*c+r[u+277]*l:r[u+277+1]*(c+l-1)+r[u+1]*(1-l)+r[u+277]*(1-c)}var rd=new Map;function id(e){if(!e)return[];if(rd.has(e))return rd.get(e);let t=[];for(let n=0;n<21;n++){let r=n%2?-1:1,i=400-n*285;if(e===2&&Math.abs(i+1700)<530)continue;let a=r*(535+Ku(n,e,126)*225),o=nd(e,a,i)-58,s=206+Ku(n,e,9)*156,c=36+Ku(n,e,12)*19;if(t.push({x:a,z:i,base:o,height:s,radius:c}),e===1){let n=a+r*c*1.45;t.push({x:n,z:i+44,base:nd(e,n,i+44)-35,height:s*.67,radius:c*.56})}}return rd.set(e,t),t}var ad=[0,20,-900];function od(e){return e?[[-146,34,-117,41],[152,109,-45,34],[-252,118,-628,52],[279,15,-556,60],[-370,39,-1326,68],[370,145,-1254,69],[-345,89,-2586,54],[345,181,-2514,48]].map(([t,n,r,i])=>{let a=nd(e,t,r)-50;return{x:t,base:a,z:r,height:n-a,radius:i}}):[[-170,53,-141,64],[178,103,-81,71],[-251,48,-693,77],[264,-29,-580,78],[-242,-38,-1180,71],[206,86,-1530,79]].map(([e,t,n,r])=>{let i=-4380+Math.sqrt(4100**2-e*e-n*n);return{x:e,base:i,z:n,height:t-i,radius:r}})}function sd(e){let t=Math.max(0,Math.min(1,(e-.71)/.29));return(1-.28*e)*(1-t*t*.94)}function cd(){let e=[],t=(t,n,r,i,a)=>e.push({pos:new q(t,n,r),radius:i,kind:a});for(let e=0;e<40;e++){let n=e*Math.PI/20;t(ad[0]+57*Math.cos(n),ad[1]+57*Math.sin(n),ad[2],9,`rim`)}return e}function ld(e,t,n,r){let i=e.z-n.z,a=t.z-n.z;if(i<=0||a>0)return!1;let o=i/(i-a);return Math.hypot(e.x+(t.x-e.x)*o-n.x,e.y+(t.y-e.y)*o-n.y)<=48-r}function ud(e,t,n,r){let i=t.x-e.x,a=t.y-e.y,o=t.z-e.z,s=e.x-n.x,c=e.y-n.y,l=e.z-n.z,u=i*i+a*a+o*o,d=s*s+c*c+l*l-r*r;if(d<=0)return 0;if(u<1e-10)return 1/0;let f=2*(s*i+c*a+l*o),p=f*f-4*u*d;if(p<0)return 1/0;let m=(-f-Math.sqrt(p))/(2*u);return m>=0&&m<=1?m:1/0}function dd(e,t,n){let r=1/0;for(let i of e.bodies)Math.min(t.x,n.x)>i.pos.x+i.radius||Math.max(t.x,n.x)<i.pos.x-i.radius||(r=Math.min(r,ud(t,n,i.pos,i.radius)));let i=Math.max(1,Math.ceil(t.distanceTo(n)/8));for(let a=1;a<=i&&a/i<r;a++){let r=a/i,o=t.x+(n.x-t.x)*r,s=t.z+(n.z-t.z)*r,c=e.sector?nd(e.sector,o,s):Xu(o,s)?.y;if(t.y+(n.y-t.y)*r<=c)return r}return r}var fd=new q,pd=new q;function md(e,t){return e.mode!==`story`||e.docked||e.missionStatus!==`active`||e.dash.cooldown||e.boost<25||e.boostCooling||Math.abs(t)!==1?!1:(e.dash.request=t,!0)}function hd(e,t,n){let r=e.dash;r.cooldown&&r.cooldown--,r.request&&!t&&!e.docked&&!e.boostCooling&&e.boost>=25&&(r.axis.set(r.request,0,0).applyQuaternion(e.q),r.side=r.request,r.ticks=21,r.cooldown=120,e.boost-=25,n(e,`dash`,{side:r.request})),r.request=0,t&&(r.ticks=0),r.ticks&&(e.velocity.addScaledVector(r.axis,e.ship.thrust*2.5/60),r.ticks--)}function gd(e){e.dash={axis:new q,request:0,ticks:0,cooldown:0},e.attackSlots=0,e.lockBrokenUntil=0,e.covered=!1}var _d={easy:{warning:1.25,slots:1},medium:{warning:.85,slots:2},hard:{warning:.62,slots:3}};function vd(e,t,n,r,i,a){if(t.role===`generator`||t.role===`boss`&&e.bossPhase===1)return;let o=t.spawn.x<0?-1:1,s=t.role===`interceptor`;t.evadeUntil>e.missionElapsed?(t.maneuver=`evade`,i.copy(r).normalize().multiplyScalar(-a*.65),i.y+=a*.5):t.blocked||n>385?(t.maneuver=t.blocked?`flank`:`approach`,t.blocked&&(i.addScaledVector(fd.crossVectors(r,yd).normalize(),a*o),i.y+=a*.55)):t.regroupUntil>e.missionElapsed?(t.maneuver=`regroup`,s&&i.addScaledVector(r.normalize(),-a*.45)):(t.maneuver=t.lockTime?`attack`:`flank`,s&&e.missionIndex!==0&&(i.addScaledVector(fd.crossVectors(r,yd).normalize(),a*.68*o),i.y+=o*a*.24))}var yd=new q(0,1,0);function bd(e,t,n,r,i){let a=_d[e.difficulty],o=t.pos.distanceTo(n.pos),s=pd.copy(n.pos).sub(t.pos).addScaledVector(n.velocity,o/320).normalize(),c=fd.set(0,0,-1).applyQuaternion(t.q).dot(s)>.92,l=t.lockTime>0&&t.lockBearing.dot(s)<.965,u=o<390&&dd(e,t.pos,n.pos)<1/0;t.blocked=u,n===e&&u&&(e.covered=!0);let d=o<385&&!u&&c&&!l&&t.cooldown<=0&&!(t.evadeUntil>e.missionElapsed)&&t.role!==`generator`&&e.attackSlots<a.slots,f=n===e?`player`:n.id;return(!d||t.trackingId!==f)&&(t.lockTime&&n===e&&(u||!c||l)&&(t.cooldown=Math.max(t.cooldown,.8),e.lockBrokenUntil=e.missionElapsed+.8,i(e,`break-lock`)),t.lockTime=0,t.trackingId=f,!d)||(e.attackSlots++,t.lockDuration=a.warning*(t.role===`bomber`?1.5:1),t.lockTime||(t.lockBearing??=new q,t.lockBearing.copy(s),i(e,`lock`,{side:xd(e,t),role:t.role})),t.lockTime+=r,t.lockTime<t.lockDuration)?!1:(t.lockTime=0,t.regroupUntil=e.missionElapsed+1.1,!0)}function xd(e,t){return Math.sign(fd.set(1,0,0).applyQuaternion(e.q).dot(pd.subVectors(t.pos,e.pos)))}function Sd(e){let t=null;for(let n of e.entities){if(n.dead||n.hull<=0||n.team!==`enemy`)continue;let r=n.role===`torpedo`;if(!r&&!n.lockTime)continue;let i=r?0:n.lockDuration-n.lockTime;(!t||i<t.remaining)&&(t={remaining:i,side:xd(e,n),role:n.role,escort:r||n.trackingId!==`player`})}return{threat:t,covered:e.covered,broken:e.missionElapsed<e.lockBrokenUntil,dash:e.dash.cooldown/60,ready:!e.dash.cooldown&&e.boost>=25&&!e.boostCooling&&!e.docked}}var Cd=[{name:`Sunbreak Atoll`,course:`Coral Run`,color:`#55e4e8`,sky:`#225688`,ground:`#24645a`,sample:`tide crystal`,y:-237},{name:`Frostfall Moon`,course:`Ice Ribbon`,color:`#bba2ff`,sky:`#36306d`,ground:`#5c6b9c`,sample:`ice prism`,y:-185},{name:`Ember Moon`,course:`Solar Slalom`,color:`#ff9950`,sky:`#822d36`,ground:`#93432c`,sample:`fire opal`,y:-162}],wd=[{name:`Factory`},{name:`Solar`,body:`#ea4922`,trim:`#ffd350`,jet:`#ffe070`},{name:`Glacier`,body:`#3685ca`,trim:`#a2fff9`,jet:`#57ffff`},{name:`Hornet`,body:`#343444`,trim:`#cdff45`,jet:`#bdff36`},{name:`Orchid`,body:`#ae55cc`,trim:`#ffbded`,jet:`#ff64e2`}],Td=[{id:`engine`,name:`Engines`,bonus:`+10% speed and thrust`},{id:`shield`,name:`Shield`,bonus:`+30% shield recharge`},{id:`guns`,name:`Blasters`,bonus:`+15% shot damage`}],Ed=`nova-frontier-pilot-v1`,Dd=e=>3+e*2,Od=(e,t)=>Number.isInteger(e)&&e>=0?Math.min(t,e):0;function kd(e){let t=e||{},n=Cd.map((e,n)=>Number.isFinite(t.best?.[n])&&t.best[n]>0?t.best[n]:null);return{stars:Od(t.stars,999999),samples:Od(t.samples,511),chapters:Od(t.chapters,255),paint:Od(t.paint,wd.length-1),junior:t.junior===!0,best:n,engine:Od(t.engine,3),shield:Od(t.shield,3),guns:Od(t.guns,3)}}function Ad(e,t){return!Td.some(e=>e.id===t)||e[t]>=3||e.stars<Dd(e[t])?e:{...e,stars:e.stars-Dd(e[t]),[t]:e[t]+1}}function jd(e,t){return!t||!(t.engine||t.shield||t.guns)?e:{...e,speed:e.speed*(1+t.engine*.1),thrust:e.thrust*(1+t.engine*.1),shieldRegen:e.shieldRegen*(1+t.shield*.3),damage:e.damage*(1+t.guns*.15)}}function Md(e){let t=new q(0,Cd[e].y,-310);return{id:`pad`,name:Cd[e].name,pos:t,waypoint:!0,moon:e?{pos:t.clone().add(new q(0,-530,0)),r:520,kind:e===1?`moon`:`red`}:null}}var Nd=new ht,Pd=new q,Fd=new q(0,1,0),Id=new Rt,Ld=new ht,Rd=new q;function zd(e){if(!e.port||e.mode!==`free`||e.transit||e.race||e.missionStatus!==`active`)return!1;let t=!!e.surface;if(!t&&e.pos.distanceTo(e.port.pos)>650)return!1;let n=t?new q(0,0,95):e.port.pos.clone().add(new q(0,e.ship.radius*.48+1,0));return e.surface=null,e.transit={kind:t?`takeoff`:`landing`,duration:t?2.6:4,elapsed:0,start:e.pos.clone(),attitude:e.q.clone(),target:n},e.boosting=!1,e.throttle=0,e.docked=!1,e.shots=[],e.scanning=!1,!0}function Bd(e,t,n=e.universe){if(n!==1&&n!==2||e.mode!==`free`||e.transit||e.surface||e.missionStatus!==`active`||!Number.isInteger(t)||!Cd[t])return!1;let r=n!==e.universe;return e.arrival=0,e.transit={kind:`jump`,origin:e.sector,destination:t,universe:n,gateway:r,elapsed:0,duration:r?12:5},e.boosting=!1,e.throttle=0,!0}function Vd(e,t,n){let r=e.transit;r.elapsed+=t,r.duration-r.elapsed<1e-8&&(r.elapsed=r.duration);let i=Math.min(1,r.elapsed/r.duration);if(r.kind===`jump`){if(i>=.53&&!r.crossed){let t=e._acc;e.universe=r.universe,n(e,r.destination),e._acc=t,r.crossed=!0,e.transit=r}i>=1&&(e.transit=null,e.arrival=2.6);return}let a=i*i*(3-2*i),o=Rd.copy(e.pos);e.pos.lerpVectors(r.start,r.target,a);let s=r.kind===`landing`,c=s&&Math.abs(r.start.x)<65&&r.start.y>r.target.y;e.pos.y+=Math.sin(Math.PI*a)*(c?18:s?190:55),e.velocity.subVectors(e.pos,o).multiplyScalar(1/t),e.speed=e.velocity.length();let l=Ld.identity();s&&i<.9&&(l.setFromRotationMatrix(Id.lookAt(e.pos,r.target,Fd)),l.slerp(Nd,Math.min(1,Math.max(0,(i-.65)*4)))),e.q.copy(r.attitude).slerp(l,Math.min(1,i*4)),i>=1&&(e.speed=0,e.velocity.set(0,0,0),e.transit=null,e.angularVelocity.set(0,0,0),e.aimOffset.set(0,0,0),r.kind===`landing`&&(e.surface={x:50,y:72},e.shield=e.hull=e.boost=e.energy=100,e.heat=0))}function Hd(e){return[[[16,38],[53,19],[85,61]],[[27,76],[17,24],[77,35]],[[12,58],[54,26],[88,72]]][e].map(([t,n],r)=>({x:t,y:n,bit:1<<e*3+r}))}function Ud(e,t,n){let r=e.surface,i=(e,n)=>Number(t.has(e)||t.has(n)),a=i(`d`,`arrowright`)-i(`a`,`arrowleft`),o=i(`s`,`arrowdown`)-i(`w`,`arrowup`);(a||o)&&(r.goal=null),r.goal&&(a=r.goal.x-r.x,o=(r.goal.y-r.y)/1.55,Math.hypot(a,o)<1&&(r.goal=null,a=o=0));let s=42*n/Math.max(1,Math.hypot(a,o));r.x=Math.max(3,Math.min(97,r.x+a*s)),r.y=Math.max(7,Math.min(92,r.y+o*s*1.55));for(let t of Hd(e.sector))e.pilot.samples&t.bit||Math.hypot(r.x-t.x,(r.y-t.y)*.65)>7||(e.pilot.samples|=t.bit,e.pilot.stars+=2,e._events.push({type:`scan`}))}var Wd=[[[0,0],[22,0],[-16,8],[-57,15],[-18,-9],[32,-20],[66,2],[22,9],[0,0]],[[0,0],[-35,-6],[-84,20],[-8,43],[62,12],[25,-16],[-48,4],[-19,34],[34,8]],[[0,0],[50,16],[91,42],[10,27],[-74,-14],[-19,-53],[85,-15],[54,43],[-40,0]]];function Gd(e,t){let n=Wd[e.sector].map(([e,t],n)=>({id:`ring`+n,waypoint:!0,name:`Gate `+(n+1),pos:new q(e,t,-85-n*218)})),r=e.junior?.88:{easy:.78,medium:1,hard:1.16}[e.difficulty];e.race={gates:n,racers:[`wraith`,`horizon`,`spectre`].map((n,i)=>{let a=[-22,23,-10][i],o=t(e,n,`ally`,[a,i===2?13:0,86],`racer`,{name:[`Pip`,`Juno`,`Lux`][i]});return o.q.identity(),o.lane=a,o.gate=0,o.pace=(.84+.075*i)*r*e.ship.speed,o}),index:0,elapsed:0,countdown:3,place:4},e.guide=n[0],e.target=e.guide.pos,e.targetId=e.guide.id,e.powerups=[],e.landmarks=[],e.objective=`Follow the glowing gates`}var Kd=new q;function qd(e,t,n){let r=(e.z-n.z)/(e.z-t.z);return Rd.lerpVectors(e,t,r).distanceToSquared(n)<=2304}function Jd(e,t){e.pos.copy(t),e.pos.z+=103,e.velocity.set(0,0,0),e.q.identity()}function Yd(e,t,n,r){let i=Rd.copy(t.pos).sub(e.pos);i.x+=e.lane;let a=e.pace*(1+.1*Math.sin(r*1.3+e.lane));e.velocity.add(i.setLength(a).sub(e.velocity).clampLength(0,135*n)),e.q.rotateTowards(Ld.setFromRotationMatrix(Id.lookAt(Pd,e.velocity,Fd)),2.5*n),e.pos.addScaledVector(e.velocity,n)}function Xd(e,t,n){let r=e.race;t.delete(`fire`),t.delete(`f`),t.delete(`mouse0`),e.junior&&!t.has(` `)&&(t.add(`w`),![`arrowleft`,`arrowright`,`arrowup`,`arrowdown`,`a`,`d`,`q`,`e`].some(e=>t.has(e))&&e.aimOffset.lengthSq()<.001&&(Rd.copy(e.guide.pos).sub(e.pos).addScaledVector(e.velocity,-.22),Rd.z=Math.min(-15,Rd.z),e.q.rotateTowards(Ld.setFromRotationMatrix(Id.lookAt(Pd,Rd,Fd)),n*2.4)));for(let e of r.racers){if(e.finished)continue;let t=r.gates[e.gate];Kd.copy(e.pos),Yd(e,t,n,r.elapsed),Kd.z>t.pos.z&&e.pos.z<=t.pos.z&&(qd(Kd,e.pos,t.pos)?++e.gate===r.gates.length&&(e.finished=r.elapsed):Jd(e,t.pos))}}function Zd(e,t){let n=e.race,r=e.guide.pos;if(t.z>r.z&&e.pos.z<=r.z){if(qd(t,e.pos,r)){if(n.index++,e._events.push({type:`scan`}),n.index===n.gates.length){n.place=1+n.racers.filter(e=>e.finished).length,n.reward=5-n.place,e.pilot.stars+=n.reward;let t=e.pilot.best[e.sector];n.record=!t||n.elapsed<t,n.record&&(e.pilot.best[e.sector]=n.elapsed),e.missionStatus=e.status=`finished`,e.boosting=!1,e._events.push({type:`mission-success`});return}e.guide=n.gates[n.index],e.target=e.guide.pos,e.targetId=e.guide.id}else Jd(e,r),e.angularVelocity.set(0,0,0),e.aimOffset.set(0,0,0),e.speed=0,n.missedUntil=n.elapsed+1.8}n.place=1+n.racers.filter(t=>t.gate>n.index||t.gate===n.index&&t.pos.z<e.pos.z).length,e.objective=`Gate `+(n.index+1)+` / `+n.gates.length+` · `+Math.round(e.pos.distanceTo(e.guide.pos))+` u`}var Qd={overcharge:{name:`Overcharge`,color:`#70ffe0`,seconds:30,effect:`Damage ×1.6`},splitter:{name:`Splitter`,color:`#ffc266`,seconds:25,effect:`Two extra bolts per volley`},rapid:{name:`Rapid fire`,color:`#d2a2ff`,seconds:20,effect:`Faster, cooler fire`}},$d=[{name:`Pulse`,bolts:1,spread:0,damage:1,cooldown:1},{name:`Twin`,bolts:2,spread:0,damage:.64,cooldown:1.18},{name:`Fan`,bolts:3,spread:.085,damage:.64,cooldown:1.27}];function ef(e){e.mode===`story`&&e.missionStatus===`active`&&(e.pattern=(e.pattern+1)%$d.length)}function tf(e){e.pattern=0,e.rapidSeconds=0,e.splitterSeconds=0,e.weaponBoostSeconds=0,e.focus={ticks:0,side:0,lockout:0},e.powerups=[{id:`overcharge-a`,kind:`overcharge`,pos:new q(22,8,-95)},{id:`overcharge-b`,kind:`overcharge`,pos:new q(-76,18,-255)}],e.mode===`story`&&e.powerups.push({id:`splitter-a`,kind:`splitter`,pos:new q(-13,4,22)},{id:`rapid-a`,kind:`rapid`,pos:new q(86,28,-210)})}function nf(e,t){if(e.mode!==`story`||![`interceptor`,`bomber`].includes(t.role)||e.powerups.length>=12)return;let n=t.role===`bomber`?`splitter`:e.missionKills%2?`rapid`:`overcharge`;e.powerups.push({id:`salvage-`+t.id,kind:n,pos:t.pos.clone()})}function rf(e,t,n){e.weaponBoostSeconds=Math.max(0,e.weaponBoostSeconds-t),e.splitterSeconds=Math.max(0,e.splitterSeconds-t),e.rapidSeconds=Math.max(0,e.rapidSeconds-t);for(let t=e.powerups.length-1;t>=0;t--){let r=e.powerups[t];if(e.pos.distanceToSquared(r.pos)>=784)continue;let i=Qd[r.kind];e.powerups.splice(t,1),r.kind===`splitter`?e.splitterSeconds=i.seconds:r.kind===`rapid`?e.rapidSeconds=i.seconds:e.weaponBoostSeconds=i.seconds,n(e,r,i)}}var af=new q,of=new q;function sf(e,t,n){let r=$d[e.pattern],i=e.rapidSeconds>0,a=r.bolts;af.set(1,0,0).applyQuaternion(e.q),af.addScaledVector(t,-af.dot(t)).normalize();let o=e.splitterSeconds>0?Qd.splitter.color:e.rapidSeconds>0?Qd.rapid.color:null;for(let i=0;i<a;i++){let s=i-(a-1)*.5;of.copy(t).addScaledVector(af,s*r.spread).normalize(),n(e,e,of,`player`,r.damage,af,s*4,o)}if(e.splitterSeconds>0)for(let i of[-1,1]){let s=r.spread?2*r.spread:.045;of.copy(t).addScaledVector(af,i*s).normalize(),n(e,e,of,`player`,.48,af,i*(a+1)*2,o)}e.energy-=i?3.2:4.8,e.heat=Math.min(100,e.heat+(i?1.4:2.1)),e.cooldown=e.ship.fireRate*r.cooldown*(i?.64:1)}var cf=new q,lf=new q,uf=new q;function df(e){if(e.mode!==`story`||!e.focusEnabled)return;let t=e.focus;if(t.ticks>0&&t.ticks--,t.lockout>0){t.lockout--;return}uf.set(0,0,-1).applyQuaternion(e.q);let n=230;for(let r of e.entities){if(r.team!==`enemy`||r.dead||r.hull<=0||![`interceptor`,`bomber`].includes(r.role))continue;cf.copy(r.pos).sub(e.pos);let i=cf.length();i>=n||i<1||cf.dot(uf)<i*.2||lf.copy(e.velocity).sub(r.velocity).dot(cf)/i<24||(n=i,t.side=cf.dot(af.set(1,0,0).applyQuaternion(e.q))<0?-1:1,t.ticks=60,t.lockout=720)}}function ff(e){if(!e.focusEnabled||!e.focus?.ticks)return 0;let t=Math.min(1,(60-e.focus.ticks)/12,e.focus.ticks/18);return t*t*(3-2*t)}var pf=e=>1-.55*ff(e),mf=e=>-(e.focus?.side||0)*ff(e);function hf(e,t,n,r){for(e.flightBudget+=Math.min(.12,Math.max(0,Number.isFinite(t)?t:0));e.missionStatus===`active`;){let t=n/pf(e);if(e.flightBudget+1e-10<t)break;e.flightBudget=Math.max(0,e.flightBudget-t),r(n)}e.missionStatus!==`active`&&(e.flightBudget=0)}function gf(e){let t=$d[e.pattern];return{pattern:t.name,bolts:t.bolts+(e.splitterSeconds>0?2:0),splitter:e.splitterSeconds,rapid:e.rapidSeconds,focus:ff(e)>0?e.focus.side:0,rate:pf(e)}}var _f=(e,t,n,r,i=110)=>({id:e,name:e,pos:new q(t,n,r),radius:i,waypoint:!0}),vf=(e,t)=>e.entities.find(e=>e.id===t),yf=(e,t)=>e.landmarks.find(e=>e.id===t),bf=e=>e.hull>0&&!e.dead,xf=(e,t,n)=>t.pos.distanceToSquared(e.pos)<=n*n,Sf=[_f(`Tidewatch`,-30,-96,-880),_f(`East saddle`,350,-77,-1230),_f(`Storm mast`,1020,24,-630),_f(`West saddle`,-855,5,-720)],Cf=_f(`Lin’s grounded fighter`,440,114,-1740,85);function wf(e){return e.mode!==`story`||e.missionIndex!==0||e.missionStatus!==`active`||e.leg!==3||e.linOutcome?!1:(e.divert=!e.divert,e.linkTime=0,e.manualTarget=!1,e.guide=e.divert?Cf:Sf[2],e.objective=e.divert?`Restart Lin’s fighter`:`Restore Storm mast · charge the convoy shields`,!0)}var Tf=[_f(`Shadow of the wreck`,-485,65,-1080),_f(`Silent crossing`,-220,-105,-2440),_f(`Listening post`,370,45,-3660)],Ef=[_f(`Relay uplink`,265,60,-1480),_f(`Cold channel`,-220,-130,-3030),_f(`Fleet transmitter`,135,180,-4260)];function Df(e,t,n){e.guide=t,e.objective=n}function Of(e,t){e.leg++,e.objectiveProgress=e.leg,e.legTime=0,e.linkTime=0,e.manualTarget=!1,e.message=t}function kf(e,t,n,r){return r.map(([r,i,a,o])=>t(e,r,[n.x+i,n.y+a,n.z+o]))}function Af(e,t,n,r,i){let a=t.radius;return xf(e,t,a)?e.linkTime+=n:e.linkTime=0,Df(e,t,e.linkTime>0?i+` · hold `+Math.ceil(r-e.linkTime)+`s`:i+` · brake early, hold within `+a+` u`),e.linkTime>=r}function jf(e,t,{spawnEnemy:n,success:r,fail:i}){if(e.leg===0){let t=e.entities.filter(bf);if(t.length){Df(e,t[0],`Stop the scouts broadcasting our position · `+t.length+` left`);return}Of(e,`Iona: They jammed our alarm. Fly the ridge line and restart the four warning masts.`)}if(e.leg===3&&e.divert&&!e.linOutcome){Af(e,Cf,t,5,`Jump-start Lin’s fighter`)&&(e.linOutcome=`wing`,e.linkTime=0,e.message=`Lin: Ignition! I owe you a flight. I’ll take Tal’s left wing tomorrow.`,e.powerups.push({id:`lin-cache`,kind:`rapid`,pos:Cf.pos.clone()}),Df(e,Sf[2],`Restore Storm mast · 3/4`));return}let a=Sf[e.leg-1];if(a){let r=e.leg===4;if(r&&Df(e,a,`Fly through the West saddle uplink · 4/4`),r?xf(e,a,a.radius):Af(e,a,t,4,`Restore `+a.name+` · `+e.leg+`/4`)){e.leg===2&&kf(e,n,a.pos,[[`wraith`,155,60,-410]]);let t=[``,`Lin: East saddle calling. Is anyone still up there? My flight battery is gone.`,`Lin: One spare cell. Send it to Storm mast for the transports or bring it to my fighter. I can fly cover.`,`Iona: Storm mast is live. West saddle is the last one.`,`Vale: The colonies heard us. A bomber is closing on the docking arm. Get back here!`];if(e.leg===3&&!e.linOutcome&&(e.linOutcome=`shield`,t[3]=`Lin: The cell is feeding the convoy shields. I’ll stay in the bunker and guide you to West saddle.`),Of(e,t[e.leg]),e.leg===3&&Df(e,Sf[2],`Restore Storm mast · charge the convoy shields`),e.leg===5){let t=n(e,`ravager`,[-110,55,-740],{id:`dock-raider`,name:`Dock raider`});t.guard=yf(e,`station`).pos}}return}let o=vf(e,`dock-raider`);if(bf(o)){if(e.legTime>=90)return i(e,`The bomber destroyed the docking arm. Intercept it as soon as the last mast is online.`);Df(e,o,`Stop the Aurora bombing run · `+Math.ceil(90-e.legTime)+`s`)}else e.leg===5&&Of(e,`Vale: The docks are safe. Send the evacuation order from Aurora.`),Af(e,yf(e,`station`),t,3,`Transmit the evacuation order`)&&r(e)}var Mf=[_f(`South channel`,-65,-75,-1480),_f(`Haven convoy`,-72,44,-3250),_f(`Shelter arc`,610,116,-2040),_f(`Docking lane`,-160,50,-417)],Nf=[_f(`Fleet rendezvous`,640,110,-1940),_f(`Outer stabilizer`,-450,80,-3430),_f(`Gate approach`,0,20,-900)],Pf={open:_f(`Public transmitter`,720,85,-540),seal:_f(`Quarantine switch`,-730,90,-650)};function Ff(e,t,n,r){let i=e.entities.filter(e=>e.role===`escort`),a=i[0],o=i.find(e=>!bf(e));if(o)return n.fail(e,o.name+` was destroyed. Intercept bombers before they reach the convoy.`);let s=r?Nf:Mf,c=s[e.leg];if(!c){if(!r)return n.success(e);if(!e.gatePolicy){e.entities=e.entities.filter(e=>e.role!==`escort`),e.guide=null,e.status=e.missionStatus=`gateway`,e.boosting=!1;return}let i=Pf[e.gatePolicy];if(e.leg===s.length)Af(e,i,t,5,e.gatePolicy===`open`?`Publish the safe route`:`Lock out the pursuit fleet`)&&Of(e,`Sera: Convoy through. Cross the gateway before the aperture closes.`);else{let t=yf(e,`gateway`);if(ld(e.previousPosition,e.pos,t.pos,e.ship.radius))return n.success(e);let r=e.pos.z>t.pos.z&&Math.hypot(e.pos.x-t.pos.x,e.pos.y-t.pos.y)<Math.max(35,(e.pos.z-t.pos.z)*.52);if(Df(e,r?{...t,radius:1}:{...t,name:`Gate approach`,pos:new q(0,20,-645),radius:55,waypoint:!0},(r?`Fly through the ring`:`Line up with the gate`)+` · `+Math.ceil(90-e.legTime)+`s`),e.legTime>=90)return n.fail(e,`The aperture closed before you crossed.`)}return}let l=xf(e,a,420),u=i.every(e=>e.arrived);for(let e of i)e.waiting=!l;let d=e.entities.find(e=>bf(e)&&e.role===`bomber`),f=Math.ceil(100*Math.min(...i.map(e=>e.hull/e.maxHull)));if(l?d?Df(e,d,`Intercept the bomber · convoy hull `+f+`%`):Df(e,a,`Cover `+a.name+` to `+c.name+` · `+(e.leg+1)+`/`+s.length+` · hull `+f+`%`):Df(e,a,`Rejoin the convoy within 420 u · hull `+f+`%`),!u||!l||d)return;if(!r&&e.leg===1){let t=n.createEntity(e,`horizon`,`ally`,a.pos.clone().add(new q(80,5,-70)).toArray(),`escort`,{name:`Haven transport`,maxHull:180,maxShield:e.storyChoices[`first-flight`]===`shield`?195:130,arrived:!0});i.push(t)}Of(e,!r&&e.leg===0?`Tal: The Haven families are stranded. We’re turning out to pick them up.`:!r&&e.leg===1?`Tal: Haven is in formation. Cover both transports back to Aurora.`:e.leg===s.length-1?`Tal: Everyone made it. The last ship is clear.`:`Tal: New contacts. Draw them away from the transports!`);let p=s[e.leg];p&&(i.forEach((e,t)=>{e.destination=p.pos.clone().add(new q(t*70,t*24,t*55)),e.arrived=!1,e.shield=e.maxShield}),kf(e,n.spawnEnemy,a.pos,[[`ravager`,215,30,-370],[`wraith`,-120,65,-320]]))}function If(e,t,n){let r=Tf[e.leg];if(r){e.speed>100&&!e.alarm&&xf(e,r,500)&&dd(e,e.pos,r.pos)===1/0&&(e.alarm=!0,e.alarmsRaised++,kf(e,n.spawnEnemy,r.pos,[[`wraith`,110,90,-260],[`wraith`,-110,-15,-290]]),e.message=`Iona: Our access code just went dead. They heard our engines. Interceptors inbound!`);let i=e.alarmsRaised?`Code burned`:`Code intact`;if(Af(e,r,t,5,`Sensor `+(e.leg+1)+`/3 · `+i+` · speed ≤100`)){e.alarm=!1;let t=bf(vf(e,`corridor-blocker`))?`Vale: Their receivers are down. Destroy the Ravager.`:`Vale: Receivers down and the Ravager is gone. Head for the beacon.`;Of(e,e.leg===2?t:`Iona: Sensor looped. Stay below 100 near the next receiver.`)}return}let i=vf(e,`corridor-blocker`);if(bf(i))Df(e,i,`Disable the blockade ship to open the passage`);else{let t=yf(e,`beacon`);Df(e,t,`Take the stolen access codes to the distress beacon`),xf(e,t,t.radius)&&n.success(e)}}function Lf(e,t,n){if(!e.scanned.has(`relay`)){Df(e,yf(e,`relay`),`Scan the relay to steal the siege coordinates`);return}e.leg||(Of(e,`Sera: The transmission is fragmented. Carry the data through three uplinks before they trace us.`),e.traceTime=175);let r=Ef[e.leg-1];if(e.traceTime-=t,e.traceTime<=0)return n.fail(e,`Dominion traced the upload. Follow the amber uplinks and brake inside each signal.`);if(Af(e,r,t,6,`Upload `+e.leg+`/3 · trace in `+Math.ceil(e.traceTime)+`s`)){if(e.leg===3)return n.success(e);if(e.leg===1&&e.storyChoices.shadows===`ghost`){Of(e,`Sera: Your stolen code still works. Their first patrol just waved us through. Go!`);return}kf(e,n.spawnEnemy,r.pos,[[`wraith`,-160,95,-280],[`ravager`,120,-70,-420]]),Of(e,e.leg===2?`Kest: One last burst and we can warn the Leviathan.`:`Sera: Packet received. Move before they triangulate.`)}}function Rf(e,t,n){let r=vf(e,`aurora-carrier`);if(!bf(r))return n.fail(e,`Leviathan lost. Destroy the red torpedoes before they hit the flight deck.`);if(e.objectiveProgress=e.leg*2-!!e.recharging,e.leg<3&&!e.recharging){if(!e.salvo&&e.legTime>=10){e.salvo=!0;for(let t of[-1,1]){let i=r.pos.clone().add(new q(t*370,55,-670));n.createEntity(e,`wraith`,`enemy`,i.toArray(),`torpedo`,{name:`Siege torpedo`,maxHull:13,maxShield:0,radius:6,tracking:r})}e.message=`Vale: Torpedoes on both flanks! Shoot them down before impact.`}let t=e.entities.find(e=>bf(e)&&e.role===`torpedo`),i=e.entities.find(e=>bf(e)&&e.role===`bomber`),a=t?`Shoot down torpedoes`:i?`Intercept bombers`:`Torpedoes in `+Math.max(0,Math.ceil(10-e.legTime))+`s`;if(Df(e,t||i||r,a+` · wave `+(e.leg+1)+`/3 · hull `+Math.ceil(100*r.hull/r.maxHull)+`%`),e.salvo&&!t&&!i&&(Of(e,[`Vale: The first shot cracked their line. Bring your ship alongside to recharge us.`,`Iona: The coupling is melting. Stay inside the marker while I bridge it.`,`Vale: Last volley. Give me five seconds of power and I can open the corridor.`][e.leg]),e.recharging=!0,e.objectiveProgress=e.leg*2-1),!e.recharging)return}if(Af(e,zf(e,r),t,5,`Transfer power to the Leviathan`)){if(e.leg===3)return n.success(e);e.recharging=!1,e.salvo=!1,e.legTime=0,e.objectiveProgress=e.leg*2,r.shield=r.maxShield,e.shield=e.maxShield,kf(e,n.spawnEnemy,r.pos,[[`ravager`,230,56,-440],[`wraith`,-230,-28,-400],[`ravager`,-180,140,-620]]),e.powerups.push({id:`salvo-`+e.leg,kind:e.leg===1?`splitter`:`rapid`,pos:e.pos.clone()}),e.message=e.leg===1?`Iona: I split your beam. Sweep the next formation with Fan fire.`:`Vale: Rapid fire online. Keep the last torpedoes off our deck.`}}function zf(e,t){return e.service||=_f(`Power coupling`,t.pos.x+96,t.pos.y,t.pos.z,82),e.service}function Bf(e,t,n){if(e.leg=0,e.legTime=0,e.linkTime=0,e.alarm=!1,e.guide=null,e.linOutcome=null,e.divert=!1,e.alarmsRaised=0,e.gatePolicy=null,e.service=null,e.recharging=!1,e.salvo=!1,t&&!e.signals){if(e.objectiveTotal={combat:Sf.length+3,escort:Mf.length,arrival:Nf.length+2,breakthrough:Tf.length+1,scan:t.id===`lost-signals`?1:Ef.length+1,defend:6,boss:5}[t.kind],t.kind===`arrival`||t.kind===`escort`){let r=t.kind===`arrival`,i=n.createEntity(e,`horizon`,`ally`,[5,-16,-90],`escort`,{id:`escort-transport`,name:`Tal Renn`,maxHull:185,maxShield:e.storyChoices[`first-flight`]===`shield`?220:155,radius:10,destination:(r?Nf:Mf)[0].pos.clone(),arrived:!1});e.storyChoices[`first-flight`]===`wing`?(n.createEntity(e,`spectre`,`ally`,[-67,8,-134],`wingmate`,{id:`lin-wing`,name:`Lin Orra · rescue wing`}),e.message=r?`Lin: I heard your voice over East saddle. Let me guide the last ship home.`:`Lin: Tal, check your left. That spare cell got me airborne. I have your wing.`):e.storyChoices[`first-flight`]===`shield`&&(e.message=r?`Tal: That old Storm mast cell still has one crossing left in it.`:`Tal: Lin is guiding us from the bunker. Her battery just added 65 shield points to each transport.`),e.guide=i,r&&kf(e,n.spawnEnemy,i.pos,[[`ravager`,135,85,-460],[`wraith`,-90,-50,-220]])}if(t.kind===`breakthrough`){for(let t of e.entities)t.guard=t.spawn;e.guide=Tf[0]}if(t.kind===`scan`&&!e.signals&&(e.guide=yf(e,t.landmark)),t.kind===`boss`)for(let t of[-1,1]){let r=n.createEntity(e,`ravager`,`enemy`,[t*1250,t*120,-1700],`generator`,{name:t>0?`Starboard generator`:`Port generator`,maxHull:135,maxShield:60,radius:13}),i=n.spawnEnemy(e,`wraith`,[t*1120,t*140,-1470]);i.guard=r.pos,e.guide||=r}}}function Vf(e,t,n,r){if(e.legTime+=n,t.kind===`combat`)return jf(e,n,r);if(t.kind===`escort`||t.kind===`arrival`)return Ff(e,n,r,t.kind===`arrival`);if(t.kind===`breakthrough`)return If(e,n,r);if(t.kind===`scan`)return Lf(e,n,r);if(t.kind===`defend`)return Rf(e,n,r);let i=vf(e,`eclipse-boss`),a=e.entities.filter(e=>e.role===`generator`&&bf(e)),o=a[0];e.objectiveProgress=2-a.length+e.bossPhase-1,o?Df(e,o,`Destroy generators · `+a.length+` left · Eclipse shield linked`):!bf(i)&&e.bossPhase===3?r.success(e):Df(e,i,[``,`Break the exposed shield`,`Breach the command armor`,`Destroy the reactor`][e.bossPhase])}var Hf=new q,Uf=new q,Wf=new q,Gf=new ht,Kf=new q,qf=new Rt,Jf=new q(0,1,0),Yf=new q,Xf=new ht;function Zf(e,t,n,r,i){let{turn:a}=e.ship,o=a*(e.assist?8:4),s=1-Math.exp(-o*i);Kf.set(t,n,r).clampLength(0,1).multiplyScalar(a),e.angularVelocity.lerp(Kf,s);let c=Uf.copy(e.aimOffset).multiplyScalar(s).clampLength(0,a*i);e.aimOffset.sub(c),Hf.copy(e.angularVelocity).multiplyScalar(i).add(c).clampLength(0,a*i);let l=Math.max(-1,Math.min(1,Hf.y/(a*i)+.28*-e.thrustAxes.x));e.bank+=(l*.77-e.bank)*(1-Math.exp(-i*6));let u=Hf.length();u>1e-10&&e.q.multiply(Gf.setFromAxisAngle(Hf.normalize(),u)).normalize()}function Qf(e,t,n,r,i,a){let{speed:o,boost:s,thrust:c}=e.ship,l=e.velocity;if(i){l.setLength(Math.max(0,l.length()-c*3.8*a));return}if(Wf.set(n,r,-t).clampLength(0,1).applyQuaternion(e.q),!Wf.lengthSq()){e.assist&&l.multiplyScalar(Math.exp(-.23*a));return}e.assist&&t&&!n&&!r&&(Uf.copy(l).addScaledVector(Wf,-l.dot(Wf)),Uf.multiplyScalar(1-Math.exp(-2.3*a)).clampLength(0,c*1.5*a),l.sub(Uf));let u=l.length();l.addScaledVector(Wf,c*(e.boosting?1+.7*e.spool:1)*a);let d=e.boosting?o*s:o;l.clampLength(0,Math.max(d,u-(e.assist?c*.66*a:0)))}function $f(e,t,n,r,i=24){Kf.subVectors(t,e.pos);let a=Kf.length();Kf.setLength(Math.min(n,Math.sqrt(1.5*i*a),a*2)),e.velocity.add(Kf.sub(e.velocity).clampLength(0,i*r)),e.velocity.lengthSq()>.01&&(Xf.setFromRotationMatrix(qf.lookAt(Yf,e.velocity,Jf)),e.q.rotateTowards(Xf,r*1.4).normalize()),e.pos.addScaledVector(e.velocity,r)}var ep=[[-230,170,-2040],[240,-130,-3220],[-160,90,-4440],[-250,-220,-3080],[220,150,-1670],[-180,75,-500]].map(e=>new q(...e)),tp=new q(-240,150,1280),np=26,rp=52,ip=18,ap=12;function op(e){return e===`rescue`||e===`pursuit`?e:null}function sp(e,t,n){let r=t===`rescue`,i=n(e,r?`horizon`:`wraith`,r?`ally`:`neutral`,[85,45,-900],r?`shuttle`:`courier`,{id:`signal-ship`,name:r?`Nia Sol · civilian shuttle`:`Masked courier`,maxHull:r?165:85*e.difficultyRules.enemyHull,maxShield:r?115:55});e.pos.set(130,35,-545),e.scanned.add(`beacon`),e.signals={route:t,ship:i,phase:r?`repair`:`trace`,leg:0,link:0,wave:0},e.message=r?`Nia: My drive is cold. Come close and hold position to transfer power.`:`Iona: We need three transmissions to break its mask. Stay close and hold fire on the courier.`,e.objectiveTotal=ep.length+1,cp(e)}function cp(e){let{ship:t,phase:n,leg:r,link:i}=e.signals,a=Math.ceil(t.pos.distanceTo(e.pos));if(n===`repair`)e.objective=`Repair within 125 units · ${Math.floor(i/ap*100)}%`;else if(n===`escort`)e.objective=a>350?`Shuttle waiting · return within 350 units`:`Guard Nia · leg ${r+1}/${ep.length} · hull ${Math.ceil(100*t.hull/t.maxHull)}%`;else if(n===`trace`){let n=1+Math.floor(r/2),o=Math.ceil(t.pos.distanceTo(ep[r])/np);e.objective=a>650?`Closing on signal loss at 950 units · boost to catch up`:i<ip?`Trace ${n}/3 · ${Math.floor(i/ip*100)}% · stay within 400`:`Trace ${n}/3 secured · follow courier · turn in ${o}s`}else e.objective=n===`intercept`?`Disable the courier · jump in ${Math.ceil(t.pos.distanceTo(tp)/rp)}s`:`Recover route data · fly within 85 units`}function lp(e,t){let{ship:n,phase:r,leg:i}=e.signals;if(n.dead||r===`repair`||r===`recover`)return;let a=r===`escort`&&n.pos.distanceTo(e.pos)>350;$f(n,r===`intercept`?tp:ep[i],a?0:r===`intercept`?rp:np,t)}function up(e,t){let{ship:n,leg:r,route:i}=e.signals,a=r%2?-1:1,o=r<3?-1:1,{x:s,y:c,z:l}=n.pos;t(e,i===`rescue`||r%2==1?`ravager`:`wraith`,[s+115*a,c+40,l+245*o]),(r===2||r===5)&&t(e,`wraith`,[s-145*a,c-70,l+315*o]),e.message=i===`rescue`?`Nia: Incoming bomber! Cover my engines.`:`Iona: Patrol closing in. Keep the courier in range.`}function dp(e,t,n,r,i){let a=e.signals,{ship:o,phase:s,leg:c,route:l}=a,u=o.pos.distanceTo(e.pos);if(l===`rescue`&&o.hull<=0)return r(e,`Nia’s shuttle was lost.`);if(s===`repair`)u<=125&&(a.link+=t),a.link>=ap&&(a.phase=`escort`,a.link=0,o.shield=o.maxShield,e.message=`Nia: Engines online. Stay within 350 units while I fly the safe passage.`);else if(s===`intercept`){if(o.hull<=0)a.phase=`recover`,o.name=`Route data`,e.message=`Sera: The flight recorder survived. Fly to its signal to download the route.`;else if(o.pos.distanceTo(tp)<2)return r(e,`The courier jumped away with the route data.`)}else if(s===`recover`){if(u<=85)return i(e)}else{if(s===`trace`){if(u>950)return r(e,`The courier slipped out of sensor range.`);u<=400&&(a.link=Math.min(ip,a.link+t))}let d=o.pos.distanceTo(ep[c]);if(a.wave===c&&d<1060&&(up(e,n),a.wave++),d<.12){if(a.leg++,s===`trace`&&a.leg%2==0){if(a.link<ip)return r(e,`Missed a transmission. Stay within 400 units to trace the courier.`);a.link=0,e.message=`Sera: Transmission logged. Tracking the next frequency.`}if(a.leg===ep.length){if(l===`rescue`)return i(e);a.phase=`intercept`,o.team=`enemy`,o.name=`Dominion courier`,e.message=`Iona: Mask down! Fire on the courier before it jumps.`}else a.leg===3&&l===`rescue`?(a.phase=`repair`,o.velocity.set(0,0,0),e.message=`Nia: The drive is overheating. Come close to recharge my shields for the return run.`):a.leg===3&&(e.message=`Iona: It’s doubling back toward the relay. Turn around!`)}}e.objectiveProgress=a.leg,cp(e)}var fp=1/60,pp=e=>e===`multiplayer`?260:440,mp=(e,t)=>t/pp(e),hp=[{id:`elysium`,name:`Elysium`,description:`Aurora homeworld and orbital evacuation corridor.`},{id:`vesper`,name:`Vesper Reach`,description:`Asteroid passages, research signals and a Dominion relay.`},{id:`helion`,name:`Helion Gateway`,description:`Deep-space fleet theater and the ancient transit gate.`}],gp=Object.freeze({lin:{name:`Lin Orra`,role:`Ridge rescue pilot`,color:`#ffc976`,bio:`Grounded at East saddle with the last charged flight battery.`},vale:{name:`Captain Mira Vale`,role:`Aurora fleet commander`,color:`#79dfe3`,bio:`Keeps the scattered defense fleet together.`},tal:{name:`Tal Renn`,role:`Evacuation pilot`,color:`#f5bb83`,bio:`Flies civilians through the blockade.`},iona:{name:`Iona Kest`,role:`Engineer and wingmate`,color:`#a7d5ff`,bio:`Knows every weak seam in a starship.`},sera:{name:`Dr. Sera Quill`,role:`Gateway scientist`,color:`#c7bbff`,bio:`Follows the ancient signal through Vesper Reach.`},kade:{name:`Kade Rusk`,role:`Dominion defector`,color:`#e4a6a1`,bio:`Offers a dangerous route inside enemy lines.`},veyr:{name:`Commander Veyr`,role:`Dominion fleet leader`,color:`#ff8d78`,bio:`Intends to control every passage through Helion.`}}),_p=[{id:`first-flight`,title:`First Flight`,kind:`combat`,sector:0,reward:200,voices:[`vale`,`iona`,`lin`],stages:[`Stop scouts`,`Restore 4 masts`,`Save Aurora`],description:`Two scouts are mapping the shelter on Elysium. Lin Orra took off to warn the families. Only her distress signal came back.`,briefing:`Vale: “Follow the red brackets and hold Fire. Then take the ridge route to wake the alarm masts. The colonies need time to run.”`,objective:`Stop both scouts before they expose the shelter`,outcome:`The warning reaches four settlements. Tal is waiting for you at the launch field.`},{id:`invasion`,title:`The Invasion`,kind:`escort`,sector:0,reward:300,voices:[`tal`,`vale`],stages:[`Cover Tal`,`Collect Haven`,`Escort both home`],description:`A second transport is stranded beyond the islands. Tal will lead you to it.`,briefing:`Tal: “Stay within 420 units. Kill the bombers first. If either transport goes down, the families aboard go with it.”`,objective:`Protect Tal on the way to Haven`,outcome:`Both crews reach Aurora. A survivor identifies a listening post behind the Vesper blockade.`},{id:`shadows`,title:`Into the Shadows`,kind:`breakthrough`,sector:1,reward:400,landmark:`beacon`,voices:[`iona`,`vale`],stages:[`Loop 3 sensors`,`Stop Ravager`,`Reach beacon`],description:`The blockade is listening for engines. Slip past all three receivers undetected and Sera can reuse their access code during the siege upload.`,briefing:`Iona: “Slow to 100 or less before you come within 500 units of each receiver. One alarm burns the code. Take out the blockade lead.”`,objective:`Approach the first sensor below 100`,outcome:`The passage opens. A fragment of Sera’s distress call comes through on the civilian frequency.`},{id:`lost-signals`,title:`Lost Signals`,kind:`scan`,sector:1,reward:450,landmark:`beacon`,voices:[`sera`,`iona`],stages:[`Scan wreck`,`Choose a signal`,`Secure survivors or intel`],description:`The research vessel is wrecked. Its recorder holds two distress signatures on the same frequency.`,briefing:`Sera: “Brake near the distress beacon and scan it. If we can separate those signals, we might still reach the survivors.”`,objective:`Scan the wreck’s distress beacon`,outcome:`Sera isolates the Dominion’s command frequency. Only a defector knows the relay codes.`},{id:`enemy-lines`,title:`Behind Enemy Lines`,kind:`scan`,sector:1,reward:550,landmark:`relay`,voices:[`kade`,`iona`,`sera`],stages:[`Choose cover`,`Scan relay`,`Upload 3 packets`],description:`The Leviathan is flying into an ambush. Steal the attack coordinates and send them back through three uplinks.`,briefing:`Kade: “Scan the relay and the clock starts. Jam it to hide your approach or let me fly cover. They’ll recognize my ship.”`,objective:`Scan the relay for the attack coordinates`,outcome:`The Leviathan turns to face the first attack. You arrive just ahead of the bombers.`},{id:`great-siege`,title:`The Great Siege`,kind:`defend`,sector:2,reward:700,voices:[`vale`,`tal`,`iona`],stages:[`Stop bombers`,`Hit torpedoes`,`Recharge carrier`],description:`Three volleys from the Leviathan can cut a path through the fleet. Each shot drains its batteries.`,briefing:`Vale: “Destroy the bombers. Shoot down incoming torpedoes, then pull alongside to recharge my guns. Lose this carrier and the convoy is trapped.”`,objective:`Protect the Leviathan through three attack waves`,outcome:`The third volley punches through. Two generators still screen Veyr’s flagship.`},{id:`eclipse-rising`,title:`Eclipse Rising`,kind:`boss`,sector:2,reward:1e3,voices:[`veyr`,`vale`,`sera`],stages:[`Clear fighters`,`Cut both links`,`Strike reactor`],description:`Veyr is using the Eclipse to seize the gateway. Its shield draws power from two external generators.`,briefing:`Sera: “Clear nearby fighters first. Destroy both generators, then break through the shield and command armor to hit the reactor.”`,objective:`Break the two external shield links`,outcome:`The reactor dies. A surge travels down the link and destabilizes the gateway with Tal’s ship still outside.`},{id:`new-frontier`,title:`A New Frontier`,kind:`arrival`,sector:2,reward:500,landmark:`gateway`,voices:[`sera`,`vale`,`tal`],stages:[`Escort Tal`,`Set gate access`,`Escape`],description:`Tal carries the last evacuees. The gateway is closing and the remnants of the fleet are behind you.`,briefing:`Tal: “Fly cover to the gate. When we’re through, you can broadcast the safe route or seal it behind us.”`,objective:`Protect the last convoy to the gateway`,outcome:`The last transport clears the Helion Gateway.`}].map((e,t)=>Object.freeze({...e,name:e.title,chapter:t+1}));Object.freeze(_p);var vp=Object.freeze({spectre:Object.freeze({name:`V-01 Spectre`,speed:119,turn:1.75,thrust:88,boost:1.48,armor:1,shieldRegen:5.2,damage:17,fireRate:.19,radius:7}),titan:Object.freeze({name:`V-07 Titan`,speed:93,turn:1.25,thrust:68,boost:1.4,armor:1.35,shieldRegen:5.4,damage:23,fireRate:.24,radius:10}),horizon:Object.freeze({name:`V-12 Horizon`,speed:109,turn:1.45,thrust:78,boost:1.52,armor:.95,shieldRegen:6.3,damage:14,fireRate:.17,radius:8}),leviathan:Object.freeze({name:`V-90 Leviathan`,speed:72,turn:.9,thrust:47,boost:1.35,armor:1.6,shieldRegen:6.5,damage:31,fireRate:.29,radius:18}),wraith:Object.freeze({name:`D-03 Wraith`,speed:114,turn:1.9,thrust:86,boost:1.48,armor:.95,shieldRegen:4.8,damage:16,fireRate:.18,radius:7}),ravager:Object.freeze({name:`D-09 Ravager`,speed:87,turn:1.2,thrust:66,boost:1.42,armor:1.25,shieldRegen:5.1,damage:24,fireRate:.25,radius:11}),executioner:Object.freeze({name:`D-40 Executioner`,speed:75,turn:.95,thrust:54,boost:1.35,armor:1.5,shieldRegen:6,damage:28,fireRate:.28,radius:19}),eclipse:Object.freeze({name:`D-99 Eclipse`,speed:67,turn:.8,thrust:49,boost:1.27,armor:1.7,shieldRegen:6.2,damage:34,fireRate:.32,radius:27})}),yp={wraith:{hull:41,shield:23,radius:8,speed:62,turn:1.6,damage:7,cooldown:1.5,preferred:155},ravager:{hull:62,shield:32,radius:11,speed:45,turn:1,damage:10,cooldown:2,preferred:185},executioner:{hull:105,shield:65,radius:22,speed:30,turn:.7,damage:12,cooldown:2.25,preferred:220},eclipse:{hull:255,shield:125,radius:32,speed:22,turn:.55,damage:15,cooldown:1.9,preferred:210}},bp=Object.freeze({easy:Object.freeze({enemyHull:.8,enemyDamage:.7,enemySpeed:.85,enemyCooldown:1.25}),medium:Object.freeze({enemyHull:1,enemyDamage:1,enemySpeed:1,enemyCooldown:1}),hard:Object.freeze({enemyHull:1.2,enemyDamage:1.3,enemySpeed:1.12,enemyCooldown:.8})}),xp=1.6,Sp=new q(-72,24,-44),Cp=[[{id:`station`,name:`Aurora Outpost`,pos:[-160,50,-460],radius:90,kind:`station`}],[{id:`beacon`,name:`Distress Beacon`,pos:[130,35,-410],radius:105,kind:`beacon`},{id:`relay`,name:`Dominion Relay`,pos:[-180,75,-500],radius:105,kind:`relay`}],[{id:`gateway`,name:`Helion Gateway`,pos:ad,radius:125,kind:`gateway`}]],wp=(...e)=>new q(...e),Tp=[[[0,-4350,0,4103],[4775,1850,-14250,610],[-5375,1450,-12250,390]],[[2825,-1225,-8250,1100],[-5e3,3750,-13750,620]],[[3625,-3125,-10250,1460],[-4750,1875,-11250,590]]].map((e,t)=>{let n=e.map(([e,t,n,r])=>({pos:wp(e,t,n),radius:r,kind:`planet`})),r=8629+t*91>>>0,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0,r/4294967296);for(let e=0;e<4;e++)for(let e=0;e<(t===0?0:t===1?7:3);e++){let e=(i()<.5?-1:1)*(350+i()*(t===1?950:1350)),r=(i()-.5)*(t===1?670:1e3),a=-650-i()*3300,o=.9+i()**3*(t===1?25:16),s=o*(.7+i()*.7),c=o*(.6+i()*.75),l=o*(.8+i()*.65);for(let e=0;e<6;e++)i();o>3&&n.push({pos:wp(e,r,a),radius:Math.max(s,c,l)*1.18,kind:`asteroid`})}return Ep(n,t,id(t)),n});function Ep(e,t,n){for(let r of n){let{x:n,z:i,base:a,radius:o,height:s}=r;for(let r=0;r<s;){let c=o*(t===0?sd(r/s):t===1?Math.min(1-r/s*.24,(1-r/s)*3):r/s>.83?.74:1);e.push({pos:wp(n,a+r,i),radius:c,kind:`spire`}),r+=Math.max(6,c*.74)}}}var Dp=wp(0,1,0),Op=wp(0,0,-1),kp=(e,t,n)=>Math.max(t,Math.min(n,e)),Ap=(e,t=0)=>Number.isFinite(e)?e:t,jp=new Rt,Mp=new ht,Np=wp(),Pp=wp(),Fp=wp(),Ip=wp(),Lp=wp(),Rp=wp(),zp=wp();function Bp(e){return e.rng=Math.imul(e.rng,1664525)+0x3c6ef35f>>>0,e.rng/4294967296}function Vp(e){return vp[e]||vp.spectre}function Hp(e,...t){return t.some(t=>e.has(t))}function Up(e){return e?e instanceof Set?new Set([...e].map(e=>String(e).toLowerCase())):Array.isArray(e)?new Set(e.map(e=>String(e).toLowerCase())):new Set(Object.keys(e).filter(t=>e[t]).map(e=>e.toLowerCase())):new Set}function Wp(e,t,n){return+!!Hp(e,t)-!!Hp(e,n)}function Gp(e,t,n){return e.distanceToSquared(t)<1e-6?n:(jp.lookAt(e,t,Dp),n.setFromRotationMatrix(jp).normalize())}function Kp(e){return kp(Math.floor(Ap(Number(e),0)),0,_p.length-1)}function qp(e){let t=e&&typeof e==`object`&&!Array.isArray(e)?e[`enemy-lines`]:null,n=t===`jam`||t===`trust`?{"enemy-lines":t}:{},r=op(e?.[`lost-signals`]);return[`ghost`,`traced`].includes(e?.shadows)&&(n.shadows=e.shadows),[`wing`,`shield`].includes(e?.[`first-flight`])&&(n[`first-flight`]=e[`first-flight`]),r&&(n[`lost-signals`]=r),[`open`,`seal`].includes(e?.gateway)&&(n.gateway=e.gateway),n}function Jp(e){let t=typeof e==`string`?hp.findIndex(t=>t.id===e):Number(e);return kp(Math.floor(Ap(t,0)),0,hp.length-1)}function Yp(e){return e.mode===`story`?_p[e.missionIndex]:null}function Xp(e,t,n={}){e._events.push({type:t,id:++e.eventId,tick:e.tick,...n})}function Zp(e,t,n,r,i=1,a=.65){e.effects.length>=120&&e.effects.shift(),e.effects.push({id:`fx`+ ++e.objectId,pos:t.clone(),kind:n,team:r,size:i,life:a,maxLife:a})}function Qp(e,t){if(e.mode===`story`)for(let n of e.bodies){if(n.kind!==`rim`&&n.kind!==`spire`)continue;let e=t.radius+n.radius;if(t.pos.distanceToSquared(n.pos)>=e*e)continue;let r=Rp.subVectors(t.pos,n.pos).normalize();r.lengthSq()||r.set(0,1,0),t.pos.copy(n.pos).addScaledVector(r,e),t.velocity.addScaledVector(r,-Math.min(0,t.velocity.dot(r)))}if(!e.sector||e.mode===`multiplayer`)return;let n=nd(e.sector,t.pos.x,t.pos.z)+t.radius+2;t.pos.y<n&&(t.pos.y=n,t.velocity.y=Math.max(0,t.velocity.y))}function $p(e,t,n,r,i=`fighter`,a={}){let o=yp[t]||yp.wraith,s=n===`enemy`,c=a.maxHull??(s?o.hull*e.difficultyRules.enemyHull:130),l=a.maxShield??(s?o.shield*e.difficultyRules.enemyHull:85),u=wp(...r),d={id:a.id||`unit-`+ ++e.objectId,shipId:t,team:n,role:i,pos:u,velocity:wp(),q:new ht,hull:c,shield:l,maxHull:c,maxShield:l,radius:a.radius??(s?o.radius:Vp(t).radius),cooldown:1+Bp(e)*1.5,disabled:!1,dead:!1,phase:1,spawn:u.clone(),...a};return Qp(e,d),d.spawn.copy(d.pos),d.q=Gp(d.pos,e.pos,new ht),e.entities.push(d),d}var em=(e,t,n,r={})=>$p(e,t,`enemy`,n,t===`eclipse`?`boss`:t===`ravager`?`bomber`:t===`executioner`?`capital`:`interceptor`,r);function tm(e,t){for(let[n,r,i,a]of t)em(e,n,[r,i,a])}function nm(e){let t=e.entities.filter(e=>e.team===`enemy`&&!e.dead&&e.hull>0),n=t.find(t=>t.id===e.targetId),r=e.landmarks.find(t=>t.id===e.targetId),i=Yp(e),a=i?.landmark?e.landmarks.find(e=>e.id===i.landmark):null,o=t.filter(t=>t.pos.distanceToSquared(e.pos)<193600),s=i?.kind===`scan`&&!e.scanned.has(i.landmark);if(e.guide&&!e.signals&&(!e.manualTarget||!n)&&(o.includes(e.guide)||!o.length||s)){let t=e.guide;e.targetId=t.id,e.target=t.pos,e.targetName=t.name||Vp(t.shipId).name,e.manualTarget=!1;return}if(e.signals&&(!n||!e.manualTarget||e.signals.phase===`recover`)){let t=e.signals.ship;e.targetId=t.id,e.target=t.pos,e.targetName=t.name,e.manualTarget=!1;return}if(r&&(e.manualTarget||e.scanning)){e.target=r.pos,e.targetName=r.name;return}if(!e.manualTarget&&o.length&&!o.includes(n)&&(n=null),!n||e.targetId===null){if(a&&(!t.length||s)){e.targetId=a.id,e.target=a.pos,e.targetName=a.name;return}t.length&&(n=t.reduce((t,n)=>t.pos.distanceToSquared(e.pos)<n.pos.distanceToSquared(e.pos)?t:n))}if(n){e.targetId=n.id,e.target=n.pos,e.targetName=n.name||Vp(n.shipId).name;return}let c=a||e.landmarks[0];e.targetId=c?.id??null,e.target=c?.pos??null,e.targetName=c?.name??`No target`}function rm(e,t=null){e.signals=null,e.race=null,e.transit=null,e.surface=null,e.chapterStars=0,e.port=e.mode===`free`?Md(e.sector):null;let n=e.port?.moon;e.bodies=n?[...Tp[e.sector],{pos:n.pos,radius:n.r,kind:`planet`}]:Tp[e.sector],e.ship=jd(Vp(e.shipId),e.pilot),e.bank=0,e.spool=0,e.angularVelocity=wp(),e.aimOffset=wp(),e.thrustAxes=wp();let r=Yp(e);if(e.entities=[],e.shots=[],e.effects=[],e.landmarks=Cp[e.sector].map(e=>({...e,pos:wp(...e.pos)})),e.scanned=new Set,e.scanning=!1,e.scanProgress=0,e.scanId=null,e.missionKills=0,e.bossPhase=1,e.targetId=null,e.target=null,e.targetName=``,e.manualTarget=!1,e.objectiveProgress=0,e.objectiveTotal=0,e.status=`active`,e.missionStatus=`active`,e.missionElapsed=0,e.missionRewarded=!1,e.docked=!1,e.paused=!1,e.hull=100,e.shield=100,e.maxHull=100,e.maxShield=100,e.energy=100,e.heat=0,e.nextGroundHit=0,e.cooldown=0,e.lastHit=-100,e.boost=100,e.boosting=!1,e.boostCooling=!1,e.throttle=0,e.speed=0,e.focusEnabled??=e.mode===`story`,e.flightBudget=0,tf(e),gd(e),r&&(e.bodies=[...e.bodies],r.kind===`arrival`&&e.bodies.push(...cd()),Ep(e.bodies,e.sector,od(e.sector)),e.previousPosition=e.pos.clone()),e.velocity.set(0,0,0),e.pos.set(0,0,95),e.q.identity(),e._acc=0,e.rng=(0xdeadbeef^(e.sector+1)*10037^(e.missionIndex+1)*11771)>>>0,e.mode===`race`)Gd(e,$p);else{if(e.mode===`free`&&e.universe===2)e.objective=`Survey the quiet sector or land to collect samples`,e.message=`Universe 02 · No patrols detected.`;else if(!r)$p(e,`horizon`,`ally`,[-115,-16,-140],`patrol`),$p(e,`spectre`,`ally`,[125,20,-170],`patrol`),tm(e,[[`wraith`,-200,70,-540],[`wraith`,190,-40,-650]]),e.objective=`Explore the sector, scan landmarks or engage optional patrols`,e.message=`Free flight. Survey nearby coordinates or engage Dominion patrols.`;else switch(e.objective=r.objective,e.message=r.briefing,r.kind){case`escort`:tm(e,[[`wraith`,-88,30,-175],[`wraith`,79,10,-200],[`ravager`,0,-30,-300]]);break;case`scan`:t&&r.id===`lost-signals`?sp(e,t,$p):r.landmark===`beacon`?tm(e,[[`wraith`,70,12,-175],[`wraith`,-70,50,-230]]):(tm(e,[[`wraith`,-100,20,-180],[`ravager`,35,-50,-260],[`wraith`,90,50,-315]]),e.storyChoices[`enemy-lines`]===`trust`&&($p(e,`spectre`,`ally`,[62,12,30],`patrol`,{id:`kade-wing`,name:`Kade Rusk · wingmate`,maxHull:155,maxShield:110}),em(e,`wraith`,[145,35,-340])));break;case`defend`:if($p(e,`leviathan`,`ally`,[-130,-50,-160],`carrier`,{id:`aurora-carrier`,name:`Leviathan · Vale`,maxHull:290,maxShield:160,radius:27}),$p(e,`spectre`,`ally`,[98,22,-30],`patrol`,{id:`wingman`,name:`Iona Kest · wingmate`}),e.storyChoices[`enemy-lines`]===`trust`&&$p(e,`horizon`,`ally`,[120,-12,-65],`patrol`,{id:`kade-wing`,name:`Kade Rusk · wingmate`}),tm(e,[[`wraith`,-80,30,-200],[`wraith`,90,-18,-220],[`ravager`,-175,10,-280],[`ravager`,140,-22,-360],[`executioner`,0,40,-420]]),e.storyChoices[`lost-signals`]===`rescue`)$p(e,`horizon`,`ally`,[-100,20,-120],`patrol`,{id:`nia-wing`,name:`Nia Sol · wingmate`});else if(e.storyChoices[`lost-signals`]===`pursuit`)for(let t of e.entities.filter(e=>e.role===`bomber`))t.revealed=!0,t.cooldown+=8;break;case`breakthrough`:tm(e,[[`wraith`,-85,0,-140],[`wraith`,80,32,-205],[`wraith`,-160,-40,-275]]),em(e,`ravager`,[105,65,-330],{id:`corridor-blocker`,name:`Dominion Ravager · blockade lead`});break;case`boss`:em(e,`eclipse`,[0,22,-3200],{id:`eclipse-boss`,phase:1,radius:32}),tm(e,[[`wraith`,-120,35,-250],[`wraith`,120,-35,-250]]);break;case`arrival`:break;default:e.missionIndex===0?tm(e,[[`wraith`,-42,8,-150],[`wraith`,45,-12,-205]]):tm(e,[[`wraith`,-85,0,-140],[`wraith`,80,32,-205],[`wraith`,-160,-40,-275],[`ravager`,105,65,-330]])}Bf(e,r,Im),nm(e)}}function im(e=`spectre`,t=`story`,n=0,r={},i=`medium`,a={}){vp[e]||(e=`spectre`),i=bp[i]?i:`medium`;let o=Kp(n),s=t===`story`,c=kd(t===`multiplayer`?{}:a);c.junior&&(i=`easy`);let l={shipId:e,pilot:c,junior:c.junior,mode:s?`story`:t===`race`?`race`:t===`multiplayer`?`multiplayer`:`free`,universe:1,arrival:0,missionIndex:o,sector:s?_p[o].sector:t===`race`?Jp(n):0,time:0,tick:0,credits:0,kills:0,discoveries:[],completedMissions:[],pos:wp(),q:new ht,velocity:wp(),speed:0,objectId:0,eventId:0,rng:1,_acc:0,_events:[],assist:!0,ship:Vp(e),difficulty:i,difficultyRules:bp[i],storyChoices:s?qp(r):{}};return Object.defineProperty(l,"vel",{get(){return this.velocity},enumerable:!1}),rm(l),l}function am(e,t){return!e||e.mode!==`story`?!1:(e.missionIndex=Kp(t),e.sector=_p[e.missionIndex].sector,rm(e),!0)}function om(e,t){return!e||e.mode!==`story`||e.missionIndex!==4||![`jam`,`trust`].includes(t)||e.missionStatus!==`active`?!1:(e.storyChoices[`enemy-lines`]=t,rm(e),!0)}function sm(e){return e.mode!==`story`||e.missionStatus!==`success`?!1:e.missionIndex>=_p.length-1?(e.status=e.missionStatus=`complete`,e.message=e.gatePolicy===`seal`?`The gate seals behind the convoy.`:`The safe passage is public.`,!0):am(e,e.missionIndex+1)}function cm(e,t){return e.missionStatus!==`gateway`||![`open`,`seal`].includes(t)?!1:(e.gatePolicy=t,e.status=e.missionStatus=`active`,e.message=t===`open`?`Sera: Give every pilot the coordinates.`:`Vale: Cut the pursuit fleet off at the switch.`,e.legTime=0,!0)}function lm(e,t){return e.missionStatus!==`decision`||!op(t)?!1:(rm(e,t),!0)}function um(e,t){return Yp(e)?.id!==`lost-signals`||e.missionElapsed!==0||e.signals||!op(t)?!1:(rm(e,t),!0)}function dm(e){return e?(rm(e,e.signals?.route),!0):!1}function fm(e){return e.mode!==`free`||e.transit?.kind!==`jump`?!1:(Vd(e,e.transit.duration-e.transit.elapsed,pm),e.arrival=0,!0)}function pm(e,t){return e.mode===`story`&&e.missionStatus!==`complete`?!1:(e.mode===`story`&&(e.mode=`free`),e.sector=Jp(t),rm(e),e.message=`Sector reached. Flight systems online.`,!0)}function mm(e){let t=e.entities.filter(e=>e.team===`enemy`&&!e.dead&&e.hull>0);if(e.mode===`story`&&e.missionIndex===3?e.signals||t.push(e.landmarks.find(e=>e.id===`beacon`)):t.length&&e.mode===`story`||t.push(...e.landmarks),e.signals&&e.signals.ship.team!==`enemy`&&t.push(e.signals.ship),!t.length)return e.targetId=null,e.target=null,null;let n=t[(t.findIndex(t=>t.id===e.targetId)+1)%t.length];return e.targetId=n.id,e.target=n.pos,e.targetName=n.name||Vp(n.shipId).name,e.manualTarget=!0,n}function hm(e,t=0,n=0){if(e.paused||e.hull<=0||e.missionStatus!==`active`)return;let r=kp(Ap(Number(t)),-100,100)*-.0032,i=kp(Ap(Number(n)),-100,100)*-.0032;e.aimOffset.x=kp(e.aimOffset.x+i,-.65,.65),e.aimOffset.y=kp(e.aimOffset.y+r,-.65,.65)}function gm(e,t){let n=e.landmarks.filter(e=>!t||e.kind===t);return n.length?n.reduce((t,n)=>t.pos.distanceToSquared(e.pos)<n.pos.distanceToSquared(e.pos)?t:n):null}var _m=e=>e.radius+20;function vm(e){let t=Yp(e);if(!e.signals&&t?.kind===`scan`&&!e.scanned.has(t.landmark))return e.landmarks.find(e=>e.id===t.landmark)}function ym(e){if(e.signals||e.missionStatus!==`active`||e.hull<=0)return!1;let t=vm(e)||e.landmarks.find(t=>t.id===e.targetId)||e.landmarks.find(t=>t.id===Yp(e)?.landmark)||gm(e);return t?e.pos.distanceTo(t.pos)>_m(t)?(e.message=`Approach `+t.name+` within `+_m(t)+` navigation units to scan.`,e.targetId=t.id,e.target=t.pos,e.targetName=t.name,e.manualTarget=!0,!1):e.scanned.has(t.id)?(e.message=t.name+` already surveyed.`,!1):(e.scanId===t.id&&e.scanning||(e.scanId=t.id,e.scanning=!0,e.scanProgress=0,e.manualTarget=!0,e.targetId=t.id,e.target=t.pos,e.targetName=t.name,e.message=`Scanning `+t.name+`…`),!0):!1}function bm(e){let t=gm(e,`station`);return!!(t&&e.hull>0&&e.pos.distanceTo(t.pos)<t.radius+20&&e.speed<30)}function xm(e){return e.missionStatus!==`active`||!bm(e)?(e.message=`Approach the outpost at low speed to dock and repair.`,!1):(e.docked||(e.hull=e.shield=e.energy=e.boost=100,e.heat=0,e.docked=!0,e.speed=0,e.velocity.set(0,0,0),e.lastHit=e.time,e.message=`Docked at Aurora Outpost. Hull and shields restored.`,Xp(e,`dock`)),!0)}function Sm(e,t,n,r,i=1,a=null,o=0,s=null){let c=t===e,l=c?e.ship:yp[t.shipId]||yp.wraith,u=t.pos.clone().addScaledVector(n,(c?Vp(e.shipId).radius:t.radius)+5);if(a&&u.addScaledVector(a,o),e.mode===`story`&&dd(e,t.pos,u)<1/0)return;let d={color:s,id:`shot-`+ ++e.objectId,team:r,ownerId:c?`player`:t.id,pos:u,prev:u.clone(),velocity:n.clone().multiplyScalar(c?pp(e.mode):320),kind:r===`enemy`?`plasma`:`bolt`,damage:l.damage*i*(c?e.weaponBoostSeconds>0?xp:1:r===`enemy`?e.difficultyRules.enemyDamage:1),life:2.9};e.shots.length>=200&&e.shots.shift(),e.mode===`story`&&Zp(e,u,`muzzle`,r,2,.09),e.shots.push(d),c||Xp(e,`fire`,{team:r,ownerId:d.ownerId,side:xd(e,t)})}function Cm(e,t,n){if(e.junior||e.race)return;let r=t/Vp(e.shipId).armor,i=Math.min(e.shield,r);e.shield-=i,r-=i,e.hull=kp(e.hull-r,0,100),e.lastHit=e.time,Zp(e,n,i>0?`shield`:`damage`,`player`,1,.35),Xp(e,`player-hit`,{damage:t,shield:i>0})}function wm(e,t,n,r,i){if(t.role===`boss`&&e.entities.some(e=>e.role===`generator`&&e.hull>0)){Zp(e,r,`shield`,t.team,1,.3);return}let a=n,o=Math.min(t.shield,a);t.shield-=o,a-=o,t.hull=Math.max(0,t.hull-a),Zp(e,r,o>0?`shield`:`impact`,t.team,1,.42),e.mode===`story`&&e.missionIndex>0&&t.role===`interceptor`&&t.shield===0&&!t.evadeUntil&&(t.evadeUntil=e.missionElapsed+.85),t.hitBy=i,Xp(e,`hit`,{targetId:t.id,damage:n,shield:o>0})}function Tm(e,t){for(let n of e.bodies||Tp[e.sector]){let r=ud(e.pos,t,n.pos,n.radius+2);r<1&&t.lerp(e.pos,1-r)}e.sector>0&&e.mode!==`multiplayer`&&(t.y=Math.max(t.y,nd(e.sector,t.x,t.z)+5));for(let n of e.landmarks){let r=n.kind===`station`?38:n.kind===`gateway`?0:16;if(r&&t.distanceToSquared(n.pos)<r*r){let i=Fp.copy(t).sub(n.pos);i.lengthSq()<1e-8&&i.copy(e.pos).sub(n.pos),t.copy(n.pos).addScaledVector(i.normalize(),r)}}}function Em(e,t){let n=e.bodies,r=Vp(e.shipId).radius,i=null,a=1/0;for(let o of n){let n=ud(t,e.pos,o.pos,o.radius+r);n<a&&(a=n,i=o)}if(!i)return;let o=t.clone().lerp(e.pos,a);zp.copy(o).sub(i.pos),zp.lengthSq()<1e-5?zp.set(0,1,0):zp.normalize(),e.pos.copy(i.pos).addScaledVector(zp,i.radius+r+.2);let s=e.velocity.dot(zp);s<0&&(e.velocity.addScaledVector(zp,-s*1.16),s<-2&&(Cm(e,Math.min(i.kind===`planet`?26:17,2-s*.22),o),Xp(e,`collision`,{kind:i.kind}),e.message=i.kind===`rim`?`Gate impact. Line up with the center.`:i.kind===`spire`?`Structure collision. Steer toward the valley.`:i.kind===`planet`?`Surface proximity warning. Maneuver upward.`:`Asteroid collision — hull and shields stressed.`))}function Dm(e){let t=Vp(e.shipId).radius,n=e.pos.x,r=e.pos.z,i=e.sector===0?Xu(n,r):{y:nd(e.sector,n,r)};if(!i||e.pos.y>=i.y+t)return;let{island:a}=i,o=(t,n)=>a?Yu(a.cx,a.cz,a.sx,a.sz,a.seed,Wu,Gu,t-a.cx,n-a.cz).y:nd(e.sector,t,n),s=(o(n+2,r)-o(n-2,r))/4,c=(o(n,r+2)-o(n,r-2))/4;zp.set(-s,1,-c).normalize(),e.pos.y=i.y+t+.2;let l=e.velocity.dot(zp);l<0&&(e.velocity.addScaledVector(zp,-l*1.16),l<-2&&e.time>=e.nextGroundHit&&(e.nextGroundHit=e.time+.6,Cm(e,Math.min(26,2-l*.22),e.pos),Xp(e,`collision`,{kind:`terrain`}),e.message=`Terrain collision — gain altitude.`))}function Om(e,t){for(let n=e.shots.length-1;n>=0;n--){let r=e.shots[n];if(r.life-=t,r.life<=0){e.shots.splice(n,1);continue}r.prev.copy(r.pos),r.pos.addScaledVector(r.velocity,t);let i=null,a=1/0,o=r.team!==`enemy`;if(!o&&e.hull>0){let t=ud(r.prev,r.pos,e.pos,Vp(e.shipId).radius+2);t<a&&(a=t,i=e)}for(let t of e.entities){if(t.dead||t.hull<=0||t.team===`neutral`||t.id===r.ownerId||(o?t.team!==`enemy`:t.team!==`ally`))continue;let e=ud(r.prev,r.pos,t.pos,t.radius+1.2);e<a&&(a=e,i=t)}let s=r.pos;if(e.mode===`story`){let t=dd(e,r.prev,s);if(t<1/0&&t<=a){Zp(e,r.prev.clone().lerp(s,t),`impact`,r.team,.55,.2),e.shots.splice(n,1);continue}}else if(e.sector>0&&(s.y<nd(e.sector,s.x,s.z)||Math.abs(s.x)>462&&e.bodies.some(e=>e.kind===`spire`&&ud(r.prev,s,e.pos,e.radius)<a))){e.shots.splice(n,1);continue}if(!o&&!i&&e.mode===`story`&&!r.passed){let t=s.distanceToSquared(e.pos);t<(e.ship.radius+16)**2&&t>r.prev.distanceToSquared(e.pos)&&(r.passed=!0,Xp(e,`near-miss`,{side:xd(e,r)}))}if(i){let t=r.prev.clone().lerp(r.pos,a);i===e?Cm(e,r.damage,t):wm(e,i,r.damage,t,r.ownerId),e.shots.splice(n,1)}}}function km(e,t,n){let r=e.ship,i=Wp(t,`w`,`s`),a=Wp(t,`d`,`a`),o=Wp(t,`r`,`v`),s=Wp(t,`arrowup`,`arrowdown`),c=Wp(t,`arrowleft`,`arrowright`),l=Wp(t,`q`,`e`),u=Hp(t,` `,`space`,`spacebar`),d=Hp(t,`fire`,`f`,`mouse0`),f=null;if(e.junior&&!e.race&&!e.docked){let t=Lp.copy(Op).applyQuaternion(e.q),n=.72;for(let r of e.entities){if(r.team!==`enemy`||r.dead||r.hull<=0||r.pos.distanceToSquared(e.pos)>302500)continue;let i=Ip.copy(r.pos).sub(e.pos).normalize().dot(t);i>n&&(e.mode!==`story`||dd(e,e.pos,r.pos)===1/0)&&(n=i,f=r)}f&&e.energy>18&&e.heat<80&&(d=!0)}e.energy<=1||e.boost<=1||e.heat>=94?e.boostCooling=!0:e.energy>=20&&e.boost>=35&&e.heat<=75&&(e.boostCooling=!1);let p=Hp(t,`shift`,`shiftleft`,`shiftright`)&&i>0&&!u&&!e.boostCooling;if(e.spool=kp(e.spool+(p?6:-4)*n,0,1),e.boosting=p,e.throttle=u?0:Math.max(i,0),e.thrustAxes.set(u?0:a,u?0:o,i),Zf(e,s,c,l,n),e.docked&&(i||a||o||s||c||l||d)&&(e.docked=!1,e.message=`Departure cleared.`),!e.docked){if(Qf(e,i,a,o,u,n),e.mode===`story`&&hd(e,u,Xp),e.sector===0){let t=Tp[0][0],r=e.pos.distanceTo(t.pos)-t.radius;if(r<660){let i=kp(1-r/660,0,1);e.velocity.multiplyScalar(1-.045*i*n),e.assist||e.velocity.addScaledVector(Ip.copy(t.pos).sub(e.pos).normalize(),2.5*i*n)}}Pp.copy(e.pos),e.pos.addScaledVector(e.velocity,n),Em(e,Pp),Dm(e),e.speed=e.velocity.length(),(e.pos.length()>5300||!Number.isFinite(e.pos.length()))&&(e.pos.set(0,0,95),e.velocity.set(0,0,0),e.speed=0,e.message=`Navigation boundary reached. Returned to sector entry.`,Xp(e,`recover`))}if(e.cooldown=Math.max(0,e.cooldown-n),e.heat=kp(e.heat+(p?12:-9)*n,0,100),e.energy=kp(e.energy+(p?-10:13)*n,0,100),e.boost=kp(e.boost+(p?-19:11)*n,0,100),d&&e.cooldown<=0&&e.energy>=5&&e.heat<96&&!e.docked){let t=Op.clone().applyQuaternion(e.q).normalize(),n=e.entities.find(t=>t.id===e.targetId&&t.team===`enemy`&&t.hull>0&&!t.dead),r=f||n;if(!r){let n=.955;for(let i of e.entities){if(i.team!==`enemy`||i.dead||i.hull<=0||i.pos.distanceToSquared(e.pos)>184900)continue;let a=Ip.copy(i.pos).sub(e.pos).normalize().dot(t);a>n&&(n=a,r=i)}}if(r&&e.assist){let n=r.pos.distanceTo(e.pos);Ip.copy(r.pos).sub(e.pos).addScaledVector(r.velocity,mp(e.mode,n)).normalize(),n<620&&(e.mode!==`story`||dd(e,e.pos,r.pos)===1/0)&&Ip.dot(t)>(e.junior?.5:.945)&&t.lerp(Ip,e.junior?1:.94).normalize()}sf(e,t,Sm),Xp(e,`fire`,{team:`player`,ownerId:`player`,pattern:e.pattern})}e.time-e.lastHit>4.5&&e.shield<100&&(e.shield=Math.min(100,e.shield+r.shieldRegen*n)),Hp(t,`x`,`scan`)&&!e.scanning&&ym(e),Hp(t,`c`,`dock`)&&!e.docked&&xm(e)}function Am(e,t){e.attackSlots=0,e.covered=!1,e.signals&&lp(e,t);for(let n of e.entities)if(!(n.dead||n.hull<=0)&&n!==e.signals?.ship){if(n.role===`torpedo`){let r=n.pos.clone();if($f(n,n.tracking.pos,44,t,90),e.mode===`story`&&dd(e,r,n.pos)<1/0){n.hull=0;continue}n.pos.distanceTo(n.tracking.pos)<32&&(wm(e,n.tracking,115,n.pos,n.id),n.dead=!0,n.hull=0,Zp(e,n.pos,`explosion`,`enemy`,2,1))}else{if(n.team===`enemy`){let r=yp[n.shipId]||yp.wraith,i=e.entities.find(e=>e.team===`ally`&&[`escort`,`carrier`,`shuttle`].includes(e.role)&&!e.dead&&e.hull>0),a=i&&(n.role===`bomber`||n.role===`capital`&&Math.floor(e.missionElapsed/7)%2==0)?i:e;Fp.copy(a.pos).sub(n.pos);let o=Fp.length();if(n.role===`generator`||n.role===`boss`&&e.bossPhase===1)Np.set(0,0,0);else if(n.guard&&(o>470||n.recallUntil>e.missionElapsed))Np.copy(n.guard).sub(n.pos).clampLength(0,n.recallUntil>e.missionElapsed?r.speed:20);else if(e.mode!==`story`&&o>420&&n.spawn.distanceTo(e.pos)>465)Np.copy(n.spawn).sub(n.pos).clampLength(0,18);else{Ip.copy(Fp).normalize();let t=zp.crossVectors(Ip,Dp).normalize(),i=kp((o-r.preferred)*.75,-24,r.speed*e.difficultyRules.enemySpeed);Np.copy(Ip).multiplyScalar(i).addScaledVector(t,Math.sin(e.missionElapsed*.75+n.spawn.x*.02)*Math.min(r.speed*.2,12));for(let t of e.entities){if(t===n||t.dead||t.hull<=0)continue;Rp.copy(n.pos).sub(t.pos);let e=Rp.length(),r=n.radius+t.radius+13;e>.1&&e<r&&Np.addScaledVector(Rp.normalize(),(r-e)*1.2)}}if(n.role===`interceptor`&&o<300){let t=Math.sin(e.missionElapsed*1.1+n.spawn.z);Np.y+=t*12,Np.addScaledVector(zp.crossVectors(Fp,Dp).normalize(),t*14)}if(e.mode===`story`&&vd(e,n,o,Fp,Np,r.speed),n.velocity.add(Np.sub(n.velocity).clampLength(0,r.speed*1.35*t)),n.velocity.clampLength(0,r.speed*e.difficultyRules.enemySpeed),n.pos.addScaledVector(n.velocity,t),n.q.rotateTowards(Gp(n.pos,a.pos,Mp),t*r.turn).normalize(),n.cooldown=Math.max(0,n.cooldown-t),(e.mode===`story`?bd(e,n,a,t,Xp):n.cooldown<=0&&o<385&&e.hull>0)&&(Ip.copy(a.pos).sub(n.pos).addScaledVector(a.velocity||wp(),o/370).normalize(),Lp.copy(Op).applyQuaternion(n.q).dot(Ip)>.86)){if(Ip.add(wp((Bp(e)-.5)*.12,(Bp(e)-.5)*.12,(Bp(e)-.5)*.04)).normalize(),e.mode===`story`&&[`capital`,`boss`].includes(n.role)){let t=zp.crossVectors(Ip,Dp).normalize(),r=n.role===`boss`?Math.sin(e.missionElapsed*1.6)*.11:0;for(let i of[-1,0,1])Sm(e,n,Rp.copy(Ip).addScaledVector(t,r+.09*i).normalize(),`enemy`,.55)}else Sm(e,n,Ip,`enemy`);n.cooldown=r.cooldown*e.difficultyRules.enemyCooldown*(n.role===`boss`&&e.bossPhase===3?.66:1)*(.85+Bp(e)*.3)}}else if(n.role===`escort`&&!n.arrived)$f(n,n.destination,n.waiting?0:31,t),n.pos.distanceTo(n.destination)<.12&&(n.arrived=!0,n.velocity.set(0,0,0),Xp(e,`escort-arrived`));else if(n.role===`wingmate`){let r=e.entities.find(e=>e.role===`escort`);r&&$f(n,Rp.copy(r.pos).add(Sp),60,t)}else n.role===`patrol`&&(Fp.copy(n.spawn).sub(n.pos),n.velocity.lerp(Fp.clampLength(0,18),Math.min(1,t*1.2)),n.pos.addScaledVector(n.velocity,t));if(Qp(e,n),n.team===`ally`&&n.role!==`escort`){n.cooldown=Math.max(0,n.cooldown-t);let r=null,i=129600;for(let t of e.entities){let e=n.pos.distanceToSquared(t.pos);t.team===`enemy`&&t.role!==`torpedo`&&!t.dead&&t.hull>0&&e<i&&(r=t,i=e)}r&&n.cooldown<=0&&(Ip.copy(r.pos).sub(n.pos).normalize(),n.q.slerp(Gp(n.pos,r.pos,Mp),Math.min(1,t*2)),Sm(e,n,Ip,`ally`),n.cooldown=2.5+Bp(e)*1.5)}if(e.hull>0){zp.copy(e.pos).sub(n.pos);let t=zp.length(),r=Vp(e.shipId).radius+n.radius;if(t<r&&n.role!==`escort`){t<.001?zp.set(0,1,0):zp.multiplyScalar(1/t),e.pos.copy(n.pos).addScaledVector(zp,r+.2);let i=e.velocity.dot(zp);i<0&&e.velocity.addScaledVector(zp,-i*1.2),!n.contact&&n.team===`enemy`&&(Cm(e,Math.min(11,3+Math.abs(i)*.08),e.pos),Xp(e,`collision`,{targetId:n.id}),e.message=`Collision warning.`),n.contact=!0}else n.contact=!1}}}}function jm(e){if(Yp(e)?.kind!==`boss`)return;let t=e.entities.find(e=>e.id===`eclipse-boss`);if(t&&!e.entities.some(e=>e.role===`generator`&&e.hull>0)){if(e.bossPhase===1&&(t.shield<=0||t.hull<=0)){e.bossPhase=t.phase=2,e.message=`Veyr: You’ve killed life support on my command deck. How many of my crew will you sacrifice to save yours?`,t.hull<=0&&(t.hull=110);for(let n of[-1,1])em(e,`wraith`,[t.pos.x+n*125,t.pos.y+n*35,t.pos.z-30]);Xp(e,`boss-phase`,{phase:2}),Zp(e,t.pos,`shield`,`enemy`,3,1)}else e.bossPhase===2&&t.hull<=105&&(e.bossPhase=t.phase=3,t.hull<=0&&(t.hull=45),e.message=`Vale: Escape pods are clear. Hit the exposed reactor before Veyr can jump.`,Xp(e,`boss-phase`,{phase:3}),Zp(e,t.pos,`damage`,`enemy`,3,1))}}function Mm(e){for(let t of e.entities)if(!(t.dead||t.hull>0)){if(t.hull=0,t.dead=!0,t.disabled=!0,t.velocity.set(0,0,0),Zp(e,t.pos,`explosion`,t.team,t.role===`boss`?5:t.radius/8+.5,1.3),Xp(e,`destroyed`,{side:xd(e,t),targetId:t.id,shipId:t.shipId,team:t.team}),t.role===`generator`){let t=e.entities.find(e=>e.role===`generator`&&e.hull>0);if(t){e.message=`One shield link down. The remaining generator is calling its guard back.`;let n=e.entities.find(e=>e.guard===t.pos&&e.hull>0);n&&(n.cooldown=0,n.recallUntil=e.missionElapsed+4)}else e.message=`Both links down. Fire on the Eclipse.`}t.team===`enemy`&&(e.kills++,e.missionKills++,nf(e,t),e.mode!==`story`&&(e.credits+=35,e.message=`Hostile defeated. +35 credits.`))}}function Nm(e,t){if(!e.scanning)return;let n=e.landmarks.find(t=>t.id===e.scanId);if(!n||e.pos.distanceTo(n.pos)>n.radius+25)e.scanning=!1,e.scanProgress=0,e.message=`Scan interrupted. Return to scan range and restart the scan.`;else if(e.scanProgress=kp(e.scanProgress+t/1.6,0,1),e.scanProgress>=1-1e-8){e.scanProgress=1,e.scanning=!1,e.scanned.add(n.id);let t=(e.universe===2?`u2:`:``)+hp[e.sector].id+`:`+n.id;e.discoveries.includes(t)||(e.discoveries.push(t),e.mode!==`story`&&(e.credits+=85)),e.message=n.name+` survey complete.`,e.manualTarget=!1,Zp(e,n.pos,`scan`,`ally`,4,1.2),Xp(e,`scan`,{landmarkId:n.id})}}function Pm(e,t){e.missionStatus===`active`&&(e.status=e.missionStatus=`failed`,e.message=t,e.boosting=!1,e.throttle=0,Xp(e,`failure`,{reason:t}))}function Fm(e){if(e.missionStatus!==`active`)return;let t=Yp(e);if(!t)return;t.id===`shadows`&&(e.storyChoices.shadows=e.alarmsRaised?`traced`:`ghost`),t.id===`first-flight`&&e.linOutcome&&(e.storyChoices[`first-flight`]=e.linOutcome),e.gatePolicy&&(e.storyChoices.gateway=e.gatePolicy),e.signals&&(e.storyChoices[`lost-signals`]=e.signals.route),e.status=e.missionStatus=`success`,e.objectiveProgress=e.objectiveTotal,e.completedMissions.includes(t.id)||(e.completedMissions.push(t.id),e.credits+=t.reward,e.missionRewarded=!0);let n=1<<e.missionIndex;e.pilot.chapters&n||(e.pilot.chapters|=n,e.pilot.stars+=3,e.chapterStars=3),e.message=e.missionIndex===_p.length-1?`Helion Gateway liberated. Campaign complete.`:`Mission accomplished. Return to command to continue.`,Xp(e,`mission-success`,{missionId:t.id,reward:e.missionRewarded?t.reward:0,chapter:t.chapter})}var Im={spawnEnemy:em,createEntity:$p,success:Fm,fail:Pm};function Lm(e,t){if(e.hull<=0){e.hull=0,Zp(e,e.pos,`explosion`,`player`,2.5,1.4),Pm(e,`Your spacecraft has been disabled. Retry from the mission checkpoint.`);return}let n=Yp(e);if(!n)e.objectiveProgress=e.discoveries.length;else{if(n.id!==`lost-signals`)return Vf(e,n,t,Im);if(e.signals)return dp(e,t,em,Pm,Fm);e.scanned.has(n.landmark)&&(e.status=e.missionStatus=`decision`,e.boosting=!1,e.message=`Two signals recovered. Choose which one to follow.`),e.objectiveProgress=e.scanProgress}}function Rm(e,t,n){e.mode!==`story`&&(e.message=n.name+` collected. `+n.effect+` for `+n.seconds+` seconds.`),Zp(e,t.pos,`scan`,`ally`,2,.7),Xp(e,`powerup`,{powerupId:t.id,kind:t.kind,duration:n.seconds})}function zm(e,t,n){if(e.tick++,e.time+=n,e.arrival&&=Math.max(0,e.arrival-n),e.transit)Vd(e,n,pm);else if(e.surface)Ud(e,t,n);else if(e.race){let r=e.race;if(r.countdown>0){let t=Math.ceil(r.countdown);r.countdown=Math.max(0,r.countdown-n),Math.ceil(r.countdown)!==t&&Xp(e,r.countdown?`ui`:`dock`);return}r.elapsed+=n,Xd(e,t,n),km(e,t,n),Zd(e,Pp)}else{rf(e,n,Rm);for(let t=e.effects.length-1;t>=0;t--)e.effects[t].life-=n,e.effects[t].life<=0&&e.effects.splice(t,1);e.hull<=0&&e.missionStatus===`active`&&Lm(e,n),e.missionStatus===`active`&&(e.missionElapsed+=n,e.previousPosition?.copy(e.pos),e.hull>0&&(km(e,t,n),Am(e,n),Om(e,n),jm(e),Mm(e),Nm(e,n)),Lm(e,n),nm(e),df(e),e.speed=e.velocity.length())}}function Bm(e,t,n=fp){if(!e||e.paused||e.missionStatus!==`active`)return[];e._events=[];let r=Up(t);e._acc+=kp(Ap(Number(n),fp),0,.2);let i=0;for(;e._acc>=.016666666566666665&&i<12&&e.missionStatus===`active`;)e._acc=Math.max(0,e._acc-fp),zm(e,r,fp),i++;return e._events}function Vm(e){let t=Yp(e),n=e.entities.find(e=>[`escort`,`carrier`,`shuttle`].includes(e.role)),r=vm(e),i=r&&e.pos.distanceTo(r.pos),a=r?{name:r.name,distance:i,range:_m(r),inRange:i<=_m(r)}:null,o=null;if(e.signals){let{ship:t}=e.signals,n=t.pos.clone().sub(e.pos).applyQuaternion(e.q.clone().invert()),r=n.z>0,i=r?(n.x<0?-1:1)*Math.PI/2:Math.atan2(n.x,n.y);o={name:t.name,distance:n.length(),bearing:i,behind:r}}let s=e.guide&&!e.signals&&!a?{name:e.guide.name||Vp(e.guide.shipId).name,distance:Math.ceil(e.guide.pos.distanceTo(e.pos))}:null,{race:c,transit:l,port:u,surface:d}=e;return{race:c&&{countdown:Math.ceil(c.countdown),index:c.index,count:c.gates.length,time:c.elapsed,place:c.place,missed:c.elapsed<c.missedUntil},transit:l&&{kind:l.kind,progress:l.elapsed/l.duration,destination:l.destination,origin:l.origin,gateway:l.gateway,universe:l.universe,elapsed:l.elapsed},surface:d&&{...d},portDistance:u?Math.round(u.pos.distanceTo(e.pos)):null,stars:e.pilot.stars,samples:e.pilot.samples,universe:e.universe,arrival:e.arrival,guide:s,signal:o,shipId:e.shipId,shipName:Vp(e.shipId).name,mode:e.mode,sector:e.sector,sectorName:hp[e.sector].name,combat:e.mode===`story`?{...gf(e),...Sd(e)}:null,linChoice:e.mode===`story`&&e.missionIndex===0&&e.leg===3&&!e.linOutcome?e.divert?`wing`:`shield`:null,difficulty:e.difficulty,powerups:e.powerups.map(e=>({id:e.id,kind:e.kind,pos:e.pos.toArray()})),weaponBoostSeconds:e.weaponBoostSeconds,time:e.time,speed:e.speed,hull:e.hull,shield:e.shield,energy:e.energy,heat:e.heat,boost:e.boost,boosting:e.boosting,boostCooling:e.boostCooling,throttle:e.throttle,assist:e.assist,missionIndex:e.missionIndex,missionStatus:e.missionStatus,status:e.missionStatus,mission:t,missionTitle:t?.title||`Free Roam`,objective:e.objective,objectiveProgress:e.objectiveProgress,objectiveTotal:e.objectiveTotal,message:e.message,targetId:e.targetId,targetName:e.targetName,targetDistance:e.target?e.pos.distanceTo(e.target):null,distance:e.target?e.pos.distanceTo(e.target):null,enemyCount:e.entities.filter(e=>e.team===`enemy`&&!e.dead&&e.hull>0).length,survey:a,canScan:e.signals?!1:a?a.inRange:e.landmarks.some(t=>e.pos.distanceTo(t.pos)<=_m(t)&&!e.scanned.has(t.id)),canDock:bm(e),scanning:e.scanning,scanProgress:e.scanProgress,docked:e.docked,credits:e.credits,kills:e.kills,discoveries:[...e.discoveries],completedMissions:[...e.completedMissions],bossPhase:e.bossPhase,paused:e.paused,allyHull:n?100*n.hull/n.maxHull:null}}var Hm=[{pos:[2400,1550,-12400],r:1800,kind:`gas`,seed:2186,atmoColor:5636063},{pos:[-1800,1650,-9900],r:460,kind:`moon`,seed:727},{pos:[-720,950,-11500],r:250,kind:`moon`,seed:318}],Um=Object.fromEntries(Object.entries({lock:[`Computer`,`Coordinates confirmed.`],ready:[`Flight`,`Stand by for jump.`],engage:[`Computer`,`Jump drive engaged.`],steady:[`Flight`,`Hold steady.`],approach:[`Computer`,`Approaching destination.`],moons:[`Science`,`Two moons in view.`],home:[`Science`,`Home system in view.`],control:[`Flight`,`Transit complete. You have control.`],guide:[`Flight`,`Select a destination on the galaxy map.`],land:[`Science`,`Drive to the crystals to collect samples.`]}).map(([e,[t,n]])=>[e,{id:e,role:t,text:n}]));function Wm(e){let t=e.elapsed;return e.gateway?t<2?Um.lock:t<4?Um.ready:t<6?Um.engage:t<8?Um.steady:t<10?Um.approach:e.universe===2?Um.moons:Um.home:t<1.8?Um.lock:t<3.6?Um.engage:Um.steady}var Gm=`/allaboutastronomy/assets/deck-B_C8dlU5.webp`,Km=`/allaboutastronomy/assets/warp-BxyhRY4v.webp`,qm=`/allaboutastronomy/assets/gate-1D9umJqJ.webp`,Q=n();function Jm(){for(let e of[Km,qm,Gm])new Image().src=e}var Ym=e=>Math.max(0,Math.min(1,e)),Xm=e=>Ym(e)**2*(3-2*Ym(e)),Zm=Array.from({length:510},(e,t)=>{let n=t*2.39996,r=.022+.4*(t*.754877%1)**2;return{x:r*Math.cos(n),y:r*Math.sin(n),depth:t*.56984%1}});function Qm(e,t,n){let r=e.getContext(`2d`);if(!r)return;let i=e.clientWidth,a=e.clientHeight;if(!i||!a)return;let o=Math.min(window.devicePixelRatio||1,1600/Math.max(i,a));(e.width!==Math.round(i*o)||e.height!==Math.round(a*o))&&(e.width=Math.round(i*o),e.height=Math.round(a*o)),r.setTransform(o,0,0,o,i/2,a/2),r.clearRect(-i/2,-a/2,i,a);let{elapsed:s,duration:c,gateway:l}=t,u=s-(l?4:1.8),d=Xm(u*2.4)*Xm((c-s)*1.5),f=n?1:Xm(u*2),p=l?n?1:Xm((s-6)/2):0,m=l&&!n?Xm((s-10.85)/1.15):0,h=Math.min(a*.336,i*.279);if(e.parentElement.style.setProperty(`--warp`,f*(1-m)),e.parentElement.style.setProperty(`--radius`,h+`px`),e.parentElement.style.setProperty(`--portal`,p*(1-m)),e.parentElement.style.setProperty(`--rim`,p*Xm(m*6)),e.parentElement.style.setProperty(`--depth`,1/(1-.89*m)),e.parentElement.style.opacity=String(Xm(s*3)*Xm((c-s)*2)),n)return;let g=Math.max(a,i*.6),_=.035*s+.85*Math.max(0,u);r.globalCompositeOperation=`lighter`;for(let e of Zm){let t=1.03-(e.depth+_)%1,n=g*e.x/t,o=g*e.y/t;if(Math.abs(n)>i*.74||Math.abs(o)>a*.74)continue;let s=t/(t+.001+d*.12),c=1-p*(1-Xm((Math.hypot(n,o)*s/g-.34)/.09));if(!c)continue;r.globalAlpha=c*Ym((1.03-t)*2)*.83;let l=r.createLinearGradient(n*s,o*s,n,o);l.addColorStop(0,`transparent`),l.addColorStop(.75,p?`#ffb872`:`#69beff`),l.addColorStop(1,`white`),r.strokeStyle=l,r.lineWidth=Math.min(2,.44+.17/t),r.beginPath(),r.moveTo(n*s,o*s),r.lineTo(n,o),r.lineCap=`round`,r.stroke()}}function $m({cue:e=Um.control}){return(0,Q.jsxs)(`div`,{className:`nj-caption`,role:`status`,children:[(0,Q.jsxs)(`b`,{children:[(0,Q.jsx)(`svg`,{width:`22`,height:`16`,viewBox:`0 0 22 16`,"aria-hidden":`true`,children:(0,Q.jsx)(`path`,{stroke:`currentColor`,strokeWidth:`2`,d:`M1 6v4m4-8v12m4-10v8m4-12v16m4-12v8m4-6v4`})}),e.role]}),(0,Q.jsx)(`span`,{children:e.text})]})}function eh({game:e,trip:t,skip:n,pause:r}){let i=(0,o.useRef)(null);(0,o.useEffect)(()=>{let t=matchMedia(`(prefers-reduced-motion: reduce)`),n,r=-1,a=()=>{let o=e.transit;o?.kind===`jump`&&(o.elapsed!==r&&Qm(i.current,o,t.matches),r=o.elapsed,n=requestAnimationFrame(a))};return a(),()=>cancelAnimationFrame(n)},[e]);let{gateway:a,universe:s,origin:c,destination:l,progress:u}=t;return(0,Q.jsxs)(`div`,{className:`nj`,children:[(0,Q.jsxs)(`div`,{className:`nj-scene`,children:[(0,Q.jsx)(`img`,{className:`nj-blue`,src:Km,alt:``}),a&&(0,Q.jsx)(`img`,{className:`nj-gold`,src:qm,alt:``}),a&&(0,Q.jsx)(`div`,{className:`nj-rim`}),(0,Q.jsx)(`canvas`,{ref:i,"aria-hidden":`true`}),(0,Q.jsx)(`img`,{src:Gm,alt:``}),(0,Q.jsx)(`div`,{className:`nj-sight`})]}),(0,Q.jsxs)(`div`,{className:`nj-brand`,children:[(0,Q.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 48 40`,children:[(0,Q.jsx)(`path`,{fill:`currentColor`,d:`M0 5h15l9 13L33 5h15L24 39zm10 5 14 21 14-21h-3L24 26 13 10z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`m24 0 4 6-4 6-4-6z`})]}),` VOIDROIT`]}),(0,Q.jsxs)(`div`,{className:`nj-route`,children:[a?`Universe 0`+(3-s):hp[c].name,` → `,a?`Universe 0`+s:hp[l].name,(0,Q.jsx)(`div`,{role:`progressbar`,"aria-label":`Jump progress`,"aria-valuenow":Math.round(u*100),children:(0,Q.jsx)(`i`,{style:{transform:`scaleX(`+u+`)`}})})]}),(0,Q.jsx)(`div`,{className:`nj-mode`,children:`● Free Roam`}),(0,Q.jsx)($m,{cue:Wm(t)}),(0,Q.jsx)(`button`,{className:`nj-pause`,onClick:r,children:`Pause`}),(0,Q.jsx)(`button`,{className:`nj-skip`,onClick:n,children:`Skip jump »`})]})}var th=e=>e?e.toFixed(2)+` s`:`—`;function nh(){return(0,Q.jsxs)(`svg`,{"aria-hidden":`true`,className:`nv-bot`,viewBox:`0 0 24 20`,shapeRendering:`crispEdges`,children:[(0,Q.jsx)(`path`,{fill:`#ffaf38`,d:`M11 1h2v5h-2zM0 9h24v6H0z`}),(0,Q.jsx)(`path`,{fill:`#f9e5be`,d:`M5 4h14v2h2v10h-3v2H6v-2H3V6h2z`}),(0,Q.jsx)(`path`,{fill:`#1b1524`,d:`M5 7h14v8H5z`}),(0,Q.jsx)(`path`,{fill:`#b7ff4c`,d:`M7 9h3v4H7zm7 0h3v4h-3z`})]})}function rh({pilot:e,save:t,close:n}){return(0,Q.jsx)(`div`,{className:`nf-modal nv-garage`,role:`dialog`,"aria-modal":`true`,"aria-label":`Garage`,children:(0,Q.jsxs)(`section`,{children:[(0,Q.jsxs)(`div`,{className:`nf-eyebrow`,children:[`FLEET WORKSHOP `,(0,Q.jsxs)(`strong`,{children:[`★ `,e.stars]})]}),(0,Q.jsx)(`h2`,{children:`Paint & upgrades`}),(0,Q.jsx)(`p`,{children:`Choose a finish for your fleet. Earn stars by racing, collecting crystals or clearing chapters.`}),(0,Q.jsx)(`div`,{className:`nv-swatches`,children:wd.map((n,r)=>(0,Q.jsxs)(`button`,{"aria-pressed":e.paint===r,onClick:()=>t({...e,paint:r}),children:[(0,Q.jsx)(`i`,{style:{background:`linear-gradient(120deg,`+(n.body||`#efe0bf`)+` 65%,`+(n.trim||`#e74f2c`)+` 65%)`}}),n.name]},n.name))}),Td.map(n=>{let r=e[n.id],i=Dd(r);return(0,Q.jsxs)(`div`,{className:`nv-module`,children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsxs)(`b`,{children:[n.name,` · `,r,`/3`]}),(0,Q.jsxs)(`small`,{children:[n.bonus,` per level`]})]}),(0,Q.jsx)(`button`,{className:`nf-outline`,disabled:r>=3||e.stars<i,onClick:()=>t(Ad(e,n.id)),children:r>=3?`Max`:`Upgrade ★ `+i})]},n.id)}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:n,children:`Back to hangar`})]})})}function ih({sector:e,universe:t,pilot:n,jump:r,close:i}){let[a,s]=(0,o.useState)((e+1)%Cd.length),[c,l]=(0,o.useState)(t),u=c!==t,d=Cd[a],f=Hd(a).filter(e=>n.samples&e.bit).length;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:`Galaxy map`}),(0,Q.jsx)(`div`,{className:`nf-settings-actions`,children:[1,2].map(e=>(0,Q.jsxs)(`button`,{className:`nf-outline`,"aria-pressed":c===e,onClick:()=>l(e),children:[`Universe 0`,e,e===t?` · Here`:``]},e))}),(0,Q.jsxs)(`div`,{className:`nv-chart`,children:[(0,Q.jsx)(`svg`,{viewBox:`0 0 100 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:(0,Q.jsx)(`path`,{d:`M18 60L49 21L80 53Z`,fill:`none`,stroke:`#a89ad9`,strokeWidth:`.6`,strokeDasharray:`2 2`})}),hp.map((t,n)=>(0,Q.jsxs)(`button`,{"aria-pressed":a===n,onClick:()=>s(n),style:{"--tint":Cd[n].color,left:[18,49,80][n]+`%`,top:[60,21,53][n]+`%`},children:[(0,Q.jsx)(`i`,{}),t.name,!u&&e===n&&(0,Q.jsx)(`small`,{children:`YOU ARE HERE`})]},t.id))]}),(0,Q.jsxs)(`div`,{className:`nv-map-detail`,children:[(0,Q.jsxs)(`b`,{children:[d.name,` · `,f,`/3 crystals`]}),(0,Q.jsx)(`p`,{children:c===2?`Twin moons · Peaceful surveys · Shared crystals`:hp[a].description})]}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:()=>r(a,c),children:u?`Cross gateway to `+hp[a].name:e===a?`Return to sector entry`:`Jump to `+hp[a].name}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:i,children:`Resume flight`})]})}function ah({trip:e}){return(0,Q.jsx)(`div`,{className:`nv-descent`,role:`status`,children:(0,Q.jsxs)(`strong`,{children:[e.kind===`landing`?`Landing`:`Taking off`,(0,Q.jsx)(`progress`,{max:`1`,value:e.progress})]})})}var oh=(0,o.memo)(function({sector:e}){let t=[[`#14565b`,`#228477`,`#a9ce87`,`#ecbf75`],[`#3a4679`,`#5368a4`,`#abc5ed`,`#dff9ff`],[`#542339`,`#9e3c31`,`#fe772a`,`#ffcc68`]][e];return(0,Q.jsxs)(`svg`,{viewBox:`0 0 400 230`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[(0,Q.jsx)(`rect`,{width:`400`,height:`230`,fill:`var(--ground)`}),(0,Q.jsx)(`path`,{d:`M0 0H400V22L310 4L207 35L166 24L77 33L0 79ZM0 180L109 150L198 196L320 176L400 204V230H0Z`,fill:t[0],opacity:`.32`}),(0,Q.jsx)(`path`,{d:`M0 0H44L25 34L33 57L19 104L41 113L19 153L0 162ZM400 230H236L264 206L302 213L372 184L385 121L400 99Z`,fill:t[1],stroke:t[2],strokeWidth:`3`}),(0,Q.jsx)(`path`,{d:`M400 230H263L320 220L385 196L400 135ZM0 0H28L13 33L18 56L0 103Z`,fill:t[0]}),e===0?(0,Q.jsx)(`g`,{fill:`#56dbb6`,children:Array.from({length:12},(e,t)=>(0,Q.jsx)(`path`,{d:`M`+t%3*8+` `+(7+t*6)+`h8v1h-8z`},t))}):(0,Q.jsxs)(`g`,{fill:`none`,strokeLinejoin:`bevel`,children:[(0,Q.jsx)(`path`,{d:`M85 -5L134 62L124 102L170 140L96 232M126 99L81 137L44 130M314 -4L313 46L272 72L296 120L277 149L354 204M277 149L309 134L346 148`,stroke:t[0],strokeWidth:`6`}),(0,Q.jsx)(`path`,{d:`M85 -5L134 62L124 102L170 140L96 232M126 99L81 137L44 130M314 -4L313 46L272 72L296 120L277 149L354 204M277 149L309 134L346 148`,stroke:t[2],strokeWidth:`2`})]}),Array.from({length:6},(e,n)=>(0,Q.jsxs)(`g`,{transform:`translate(`+[58,245,330,195,79,353][n]+` `+[130,23,196,93,13,50][n]+`)`,children:[(0,Q.jsx)(`ellipse`,{rx:`20`,ry:`8`,fill:t[0],stroke:t[1],strokeWidth:`3`}),(0,Q.jsx)(`path`,{d:`M-17 0L-12-4L0-6L14-3L17 1L3-2Z`,fill:t[2],opacity:`.55`})]},n)),Array.from({length:82},(e,n)=>(0,Q.jsxs)(`g`,{transform:`translate(`+(n*97+21)%400+` `+(n*n*9+25)%231+`) scale(`+(.3+n%7*.13)+`)`,children:[(0,Q.jsx)(`path`,{d:`M0 0h8l5 3H1z`,fill:`#0b123a55`}),(0,Q.jsx)(`path`,{d:`M0 0l4-4h3l2 4`,fill:t[0]}),(0,Q.jsx)(`path`,{d:`M0 0l4-4h2L4 0`,fill:t[2]})]},n)),(0,Q.jsxs)(`g`,{transform:`translate(200 167)`,children:[(0,Q.jsx)(`path`,{d:`M-30-10L-15-18H15L30-10V10L15 18H-15L-30 10Z`,fill:`#25213a`,stroke:`#d77e45`,strokeWidth:`3`}),(0,Q.jsx)(`ellipse`,{rx:`22`,ry:`12`,stroke:`#ffda74`,fill:`#51445e`,strokeDasharray:`5 3`,strokeWidth:`2`}),(0,Q.jsx)(`path`,{d:`M-12 0H12M0 -8V8`,stroke:`#ffd589`,strokeWidth:`3`}),(0,Q.jsx)(`path`,{d:`M32 -5H54V10H32ZM60-5H78V10H60Z`,fill:`#112442`,stroke:`#c7956e`,strokeWidth:`2`}),(0,Q.jsx)(`path`,{d:`M43 -5V10M32 2H54M69-5V10M60 2H78`,stroke:`#617491`}),(0,Q.jsx)(`path`,{d:`M-44 2h-10v-17h10zM-49-15V-31`,stroke:`#ece3c7`,strokeWidth:`2`,fill:`#211d33`}),(0,Q.jsx)(`path`,{d:`M-50-31h3v4h-3zM-53-12h8v3h-8z`,fill:`#ff9538`})]})]})});function sh({game:e,hud:t,takeoff:n,pause:r}){let{sector:i}=e,a=Cd[i],o=Hd(i).filter(e=>!(t.samples&e.bit));function s(t,n){e.surface&&(e.surface.goal={x:t,y:n})}function c(e){let t=e.currentTarget.getBoundingClientRect();s(Math.max(3,Math.min(97,100*(e.clientX-t.left)/t.width)),Math.max(7,Math.min(92,100*(e.clientY-t.top)/t.height)))}return(0,Q.jsxs)(`section`,{className:`nv-surface`,style:{"--tint":a.color,"--sky":a.sky,"--ground":a.ground},children:[(0,Q.jsxs)(`div`,{className:`nv-surface-head`,children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsxs)(`small`,{children:[`LANDED · `,hp[i].name]}),(0,Q.jsx)(`h2`,{children:a.name})]}),(0,Q.jsxs)(`b`,{children:[`★ `,t.stars]})]}),(0,Q.jsxs)(`div`,{className:`nv-ground`,onPointerDown:c,children:[(0,Q.jsx)(oh,{sector:i}),o.map((e,t)=>(0,Q.jsx)(`button`,{className:`nv-crystal`,"aria-label":`Collect `+a.sample+` `+(t+1),style:{left:e.x+`%`,top:e.y+`%`},onPointerDown:e=>e.stopPropagation(),onClick:()=>s(e.x,e.y),children:`♦`},e.bit)),(0,Q.jsxs)(`svg`,{className:`nv-rover`,style:{left:t.surface.x+`%`,top:t.surface.y+`%`},viewBox:`0 0 36 25`,"aria-label":`Rover`,children:[(0,Q.jsx)(`path`,{d:`M7 6h2V0H7zM1 14h34v9H1z`,fill:`#20172e`}),(0,Q.jsx)(`path`,{fill:`#ffaf27`,d:`M3 10h5V5h17v5h7v7H3z`}),(0,Q.jsx)(`path`,{fill:`#79edff`,d:`M13 7h10v5H13z`}),(0,Q.jsx)(`path`,{fill:`#ffedbc`,d:`M4 19h4v4H4zm11 0h4v4h-4zm11 0h4v4h-4zM6 0h4v3H6z`})]})]}),(0,Q.jsxs)(`div`,{className:`nv-surface-footer`,children:[(0,Q.jsx)(`p`,{children:o.length?`Tap a crystal or drive with arrows · `+(3-o.length)+`/3`:`All crystals collected!`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:r,children:`Pause`}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:n,children:`Take off`})]})]})}function ch({game:e,restart:t,hangar:n}){let r=e.race;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:r.place===1?`You won!`:`Finish · `+r.place+` of 4`}),(0,Q.jsxs)(`p`,{children:[Cd[e.sector].course,` · `,th(r.elapsed),` · +`,r.reward,` ★`]}),(0,Q.jsx)(`div`,{className:`nv-score`,children:[...r.racers,{name:`You`,finished:r.elapsed}].sort((e,t)=>(e.finished||1/0)-(t.finished||1/0)).map((e,t)=>(0,Q.jsxs)(`div`,{children:[(0,Q.jsxs)(`b`,{children:[e.finished?t+1+`. `:``,e.name]}),` `,e.finished?th(e.finished):`On course`]},e.name))}),(0,Q.jsx)(`p`,{children:r.record?`New personal best!`:`Best time · `+th(e.pilot.best[e.sector])}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:t,children:`Race again`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:n,children:`Return to hangar`})]})}function lh({hud:e,muted:t,mode:n}){let r=e.surface?`Tap the crystals to collect stars.`:e.race?`Fly through the green rings. I will help you steer.`:n===`free`?`Select a destination on the galaxy map.`:e.objective?.split(` · `)[0];return(0,o.useEffect)(()=>{let e=window.speechSynthesis;if(n===`free`||t||!r||!e||!window.SpeechSynthesisUtterance)return;let i=e.getVoices().find(e=>e.localService&&e.lang.startsWith(`en`));if(!i)return;let a=new SpeechSynthesisUtterance(r);a.voice=i,a.rate=.94;let o=setTimeout(()=>e.speak(a),350);return()=>{clearTimeout(o),(e.speaking||e.pending)&&e.cancel()}},[r,t,n]),(0,Q.jsxs)(`div`,{className:`nv-tip`,children:[(0,Q.jsx)(nh,{}),(0,Q.jsx)(`span`,{children:r})]})}var uh=e=>Number.isFinite(e)?Math.max(.55,Math.min(1.25,e)):1,dh=new q(0,0,1),fh=new ht,ph=new ht().setFromAxisAngle(new q(1,0,0),-Math.PI/2);function mh(e,t,n=!1){return t.copy(e.q).multiply(fh.setFromAxisAngle(dh,(e.bank||0)*(n?.25:1)+(n?0:mf(e)*.22)))}function hh(e,t=!1){let n=new q,r=new q,i=new q,a=new q,o=new q,s=new q,c=new Rt,l=new ht,u=new q,d=new ht,f=new ht,p=new q,m=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),h,g=1,_=1,v,y=0;return(b,x,S,C,w,T,E,D=1)=>{let O=x===`cockpit`,k=x===`overhead`,A=x!==h,j=!t||m?.matches,M=E||!h||A&&j;A&&!M&&(v=e.fov,_=0),M&&(_=1),h=x;let N=_*_*(3-2*_);_=Math.min(1,_+T/.52);let P=_*_*(3-2*_);g+=(uh(D)-g)*(M?1:1-Math.exp(-T*10)),y+=(+!!b.boosting-y)*(1-Math.exp(-T*5));let F=!j&&!k;if(e.updateProjectionMatrix){let t=(O?77-42*(g-1):k?51:64)+(j||k?0:y*5-ff(b)*4);P<1&&(t=v+(t-v)*P),Math.abs(e.fov-t)>.001&&(e.fov=t,e.updateProjectionMatrix())}mh(b,d,m?.matches),k?i.set(0,Math.max(108,S*7)/g,0):O?i.set(0,Math.max(.8,S*.09),-S*.17).applyQuaternion(b.q):i.set(0,w,C*Math.max(1,.63/e.aspect)/g).applyQuaternion(b.q),k?a.set(0,0,0):O?a.copy(i).addScaledVector(p.set(0,0,-1).applyQuaternion(b.q),110):a.set(0,.5,-Math.max(25,S*.7)).applyQuaternion(b.q);let I=p.set(0,1,0).applyQuaternion(k?ph:O?d:b.q);if(F&&b.mode===`story`){let e=O?-mf(b)*.15:(b.bank||0)*.18+mf(b)*.09;I.applyAxisAngle(s.copy(i).sub(a).normalize(),e)}if(N<1){let e=(P-N)/(1-N);f.setFromRotationMatrix(c.lookAt(n,r,u)),l.setFromRotationMatrix(c.lookAt(i,a,I));let t=s.set(0,0,1).applyQuaternion(f),d=n.dot(t);o.copy(n).addScaledVector(t,-d),t.set(0,0,1).applyQuaternion(l);let p=i.dot(t);o.lerp(i.addScaledVector(t,-p),e),f.slerp(l,e),t.set(0,0,1).applyQuaternion(f),n.copy(o).addScaledVector(t,d+(p-d)*e),r.copy(n).addScaledVector(t,-100),u.set(0,1,0).applyQuaternion(f),P===1&&r.copy(a)}else M||O||k?(n.copy(i),r.copy(a)):(n.lerp(i,1-Math.exp(-T*11)),r.lerp(a,1-Math.exp(-T*14))),u.copy(I);return e.up?.copy(u),e.position.copy(b.pos).add(n),!O&&b.sector!==void 0&&Tm(b,e.position),i.copy(b.pos).add(r)}}var gh=new ht,_h=new q,vh=new q,yh=new q,bh=new q,xh=new ht,Sh=e=>Math.min(1,Math.max(-1,e));function Ch(e){_h.set(0,0,-1).applyQuaternion(e.q),mh(e,gh,globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches),yh.set(0,1,0).applyQuaternion(gh),vh.set(1,0,0).applyQuaternion(gh);let t=e.mode===`multiplayer`?e.entities.find(t=>t.id===e.targetId&&!t.dead&&t.hull>0)?.pos:e.target;return{heading:(360+Math.round(Math.atan2(_h.x,-_h.z)*180/Math.PI))%360,pitch:Math.asin(Sh(_h.y)),bank:Math.atan2(vh.y,yh.y),range:t?Math.round(e.pos.distanceTo(t)):null}}function wh(e,t,n,r){let i=e.clientWidth,a=e.clientHeight;if(!i||!a)return;let o=Math.max(1,Math.min(3,i/440,a/310)),s=Math.round(i/o),c=Math.round(a/o),l=Math.min(1.5,globalThis.devicePixelRatio||1),u=Math.round(i*l),d=Math.round(a*l);(e.width!==u||e.height!==d)&&(e.width=u,e.height=d);let f=e.getContext(`2d`);f.setTransform(u/s,0,0,d/c,0,0),f.clearRect(0,0,s,c);let p=`#060d18`,m=`#1e344a`,h=`#51748a`,g=`#6aabc6`,_=`#ffc46b`,v=`#88e8ff`,y=Math.round(s/2),b=Math.ceil(r/(2*o))+7,x=c-Math.max(48,Math.round(94/o)),{heading:S,bank:C,pitch:w,range:T}=Ch(t);function E(e,t,n,r,i){f.fillStyle=i,f.fillRect(Math.round(e),Math.round(t),Math.round(n),Math.round(r))}function D(e,t,n,r){let i=f.createLinearGradient(e,0,e+t,0);return i.addColorStop(0,p),i.addColorStop(.18,r),i.addColorStop(.46,n),i.addColorStop(1,p),i}function O(e,t,n,r,i,a,o=p){f.beginPath(),f.roundRect(e,t,n,r,i),f.fillStyle=a,f.fill(),f.strokeStyle=o,f.lineWidth=.7,f.stroke()}function k(e,t){f.fillStyle=p,f.beginPath(),f.arc(e,t,1.4,0,2*Math.PI),f.fill(),f.fillStyle=h,f.beginPath(),f.arc(e,t-.2,.8,0,2*Math.PI),f.fill()}function A(e,t,n,r){f.fillStyle=r,f.font=`600 8px ui-monospace,monospace`,f.textAlign=`center`,f.fillText(e,Math.round(t),Math.round(n))}function j(e,t,n,r){O(e-1,t-1,n+2,r+2,3,`#08151f`,h)}let M=s<500;for(let e of[-1,1]){f.save(),f.translate(e===1?0:s,0),f.scale(e,1),f.save(),f.transform(1,0,-.19*s/x,1,.19*s,0),f.fillStyle=D(-7,12,m,h),f.fillRect(-7,0,12,x),f.fillStyle=g,f.fillRect(4,0,.65,x);for(let e=16;e<x;e+=49)k(-1,e);f.restore(),f.beginPath(),f.moveTo(0,x-5),f.bezierCurveTo(45,x-5,80,x+11,y+1,x+11),f.lineTo(y+1,c),f.lineTo(0,c),f.closePath();let t=f.createLinearGradient(0,x,0,c);t.addColorStop(0,h),t.addColorStop(.35,m),t.addColorStop(1,p),f.fillStyle=t,f.fill(),f.lineWidth=1.5,f.strokeStyle=p,f.stroke();for(let e=0;e<5;e++)O(e*6+5,x+11,4,2,1,e%2?p:_);for(let e=5;e<y-b;e+=29)k(e,c-6);f.restore()}E(y-b-3,x,b*2+6,c-x,p),E(y-b,x+2,b*2,c-x,h),E(y-b+2,x+4,b*2-4,c-x,m);for(let e=-1;e<=1;e++)E(y-12+e*29,x+3,24,2,t.boosting?v:_);if(y-b>95&&a>510){let e=x+25,n=y+b+30;j(n-23,e-18,46,38),f.save(),f.beginPath(),f.arc(n,e,14,0,2*Math.PI),f.clip(),f.translate(n,e),f.rotate(-C),f.fillStyle=`#295878`,f.fillRect(-15,-15,30,30),f.fillStyle=`#953e2b`,f.fillRect(-15,w*12,30,30),f.fillStyle=`#a7dff5`,f.fillRect(-15,w*12,30,.6),f.restore(),E(n-10,e,8,1,_),E(n+3,e,8,1,_),E(n,e,1,2,`white`);let r=y-b-30;j(r-23,e-18,46,38),f.strokeStyle=`#598866`,f.beginPath(),f.arc(r,e,16,0,Math.PI*2),f.stroke(),E(r-16,e,33,1,`#355442`),E(r,e-16,1,33,`#355442`),xh.copy(t.q).invert();for(let n of t.entities)n.dead||n.hull<=0||(bh.copy(n.pos).sub(t.pos).applyQuaternion(xh),bh.lengthSq()>1e6||E(r+bh.x*.015-1,e+bh.z*.015-1,3,3,n.team===`enemy`?`#ff5d48`:`#55d6ff`));E(r-1,e-1,3,3,v)}let N=t.angularVelocity,P=t.thrustAxes,F=t.mode===`multiplayer`,I=(e,t)=>Number(n.has(e))-Number(n.has(t)),ee=F?n.has(`fire`)||n.has(`f`):t.cooldown>0,te=F?I(`arrowright`,`arrowleft`)+.4*I(`e`,`q`):-N.y-t.aimOffset.y*6-N.z*.4,ne=F?I(`arrowdown`,`arrowup`):-N.x-t.aimOffset.x*6,re=F?I(`d`,`a`):P.x,ie=F?I(`w`,`s`):P.z;for(let e of[-1,1]){let r=e>0,i=r?Sh(te):re,a=r?Sh(ne):n.has(` `)?1:-ie,o=M?s*.32:Math.min(y-30,Math.max(b+82,s*.29)),l=Math.round(y+e*o+i*8),u=Math.round(x+(M?-12:4)+a*7-(t.boosting&&!r?5:0));f.save(),f.translate(l,u),f.scale(e,1);let d=D(-10,24,`#263951`,`#60768d`),S=D(-10,26,`#25364a`,`#49637b`);O(-7,-7,15,57,4,D(-7,15,m,h)),O(-4,-5,9,4,1.5,r?ee?`#fffa9a`:`#ff6038`:t.boosting?v:_),f.save(),f.translate(4,16),f.rotate(-.51),O(-10,0,23,c-u,6,S),O(-10,3,23,10,2,m),O(-10,6,23,3,1,r?g:_),O(-7,10,17,6,1,p,h),f.restore(),O(-8,2,20,20,6,d);for(let e=0;e<4;e++){let t=-9+4.7*e,n=[2,0,1,3][e];O(t,n,4.7,10,2,d),O(t+.6,n+1,3.5,3.8,1.2,`#71889e`,h)}f.rotate(-.5),O(-15,1,6,13,3,d),O(-14,2,4,4,1,h),f.restore()}let ae=x-16;j(y-61,ae,122,14),A(`HDG `+String(S).padStart(3,`0`),y-30,ae+11,v),A(`RNG `+(T??`---`),y+28,ae+11,`#ffc765`)}var Th=`
float rockHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float stone(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(rockHash(i),rockHash(i+vec2(1,0)),f.x),
             mix(rockHash(i+vec2(0,1)),rockHash(i+1.),f.x),f.y);
}
float terrainNoise(vec2 p){
  mat2 m=mat2(1.63,1.18,-1.18,1.63);
  return .52*stone(p)+.26*stone(m*p)+.14*stone(m*m*p)+.08*stone(m*m*m*p);
}
vec3 ramp(vec3 c,float steps){
  return max(c+vec3((rockHash(gl_FragCoord.xy)-.5)*.001),0.);
}`;function Eh(e,t){let n=2*Qu/40,r=new so(2*Qu,2*Qu,n,n);r.rotateX(-Math.PI/2);let i=r.attributes.position;for(let t=0;t<i.count;t++)i.setY(t,nd(e,i.getX(t),i.getZ(t)));return r.computeVertexNormals(),new oi(r,new xo({uniforms:{ice:{value:e===1},sun:{value:t},clock:{value:0}},vertexShader:`
      varying vec3 point;
      varying vec3 slope;
      void main(){
        point=position; slope=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 point;
      varying vec3 slope;
      uniform bool ice;
      uniform vec3 sun;
      uniform float clock;
      ${Th}
      void main(){
        vec3 p=point;
        vec3 n=normalize(mix(normalize(cross(dFdx(p),dFdy(p))),normalize(slope),ice?.18:.5));
        vec3 eye=normalize(cameraPosition-p);
        float dist=length(cameraPosition-p);
        float lit=max(0.,dot(n,normalize(sun+vec3(0.,.57,0.))));
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
        vec2 uv=(p.xz+p.y*vec2(.42,.78))*.012;
        float weather=terrainNoise(uv);
        float strata=terrainNoise(vec2(uv.x+uv.y,p.y*.08+weather*4.));
        float grit=stone(uv*27.);
        float seam=abs(terrainNoise(uv*.49+weather*.7)-.46);
        float aa=max(fwidth(seam),.002);
        vec3 col,air;
        if(ice){
          air=vec3(.068,.148,.24);
          float cap=smoothstep(-245.,100.,p.y+120.*strata+54.*n.y);
          col=mix(vec3(.016,.042,.093),vec3(.063,.28,.36),strata);
          col=mix(col,vec3(.68,.84,.95),cap*smoothstep(.3,.8,n.y+weather*.19));
          col*=.32+.81*lit;
          col+=vec3(.07,.47,.74)*rim*.38;
          col+=vec3(.15,.54,.74)*exp(-seam*85.)*(1.-cap)*.27;
        }else{
          air=vec3(.082,.063,.081);
          float pool=1.-smoothstep(-322.,-302.,p.y+weather*31.);
          float fissure=(1.-smoothstep(.001,.009+aa,seam))*.008/(aa+.006);
          float heat=max(pool,fissure)*smoothstep(.17,.62,strata+.12*sin(clock*.7+weather*13.));
          col=mix(vec3(.009,.013,.021),vec3(.134,.105,.102),strata*strata);
          col*=.54+lit*.8;
          col+=vec3(.78,.062,.004)*heat+vec3(.32,.15,.013)*heat*heat;
          col+=vec3(.15,.018,.002)*exp(-seam*29.)*strata;
          col+=vec3(.052,.064,.09)*rim*lit;
        }
        col*=.87+.23*weather+.12*grit;
        float haze=smoothstep(60.,4200.,dist);
        col=mix(col,air,haze*.91);
        gl_FragColor=vec4(ramp(col,52.),1.);
        #include <colorspace_fragment>
      }`}))}function Dh(){let e=new vi(new ao(1,1),new xo({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 p;
      varying vec3 local;
      void main(){
        local=position;
        vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        p=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 p;
      varying vec3 local;
      ${Th}
      void main(){
        float dist=distance(cameraPosition,p);
        float opacity=smoothstep(150.,450.,dist)*(1.-smoothstep(1250.,2650.,dist));
        float sun=clamp(.45+local.y*.56-local.x*.28,0.,1.);
        vec3 shade=mix(vec3(.36,.29,.45),vec3(1.,.77,.55),sun);
        float edge=1.-smoothstep(.6,.96,length(local.xy));
        float wisps=terrainNoise(p.xz*.008+vec2(.003,.017)*p.y);
        gl_FragColor=vec4(shade,opacity*edge*wisps*.47);
        #include <colorspace_fragment>
      }`}),324),t=new fn;for(let n=0;n<36;n++){let r=n*2.39996,i=580+Ku(n,0,92)*1640;for(let a=0;a<9;a++){let o=Ku(n,a,47),s=35+o*72;t.position.set(i*Math.cos(r)+(a-4)*42,130+Ku(n,4,7)*201+33*o+23*Ku(n,a,177),i*Math.sin(r)+Ku(a,n,97)*103),t.scale.set(s,s*(.25+.3*o),s*.84),t.updateMatrix(),e.setMatrixAt(n*9+a,t.matrix)}}return e}var Oh=`
  if(sector==1){
    float a=atan(d.x,-d.z);
    float curtain=.22+.097*sin(4.*a+time*.048)+.04*sin(13.*a+time*.12);
    float strands=.53+.23*sin(a*87.+time*.13)+.12*sin(a*213.+.019*time);
    float light=exp(-abs(d.y-curtain)*(d.y>curtain?8.:30.));
    c+=mix(vec3(.012,.61,.43),vec3(.34,.089,.63),smoothstep(.11,.4,d.y))*strands*light;
    c+=vec3(.066,.16,.31)*exp(-abs(d.y)*5.);
  }
  if(sector==2){
    c*=.52;
    float dust=terrainNoise(d.xy*4.+d.z*2.);
    c+=mix(vec3(.028,.049,.085),vec3(.23,.059,.016),dust)*exp(-abs(d.y)*4.);
    float r=length(d-sun)/.089;
    if(r<5.){
      vec3 side=normalize(cross(sun,vec3(0.,1.,0.)));
      vec2 uv=vec2(dot(d,side),dot(d,cross(side,sun)));
      vec2 ray=uv/max(length(uv),.0001);
      float streamer=terrainNoise(ray*7.+r*.34);
      float filament=stone(ray*80.+r*.72);
      float h=max(0.,r-1.);
      float corona=exp(-h*(6.5-5.*streamer))*(.1+.42*streamer*streamer+.08*filament);
      c+=vec3(.72,.87,1.)*corona+vec3(1.,.77,.48)*exp(-h*39.);
      c+=vec3(.95,.65,.29)*exp(-length(uv-vec2(.073,.051))*250.);
      c=mix(vec3(.002,.004,.009),c,smoothstep(.986,1.,r));
    }
  }`;function kh(e,t){let n=new pn,r=new fn;function i(i,a,o,s,c,l=!1){let u=new vi(i,l?new Jr({color:a,toneMapped:!1}):new Co({color:a,metalness:e===2?.77:.33,roughness:.29,flatShading:!0}),t.length);t.forEach((e,t)=>{r.position.set(e.x,e.base+e.height*o,e.z),r.scale.set(e.radius*s,e.height*c,e.radius*s),r.rotation.y=t*.71,r.updateMatrix(),u.setMatrixAt(t,r.matrix)}),n.add(u)}let a=(e=1,t=1,n=12)=>new Ri(e,t,1,n);if(e===1)i(a(.74,1,5),5223146,.375,1,.75),i(a(0,.74,5),0xc2fcff,.875,1,.25),i(a(.755,.79,5),8978431,.729,1,.029,!0);else{i(a(.82,1,8),4274766,.4,1,.8),i(a(),2367275,.88,.67,.24),i(a(),6644082,.96,.76,.052),i(a(),0xff8437,.993,.64,.014,!0);for(let e of[.23,.45,.74])i(a(1,1,8),8214868,e,1.03,.073),i(a(1,1,8),0xffbc63,e+.024,1.04,.015,!0);i(a(1,1,8),4274504,.79,1.09,.023);for(let e=0;e<6;e++){let t=a(1,1,6),n=e*Math.PI/3;t.scale(.055,1,.055),t.translate(.92*Math.cos(n),0,.92*Math.sin(n)),i(t,0x9f6b50,.4,1,.72)}for(let e=0;e<5;e++)i(a(1,1,14),5333369,.55+e*.035,1.015,.016)}return n}var Ah=class extends Sn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Ii;e.deleteAttribute(`uv`);let t=new Co({side:1}),n=new Co,r=new ls(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new oi(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new vi(e,n,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new oi(e,jh(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new oi(e,jh(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new oi(e,jh(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new oi(e,jh(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new oi(e,jh(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new oi(e,jh(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function jh(e){return new To({color:0,emissive:0xffffff,emissiveIntensity:e})}var Mh=new q;function Nh(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Mh.copy(t),Mh[r]=0,Mh.normalize();let l=.5*o/(o+s),u=1-Mh.angleTo(e)/c;return Math.sign(Mh[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ph=class e extends Ii{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new q,c=new q,l=new q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Nh(m,c,`z`,`y`,i,n),f[a+1]=1-Nh(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Nh(m,c,`z`,`y`,i,n),f[a+1]=1-Nh(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Nh(m,c,`x`,`z`,i,e),f[a+1]=Nh(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Nh(m,c,`x`,`z`,i,e),f[a+1]=1-Nh(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Nh(m,c,`x`,`y`,i,e),f[a+1]=1-Nh(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Nh(m,c,`x`,`y`,i,e),f[a+1]=1-Nh(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Fh(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new gr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ih(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ih(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ih(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new tr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Lh=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m=!0)=>({id:e,name:t,role:n,class:n,faction:r,color:i,engineColor:a,size:o,length:o,hull:s,shield:c,shields:c,maxHull:s,maxShield:c,speed:l,maxSpeed:l,turn:u,acceleration:d,thrust:d,mass:o*2,damage:f,range:e===`eclipse`?700:e===`executioner`?550:350,boost:e===`spectre`||e===`wraith`?1.9:1.55,cost:e===`spectre`?0:Math.round(o*25),description:p,playable:m}),Rh=[Lh(`spectre`,`V-01 Spectre`,`Light interceptor`,`Aurora Vanguard`,`#ff6228`,`#ffbe51`,12,100,90,178,2.25,54,19,`Fast, precise interceptor with swept flight surfaces, twin engines and agile handling.`),Lh(`titan`,`V-07 Titan`,`Heavy gunship`,`Aurora Vanguard`,`#f3aa62`,`#ffb66c`,13,180,135,125,1.35,38,33,`Heavily armored strike craft with three thrusters and reinforced side batteries.`),Lh(`horizon`,`V-12 Horizon`,`Survey spacecraft`,`Aurora Vanguard`,`#83e2c2`,`#75f5db`,14,120,150,146,1.6,42,15,`Long-range exploration craft equipped with sensor arrays, cargo pods and redundant propulsion.`),Lh(`leviathan`,`V-90 Leviathan`,`Fleet carrier`,`Aurora Vanguard`,`#9bc9fd`,`#8dccff`,90,1700,1150,75,.45,16,56,`Massive carrier with launch bays, defensive emplacements and an illuminated docking spine.`),Lh(`wraith`,`D-03 Wraith`,`Pursuit fighter`,`Obsidian Dominion`,`#ff646e`,`#ff4659`,11.5,80,70,186,2.35,59,17,`Dark, forked-wing pursuit fighter built for close-range raids.`),Lh(`ravager`,`D-09 Ravager`,`Siege bomber`,`Obsidian Dominion`,`#f38163`,`#ff7245`,15,170,90,109,1.15,31,38,`Large armored bomber with a segmented hull, twin assault pods and heavy ordnance.`),Lh(`executioner`,`D-40 Executioner`,`Battle cruiser`,`Obsidian Dominion`,`#e66e78`,`#ff4158`,68,1050,750,83,.58,21,48,`Towering siege cruiser with stepped armor, side batteries and a dorsal command blade.`),Lh(`eclipse`,`D-99 Eclipse`,`Command dreadnought`,`Obsidian Dominion`,`#ff596d`,`#ff3b60`,116,2500,1600,60,.36,14,80,`A monumental flagship with a divided prow, protected reactor and layered defensive armor.`)],zh=e=>Rh.find(t=>t.id===e)||Rh[0],Bh=(e,t=.65,n=.34,r={})=>new Co({color:e,metalness:t,roughness:n,...r}),Vh=(e,t=1.9)=>Bh(e,.04,.28,{emissive:e,emissiveIntensity:t}),Hh=e=>e*Math.PI/180,Uh;function Wh(){if(Uh)return Uh;let e=new Uint8Array(1048576),t=new Uint8Array(1048576),n=new Uint8Array(1048576);for(let r=0;r<512;r++)for(let i=0;i<512;i++){let a=(r*512+i)*4,o=Math.floor(r/64),s=o%2*32,c=(i+s)%128,l=c<2||r%64<2,u=(c===8||c===119)&&(r%64==8||r%64==55),d=(i*73+r*131+i*r*17)%31/31,f=(Math.floor((i+s)/128)*13+o*7)%19,p=l?117:u?177:229+f+d*6;e[a]=e[a+1]=e[a+2]=p,e[a+3]=255,t[a]=t[a+1]=t[a+2]=l?210:150+d*35,t[a+3]=255,n[a]=n[a+1]=n[a+2]=l?80:u?155:128+d*3,n[a+3]=255}let r=e=>{let t=new li(e,512,512);return t.wrapS=t.wrapT=s,t.magFilter=p,t.minFilter=h,t.generateMipmaps=!0,t.needsUpdate=!0,t.userData.sharedShipTexture=!0,t};return Uh={map:r(e),roughnessMap:r(t),bumpMap:r(n)},Uh.map.colorSpace=Be,Uh}function Gh(e,t=.32,n=.48){return Bh(e,t,n,{...Wh(),bumpScale:.036,envMapIntensity:1.65})}function Kh(e,t){let n=e.faction===`Obsidian Dominion`;return{hull:Gh(t?.body||(n?`#534257`:`#eddfbe`),.38,.53),armor:Gh(t?.trim||(n?`#826071`:`#fff6dc`),.26,.45),mid:Gh(n?`#35293b`:`#934032`,.5,.5),dark:Bh(n?`#0c1017`:`#1c2c38`,.65,.46),steel:Bh(n?`#737b86`:`#8fabb6`,.9,.31),accent:Bh(t?.trim||e.color,.45,.35),muted:Bh(n?`#962440`:`#b64624`,.6,.44),glass:new wo({color:n?`#5d2738`:`#153946`,metalness:.35,roughness:.08,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:2.2,emissive:n?`#41101b`:`#0a2635`,emissiveIntensity:.16}),light:Vh(t?.jet||e.engineColor,.65),signal:Vh(n?`#ffc3a0`:`#fff5d3`,.95),navGreen:Vh(`#47f9c0`,1.5),navRed:Vh(`#ff3954`,1.5)}}var qh=new Rt,Jh=new q,Yh=new q,Xh=new ht,Zh=new Jt;function Qh(e){if(e.attributes.normal||e.computeVertexNormals(),!e.attributes.uv){let t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let i=Math.abs(n.getX(e)),a=Math.abs(n.getY(e)),o=Math.abs(n.getZ(e));r[e*2]=(i>a&&i>o?t.getZ(e):t.getX(e))*.32,r[e*2+1]=(a>o&&a>i?t.getZ(e):t.getY(e))*.32}e.setAttribute(`uv`,new ir(r,2))}if(e.index){let t=e.toNonIndexed();return e.dispose(),t}return e}var $h=class{constructor(e,t){this.group=e,this.m=t,this.batches=new Map,this.glows=[],this.sockets=[]}static(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=Qh(e);qh.compose(Jh.set(...n),Xh.setFromEuler(Zh.set(...r)),Yh.set(...i)),a.applyMatrix4(qh),this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push(a)}box(e,t,n,r=[0,0,0]){this.static(Math.min(...t)>.14&&Math.max(...t)>.65?new Ph(...t,1,Math.min(.045,Math.min(...t)*.18)):new Ii(...t),e,n,r)}sphere(e,t,n,r=18){this.static(new lo(1,r,Math.max(8,r/2)),e,t,[0,0,0],n)}cyl(e,t,n,r,i,a=[Math.PI/2,0,0],o=14){this.static(new Ri(t,n,r,o),e,i,a)}torus(e,t,n,r,i=[0,0,0],a=8,o=28){this.static(new fo(t,n,a,o),e,r,i)}plate(e,t,n=0,r=.15,i=.06){let a=new va;t.forEach(([e,t],n)=>n?a.lineTo(e,-t):a.moveTo(e,-t)),a.closePath(),this.static(new no(a,{depth:r,bevelEnabled:i>0,bevelThickness:i,bevelSize:i,bevelSegments:1,steps:1,curveSegments:1}),e,[0,n,0],[-Math.PI/2,0,0])}fin(e,t,n,r,i,a,o=.25){let s=new va;s.moveTo(0,0),s.lineTo(.13,i*.82),s.lineTo(a*.42,i),s.lineTo(a,0),s.closePath(),this.static(new no(s,{depth:.11,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,steps:1}),e,[n,.44,r],[0,Math.PI/2,t*o])}hull(e,t){let n=e.map(([e,t,n,r,i=0,a=0])=>[[-.57*t,n,e],[.57*t,n,e],[t,.38*n,e],[t,-.38*r,e],[.57*t,-r,e],[-.57*t,-r,e],[-t,-.38*r,e],[-t,.38*n,e]].map(e=>[e[0]+i,e[1]+a,e[2]])),r=new Map,i=(e,t,n,i)=>{r.has(e)||r.set(e,[]),r.get(e).push(...t,...n,...i)};for(let e=0;e<n.length-1;e++)for(let r=0;r<8;r++){let a=(r+1)%8,o=n[e][r],s=n[e][a],c=n[e+1][r],l=n[e+1][a],u=t[r]||t[0];i(u,o,l,s),i(u,o,c,l)}let a=n[0],o=n[n.length-1],s=t[8]||t[0];for(let e=1;e<7;e++)i(s,a[0],a[e],a[e+1]),i(s,o[0],o[e+1],o[e]);for(let[e,t]of r){let n=new gr().setAttribute(`position`,new ir(t,3));n.computeVertexNormals(),this.static(n,e)}}socket(e,t,n=!1){let r=new fn;return r.name=e,r.position.set(...t),r.userData.engineSocket=n,this.group.add(r),n&&this.sockets.push(r),r}glow(e,t,n,r=[0,0,0],i=null,a=2.7){let o=new oi(t,Vh(i||this.m.light.color,a));return o.name=e,o.position.set(...n),o.rotation.set(...r),o.userData.engine=!0,this.group.add(o),this.glows.push(o),o}finish(){for(let[e,t]of this.batches){let n=Fh(t,!1);if(!n)throw Error(`Unable to combine spacecraft geometry`);let r=new oi(n,e);r.name=`ship_surface_`+this.group.children.length,r.castShadow=!0,r.receiveShadow=!0,this.group.add(r),t.forEach(e=>e.dispose())}this.batches.clear()}},eg=e=>[e.armor,e.hull,e.hull,e.mid,e.dark,e.mid,e.hull,e.hull,e.dark],tg=e=>[e.mid,e.dark,e.dark,e.dark,e.dark,e.dark,e.dark,e.dark,e.steel],ng=e=>[e.glass,e.glass,e.dark,e.dark,e.dark,e.dark,e.dark,e.glass,e.dark];function rg(e,t,n,r,i,a,o,s=!1){let c=e.m,l=r-a*.52;s?(e.hull([[r-a,i*.72,i*.66,i*.66,t,n],[r-a*.8,i,i*.91,i*.91,t,n],[r-.18,i,i*.9,i*.9,t,n]],tg(c)),e.hull([[r-a*.82,i*.94,i*.88,i*.9,t,n],[r-a*.55,i*1.07,i,i,t,n]],[c.hull,c.steel,c.mid,c.dark,c.dark,c.dark,c.mid,c.steel,c.dark])):(e.cyl(c.dark,i*.95,i*.7,a*.92,[t,n,l],[Math.PI/2,0,0],14),e.cyl(c.hull,i*1.04,i*.9,a*.42,[t,n,r-a*.55],[Math.PI/2,0,0],14)),e.cyl(c.steel,i*.95,i*1.08,.24,[t,n,r-.2],[Math.PI/2,0,0],16),e.torus(c.dark,i*.78,i*.15,[t,n,r+.01]),e.torus(c.steel,i*.88,i*.05,[t,n,r+.095]),e.torus(c.light,i*.67,i*.041,[t,n,r+.1],[0,0,0],6,24),e.cyl(c.dark,i*.69,i*.68,.11,[t,n,r+.055],[Math.PI/2,0,0],16),e.glow(`engine_core_`+o,new Ri(i*.48,i*.43,.075,20),[t,n,r+.118],[Math.PI/2,0,0],null,.82),e.glow(`engine_hot_`+o,new Ri(i*.19,i*.17,.052,12),[t,n,r+.165],[Math.PI/2,0,0],null,1),e.socket(`engine_main_`+o,[t,n,r+.2],!0);for(let o=0;o<12;o++){let s=o*Math.PI/6;e.box(o%3==0?c.steel:c.mid,[i*.12,i*.21,a*.23],[t+Math.cos(s)*i*.96,n+Math.sin(s)*i*.96,r-.08],[0,0,s-Math.PI/2])}for(let o=0;o<8;o++){let s=o*Math.PI/4;e.box(c.mid,[i*.13,i*.29,a*.3],[t+Math.cos(s)*i*.88,n+Math.sin(s)*i*.88,r-a*.33],[0,0,s+Math.PI/2])}}function ig(e,t,n,r,i,a,o=1){let s=e.m;e.box(s.dark,[i,.036,.19*a+.14],[t,n,r]);for(let c=0;c<a;c++)e.box(s.steel,[i*.84,.04,.045],[t,n+.026,r+(c-(a-1)/2)*.19],[0,o*.08,.02])}function ag(e,t,n,r,i=.16,a=`L`){let o=e.m;e.cyl(o.dark,i*1.35,i*1.35,1.04,[t,n,r+.55],[Math.PI/2,0,0],10),e.cyl(o.steel,i*.66,i*.88,1.1,[t,n,r-.15],[Math.PI/2,0,0],10),e.cyl(o.mid,i*1.1,i*1.1,.22,[t,n,r-.75],[Math.PI/2,0,0],10),e.torus(o.dark,i*.65,i*.17,[t,n,r-.875]),e.socket(`weapon_`+a,[t,n,r-.9])}function og(e,t,n,r,i){let a=e.m;e.cyl(a.dark,.095,.16,i,[t,n+i*.5,r],[0,0,0],8),e.sphere(a.signal,[t,n+i,r],[.11,.09,.11],8)}function sg(e,t,n,r=.028){e.plate(e.m.accent,t,n,r,.012)}function cg(e,t,n,r,i=.031,a=e.m.mid){let o=n[0]-t[0],s=n[1]-t[1],c=Math.hypot(o,s);if(c<.005)return;let l=-s/c*i*.5,u=o/c*i*.5;e.plate(a,[[t[0]+l,t[1]+u],[n[0]+l,n[1]+u],[n[0]-l,n[1]-u],[t[0]-l,t[1]-u]],r,.012,0)}function lg(e,t,n,r,i,a=.29,o=.045){for(let s=0;s<i;s++)e.cyl(e.m.steel,o*.75,o,.03,[t,n,r+s*a],[0,0,0],6)}function ug(e,t,n,r,i,a,o=0){let s=e.m;e.box(s.dark,[i,.028,a],[t,n,r],[0,o,0]),e.box(s.hull,[i*.81,.026,a*.84],[t,n+.022,r],[0,o,0])}function dg(e){let t=e.m;e.hull([[-5.98,.12,.08,.09],[-4.85,.48,.22,.23],[-2.68,.84,.48,.4],[-.7,1.25,.81,.58],[2.78,1.38,.76,.66],[4.46,.96,.45,.49],[5.15,.61,.22,.31]],eg(t)),e.hull([[-4,.17,.06,.07,0,.29],[-2.5,.62,.19,.1,0,.47],[-.9,.91,.43,.13,0,.71],[.65,.9,.4,.13,0,.78],[1.4,.54,.13,.1,0,.75]],ng(t)),e.box(t.steel,[.06,.065,1.53],[0,1.17,-.31]),e.box(t.accent,[.2,.045,.96],[0,.33,-3.56]),e.box(t.dark,[.79,.25,1.55],[0,.71,2.88]),e.box(t.accent,[.39,.08,1.23],[0,.86,2.87]),ig(e,0,.91,3.05,.52,5);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(.84,-2.2),i(3.12,-.75),i(5.06,2.69),i(4.29,4.7),i(1.06,3.18)],-.16,.23,.14),e.plate(t.hull,[i(.92,-2.03),i(2.95,-.65),i(4.95,2.7),i(4.2,4.33),i(1.12,3.13)],.11,.15,.09),e.plate(t.armor,[i(1.28,-1.46),i(2.85,-.27),i(4.11,2.04),i(3.5,2.16),i(1.26,.66)],.31,.095,.035),e.plate(t.mid,[i(3.5,.67),i(4.8,2.7),i(4.26,4.05),i(3.6,2.75)],.31,.065,.035),sg(e,[i(3.14,.17),i(3.36,.4),i(4.6,2.72),i(4.39,2.85)],.4),sg(e,[i(1.42,1.95),i(2.34,2.44),i(2.43,2.74),i(1.48,2.48)],.41),cg(e,i(1.43,-.7),i(2.28,-.1),.46,.026),cg(e,i(1.36,.45),i(2.5,.99),.45,.031),cg(e,i(2.97,.06),i(3.54,1.16),.46,.026),cg(e,i(3.99,2.45),i(3.6,3.46),.42,.031),cg(e,i(2.79,2.96),i(3.57,3.61),.355,.032,t.dark),ug(e,n*3.4,.43,1.58,.28,.48,n*.37),lg(e,n*1.48,.31,1.14,4,.24,.034),e.hull([[-.39,.3,.35,.25,n*2.1,0],[.36,.64,.56,.5,n*2.1,0],[2.82,.74,.6,.54,n*2.1,0],[4.03,.56,.4,.39,n*2.1,0]],eg(t)),rg(e,n*2.1,-.03,5.03,.64,2.2,r),ag(e,n*3.64,.18,.43,.135,r),ig(e,n*2.1,.67,1.86,.49,5,n),e.plate(t.dark,[i(.55,1.18),i(.78,1.3),i(.78,2.81),i(.55,2.68)],.89,.04,.026),e.box(t.hull,[.14,.64,.79],[n*4.55,.51,3.15],[0,n*.28,n*.3]),e.box(t.accent,[.12,.16,.54],[n*4.57,.79,3.18],[0,n*.28,n*.3]),e.sphere(n<0?t.navRed:t.navGreen,[n*4.91,.28,2.68],[.075,.075,.075],8),e.box(t.signal,[.065,.04,.45],[n*1.12,.74,.75])}for(let n of[-1,1])e.fin(t.hull,n,n*2.42,2.15,1.38,2.1,.36),e.fin(t.accent,n,n*2.44,2.27,1.2,.31,.36),e.box(t.dark,[.075,.075,1.34],[n*.72,1.12,-.25],[0,n*.12,n*.22]),e.box(t.signal,[.14,.06,.09],[n*.51,.27,-3.1]);e.socket(`camera_cockpit`,[0,1.15,-1.2]),e.socket(`camera_chase`,[0,5.2,15]),e.socket(`dock_port`,[0,-.6,2])}function fg(e){let t=e.m;e.hull([[-5.7,.45,.27,.22],[-4.92,1.24,.55,.43],[-2.9,1.66,.66,.72],[.1,1.89,.94,.82],[3.45,2.08,.78,.76],[4.84,1.24,.46,.54]],eg(t)),e.hull([[-3.77,.39,.13,.14,0,.63],[-2.75,.87,.43,.1,0,.69],[-.9,1.11,.49,.14,0,.86],[.03,.72,.22,.1,0,.94]],ng(t)),e.box(t.steel,[.08,.055,1.33],[0,1.38,-1.8]),e.plate(t.armor,[[-.6,-.45],[.6,-.45],[.98,.67],[.98,2.88],[-.98,2.88],[-.98,.67]],.95,.21,.08),e.plate(t.accent,[[-.2,.23],[.2,.23],[.43,.95],[.43,2.18],[-.43,2.18],[-.43,.95]],1.27,.035,.012),ig(e,0,1.35,1.35,.62,6),rg(e,0,-.1,5.56,.69,2.47,`C`,!0);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(1.24,-3.42),i(4.2,-2.04),i(4.68,1.65),i(3.72,3.62),i(1.29,3.52)],-.31,.45,.15),e.plate(t.armor,[i(1.44,-3.2),i(4,-1.83),i(4.47,1.62),i(3.51,3.35),i(1.53,3.27)],.25,.36,.12),e.hull([[-3.95,.41,.41,.42,3.18*n,.07],[-2.8,.99,.75,.61,3.18*n,.07],[.25,1.11,.84,.68,3.18*n,.07],[3.62,.89,.72,.64,3.18*n,.07],[4.3,.76,.46,.52,3.18*n,.07]],eg(t)),e.plate(t.hull,[i(2.32,-2.7),i(3.87,-2.42),i(4.15,-.41),i(2.24,-.58)],.91,.14,.06),sg(e,[i(2.4,-1.53),i(3.91,-1.42),i(4.04,-1),i(2.33,-1.07)],1.13),e.plate(t.mid,[i(2.33,.2),i(4.05,.31),i(3.83,2.19),i(2.43,2.28)],.99,.1,.06),ig(e,n*3.18,1.18,1.16,1.23,8,n),cg(e,i(2.45,-2.4),i(3.77,-2.34),1.13,.038),cg(e,i(2.36,-.92),i(3.91,-.8),1.13,.025),lg(e,n*2.42,1.1,-2.24,4,.31,.049),lg(e,n*3.93,1.1,-2.18,3,.37,.049),ug(e,n*2.61,1.16,2.75,.46,.46),ug(e,n*3.74,1.16,2.76,.4,.46),rg(e,n*3.18,-.06,5.49,.79,2.5,r,!0),ag(e,n*3.3,.36,-3.38,.25,r),ag(e,n*1.46,-.24,-3.05,.19,r+`_INNER`),e.box(t.dark,[.34,.52,1.22],[n*4.4,.41,.93],[0,n*.12,n*.25]),e.box(t.signal,[.17,.065,.36],[n*4.38,.76,.91]),e.sphere(n<0?t.navRed:t.navGreen,[n*4.45,.19,1.72],[.1,.09,.1],8)}for(let n of[-1,1])e.fin(t.armor,n,n*3.51,2.29,.98,1.65,.15),e.box(t.dark,[.42,.35,1.44],[n*1.2,-.86,-1.35]),e.box(t.steel,[.24,.08,.83],[n*1.2,-1.05,-1.35]);e.socket(`camera_cockpit`,[0,1.32,-1.8]),e.socket(`camera_chase`,[0,6.5,18]),e.socket(`dock_port`,[0,-.86,1.7])}function pg(e){let t=e.m;e.sphere(t.mid,[0,-.06,-2.35],[3,.47,2.3],48),e.sphere(t.armor,[0,.09,-2.38],[2.9,.43,2.22],48),e.sphere(t.hull,[0,.26,-2.34],[2.42,.34,1.89],40);for(let n of[-1,1])e.box(t.dark,[.15,.7,2.9],[n*3.73,.4,.97],[0,0,-n*.42]),e.hull([[-1.6,.24,.24,.19,n*4.15,.95],[-.7,.4,.35,.31,n*4.15,.95],[3,.4,.31,.3,n*4.15,.95],[3.7,.23,.22,.22,n*4.15,.95]],eg(t)),e.box(t.light,[.055,.09,2.35],[n*4.54,1.05,1.05]),e.box(t.accent,[.3,.055,1.64],[n*4.15,1.32,.85]),rg(e,n*4.15,.95,4.15,.33,1.05,n<0?`SURVEY_L`:`SURVEY_R`);e.hull([[-5.77,.28,.18,.18],[-4.87,1.38,.6,.54],[-2.95,1.8,.74,.72],[.23,1.38,.8,.78],[3.5,1.26,.66,.64],[4.8,.56,.37,.37]],eg(t)),e.hull([[-4.88,.35,.1,.09,0,.56],[-4.19,1,.35,.08,0,.68],[-2.95,1.34,.46,.1,0,.77],[-1.98,.77,.19,.11,0,.76]],ng(t)),e.box(t.steel,[.045,.065,1.4],[0,1.19,-3.42]),e.box(t.dark,[1.18,.29,3.22],[0,.79,1.82]),e.plate(t.armor,[[-.52,-.5],[.52,-.5],[.93,.48],[.82,3.16],[-.82,3.16],[-.93,.48]],.92,.13,.06),e.torus(t.steel,.7,.063,[0,1.18,1.1],[Math.PI/2,0,0],8,32),e.cyl(t.dark,.56,.45,.18,[0,1.13,1.1],[0,0,0],24),e.cyl(t.hull,.54,.12,.12,[0,1.5,1.1],[Hh(13),0,0],24),e.cyl(t.light,.08,.08,.28,[0,1.68,1.1],[0,0,0],8),og(e,.62,.85,3.18,.81);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(1,-2.3),i(2.5,-2),i(4.34,-.43),i(4.86,2.18),i(3.23,4.33),i(1.05,2.58)],-.3,.32,.12),e.plate(t.hull,[i(1.12,-2.14),i(2.4,-1.85),i(4.17,-.37),i(4.65,2.08),i(3.16,4.11),i(1.24,2.46)],.06,.19,.075),e.plate(t.armor,[i(1.47,-1.65),i(2.33,-1.42),i(3.56,-.32),i(2.74,.73),i(1.42,.36)],.38,.11,.04),sg(e,[i(3.54,-.73),i(3.85,-.52),i(4.55,2.03),i(4.31,2.32)],.39),cg(e,i(1.61,-1.21),i(2.39,-.75),.54,.034),cg(e,i(1.52,-.14),i(2.5,.48),.54,.03),cg(e,i(3.4,2.12),i(3,3.69),.37,.027),lg(e,n*1.43,.34,1.07,4,.27,.034),ug(e,n*3.75,.38,1.12,.27,.65,n*.38),e.hull([[-2.9,.34,.38,.37,n*2.7,.12],[-2.14,.65,.65,.63,n*2.7,.12],[.16,.73,.69,.68,n*2.7,.12],[3.52,.66,.56,.56,n*2.7,.12],[4.17,.47,.36,.36,n*2.7,.12]],eg(t));for(let r=0;r<3;r++)e.box(t.dark,[.97,.14,.78],[n*2.7,.84,-.6+r*1.02]),e.box(t.hull,[.8,.09,.61],[n*2.7,.95,-.6+r*1.02]),e.box(t.muted,[.17,.05,.51],[n*2.7,1.02,-.6+r*1.02]);rg(e,n*2.7,.05,5.03,.57,1.9,r),e.hull([[-1.31,.14,.12,.13,n*4.44,.13],[-.76,.35,.28,.3,n*4.44,.13],[1.97,.38,.28,.31,n*4.44,.13],[2.75,.29,.22,.22,n*4.44,.13]],tg(t)),e.box(t.accent,[.33,.07,1.14],[n*4.44,.46,.55]),e.sphere(n<0?t.navRed:t.navGreen,[n*4.44,.39,1.5],[.09,.09,.09],8),ag(e,n*1.55,-.04,-2.2,.11,r),e.box(t.dark,[.7,.32,1.72],[n*1.32,-.66,.56]),e.box(t.signal,[.39,.045,.12],[n*1.32,-.84,.94])}e.socket(`camera_cockpit`,[0,1.14,-3.4]),e.socket(`camera_chase`,[0,6.1,18]),e.socket(`dock_port`,[0,-.78,2.7])}function mg(e){let t=e.m;e.hull([[-5.6,.12,.06,.08],[-4.6,.42,.23,.21],[-2.4,.83,.49,.46],[.4,1.22,.66,.61],[2.7,1.06,.65,.55],[4.15,.58,.39,.32]],eg(t)),e.hull([[-3.85,.22,.1,.08,0,.29],[-2.65,.58,.32,.07,0,.47],[-.96,.79,.35,.12,0,.67],[.44,.54,.18,.09,0,.62]],ng(t)),e.plate(t.accent,[[-.05,-4.73],[.05,-4.73],[.2,-3.65],[-.2,-3.65]],.3,.028,.012);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(.71,-1.5),i(3.14,-3.96),i(4.78,-4.55),i(4.31,-1.56),i(3.53,.8),i(5.11,3.79),i(3.5,4.32),i(1.11,2.2)],-.18,.21,.12),e.plate(t.hull,[i(.86,-1.39),i(3.22,-3.74),i(4.62,-4.29),i(4.16,-1.54),i(3.43,.76),i(4.94,3.66),i(3.49,4.13),i(1.16,2.04)],.12,.1,.08),e.plate(t.armor,[i(2.12,-1.37),i(3.32,-3.39),i(4.34,-3.85),i(3.79,-1.34),i(2.92,.46),i(1.62,.77)],.31,.075,.045),e.plate(t.mid,[i(2.62,.55),i(3.28,1.1),i(4.7,3.54),i(3.47,3.92),i(2.26,2.25)],.31,.08,.04),sg(e,[i(3.45,-3.17),i(3.79,-3.36),i(3.38,-.74),i(3.1,-.15),i(3.02,-.46)],.42),sg(e,[i(3.36,2.06),i(3.65,2.16),i(4.24,3.53),i(3.96,3.62)],.42),cg(e,i(3.24,-2.7),i(3.72,-1.8),.44,.035,t.dark),cg(e,i(2.28,-1.26),i(3.26,-1.14),.44,.036,t.dark),cg(e,i(2.42,.81),i(3.04,1.2),.44,.025),cg(e,i(3.17,2.84),i(3.66,3.33),.44,.029,t.dark),ug(e,n*3.08,.43,-.48,.3,.52,-n*.22),e.hull([[-.7,.3,.28,.26,n*1.8,-.07],[.32,.61,.51,.46,n*1.8,-.07],[2.91,.64,.56,.53,n*1.8,-.07],[4,.37,.34,.31,n*1.8,-.07]],tg(t)),e.plate(t.mid,[i(1.27,.3),i(2.23,.07),i(2.31,2.41),i(1.39,2.5)],.49,.1,.06),rg(e,n*1.8,-.1,4.66,.61,2.1,r),ag(e,n*3.7,.22,-2.83,.125,r),ig(e,n*1.8,.67,1.3,.56,6),e.box(t.accent,[.12,.47,.72],[n*3.68,.54,3.68],[0,-n*.39,n*.25]),e.sphere(t.navRed,[n*4.58,.22,-4.04],[.08,.08,.08],8)}e.socket(`camera_cockpit`,[0,.98,-1.9]),e.socket(`camera_chase`,[0,5.6,15])}function hg(e){let t=e.m;e.hull([[-5.26,.52,.49,.39],[-4.51,1.32,.73,.68],[-2.77,1.87,.89,.85],[.28,2.15,.91,.94],[3.48,1.96,.84,.83],[4.7,1.2,.58,.57]],eg(t)),e.hull([[-4.28,.37,.08,.1,0,.63],[-3.58,.89,.34,.1,0,.78],[-2.39,.95,.35,.11,0,.93],[-1.64,.68,.17,.1,0,.95]],ng(t)),e.plate(t.dark,[[-.82,-1.45],[.82,-1.45],[1.3,.8],[1.02,3.52],[-1.02,3.52],[-1.3,.8]],1,.2,.1),e.plate(t.accent,[[-.3,-.3],[.3,-.3],[.46,.64],[.29,2.83],[-.29,2.83],[-.46,.64]],1.32,.06,.02);for(let n=0;n<5;n++)e.box(t.dark,[.7,.07,.1],[0,1.45,.3+n*.48]),e.box(t.light,[.55,.04,.046],[0,1.5,.3+n*.48]);rg(e,0,-.08,5.42,.65,2.6,`C`,!0);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(1.38,-3.26),i(3.2,-4.02),i(4.42,-2.8),i(4.51,2.15),i(3.55,4.73),i(1.3,3.44)],-.39,.26,.16),e.plate(t.mid,[i(1.55,-3.16),i(3.25,-3.77),i(4.25,-2.69),i(4.35,2.01),i(3.43,4.41),i(1.5,3.2)],.09,.3,.1),e.hull([[-4.65,.4,.33,.59,n*3.62,-.12],[-3.72,.86,.58,.74,n*3.62,-.12],[1,.91,.72,.8,n*3.62,-.12],[3.25,.83,.7,.7,n*3.62,-.12],[4.4,.56,.45,.5,n*3.62,-.12]],eg(t)),e.plate(t.armor,[i(2.87,-3.6),i(4.22,-3.38),i(4.33,-.73),i(2.76,-.6)],.58,.16,.075),sg(e,[i(2.85,-1.84),i(4.24,-1.91),i(4.29,-1.48),i(2.81,-1.42)],.86),ig(e,n*3.62,.75,1.52,.97,9,n),cg(e,i(2.97,-3.17),i(4.09,-3.02),.83,.04,t.dark),cg(e,i(3,-2.38),i(4.16,-2.28),.83,.03,t.dark),lg(e,n*2.9,.84,-3.17,4,.38,.048),lg(e,n*4.15,.84,-3.1,4,.39,.048),ug(e,n*3.49,.82,3.12,.75,.64),rg(e,n*3.62,-.12,5.41,.67,2.4,r,!0),ag(e,n*3.62,-.28,-4.16,.29,r);for(let r=0;r<3;r++)e.box(t.dark,[.75,.38,.73],[n*2.5,-.46,-1.1+r*1.18]),e.box(t.light,[.23,.066,.42],[n*2.5,-.68,-1.1+r*1.18]),e.box(t.armor,[.16,.2,1.05],[n*4.48,.19,-1.65+r*1.75]);e.sphere(t.navRed,[n*4.52,.21,2.02],[.08,.08,.08],8)}e.socket(`camera_cockpit`,[0,1.43,-2.8]),e.socket(`camera_chase`,[0,7.4,19])}function gg(e,t,n,r,i,a=.35){let o=e.m;e.cyl(o.dark,a*1.25,a*1.25,.15,[t,n,r],[0,0,0],10),e.cyl(o.hull,a*.8,a*1.01,.29,[t,n+.18,r],[0,0,0],8);for(let i of[-1,1])e.cyl(o.steel,.062,.075,.65,[t+i*.13,n+.3,r-.37],[Math.PI/2,0,0],8);e.socket(`turret_`+i,[t,n+.3,r-.75])}function _g(e,t,n,r,i,a,o=.38){let s=e.m;for(let c=0;c<a;c++)e.box(s.dark,[.052,.18,.27],[t*n,r,i+c*o]),e.box(s.signal,[.058,.06,.18],[t*n,r+.02,i+c*o])}function vg(e){let t=e.m;e.hull([[-6,.61,.35,.35],[-5.23,1.44,.61,.52],[-4.1,2.18,.73,.64],[-.9,2.49,.87,.73],[3.59,2.51,.82,.63],[5.3,1.7,.49,.46]],eg(t)),e.plate(t.dark,[[-1.87,-3.92],[1.87,-3.92],[2.27,-.97],[2.27,3.56],[-2.27,3.56],[-2.27,-.97]],.69,.2,.08),sg(e,[[-.14,-3.74],[.14,-3.74],[.14,3.28],[-.14,3.28]],1.02),e.hull([[-3.92,.55,.16,.09,0,.92],[-3.1,1.01,.39,.08,0,.99],[-1.2,.93,.52,.08,0,1.02],[-.08,.67,.29,.08,0,.99]],eg(t)),e.plate(t.glass,[[-.55,-3.07],[.55,-3.07],[.68,-2.72],[-.68,-2.72]],1.46,.06,.02);for(let n=0;n<7;n++)e.box(t.signal,[.065,.024,.065],[-.45+n*.15,1.54,-2.88]);e.plate(t.armor,[[-.32,-2.3],[.32,-2.3],[.54,-1.11],[-.54,-1.11]],1.58,.11,.05),og(e,0,1.65,-1.8,.83),rg(e,0,-.12,5.72,.76,2.25,`C`,!0);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.hull,[i(2.09,-3.26),i(3.7,-2.62),i(4.43,-.99),i(4.28,3.89),i(3.27,4.65),i(1.81,3.38)],-.35,.67,.17),e.hull([[-2.84,.3,.3,.28,n*3.46,.17],[-2.22,.74,.6,.59,n*3.46,.17],[.8,.9,.79,.66,n*3.46,.17],[3.62,.79,.63,.58,n*3.46,.17],[4.33,.45,.35,.35,n*3.46,.17]],eg(t)),e.plate(t.dark,[i(2.53,-1.83),i(4.08,-1.66),i(4.23,1.96),i(2.58,2.36)],.95,.065,.045),sg(e,[i(2.63,-1.59),i(2.73,-1.59),i(2.82,2.1),i(2.72,2.14)],1.1),sg(e,[i(3.92,-1.55),i(4.02,-1.55),i(4.14,1.77),i(4.04,1.78)],1.1);for(let r=0;r<9;r++)e.box(t.signal,[.105,.046,.16],[n*2.68,1.12,-1.45+r*.41]),e.box(t.signal,[.105,.046,.16],[n*3.96,1.12,-1.45+r*.36]);for(let r=0;r<4;r++){ig(e,n*1.56,.94,-1.08+r*1.12,.48,3,n),e.box(t.steel,[.12,.075,.88],[n*4.28,.84,-.82+r*1.15]),cg(e,i(2.76,-1.18+r*.94),i(3.89,-1.18+r*.94),1.12,.018,t.mid);for(let i=0;i<3;i++)e.box(t.signal,[.045,.045,.08],[n*(2.84+i*.19),1.14,-1.11+r*.94]);e.box(t.armor,[.18,.19,.31],[n*1.91,.94,-1.37+r*1.13]),e.box(t.dark,[.11,.052,.2],[n*1.91,1.07,-1.37+r*1.13])}lg(e,n*2.45,.99,-1.65,12,.29,.022),lg(e,n*4.18,.99,-1.54,12,.29,.022),e.box(t.dark,[.11,.55,1.35],[n*4.39,-.03,.45]),e.box(t.light,[.12,.032,1.14],[n*4.45,.23,.45]),e.box(t.armor,[.31,.08,1.5],[n*4.43,.28,.45]),rg(e,n*2.7,-.06,5.59,.69,2.4,r,!0),rg(e,n*3.93,-.02,5.03,.44,1.8,r+`_OUT`,!0);for(let t=0;t<3;t++)gg(e,n*1.5,.96,-3.07+t*2.66,r+t,.27);for(let t=0;t<2;t++)gg(e,n*3.66,1.07,-2.55+t*5.26,r+`_OUT_`+t,.22);_g(e,n,2.22,.42,-3.6,6,.36),_g(e,n,4.25,.43,-.74,12,.27);for(let r=0;r<10;r++)e.box(t.light,[.028,.03,.058],[n*1.03,.99,-.22+r*.33]);e.sphere(n<0?t.navRed:t.navGreen,[n*4.25,.81,3.45],[.07,.07,.07],8),e.socket(`hangar_port_`+r,[n*3.53,1.12,1.48])}e.socket(`camera_cockpit`,[0,2.43,-2.61]),e.socket(`camera_chase`,[0,8,19]),e.socket(`dock_port`,[0,-.67,3.3])}function yg(e){let t=e.m;e.hull([[-6.14,.24,.16,.15],[-5.38,.95,.39,.45],[-3.24,1.52,.65,.63],[-.4,2.22,.81,.81],[3.45,2.48,.83,.7],[5.3,1.48,.51,.52]],eg(t)),e.hull([[-4.46,.22,.14,.08,0,.42],[-3.49,.56,.35,.09,0,.72],[-.8,1.08,.78,.07,0,.92],[2.89,.84,.67,.1,0,.93],[3.64,.53,.23,.11,0,.8]],tg(t)),e.plate(t.armor,[[-.27,-3.67],[.27,-3.67],[.6,-1.2],[.76,.87],[.52,2.38],[-.52,2.38],[-.76,.87],[-.6,-1.2]],1.31,.17,.07),e.hull([[-.86,.4,.13,.09,0,1.48],[-.26,.67,.46,.09,0,1.55],[.9,.51,.83,.09,0,1.63],[1.9,.33,.28,.11,0,1.6]],eg(t)),e.box(t.glass,[.42,.1,.16],[0,2.1,-.2]),e.box(t.light,[.38,.055,.055],[0,2.14,-.29]),og(e,0,2.34,1,.72),rg(e,0,-.1,5.8,.83,2.44,`C`,!0);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(1.41,-2.58),i(3.25,-1.31),i(4.7,2.77),i(4.1,4.53),i(1.94,4.16)],-.31,.53,.13),e.plate(t.hull,[i(1.62,-2.37),i(3.14,-1.11),i(4.5,2.75),i(3.92,4.31),i(2.02,3.94)],.32,.3,.09);for(let i=0;i<4;i++){let a=-.45+i*1.05,o=n*(2.56+i*.38);e.hull([[a-.4,.39,.13,.18,o,.69],[a-.13,.57,.27,.18,o,.69],[a+.47,.52,.2,.13,o,.69]],eg(t)),gg(e,o,.98,a,r+i,.29),e.box(t.dark,[.12,.19,.66],[o+n*.56,.47,a]),e.box(t.light,[.13,.05,.44],[o+n*.57,.52,a])}e.plate(t.mid,[i(.85,-2.98),i(1.45,-1.95),i(2.19,.08),i(1.69,2.85),i(.91,2.82)],.9,.1,.06),sg(e,[i(1.14,-2.29),i(1.41,-1.91),i(1.64,-1.12),i(1.4,-1.12)],1.1),rg(e,n*2.66,-.11,5.55,.64,2.4,r,!0),rg(e,n*3.86,-.11,4.91,.4,1.56,r+`_OUT`,!0),_g(e,n,1.95,.43,-1.2,7,.43);for(let r=0;r<7;r++)ug(e,n*(1.15+.1*r),1.1,-1.75+r*.54,.26,.33,n*.09),e.box(t.light,[.05,.025,.2],[n*(1.01+.1*r),1.16,-1.75+r*.54]);cg(e,i(2.8,2.9),i(3.82,3.95),.78,.037,t.dark)}e.socket(`camera_cockpit`,[0,2.4,-.5]),e.socket(`camera_chase`,[0,8.7,20])}function bg(e){let t=e.m;e.hull([[-5.63,.28,.22,.23],[-4.4,.54,.4,.39],[-2.26,1.12,.65,.67],[.85,1.71,.89,.84],[3.75,2.02,.91,.79],[5.22,1.42,.56,.54]],eg(t)),e.hull([[-3.3,.36,.13,.1,0,.54],[-2.6,.71,.42,.1,0,.72],[1.25,1.02,.8,.12,0,.93],[3.3,.8,.6,.1,0,.94]],tg(t)),e.hull([[-2.25,.24,.16,.09,0,1.23],[-1.6,.62,.38,.1,0,1.49],[-.33,.87,.75,.13,0,1.7],[1.78,.59,.93,.12,0,1.69],[2.52,.34,.32,.1,0,1.5]],eg(t)),e.plate(t.glass,[[-.5,-1.33],[.5,-1.33],[.69,-.88],[-.69,-.88]],1.95,.08,.03),e.box(t.light,[.75,.06,.065],[0,2.06,-1.34]);for(let n of[-3.76,-3.12,-2.48])e.torus(t.mid,.61,.11,[0,.32,n],[0,0,0],8,28),e.torus(t.light,.52,.055,[0,.32,n+.075],[0,0,0],6,24);e.cyl(t.dark,.46,.46,1.85,[0,.3,-3.1],[Math.PI/2,0,0],12),e.cyl(t.light,.29,.22,.94,[0,.41,-4.12],[Math.PI/2,0,0],14),rg(e,0,-.1,5.85,.84,2.55,`C`,!0);for(let n of[-1,1]){let r=n<0?`L`:`R`,i=(e,t)=>[n*e,t];e.plate(t.dark,[i(.96,-2.52),i(2.12,-4.55),i(3.1,-6.12),i(4.28,-5.45),i(4.95,-2.37),i(5,.96),i(4.27,3.8),i(2.4,5.19),i(1.25,2.71)],-.31,.65,.17),e.plate(t.hull,[i(1.09,-2.38),i(2.26,-4.47),i(3.12,-5.96),i(4.14,-5.35),i(4.79,-2.31),i(4.84,.91),i(4.12,3.65),i(2.39,4.97),i(1.4,2.65)],.49,.32,.13),e.plate(t.armor,[i(2.2,-4.22),i(3.12,-5.74),i(3.97,-5.2),i(4.46,-2.87),i(3.11,-1.13),i(2.03,-1.88)],.96,.26,.1),e.plate(t.mid,[i(3.2,-.96),i(4.58,-2.39),i(4.69,.9),i(4,3.45),i(2.25,4.56),i(1.84,2.99)],1.02,.25,.1),sg(e,[i(3.2,-5.33),i(3.52,-5.25),i(3.79,-3.4),i(3.48,-3.22)],1.35),sg(e,[i(4.35,-1.81),i(4.58,-2.06),i(4.59,.8),i(4.1,2.5),i(3.9,2.35),i(4.29,.74)],1.36);for(let i=0;i<5;i++){let a=-1.46+i*1.1,o=n*(3.51-(i>2?(i-2)*.3:0));e.box(t.dark,[1,.11,.59],[o,1.36,a],[0,n*.16,0]),e.box(t.light,[.7,.055,.15],[o,1.44,a]),gg(e,o-n*.69,1.39,a,r+i,.31)}gg(e,n*3.49,1.37,-4.08,r+`_FORWARD`,.31),rg(e,n*2.35,-.06,5.57,.74,2.75,r,!0),rg(e,n*3.96,-.05,4.83,.5,2.2,r+`_OUT`,!0),_g(e,n,4.67,.54,-2.18,7,.38),_g(e,n,4.67,.31,-2.18,7,.38);for(let r=0;r<5;r++)cg(e,i(3.01,-4.88+r*.56),i(4.04,-4.64+r*.56),1.34,.03,t.dark),e.box(t.steel,[.11,.06,.21],[n*3.88,1.34,-4.69+r*.56],[0,n*.18,0]);for(let r=0;r<8;r++)ug(e,n*1.94,1.39,-.8+r*.65,.34,.44),e.box(t.signal,[.044,.04,.17],[n*2.12,1.44,-.8+r*.65]);e.sphere(t.navRed,[n*3.2,1.12,-5.55],[.09,.09,.09],8)}e.socket(`camera_cockpit`,[0,2.68,-.6]),e.socket(`camera_chase`,[0,9.6,22])}var xg={spectre:dg,titan:fg,horizon:pg,wraith:mg,ravager:hg,leviathan:vg,executioner:yg,eclipse:bg};function Sg(e=`spectre`,t){let n=zh(e),r=new pn,i=new pn,a=new $h(i,Kh(n,t));r.name=n.id,i.name=`ship_visual`,r.add(i),xg[n.id](a),a.finish();let o=new Ln().setFromObject(i).getSize(new q),s=n.size/Math.max(1e-4,o.z);i.scale.setScalar(s),r.userData.shipId=n.id,r.userData.spec=n,r.userData.size=n.size,r.userData.glows=a.glows,r.userData.engineSockets=a.sockets,r.userData.engines=a.sockets;let c=[new q(1/0,0,0),new q(-1/0,0,0)];i.updateMatrixWorld(!0);let l=new q;return i.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)l.fromBufferAttribute(t,n).applyMatrix4(e.matrixWorld),l.x<c[0].x&&c[0].copy(l),l.x>c[1].x&&c[1].copy(l)}),r.userData.tips=c,r.updateMatrixWorld(!0),r}var Cg=Math.PI,wg=2*Cg,Tg=new Y(0xffffff),Eg=new q(0,1,0),Dg=(e=0,t=0,n=0)=>new q(e,t,n),Og=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),kg=(e,t,n)=>e+(t-e)*n,Ag=(e,t,n)=>{let r=Og((n-e)/(t-e));return r*r*(3-2*r)};function jg(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}function Mg(e,t,n,r){let i=e*r,a=t*r*.5,o=Math.floor(i),s=Math.floor(a),c=0,l=0;for(let e=0;e<=1;e++)for(let t=0;t<=1;t++){let r=o+t,u=s+e;if(Ku(r,u,n)<.57)continue;let d=.22+Ku(r,u,n+19)*.27,f=i-(r+.16+Ku(r,u,n+3)*.68),p=a-(u+.16+Ku(r,u,n+7)*.68),m=Math.hypot(f,p)/d;c+=Math.max(0,1-m*m)*.72,l+=Math.exp(-(((m-1)*5)**2))*.48}return{depth:Og(c),rim:Og(l)}}var Ng=new Map;function Pg(e,t,n,r){if(Ng.has(e))return Ng.get(e).clone();let i=new Uint8Array(t*n*4);for(let e=0;e<n;e++)for(let a=0;a<t;a++){let[o,s,c,l=255]=r(a/t,e/n,a,e),u=(e*t+a)*4;i[u]=Og(o,0,255),i[u+1]=Og(s,0,255),i[u+2]=Og(c,0,255),i[u+3]=Og(l,0,255)}let a=new li(i,t,n,j);return a.colorSpace=Be,a.magFilter=p,a.minFilter=h,a.generateMipmaps=!0,a.wrapS=s,a.needsUpdate=!0,Ng.set(e,a),a.clone()}function Fg(e){let t=[[23,69,126],[71,37,133],[116,63,28]][e]||[23,69,126],n=[[83,42,128],[21,116,145],[132,34,54]][e]||[83,42,128],r=177+e*17;return Pg(`sky-`+e,1024,512,(e,i)=>{let a=Ju(e,i,r+34,4,3)-.5,o=Ju(e,i,r+65,4,3)-.5,s=Ju(e+a*.17,i+o*.16,r,5,6),c=Ju(e,i,r+20,18,4),l=.48+.11*Math.sin(wg*e*2+.8)+.07*Math.sin(wg*e*3+2.4),u=Math.exp(-(((i-l)/(.115+.045*s))**2)),d=Ag(.32,.79,s)*u**.7,f=Math.exp(-(((i-.34-.11*Math.cos(wg*e))/.2)**2))*Ag(.48,.83,c),p=(1-Ag(.3,.54,c))*d,m=Ag(.58,.85,s)*u,h=Og(c*1.65-.38),g=.72+.35*c;return[3+d*kg(t[0],n[0],h)*g+f*n[0]*.34+m*42-p*15,5+d*kg(t[1],n[1],h)*g+f*n[1]*.26+m*24-p*12,14+d*kg(t[2],n[2],h)*g+f*n[2]*.4+m*26-p*12]})}function Ig(e,t){return Pg(e+`-`+t,1024,512,(n,r)=>{let i=(Ju(n,r,t+20,4,3)-.5)*.16,a=(Ju(n,r,t+30,4,3)-.5)*.09,o=Ju(n+i,r+a,t,5,6),s=Ju(n,r,t+123,24,4),c=Ku(Math.floor(n*1024),Math.floor(r*512),t)-.5,l=e===`red`||e===`moon`?Mg(n,r,t+401,e===`moon`?37:49):null,u,d,f;if(e===`ocean`){let e=Ag(.73,.98,Math.abs(r-.5)*2),s=Ag(.495,.535,o),c=Ag(.5,.68,o),l=Ag(.45,.505,o)*(1-s);u=kg(8+o*12,54+50*c,s)+l*14,d=kg(35+o*49,71+45*c,s)+l*36,f=kg(67+o*68,39+29*c,s)+l*28;let p=Ag(.63,.77,o)*s;u+=p*71,d+=p*65,f+=p*60,u=kg(u,215,e*.9),d=kg(d,230,e*.9),f=kg(f,235,e*.92);let m=Ag(.56,.79,Ju(n+i*.4,r+a*.4,t+501,9,5))*(1-.16*e);u=kg(u,225,m),d=kg(d,235,m),f=kg(f,243,m)}else if(e===`gas`){let e=Og(.5+(Math.sin((r+.018*(o-.5))*Cg*43)+.6*Math.sin((r+.035*(s-.5))*Cg*91))*.17+(o-.5)*.45);u=kg(83,233,e),d=kg(67,202,e),f=kg(68,158,e),u+=s*14,d+=s*12,f+=s*9;let t=Math.exp(-((n-.32)**2/.007+(r-.62)**2/.0015))*Ag(.35,.65,o);u=kg(u,175,t),d=kg(d,99,t),f=kg(f,59,t)}else if(e===`red`){let e=o*.65+s*.35;u=kg(47,195,e),d=kg(25,105,e),f=kg(22,64,e);let t=Ag(.79,.96,1-4*Math.abs(s-.51))*Ag(.52,.68,o),i=Math.sin((n*63+r*27+o*9)*wg)*Math.sin((r*18+s*2)*wg),a=Ag(.6,.74,o)*(.5+.5*Math.sin(r*wg*120+n*24));u=kg(u,238,t*.7)+i*7+a*17-l.depth*28+l.rim*35,d=kg(d,98,t*.55)+i*4+a*12-l.depth*17+l.rim*20,f+=a*7-l.depth*12+l.rim*12}else{let e=o*.75+s*.25,t=Ag(.54,.73,o),i=(1-Math.abs(Math.sin((n*27+r*11+o*4)*wg)))**14*.55;u=50+115*e+t*34-i*37-l.depth*36+l.rim*42,d=55+111*e+t*42-i*32-l.depth*37+l.rim*42,f=70+105*e+t*53-i*24-l.depth*33+l.rim*42}return[u+c*6,d+c*6,f+c*6]})}function Lg(e,t){let n=Pg(`height-`+e+`-`+t,512,256,(n,r)=>{let i=Ju(n,r,t+71,5,4),a=Ju(n,r,t+117,33,3),o=e===`red`||e===`moon`?Mg(n,r,t+401,e===`moon`?37:49):{depth:0,rim:0},s=Og(.35+i*.42+a*.2-o.depth*.28+o.rim*.18);return[s*255,s*255,s*255]});return n.colorSpace=``,n}function Rg(e){return Pg(`planet-cloud-`+e,512,256,(t,n)=>{let r=Ju(t,n,e+619,8,5),i=Ju(t+.03,n-.04,e+111,22,3),a=Ag(.52,.76,r*.75+i*.25);return[235,242,247,Math.round(a*205)]})}function zg(){return Pg(`radial`,128,128,(e,t)=>{let n=Math.hypot((e-.5)*2,(t-.5)*2);return[255,255,255,255*Math.max(0,1-n)**2.7]})}function Bg(e,t,n){let r=new xo({transparent:!0,side:0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{col:{value:new Y(t)},sun:{value:n.clone()}},vertexShader:`varying vec3 wPos;varying vec3 wNor;void main(){wNor=normalize(mat3(modelMatrix)*normal);wPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);}`,fragmentShader:`varying vec3 wPos;varying vec3 wNor;uniform vec3 col;uniform vec3 sun;void main(){vec3 n=normalize(wNor);float rim=pow(1.-max(0.,dot(n,normalize(cameraPosition-wPos))),3.1);float day=smoothstep(-.35,.79,dot(n,sun));float a=rim*(.28+day*.72);gl_FragColor=vec4(col,a*.32);
#include <colorspace_fragment>
}`});return new oi(new lo(e*1.024,88,56),r)}function Vg(){return Pg(`rings`,512,8,(e,t)=>{let n=.4+.28*Math.sin(e*wg*41)+.13*Math.sin(e*wg*103)+.1*Math.sin(e*wg*157),r=(e>.44&&e<.51||e>.78&&e<.805?.035:.45+.4*n)*Ag(0,.055,e)*(1-Ag(.9,1,e));return[166+n*70,151+n*67,119+n*59,r*255]})}function Hg({pos:e,r:t,kind:n,seed:r=1,ring:i=!1,atmoColor:a},o){let s=new pn,c=Ig(n,r),l=new oi(new lo(t,n===`gas`?88:128,n===`gas`?58:80),new Co({map:c,bumpMap:n===`gas`?null:Lg(n,r),bumpScale:n===`moon`?t*.004:t*.0025,roughness:n===`ocean`?.82:1,metalness:0}));if(l.rotation.z=.13,s.add(l),s.userData.body=l,n===`ocean`){let e=new oi(new lo(t*1.008,88,58),new Jr({map:Rg(r),transparent:!0,depthWrite:!1,side:0,opacity:.62}));s.add(e),s.userData.clouds=e}if(a){let e=Bg(t,a,o);s.add(e),n===`ocean`&&(s.userData.surfaceAtmosphere=e)}if(i){let e=new co(t*1.28,t*2.19,128,16),n=e.attributes.position,r=e.attributes.uv;for(let e=0;e<n.count;e++)r.setXY(e,(Math.hypot(n.getX(e),n.getY(e))-t*1.28)/(t*.91),.5);let i=new oi(e,new Jr({map:Vg(),transparent:!0,depthWrite:!1,side:2,opacity:.88,color:0xc7bfab}));i.rotation.x=1.22,i.rotation.y=.32,s.add(i)}return s.position.set(...e),s}function Ug(e=231,t){let n=jg(e),r=[],i=[],a=[];for(let e=0;e<6700;e++){let e=n()*2-1,o=Math.sqrt(1-e*e),s=n()*wg;if(t&&t.dot(Dg(Math.cos(s)*o,e,Math.sin(s)*o))>.996)continue;r.push(Math.cos(s)*o*14500,e*14500,Math.sin(s)*o*14500);let c=n(),l=.34+.66*n()**.7;i.push((c<.16?1:c>.86?.66:.88)*l,(c<.16?.83:.92)*l,(c<.16?.67:1)*l),a.push(.75+n()**8*3.6)}let o=new gr;o.setAttribute(`position`,new ir(r,3)),o.setAttribute(`color`,new ir(i,3)),o.setAttribute(`aSize`,new ir(a,1));let s=new Ai(o,new xo({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{opacity:{value:1},pixelRatio:{value:1}},vertexShader:`attribute vec3 color;attribute float aSize;varying vec3 c;uniform float pixelRatio;void main(){c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*pixelRatio;}`,fragmentShader:`varying vec3 c;uniform float opacity;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);float a=pow(max(0.,1.-d),1.8);float core=exp(-d*d*22.);gl_FragColor=vec4(c*(.62+core*.9),opacity*max(a,core*.5));}`}));return s.frustumCulled=!1,s.renderOrder=-8,s}function Wg(e,t){let n=new pn,r=e===0?Pg(`cloud-density`,512,512,(e,t)=>{let n=(e,t,n,r,i)=>kg(Ju(e,t,n,r,i),Ju(e,t-1,n,r,i),Ag(0,1,t)),r=n(e,t,48,4,4)-.5,i=n(e+r*.13,t,75,7,6),a=n(e+r*.24,t,91,20,4);return[i*255,a*255,0]}):null;r&&(r.colorSpace=``,r.wrapT=s);let i=new oi(new lo(15500,40,24),new xo({side:1,depthWrite:!1,toneMapped:!1,uniforms:{sector:{value:e},map:{value:Fg(e)},cloudNoise:{value:r},haze:{value:e===0?.8:0},sun:{value:t.clone()},time:{value:0}},vertexShader:`varying vec2 vUv;varying vec3 dir;void main(){vUv=uv;dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 dir;uniform sampler2D map;uniform int sector;
${Th}
uniform sampler2D cloudNoise;uniform float haze;uniform float time;uniform vec3 sun;
void main(){
 vec3 d=normalize(dir);
 vec3 radial=cameraPosition-vec3(0.,-4350.,0.);
 float elevation=dot(d,normalize(radial));
 float horizon=exp(-4.*abs(elevation));
 float sunward=max(0.,dot(d,sun));
 vec3 air=mix(vec3(.062,.174,.422),vec3(.99,.556,.359),horizon);
 air+=vec3(.22,.105,.032)*pow(sunward,14.);
 vec3 c=mix(texture2D(map,vUv).rgb*.28,air,haze);
 if(haze>.001){
  // Project the view ray onto a curved cloud deck. The horizon stays finite
  // even during a bank or when the pilot looks straight across the water.
  float along=dot(radial,d);
  float disc=along*along+4650.*4650.-dot(radial,radial);
  float distanceToDeck=-along+sqrt(max(0.,disc));
  vec2 uv=(cameraPosition.xz+d.xz*distanceToDeck+time*vec2(1.3,.4))/4800.;
  vec2 noise=texture2D(cloudNoise,uv).rg;
  float cloud=smoothstep(.495,.615,noise.r+.35*(noise.g-.5));
  float lightEdge=clamp((noise.r-texture2D(cloudNoise,uv+sun.xz*.009).r)*6.+.48,0.,1.);
  vec3 cloudColor=mix(vec3(.32,.21,.36),vec3(1.,.76,.48),lightEdge);
  cloudColor+=vec3(.09,.055,.015)*pow(sunward,9.);
  float visibility=smoothstep(-.24,.08,elevation)*(1.-smoothstep(4460.,4650.,length(radial)));
  c=mix(c,cloudColor,cloud*haze*visibility*.91);
 }
${Oh}
gl_FragColor=vec4(mix(c,ramp(c,61.),haze*.79),1.);
#include <colorspace_fragment>
}`}));i.renderOrder=-20,i.frustumCulled=!1,n.add(i);let a=Ug(531+e,e===2?t:null);return n.add(a),n.userData={sky:i,points:a},n}function Gg(e,t){let n=new pn,r=new oi(new lo(65,30,20),new Jr({color:0xfff4db,toneMapped:!1}));r.position.copy(e),n.add(r);let i=new Vr(new Dr({map:zg(),color:t,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,opacity:.84}));i.position.copy(e),i.scale.set(950,950,1),n.add(i);let a=new Vr(new Dr({map:zg(),color:0xffe3ba,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,opacity:.95}));return a.position.copy(e),a.scale.set(360,360,1),n.add(a),n}function Kg(e){let t=jg(8629+e*91),n=new pn,r=new fn;if(e===0)return n;let i=new Co({color:e===2?6642530:7565181,roughness:1,metalness:.03,flatShading:!1});for(let a=0;a<4;a++){let o=new ao(1,2),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=.82+.18*Math.sin(t*8+a*2)*Math.cos(n*9+r*4)+.08*Math.sin(r*12+n*2);s.setXYZ(e,t*i*(1+a*.1),n*i,r*i*(1.2-a*.065))}o.computeVertexNormals();let c=e===0?0:e===1?7:3,l=new vi(o,i,c);l.instanceMatrix.setUsage(Ge);for(let n=0;n<c;n++){let i=(t()<.5?-1:1)*(350+t()*(e===1?950:1350)),a=(t()-.5)*(e===1?670:1e3),o=-650-t()*3300,s=.9+t()**3*(e===1?25:16);r.position.set(i,a,o),r.scale.set(s*(.7+t()*.7),s*(.6+t()*.75),s*(.8+t()*.65)),r.rotation.set(t()*wg,t()*wg,t()*wg),r.updateMatrix(),l.setMatrixAt(n,r.matrix),l.setColorAt(n,new Y().setHSL(.56+t()*.09,.02+t()*.08,.52+t()*.32))}l.computeBoundingSphere(),n.add(l)}return n}var qg=(e=8292758,t=.68,n=.42)=>new Co({color:e,metalness:t,roughness:n}),Jg=(e,t=1.15)=>new Co({color:e,emissive:e,emissiveIntensity:t,roughness:.4});function Yg(e,t,n,r=[0,0,0],i){let a=new oi(t,n);return a.position.set(...r),i&&a.rotation.set(...i),e.add(a),a}function Xg(e,t,n,r,i){return Yg(e,new Ii(...t),n,r,i)}function Zg(e,t,n,r,i=[0,0,0],a=[0,0,0],o=wg){return Yg(e,new fo(t,n,10,76,o),r,i,a)}function Qg(e,t){let n=new pn,r=qg(0xa5b6c0),i=qg(2504004),a=qg(4611690),o=Jg(e===`gateway`?9106937:6873087),s=Jg(0xff9c58);if(e===`station`){n.rotation.set(.12,.3,.14),Zg(n,31,2.2,r),Zg(n,28,.65,i),Zg(n,33,.7,a,[0,0,1.8]),Zg(n,23,1.3,i),Yg(n,new Ri(5,5,33,12),r,[0,0,0],[Cg/2,0,0]),Yg(n,new Ri(8,8,5,16),i,[0,0,10],[Cg/2,0,0]);for(let e=0;e<12;e++){let t=e*wg/12,c=Math.cos(t),l=Math.sin(t);Xg(n,[22,1.6,2],a,[c*18,l*18,0],[0,0,t]),Xg(n,[6,5.5,6],r,[c*30,l*30,0],[0,0,t]),Xg(n,[4.8,1.2,6.2],i,[c*30,l*30,0],[0,0,t]),Xg(n,[2.7,.23,6.4],o,[c*30,l*30,0],[0,0,t]);for(let e=0;e<3;e++)Xg(n,[.7,2.1,.9],s,[c*(33+e*1.3),l*(33+e*1.3),1.8],[0,0,t])}for(let e of[-1,1]){Xg(n,[20,1.2,7.5],i,[e*15,0,-14]);for(let t=0;t<7;t++)Xg(n,[.19,1.35,7.7],a,[e*15-9+t*3,0,-14])}n.userData.spin=.018}else if(e===`gateway`){n.rotation.set(0,0,-.05),Zg(n,57,3.4,i),Zg(n,54.8,.65,o),Zg(n,59,.85,r);for(let e=0;e<12;e++){let t=e*wg/12,a=Math.cos(t),o=Math.sin(t);Xg(n,[12,6,9],r,[a*58,o*58,0],[0,0,t]),Xg(n,[6,6.6,10.8],i,[a*58,o*58,0],[0,0,t]),Xg(n,[8,.7,10.9],s,[a*62,o*62,0],[0,0,t])}let e=new pn;for(let t=0;t<4;t++)Zg(e,49,.44,o,[0,0,1],[0,0,t*Cg/2],Cg*.37);n.add(e),n.userData.rotor=e;let t=new oi(new Li(48,96),new xo({side:2,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform float t;
    void main(){
      float r=length(v);
      float a=atan(v.y,v.x);
      float w=.5+.5*sin(22.*r+sin(a*5.+t*.8)+sin(9.*a-t*.5)+sin(18.*v.y+t)-t*2.);
      float outer=smoothstep(.4,1.,r);
      vec3 tint=mix(vec3(.018,.13,.22),vec3(.23,.96,1.),outer*(.6+.4*w));
      gl_FragColor=vec4(tint,(.49+w*.12+outer*.34)*(1.-smoothstep(.97,1.,r)));
    }`}));for(let t=0;t<36;t++){let r=t*wg/36;Xg(e,[3,4,6],t%3?a:o,[51*Math.cos(r),51*Math.sin(r),0],[0,0,r]),Xg(n,[9,2,7],a,[58*Math.cos(r),58*Math.sin(r),0],[0,0,r])}n.add(t),n.userData.field=t}else{let t=e===`relay`?13:7;Yg(n,new Ri(t*.31,t*.38,t*3,10),i,[0,0,0]);for(let e of[-1,1])Zg(n,t,1,r,[0,e*t*.44,0],[Cg/2,0,0]),Zg(n,t*.85,.29,o,[0,e*t*.44,0],[Cg/2,0,0]);if(Yg(n,new lo(t*.35,16,12),o,[0,t*1.75,0]),n.userData.spin=.17,e===`relay`)for(let e=0;e<4;e++){let t=e*Cg/2;Xg(n,[18,2,6],r,[Math.cos(t)*15,0,Math.sin(t)*15],[0,-t,0])}}return n.position.set(...t),n}function $g(e,t,n,r,i,a,o){let s=new pn,c=jg(i+911),l=new fn,u=new vi(new ao(1,1),new Co({color:8945522,roughness:1,flatShading:!0}),120),d=new vi(new Vi(1,0),new Co({color:7564644,roughness:.9,flatShading:!0}),50),f=new vi(new zi(1,2,7,2),new Co({roughness:.92,flatShading:!0}),1200),p=[7964739,4808242,2838068,3566408,5601603,2643512].map(e=>new Y(e));for(let[m,h,g]of[[`rock`,u,120],[`spire`,d,50],[`plant`,f,1200]]){let u=0,d=0;for(;u<g&&d++<g*12;){let s=(c()*2-1)*n*.9,d=(c()*2-1)*r*.9;if((s/n)**2+(d/r)**2>.78)continue;let{y:g,elev:_}=Yu(e,t,n,r,i,a,o,s,d);if(_<22)continue;if(m===`plant`){if(_>173||Ju(s/n,d/r,i+4,4,2)<.45)continue;let e=Ju(s/n,d/r,i+28,5,2);f.setColorAt(u,p[Math.floor(Og(e*6+(c()-.5)*2,0,5))])}let v=m===`rock`?1+c()*4:m===`spire`?3+c()*8:2+c()*6;l.position.set(s,g+(m===`plant`?v*.56:-v*.15),d),l.rotation.set(m===`rock`?c()*wg:0,c()*wg,m===`spire`?(c()-.5)*.2:0),l.scale.set(m===`rock`?v*(.75+c()):m===`spire`?v*.84:v*.56,m===`rock`?v*.55:v,m===`rock`?v*(.6+c()):m===`spire`?v*.52:v*.55),l.updateMatrix(),h.setMatrixAt(u,l.matrix),u++}h.count=u,h.instanceMatrix.needsUpdate=!0,h.computeBoundingSphere(),s.add(h)}return s}function e_(e,t,n,r,i,a,o){let c=new so(n*2,r*2,96,112);c.rotateX(-Cg/2);let l=c.attributes.position,u=[],d=[];for(let s=0;s<l.count;s++){let c=Yu(e,t,n,r,i,a,o,l.getX(s),l.getZ(s));l.setY(s,c.y),d.push(c)}c.computeVertexNormals();let f=new Y(4352315),p=new Y(7367525),m=new Y(0xfff5ed),h=new Y(0xf8cb87),g=new Y;for(let e=0;e<l.count;e++){let{elev:t,f:n}=d[e],r=c.attributes.normal.getY(e),i=Ag(.14,.56,1-r);g.copy(f).lerp(p,Math.max(i,Ag(90,240,t))),g.lerp(h,1-Ag(15,32,t)),g.lerp(m,Ag(260,404,t+95*(n-.5))*Ag(.1,.69,r));let a=Math.sin(t*.41+l.getX(e)*.035+n*7);g.multiplyScalar(1.04+.26*n+.24*i*a),u.push(g.r,g.g,g.b)}c.setAttribute(`color`,new ir(u,3));let _=Pg(`elysium-rock-grain`,256,256,(e,t,n,r)=>{let i=122+135*Ju(e,t,69,8,5)+24*Ku(n,r,77);return[i,i,i]});_.colorSpace=``,_.wrapT=s,_.repeat.set(n/25,r/25);let v=new oi(c,new Co({vertexColors:!0,map:_,bumpMap:_,flatShading:!1,bumpScale:.21,roughness:.98}));return v.castShadow=!0,v.receiveShadow=!0,v.position.set(e,0,t),v.add($g(e,t,n,r,i,a,o)),v}function t_(e,t,n){let r=5320,i=new so(r,r,220,220);i.rotateX(-Cg/2);let a=Pg(`coast`,768,768,(e,i)=>{let a=(e-.5)*r,o=(i-.5)*r,s=0;for(let e of Uu){let{cx:r,cz:i,sx:c,sz:l,seed:u}=e;if(Math.abs(a-r)>c||Math.abs(o-i)>l)continue;let{elev:d}=Yu(r,i,c,l,u,t,n,a-r,o-i);s=Math.max(s,Og(d/14))}return[255*s,0,0]});return a.colorSpace=``,new oi(i,new xo({uniforms:{time:{value:0},radius:{value:t},level:{value:n},coast:{value:a},sun:{value:e.clone()}},vertexShader:`uniform float time,radius,level;
  varying vec3 vPos,vNorm;
  void main(){
    vec3 p=position;
    float root=sqrt(max(1.,radius*radius-dot(p.xz,p.xz)));
    p.y=level-radius+root+1.1*sin(p.x*.04+time*.7)*cos(p.z*.03-time*.6)+.36*sin(p.x*.14+p.z*.13-time);
    vPos=p;
    vNorm=normalize(vec3(p.x,root,p.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,fragmentShader:`
  uniform float time;
  uniform sampler2D coast;
  uniform vec3 sun;
  varying vec3 vPos,vNorm;
  ${Th}
  void main(){
    vec3 v=normalize(cameraPosition-vPos);
    vec2 p=vPos.xz;
    float wind=sin(p.x*.047+p.y*.031+time*.32)+.65*sin(p.x*.083-p.y*.063+time*.54);
    float swell=sin(p.x*.072+p.y*.11+time*.91+wind)+cos(p.y*.52-time+wind*1.8);
    float chop=cos(p.y*.295-p.x*.054-time*1.3+wind)+sin(p.y*.32+p.x*.09+time*1.2+wind*.31);
    vec3 n=normalize(vNorm+vec3(.057*swell,0.,.052*chop));
    float foam=texture2D(coast,p/${r}.+.5).r;
    float spec=pow(max(0.,dot(n,normalize(v+sun))),88.);
    float sky=pow(1.-max(0.,dot(v,n)),3.);
    vec3 water=mix(vec3(.009,.121,.177),vec3(.049,.501,.49),smoothstep(.02,.77,foam));
    water+=vec3(.022,.079,.086)*swell*.28;
    water=mix(water,vec3(.72,.96,.88),smoothstep(.67,.94,foam+.085*chop));
    water+=vec3(1.,.72,.38)*spec+vec3(.36,.315,.38)*sky;
    water+=vec3(.29,.37,.39)*smoothstep(1.66,1.99,chop)*smoothstep(.2,1.2,swell);
    gl_FragColor=vec4(ramp(water,66.),1.);
    #include <colorspace_fragment>
  }`}))}function n_(e,t=!0){let n=new Set,r=new Set,i=new Set;e.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&n.add(e.geometry);for(let t of Array.isArray(e.material)?e.material:[e.material])if(t){r.add(t);for(let e of Object.values(t))e?.isTexture&&i.add(e);if(t.uniforms)for(let e of Object.values(t.uniforms))e.value?.isTexture&&i.add(e.value)}}),n.forEach(e=>e.dispose()),r.forEach(e=>e.dispose()),t&&i.forEach(e=>{e.userData.sharedShipTexture||e.dispose()})}function r_(e,t=!1){let n;try{n=new Bu({canvas:e,antialias:!0,alpha:t,powerPreference:`high-performance`})}catch(e){throw Error(`A WebGL2-compatible GPU is required for VOIDROIT. `+(e?.message||``))}return n.outputColorSpace=Be,n.toneMapping=4,n.toneMappingExposure=.86,n.setClearColor(132106,+!t),n}function i_(e,t){let n=new Zs(e),r=new Ah,i=n.fromScene(r,.06);return t.environment=i.texture,t.environmentIntensity=.43,r.dispose(),n.dispose(),i}function a_(e,t,n,r){return Math.min(Math.max(1,r),1.75,Math.sqrt((n===`high`?28e5:n===`medium`?16e5:105e4)/(e*t)))}function o_(e,t,n,r=`high`){let i=Math.max(1,e.clientWidth||e.width||640),a=Math.max(1,e.clientHeight||e.height||360),o=a_(i,a,r,globalThis.devicePixelRatio||1),s=t.getSize(new K);return(s.x!==i||s.y!==a||t.getPixelRatio()!==o)&&(t.setPixelRatio(o),t.setSize(i,a,!1),n.aspect=i/a,n.updateProjectionMatrix()),{w:i,h:a,dpr:o}}function s_(e){return e===`enemy`?0xff624d:e===`neutral`?0xffd275:9236223}function c_(e,t){let n=e.userData.engineSockets||[],r=[];for(let e of n){let n=new pn,i=new Jr({color:t,transparent:!0,opacity:.18,blending:2,depthWrite:!1,toneMapped:!1}),a=new oi(new zi(.38,3.8,12,1,!0),i);a.rotation.x=Cg/2,a.position.z=1.9,n.add(a);let o=new oi(new zi(.19,2.6,8,1,!0),new Jr({color:t,transparent:!0,opacity:.3,blending:2,depthWrite:!1,toneMapped:!1}));o.rotation.x=Cg/2,o.position.z=1.3,n.add(o),e.add(n),r.push(n)}return r}function l_(e,t,n){for(let n=0;n<e.length;n++){let r=e[n];r.visible=t>.015,r.scale.set(.6+t*.2,.6+t*.2,.3+t*.7)}}function u_(e){let t=new pn,n=qg(2373449),r=qg(0xbecad5),i=Jg(0xff5738,1.8);if(e.role===`torpedo`){Yg(t,new Ri(.55,1.05,7,8),r,[0,0,0],[-Cg/2,0,0]);for(let e of[-1,1])Xg(t,[1.8,.28,2.7],n,[e*1.2,0,2]);Yg(t,new zi(.93,5,10),i,[0,0,5.9],[Cg/2,0,0])}else{Yg(t,new ao(5,1),i);for(let e of[-1,1])Zg(t,9,.9,r,[0,0,e*3]),Zg(t,8,.35,i,[0,0,e*3]),Xg(t,[5,17,4],n,[e*10,0,0]),Xg(t,[1,15,1],i,[e*10,0,-2.2])}return{model:t,shipId:e.shipId,team:e.team,jets:[]}}function d_(e){let t=Qg(`relay`,[0,0,0]),n=new pn,r=jg(892),i=qg(5400185),a=qg(2107442),o=Jg(0xff7832,.95);for(let e=0;e<24;e++){let t=new pn,s=e*2.4;t.position.set(130+Math.cos(s)*154,35+Math.sin(s)*150,-545-r()*95),t.rotation.set(r()*Cg,r()*Cg,r()*Cg),Xg(t,[2+r()*7,1.5,3+r()*19],i,[0,0,0]),Xg(t,[2,1,18],a,[1,1,1]),e%4==0&&Xg(t,[1,1,3],o,[1,1,-7]),n.add(t)}let s=new pn,c=Jg(8384255,.9);for(let e of[-1,1])for(let t of[0,1]){let n=Yg(s,new zi(.011,.23,8),c);n.position.set(t?0:e*.34,t?e*.16:0,.22),n.rotation.z=t?e>0?0:Cg:-e*Cg/2,n.userData={side:e,axis:t}}let l=Array.from({length:2},()=>new oi(new Ri(.75,.75,1,6),new Jr({color:0xff6a40,transparent:!0,depthWrite:!1,toneMapped:!1}))),u=Dg();return e.add(t,n,s,...l),(e,r,i)=>{for(let e of l)e.visible=!1;if(e.mode===`story`&&e.missionIndex===6){let t=e.entities.find(e=>e.role===`boss`&&e.hull>0),n=0;if(t)for(let r of e.entities){if(r.role!==`generator`||r.hull<=0)continue;let i=l[n++];i.visible=!0,i.position.lerpVectors(r.pos,t.pos,.5),i.scale.y=u.subVectors(r.pos,t.pos).length(),i.quaternion.setFromUnitVectors(Eg,u.normalize()),i.material.opacity=.48+.11*Math.sin(e.time*3)}}if(t.visible=!e.race&&!!e.guide?.waypoint,t.visible&&(t.position.copy(e.guide.pos),t.rotation.y=e.time*.21),n.visible=e.mode===`story`&&e.missionIndex===3,s.visible=r!==`cockpit`&&!!e.thrustAxes,s.visible){s.position.copy(e.pos),s.quaternion.copy(e.q),s.scale.setScalar(i);for(let t of s.children){let{side:n,axis:r}=t.userData,i=!r&&e.dash?.ticks>0;t.visible=n*(r?e.thrustAxes.y:i?e.dash.side:e.thrustAxes.x)<0,t.scale.setScalar(i?1.55:1)}}}}function f_(e,t=`ally`,n){let r=Sg(e,n);return{model:r,shipId:e,jets:c_(r,s_(t)),team:t}}function p_(e){let t=1/60,n=new Float32Array(624),r=new Float32Array(624),i=[],a=[];for(let e=0;e<2;e++)for(let t=0;t<51;t++){let n=(e*52+t)*2;i.push(n,n+1,n+2,n+1,n+3,n+2)}let o=new gr;o.setAttribute(`position`,new tr(n,3).setUsage(Ke)),o.setAttribute(`color`,new tr(r,3).setUsage(Ke)),o.setIndex(i);let s=new oi(o,new Jr({vertexColors:!0,transparent:!0,opacity:.6,blending:2,depthWrite:!1,side:2,toneMapped:!1}));s.frustumCulled=!1,e.add(s);let c=``,l=-1,u=0,d=0,f=null,p=Dg(),m=Dg(),h=Dg(),g=Dg();return(e,i,_,v)=>{let y=Og(i.time-u,0,.2);u=i.time;let b=e.model.userData.tips;(c!==i.shipId||l!==i.sector||u<d-t-1e-4)&&(a.length=0,f=null,c=i.shipId,l=i.sector,d=u),e.model.updateMatrixWorld(!0);let x=b.map(t=>t.clone().applyMatrix4(e.model.matrixWorld));if(f?.[0]&&x[0]&&f[0].distanceTo(x[0])>200&&(a.length=0,f=null,d=u),i.speed<18||v===`cockpit`||!e.model.visible){a.length=0,d=u,f=x,s.visible=!1;return}for(d<u-.21&&(d=u-y);d<=u+1e-9;){let e=y>0?Og((d-(u-y))/y):1;a.unshift({t:d,p:x.map((t,n)=>f?.[n]?f[n].clone().lerp(t,e):t.clone())}),d+=t}let S=v===`overhead`?.8:.52;for(f=x;a.length&&(u-a.at(-1).t>S||a.length>52);)a.pop();if(s.visible=a.length>2&&i.speed>10,s.visible){for(let e=0;e<2;e++)for(let t=0;t<52;t++){let o=a[Math.min(t,a.length-1)],s=o?.p[e]||x[e]||i.pos,c=a[Math.max(0,Math.min(t-1,a.length-1))]?.p[e]||s;p.copy(s),m.copy(c).sub(p),g.copy(_.position).sub(p),h.crossVectors(m,g).normalize(),h.lengthSq()<.01&&h.set(1,0,0);let l=t>=a.length?0:Og(1-(u-o.t)/S),d=(v===`overhead`?.21:.049)*l,f=(e*52+t)*6;for(let e=0;e<2;e++){let t=e?1:-1;n[f+e*3]=p.x+h.x*d*t,n[f+e*3+1]=p.y+h.y*d*t,n[f+e*3+2]=p.z+h.z*d*t,r[f+e*3]=l,r[f+e*3+1]=.86*l,r[f+e*3+2]=.73*l}}o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}}var m_=720,h_=96;function g_(e){let t=new Jr({color:Tg,transparent:!0,opacity:.94,toneMapped:!1,blending:2,depthWrite:!1}),n=new vi(new Ri(.072,.17,1,8),t,m_),r=new vi(new Ri(.3,.26,1,6),new Jr({color:Tg,transparent:!0,opacity:.27,toneMapped:!1,blending:2,depthWrite:!1}),m_);n.instanceMatrix.setUsage(Ke),r.instanceMatrix.setUsage(Ke),n.frustumCulled=r.frustumCulled=!1,n.count=r.count=0,e.add(n,r);let i=new fn,a=Dg(),o=Dg(),s=new Y;return e=>{let t=Math.min(e.length,m_);for(let c=0;c<t;c++){let t=e[c];a.copy(t.pos).sub(t.prev||t.pos);let l=a.length();l<.01&&(a.copy(t.velocity||Dg(0,0,-1)),l=a.length()*.015||1),a.normalize(),o.copy(t.pos).addScaledVector(a,-l*.5),i.position.copy(o),i.quaternion.setFromUnitVectors(Eg,a),i.scale.set(t.kind===`plasma`?2.3:1,Math.max(.7,l),t.kind===`plasma`?2.3:1),i.updateMatrix(),n.setMatrixAt(c,i.matrix),r.setMatrixAt(c,i.matrix),s.set(t.color||s_(t.team)),n.setColorAt(c,s),r.setColorAt(c,s)}n.count=r.count=t,n.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}function __(e){let t=zg(),n=[];for(let r=0;r<h_;r++){let r=new Vr(new Dr({map:t,color:0xffad6c,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));r.visible=!1,e.add(r),n.push(r)}let r=new vi(new uo(.48),qg(9011833),960),i=new fn;return r.frustumCulled=!1,r.instanceMatrix.setUsage(Ke),e.add(r),e=>{let t=0;for(let a=0;a<n.length;a++){let o=n[a],s=e[a];if(o.visible=!!s,!s)continue;let c=Og(1-s.life/Math.max(s.maxLife,.01)),l=s.size||3,u=s.kind===`explosion`,d=s.kind===`shield`,f=l*(u?7+18*c:d?6+17*c:s.kind===`muzzle`?2.7-2*c:.7+2.8*c);if(o.material.color.set(d?6088959:s.kind===`scan`||s.kind===`warp`?7991551:u?0xffa448:s_(s.team)),o.material.opacity=(1-c)**1.6*(u?.92:d?.52:.68),o.scale.set(f,f,1),o.position.copy(s.pos),u)for(let e=0;e<10;e++){let n=e*2.4,a=l*(2+c*(8+e));i.position.set(Math.sin(n),Math.cos(n),e*.21-1).normalize().multiplyScalar(a).add(s.pos),i.rotation.set(n+c*e,c*5,n),i.scale.set(.6,.9,1.7).multiplyScalar(l*(1-c)),i.updateMatrix(),r.setMatrixAt(t++,i.matrix)}}r.count=t,t&&(r.instanceMatrix.needsUpdate=!0)}}function v_(){let e=od(0),t=new Ri(1,1,1,74,86),n=t.attributes.position,r=[],i=new Y,a=new Y(7497053),o=new Y(3493416);for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e)+.5,c=n.getZ(e),l=Ju(t*.42+c*.16,s*.31+c*.55,90,7,5),u=Ju(t*.2+c*.2,s*2,18,8,4),d=sd(s)*(.68+.46*l+.17*u),f=.064*(u-.5)+.067*(l-.5);n.setXYZ(e,t*d,s-.5+f,c*d),i.copy(a).lerp(o,Ag(.57,.82,l*.43+u*.27+s*.44)).multiplyScalar((.22+l*.84+u*.68)*Ag(-.1,.27,s)),r.push(i.r,i.g,i.b)}t.computeVertexNormals(),t.setAttribute(`color`,new ir(r,3));let c=Pg(`basalt`,256,256,(e,t,n,r)=>{let i=Og(.48*Ju(e,t*.35,104,27,5)+.48*Ju(e,t,87,9,5)+.22*Ku(n,r,41));return[i*255,i*250,i*249]});c.colorSpace=``,c.wrapT=s,c.repeat.set(4,3);let l=new vi(t,new Co({map:c,bumpMap:c,bumpScale:.9,vertexColors:!0,roughness:1}),e.length),u=new fn;return e.forEach(({x:e,z:t,base:n,height:r,radius:i},a)=>{u.position.set(e,n+r*.5,t),u.scale.set(i,r,i),u.rotation.y=a*1.6,u.updateMatrix(),l.setMatrixAt(a,u.matrix)}),l}function y_(e){let t=Qd[e].color,n=new pn,r=new oi(e===`splitter`?new uo(3):e===`rapid`?new Ii(3.5,3.5,3.5):new oo(2.2,0),new Jr({color:t,toneMapped:!1})),i=new oi(new oo(3.7,0),new Jr({color:t,transparent:!0,opacity:.45,wireframe:!0,depthWrite:!1,toneMapped:!1})),a=new oi(new fo(5.2,.24,6,32),new Jr({color:t,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return n.add(r,i,a),n.userData={core:r,shell:i,ring:a},n}var b_=[{sun:[-6200,950,-7200],sunColor:0xffdcc0,planets:[{pos:[0,-4350,0],r:4100,kind:`ocean`,seed:20,atmoColor:4824538},{pos:[4775,1850,-14250],r:610,kind:`gas`,seed:77,ring:!0},{pos:[-5375,1450,-12250],r:390,kind:`moon`,seed:51}]},{sun:[-6e3,1e3,-3900],sunColor:0xb5dbff,planets:[{pos:[2825,-1225,-8250],r:1100,kind:`gas`,seed:334,ring:!0,atmoColor:9530845},{pos:[-5e3,3750,-13750],r:620,kind:`red`,seed:459,atmoColor:0xc26c49}]},{sun:[3500,1900,-9e3],sunColor:0xffcb98,planets:[{pos:[3625,-3125,-10250],r:1460,kind:`red`,seed:71,atmoColor:0xf8814b},{pos:[-4750,1875,-11250],r:590,kind:`moon`,seed:82}]}];function x_(e){let t=r_(e),n=new Sn,r=new ss(66,1,.16,33e3),i=new pn,a=new pn;n.add(i,a,r);let o=new Yo(0xa8ccff,5592953,1.35),s=new fs(0xffe1bf,1.85),c=new fs(8503295,.5);c.position.set(70,45,90),n.add(o,s,c);let l=i_(t,n),u=d_(n),d=p_(n),f=g_(n),p=__(n),m=new Map,h=new Map,g=null,_=1,v=-1,y=null,b=[],x=[],S=null,C=!1,w=!1,T={w:1,h:1,dpr:1},E=0,D=hh(r,!0),O=Dg(),k=Dg(),A=Dg(),j=[],M=null,N=null,P=new gr,F=[],I=jg(863);for(let e=0;e<950;e++)F.push((I()-.5)*800,(I()-.5)*500,(I()-.5)*900);P.setAttribute(`position`,new ir(F,3));let ee=new Ai(P,new Ti({color:0xf5a465,size:.53,transparent:!0,opacity:.54,depthWrite:!1}));n.add(ee);let te=new Y(0xbaff4d),ne=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);function re(e,t){if(e=Og(Math.floor(Number(e)||0),0,2),e===v&&_===t.universe)return;_=t.universe,n_(i),i.clear(),v=e;let n=b_[v],r=Dg(...n.sun).normalize();if(s.position.set(...n.sun),s.color.set(n.sunColor),o.color.set(v===2?0x9aadc9:9816559),y=Wg(v,r),i.add(y),v!==2&&i.add(Gg(Dg(...n.sun),n.sunColor)),b=(_===2?[...n.planets.slice(0,+(v===0)),...Hm]:n.planets).map(e=>Hg(e,r)),b.forEach(e=>i.add(e)),i.add(Kg(v)),x=[],S=null,M=N=null,v>0&&t.mode!==`multiplayer`&&(M=Eh(v,r),i.add(M,kh(v,t.mode===`story`?[...id(v),...od(v)]:id(v)))),v===0){N=Dh(),i.add(N),x.push(Qg(`station`,[-160,50,-460])),S=t_(r,4100,-247),i.add(S);for(let e of Uu)i.add(e_(e.cx,e.cz,e.sx,e.sz,e.seed,Wu,Gu))}else v===1?x.push(Qg(`beacon`,[130,35,-410]),Qg(`relay`,[-180,75,-500])):x.push(Qg(`gateway`,[0,20,-900]));if(t.mode===`story`&&!v&&i.add(v_()),t.race||x.forEach(e=>i.add(e)),t.port){let{pos:e,moon:n}=t.port;n&&i.add(Hg({...n,pos:n.pos.toArray(),seed:770+v},r));let a=new pn;Yg(a,new Ri(75,80,14,32),qg(3687780),[0,-7,0]);for(let e of[22,58,70])Zg(a,e,.9,Jg(0x99ff57,1.6),[0,.3,0],[Cg/2,0,0]);for(let e of[-35,35])for(let t of[-36,36])Xg(a,[5,13,5],qg(0xa64629),[e,6,t]),Xg(a,[5,2,5],Jg(0xffb936,2),[e,13,t]);a.position.copy(e),i.add(a)}j=(t.race?.gates||[]).map(e=>{let t=new pn;Zg(t,50.6,2.6,qg(6366771));let n=new Jr({color:5300223,toneMapped:!1});Zg(t,48,1.25,n);for(let e=0;e<12;e++){let r=e*wg/12;Xg(t,[4,7,7],n,[51*Math.sin(r),51*Math.cos(r),0],[0,0,-r])}return t.position.copy(e.pos),i.add(t),{hoop:t,neon:n}}),C=!1}function ie(e){if(w||!e)return null;O.copy(e?.isVector3?e:Array.isArray(e)?A.fromArray(e):A.set(e.x||0,e.y||0,e.z||0));let t=k.copy(O).sub(r.position).dot(r.getWorldDirection(A))>0;O.project(r);let n=t?O.x:-O.x,i=t?O.y:-O.y;return{x:n,y:i,front:t,visible:t&&Math.abs(n)<=1&&Math.abs(i)<=1&&O.z>=-1&&O.z<=1,screenX:(n*.5+.5)*T.w,screenY:(.5-i*.5)*T.h,angle:Math.atan2(-i,n)*180/Cg}}function ae(i,o=1/60,s=`chase`,c=1){if(w||!i?.pos||!i?.q)return null;let l=typeof s==`string`?s:s?.mode||`chase`,_=typeof s==`string`?globalThis.matchMedia?.(`(pointer: coarse)`).matches?`medium`:`high`:s?.quality||`high`,O=Number(i.time)||E+o;if(E=O,o=Og(o,0,.09),T=o_(e,t,r,_),re(i.sector,i),i.race)for(let[e,{hoop:t,neon:n}]of j.entries())t.visible=e>=i.race.index,n.color.set(e===i.race.index?0xc5ff44:4508927);g&&g.shipId===i.shipId||(g&&(a.remove(g.model),n_(g.model)),g=f_(i.shipId,`player`,wd[i.pilot?.paint]),a.add(g.model),C=!1),g.model.position.copy(i.pos),mh(i,g.model.quaternion,ne?.matches),g.model.visible=l!==`cockpit`;let k=i.mode===`multiplayer`?Number(i.boosting):i.spool,F=Og((Number(i.throttle)||0)*(.6+k*.7),0,1.3);l_(g.jets,F,O);for(let e of g.jets)e.children[0].material.color.set(wd[i.pilot?.paint]?.jet||0xff6826).lerp(te,k),e.children[0].material.opacity=.72,e.children[1].material.color.set(i.boosting?0xebff97:0xffedaa),e.children[1].material.opacity=.83;let I=new Set;for(let e of i.entities||[]){if(!e||e.id===void 0||e.id===`player`||e.hull<=0)continue;I.add(e.id);let t=m.get(e.id);t&&t.shipId===e.shipId&&t.team===e.team||(t&&(a.remove(t.model),n_(t.model)),t=[`torpedo`,`generator`].includes(e.role)?u_(e):f_(e.shipId,e.team),m.set(e.id,t),a.add(t.model)),t.model.position.copy(e.pos),t.model.quaternion.copy(e.q),l_(t.jets,Og(e.velocity.length()/52,.04,1),O)}for(let[e,t]of m)I.has(e)||(a.remove(t.model),n_(t.model),m.delete(e));let ae=new Set;for(let e of i.powerups||[]){if(!e?.id||!e.pos)continue;ae.add(e.id);let t=h.get(e.id);t||(t=y_(e.kind),h.set(e.id,t),a.add(t)),t.position.copy(e.pos?.isVector3?e.pos:A.fromArray(e.pos)),t.rotation.y=O*.8,t.userData.shell.rotation.y=-O*1.3,t.userData.ring.rotation.x=Math.sin(O*1.2)*.28}for(let[e,t]of h)ae.has(e)||(a.remove(t),n_(t),h.delete(e));f(i.shots||[]),p(i.effects||[]);let oe=Og(g.model.userData.size||12,8,118),L=Math.max(26,oe*2.08),R=Math.max(8.2,oe*.49);u(i,l,oe);let se=D(i,l,oe,L,R,o,!C,c);if(C=!0,v===0&&Zu(r.position),r.lookAt(se),g.model.visible=l!==`cockpit`&&r.position.distanceTo(i.pos)>oe*.67,ee.visible=v===2&&!ne.matches,ee.visible){let e=P.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t)+o*(1+t%5);e.setXYZ(t,e.getX(t)+800*Math.round((i.pos.x-e.getX(t))/800),n+500*Math.round((i.pos.y-n)/500),e.getZ(t)+900*Math.round((i.pos.z-e.getZ(t))/900))}e.needsUpdate=!0,ee.frustumCulled=!1}M&&(M.material.uniforms.clock.value=O),N&&(N.position.x=45*Math.sin(O*.013),N.position.z=38*Math.sin(O*.024)),r.updateMatrixWorld(!0),d(g,i,r,l),y.position.copy(r.position),y.userData.points.material.uniforms.pixelRatio.value=T.dpr;let ce=r.position.distanceTo(Dg(0,-4350,0))-4100,le=v===0?.96*(1-Ag(450,1400,ce)):0;y.userData.sky.material.uniforms.haze.value=le,y.userData.sky.material.uniforms.time.value=O,y.userData.points.material.uniforms.opacity.value=(1-le)**2;for(let e of b)e.userData.body&&(v!==0||e!==b[0])&&(e.userData.body.rotation.y+=o*.007),e.userData.surfaceAtmosphere&&(e.userData.surfaceAtmosphere.visible=ce>500),e.userData.clouds&&(e.userData.clouds.rotation.y+=o*.012,e.userData.clouds.material.opacity=.62*Ag(450,1100,ce));S&&(S.material.uniforms.time.value=O,S.visible=ce<1500);for(let e of x)e.userData.spin&&(e.rotation.z+=o*e.userData.spin),e.userData.rotor&&(e.userData.rotor.rotation.z+=o*.12),e.userData.field&&(e.userData.field.material.uniforms.t.value=O);return t.render(n,r),i.target?ie(i.target):null}return{render:ae,project:ie,dispose(){w||(w=!0,n_(n),l.dispose(),t.dispose())},renderer:t,camera:r}}function S_(e,t){let n=r_(e,!0),r=new Sn,i=new ss(44,1,.12,5e3),a=new pn;r.add(a),n.toneMappingExposure=.83;let o=i_(n,r);r.environmentIntensity=.31;let s=new fs(0xffc179,3.25);s.position.set(-26,10,-3);let c=new fs(9751295,.82);c.position.set(23,7,-12);let l=new fs(0xffb46c,3.2);l.position.set(0,10,35),r.add(s,c,l,new Yo(0x9fc5ff,5202813,.65));let u=matchMedia(`(prefers-reduced-motion: reduce)`),d=null,f=null,p=2.4,m=.36,h=!1,g=0,_=0,v=12,y=!1,b=!1,x=0,S;function C(e,t){if(e===f&&d&&t===S)return;S=t,d&&(a.remove(d),n_(d)),f=e,d=Sg(e,t),a.add(d);let n=new Ln().setFromObject(d),r=n.getCenter(Dg()),i=n.getSize(Dg());v=Math.max(i.x,i.y,i.z,8),d.position.sub(r),p=2.4,m=.36,b=!1,x=0}let w=t=>{h=!0,b=!0,g=t.clientX,_=t.clientY,e.setPointerCapture?.(t.pointerId)},T=e=>{h&&(p+=(e.clientX-g)*.009,m=Og(m+(e.clientY-_)*.008,-.24,.65),g=e.clientX,_=e.clientY)},E=()=>{h=!1};e.style.touchAction=`none`,e.addEventListener(`pointerdown`,w),e.addEventListener(`pointermove`,T),e.addEventListener(`pointerup`,E),e.addEventListener(`pointercancel`,E),C(t);function D(t=1/60){if(y)return;let a=o_(e,n,i,`medium`);x+=Og(t,0,.08),h||b||u.matches||(p=2.4+Math.sin(x*.19)*.22);let o=v*Math.max(1.32,1.67*a.h/a.w);i.position.set(Math.sin(p)*Math.cos(m)*o,Math.sin(m)*o,Math.cos(p)*Math.cos(m)*o),i.lookAt(0,0,0),n.render(r,i)}return{setShip:C,render:D,dispose(){y||(y=!0,e.removeEventListener(`pointerdown`,w),e.removeEventListener(`pointermove`,T),e.removeEventListener(`pointerup`,E),e.removeEventListener(`pointercancel`,E),n_(r),o.dispose(),n.dispose())}}}var $=(e=0,t=0,n=0)=>new q(e,t,n),C_=Math.PI,w_=C_*2;$(0,1,0);var T_=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),E_=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296),D_=[$(-6200,950,-7200),$(-6e3,1e3,-3900),$(3500,1900,-9e3)].map(e=>e.normalize()),O_={ally:`#8cecff`,player:`#8cecff`,enemy:`#ff604c`,neutral:`#ffd080`},k_=(e,t)=>`rgb(`+e.map(e=>Math.round(T_(e*t,0,255))).join(`,`)+`)`,A_=e=>{let t=new Y(e);return[t.r,t.g,t.b].map(e=>Math.round((e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)*255))};function j_(){return{vertices:[],faces:[],engines:[]}}function M_(e,t,n){if(t.length<3)return;let r=$(...t[0]),i=$(...t[1]),a=$(...t[2]),o=i.sub(r).cross(a.sub(r)).normalize(),s=[];for(let n of t)s.push(e.vertices.length),e.vertices.push($(...n));e.faces.push({ids:s,normal:o,color:typeof n==`string`?A_(n):n})}function N_(e,t,n){let r=t.map(([e,t,n,r,i=0,a=0])=>[[-.58*t,n],[.58*t,n],[t,.4*n],[t,-.4*r],[.58*t,-r],[-.58*t,-r],[-t,-.4*r],[-t,.4*n]].map(([t,n])=>[t+i,n+a,e]));for(let t=0;t<r.length-1;t++)for(let i=0;i<8;i++){let a=(i+1)%8;M_(e,[r[t][i],r[t+1][i],r[t+1][a],r[t][a]],n[i===0?0:i===3||i===4?2:1])}M_(e,r[0],n[1]),M_(e,[...r.at(-1)].reverse(),n[2])}function P_(e,t,n,r,i,a,o,s){let c=i/2,l=a/2,u=o/2,d=[[-c,-l,-u],[c,-l,-u],[c,l,-u],[-c,l,-u],[-c,-l,u],[c,-l,u],[c,l,u],[-c,l,u]].map(([e,i,a])=>[t+e,n+i,r+a]);for(let t of[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]])M_(e,t.map(e=>d[e]),s)}function F_(e,t,n,r,i){let a=t.map(([e,t])=>[e,n+r,t]),o=t.map(([e,t])=>[e,n-r,t]);M_(e,a,i),M_(e,[...o].reverse(),i);for(let t=0;t<a.length;t++){let n=(t+1)%a.length;M_(e,[a[t],o[t],o[n],a[n]],i)}}function I_(e,t,n,r,i,a,o,s){N_(e,[[r-a,i*.78,i*.7,i*.7,t,n],[r-a*.77,i,i,i,t,n],[r-.21,i,i,i,t,n],[r,i*.78,i*.78,i*.78,t,n]],[o,o,`#15202d`]),M_(e,Array.from({length:12},(e,a)=>[t+Math.cos(a*w_/12)*i*.64,n+Math.sin(a*w_/12)*i*.64,r+.03]),s),e.engines.push({pos:$(t,n,r+.08),r:i})}var L_=new Map;function R_(e,t=0){let n=e+`-`+t,r=wd[t];if(L_.has(n))return L_.get(n);let i=zh(e),a=i.faction===`Obsidian Dominion`;i.size;let o=j_(),s=[a?`#78808c`:`#d0d9df`,a?`#454e5a`:`#8eabb8`,a?`#252b35`:`#324f60`],c=a?`#1b202c`:`#29404e`,l=a?`#70383f`:`#24566f`,u=r?.trim||i.color;if(r?.body&&(s[0]=r.body,s[1]=r.trim),e===`spectre`||e===`wraith`){N_(o,[[-6,.12,.08,.09],[-4.8,.48,.23,.23],[-2.4,.86,.47,.41],[-.5,1.29,.78,.57],[2.75,1.37,.75,.65],[4.4,.95,.47,.47],[5.1,.6,.24,.3]],s),N_(o,[[-4,.19,.08,.05,0,.38],[-2.3,.66,.22,.09,0,.63],[-.7,.92,.46,.15,0,.77],[1.3,.55,.12,.12,0,.79]],[l,l,c]);for(let t of[-1,1]){let n=(e,n)=>[t*e,n];F_(o,e===`wraith`?[n(.8,-1.6),n(3.15,-4),n(4.78,-4.55),n(4.31,-1.56),n(3.53,.8),n(5.11,3.79),n(3.5,4.32),n(1.11,2.2)]:[n(.84,-2.2),n(3.12,-.75),n(5.06,2.69),n(4.29,4.7),n(1.06,3.18)],.02,.23,s[1]),F_(o,[n(1.15,-1.4),n(2.85,-.35),n(4.08,2.13),n(3.42,2.27),n(1.2,.72)],.28,.11,s[0]),F_(o,[n(3.14,.17),n(3.36,.4),n(4.6,2.72),n(4.39,2.85)],.42,.034,u);let r=t*(e===`wraith`?1.8:2.1);N_(o,[[-.7,.3,.32,.25,r,0],[.36,.64,.56,.5,r,0],[2.82,.74,.6,.54,r,0],[4.03,.56,.4,.39,r,0]],s),I_(o,r,-.03,5.02,.64,2.3,s[1],u),P_(o,t*3.64,.2,.43,.27,.3,1.55,c),P_(o,t*4.57,.54,3.15,.16,.64,.79,s[0]);for(let e=0;e<4;e++)P_(o,r,.61,1.15+e*.31,.42,.04,.105,c)}}else if(e===`titan`||e===`ravager`||e===`horizon`){let t=e===`horizon`?1.8:2.15,n=e===`horizon`?2.65:3.38;N_(o,[[-5.8,.45,.28,.22],[-4.9,1.23,.61,.43],[-2.9,t,.67,.76],[.1,t,.94,.82],[3.4,t*.98,.78,.73],[4.85,1.19,.46,.54]],s),N_(o,[[-4.2,.39,.13,.11,0,.64],[-3.2,.87,.43,.1,0,.77],[-1.8,1.11,.49,.14,0,.89],[-.45,.72,.22,.1,0,.94]],[l,l,c]),F_(o,[[-.7,-.4],[.7,-.4],[.93,.68],[.88,3.26],[-.88,3.26],[-.93,.68]],.99,.14,s[0]),P_(o,0,1.16,1.35,.2,.08,2.2,u),e===`horizon`?(P_(o,0,1.48,1.05,1.3,.16,.84,l),P_(o,0,1.62,1.04,.12,.5,.12,u)):I_(o,0,-.08,5.44,.67,2.5,s[1],u);for(let t of[-1,1]){let r=(e,n)=>[t*e,n];F_(o,[r(1.24,-3.42),r(4.2,-2.04),r(4.68,1.65),r(3.72,3.62),r(1.29,3.52)],-.2,.3,s[1]),e===`horizon`&&F_(o,[r(1.1,-2.1),r(2.4,-1.85),r(4.17,-.37),r(4.65,2.08),r(3.16,4.11),r(1.24,2.46)],.25,.15,s[0]);let i=t*n;N_(o,[[-4,.4,.4,.4,i,.05],[-2.8,.98,.73,.6,i,.05],[.25,1.06,.8,.67,i,.05],[3.62,.88,.71,.63,i,.05],[4.3,.74,.45,.52,i,.05]],s),I_(o,i,-.04,5.48,.75,2.5,s[1],u),P_(o,i,.36,-3.38,.48,.48,1.6,c),F_(o,[r(n-.72,-2.3),r(n+.7,-2.18),r(n+.76,-1.76),r(n-.76,-1.82)],.91,.052,u);for(let e=0;e<7;e++)P_(o,i,.94,.12+e*.25,1.15,.05,.085,c);if(e===`horizon`)for(let e=0;e<3;e++)P_(o,i,.9,-.6+e*.95,.94,.24,.77,s[0])}}else{let t=e===`eclipse`,n=e===`leviathan`,r=t?2.6:2.2;N_(o,[[-6,.55,.32,.34],[-4.9,1.5,.63,.52],[-3.6,r,.82,.72],[.1,r*1.08,1.04,.88],[3.75,r*1.19,.93,.72],[5.36,1.54,.51,.47]],s),N_(o,[[-3.8,.52,.19,.09,0,.92],[-2.6,1,.52,.1,0,1.08],[-.8,.93,.72,.1,0,1.22],[.3,.52,.29,.09,0,1.18]],[s[0],s[1],c]),P_(o,0,1.65,-2.45,.95,.11,.35,l),P_(o,0,1.3,1.7,t?1.2:.5,.7,t?2.4:1.45,c),P_(o,0,1.73,1.7,t?.55:.2,.12,1.5,u),I_(o,0,-.1,5.65,.75,2.4,s[1],u);for(let e of[-1,1]){let r=(t,n)=>[e*t,n];F_(o,[r(2,-3.3),r(3.65,-2.65),r(4.42,-1),r(4.3,3.9),r(3.3,4.7),r(1.8,3.4)],-.26,.5,s[1]),N_(o,[[t?-5.9:-2.8,.27,.3,.28,e*3.4,.15],[-2.2,.74,.6,.59,e*3.4,.15],[.8,.9,.79,.66,e*3.4,.15],[3.6,.79,.63,.58,e*3.4,.15],[4.33,.45,.35,.35,e*3.4,.15]],s),F_(o,[r(2.53,-1.83),r(4.08,-1.66),r(4.23,1.96),r(2.58,2.36)],.95,.07,c);for(let t=0;t<8;t++)P_(o,e*2.72,1.06,-1.45+t*.42,.1,.04,.16,u);if(n)for(let t=0;t<6;t++)P_(o,e*4.06,.41,-1.5+t*.7,.08,.1,.36,u);else for(let t=0;t<4;t++)P_(o,e*2.15,1,-1.6+t*.9,.45,.37,.45,c);I_(o,e*2.74,-.03,5.5,.77,2.4,s[1],u)}}let d=i.size/12;return o.vertices.forEach(e=>e.multiplyScalar(d)),o.engines.forEach(e=>{e.pos.multiplyScalar(d),e.r*=d}),o.scale=d,L_.set(n,o),o}var z_=new Map;function B_(e){if(z_.has(e))return z_.get(e);let t=zh(e),n=t.faction===`Obsidian Dominion`,r=t.size>30,i=j_(),a=[n?`#7e8792`:`#d8e0e3`,n?`#515c68`:`#a0b8c3`,n?`#222b35`:`#395260`],o=r?2.4:e===`spectre`||e===`wraith`?1.35:2;N_(i,[[-5.8,.15,.14,.12],[-1.9,o,.6,.53],[3.7,o*.89,.76,.55],[5.2,o*.43,.3,.31]],a);for(let n of[-1,1]){let r=(e,t)=>[n*e,t],o=e===`wraith`,s=[`titan`,`ravager`,`leviathan`,`executioner`,`eclipse`,`horizon`].includes(e);F_(i,o?[r(.7,-1.5),r(4.65,-4.3),r(3.42,.85),r(4.9,3.8),r(1.1,2.4)]:s?[r(1.1,-3.1),r(4.2,-1.9),r(4.4,2.35),r(3.2,4.4),r(1.1,3.2)]:[r(.86,-2.1),r(4.9,2.7),r(4.1,4.5),r(1.06,3.2)],.02,.2,a[1]),I_(i,n*(s?3.15:2),0,5.15,.56,1.9,a[1],t.color),F_(i,[r(3.2,.2),r(3.45,.37),r(4.25,2.75),r(4.05,2.8)],.25,.04,t.color)}(r||e===`titan`||e===`ravager`)&&I_(i,0,-.08,5.45,.67,2.2,a[1],t.color);let s=t.size/12;return i.vertices.forEach(e=>e.multiplyScalar(s)),i.engines.forEach(e=>{e.pos.multiplyScalar(s),e.r*=s}),i.scale=s,z_.set(e,i),i}function V_(e,t,n,r,i=48){for(let a=0;a<i;a++){let o=a*w_/i,s=(a+1)*w_/i;M_(e,[[Math.cos(o)*(t-n),Math.sin(o)*(t-n),0],[Math.cos(o)*(t+n),Math.sin(o)*(t+n),0],[Math.cos(s)*(t+n),Math.sin(s)*(t+n),0],[Math.cos(s)*(t-n),Math.sin(s)*(t-n),0]],r)}}function H_(e){let t=j_(),n=`#849ca9`,r=`#3d5263`,i=`#81e9ff`;if(e===`station`){V_(t,31,2,n),V_(t,28,.6,r),V_(t,33,.6,i),V_(t,23,1.3,r),P_(t,0,0,0,11,11,34,n);for(let e=0;e<12;e++){let a=e*w_/12,o=Math.cos(a),s=Math.sin(a);P_(t,o*30,s*30,0,5,5,6,n),P_(t,o*30,s*30,-3.2,3,1,.2,i),M_(t,[[o*7-s*.8,s*7+o*.8,0],[o*30-s*.8,s*30+o*.8,0],[o*30+s*.8,s*30-o*.8,0],[o*7+s*.8,s*7-o*.8,0]],r)}}else if(e===`gateway`){V_(t,57,3.5,n,56),V_(t,50,.65,i,56),V_(t,59,.6,r,56);for(let e=0;e<12;e++){let n=e*w_/12,i=Math.cos(n),a=Math.sin(n);P_(t,i*57,a*57,0,7,7,10,r),P_(t,i*61,a*61,-5,3,3,.2,`#ffb86b`)}}else{let a=e===`relay`?13:7;V_(t,a,1,n),V_(t,a*.8,.5,i),P_(t,0,0,0,a*.7,a*3,a*.7,r),P_(t,0,a*1.6,0,a*.35,a*.35,a*.35,i),e===`relay`&&(P_(t,-16,0,0,20,2.1,7,n),P_(t,16,0,0,20,2.1,7,n))}return t}var U_=[[{kind:`station`,pos:$(-160,50,-460),radius:39}],[{kind:`beacon`,pos:$(130,35,-410),radius:12},{kind:`relay`,pos:$(-180,75,-500),radius:25}],[{kind:`gateway`,pos:$(0,20,-900),radius:67}]].map(e=>e.map(e=>({...e,g:H_(e.kind)}))),W_=Hm.map(e=>({...e,pos:$(...e.pos)})),G_=[[{pos:$(4775,1850,-14250),r:610,kind:`gas`,ring:!0},{pos:$(-5375,1450,-12250),r:390,kind:`moon`}],[{pos:$(2825,-1225,-8250),r:1100,kind:`gas`,ring:!0},{pos:$(-5e3,3750,-13750),r:620,kind:`red`}],[{pos:$(3625,-3125,-10250),r:1460,kind:`red`},{pos:$(-4750,1875,-11250),r:590,kind:`moon`}]];function K_(e,t){let n=t.createElement(`canvas`);n.width=n.height=320;let r=n.getContext(`2d`),i=r.createImageData(n.width,n.height),a=E_(94+e.charCodeAt(0)),o=e===`gas`?[175,155,125]:e===`red`?[160,84,54]:[115,126,140];for(let t=0;t<n.height;t++)for(let r=0;r<n.width;r++){let n=(r-159.5)/157,s=(t-159.5)/157,c=n*n+s*s;if(c>1)continue;let l=Math.sqrt(1-c),u=Math.atan2(n,l),d=Math.asin(s),f=Math.sin(u*7+Math.sin(d*11)*1.7)*Math.cos(d*6)+.4*Math.cos(u*17-d*13)+.18*Math.sin(u*39+d*41),p=(a()-.5)*5;e===`gas`&&(f=Math.sin(d*35+.22*Math.sin(u*7))*.8+Math.sin(d*89+Math.sin(u*12)*.4)*.25+f*.42),e===`red`&&(f+=Math.max(0,Math.sin(u*23+Math.sin(d*11)*3)*Math.cos(d*16))**4*.34);let m=.14+.99*Math.max(0,-n*.6-s*.5+l*.62),h=(1-l)**3.5*.18,g=(t*320+r)*4,_=e===`gas`?[220,182,132]:e===`red`?[239,110,59]:[125,167,220];for(let t=0;t<3;t++)i.data[g+t]=Math.round(T_((o[t]+f*(e===`gas`?27:19)+p)*m+_[t]*h,0,255));i.data[g+3]=T_((1-c)*9500,0,255)}return r.putImageData(i,0,0),n}function q_(e,t){let n=e.createElement(`canvas`);n.width=768,n.height=384;let r=n.getContext(`2d`),i=E_(133+t*65),a=t===1?[`94,40,167`,`17,108,151`,`111,85,177`]:t===2?[`157,63,38`,`96,33,85`,`170,74,46`]:[`29,72,135`,`94,48,126`,`36,118,147`];r.clearRect(0,0,768,384),r.globalCompositeOperation=`screen`;for(let e=0;e<110;e++){let n=35+i()*700,o=192+Math.sin(n*.009+t*2)*70+(i()-.5)*150,s=18+i()*65,c=r.createRadialGradient(n,o,0,n,o,s),l=a[e%3];c.addColorStop(0,`rgba(`+l+`,`+(.1+i()*.14)+`)`),c.addColorStop(.33,`rgba(`+l+`,.06)`),c.addColorStop(1,`rgba(`+l+`,0)`),r.fillStyle=c,r.fillRect(n-s,o-s,s*2,s*2)}return r.globalCompositeOperation=`source-over`,n}function J_(e){let t=E_(8629+e*91),n=[],r=e===0?0:e===1?7:3;for(let i=0;i<4;i++)for(let i=0;i<r;i++){let r=(t()<.5?-1:1)*(350+t()*(e===1?950:1350)),i=(t()-.5)*(e===1?670:1e3),a=-650-t()*3300,o=.9+t()**3*(e===1?25:16),s=$(o*(.7+t()*.7),o*(.6+t()*.75),o*(.8+t()*.65)),c=new ht().setFromEuler(new Jt(t()*w_,t()*w_,t()*w_));t(),t(),t(),n.push({pos:$(r,i,a),q:c,scale:s,r:o*1.6})}return n}var Y_=(()=>{let e=j_(),t=new ao(1,1),n=t.attributes.position;for(let t=0;t<n.count;t+=3){let r=[];for(let e=0;e<3;e++){let i=n.getX(t+e),a=n.getY(t+e),o=n.getZ(t+e),s=1+.09*Math.sin(i*6+a*4)*Math.cos(o*5);r.push([i*s,a*s,o*s])}M_(e,r,`#626974`)}return t.dispose(),e})();function X_(){let e=j_(),t=4100,n=7e3/22,r=(e,n)=>-4348+Math.sqrt(Math.max(0,t*t-e*e-n*n));for(let i=0;i<22;i++)for(let a=0;a<22;a++){let o=-3500+i*n,s=-3500+a*n,c=[[o,s],[o+n,s],[o+n,s+n],[o,s+n]];if(c.some(([e,n])=>e*e+n*n>t*t*.96))continue;let l=.5+.5*Math.sin(i*.71+a*.53),u=[23+7*l,77+14*l,107+20*l];M_(e,c.map(([e,t])=>[e,r(e,t),t]),u),e.faces.at(-1).surface=`water`}for(let{cx:t,cz:n,sx:i,sz:a,seed:o}of Uu){let s=(e,r)=>{let s=e*w_/40,c=r/15,l=Math.cos(s)*c*i,u=Math.sin(s)*c*a,d=Yu(t,n,i,a,o,Wu,Gu,l,u);return[t+l,d.y,n+u]},c=Array.from({length:16},(e,t)=>Array.from({length:40},(e,n)=>s(n,t)));for(let t=0;t<15;t++)for(let n=0;n<40;n++){let i=(n+1)%40,a=c[t][n],o=c[t][i],s=c[t+1][i],l=c[t+1][n],u=l[1]-r(l[0],l[2]),d=u>245?`#c0c9c9`:u>110?`#868378`:u>22?`#65714f`:`#a4997a`;for(let n of t===0?[[a,s,l]]:[[a,o,s],[a,s,l]])M_(e,n,d),e.faces.at(-1).surface=`land`}}return e}function Z_(e,t){let n=j_(),r=(t,n)=>[t,nd(e,t,n),n];if(e)for(let t=-3520;t<3520;t+=160)for(let i=-5440;i<2560;i+=160){let a=r(t,i),o=r(t+160,i),s=r(t,i+160),c=r(t+160,i+160),l=e===1?a[1]>20?`#abebff`:a[1]>-215?`#5798bb`:`#294881`:a[1]<-265?`#4a3034`:a[1]<-120?`#302632`:`#221e2d`;M_(n,[a,s,o],l),M_(n,[o,s,c],l)}for(let{x:r,z:i,base:a,height:o,radius:s}of[...id(e),...t?od(e):[]]){let t=e===1,c=(e,t,n)=>[r+s*n*Math.cos(e*w_/6),a+t*o,i+s*n*Math.sin(e*w_/6)];for(let r=0;r<6;r++)M_(n,[c(r,0,1),c(r+1,0,1),c(r+1,.76,.78),c(r,.76,.78)],t?`#48d9ff`:e?`#734454`:`#535748`),M_(n,[c(r,.76,.78),c(r+1,.76,.78),c(r+1,1,e===2?.72:0),c(r,1,e===2?.72:0)],t?`#c6ffff`:e?`#ec7842`:`#537443`)}return n}var Q_=X_(),$_=new ht,e1=$(),t1=$(0,-4350,0),n1=(()=>{let e=E_(72391),t=[];for(let n=0;n<390;n++){let n=(e()-.5)*5100,r=(e()-.5)*5100;if(n*n+r*r>13448e3||Uu.some(({cx:e,cz:t,sx:i,sz:a})=>((n-e)/i)**2+((r-t)/a)**2<.95))continue;let i=-4350+Math.sqrt(1681e4-n*n-r*r)+4;t.push({p:$(n,i,r),span:12+e()*28,phase:e()*w_})}return t})();function r1(e){let t=e.getContext(`2d`,{alpha:!1});if(!t)throw Error(`Canvas 2D graphics are unavailable.`);let n=e.ownerDocument||document,r=new Map,i=new Map,a=new ss(66,1,.16,33e3),o=new ht,s=hh(a,!0),c=$(),l=$(),u=new ht,d=matchMedia(`(prefers-reduced-motion: reduce)`),f=$(),p=$(),m=$(),h=1,g=1,_=.5,v=.5,y=1,b=-1,x=null,S=[],C=!1,w=!1,T=0,E=2e3,D=$(),O=$(),k=$(),A=$(),j=$(),M=E_(84962),N=Array.from({length:1900},()=>{let e=M()*2-1,t=M()*w_,n=Math.sqrt(1-e*e);return{dir:$(n*Math.cos(t),e,n*Math.sin(t)),size:.35+M()**6*2,alpha:.2+M()*.7,hue:M()}}),P=e=>(c.copy(e).sub(a.position).applyQuaternion(o),{x:c.x,y:c.y,z:-c.z}),F=e=>{let t=P(e);return t.z<=.22?null:{x:_+t.x*y/t.z,y:v-t.y*y/t.z,z:t.z}};function I(e){if(!e||w)return null;let t=P(e?.isVector3?e:Array.isArray(e)?l.fromArray(e):l.set(e.x||0,e.y||0,e.z||0)),n=t.z>.2,r=Math.max(.2,Math.abs(t.z)),i=t.x*y/(r*_),a=t.y*y/(r*v);return{x:i,y:a,front:n,visible:n&&Math.abs(i)<=1&&Math.abs(a)<=1,screenX:(i*.5+.5)*h,screenY:(.5-a*.5)*g,angle:Math.atan2(-a,i)*180/C_}}function ee(){let t=Math.max(1,e.clientWidth||e.width||640),n=Math.max(1,e.clientHeight||e.height||360),r=Math.min(1,1280/t,860/n),i=Math.round(t*r),o=Math.round(n*r);(e.width!==i||e.height!==o)&&(e.width=i,e.height=o),h=i,g=o,_=h*.5,v=g*.5,a.aspect=h/g,y=v/Math.tan(a.fov*C_/360),a.updateProjectionMatrix()}function te(e,n,r,i,a=.65){if(r<.4||r>h*4)return;let o=t.createRadialGradient(e,n,0,e,n,r);o.addColorStop(0,`rgba(255,255,255,`+a+`)`),o.addColorStop(.13,i),o.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=o,t.fillRect(e-r,n-r,r*2,r*2)}function ne(){let e=t.createLinearGradient(0,0,0,g);e.addColorStop(0,b===2?`#130b16`:`#050a18`),e.addColorStop(.5,`#030712`),e.addColorStop(1,b===1?`#101225`:`#0a1222`),t.fillStyle=e,t.fillRect(0,0,h,g),i.has(b)||i.set(b,q_(n,b));let r=i.get(b);t.globalCompositeOperation=`screen`;let s=[$(-.3,0,-1),$(.85,.25,-.4),$(.1,.5,1),$(-1,.1,.1)];for(let e=0;e<s.length;e++){let n=s[e].normalize().applyQuaternion(o),i=-n.z;if(i<.12)continue;let a=_+n.x*y/i,c=v-n.y*y/i,l=h*1.42/Math.max(.62,i),u=l*.5;t.globalAlpha=.16,t.drawImage(r,a-l*.5,c-u*.5,l,u)}t.globalAlpha=1,t.globalCompositeOperation=`source-over`;let l=F(m.copy(a.position).addScaledVector(D_[b],12e3));if(T>.01){O.copy(D).applyQuaternion(o);let e=Math.hypot(O.x,O.y);if(e>.06){let n=O.x/e,r=-O.y/e,i=Math.sqrt(Math.max(0,1-(4100/Math.max(4100,E+4100))**2)),a=T_(y*(O.z-i)/e,-g*3,g*3),o=_+n*a,s=v+r*a,c=t.createLinearGradient(o-n*g*.2,s-r*g*.2,o+n*g*.92,s+r*g*.92);c.addColorStop(0,`#755876`),c.addColorStop(.18,`#fac598`),c.addColorStop(.52,`#a96871`),c.addColorStop(1,`#3a4473`),t.globalAlpha=T,t.fillStyle=c,t.fillRect(0,0,h,g),t.globalAlpha=1}else t.globalAlpha=T,t.fillStyle=O.z<0?`#467cac`:`#789ba9`,t.fillRect(0,0,h,g),t.globalAlpha=1;if(l){let e=Math.max(h,g)*.75,n=t.createRadialGradient(l.x,l.y,1,l.x,l.y,e);n.addColorStop(0,`rgba(255,223,149,`+T*.6+`)`),n.addColorStop(.18,`rgba(255,181,102,`+T*.34+`)`),n.addColorStop(.47,`rgba(240,169,112,`+T*.1+`)`),n.addColorStop(1,`rgba(230,159,114,0)`),t.fillStyle=n,t.fillRect(0,0,h,g)}}for(let e of N){c.copy(e.dir).applyQuaternion(o);let n=-c.z;if(n<.1)continue;let r=_+c.x*y/n,i=v-c.y*y/n;if(r<-3||r>h+3||i<-3||i>g+3)continue;t.fillStyle=e.hue>.85?`#f7d7b7`:e.hue<.18?`#98c8ff`:`#e5edff`;let a=1-T*(.98-.24*T_(e.dir.dot(D)));t.globalAlpha=e.alpha*a,t.fillRect(r,i,e.size,e.size),e.size>1.9&&(t.globalAlpha=e.alpha*a*.21,t.fillRect(r-2,i+.45,5,1),t.fillRect(r+.45,i-2,1,5))}if(t.globalAlpha=1,l&&b===2){let e=y*.089*12e3/l.z;te(l.x,l.y,e*1.75,`rgba(255,228,184,.6)`,1),t.fillStyle=`#060d18`,t.strokeStyle=`#ffefd1`,t.lineWidth=1.6,t.beginPath(),t.arc(l.x,l.y,e,0,w_),t.fill(),t.stroke()}else if(l){let e=y*.012*12e3/l.z;te(l.x,l.y,e*8,`rgba(255,174,106,.44)`,.9),t.fillStyle=`#fff5d9`,t.beginPath(),t.arc(l.x,l.y,e,0,w_),t.fill()}}function re(e){let i=F(e.pos);if(!i)return;let o=a.position.distanceTo(e.pos),s=Math.min(Math.max(h,g)*2,e.r*y/Math.sqrt(Math.max(1,o*o-e.r*e.r)));if(s<.5||i.x+s*2.4<-20||i.x-s*2.4>h+20||i.y+s*2.4<-20||i.y-s*2.4>g+20)return;r.has(e.kind)||r.set(e.kind,K_(e.kind,n));let c=F(m.copy(e.pos).addScaledVector(D_[b],400)),l=c?Math.atan2(c.y-i.y,c.x-i.x)+2.45:0;if(e.ring){t.save(),t.translate(i.x,i.y),t.rotate(-.28);for(let e=0;e<16;e++){if(e===7||e===8)continue;let n=s*(1.28+e*.056);t.strokeStyle=`rgba(206,187,147,`+(.22+e*.023)+`)`,t.lineWidth=Math.max(1,s*.027),t.beginPath(),t.ellipse(0,0,n,n*.32,0,0,w_),t.stroke()}t.restore()}if(e.kind!==`moon`){let n=t.createRadialGradient(i.x,i.y,s*.94,i.x,i.y,s*1.1);n.addColorStop(0,`rgba(96,167,230,0)`),n.addColorStop(.34,e.kind===`red`?`rgba(255,130,69,.10)`:`rgba(122,162,240,.10)`),n.addColorStop(1,`rgba(71,119,255,0)`),t.fillStyle=n,t.fillRect(i.x-s*1.1,i.y-s*1.1,s*2.2,s*2.2)}if(t.save(),t.translate(i.x,i.y),t.rotate(l),t.drawImage(r.get(e.kind),-s,-s,s*2,s*2),t.restore(),e.ring){t.save(),t.translate(i.x,i.y),t.rotate(-.28);for(let e=0;e<16;e++){if(e===7||e===8)continue;let n=s*(1.28+e*.056);t.strokeStyle=`rgba(222,198,155,`+(.23+e*.025)+`)`,t.lineWidth=Math.max(1,s*.027),t.beginPath(),t.ellipse(0,0,n,n*.32,0,0,C_),t.stroke()}t.restore()}}function ie(e){let t=[],n=e.at(-1),r=n.z>.28;for(let i of e){let e=i.z>.28;if(r!==e){let e=(.28-n.z)/(i.z-n.z);t.push({x:n.x+(i.x-n.x)*e,y:n.y+(i.y-n.y)*e,z:.28})}e&&t.push(i),n=i,r=e}return t}function ae(e,n,r=$_,i=null,o=1,s=!1){let c=e.vertices.map(e=>(m.copy(e),i&&m.multiply(i),m.applyQuaternion(r).add(n),P(m))),l=[];for(let t of e.faces){let i=t.ids.map(e=>c[e]);if(i.every(e=>e.z<=.28)||(i.some(e=>e.z<.28)&&(i=ie(i)),i.length<3))continue;let s=i.map(e=>({x:_+e.x*y/e.z,y:v-e.y*y/e.z}));if(s.every(e=>e.x<-2)||s.every(e=>e.x>h+2)||s.every(e=>e.y<-2)||s.every(e=>e.y>g+2))continue;let u=i.reduce((e,t)=>e+t.z,0)/i.length;f.copy(t.normal).applyQuaternion(r);let d=T_((.47+.53*Math.abs(f.dot(p)))*o,.22,1.3),m=k_(t.color,d);if(t.surface){k.set(0,0,0);for(let n of t.ids)k.add(e.vertices[n]);k.multiplyScalar(1/t.ids.length).add(n);let r=a.position.distanceTo(k),i=T_(1-Math.exp(-r*49e-5))*.61;if(A.copy(a.position).sub(k).normalize(),t.surface===`water`){f.copy(k).sub(t1).normalize(),j.copy(A).add(p).normalize();let e=(1-T_(f.dot(A)))**3.1,n=Math.max(0,f.dot(j))**23,r=.7+.3*Math.max(0,f.dot(p));m=k_([t.color[0]*r+e*45+n*155,t.color[1]*r+e*57+n*115,t.color[2]*r+e*70+n*67].map((e,t)=>e*(1-i)+[93,151,177][t]*i),1)}else d=.6+.56*Math.abs(f.dot(p)),m=k_(t.color.map(e=>e*d).map((e,t)=>e*(1-i)+[104,157,179][t]*i),1)}l.push({points:s,depth:u,color:m})}l.sort((e,t)=>t.depth-e.depth),t.lineJoin=`round`;for(let e of l){t.fillStyle=e.color,t.beginPath(),t.moveTo(e.points[0].x,e.points[0].y);for(let n=1;n<e.points.length;n++)t.lineTo(e.points[n].x,e.points[n].y);t.closePath(),t.fill(),s&&(t.strokeStyle=`rgba(6,15,25,.28)`,t.lineWidth=.55,t.stroke())}}function oe(e){if(E<0||E>1200)return;let n=1-T_((E-280)/900);t.lineCap=`round`;for(let r of n1){let i=F(r.p);if(!i||i.x<-20||i.x>h+20||i.y<-20||i.y>g+20)continue;let o=a.position.distanceTo(r.p);if(o<100||o>3100)continue;A.copy(a.position).sub(r.p).normalize(),f.copy(r.p).sub(t1).normalize(),j.copy(A).add(p).normalize();let s=Math.max(0,f.dot(j))**15,c=.35+.65*(.5+.5*Math.sin(e*1.4+r.phase))**1.7,l=r.span*(.4+.6*c),u=F(m.copy(r.p).add($(l,0,6)));!u||Math.hypot(u.x-i.x,u.y-i.y)<.5||(t.globalAlpha=(.1+.37*s)*c*n,t.strokeStyle=s>.16?`#fbd69e`:`#b0e2eb`,t.lineWidth=Math.max(.6,Math.min(1.6,850/o)),t.beginPath(),t.moveTo(i.x,i.y),t.lineTo(u.x,u.y),t.stroke())}t.globalAlpha=1}function L(e,n,r,i,o){if(i<.02)return;let s=$(0,0,1).applyQuaternion(r),c=a.position.clone().sub(n).normalize();if(s.dot(c)<.35)return;let l=T_(i*.4,0,.5),u=o===`player`?i>1?`186,255,64`:`255,153,64`:`167,211,221`;for(let a of e.engines){let o=$().copy(a.pos).applyQuaternion(r).add(n),s=$().copy(a.pos).add($(0,0,.65+i*1.4).multiplyScalar(e.scale)).applyQuaternion(r).add(n),c=F(o),d=F(s);if(!c||!d)continue;let f=Math.max(.7,a.r*y/c.z),p=t.createLinearGradient(c.x,c.y,d.x,d.y);p.addColorStop(0,`rgba(`+u+`,`+l+`)`),p.addColorStop(.45,`rgba(`+u+`,`+l*.35+`)`),p.addColorStop(1,`rgba(`+u+`,0)`),t.strokeStyle=p,t.lineCap=`round`,t.lineWidth=Math.max(.7,f*.45),t.beginPath(),t.moveTo(c.x,c.y),t.lineTo(d.x,d.y),t.stroke()}}function R(e,n,r,i){t.save(),t.beginPath();let o=!1;for(let i=0;i<=48;i++){let a=w_*i/48,s=n*Math.sin(a),c=F(m.set(n*Math.cos(a),r?0:s,r?s:0).add(e));c&&(o?t.lineTo(c.x,c.y):t.moveTo(c.x,c.y)),o=!!c}r&&(t.fillStyle=`#413d59`,t.fill()),t.strokeStyle=i,t.lineWidth=T_(4*y/Math.max(1,a.position.distanceTo(e)),2,20),t.stroke(),t.restore()}function se(e){let n=F(e.pos),r=F(e.prev||e.pos);if(!n||!r)return;let i=e.color||O_[e.team]||O_.player;t.lineCap=`round`,t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(r.x,r.y),t.strokeStyle=i+`64`,t.lineWidth=e.kind===`plasma`?7:4,t.stroke(),t.strokeStyle=i,t.lineWidth=e.kind===`plasma`?3:1.5,t.stroke()}function ce(e){let n=F(e.pos);if(!n)return;let r=T_(1-e.life/Math.max(.01,e.maxLife)),i=Math.min(h*.6,Math.max(2,(e.size||3)*(1+3*r)*y/n.z)),a=e.kind===`explosion`?`#ffa25e`:e.kind===`shield`||e.kind===`scan`||e.kind===`warp`?`#64e8ff`:O_[e.team]||O_.enemy;t.globalAlpha=(1-r)*.82,te(n.x,n.y,i,a+`99`,.95),t.globalAlpha=1}function le(n,r=1/60,i=`chase`,c=1){if(w||!n?.pos||!n.q)return null;let f=typeof i==`string`?i:i?.mode||`chase`,m=T_(Math.floor(Number(n.sector)||0),0,2);r=T_(r,0,.09),m!==b&&(b=m,x=(b||n.mode===`story`)&&n.mode!==`multiplayer`?Z_(b,n.mode===`story`):null,S=J_(b),C=!1);let _=T_(zh(n.shipId).size,8,118),v=Math.max(26,_*2.08),O=Math.max(8.2,_*.49);a.aspect=(e.clientWidth||1)/(e.clientHeight||1);let k=s(n,f,_,v,O,r,!C,c);C=!0,b===0&&Zu(a.position),mh(n,u,d.matches),a.lookAt(k),a.updateMatrixWorld(!0),o.copy(a.quaternion).invert(),ee(),p.copy(D_[b]),E=a.position.distanceTo(t1)-4100,D.copy(a.position).sub(t1).normalize(),T=b===0?.91*(1-T_((E-190)/1080))**1.4:0,ne(),[...n.universe===2?W_:G_[b]].sort((e,t)=>t.pos.distanceToSquared(a.position)-e.pos.distanceToSquared(a.position)).forEach(re),x&&ae(x,e1,$_,null,1.18),b===0&&E<1700&&(ae(Q_,e1,$_,null,.9),oe(Number(n.time)||0));let A=[];if(n.port?.moon&&re(n.port.moon),n.port&&R(n.port.pos,68,!0,`#aeff46`),n.race)for(let e=n.race.gates.length-1;e>=n.race.index;e--)R(n.race.gates[e].pos,48,!1,e===n.race.index?`#c5ff44`:`#44ccff`);if(!n.race&&n.guide?.waypoint){let e=F(n.guide.pos);e&&A.push({type:`landmark`,p:e,l:{pos:n.guide.pos,g:U_[1][1].g}})}if(n.mode===`story`&&n.missionIndex===3)for(let e=0;e<24;e++){let n=e*2.4,r=F($(130+Math.cos(n)*154,35+Math.sin(n)*150,-585-36*Math.cos(11*n)));if(!r)continue;let i=Math.min(35,6*y/r.z);t.save(),t.translate(r.x,r.y),t.rotate(n),t.fillStyle=e%4?`#556679`:`#9e6247`,t.fillRect(-i,-i*.24,2*i,i*.48),t.restore()}for(let e of S){let t=F(e.pos);if(!t)continue;let n=e.r*y/t.z;n<1.1||t.x+n<-5||t.x-n>h+5||t.y+n<-5||t.y-n>g+5||A.push({type:`rock`,p:t,rock:e})}if(!n.race)for(let e of U_[b]){let t=F(e.pos);if(t){let n=e.radius*y/t.z;t.x+n>=0&&t.x-n<=h&&t.y+n>=0&&t.y-n<=g&&A.push({type:`landmark`,p:t,l:e})}}for(let e of n.entities||[]){if(!e?.pos||!e.q||e.dead||e.hull<=0||e.id===`player`)continue;let t=F(e.pos);if(!t)continue;let n=zh(e.shipId).size*y/t.z;n<.7||t.x+n<0||t.x-n>h||t.y+n<0||t.y-n>g||A.push({type:`ship`,p:t,e,r:n})}A.sort((e,t)=>t.p.z-e.p.z);for(let e of A.slice(-170))if(e.type===`rock`)ae(Y_,e.rock.pos,e.rock.q,e.rock.scale,.85,!0);else if(e.type===`landmark`){let t=e.l.kind===`gateway`?$_:new ht().setFromEuler(new Jt(.12,.18,.1+(Number(n.time)||0)*.008));ae(e.l.g,e.l.pos,t,null,1,!0)}else if(e.e.role===`torpedo`||e.e.role===`generator`){let{p:n,r,e:i}=e,a=Math.max(2,Math.min(360,i.radius*y/n.z));te(n.x,n.y,a*1.6,`#ff7157`),t.strokeStyle=`#ffbfa4`,t.lineWidth=2,t.beginPath(),t.arc(n.x,n.y,a*.66,0,w_),t.stroke()}else{let{e:n,p:r,r:i}=e,a=i<70?B_(n.shipId):R_(n.shipId);i<3?(t.fillStyle=O_[n.team]||O_.ally,t.fillRect(r.x-1,r.y-1,2,2)):(L(a,n.pos,n.q,.55,n.team),ae(a,n.pos,n.q,null,1,!0))}for(let e of n.powerups||[]){let r=F(e.pos?.isVector3?e.pos:l.fromArray(e.pos));if(!r)continue;let i=T_(5*y/r.z,3,26);t.save(),t.translate(r.x,r.y),t.rotate((Number(n.time)||0)*.8),t.strokeStyle=Qd[e.kind].color,t.lineWidth=2,t.shadowColor=t.strokeStyle,t.shadowBlur=6,t.strokeRect(-i,-i,i*2,i*2),t.rotate(Math.PI/4),t.fillStyle=t.strokeStyle,t.fillRect(-i*.42,-i*.42,i*.84,i*.84),t.restore()}for(let e of(n.shots||[]).slice(0,450))se(e);for(let e of(n.effects||[]).slice(0,90))ce(e);if(f!==`cockpit`&&a.position.distanceTo(n.pos)>_*.67){let e=R_(n.shipId,n.pilot?.paint);L(e,n.pos,u,(n.throttle||0)*(.6+.7*(n.spool??Number(n.boosting))),`player`),ae(e,n.pos,u,null,1.09,!0)}return n.target?I(n.target):null}return{render:le,project:I,dispose(){w=!0,r.clear(),i.clear()},camera:a,compatibility:!0}}var i1=e=>new q().fromArray(Array.isArray(e)?e:[0,0,0]),a1=e=>new ht().fromArray(Array.isArray(e)?e:[0,0,0,1]).normalize();async function o1(e,t,n,r){let i=new URL(e);if(![`https:`,`http:`].includes(i.protocol)||i.protocol===`http:`&&![`localhost`,`127.0.0.1`,`[::1]`].includes(i.hostname))throw Error(`Use an HTTPS server address or localhost.`);let a=i.href.replace(/\/$/,``),o=await fetch(a+`/api/nova/rooms/join`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({room:t,name:n,shipId:r})}),s=await o.json();if(!o.ok)throw Error(s.error||`Unable to join room.`);return{endpoint:a,token:s.token,playerId:s.playerId,room:s.room}}function s1(e){return fetch(e.endpoint+`/api/nova/leave`,{method:`POST`,headers:{Authorization:`Bearer `+e.token,"Content-Type":`application/json`},body:`{}`,keepalive:!0}).catch(()=>{})}function c1(e,t,n){let r=new AbortController,i={Authorization:`Bearer `+e.token},a={keys:[],dx:0,dy:0},o=0,s=!1,c=!1,l=!1,u=setInterval(async()=>{if(s||!c||l)return;l=!0;let{dx:t,dy:u}=a;a.dx=a.dy=0;try{if(!(await fetch(e.endpoint+`/api/nova/input`,{method:`POST`,headers:{...i,"Content-Type":`application/json`},body:JSON.stringify({seq:++o,keys:[...a.keys],dx:Math.max(-100,Math.min(100,t)),dy:Math.max(-100,Math.min(100,u))}),signal:r.signal})).ok)throw Error(`Input rejected by server.`)}catch(e){s||(c=!1,n(e.message||`Connection lost.`))}finally{l=!1}},50);return(async()=>{try{let n=await fetch(e.endpoint+`/api/nova/stream`,{headers:i,signal:r.signal,cache:`no-store`});if(!n.ok||!n.body)throw Error(`Unable to open the room stream.`);c=!0;let a=n.body.getReader(),o=new TextDecoder,l=``;for(;!s;){let{value:e,done:n}=await a.read();if(n)break;l+=o.decode(e,{stream:!0});let r;for(;(r=l.indexOf(`

`))>=0;){let e=l.slice(0,r);l=l.slice(r+2);for(let n of e.split(`
`))n.startsWith(`data: `)&&t(JSON.parse(n.slice(6)))}}if(!s)throw Error(`Room stream ended.`)}catch(e){s||(c=!1,n(e.message||`Connection lost.`))}})(),{input(e){a.keys=[...e].filter(e=>[`w`,`s`,`a`,`d`,`r`,`v`,`q`,`e`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `,`shift`,`f`,`fire`].includes(e))},aim(e,t){a.dx+=e,a.dy+=t},dispose(){s=!0,clearInterval(u),r.abort()}}}function l1(e,t){if(!t?.self)return;let n=t.self;e.pos.copy(i1(n.pos)),e.q.copy(a1(n.q)),e.velocity.copy(i1(n.velocity));for(let t of[`speed`,`hull`,`shield`,`energy`,`throttle`,`boost`])e[t]=n[t];e.boosting=!!n.boosting,e.boostCooling=!!n.boostCooling,e.heat=n.heat??0,e.time=t.tick/60,e.sector=t.sector||0,e.mode=`multiplayer`,e.objective=`Defend the sector with your flight team`,e.message=`Connected to cooperative patrol`,e.entities=[...t.entities||[],...t.peers||[]].map(e=>({...e,pos:i1(e.pos),q:a1(e.q),velocity:i1(e.velocity)})),e.shots=(t.shots||[]).map(e=>({...e,pos:i1(e.pos),prev:i1(e.prev)})),e.effects=(t.effects||[]).map(e=>({...e,pos:i1(e.pos)}))}var u1=`/allaboutastronomy/assets/approach-BthVpZ09.mp3`,d1=`/allaboutastronomy/assets/control-KFz5EqZv.mp3`,f1=`/allaboutastronomy/assets/engage-fWd_wuX-.mp3`,p1=`/allaboutastronomy/assets/guide-Bvwn56uA.mp3`,m1=`/allaboutastronomy/assets/home-BpmsQ_pM.mp3`,h1=`/allaboutastronomy/assets/land-B7QNTiQt.mp3`,g1=`/allaboutastronomy/assets/lock-Ci4VSuUF.mp3`,_1=`/allaboutastronomy/assets/moons-DtJ3F4pr.mp3`,v1=`/allaboutastronomy/assets/ready-BZzg9efm.mp3`,y1=`/allaboutastronomy/assets/steady-CIodl1PZ.mp3`;function b1(e,t){let n=new Map,r,i,a=!1,o=e.createBuffer(1,Math.ceil(e.sampleRate*.07),e.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=(Math.random()-.5)*.065*(1-e/s.length);function c(t){if(!n.has(t)){let r=new URL(Object.assign({"./approach.mp3":u1,"./control.mp3":d1,"./engage.mp3":f1,"./guide.mp3":p1,"./home.mp3":m1,"./land.mp3":h1,"./lock.mp3":g1,"./moons.mp3":_1,"./ready.mp3":v1,"./steady.mp3":y1})[`./${t}.mp3`],import.meta.url);n.set(t,fetch(r).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).catch(()=>null))}return n.get(t)}function l(){i=null,r&&=(r.stop(),r.disconnect(),null)}function u(n){n!==i&&(l(),n&&(i=n,c(n).then(s=>{if(!(a||i!==n||!s||r)){if([`ready`,`steady`,`control`,`guide`].includes(n)){let n=e.createBufferSource();n.buffer=o,n.connect(t),n.onended=()=>n.disconnect(),n.start()}r=e.createBufferSource(),r.buffer=s,r.connect(t),r.start()}})))}return{update(e,t){let n=e.transit?.kind===`jump`?e.transit:null;t?l():n?u(Wm(n).id):e.arrival&&!e.transit?u(`control`):e.junior&&e.surface?u(`land`):e.junior&&!e.transit&&e.tick<200?u(`guide`):l()},warm(){for(let e of[`lock`,`ready`,`engage`,`steady`,`approach`,`control`,`home`,`moons`])c(e)},dispose(){a=!0,l(),n.clear()}}}var x1;function S1(){try{let e=window.AudioContext||window.webkitAudioContext;return e?(x1&&x1.state!==`closed`||(x1=new e),x1.state!==`running`&&x1.resume().catch(()=>{}),x1):null}catch{return null}}var C1=e=>Math.max(0,Math.min(1,Number(e)||0)),w1=e=>440*2**((e-69)/12);function T1(){let e,t=!1,n=!1,r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=null,f=null,p=!1,m=.7,h=.45,g=!1,_=!0,v=0,y=`exploration`,b=0,x=0,S={},C={Weapons:.85,Engines:.7,Radio:1},w=new Set,T=new Set,E=new Set,D=(e,t)=>(e.connect(t),E.add(e),e);function O(){if(!i)return;let e=r.currentTime;i.gain.setTargetAtTime(p?0:m,e,.05),a.gain.setTargetAtTime(p||_?0:h*(t?.12:1),e,.12)}function k(){if(g||(r=S1(),!r||i))return;i=r.createGain(),i.gain.value=p?0:m,D(i,r.destination),a=r.createGain(),a.gain.value=0,D(a,r.destination);for(let e of Object.keys(C)){let t=S[e]=r.createGain();t.gain.value=C[e],D(t,i)}o=r.createGain(),o.gain.value=1,D(o,a),s=r.createGain(),s.gain.value=0,D(s,a),c=r.createOscillator(),c.type=`sawtooth`,c.frequency.value=42;let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=260,l=r.createGain(),l.gain.value=0,D(c,e),D(e,l),D(l,S.Engines),c.start();let t=r.createBuffer(1,r.sampleRate*2,r.sampleRate),n=t.getChannelData(0),h=0;for(let e=0;e<n.length;e++)h=(h+.02*(Math.random()*2-1))/1.02,n[e]=h*3.5;u=r.createBufferSource(),u.buffer=t,u.loop=!0,f=r.createBiquadFilter(),f.type=`lowpass`,f.frequency.value=400,d=r.createGain(),d.gain.value=0,D(u,f),D(f,d),D(d,S.Engines),u.start()}function A(e,t,n,a,c=`sine`,l=0,u=i,d=.012,f=0){if(!u||g||r.state!==`running`||p||w.size>=64)return;let m=r.currentTime+Math.max(0,l),h=r.createOscillator(),_=r.createGain(),v=u===o||u===s;w.add(h),v&&T.add(h),h.type=c,h.frequency.setValueAtTime(e,m),h.frequency.exponentialRampToValueAtTime(Math.max(20,t),m+n),_.gain.setValueAtTime(1e-4,m),_.gain.exponentialRampToValueAtTime(a,m+Math.min(d,n*.3)),_.gain.exponentialRampToValueAtTime(1e-4,m+n),h.connect(_);let y=f&&r.createStereoPanner?.();y?(y.pan.value=f,_.connect(y),y.connect(u)):_.connect(u),h.onended=()=>{w.delete(h),T.delete(h),h.disconnect(),_.disconnect(),y&&y.disconnect()},h.start(m),h.stop(m+n+.03)}function j(e,t={}){if(g||!i)return;let n=(t.side||0)*.68,a=(e,t,r,i,a=`sine`,o=0)=>A(e,t,r,i,a,o,S.Weapons,.004,n);switch([`fire`,`hit`,`player-hit`,`destroyed`,`lock`].includes(e)&&(v=r.currentTime+7),e){case`fire`:{if(t.team===`enemy`){a(435,73,.28,.047,`triangle`);return}let e=[980,740,540][t.pattern]||980;a(e,112,.135,.064,`sawtooth`),a(e*.48,54,.23,.115,`triangle`),t.pattern&&a(e*1.18,184,.11,.046,`sine`,.036);return}case`destroyed`:a(114,24,.88,.105,`sawtooth`),a(74,28,1.35,.22,`sine`,.034),a(381,63,.29,.046,`triangle`,.1);return;case`hit`:case`player-hit`:a(t.shield?660:173,t.shield?210:35,.18,.095,`triangle`),e===`player-hit`&&a(129,26,.31,.13,`sawtooth`);return;case`near-miss`:a(1160,124,.24,.045,`triangle`);return;case`lock`:A(715,715,.085,.059,`sine`,0,i,.005,n),A(715,930,.1,.057,`sine`,.14,i,.005,n);return;case`break-lock`:A(800,340,.17,.063);return;case`dash`:A(68,245,.32,.085,`sawtooth`,0,S.Engines,.06,n);return;case`mission-success`:v=0,h&&[45,52,59,64,69].forEach((e,t)=>A(w1(e),w1(e),1.68,.1*h,`triangle`,t*.14,i,.08));return}let o={powerup:[480,1240,.23,.065],ui:[620,820,.065,.05],scan:[680,1320,.35,.08],dock:[280,560,.4,.09],collision:[95,30,.31,.11,`triangle`]}[e];o&&A(...o)}let M=[[45,52,59,64],[41,48,55,60],[48,55,62,67],[43,50,57,62]];function N(e){if(p||h===0)b=e,x=0;else for(b<e-.25&&(b=e,x=0);b<=e+.15;){let t=Math.max(0,b-e),n=M[Math.floor(x/16)%4],r=x%8,i=y===`boss`;if(x%16==0)for(let e of n)A(w1(e),w1(e)*.998,6.3,.057,`sine`,t,o,1.15),A(w1(e+12),w1(e+12)*1.005,5.4,.015,`triangle`,t,o,1.25);if(r===0||r===3||r===6){let e=w1(n[[2,0,0,3,0,0,1,0][r]]+12);A(e,e,1.65,.041,`sine`,t,o,.055)}if(y===`combat`||i){let e=w1(n[0]-12+(r===7?7:0));A(e,e,.44,.17,`triangle`,t+.032,s,.015),A(e*2,e*2,.27,.041,`sawtooth`,t+.04,s,.022),(r%2==0||i&&r===7)&&A(149,35,.33,.28,`sine`,t,s,.005),(r===2||r===6)&&A(275,82,.21,.095,`triangle`,t,s,.003),(r%2||i)&&A(5870,3190,.055,.014,`square`,t,s,.003)}x++,b+=.32608695652173914}}return{unlock:k,play:j,warmRadio(){i&&!g&&(e??=b1(r,S.Radio),e.warm())},channel(e,t){Object.hasOwn(C,e)&&(C[e]=C1(t),S[e]?.gain.setTargetAtTime(C[e],r.currentTime,.04))},update(a,u,m=!1){if(!i||g)return;let h=r.currentTime,C=Math.min(1,(a.speed||0)/160),w=a.throttle||0,E=+!!a.boosting,D=!!u&&!m,k=a.transit?.kind===`jump`?a.transit:null;a.mode===`free`&&(k||a.junior||e)&&(e??=b1(r,S.Radio),e.update(a,D||p));let j=!!(k||a.arrival);if(t!==j&&(t=j,O()),D!==_){if(_=D,D){for(let e of T)try{e.stop()}catch{}T.clear()}else x=0,b=h;O()}if(k){let e=k.gateway?4:1.8;!D&&k.elapsed>=e&&!n&&(n=!0,A(165,28,.65,.2,`sine`,0,S.Engines,.02,-.72),A(90,470,.48,.07,`triangle`,.08,S.Engines,.04,.72));let t=k.duration-k.elapsed,r=Math.min(1,k.elapsed/e),i=k.elapsed>e-.32&&k.elapsed<e,a=k.elapsed<e?r*.45:Math.min(1,t);c.frequency.setTargetAtTime(42+a*95,h,.06),l.gain.setTargetAtTime(u||i?0:.04+a*.13,h,.04),d.gain.setTargetAtTime(u||i?0:a*.43,h,.04),f.frequency.setTargetAtTime(240+a*3200,h,.1)}else n=!1,c.frequency.setTargetAtTime(38+C*65+w*24+E*40,h,.12),l.gain.setTargetAtTime(u?0:.018+w*.05+C*.015+E*.025,h,.14),d.gain.setTargetAtTime(u||a.sector!==0?0:.015+C*.12+E*.13,h,.18),f.frequency.setTargetAtTime(250+C*1100+E*900,h,.16);if(D||r.state!==`running`)return;!m&&!a.docked&&a.hull>0&&(a.entities||[]).some(e=>e.team===`enemy`&&!e.dead&&e.hull>0&&e.pos?.distanceTo?.(a.pos)<300)&&(v=Math.max(v,h+3));let M=a.entities?.some(e=>e.role===`boss`&&e.hull>0&&!e.dead),P=!m&&(M||h<v);y=m?`scene`:M?`boss`:P?`combat`:`exploration`,o.gain.setTargetAtTime(P?.52:1,h,1.3),s.gain.setTargetAtTime(+!!P,h,.8),N(h)},mute(e){p=!!e,O()},volume(e){m=C1(e),O()},musicVolume(e){h=C1(e),O()},mode(){return y},status(){return g?`closed`:r?.state||`unavailable`},dispose(){if(!g){g=!0,e?.dispose();for(let e of w)try{e.stop()}catch{}w.clear(),T.clear();try{c?.stop(),u?.stop()}catch{}for(let e of E)e.disconnect();E.clear(),i=null,a=null}}}}var E1=`nova-frontier-progress-v1`,D1=Object.freeze({unlocked:0,checkpoint:null,ship:`spectre`,completed:!1,choices:{}});function O1(e){let t=e&&typeof e==`object`&&!Array.isArray(e)?e:{},n=Number(t.unlocked),r=Number.isFinite(n)?Math.max(0,Math.min(_p.length-1,Math.floor(n))):0;return{unlocked:r,ship:Rh.some(e=>e.id===t.ship&&e.playable)?t.ship:`spectre`,checkpoint:r>=3?op(t.checkpoint):null,completed:t.completed===!0,choices:qp(t.choices)}}function k1(e,t){let n=O1(e),r=t&&typeof t==`object`?t:{};return O1({...n,...r,unlocked:Math.max(n.unlocked,Number(r.unlocked)||0),choices:{...n.choices,...r.choices}})}function A1(e,t,n){let{x:r,y:i,front:a}=e;if(!Number.isFinite(r+i))return null;let o=r*t/2,s=-i*n/2;if(e.visible)return{left:t/2+o,top:n/2+s,edge:!1};let c=Math.max(1,t*.5-33),l=Math.max(1,n*.5-86);if(!a&&Math.hypot(o,s)<1)return{left:t-33,top:n/2,angle:0,edge:!0};let u=Math.atan2(s,o),d=1/Math.max(Math.abs(Math.cos(u))/c,Math.abs(Math.sin(u))/l);return{left:t/2+Math.cos(u)*d,top:n/2+Math.sin(u)*d,edge:!0,angle:u}}function j1(e){let t=e.entities.find(t=>t.id===e.targetId&&t.team===`enemy`&&t.hull>0);return t?{name:t.name||t.shipId,obstructed:e.mode===`story`&&dd(e,e.pos,t.pos)<1/0,role:t.role||`patrol`,range:Math.round(t.pos.distanceTo(e.pos)),hull:Math.ceil(100*t.hull/(t.maxHull||100)),shield:Math.ceil(100*t.shield/(t.maxShield||60))}:null}function M1(e,t){let n=new Map,r=new q,i=0;function a(t,r,a,o=``){let s=n.get(t);s||(s=document.createElement(`div`),s.append(document.createElement(`i`),document.createElement(`small`)),e.appendChild(s),n.set(t,s)),s.frame=i;let c=`nf-target `+a+(r.edge?` edge`:``);s.className!==c&&(s.className=c),s.style.transform=`translate3d(`+r.left+`px,`+r.top+`px,0)`,r.edge&&s.style.setProperty(`--direction`,r.angle+`rad`),o&&s.style.setProperty(`--mark-x`,r.left+`px`),s.lastChild.textContent!==o&&(s.lastChild.textContent=o)}return(o,s)=>{i++;let c=e.clientWidth,l=e.clientHeight,u=e=>A1(t.project(e),c,l),d=o.guide,f=o.signals?.ship,p=o.entities.find(e=>e.id===o.targetId&&!e.dead);for(let e of o.entities){if((e.dead||e.hull<=0)&&e!==f)continue;let t=u(e.pos);if(!t)continue;let n=e===p,i=e.team===`enemy`&&!e.dead,c=e===f||e===d||[`escort`,`carrier`,`torpedo`,`generator`].includes(e.role),l=e.pos.distanceToSquared(o.pos)<25e4;if(t.edge&&!n&&!c&&!(i&&l))continue;let m=i?`hostile`:e.team===`ally`?`friendly`:`nf-nav-mark`;n&&(m+=` locked`),c&&(m+=` mission-mark`);let h=e.role===`racer`?e.name:e.revealed?`Bomber`:c||s?e.name||e.shipId:``;if(a(e.id,t,m,t.edge?``:h),n&&i&&!t.edge&&l&&(o.mode!==`story`||dd(o,o.pos,e.pos)===1/0)){r.copy(e.pos).addScaledVector(e.velocity,mp(o.mode,e.pos.distanceTo(o.pos)));let n=u(r);n&&!n.edge&&Math.hypot(n.left-t.left,n.top-t.top)>6&&a(`lead`,n,`lead`)}}for(let e of o.landmarks){if(o.mode===`story`&&o.missionIndex===3&&e.kind===`relay`)continue;let t=d===e,n=e.id===o.targetId;if(!t&&!n&&!s)continue;let r=u(e.pos);r&&(!r.edge||t||n)&&a(e.id,r,`nf-nav-mark`+(t?` mission-mark`:``)+(n?` locked`:``),r.edge?``:e.name)}if(o.port&&!o.transit){let e=u(o.port.pos);e&&a(`pad`,e,`nf-nav-mark mission-mark nv-pad`,e.edge||e.top>l-125?``:o.port.name)}if(d?.waypoint&&!o.race?.countdown){let e=u(d.pos);e&&a(`waypoint`,e,`nf-nav-mark mission-mark locked`,e.edge?``:d.name)}for(let e of o.powerups){let t=u(e.pos);if(!t||t.edge)continue;let r=Qd[e.kind],i=o.mode===`story`&&e.pos.distanceToSquared(o.pos)<145**2;a(e.id,t,`powerup`,s||i?r.name:``),n.get(e.id).style.color=r.color}for(let[e,t]of n)t.frame!==i&&(t.remove(),n.delete(e))}}var N1=`nova-frontier-racing-v1`,P1=[`easy`,`medium`,`hard`,`extra hard`],F1=(e,t)=>`v2/`+e+`/`+t,I1=[{name:`Swift`,type:`Balanced`,color:`#ff5826`,speed:96,thrust:38,turn:88,duration:5},{name:`Vortex`,type:`Cornering`,color:`#00dabe`,speed:93,thrust:37,turn:113,duration:5},{name:`Striker`,type:`Acceleration`,color:`#ffc427`,speed:104,thrust:46,turn:73,duration:4.6},{name:`Zenith`,type:`Endurance`,color:`#ac75ff`,speed:99,thrust:40,turn:91,duration:6.5}],L1=[{id:`turbines`,name:`Enhanced turbines`,effect:`+10% thrust`,slot:`Engine`,tier:1},{id:`fins`,name:`Stabilizer fins`,effect:`+10% steering`,slot:`Handling`,tier:1},{id:`radiator`,name:`Thermal radiator`,effect:`+20% cooling`,slot:`Thermal`,tier:2},{id:`engine`,name:`Racing engine`,effect:`+8% top speed`,slot:`Engine`,tier:2},{id:`core`,name:`Advanced boost core`,effect:`+10% boost duration`,slot:`Thermal`,tier:3},{id:`chassis`,name:`Championship chassis`,effect:`+12% drift recovery`,slot:`Handling`,tier:4}],R1=[`Engine`,`Handling`,`Thermal`],z1=(e,t)=>t<3?e>=t:e===4;function B1(e,t={}){let n=I1[e];return{...n,speed:n.speed*(t.Engine===`engine`?1.08:1),thrust:n.thrust*(t.Engine===`turbines`?1.1:1),turn:n.turn*(t.Handling===`fins`?1.1:1),recovery:t.Handling===`chassis`?1.12:1,cooling:t.Thermal===`radiator`?18:15,duration:n.duration*(t.Thermal===`core`?1.1:1)}}function V1(e){let t=0,n=[0,1,2].map(n=>{let r=e?.records?.[n];return n>t||!Number.isInteger(r?.place)||r.place<1||r.place>8||!Number.isFinite(r.time)||r.time<=0?null:(r.place<=3&&(t=n===2&&r.place===1?4:n+1),{place:r.place,time:r.time})}),r={};for(let n of L1)n.tier<=t&&e?.parts?.[n.slot]===n.id&&(r[n.slot]=n.id);let i=I1.findIndex((n,r)=>e?.craft===r&&z1(t,r));return{best:Object.fromEntries(Object.entries(e?.best??{}).filter(([e,t])=>/^v2\/[0-5]\/(easy|medium|hard|extra hard)$/.test(e)&&Number.isFinite(t)&&t>0)),records:n,tier:t,parts:r,craft:Math.max(0,i),difficulty:P1.includes(e?.difficulty)?e.difficulty:`medium`,reduced:typeof e?.reduced==`boolean`?e.reduced:!!globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,muted:e?.muted===!0}}function H1(e,t,n,r){if(![0,1,2,3,4,5].includes(t)||e.tier<t%3||!(r>0&&Number.isFinite(r))||!Number.isInteger(n)||n<1||n>8)return e;let i=F1(t,e.difficulty),a={...e.best,[i]:Math.min(r,e.best?.[i]??1/0)};if(t>=3)return V1({...e,best:a});let o=e.records.slice(),s=o[t];return o[t]={place:Math.min(n,s?.place??8),time:Math.min(r,s?.time??1/0)},V1({...e,records:o,best:a})}function U1(){try{return V1(JSON.parse(localStorage.getItem(N1)))}catch{return V1()}}function W1(e){let t=Math.round(e*1e3);return String(Math.floor(t/6e4)).padStart(2,`0`)+`:`+String(Math.floor(t/1e3)%60).padStart(2,`0`)+`.`+String(t%1e3).padStart(3,`0`)}function G1(e){if(!e)return;let t=e.clientWidth,n=e.clientHeight;if(!t||!n)return;let r=Math.min(devicePixelRatio||1,Math.sqrt(14e5/(t*n))),i=e.width=Math.round(t*r),a=e.height=Math.round(n*r),o=e.getContext(`2d`),s=o.createImageData(i,a),c=s.data,l=2196,u=()=>(l=Math.imul(l,1664525)+0x3c6ef35f>>>0)/4294967296,d=Float32Array.from({length:65536},u);function f(e,t){let n=Math.floor(e),r=Math.floor(t),i=r*256+n&65535,a=e-n,o=t-r;return a*=a*(3-2*a),o*=o*(3-2*o),(d[i]*(1-a)+d[i+1&65535]*a)*(1-o)+(d[i+256&65535]*(1-a)+d[i+257&65535]*a)*o}let p=t<=760,m=1.22*i,h=.98*i,g=m+a*(p?.196:.35);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=t-h,r=e-g,a=1-Math.sqrt(n*n+r*r)/m,o=Math.exp(-Math.abs(a)*34),s=.24+.76*Math.exp(-((t/i-.8)**2)*12),l=4,d=11,p=22;if(a>=0){let e=n/m*8,t=Math.sqrt(a)*10,r=t+f(e*2,t*2)*.34,i=0;for(let t=1;t<=64;t*=2)i+=f(e*t,r*t)/Math.sqrt(t);let o=s*Math.exp(-a*14),c=o*Math.max(0,i-1.05)*134;l+=c*.86+o*12,d+=c+o*58,p+=c+o*98}else{let n=s*(f(t/i*6,e/i*6)*.6+f(t/i*24,e/i*24)*.4)*Math.exp(a*9);if(l+=n*38,d+=n*103,p+=n*156,u()<.0012){let e=180*u()**3;l+=e,d+=e,p+=e}}let _=s*o,v=_*o**12,y=(e*i+t)*4;c[y]=l+25*_+175*v,c[y+1]=d+91*_+179*v,c[y+2]=p+156*_+172*v,c[y+3]=255}o.putImageData(s,0,0)}var K1={orbit:`/allaboutastronomy/assets/orbit-DmXTPzqI.webp`,elysium:`/allaboutastronomy/assets/elysium-B1LJo9Rj.webp`,circuit:`/allaboutastronomy/assets/circuit-FA-6O42n.webp`};function q1({scene:e}){let[t,n]=(0,o.useState)(!1),r=(0,o.useRef)(null);return(0,o.useEffect)(()=>{if(!t)return;let e=new ResizeObserver(()=>G1(r.current));return e.observe(r.current),()=>e.disconnect()},[t]),t?(0,Q.jsx)(`canvas`,{className:`nh-landscape`,ref:r,"aria-hidden":`true`}):(0,Q.jsx)(`img`,{className:`nh-landscape`,alt:``,src:K1[e],onError:()=>n(!0)})}var J1=o.lazy(()=>a(()=>import(`./Championship-DFozVRxB.js`).then(e=>({default:e.CourseMap})),__vite__mapDeps([0,1,2,3]))),Y1=o.lazy(()=>a(()=>import(`./Championship-DFozVRxB.js`).then(e=>({default:e.Turntable})),__vite__mapDeps([0,1,2,3]))),X1=o.lazy(()=>a(()=>import(`./Championship-DFozVRxB.js`),__vite__mapDeps([0,1,2,3])));function Z1({shipId:e,paint:t}){let n=(0,o.useRef)(null),r=(0,o.useRef)(null),[a,s]=(0,o.useState)(!1);return(0,o.useEffect)(()=>{let t=0,i=0;try{if(!n.current.getContext(`webgl2`,{alpha:!0,antialias:!0,powerPreference:`high-performance`}))throw Error(`Use static preview`);let a=S_(n.current,e);r.current=a;let o=e=>{let n=i?Math.min(.05,(e-i)/1e3):1/60;i=e,a.render(n),t=requestAnimationFrame(o)};t=requestAnimationFrame(o)}catch{s(!0)}return()=>{cancelAnimationFrame(t),r.current?.dispose(),r.current=null}},[]),(0,o.useEffect)(()=>{r.current?.setShip(e,wd[t])},[e,t]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`canvas`,{hidden:a,ref:n,"aria-label":`Interactive 3D spacecraft hangar preview`}),a&&(0,Q.jsx)(`img`,{className:`nh-still`,style:t?{filter:`sepia(1) saturate(3) hue-rotate(`+[0,318,145,55,244][t]+`deg)`}:void 0,src:i(`/nova-ships/`+e+`.webp`),alt:`Selected spacecraft`}),!a&&(0,Q.jsx)(`small`,{children:`↔ Drag to rotate`})]})}var Q1={"first-flight":`Two scouts have found the shelter. Stop their broadcast and light the four warning masts.`,invasion:`A transport is stranded beyond the islands. Cover Tal and bring both crews home.`,shadows:`Slip past three listening posts without raising the alarm. Sera can use their code to warn the fleet.`,"lost-signals":`Two distress calls are coming from one wreck. Brake near the beacon and scan it to separate the signals.`,"enemy-lines":`The Leviathan is flying into a trap. Steal the attack coordinates and get them to the carrier.`,"great-siege":`The carrier needs three shots to break the blockade. Intercept the torpedoes and recharge its guns.`,"eclipse-rising":`Two generators keep the Eclipse shielded. Cut both links and strike the reactor before Veyr takes the gate.`,"new-frontier":`Get Tal’s last transport through the gate. Then decide whether to share the route or seal it behind you.`};function $1(e){return e===4?`You hold the Helion Cup. Take your hovercraft back to the circuits and beat your best times.`:e>=2?`Win Helion Circuit to claim the cup and unlock the Zenith hovercraft.`:e===1?`Race through Vesper Canyon. Finish in the top three to unlock Helion Circuit.`:`Race seven rivals along the Elysium coast. Finish in the top three to unlock Vesper Canyon.`}function e0(e){let t=Cd.map((t,n)=>Hd(n).filter(t=>!(e.samples&t.bit)).length),n=t.findIndex(e=>e>0),r=9-t.reduce((e,t)=>e+t,0);return n<0?{samples:r,goal:`Your crystal collection is complete. Revisit the islands or take on a patrol in Vesper Reach.`}:{samples:r,goal:(n===0?`Land at Sunbreak Atoll`:`Jump to `+hp[n].name+` and land at `+Cd[n].name)+`. Take the rover out to find your next `+Cd[n].sample+`.`}}var t0={story:`M12 20 7 18H2V4h5l5 2 5-2h5v14h-5l-5 2V6`,free:`M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.5 7.5l-3 6-6 3 3-6z`,race:`M4 21V4m0 0c6-5 10 5 17 0v10c-7 5-11-5-17 0m6-10v5l6 2V6m-6 8V9l-6-1m12 8v-5l5-1`,garage:`M2 20V8l10-5 10 5v12h-4V10H6v10zm5-6h10M7 18h10`,exit:`M10 4H3v16h7m-1-8h13m-5-5 5 5-5 5`,next:`m9 5 7 7-7 7`,prev:`m15 5-7 7 7 7`,down:`m6 9 6 6 6-6`,close:`m5 5 14 14M5 19 19 5`,launch:`m4 5 7 7-7 7m9-14 7 7-7 7`,difficulty:`M3 19v-4h3v4zm7 0V9h3v10zm7 0V4h3v15z`,fleet:`M2 3h8v7H2zm12 0h8v7h-8zm0 11h8v7h-8zM2 14h8v7H2z`,coop:`M14 21v-2a5 5 0 0 0-5-5H6a5 5 0 0 0-5 5v2m10-14a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm4-3q7 3 0 6m2 4q5 0 5 7`,arcade:`M5 7h14l3 12h-4l-4-4h-4l-4 4H2zM6 11h4m-2-2v4m7-1h.5M18 10h.5`,save:`M6 3h12v18l-6-5-6 5z`};function n0({name:e}){return(0,Q.jsx)(`svg`,{className:`nh-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,Q.jsx)(`path`,{d:t0[e]})})}function r0({name:e,value:t,label:n,onChange:r,children:i}){return(0,Q.jsxs)(`label`,{className:`nh-picker`,children:[n,(0,Q.jsx)(n0,{name:`down`}),(0,Q.jsx)(`select`,{"aria-label":e,value:t,onChange:e=>r(e.target.value),children:i})]})}function i0({dialog:e,shipId:t,pilot:n,select:r}){let[a,s]=(0,o.useState)(`All ships`),c={Allied:`Aurora Vanguard`,Hostile:`Obsidian Dominion`},l=Rh.filter(e=>!c[a]||e.faction===c[a]);return(0,Q.jsx)(`dialog`,{className:`nh-fleet`,ref:e,"aria-label":`Choose your ship`,onClick:t=>{t.target===e.current&&e.current.close()},children:(0,Q.jsxs)(`div`,{children:[(0,Q.jsxs)(`div`,{className:`nh-tools`,children:[(0,Q.jsx)(`h2`,{children:`Choose your ship`}),(0,Q.jsx)(`button`,{"aria-label":`Close fleet`,onClick:()=>e.current.close(),children:(0,Q.jsx)(n0,{name:`close`})})]}),(0,Q.jsx)(`div`,{className:`nh-filters`,role:`group`,"aria-label":`Fleet filter`,children:[`All ships`,...Object.keys(c)].map(e=>(0,Q.jsx)(`button`,{"aria-pressed":e===a,onClick:()=>s(e),children:e},e))}),(0,Q.jsx)(`div`,{className:`nh-ships`,children:l.map(a=>{let o=jd(vp[a.id],n);return(0,Q.jsxs)(`button`,{"aria-label":a.name,"aria-pressed":t===a.id,"aria-describedby":`stats-`+a.id,disabled:!a.playable,onClick:()=>{r(a.id),e.current.close()},children:[(0,Q.jsx)(`img`,{src:i(`/nova-ships/`+a.id+`.webp`),alt:``}),(0,Q.jsx)(`b`,{children:a.name}),(0,Q.jsx)(`span`,{children:a.role}),(0,Q.jsxs)(`span`,{className:`nh-stats`,id:`stats-`+a.id,children:[`Speed `,Math.round(o.speed),` · Armor `,Math.round(o.armor*100),`%`]})]},a.id)})})]})})}function a0({save:e,onLaunch:t,onExit:n,pilot:r,savePilot:a,last:s,signalNames:c}){let[l,u]=(0,o.useState)(!1),[d,f]=(0,o.useState)(s.course),[p,m]=(0,o.useState)(!1),[h,g]=(0,o.useState)(`http://localhost:8787`),[_,v]=(0,o.useState)(`frontier`),[y,b]=(0,o.useState)(`Pilot`),[x,S]=(0,o.useState)(!1),[C,w]=(0,o.useState)(``);(0,o.useEffect)(()=>{if(!l&&!p)return;let e=document.activeElement,t=document.querySelector(`.nh .nf-modal`);t.querySelector(`input,button:not(:disabled)`)?.focus();let n=e=>{e.key===`Escape`&&!t.querySelector(`[aria-busy=true]`)&&(u(!1),m(!1))};return window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`keydown`,n),e?.focus()}},[l,p]);let[T,E]=(0,o.useState)(Rh.some(t=>t.id===e.ship&&t.playable)?e.ship:`spectre`),[D,O]=(0,o.useState)(s.mode),[k,A]=(0,o.useState)(()=>s.chapter??(e.checkpoint?_p.findIndex(e=>e.id===`lost-signals`):e.unlocked)),[j,M]=(0,o.useState)(s.difficulty),[N,P]=(0,o.useState)(s.mode===`race`),F=(0,o.useRef)(null),I=zh(T),[ee,te]=(0,o.useState)(!1),ne=D===`race`&&!N,[re,ie]=(0,o.useState)(U1),ae=re.craft,oe=(0,o.useRef)(null);function L(){ie(U1()),te(!1),requestAnimationFrame(()=>oe.current?.focus())}if(ee)return(0,Q.jsx)(o.Suspense,{fallback:(0,Q.jsx)(`main`,{className:`nh`,role:`status`,children:`Loading Helion Championship…`}),children:(0,Q.jsx)(X1,{exit:L})});let R=D===`story`,se=D===`free`,ce=_p[k],le=R&&ce.id===`lost-signals`&&e.checkpoint,ue=R?ce.title:se?hp[0].name:ne?`Helion Cup`:Cd[d].course,de=se&&e0(r),fe=R?Q1[ce.id]||ce.objective:se?de.goal:ne?$1(re.tier):`Fly through all nine gates in order. Stay ahead of three rivals to take first place.`,pe=R?`orbit`:se?`elysium`:`circuit`,me=()=>ne?te(!0):t(T,D,D===`race`?d:k,null,j);function he(e){let t=Rh.indexOf(I);E(Rh[(t+e+Rh.length)%Rh.length].id)}return(0,Q.jsxs)(`main`,{className:`nh nh-`+pe,children:[(0,Q.jsx)(q1,{scene:pe},pe),(0,Q.jsxs)(`div`,{className:`nh-frame`,inert:l||p,children:[(0,Q.jsxs)(`header`,{className:`nh-head`,children:[(0,Q.jsxs)(`a`,{className:`nh-brand`,href:i(`/`),"aria-label":`All About Astronomy home`,children:[(0,Q.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 48 40`,children:[(0,Q.jsx)(`path`,{fill:`currentColor`,d:`M0 5h15l9 13L33 5h15L24 39zm10 5 14 21 14-21h-3L24 26 13 10z`}),(0,Q.jsx)(`path`,{fill:`#fff`,d:`m24 0 4 6-4 6-4-6z`})]}),(0,Q.jsx)(`span`,{children:`VOIDROIT`})]}),(0,Q.jsx)(`div`,{className:`nh-modes`,role:`group`,"aria-label":`Game mode`,children:[[`story`,`Story mode`],[`free`,`Free roam`],[`race`,`Race mode`]].map(([e,t])=>(0,Q.jsxs)(`button`,{"aria-pressed":D===e,onClick:()=>O(e),children:[(0,Q.jsx)(n0,{name:e}),t]},e))}),(0,Q.jsxs)(`div`,{className:`nh-actions`,children:[!ne&&(0,Q.jsxs)(`button`,{onClick:()=>u(!0),children:[(0,Q.jsx)(n0,{name:`garage`}),`Garage `,(0,Q.jsxs)(`strong`,{children:[`★ `,r.stars]})]}),(0,Q.jsx)(`button`,{"aria-label":`Exit game`,title:`Exit game`,onClick:n,children:(0,Q.jsx)(n0,{name:`exit`})})]})]}),(0,Q.jsxs)(`div`,{className:`nh-stage`,children:[(0,Q.jsxs)(`section`,{className:`nh-launch`,"aria-label":`Launch options`,children:[D===`race`&&(0,Q.jsxs)(`div`,{className:`nh-events`,role:`group`,"aria-label":`Race event`,children:[(0,Q.jsx)(`button`,{"aria-pressed":ne,onClick:()=>P(!1),children:`Championship`}),(0,Q.jsx)(`button`,{"aria-pressed":N,onClick:()=>P(!0),children:`Gate Run`})]}),(0,Q.jsx)(`div`,{className:`nh-context`,children:R?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(r0,{name:`Chapter`,value:k,onChange:e=>A(+e),label:`Chapter `+String(k+1).padStart(2,`0`)+` / `+String(_p.length).padStart(2,`0`),children:_p.map((t,n)=>(0,Q.jsxs)(`option`,{value:n,disabled:n>e.unlocked,children:[n+1,`. `,t.title,n>e.unlocked?` · Locked`:e.checkpoint&&t.id===`lost-signals`?` · Checkpoint`:``]},t.id))}),(0,Q.jsx)(`span`,{children:hp[ce.sector].name})]}):se?(0,Q.jsxs)(Q.Fragment,{children:[`3 sectors `,(0,Q.jsxs)(`span`,{children:[de.samples,` / 9 crystals`]})]}):ne?(0,Q.jsxs)(Q.Fragment,{children:[`Hover racing `,(0,Q.jsxs)(`span`,{children:[Math.min(3,re.tier+1),` / 3 circuits open`]})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(r0,{name:`Course`,value:d,label:`Course 0`+(d+1)+` / 03`,onChange:e=>f(+e),children:Cd.map((e,t)=>(0,Q.jsx)(`option`,{value:t,children:e.course},e.course))}),(0,Q.jsx)(`span`,{children:r.best[d]?`Best `+W1(r.best[d]):`Ship race`})]})}),(0,Q.jsxs)(`div`,{"aria-live":`polite`,className:`nh-brief`,children:[(0,Q.jsx)(`h1`,{className:ue.length>14?`nh-long`:``,children:ue}),le&&(0,Q.jsxs)(`div`,{className:`nh-saved`,children:[(0,Q.jsx)(n0,{name:`save`}),`Checkpoint · `,c[le]]}),(0,Q.jsx)(`p`,{children:le?`Open the briefing to resume this route or restart at the beacon.`:fe})]},ue),ne&&(0,Q.jsxs)(`div`,{className:`nh-race-preview`,children:[(0,Q.jsx)(o.Suspense,{fallback:null,children:(0,Q.jsx)(J1,{id:Math.min(2,re.tier)})}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`b`,{children:[`Elysium Coast`,`Vesper Canyon`,`Helion Circuit`][Math.min(2,re.tier)]}),(0,Q.jsx)(`br`,{}),`3 laps · 7 rivals · `,re.difficulty]})]}),(0,Q.jsxs)(`button`,{className:`nh-primary`,ref:oe,disabled:!ne&&!I.playable,onClick:me,children:[R?`Mission briefing`:se?`Enter free roam`:ne?`Open championship`:`Start Gate Run`,(0,Q.jsx)(n0,{name:`launch`})]}),se&&(0,Q.jsxs)(`div`,{className:`nh-extras`,children:[(0,Q.jsxs)(`button`,{onClick:()=>{w(``),m(!0)},children:[(0,Q.jsx)(n0,{name:`coop`}),`Join cooperative patrol`]}),(0,Q.jsxs)(`a`,{href:i(`/Scrapjaw.html?hangar=1`),children:[(0,Q.jsx)(n0,{name:`arcade`}),`Scrapjaw arcade`]})]})]}),(0,Q.jsx)(`section`,{className:`nh-view`,"aria-label":`Vehicle preview`,children:(0,Q.jsx)(`div`,{className:`nh-model`,children:ne?(0,Q.jsx)(o.Suspense,{fallback:(0,Q.jsx)(`span`,{children:`Loading racer…`}),children:(0,Q.jsx)(Y1,{id:ae,reduced:re.reduced})}):(0,Q.jsx)(Z1,{shipId:T,paint:r.paint})})})]}),(0,Q.jsxs)(`footer`,{className:`nh-dock`,children:[ne?(0,Q.jsxs)(`div`,{className:`nh-settings`,children:[(0,Q.jsx)(n0,{name:`race`}),`Tune your hovercraft in the racing garage`]}):(0,Q.jsxs)(`div`,{className:`nh-settings`,children:[r.junior?(0,Q.jsx)(`span`,{children:N&&D===`race`?`Steering assist`:`Auto fire · Damage protection`}):(0,Q.jsxs)(r0,{name:`Difficulty`,value:j,onChange:M,label:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(n0,{name:`difficulty`}),`Difficulty `,(0,Q.jsx)(`b`,{children:j})]}),children:[(0,Q.jsx)(`option`,{value:`easy`,children:`Easy`}),(0,Q.jsx)(`option`,{value:`medium`,children:`Medium`}),(0,Q.jsx)(`option`,{value:`hard`,children:`Hard`})]}),(0,Q.jsxs)(`button`,{role:`switch`,"aria-checked":r.junior,onClick:()=>a({...r,junior:!r.junior}),children:[`Junior Pilot `,(0,Q.jsx)(`i`,{})]})]}),(0,Q.jsxs)(`div`,{className:`nh-loadout`,children:[!ne&&(0,Q.jsx)(`button`,{"aria-label":`Previous ship`,onClick:()=>he(-1),children:(0,Q.jsx)(n0,{name:`prev`})}),(0,Q.jsxs)(`div`,{className:`nh-caption`,"aria-live":`polite`,children:[(0,Q.jsx)(`h2`,{children:ne?I1[ae].name:I.name}),(0,Q.jsx)(`span`,{children:ne?I1[ae].type+` hover racer`:I.role})]}),!ne&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`button`,{"aria-label":`Next ship`,onClick:()=>he(1),children:(0,Q.jsx)(n0,{name:`next`})}),(0,Q.jsxs)(`button`,{className:`nh-change`,"aria-haspopup":`dialog`,onClick:()=>F.current.showModal(),children:[(0,Q.jsx)(n0,{name:`fleet`}),`Change ship`]})]})]})]}),!ne&&(0,Q.jsx)(i0,{dialog:F,shipId:T,pilot:r,select:E})]}),l&&(0,Q.jsx)(rh,{pilot:r,save:a,close:()=>u(!1)}),p&&(0,Q.jsx)(`div`,{className:`nf-modal`,role:`dialog`,"aria-modal":`true`,"aria-label":`Cooperative patrol`,children:(0,Q.jsxs)(`section`,{children:[(0,Q.jsx)(`div`,{className:`nf-eyebrow`,children:`COOPERATIVE PATROL`}),(0,Q.jsx)(`h2`,{children:`Join a room`}),(0,Q.jsx)(`p`,{children:`Enter the address of a running VOIDROIT multiplayer server. All pilots use the same room name.`}),(0,Q.jsxs)(`form`,{"aria-busy":x,className:`nf-join-form`,onSubmit:async e=>{e.preventDefault(),S(!0),w(``);try{let e=await o1(h,_,y,T);t(T,`multiplayer`,0,e)}catch(e){w(e.message||`Could not connect to server.`)}finally{S(!1)}},children:[(0,Q.jsxs)(`label`,{children:[`Server address`,(0,Q.jsx)(`input`,{required:!0,type:`url`,value:h,onChange:e=>g(e.target.value)})]}),(0,Q.jsxs)(`label`,{children:[`Room name`,(0,Q.jsx)(`input`,{required:!0,pattern:`[a-z0-9-]{1,32}`,maxLength:32,value:_,onChange:e=>v(e.target.value.toLowerCase())})]}),(0,Q.jsxs)(`label`,{children:[`Pilot name`,(0,Q.jsx)(`input`,{required:!0,maxLength:24,value:y,onChange:e=>b(e.target.value)})]}),C&&(0,Q.jsx)(`p`,{role:`alert`,children:C}),(0,Q.jsx)(`button`,{className:`nf-launch`,disabled:x,children:x?`Connecting…`:`Join patrol`}),(0,Q.jsx)(`button`,{type:`button`,className:`nf-outline`,disabled:x,onClick:()=>m(!1),children:`Cancel`})]})]})})]})}var o0={...gp,nia:{name:`Nia Sol`,role:`Shuttle pilot`}},s0=[`vale`,`lin`,`tal`,`iona`,`sera`,`kade`,`veyr`,`nia`],c0=`nova-frontier-scenes-v1`;function l0(){try{let e=JSON.parse(localStorage.getItem(c0));return Array.isArray(e)?e.filter(e=>_p.some(t=>t.id===e)):[]}catch{return[]}}function u0(e,t){let n=_p[e].id;return n===`lost-signals`&&t||l0().includes(n)?`briefing`:`scene`}function d0({id:e}){let t=s0.indexOf(e);return(0,Q.jsx)(`span`,{className:`ns-portrait`,"aria-hidden":`true`,style:{backgroundPosition:t%4*100/3+`% `+(t<4?0:100)+`%`}})}function f0(e,t){let n=t[`first-flight`]===`wing`,r=t[`lost-signals`]===`rescue`;return[[[`lin`,`East saddle to Aurora. The children are in the tunnels. Did anyone hear the siren?`],[`iona`,`The masts went dark together. Someone cut the network.`],[`vale`,`Two scouts are broadcasting the shelter coordinates. Cut them off, pilot. Then wake the ridge.`]],[n?[`lin`,`That battery you brought me? It got me here. Tal, I have your left wing.`]:[`tal`,t[`first-flight`]===`shield`?`Lin sent her last cell to the convoy. We’re carrying an extra layer of shields.`:`We have everyone from the ridge. One ship is still missing.`],[`tal`,`I promised Haven we’d wait. They’ve got eighty people aboard and one working engine.`],[`vale`,`Then we go back for them. Bring both transports home.`]],[[`iona`,`A child on Haven picked up a voice on her receiver. Listen.`],[`sera`,`…Quill to any civilian vessel. We are drifting. Our beacon is…`],[`iona`,`Vesper is full of listening posts. Keep the engines quiet and we might learn who else heard her.`]],[[`sera`,`Our recorder survived the breakup. Two ships are using the same distress frequency.`],[`nia`,`My passengers can see your lights. We can’t hold pressure much longer.`],[`sera`,`That second signal is moving away. Scan the wreck. We have time to follow one of them.`]],[[`kade`,`I installed the relay. I know the code that opens it. I also know what they’ll do if they see my ship.`],[`sera`,t.shadows===`ghost`?`We slipped past every receiver. I can hide our first transmission.`:`Once we start transmitting, the fleet can trace us.`],[`vale`,`Get those coordinates to the Leviathan. Decide whether to jam the relay or let Kade fly cover.`]],[r?[`nia`,`You pulled us out of that wreck. Today my crew flies for you.`]:[`sera`,t[`lost-signals`]===`pursuit`?`The courier’s flight plan gave us their first attack vector.`:`Bombers are closing on the carrier.`],[`iona`,`The Leviathan can clear a path to the gate. Every shot drains an entire battery.`],[`vale`,t[`enemy-lines`]===`trust`?`Kade has the flank. You take the torpedoes.`:`Keep the bombers off our hull. I need three clean shots.`]],[[`veyr`,`You’ve brought a refugee fleet to a locked door. Tell them what it will cost to open it.`],[`sera`,`Two generators feed his shield. The instant both go down, the reactor is exposed.`],[`vale`,`Make the opening. Tal will take the convoy through.`]],[[`tal`,`We lost the lights in the passenger hold. They’re singing back there so the little ones know they’re not alone.`],n?[`lin`,`I see the gate. Same formation as the islands, Tal. Stay on me.`]:[`sera`,`The aperture is collapsing. We can still make one crossing.`],[`vale`,`Get Tal through. Then choose who gets the coordinates. I’ll stand by your call.`]]][e]}function p0({index:e,choices:t,finish:n,pauseRef:r}){let[i,a]=(0,o.useState)(0),[s,c]=(0,o.useState)(!1),l=(0,o.useRef)(null),u=(0,o.useRef)({shot:0,remaining:6500});(0,o.useEffect)(()=>{r.current=s},[r,s]);let d=f0(e,t),[f,p]=d[i],m=_p[e];function h(){try{localStorage.setItem(c0,JSON.stringify([...new Set([...l0(),m.id])]))}catch{}n()}let g=()=>i===d.length-1?h():a(i+1),_=(0,o.useRef)(g);_.current=g,(0,o.useEffect)(()=>{l.current?.focus();let e=()=>{document.hidden&&c(!0)};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,o.useEffect)(()=>{if(s)return;u.current.shot!==i&&(u.current={shot:i,remaining:6500});let e=u.current,t=performance.now(),n=setTimeout(()=>_.current(),e.remaining);return()=>{clearTimeout(n),e.remaining=Math.max(0,e.remaining-(performance.now()-t))}},[i,s]);let v=e%2,y=Math.floor(e%4/2);return(0,Q.jsxs)(`div`,{className:`ns-scene`,role:`dialog`,"aria-modal":`true`,"aria-label":`Chapter introduction`,onKeyDown:e=>{e.key===`Escape`&&h()},children:[(0,Q.jsx)(`div`,{className:`ns-art ns-act`+(e<4?1:2),style:{backgroundPosition:v*100+`% `+y*100+`%`}}),(0,Q.jsxs)(`header`,{children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsxs)(`b`,{children:[`0`,m.chapter,`　/　`,hp[m.sector].name]}),(0,Q.jsx)(`h2`,{children:m.title})]}),(0,Q.jsx)(`button`,{ref:l,onClick:h,children:`Skip scene`})]}),(0,Q.jsxs)(`div`,{className:`ns-script`,"aria-live":`polite`,children:[(0,Q.jsx)(d0,{id:f}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`b`,{children:o0[f].name}),(0,Q.jsx)(`small`,{children:o0[f].role}),(0,Q.jsx)(`p`,{children:p})]})]},i),(0,Q.jsxs)(`footer`,{children:[(0,Q.jsx)(`div`,{"aria-hidden":`true`,children:d.map((e,t)=>(0,Q.jsx)(`i`,{className:t<=i?`lit`:``},t))}),(0,Q.jsx)(`button`,{onClick:()=>c(!s),children:s?`Play scene`:`Pause scene`}),(0,Q.jsx)(`button`,{onClick:g,children:`Continue →`})]})]})}function m0({combat:e}){let t=e.threat;if(!t&&!e.broken&&!e.covered)return null;let n=t?.role===`torpedo`?`Intercept torpedo`:t?.escort?`Ally targeted`:t?.role===`bomber`?`Bomber lining up`:`Incoming lock`;return(0,Q.jsx)(`div`,{className:`ns-warning `+(t?`danger`:``),role:`status`,children:t?(0,Q.jsxs)(Q.Fragment,{children:[t.side<0?`◀ `:``,n,t.side>0?` ▶`:``]}):e.broken?`Lock broken · Counterattack`:`Cover blocking fire`})}function h0(){try{return O1(JSON.parse(localStorage.getItem(`nova-frontier-progress-v1`)||`null`))}catch{return O1(D1)}}function g0(e){try{localStorage.setItem(E1,JSON.stringify(e))}catch{}}var _0=(e,t,n)=>Math.max(t,Math.min(n,e)),v0=e=>Math.round(Number(e)||0).toLocaleString(`en-US`),y0=new Set([`w`,`s`,`a`,`d`,`r`,`v`,`q`,`e`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `,`shift`,`f`,`fire`]),b0=[[{name:`Aurora Outpost`,role:`Dock at low speed with C to repair and rearm.`,pos:[-160,50,-460]}],[{name:`Distress Beacon`,role:`Scan nearby with X to recover the missing crew signal.`,pos:[130,35,-410]},{name:`Dominion Relay`,role:`Scan nearby with X to gather route intelligence.`,pos:[-180,75,-500]}],[{name:`Helion Gateway`,role:`Fly through its center to complete the final route.`,pos:[0,20,-900]}]];function x0({label:e,value:t,max:n=100,tone:r=``}){let i=_0((Number(t)||0)/n*100,0,100);return(0,Q.jsxs)(`div`,{className:`nf-meter `+r,children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`span`,{children:e}),(0,Q.jsxs)(`b`,{children:[v0(i),`%`]})]}),(0,Q.jsx)(`i`,{children:(0,Q.jsx)(`em`,{style:{width:i+`%`}})})]})}var S0={rescue:`Rescue the shuttle`,pursuit:`Pursue the courier`};function C0({choose:e,onMenu:t}){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:`Two signals in Vesper`}),(0,Q.jsx)(`p`,{className:`nf-dialogue`,children:`Sera: “A civilian shuttle is losing power. A courier just left with the Dominion’s attack route. We can only reach one.”`}),(0,Q.jsxs)(`div`,{className:`nf-approach nf-signal-options`,children:[(0,Q.jsxs)(`button`,{autoFocus:!0,onClick:()=>e(`rescue`),children:[S0.rescue,(0,Q.jsx)(`small`,{children:`Repair Nia’s drive and escort her through the patrols. She’ll fly with you at the siege.`})]}),(0,Q.jsxs)(`button`,{onClick:()=>e(`pursuit`),children:[S0.pursuit,(0,Q.jsx)(`small`,{children:`Trace three transmissions, disable the courier and retrieve its recorder. Give the fleet early warning of the bombers.`})]})]}),(0,Q.jsx)(`small`,{children:`Retry starts here with your chosen route and a fully restored ship.`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:t,children:`Hangar`})]})}function w0({mission:e,route:t}){if(!t)return null;let n=t===`rescue`,r={"lost-signals":n?`Nia and the evacuees made it through. She volunteers to defend the Leviathan.`:`The flight recorder reveals both bomber approaches. Aurora can delay their first strike by eight seconds.`,"great-siege":n?`Nia Sol joins your wing to defend the carrier.`:`Both bombers are marked. Aurora has delayed their first strike by eight seconds.`,"new-frontier":n?`Nia leads the first civilian convoy through the gateway. The families you saved are aboard.`:`Sera uses the recovered routes to open a safe passage for the first convoy.`}[e.id];return r?(0,Q.jsx)(`p`,{className:`nf-consequence`,children:r}):null}function T0({replay:e,mission:t,choices:n,checkpoint:r,resume:i,approach:a,begin:o,onMenu:s,onSave:c}){let l=t.id===`lost-signals`&&r,u=n[`enemy-lines`]||`jam`;function d(){l&&c({checkpoint:null}),t.id===`enemy-lines`&&!n[`enemy-lines`]&&a(`jam`),o()}return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:t.title}),(0,Q.jsx)(`ol`,{className:`nf-route`,"aria-label":`Mission stages`,children:t.stages.map(e=>(0,Q.jsx)(`li`,{children:e},e))}),(0,Q.jsx)(`p`,{children:t.description}),(0,Q.jsx)(`p`,{className:`nf-dialogue`,children:t.briefing}),(0,Q.jsx)(`div`,{className:`nf-cast`,"aria-label":`People in this chapter`,children:t.voices.map(e=>{let{name:t,role:n}=gp[e];return(0,Q.jsxs)(`div`,{className:`nf-cast-member`,children:[(0,Q.jsx)(d0,{id:e}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`b`,{children:t}),(0,Q.jsx)(`small`,{children:n})]})]},e)})}),t.id===`first-flight`&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:`Double-tap A or D, or tap a dash arrow, to dodge into cover. Cycle weapons with B or tap Pulse.`}),[`invasion`,`new-frontier`].includes(t.id)&&n[`first-flight`]&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:n[`first-flight`]===`wing`?`Lin Orra is flying cover beside Tal.`:`Lin’s reserve battery adds 65 shield points to each transport.`}),t.id===`enemy-lines`&&n.shadows===`ghost`&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:`Your quiet flight through Vesper kept the access code intact. The first upload will pass without reinforcements.`}),t.id===`enemy-lines`&&(0,Q.jsxs)(`div`,{className:`nf-approach`,children:[(0,Q.jsx)(`b`,{children:`Choose your approach`}),(0,Q.jsxs)(`button`,{"aria-pressed":u===`jam`,onClick:()=>a(`jam`),children:[`Jam the relay `,(0,Q.jsx)(`small`,{children:`Quiet insertion. No wingmate.`})]}),(0,Q.jsxs)(`button`,{"aria-pressed":u===`trust`,onClick:()=>a(`trust`),children:[`Trust Kade `,(0,Q.jsx)(`small`,{children:`Kade joins your wing, but the Dominion sends another fighter. He returns for the siege.`})]})]}),t.id===`great-siege`&&(0,Q.jsxs)(Q.Fragment,{children:[u===`trust`&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:`Kade kept his word. He will fly with your squad in the siege.`}),(0,Q.jsx)(w0,{mission:t,route:n[`lost-signals`]})]}),l&&(0,Q.jsxs)(`button`,{className:`nf-launch`,onClick:()=>i(l,!0),children:[`Resume · `,S0[l]]}),(0,Q.jsx)(`button`,{className:l?`nf-outline`:`nf-launch`,onClick:d,children:l?`Restart from beacon scan`:`Begin mission`}),(0,Q.jsxs)(`div`,{className:`ns-options`,children:[(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:e,children:`Replay scene`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:s,children:`Hangar`})]})]})}function E0({game:e,mission:t,next:n,onMenu:r}){let i=e.missionStatus===`failed`,a=e.missionStatus===`complete`,o=t.id===`new-frontier`?`Finish campaign`:`Next chapter`;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:i?`Mission failed`:a?`Campaign complete`:`Mission complete`}),(0,Q.jsx)(`p`,{children:e.message}),e.chapterStars>0&&!i&&!a&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:`+3 ★ · Spend your stars in the garage.`}),!i&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`p`,{className:`nf-dialogue`,children:t.outcome}),t.id===`shadows`&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:e.alarmsRaised?`The receivers logged your engine signature. Expect reinforcements when you upload the siege coordinates.`:`No alarms. Sera kept a working access code to bypass the first patrol in Behind Enemy Lines.`}),t.id===`first-flight`&&(0,Q.jsx)(`p`,{className:`nf-consequence`,children:e.linOutcome===`wing`?`Lin got her fighter off the ridge. She’ll fly cover for Tal and Haven.`:`Lin stayed at the shelter. Her battery gives Tal and Haven 65 more shield points each.`}),e.gatePolicy&&(0,Q.jsx)(`p`,{children:e.gatePolicy===`open`?`The navigation charts spread across the colonies. Pilots answer distress calls on both sides.`:`The pursuit fleet vanishes from Tal’s radar. The colonies begin searching for a second crossing.`}),t.id!==`great-siege`&&(0,Q.jsx)(w0,{mission:t,route:e.storyChoices[`lost-signals`]})]}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:n,children:i?`Retry mission`:a?`Return to hangar`:o}),!a&&(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:r,children:`Hangar`})]})}function D0({lock:e}){return e?(0,Q.jsxs)(`aside`,{className:`nf-lock-panel`,"aria-label":`Locked hostile`,children:[(0,Q.jsxs)(`span`,{children:[e.role,` · `,e.range,` u`]}),(0,Q.jsx)(`strong`,{children:e.name}),e.obstructed?(0,Q.jsx)(`div`,{children:`Shot blocked · Flank target`}):(0,Q.jsxs)(`div`,{children:[`Shield `,e.shield,`% · Hull `,e.hull,`%`]})]}):null}function O0({game:e,session:t,save:n,onSave:r,onMenu:i,savePilot:a}){let s=(0,o.useRef)(e.pilot.stars);function c(){fm(e)&&(R.current&&(R.current.hidden=!0),v.current?.update(e,!1),me(j1(e)),C(Vm(e)))}function l(t,n){let r=t!==void 0;(r?Bd(e,t,n):zd(e))?(V(!1),r||v.current?.play(`dock`),C(Vm(e))):Pe(`Fly closer to the green landing pad or return via the map.`)}function u(){dm(e),g.current=``,C(Vm(e)),V(!1)}let d=(0,o.useRef)(null),f=(0,o.useRef)(null),p=(0,o.useRef)(new Set),m=(0,o.useRef)(e.mode===`story`),h=(0,o.useRef)(`chase`),g=(0,o.useRef)(``),_=(0,o.useRef)(null),v=(0,o.useRef)(null),y=(0,o.useRef)(!1),b=(0,o.useRef)(new Map),x=(0,o.useRef)(!1),[S,C]=(0,o.useState)(()=>Vm(e)),[w,T]=(0,o.useState)(()=>e.mode===`story`?u0(e.missionIndex,n.checkpoint):``),[E,D]=(0,o.useState)(`chase`),[O,k]=(0,o.useState)(``),[A,j]=(0,o.useState)(()=>window.matchMedia?.(`(pointer: coarse)`).matches||!1),[M,N]=(0,o.useState)(``),[P,F]=(0,o.useState)(!1),I=(0,o.useRef)(w),ee=(0,o.useRef)(!1);I.current=w;let te=(0,o.useRef)({}),[ne,re]=(0,o.useState)(.85),[ie,ae]=(0,o.useState)(.7),oe=(0,o.useRef)(null),L=(0,o.useRef)(null),R=(0,o.useRef)(null),se=(0,o.useRef)(!1),ce=(0,o.useRef)(new Map),le=(0,o.useRef)(1),[ue,de]=(0,o.useState)(1);function fe(e){le.current=uh(e),de(le.current)}let[pe,me]=(0,o.useState)(()=>j1(e)),[he,ge]=(0,o.useState)(1),[_e,ve]=(0,o.useState)(!1),[ye,be]=(0,o.useState)(.7),xe=(0,o.useRef)(null),Se=(0,o.useRef)(null),Ce=(0,o.useRef)({x:0,y:0}),[we,Te]=(0,o.useState)(!1),[Ee,De]=(0,o.useState)(!1),[Oe,ke]=(0,o.useState)(.45),[Ae,z]=(0,o.useState)(`suspended`);function je(){te.current={},e.dash&&(e.dash.request=0),p.current.clear(),b.current.clear(),x.current=!1,De(!1),ce.current.clear(),Je(),_.current?.input(new Set)}function Me(){let e=new Set(p.current);for(let t of b.current.values())e.add(t);return(x.current||e.has(`shift`))&&e.add(`w`),e.has(` `)&&(e.delete(`w`),e.delete(`shift`)),e}function Ne(n){let r=Ce.current.x*360*n,i=Ce.current.y*360*n;(r||i)&&(t?_.current?.aim(r,i):hm(e,r,i))}let B=(0,o.useRef)();(0,o.useEffect)(()=>()=>clearTimeout(B.current),[]);function Pe(e){clearTimeout(B.current),N(e),e&&(B.current=setTimeout(()=>N(``),2400))}function V(e,t=`pause`){e&&t===`map`&&(Jm(),v.current?.warmRadio()),m.current=e,je(),v.current?.unlock(),v.current?.play(`ui`),T(e?t:``)}function H(n,r){v.current?.play(`ui`),n===`map`?t||e.mode!==`free`||e.transit||e.surface||V(!0,`map`):n===`land`?!t&&e.mode===`free`&&!e.transit&&l():e.transit||e.surface||e.race&&n!==`camera`||(n===`pattern`&&ef(e),n===`lin`&&wf(e),n===`target`&&(mm(e),Pe(`Target changed`)),n===`scan`&&(e.signals||ym(e),Pe(e.signals?e.objective:e.message)),n===`dock`&&(xm(e),Pe(e.message)),n===`camera`&&(h.current=r||(h.current===`chase`?`cockpit`:`chase`),D(h.current),Pe(``)),C(Vm(e)))}let Fe=(0,o.useRef)(H);Fe.current=H;function Ie(t){om(e,t)&&(r({choices:e.storyChoices}),C(Vm(e)))}function Le(t,n=!1){(n?um:lm)(e,t)&&(r({checkpoint:t}),g.current=``,C(Vm(e)),V(!1))}function Re(t){cm(e,t)&&(g.current=``,C(Vm(e)),V(!1))}function ze(){if(e.missionStatus===`success`){if(sm(e),e.missionStatus===`complete`){C(Vm(e));return}g.current=``,m.current=!0,je(),T(u0(e.missionIndex,n.checkpoint)),C(Vm(e))}else e.missionStatus===`failed`?(dm(e),g.current=``,V(!1),C(Vm(e))):i()}(0,o.useEffect)(()=>{let n=0,i=0,o=0,l,u=0,y=T1();v.current=y,y.unlock();let b=()=>y.unlock();window.addEventListener(`pointerdown`,b),window.addEventListener(`keydown`,b),t&&(_.current=c1(t,t=>l1(e,t),e=>{m.current=!0,k(`Cooperative connection lost. `+e)}));try{let e=document.createElement(`canvas`).getContext(`webgl2`);e?(e.getExtension(`WEBGL_lose_context`)?.loseContext(),l=x_(d.current)):(l=r1(d.current),F(!0)),f.current=l}catch{k(`3D graphics could not start. Try enabling hardware acceleration or using another browser.`),window.removeEventListener(`pointerdown`,b),window.removeEventListener(`keydown`,b),y.dispose(),_.current?.dispose();return}let S=M1(R.current,l),w=e=>{m.current||(e.preventDefault(),fe(le.current*Math.exp(-_0(e.deltaY*(e.deltaMode?16:1),-180,180)*.0016)))},E=d.current;E.addEventListener(`wheel`,w,{passive:!1});let D=!1,O=c=>{let d=i?Math.min(.12,(c-i)/1e3):1/60;i=c,m.current||(t?(Ne(d),_.current?.input(Me())):hf(e,d,fp,t=>{Ne(t);for(let n of Bm(e,Me(),t))y.play(n.type,n)}),!t&&e.pilot.stars!==s.current&&(s.current=e.pilot.stars,a(e.pilot)),e.missionStatus!==g.current&&(g.current=e.missionStatus,e.missionStatus===`success`&&r({unlocked:Math.min(_p.length-1,e.missionIndex+1),choices:{...e.storyChoices},...e.missionIndex===_p.length-1?{completed:!0}:{},...e.signals?{checkpoint:null}:{}}),e.missionStatus!==`active`&&(m.current=!0,je(),Pe(``),C(Vm(e)),T([`decision`,`gateway`].includes(e.missionStatus)?e.missionStatus:`result`))));let f=I.current===`scene`;if(y.update(e,m.current,f&&!ee.current&&!document.hidden),f){u=0,n=requestAnimationFrame(O);return}let p=e.transit;if(p?.kind===`jump`&&p.elapsed>.35&&p.duration-p.elapsed>.7)u=0;else if(!l.compatibility||!u||c-u>=32){let t=u?(c-u)/1e3:d;e.surface||l.render(e,t,h.current,le.current),h.current===`cockpit`&&oe.current&&wh(oe.current,e,Me(),L.current.offsetWidth),S(e,se.current),R.current.hidden&&(R.current.hidden=!1),u=c}o+=d,(o>.09||!e.transit&&D)&&(D=e.transit?.kind===`jump`,o=0,C(Vm(e)),me(j1(e)),z(y.status())),n=requestAnimationFrame(O)};n=requestAnimationFrame(O);let A=()=>je(),j=t=>{if([`INPUT`,`SELECT`,`TEXTAREA`].includes(document.activeElement?.tagName))return;let n=t.key.toLowerCase();if(n===`escape`||n===`p`){if(t.preventDefault(),t.repeat||e.missionStatus!==`active`||m.current&&g.current===``)return;V(!m.current);return}if(m.current||t.repeat&&!y0.has(n))return;if(e.transit?.kind===`jump`){n===` `&&(t.preventDefault(),t.repeat||c());return}if([`=`,`+`,`-`,`0`].includes(n)&&!t.ctrlKey&&!t.metaKey&&(t.preventDefault(),fe(n===`0`?1:le.current+(n===`-`?-.1:.1))),!t.repeat&&(n===`a`||n===`d`)&&e.mode===`story`){let r=te.current[n];r!=null&&t.timeStamp-r<=280?(md(e,n===`a`?-1:1),delete te.current[n]):te.current[n]=t.timeStamp}y0.has(n)&&(t.preventDefault(),n===` `&&(x.current=!1,De(!1)),p.current.add(n));let r={1:`overhead`,2:`chase`,3:`cockpit`,o:h.current===`overhead`?`chase`:`overhead`}[n];if(r&&!t.ctrlKey&&!t.metaKey&&!t.altKey)t.preventDefault(),Fe.current(`camera`,r);else if(t.repeat||e.mode!==`story`||t.metaKey||t.ctrlKey||n!==`b`||Fe.current(`pattern`),!t.repeat){let e={t:`target`,x:`scan`,c:`dock`,z:`camera`,g:`map`,l:`land`};e[n]&&Fe.current(e[n])}},M=e=>{e.key===` `&&!m.current&&![`INPUT`,`SELECT`,`TEXTAREA`].includes(document.activeElement?.tagName)&&e.preventDefault(),p.current.delete(e.key.toLowerCase())},N=()=>{document.hidden&&!m.current&&(A(),m.current=!0,y.update(e,!0),T(`pause`))};return document.addEventListener(`visibilitychange`,N),window.addEventListener(`keydown`,j),window.addEventListener(`keyup`,M),window.addEventListener(`blur`,A),()=>{E.removeEventListener(`wheel`,w),R.current?.replaceChildren(),document.removeEventListener(`visibilitychange`,N),cancelAnimationFrame(n),l.dispose(),f.current=null,_.current?.dispose(),_.current=null,y.dispose(),window.removeEventListener(`pointerdown`,b),window.removeEventListener(`keydown`,b),window.removeEventListener(`keydown`,j),window.removeEventListener(`keyup`,M),window.removeEventListener(`blur`,A),A()}},[e]);let Be=_p[e.missionIndex]||_p[0],Ve=hp[e.sector]||hp[0];function He(t){m.current||e.surface||e.transit||ce.current.size>=2||(v.current?.unlock(),ce.current.set(t.pointerId,[t.clientX,t.clientY]),t.currentTarget.setPointerCapture(t.pointerId))}function Ue(n){let r=ce.current,i=r.get(n.pointerId);if(!i||m.current)return;let{clientX:a,clientY:o}=n;if(r.set(n.pointerId,[a,o]),r.size===2){let e=[...r].find(([e])=>e!==n.pointerId)[1],t=Math.hypot(i[0]-e[0],i[1]-e[1]);t>8&&fe(le.current*Math.hypot(a-e[0],o-e[1])/t)}else t?_.current?.aim(a-i[0],o-i[1]):hm(e,a-i[0],o-i[1])}function We(e){ce.current.delete(e.pointerId)}function Ge(e,t,n){n.preventDefault(),t&&m.current||(t?(v.current?.unlock(),n.currentTarget.setPointerCapture(n.pointerId),b.current.set(n.pointerId,e),e===` `&&(x.current=!1,De(!1))):b.current.delete(n.pointerId))}function Ke(){v.current?.unlock(),v.current?.play(`ui`),x.current=!x.current,De(x.current)}function qe(e,t=!1){if(e.preventDefault(),m.current)return;if(t){v.current?.unlock(),e.currentTarget.setPointerCapture(e.pointerId);let t=e.currentTarget.getBoundingClientRect();xe.current={id:e.pointerId,x:t.left+t.width/2,y:t.top+t.height/2}}if(!xe.current||xe.current.id!==e.pointerId)return;let n=e.clientX-xe.current.x,r=e.clientY-xe.current.y,i=Math.max(1,Math.hypot(n,r)/38),a=n/i,o=r/i;Se.current&&(Se.current.style.transform=`translate(${a}px,${o}px)`);let s=Math.hypot(a,o),c=s>5?(s-5)/33/s:0;Ce.current={x:a*c,y:o*c}}function Je(){xe.current=null,Ce.current={x:0,y:0},Se.current&&(Se.current.style.transform=`translate(0,0)`)}function Ye(e){return{onPointerDown:t=>Ge(e,!0,t),onPointerUp:t=>Ge(e,!1,t),onPointerCancel:t=>Ge(e,!1,t),onLostPointerCapture:t=>Ge(e,!1,t)}}let Xe=!!S.race,Ze=e.mode===`free`&&!t,Qe=Ae===`running`?_e?`Sound off`:`Sound on`:`Enable sound`;return(0,Q.jsxs)(`main`,{className:`nf-flight nf-clean`+(S.combat?` ns-story`:``)+(Xe?` nv-racing`:``)+(Ze?` nv-roaming`:``)+(E===`cockpit`?` nf-cockpit`:``)+(S.boosting?` nf-boosting`:``)+(A?` nf-has-touch`:``)+(we?` nf-detailed`:``),children:[(0,Q.jsxs)(`div`,{className:w===`briefing`?`nf-preview-flight`:void 0,inert:!!(w||O),children:[(0,Q.jsx)(`canvas`,{ref:d,className:`nf-world`,onPointerDown:He,onPointerMove:Ue,onPointerUp:We,onPointerCancel:We,onLostPointerCapture:We,onContextMenu:e=>e.preventDefault()}),(0,Q.jsx)(`div`,{className:`nf-flight-shade`}),E===`overhead`&&(0,Q.jsx)(`div`,{className:`nf-north`,"aria-label":`North up`,children:`▲ N`}),(0,Q.jsxs)(`div`,{hidden:!!(S.surface||S.transit),children:[E===`cockpit`&&(0,Q.jsx)(`canvas`,{ref:oe,className:`nf-dashboard`,"aria-hidden":`true`}),(0,Q.jsxs)(`header`,{className:`nf-flight-head`,children:[(0,Q.jsxs)(`div`,{className:`nf-flight-location`,children:[S.weaponBoostSeconds>0?(0,Q.jsxs)(`small`,{className:`nf-weapon-boost`,role:`status`,children:[`OVERCHARGE · `,Math.ceil(S.weaponBoostSeconds),`s`]}):(0,Q.jsxs)(`small`,{children:[`HELION FLIGHT NETWORK · `,t?`COOPERATIVE`:(S.difficulty||`medium`).toUpperCase()]}),(0,Q.jsxs)(`strong`,{children:[Ve.name,S.universe===2?` · U02`:``]})]}),(0,Q.jsxs)(`div`,{className:`nf-head-actions`,children:[(0,Q.jsx)(`button`,{"aria-label":`Switch to `+(E===`chase`?`first person cockpit`:`third person chase`)+` view`,onClick:()=>H(`camera`),children:E===`chase`?`Cockpit`:`Chase`}),(0,Q.jsx)(`button`,{"aria-label":`Overhead view`,title:`Overhead view (O)`,"aria-pressed":E===`overhead`,onClick:()=>H(`camera`,E===`overhead`?`chase`:`overhead`),children:`Top`}),(0,Q.jsx)(`button`,{"aria-pressed":we,onClick:()=>{se.current=!we,Te(!we)},children:we?`Hide details`:`Details`}),(0,Q.jsx)(`button`,{onClick:()=>V(!0),children:`Pause`})]})]}),(0,Q.jsxs)(`div`,{className:`nf-mission-stack`,children:[Xe?(0,Q.jsxs)(`aside`,{className:`nf-objective nv-race-hud`,children:[(0,Q.jsxs)(`b`,{children:[Cd[e.sector].course,` · `,S.race.place,`/4`]}),(0,Q.jsxs)(`p`,{children:[`Gate `,Math.min(S.race.index+1,S.race.count),` / `,S.race.count,` · `,S.race.time.toFixed(1),` s`]}),(0,Q.jsx)(`progress`,{value:S.race.index,max:S.race.count,"aria-label":`Gates cleared`}),S.race.missed&&(0,Q.jsx)(`small`,{children:`Missed! Try again.`})]}):(0,Q.jsxs)(`aside`,{className:`nf-objective`,children:[(0,Q.jsx)(`span`,{className:`nf-panel-kicker`,children:e.mode===`story`?`CHAPTER ${e.missionIndex+1} / ${_p.length}`:`SECTOR OBJECTIVE`}),(0,Q.jsx)(`p`,{children:Ze?Cd[e.sector].name+` · `+S.portDistance+` u · ★ `+S.stars:S.objective||e.objective}),S.linChoice&&(0,Q.jsxs)(`div`,{className:`nf-survey nf-lin`,children:[(0,Q.jsxs)(`span`,{children:[S.linChoice===`wing`?`Lin will fly cover for Tal.`:`Storm mast adds 65 shields per transport.`,` Finish the transfer to commit.`]}),(0,Q.jsx)(`button`,{onClick:()=>H(`lin`),children:S.linChoice===`wing`?`Route power to Storm mast`:`Divert to Lin’s fighter`})]}),S.guide&&(0,Q.jsxs)(`div`,{className:`nf-link`,children:[S.guide.name,` · `,S.guide.distance,` u`]}),S.signal&&(0,Q.jsxs)(`div`,{className:`nf-link`,children:[(0,Q.jsx)(`span`,{style:{transform:`rotate(`+S.signal.bearing+`rad)`},"aria-hidden":`true`,children:`↑`}),S.signal.behind?`Turn around`:S.signal.name,` · `,Math.ceil(S.signal.distance),` units`]}),S.survey&&(0,Q.jsx)(`div`,{className:`nf-survey`,children:S.scanning?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{children:[`Scanning `,S.survey.name,` · `,S.speed>25?A?`hold Brake`:`hold Space to brake`:`stay nearby`]}),(0,Q.jsx)(`progress`,{"aria-label":`Scan progress`,value:S.scanProgress,max:1})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{children:[S.survey.name,` · `,Math.ceil(S.survey.distance),` units away`]}),S.survey.inRange?(0,Q.jsxs)(`button`,{type:`button`,onClick:()=>H(`scan`),children:[`Scan `,S.survey.name,` (X)`]}):(0,Q.jsxs)(`span`,{children:[`Within `,S.survey.range,` units, `,A?`hold Brake, then tap Scan`:`brake with Space, then press X`,`.`]})]})}),we&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`strong`,{children:e.mode===`story`?Be.title:Ve.name}),(0,Q.jsx)(`small`,{children:S.message||e.message})]})]}),Ze&&(0,Q.jsxs)(`div`,{className:`nv-travel-actions`,children:[(0,Q.jsx)(`button`,{onClick:()=>H(`map`),children:`Galaxy map`}),(0,Q.jsx)(`button`,{onClick:()=>H(`land`),children:`Land`})]}),e.junior&&!we?(0,Q.jsx)(lh,{hud:S,muted:_e||!!w,mode:e.mode}):S.combat&&!w&&!we&&S.message&&(0,Q.jsx)(`div`,{className:`nf-comms`,"aria-live":`polite`,children:(0,Q.jsx)(`span`,{children:S.message})},S.message)]}),Xe&&S.race.countdown>0&&(0,Q.jsxs)(`div`,{className:`nv-count`,children:[(0,Q.jsx)(`b`,{children:S.race.countdown}),(0,Q.jsx)(`span`,{children:e.junior?`I steer. Tap Boost!`:A?`Tap Cruise, then steer`:`W to fly · Arrows to steer · Shift to boost`})]}),we&&Xe&&(0,Q.jsx)(`aside`,{className:`nf-nav-guide`,children:`Fly through green gates in order. Blue gates follow. Boost on straights.`}),we&&!Xe&&(0,Q.jsxs)(`aside`,{className:`nf-nav-guide`,children:[(0,Q.jsxs)(`span`,{className:`nf-panel-kicker`,children:[`NAVIGATION · `,Ve.name.toUpperCase()]}),(b0[e.sector]||[]).filter((t,n)=>e.mode!==`story`||e.missionIndex!==3||!n).map(e=>(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`b`,{children:e.name}),(0,Q.jsx)(`small`,{children:e.role})]},e.name)),!t&&Object.entries(Qd).filter(([e])=>S.combat||e===`overcharge`).map(([e,t])=>(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`b`,{style:{color:t.color},children:t.name}),(0,Q.jsxs)(`small`,{children:[t.effect,` · `,t.seconds,`s`]})]},e))]}),(S.heat>90||S.energy<8||S.boostCooling&&S.boost>=35)&&(0,Q.jsx)(`div`,{className:`nf-resource-warning`,role:`status`,children:S.heat>75?`Cooling engines · release Fire`:`Energy low · release Fire to recharge`}),!!S.combat?.focus&&(0,Q.jsx)(`div`,{className:`nf-focus`,"data-side":S.combat.focus<0?`left`:`right`,children:(0,Q.jsxs)(`span`,{children:[S.combat.focus<0?`◀ `:``,`Combat focus · `,Math.round(S.combat.rate*100),`%`,S.combat.focus>0?` ▶`:``]})}),(0,Q.jsx)(`div`,{ref:R,className:`nf-radar`,"aria-hidden":`true`}),(0,Q.jsx)(D0,{lock:pe}),S.combat&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(m0,{combat:S.combat}),(0,Q.jsxs)(`div`,{className:`ns-dash`,children:[(0,Q.jsx)(`button`,{"aria-label":`Dash left`,disabled:!S.combat.ready,onClick:()=>md(e,-1),children:`«`}),(0,Q.jsx)(`span`,{children:S.combat.dash>0?S.combat.dash.toFixed(1)+` s`:`Dash`}),(0,Q.jsx)(`button`,{"aria-label":`Dash right`,disabled:!S.combat.ready,onClick:()=>md(e,1),children:`»`})]})]}),E!==`overhead`&&(0,Q.jsxs)(`div`,{className:`nf-reticle`,children:[(0,Q.jsx)(`i`,{}),(0,Q.jsx)(`b`,{})]}),(0,Q.jsxs)(`div`,{ref:L,className:`nf-flight-bottom`,children:[(0,Q.jsxs)(`div`,{className:`nf-meters`,children:[(0,Q.jsx)(x0,{label:`Shield`,value:S.shield??e.shield}),(0,Q.jsx)(x0,{label:`Hull`,value:S.hull??e.hull,tone:`hull`})]}),(0,Q.jsxs)(`div`,{className:`nf-speed`,children:[(0,Q.jsx)(`b`,{children:v0(S.speed??e.speed)}),(0,Q.jsx)(`small`,{children:`SPEED`})]}),(0,Q.jsxs)(`div`,{className:`nf-meters nf-secondary-meters`,children:[(0,Q.jsx)(x0,{label:we||S.combat?`Energy`:`Heat`,value:we||S.combat?S.energy??e.energy:S.heat??e.heat,tone:we||S.combat?`energy`:`heat`}),(0,Q.jsx)(x0,{label:S.boostCooling?(0,Q.jsx)(`span`,{className:`nf-recharge`,"aria-label":`Boost recharging`,children:`Boost ↻`}):`Boost`,value:S.boost??e.boost,tone:`boost`})]})]}),(0,Q.jsxs)(`div`,{className:`nf-left-controls`,children:[S.combat&&(0,Q.jsxs)(`div`,{className:`nf-armament`,children:[(0,Q.jsxs)(`button`,{onClick:()=>H(`pattern`),"aria-label":`Cycle firing pattern · `+S.combat.pattern,title:`Cycle firing pattern (B)`,children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,children:Array.from({length:S.combat.bolts},(e,t)=>(0,Q.jsx)(`i`,{style:{transform:`rotate(`+(S.combat.pattern===`Fan`?(t-(S.combat.bolts-1)/2)*13:0)+`deg)`}},t))}),S.combat.pattern,` `,(0,Q.jsx)(`kbd`,{children:`B`})]}),(0,Q.jsx)(x0,{label:`Heat`,tone:`heat`,value:S.heat}),(0,Q.jsxs)(`div`,{className:`nf-cell-times`,role:`group`,"aria-label":`Active weapon boosts`,children:[S.combat.splitter>0&&(0,Q.jsxs)(`small`,{style:{color:Qd.splitter.color},children:[`+2 bolts · `,Math.ceil(S.combat.splitter),`s`]}),S.combat.rapid>0&&(0,Q.jsxs)(`small`,{style:{color:Qd.rapid.color},children:[`Rapid · `,Math.ceil(S.combat.rapid),`s`]})]})]}),Xe?(0,Q.jsxs)(`button`,{className:`nf-fire nv-go`,...Ye(`shift`),children:[`Boost`,(0,Q.jsx)(`small`,{children:`HOLD`})]}):(0,Q.jsxs)(`button`,{className:`nf-fire`,"aria-label":`Fire`,...Ye(`fire`),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),p.current.add(`fire`))},onKeyUp:e=>{e.key===`Enter`&&p.current.delete(`fire`)},onBlur:()=>p.current.delete(`fire`),children:[`Fire`,(0,Q.jsx)(`small`,{children:`HOLD · F`})]}),A&&(0,Q.jsxs)(`div`,{className:`nf-engine-controls`,children:[(0,Q.jsx)(`button`,{"aria-pressed":Ee,className:Ee?`active`:``,onClick:Ke,children:Ee?`Cruise on`:`Cruise`}),` `,!Xe&&(0,Q.jsx)(`button`,{...Ye(`shift`),children:`Boost`}),(0,Q.jsx)(`button`,{...Ye(` `),children:`Brake`})]})]}),A&&(0,Q.jsx)(`div`,{className:`nf-right-steering`,children:(0,Q.jsxs)(`div`,{className:`nf-stick`,role:`group`,"aria-label":`Drag to steer`,onPointerDown:e=>qe(e,!0),onPointerMove:e=>qe(e),onPointerUp:Je,onPointerCancel:Je,onLostPointerCapture:Je,children:[(0,Q.jsx)(`span`,{ref:Se}),(0,Q.jsx)(`small`,{children:`STEER`})]})}),M&&(0,Q.jsx)(`div`,{className:`nf-notice`,role:`status`,children:M})]}),S.transit?.kind===`jump`?(0,Q.jsx)(eh,{game:e,trip:S.transit,skip:c,pause:()=>V(!0)}):S.transit&&(0,Q.jsx)(ah,{trip:S.transit}),!!S.arrival&&!S.transit&&!w&&(0,Q.jsx)($m,{}),S.surface&&(0,Q.jsx)(sh,{game:e,hud:S,takeoff:()=>l(),pause:()=>V(!0)})]}),w===`scene`&&!O&&(0,Q.jsx)(p0,{pauseRef:ee,index:e.missionIndex,choices:e.storyChoices,finish:()=>T(`briefing`)},Be.id),(w&&w!==`scene`||O)&&(0,Q.jsx)(`div`,{className:w===`briefing`?`nf-modal nf-briefing`:`nf-modal`,role:`dialog`,"aria-modal":`true`,"aria-label":`Flight command`,children:(0,Q.jsxs)(`section`,{children:[(0,Q.jsx)(`div`,{className:`nf-eyebrow`,children:w===`briefing`?`CHAPTER ${String(Be.chapter).padStart(2,`0`)} / 08 · ${Ve.name.toUpperCase()}`:`FLIGHT COMMAND`}),O?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:t?`Connection interrupted`:`Graphics unavailable`}),(0,Q.jsx)(`p`,{children:O}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:i,children:`Return to hangar`})]}):w===`map`?(0,Q.jsx)(ih,{universe:e.universe,sector:e.sector,pilot:e.pilot,jump:l,close:()=>V(!1)}):w===`result`&&e.race?(0,Q.jsx)(ch,{game:e,restart:u,hangar:i}):w===`gateway`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:`The last crossing`}),(0,Q.jsx)(`p`,{children:`Tal is through. Your ship holds the only safe coordinates. Who gets to follow?`}),(0,Q.jsxs)(`div`,{className:`nf-approach nf-signal-options`,children:[(0,Q.jsxs)(`button`,{autoFocus:!0,onClick:()=>Re(`open`),children:[`Share the route`,(0,Q.jsx)(`small`,{children:`Reach the public transmitter. Stragglers and hostile ships will both have access.`})]}),(0,Q.jsxs)(`button`,{onClick:()=>Re(`seal`),children:[`Seal the gateway`,(0,Q.jsx)(`small`,{children:`Reach the quarantine switch. The convoy stays safe, but anyone left behind must find another way.`})]})]})]}):w===`decision`?(0,Q.jsx)(C0,{choose:Le,onMenu:i}):w===`briefing`?(0,Q.jsx)(T0,{replay:()=>T(`scene`),mission:Be,choices:e.storyChoices,checkpoint:n.checkpoint,resume:Le,approach:Ie,begin:()=>V(!1),onMenu:i,onSave:r}):w===`help`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:`Flight controls`}),(0,Q.jsx)(`p`,{children:`1 Overhead · 2 Chase · 3 Cockpit. O toggles the north-up view. Z switches between cockpit and chase.`}),(0,Q.jsx)(`p`,{children:`Drag across the flight view to steer. Hold F or the left Fire button to shoot. On a phone, steer with the right stick. Tap Cruise once to keep moving, then steer and fire with two thumbs. Boost includes forward thrust. Brake cancels Cruise. The amber diamond shows your route, blue circles mark allies and red brackets mark enemies. A white dot leads a moving target. Scroll or pinch to zoom.`}),Ze&&(0,Q.jsx)(`p`,{children:`G opens the galaxy map. L lands within 650 units of the pad or takes off. Tap a crystal to drive to it.`}),Xe&&(0,Q.jsx)(`p`,{children:`Cross green rings in order. Use Boost on straights. Missing a ring gives you another approach.`}),(0,Q.jsx)(`div`,{className:`nf-control-table`,children:[[`W / S`,`Forward / reverse`],[`A / D`,`Strafe`],[`R / V`,`Rise / descend`],[`Q / E`,`Roll`],[`Arrow keys`,`Pitch / yaw`],[`Shift / Space`,`Boost / brake`],[`F`,`Fire`],[`T / X / C`,`Target / scan / dock`],[`Z / P`,`FPP / TPP view · pause`],[`+ / − / 0`,`Zoom in / out / reset`]].map(([e,t])=>(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`b`,{children:e}),(0,Q.jsx)(`span`,{children:t})]},e))}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:()=>V(!1),children:`Resume flight`})]}):w===`result`?(0,Q.jsx)(E0,{game:e,mission:Be,next:ze,onMenu:i}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`h2`,{children:`Flight paused`}),S.combat&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`button`,{className:`nf-outline`,"aria-pressed":e.focusEnabled,onClick:()=>{e.focusEnabled=!e.focusEnabled,e.focus.ticks=0,C(Vm(e))},children:[`Combat slow motion `,e.focusEnabled?`on`:`off`]}),(0,Q.jsx)(`p`,{className:`nf-assist-status`,children:`Double-tap A or D or tap a dash arrow. A dash costs 25 boost. Get behind cover to shake a lock. B or tap your weapon to cycle Pulse for precision, Twin for large targets and Fan for groups.`})]}),!t&&!e.junior&&(0,Q.jsxs)(`div`,{className:`nf-settings-actions`,children:[(0,Q.jsx)(`button`,{className:`nf-outline`,"aria-pressed":e.assist,onClick:()=>{e.assist=!0,C(Vm(e))},children:`Assisted flight`}),(0,Q.jsx)(`button`,{className:`nf-outline`,"aria-pressed":!e.assist,onClick:()=>{e.assist=!1,C(Vm(e))},children:`Simulation flight`})]}),(0,Q.jsxs)(`label`,{className:`nf-volume`,children:[`Camera zoom `,(0,Q.jsxs)(`output`,{children:[Math.round(ue*100),`%`]}),(0,Q.jsx)(`input`,{type:`range`,min:`.55`,max:`1.25`,step:`.01`,value:ue,onChange:e=>fe(+e.target.value)})]}),(0,Q.jsx)(`div`,{className:`nf-settings-actions nf-zoom-options`,children:[[`Close`,1.22],[`Standard`,1],[`Far`,.68]].map(([e,t])=>(0,Q.jsx)(`button`,{className:`nf-outline`,"aria-pressed":ue===t,onClick:()=>fe(t),children:e},e))}),(0,Q.jsxs)(`p`,{className:`nf-assist-status`,children:[e.assist?`Thrusters correct drift while you steer.`:`Coast freely. Brake to stop and lead your shots manually.`,` Scroll, pinch or use + / − to zoom. 0 resets.`]}),(0,Q.jsxs)(`p`,{className:`nf-settings-status`,children:[P?`Compatibility graphics`:`3D graphics`,` · `,Ae===`running`?_e?`Audio muted`:`Audio ready`:`Tap Enable sound to start audio`]}),(0,Q.jsxs)(`div`,{className:`nf-settings-actions`,children:[(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:()=>H(`camera`),children:E===`chase`?`Switch to FPP`:`Switch to TPP`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:()=>{v.current?.unlock(),Ae===`running`&&(y.current=!y.current),v.current?.mute(y.current),ve(y.current)},children:Qe}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:()=>j(!A),children:A?`Hide touch controls`:`Touch controls`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:()=>T(`help`),children:`Controls`})]}),!t&&!e.race&&!e.surface&&!e.transit&&(0,Q.jsx)(`div`,{className:`nf-settings-actions`,children:[[`target`,`Target`],[`scan`,`Scan`],[`dock`,`Dock`]].filter(([t])=>!e.signals||t===`target`).map(([e,t])=>(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:()=>{H(e),V(!1)},children:t},e))}),(0,Q.jsxs)(`label`,{className:`nf-volume`,children:[`Audio volume `,(0,Q.jsxs)(`output`,{children:[Math.round(ye*100),`%`]}),(0,Q.jsx)(`input`,{"aria-label":`Audio volume`,type:`range`,min:`0`,max:`1`,step:`.05`,value:ye,onChange:e=>{let t=+e.target.value;be(t),v.current?.unlock(),v.current?.volume(t)}})]}),S.combat&&[[`Weapons`,ne,re],[`Engines`,ie,ae]].map(([e,t,n])=>(0,Q.jsxs)(`label`,{className:`nf-volume`,children:[e,(0,Q.jsxs)(`output`,{children:[Math.round(t*100),`%`]}),(0,Q.jsx)(`input`,{"aria-label":e,type:`range`,min:`0`,max:`1`,step:`.05`,value:t,onChange:t=>{n(+t.target.value),v.current?.channel(e,+t.target.value)}})]},e)),Ze&&(0,Q.jsxs)(`label`,{className:`nf-volume`,children:[`Radio volume `,(0,Q.jsxs)(`output`,{children:[Math.round(he*100),`%`]}),(0,Q.jsx)(`input`,{"aria-label":`Radio volume`,type:`range`,min:`0`,max:`1`,step:`.05`,value:he,onChange:e=>{ge(+e.target.value),v.current?.channel(`Radio`,+e.target.value)}})]}),(0,Q.jsxs)(`label`,{className:`nf-volume`,children:[`Music volume `,(0,Q.jsxs)(`output`,{children:[Math.round(Oe*100),`%`]}),(0,Q.jsx)(`input`,{"aria-label":`Music volume`,type:`range`,min:`0`,max:`1`,step:`.05`,value:Oe,onChange:e=>{let t=+e.target.value;ke(t),v.current?.unlock(),v.current?.musicVolume?.(t)}})]}),(0,Q.jsx)(`button`,{className:`nf-launch`,onClick:()=>V(!1),children:`Resume flight`}),Ze&&!e.surface&&!e.transit&&(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:()=>V(!0,`map`),children:`Galaxy map`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:u,children:`Restart`}),(0,Q.jsx)(`button`,{className:`nf-outline`,onClick:i,children:`Return to hangar`})]})]},w)})]})}function k0(){let[e,t]=(0,o.useState)(()=>{try{return kd(JSON.parse(localStorage.getItem(Ed)))}catch{return kd()}});function n(e){let n=kd(e);t(n);try{localStorage.setItem(Ed,JSON.stringify(n))}catch{}}let[r,a]=(0,o.useState)(h0),[s,c]=(0,o.useState)(null);(0,o.useEffect)(()=>{let e=document.title;return document.title=`VOIDROIT — The Helion War`,()=>{document.title=e}},[]);let l=(0,o.useRef)(r);function u(e){let t=k1(l.current,e);l.current=t,g0(t),a(t)}let[d,f]=(0,o.useState)(null),p=(0,o.useRef)({mode:new URLSearchParams(location.search).get(`mode`)===`free`?`free`:`story`,course:0,difficulty:`medium`});function m(t,n,i,a=null,o=`medium`){p.current={...p.current,mode:a?`free`:n,course:n===`race`?i:p.current.course,difficulty:o},S1();let s=im(t,n,i,r.choices,o,e);n===`story`&&(s.focusEnabled=!matchMedia(`(prefers-reduced-motion: reduce)`).matches),a&&(s.powerups=[],s.port=null),f(a),u({ship:t}),c(s)}return s?(0,Q.jsx)(O0,{savePilot:n,game:s,session:d,save:r,onSave:u,onMenu:()=>{if(d&&s1(d),s.mode===`story`){let e=s.missionIndex+Number(s.missionStatus===`success`);p.current.chapter=Math.min(l.current.unlocked,e)}f(null),c(null)}},s.sessionId||`flight`):(0,Q.jsx)(a0,{signalNames:S0,last:p.current,pilot:e,savePilot:n,save:r,onLaunch:m,onExit:()=>{window.location.href=i(`/`)}})}var A0=e({default:()=>k0});export{q as A,Si as C,ss as D,Jr as E,so as O,xn as S,oi as T,Zi as _,N1 as a,zi as b,W1 as c,H1 as d,k0 as default,F1 as f,gr as g,Ii as h,L1 as i,Sn as k,U1 as l,Bu as m,I1 as n,R1 as o,B1 as p,P1 as r,z1 as s,A0 as t,V1 as u,Li as v,Rt as w,ir as x,Y as y};