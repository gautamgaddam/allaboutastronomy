import {traces} from './novaFleetArt.js';

import {tacticalSites} from './novaTactics.js';
import {CELLS} from './novaCombat.js';
import {paint} from './novaYard.js';
import {LIVERIES} from './novaAdventure.js';
/*
 * Explicit CPU compatibility renderer: world-space 3D geometry, perspective
 * projection and real simulation state. Deliberately low-poly; never replaces
 * the primary WebGL renderer on GPU-capable devices.
 */
import {createFlightCamera,hullAttitude} from './novaCamera.js';
import * as THREE from 'three';
import {ridgeSites,ridgeHeight,ELYSIUM_ISLANDS,islandHeight,ISLAND_LEVEL,ISLAND_RADIUS,clearElysiumSurface} from './novaTerrain.js';
import {getShipSpec} from './novaShips.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const PI=Math.PI,TAU=PI*2,UP=V(0,1,0),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const seed=n=>()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
const sunDirs=[V(-6200,950,-7200),V(-6000,1000,-3900),V(3500,1900,-9000)].map(v=>v.normalize());
const TEAM={ally:'#8cecff',player:'#8cecff',enemy:'#ff604c',neutral:'#ffd080'};
const cssColor=(c,f)=>'rgb('+c.map(v=>Math.round(clamp(v*f,0,255))).join(',')+')';
const rgb=(hex)=>{const c=new THREE.Color(hex);return[c.r,c.g,c.b].map(v=>Math.round((v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)*255));};
function form(){return {vertices:[],faces:[],engines:[]};}
function face(g,points,color){
 if(points.length<3)return;const a=V(...points[0]),b=V(...points[1]),c=V(...points[2]),n=b.sub(a).cross(c.sub(a)).normalize(),ids=[];
 for(const p of points){ids.push(g.vertices.length);g.vertices.push(V(...p));}
 g.faces.push({ids,normal:n,color:typeof color==='string'?rgb(color):color});
}
function hull(g,rings,colors){
 const levels=rings.map(([z,w,t,b,cx=0,cy=0])=>[[-.58*w,t],[.58*w,t],[w,.40*t],[w,-.40*b],[.58*w,-b],[-.58*w,-b],[-w,-.40*b],[-w,.40*t]].map(([x,y])=>[x+cx,y+cy,z]));
 for(let k=0;k<levels.length-1;k++)for(let i=0;i<8;i++){const j=(i+1)%8;face(g,[levels[k][i],levels[k+1][i],levels[k+1][j],levels[k][j]],colors[i===0?0:i===3||i===4?2:1]);}
 face(g,levels[0],colors[1]);face(g,[...levels.at(-1)].reverse(),colors[2]);
}
function box(g,x,y,z,w,h,l,c){
 const a=w/2,b=h/2,d=l/2,p=[[-a,-b,-d],[a,-b,-d],[a,b,-d],[-a,b,-d],[-a,-b,d],[a,-b,d],[a,b,d],[-a,b,d]].map(([i,j,k])=>[x+i,y+j,z+k]);
 for(const ix of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]])face(g,ix.map(i=>p[i]),c);
}
function plate(g,points,y,d,c){
 const top=points.map(([x,z])=>[x,y+d,z]),bot=points.map(([x,z])=>[x,y-d,z]);
 face(g,top,c);face(g,[...bot].reverse(),c);for(let i=0;i<top.length;i++){let j=(i+1)%top.length;face(g,[top[i],bot[i],bot[j],top[j]],c);}
}
function engine(g,x,y,z,r,len,c,accent){
 hull(g,[[z-len,r*.78,r*.7,r*.7,x,y],[z-len*.77,r,r,r,x,y],[z-.21,r,r,r,x,y],[z,r*.78,r*.78,r*.78,x,y]],[c,c,'#15202d']);
 const points=Array.from({length:12},(_,i)=>[x+Math.cos(i*TAU/12)*r*.64,y+Math.sin(i*TAU/12)*r*.64,z+.03]);face(g,points,accent);g.engines.push({pos:V(x,y,z+.08),r});
}
const meshes=new Map();
export function shipMesh(id,paintIndex=0){
 const key=id+'-'+paintIndex,paint=LIVERIES[paintIndex];
 if(meshes.has(key))return meshes.get(key);
 const spec=getShipSpec(id),enemy=spec.faction==='Obsidian Dominion',capital=spec.size>30;
 const g=form(),m=[enemy?'#78808c':'#d0d9df',enemy?'#454e5a':'#8eabb8',enemy?'#252b35':'#324f60'],dark=enemy?'#1b202c':'#29404e',glass=enemy?'#70383f':'#24566f',accent=paint?.trim||spec.color;
 if(paint?.body){m[0]=paint.body;m[1]=paint.trim;}
 if(id==='spectre'||id==='wraith'){
  hull(g,[[-6,.12,.08,.09],[-4.8,.48,.23,.23],[-2.4,.86,.47,.41],[-.5,1.29,.78,.57],[2.75,1.37,.75,.65],[4.4,.95,.47,.47],[5.1,.60,.24,.3]],m);
  hull(g,[[-4.0,.19,.08,.05,0,.38],[-2.3,.66,.22,.09,0,.63],[-.7,.92,.46,.15,0,.77],[1.3,.55,.12,.12,0,.79]],[glass,glass,dark]);
  for(let side of [-1,1]){
   const a=(x,z)=>[side*x,z];
   const wing=id==='wraith'?[a(.8,-1.6),a(3.15,-4.0),a(4.78,-4.55),a(4.31,-1.56),a(3.53,.8),a(5.11,3.79),a(3.5,4.32),a(1.11,2.2)]:[a(.84,-2.2),a(3.12,-.75),a(5.06,2.69),a(4.29,4.7),a(1.06,3.18)];
   plate(g,wing,.02,.23,m[1]);plate(g,[a(1.15,-1.4),a(2.85,-.35),a(4.08,2.13),a(3.42,2.27),a(1.2,.72)],.28,.11,m[0]);
   plate(g,[a(3.14,.17),a(3.36,.4),a(4.60,2.72),a(4.39,2.85)],.42,.034,accent);
   const x=side*(id==='wraith'?1.8:2.1);hull(g,[[-.7,.30,.32,.25,x,0],[.36,.64,.56,.5,x,0],[2.82,.74,.6,.54,x,0],[4.03,.56,.4,.39,x,0]],m);engine(g,x,-.03,5.02,.64,2.3,m[1],accent);
   box(g,side*3.64,.20,.43,.27,.30,1.55,dark);box(g,side*4.57,.54,3.15,.16,.64,.79,m[0]);
   for(let i=0;i<4;i++)box(g,x,.61,1.15+i*.31,.42,.04,.105,dark);
  }
 }else if(id==='titan'||id==='ravager'||id==='horizon'){
  const wide=id==='horizon'?1.8:2.15,pods=id==='horizon'?2.65:3.38;
  hull(g,[[-5.8,.45,.28,.22],[-4.9,1.23,.61,.43],[-2.9,wide,.67,.76],[.1,wide,.94,.82],[3.4,wide*.98,.78,.73],[4.85,1.19,.46,.54]],m);
  hull(g,[[-4.2,.39,.13,.11,0,.64],[-3.2,.87,.43,.10,0,.77],[-1.8,1.11,.49,.14,0,.89],[-.45,.72,.22,.1,0,.94]],[glass,glass,dark]);
  plate(g,[[-.7,-.4],[.7,-.4],[.93,.68],[.88,3.26],[-.88,3.26],[-.93,.68]],.99,.14,m[0]);
  box(g,0,1.16,1.35,.20,.08,2.2,accent);
  if(id!=='horizon')engine(g,0,-.08,5.44,.67,2.5,m[1],accent);else{box(g,0,1.48,1.05,1.3,.16,.84,glass);box(g,0,1.62,1.04,.12,.5,.12,accent);}
  for(let side of [-1,1]){
   const a=(x,z)=>[side*x,z];
   plate(g,[a(1.24,-3.42),a(4.2,-2.04),a(4.68,1.65),a(3.72,3.62),a(1.29,3.52)],-.2,.3,m[1]);
   if(id==='horizon')plate(g,[a(1.10,-2.1),a(2.4,-1.85),a(4.17,-.37),a(4.65,2.08),a(3.16,4.11),a(1.24,2.46)],.25,.15,m[0]);
   const x=side*pods;hull(g,[[-4,.4,.40,.4,x,.05],[-2.8,.98,.73,.6,x,.05],[.25,1.06,.80,.67,x,.05],[3.62,.88,.71,.63,x,.05],[4.3,.74,.45,.52,x,.05]],m);
   engine(g,x,-.04,5.48,.75,2.5,m[1],accent);
   box(g,x,.36,-3.38,.48,.48,1.6,dark);
   plate(g,[a(pods-.72,-2.3),a(pods+.7,-2.18),a(pods+.76,-1.76),a(pods-.76,-1.82)],.91,.052,accent);
   for(let i=0;i<7;i++)box(g,x,.94,.12+i*.25,1.15,.05,.085,dark);
   if(id==='horizon'){for(let i=0;i<3;i++)box(g,x,.90,-.6+i*.95,.94,.24,.77,m[0]);}
  }
 }else{
  const eclipse=id==='eclipse',carrier=id==='leviathan',w=eclipse?2.6:2.2;
  hull(g,[[-6,.55,.32,.34],[-4.9,1.50,.63,.52],[-3.6,w,.82,.72],[.1,w*1.08,1.04,.88],[3.75,w*1.19,.93,.72],[5.36,1.54,.51,.47]],m);
  hull(g,[[-3.8,.52,.19,.09,0,.92],[-2.6,1,.52,.1,0,1.08],[-.8,.93,.72,.1,0,1.22],[.3,.52,.29,.09,0,1.18]],[m[0],m[1],dark]);
  box(g,0,1.65,-2.45,.95,.11,.35,glass);
  box(g,0,1.30,1.7,eclipse?1.2:.5,.7,eclipse?2.4:1.45,dark);box(g,0,1.73,1.7,eclipse?.55:.20,.12,1.5,accent);
  engine(g,0,-.1,5.65,.75,2.4,m[1],accent);
  for(let s of [-1,1]){
   const a=(x,z)=>[s*x,z];
   plate(g,[a(2.0,-3.3),a(3.65,-2.65),a(4.42,-1.0),a(4.3,3.9),a(3.3,4.7),a(1.8,3.4)],-.26,.5,m[1]);
   hull(g,[[eclipse?-5.9:-2.8,.27,.30,.28,s*3.4,.15],[-2.2,.74,.6,.59,s*3.4,.15],[.8,.9,.79,.66,s*3.4,.15],[3.6,.79,.63,.58,s*3.4,.15],[4.33,.45,.35,.35,s*3.4,.15]],m);
   plate(g,[a(2.53,-1.83),a(4.08,-1.66),a(4.23,1.96),a(2.58,2.36)],.95,.07,dark);
   for(let i=0;i<8;i++)box(g,s*2.72,1.06,-1.45+i*.42,.1,.04,.16,accent);
   if(carrier)for(let i=0;i<6;i++)box(g,s*4.06,.41,-1.5+i*.7,.08,.10,.36,accent);
   else for(let i=0;i<4;i++)box(g,s*2.15,1.0,-1.6+i*.9,.45,.37,.45,dark);
   engine(g,s*2.74,-.03,5.5,.77,2.4,m[1],accent);
  }
 }
 const scale=spec.size/12;g.vertices.forEach(v=>v.multiplyScalar(scale));g.engines.forEach(e=>{e.pos.multiplyScalar(scale);e.r*=scale;});g.scale=scale;meshes.set(key,g);return g;
}
const lods=new Map();
function simplifiedShip(id) {
 if(lods.has(id))return lods.get(id);
 const spec=getShipSpec(id),enemy=spec.faction==='Obsidian Dominion',big=spec.size>30,g=form();
 const m=[enemy?'#7e8792':'#d8e0e3',enemy?'#515c68':'#a0b8c3',enemy?'#222b35':'#395260'];
 const w=big?2.4:id==='spectre'||id==='wraith'?1.35:2.0;
 hull(g,[[-5.8,.15,.14,.12],[-1.9,w,.60,.53],[3.7,w*.89,.76,.55],[5.2,w*.43,.3,.31]],m);
 for(let side of [-1,1]){
  const a=(x,z)=>[side*x,z],hook=id==='wraith',wide=['titan','ravager','leviathan','executioner','eclipse','horizon'].includes(id);
  const wing=hook?[a(.7,-1.5),a(4.65,-4.3),a(3.42,.85),a(4.9,3.8),a(1.1,2.4)]:wide?[a(1.1,-3.1),a(4.2,-1.9),a(4.4,2.35),a(3.2,4.4),a(1.1,3.2)]:[a(.86,-2.1),a(4.9,2.7),a(4.1,4.5),a(1.06,3.2)];
  plate(g,wing,.02,.2,m[1]);
  const x=side*(wide?3.15:2.0);engine(g,x,0,5.15,.56,1.9,m[1],spec.color);
  plate(g,[a(3.2,.2),a(3.45,.37),a(4.25,2.75),a(4.05,2.8)],.25,.04,spec.color);
 }
 if(big||id==='titan'||id==='ravager')engine(g,0,-.08,5.45,.67,2.2,m[1],spec.color);
 const scale=spec.size/12;g.vertices.forEach(v=>v.multiplyScalar(scale));g.engines.forEach(e=>{e.pos.multiplyScalar(scale);e.r*=scale;});g.scale=scale;lods.set(id,g);return g;
}
function ring(g,r,t,color,n=48){
 for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n;
  face(g,[[Math.cos(a)*(r-t),Math.sin(a)*(r-t),0],[Math.cos(a)*(r+t),Math.sin(a)*(r+t),0],[Math.cos(b)*(r+t),Math.sin(b)*(r+t),0],[Math.cos(b)*(r-t),Math.sin(b)*(r-t),0]],color);}
}
function landmarkMesh(kind){
 const g=form(),m='#849ca9',dark='#3d5263',glow='#81e9ff',amber='#ffb86b';
 if(kind==='station'){
  ring(g,31,2,m);ring(g,28,.6,dark);ring(g,33,.6,glow);ring(g,23,1.3,dark);box(g,0,0,0,11,11,34,m);
  for(let i=0;i<12;i++){const a=i*TAU/12,c=Math.cos(a),s=Math.sin(a);box(g,c*30,s*30,0,5,5,6,m);box(g,c*30,s*30,-3.2,3,1,.2,glow);face(g,[[c*7-s*.8,s*7+c*.8,0],[c*30-s*.8,s*30+c*.8,0],[c*30+s*.8,s*30-c*.8,0],[c*7+s*.8,s*7-c*.8,0]],dark);}
 }else if(kind==='gateway'){
  ring(g,57,3.5,m,56);ring(g,50,.65,glow,56);ring(g,59,.6,dark,56);
  for(let i=0;i<12;i++){const a=i*TAU/12,c=Math.cos(a),s=Math.sin(a);box(g,c*57,s*57,0,7,7,10,dark);box(g,c*61,s*61,-5,3,3,.2,amber);}
 }else{
  const r=kind==='relay'?13:7;ring(g,r,1,m);ring(g,r*.8,.5,glow);box(g,0,0,0,r*.7,r*3,r*.7,dark);box(g,0,r*1.6,0,r*.35,r*.35,r*.35,glow);
  if(kind==='relay'){box(g,-16,0,0,20,2.1,7,m);box(g,16,0,0,20,2.1,7,m);}
 }return g;
}
const LANDMARKS=[
 [{kind:'station',pos:V(-160,50,-460),radius:39}],
 [{kind:'beacon',pos:V(130,35,-410),radius:12},{kind:'relay',pos:V(-180,75,-500),radius:25}],
 [{kind:'gateway',pos:V(0,20,-900),radius:67}]
].map(a=>a.map(l=>({...l,g:landmarkMesh(l.kind)})));

const PLANETS=[
 [{pos:V(4775,1850,-14250),r:610,kind:'gas',ring:true},{pos:V(-5375,1450,-12250),r:390,kind:'moon'}],
 [{pos:V(2825,-1225,-8250),r:1100,kind:'gas',ring:true},{pos:V(-5000,3750,-13750),r:620,kind:'red'}],
 [{pos:V(3625,-3125,-10250),r:1460,kind:'red'},{pos:V(-4750,1875,-11250),r:590,kind:'moon'}]
];
function makePlanet(kind,doc){
 const c=doc.createElement('canvas');c.width=c.height=320;const ctx=c.getContext('2d'),im=ctx.createImageData(c.width,c.height),rand=seed(94+kind.charCodeAt(0));const color=kind==='gas'?[175,155,125]:kind==='red'?[160,84,54]:[115,126,140];
 for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){
  const x=(i-159.5)/157,y=(j-159.5)/157,r=x*x+y*y;if(r>1)continue;const z=Math.sqrt(1-r),u=Math.atan2(x,z),v=Math.asin(y);
  let f=Math.sin(u*7+Math.sin(v*11)*1.7)*Math.cos(v*6)+.4*Math.cos(u*17-v*13)+.18*Math.sin(u*39+v*41),n=(rand()-.5)*5;
  if(kind==='gas')f=Math.sin(v*35+.22*Math.sin(u*7))*.8+Math.sin(v*89+Math.sin(u*12)*.4)*.25+f*.42;
  if(kind==='red')f+=Math.pow(Math.max(0,Math.sin(u*23+Math.sin(v*11)*3)*Math.cos(v*16)),4)*.34;
  const brightness=.14+.99*Math.max(0,-x*.6-y*.5+z*.62),limb=Math.pow(1-z,3.5)*.18,k=(j*320+i)*4;
  const tint=kind==='gas'?[220,182,132]:kind==='red'?[239,110,59]:[125,167,220];
  for(let a=0;a<3;a++)im.data[k+a]=Math.round(clamp((color[a]+f*(kind==='gas'?27:19)+n)*brightness+tint[a]*limb,0,255));
  im.data[k+3]=clamp((1-r)*9500,0,255);
 }ctx.putImageData(im,0,0);return c;
}
function nebula(doc,sector){
 const c=doc.createElement('canvas');c.width=768;c.height=384;const ctx=c.getContext('2d'),rng=seed(133+sector*65),palette=sector===1?['94,40,167','17,108,151','111,85,177']:sector===2?['157,63,38','96,33,85','170,74,46']:['29,72,135','94,48,126','36,118,147'];
 ctx.clearRect(0,0,768,384);ctx.globalCompositeOperation='screen';
 for(let i=0;i<110;i++){
  let x=35+rng()*700,y=192+Math.sin(x*.009+sector*2)*70+(rng()-.5)*150,r=18+rng()*65,grad=ctx.createRadialGradient(x,y,0,x,y,r),col=palette[i%3];
  grad.addColorStop(0,'rgba('+col+','+(.10+rng()*.14)+')');grad.addColorStop(.33,'rgba('+col+',.06)');grad.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
 }
 ctx.globalCompositeOperation='source-over';return c;
}
function makeAsteroids(sector){
 const rand=seed(8629+sector*91),data=[],n=sector===0?0:sector===1?7:3;
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){
  const side=rand()<.5?-1:1,x=side*(350+rand()*(sector===1?950:1350)),y=(rand()-.5)*(sector===1?670:1000),z=-650-rand()*3300,s=.9+rand()**3*(sector===1?25:16);
  const scale=V(s*(.7+rand()*.7),s*(.6+rand()*.75),s*(.8+rand()*.65));const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rand()*TAU,rand()*TAU,rand()*TAU));rand();rand();rand();
  data.push({pos:V(x,y,z),q,scale,r:s*1.6});
 }return data;
}
const ROCK=(()=>{const g=form(),geo=new THREE.IcosahedronGeometry(1,1),p=geo.attributes.position;
 for(let i=0;i<p.count;i+=3){const points=[];for(let j=0;j<3;j++){const x=p.getX(i+j),y=p.getY(i+j),z=p.getZ(i+j),r=1+.09*Math.sin(x*6+y*4)*Math.cos(z*5);points.push([x*r,y*r,z*r]);}face(g,points,'#626974');}geo.dispose();return g;})();
function surfaceMesh(){
 const g=form(),R=4100,level=-248,N=22,span=3500,step=span*2/N;
 const py=(x,z)=>level-R+Math.sqrt(Math.max(0,R*R-x*x-z*z));
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const x=-span+i*step,z=-span+j*step;const xy=[[x,z],[x+step,z],[x+step,z+step],[x,z+step]];
  if(xy.some(([a,b])=>a*a+b*b>R*R*.96))continue;
  const tint=.5+.5*Math.sin(i*.71+j*.53),base=[23+7*tint,77+14*tint,107+20*tint];
  face(g,xy.map(([a,b])=>[a,py(a,b),b]),base);g.faces.at(-1).surface='water';
 }
 for(const {cx,cz,sx,sz,seed} of ELYSIUM_ISLANDS){
  const sides=40,rings=15;
  const point=(i,j)=>{
   const angle=i*TAU/sides,r=j/rings,x=Math.cos(angle)*r*sx,z=Math.sin(angle)*r*sz;
   const h=islandHeight(cx,cz,sx,sz,seed,ISLAND_RADIUS,ISLAND_LEVEL,x,z);
   return [cx+x,h.y,cz+z];
  };
  const vertices=Array.from({length:rings+1},(_,j)=>Array.from({length:sides},(_,i)=>point(i,j)));
  for(let j=0;j<rings;j++)for(let i=0;i<sides;i++){
   const next=(i+1)%sides;
   const a=vertices[j][i],b=vertices[j][next],c=vertices[j+1][next],d=vertices[j+1][i];
   const h=d[1]-py(d[0],d[2]),color=h>245?'#c0c9c9':h>110?'#868378':h>22?'#65714f':'#a4997a';
   for(const tri of j===0?[[a,c,d]]:[[a,b,c],[a,c,d]]){
    face(g,tri,color);g.faces.at(-1).surface='land';
   }
  }
 }return g;
}
function ridgeMesh(sector,story){
 const mesh=form(),step=160;
 const at=(x,z)=>[x,ridgeHeight(sector,x,z),z];
 if(sector)for(let x=-3520;x<3520;x+=step)for(let z=-5440;z<2560;z+=step){
   const a=at(x,z),b=at(x+step,z),c=at(x,z+step),d=at(x+step,z+step);
   const color=sector===1?(a[1]>20?'#abebff':a[1]>-215?'#5798bb':'#294881'):
     (a[1]<-265?'#4a3034':a[1]<-120?'#302632':'#221e2d');
   face(mesh,[a,c,b],color);face(mesh,[b,c,d],color);
 }
 for(const {x,z,base,height,radius} of [...ridgeSites(sector),...(story?tacticalSites(sector):[])]){
   const ice=sector===1;
   const pt=(i,h,k)=>[x+radius*k*Math.cos(i*TAU/6),base+h*height,z+radius*k*Math.sin(i*TAU/6)];
   for(let j=0;j<6;j++){
     face(mesh,[pt(j,0,1),pt(j+1,0,1),pt(j+1,.76,.78),pt(j,.76,.78)],ice?'#48d9ff':sector?'#734454':'#535748');
     face(mesh,[pt(j,.76,.78),pt(j+1,.76,.78),pt(j+1,1,sector===2?.72:0),pt(j,1,sector===2?.72:0)],ice?'#c6ffff':sector?'#ec7842':'#537443');
   }
 }
 return mesh;
}
const SURFACE=surfaceMesh(),IDENT=new THREE.Quaternion(),ZERO=V(),PLANET_CENTER=V(0,-4350,0);
const WATER_GLINTS=(()=>{const rnd=seed(72391),a=[];for(let i=0;i<390;i++){const x=(rnd()-.5)*5100,z=(rnd()-.5)*5100;if(x*x+z*z>4100*4100*.8)continue;if(ELYSIUM_ISLANDS.some(({cx,cz,sx,sz})=>((x-cx)/sx)**2+((z-cz)/sz)**2<.95))continue;const y=-4350+Math.sqrt(4100*4100-x*x-z*z)+4.0;a.push({p:V(x,y,z),span:12+rnd()*28,phase:rnd()*TAU});}return a;})();

export function createCompatibilityWorld(canvas){
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)throw Error('Canvas 2D graphics are unavailable.');
 const doc=canvas.ownerDocument||document,planetImages=new Map(),nebulaImages=new Map();
 const cam=new THREE.PerspectiveCamera(66,1,.16,33000),qInv=new THREE.Quaternion(),followShip=createFlightCamera(cam,true),tmp=V(),tmp2=V(),hullQ=new THREE.Quaternion(),reduced=matchMedia('(prefers-reduced-motion: reduce)'),norm=V(),light=V(),world=V();
 let width=1,height=1,halfW=.5,halfH=.5,focal=1,sector=-1,valley=null,asteroids=[],ready=false,disposed=false,haze=0,altitude=2000;const planetUp=V(),upView=V(),facePoint=V(),toView=V(),halfLight=V();
 const rand=seed(84962),stars=Array.from({length:1900},()=>{let y=rand()*2-1,a=rand()*TAU,r=Math.sqrt(1-y*y);return {dir:V(r*Math.cos(a),y,r*Math.sin(a)),size:.35+rand()**6*2,alpha:.2+rand()*.7,hue:rand()};});
 const local=(p)=>{tmp.copy(p).sub(cam.position).applyQuaternion(qInv);return {x:tmp.x,y:tmp.y,z:-tmp.z};};
 const screen=p=>{const d=local(p);if(d.z<=.22)return null;return {x:halfW+d.x*focal/d.z,y:halfH-d.y*focal/d.z,z:d.z};};
 function project(p){
  if(!p||disposed)return null;const d=local(p?.isVector3?p:Array.isArray(p)?tmp2.fromArray(p):tmp2.set(p.x||0,p.y||0,p.z||0)),front=d.z>.2,z=Math.max(.2,Math.abs(d.z));
  const x=d.x*focal/(z*halfW),y=d.y*focal/(z*halfH);
  return {x,y,front,visible:front&&Math.abs(x)<=1&&Math.abs(y)<=1,screenX:(x*.5+.5)*width,screenY:(.5-y*.5)*height,angle:Math.atan2(-y,x)*180/PI};
 }
 function resize(){
  const w=Math.max(1,canvas.clientWidth||canvas.width||640),h=Math.max(1,canvas.clientHeight||canvas.height||360),r=Math.min(1,1280/w,860/h);
  const nw=Math.round(w*r),nh=Math.round(h*r);if(canvas.width!==nw||canvas.height!==nh){canvas.width=nw;canvas.height=nh;}
  width=nw;height=nh;halfW=width*.5;halfH=height*.5;cam.aspect=width/height;focal=halfH/Math.tan(cam.fov*PI/360);cam.updateProjectionMatrix();
 }
 function glow(x,y,r,c,alpha=.65){if(r<.4||r>width*4)return;const grad=ctx.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,'rgba(255,255,255,'+alpha+')');grad.addColorStop(.13,c);grad.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);}
 function background(){
  const bg=ctx.createLinearGradient(0,0,0,height);bg.addColorStop(0,sector===2?'#130b16':'#050a18');bg.addColorStop(.5,'#030712');bg.addColorStop(1,sector===1?'#101225':'#0a1222');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
  if(!nebulaImages.has(sector))nebulaImages.set(sector,nebula(doc,sector));const cloud=nebulaImages.get(sector);
  ctx.globalCompositeOperation='screen';const dirs=[V(-.3,.0,-1),V(.85,.25,-.4),V(.1,.5,1),V(-1,.1,.1)];
  for(let i=0;i<dirs.length;i++){const d=dirs[i].normalize().applyQuaternion(qInv),z=-d.z;if(z<.12)continue;const x=halfW+d.x*focal/z,y=halfH-d.y*focal/z,w=width*1.42/Math.max(.62,z),h=w*.50;ctx.globalAlpha=.16;ctx.drawImage(cloud,x-w*.5,y-h*.5,w,h);}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  const sun=screen(world.copy(cam.position).addScaledVector(sunDirs[sector],12000));
  if(haze>.01){
   // Atmospheric sky gradient follows the camera-projected local planetary vertical and horizon.
   upView.copy(planetUp).applyQuaternion(qInv);
   const n=Math.hypot(upView.x,upView.y);
   if(n>.06){
    const ax=upView.x/n,ay=-upView.y/n,dip=Math.sqrt(Math.max(0,1-(4100/Math.max(4100,altitude+4100))**2));
    const centerShift=clamp(focal*(upView.z-dip)/n,-height*3,height*3),hx=halfW+ax*centerShift,hy=halfH+ay*centerShift;
    const grad=ctx.createLinearGradient(hx-ax*height*.20,hy-ay*height*.20,hx+ax*height*.92,hy+ay*height*.92);
    grad.addColorStop(0,'#755876');grad.addColorStop(.18,'#fac598');grad.addColorStop(.52,'#a96871');grad.addColorStop(1,'#3a4473');
    ctx.globalAlpha=haze;ctx.fillStyle=grad;ctx.fillRect(0,0,width,height);ctx.globalAlpha=1;
   }else{
    ctx.globalAlpha=haze;ctx.fillStyle=upView.z<0?'#467cac':'#789ba9';ctx.fillRect(0,0,width,height);ctx.globalAlpha=1;
   }
   if(sun){const r=Math.max(width,height)*.75,grad=ctx.createRadialGradient(sun.x,sun.y,1,sun.x,sun.y,r);grad.addColorStop(0,'rgba(255,223,149,'+(haze*.60)+')');grad.addColorStop(.18,'rgba(255,181,102,'+(haze*.34)+')');grad.addColorStop(.47,'rgba(240,169,112,'+(haze*.10)+')');grad.addColorStop(1,'rgba(230,159,114,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,width,height);}
  }
  for(const star of stars){tmp.copy(star.dir).applyQuaternion(qInv);let z=-tmp.z;if(z<.1)continue;let x=halfW+tmp.x*focal/z,y=halfH-tmp.y*focal/z;if(x<-3||x>width+3||y<-3||y>height+3)continue;
   ctx.fillStyle=star.hue>.85?'#f7d7b7':star.hue<.18?'#98c8ff':'#e5edff';const visibility=1-haze*(.98-.24*clamp(star.dir.dot(planetUp)));ctx.globalAlpha=star.alpha*visibility;ctx.fillRect(x,y,star.size,star.size);
   if(star.size>1.9){ctx.globalAlpha=star.alpha*visibility*.21;ctx.fillRect(x-2,y+.45,5,1);ctx.fillRect(x+.45,y-2,1,5);}
  }ctx.globalAlpha=1;
  if(sun&&sector===2){
   const r=focal*.089*12000/sun.z;
   glow(sun.x,sun.y,r*1.75,'rgba(255,228,184,.6)',1);
   ctx.fillStyle='#060d18';ctx.strokeStyle='#ffefd1';ctx.lineWidth=1.6;
   ctx.beginPath();ctx.arc(sun.x,sun.y,r,0,TAU);ctx.fill();ctx.stroke();
  }else if(sun){const rr=focal*.012*12000/sun.z;glow(sun.x,sun.y,rr*8,'rgba(255,174,106,.44)',.9);ctx.fillStyle='#fff5d9';ctx.beginPath();ctx.arc(sun.x,sun.y,rr,0,TAU);ctx.fill();}
 }
 function drawPlanet(p){
  const z=screen(p.pos);if(!z)return;const d=cam.position.distanceTo(p.pos),r=Math.min(Math.max(width,height)*2,p.r*focal/Math.sqrt(Math.max(1,d*d-p.r*p.r)));if(r<.5||z.x+r*2.4<-20||z.x-r*2.4>width+20||z.y+r*2.4<-20||z.y-r*2.4>height+20)return;
  if(!planetImages.has(p.kind))planetImages.set(p.kind,makePlanet(p.kind,doc));
  const lightPt=screen(world.copy(p.pos).addScaledVector(sunDirs[sector],400));let spin=lightPt?Math.atan2(lightPt.y-z.y,lightPt.x-z.x)+2.45:0;
  if(p.ring){ctx.save();ctx.translate(z.x,z.y);ctx.rotate(-.28);for(let i=0;i<16;i++){if(i===7||i===8)continue;const rr=r*(1.28+i*.056);ctx.strokeStyle='rgba(206,187,147,'+(.22+i*.023)+')';ctx.lineWidth=Math.max(1,r*.027);ctx.beginPath();ctx.ellipse(0,0,rr,rr*.32,0,0,TAU);ctx.stroke();}ctx.restore();}
  if(p.kind!=='moon'){const atm=ctx.createRadialGradient(z.x,z.y,r*.94,z.x,z.y,r*1.10);atm.addColorStop(0,'rgba(96,167,230,0)');atm.addColorStop(.34,p.kind==='red'?'rgba(255,130,69,.10)':'rgba(122,162,240,.10)');atm.addColorStop(1,'rgba(71,119,255,0)');ctx.fillStyle=atm;ctx.fillRect(z.x-r*1.1,z.y-r*1.1,r*2.2,r*2.2);}
  ctx.save();ctx.translate(z.x,z.y);ctx.rotate(spin);ctx.drawImage(planetImages.get(p.kind),-r,-r,r*2,r*2);ctx.restore();
  if(p.ring){ctx.save();ctx.translate(z.x,z.y);ctx.rotate(-.28);for(let i=0;i<16;i++){if(i===7||i===8)continue;const rr=r*(1.28+i*.056);ctx.strokeStyle='rgba(222,198,155,'+(.23+i*.025)+')';ctx.lineWidth=Math.max(1,r*.027);ctx.beginPath();ctx.ellipse(0,0,rr,rr*.32,0,0,PI);ctx.stroke();}ctx.restore();}
 }
 function clipPoly(verts){
  const out=[];let a=verts.at(-1),inside=a.z>.28;
  for(const b of verts){const ok=b.z>.28;if(inside!==ok){const t=(.28-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:.28});}if(ok)out.push(b);a=b;inside=ok;}return out;
 }
 function drawMesh(g,pos,quat=IDENT,scale=null,lightFactor=1,stroke=false){
  const verts=g.vertices.map(p=>{world.copy(p);if(scale)world.multiply(scale);world.applyQuaternion(quat).add(pos);return local(world);});
  const faces=[];
  for(const f of g.faces){
   let poly=f.ids.map(i=>verts[i]);if(poly.every(p=>p.z<=.28))continue;
   if(poly.some(p=>p.z<.28))poly=clipPoly(poly);if(poly.length<3)continue;
   const points=poly.map(p=>({x:halfW+p.x*focal/p.z,y:halfH-p.y*focal/p.z}));
   if(points.every(p=>p.x<-2)||points.every(p=>p.x>width+2)||points.every(p=>p.y<-2)||points.every(p=>p.y>height+2))continue;
   const depth=poly.reduce((total,p)=>total+p.z,0)/poly.length;norm.copy(f.normal).applyQuaternion(quat);
   let lum=clamp((.47+.53*Math.abs(norm.dot(light)))*lightFactor,.22,1.3),color=cssColor(f.color,lum);
   if(f.surface){
    facePoint.set(0,0,0);for(const i of f.ids)facePoint.add(g.vertices[i]);facePoint.multiplyScalar(1/f.ids.length).add(pos);
    const dist=cam.position.distanceTo(facePoint),air=clamp(1-Math.exp(-dist*.00049))*.61;
    toView.copy(cam.position).sub(facePoint).normalize();
    if(f.surface==='water'){
     norm.copy(facePoint).sub(PLANET_CENTER).normalize();halfLight.copy(toView).add(light).normalize();
     const fres=Math.pow(1-clamp(norm.dot(toView)),3.1),spec=Math.pow(Math.max(0,norm.dot(halfLight)),23),sunlight=.70+.30*Math.max(0,norm.dot(light));
     const base=[f.color[0]*sunlight+fres*45+spec*155,f.color[1]*sunlight+fres*57+spec*115,f.color[2]*sunlight+fres*70+spec*67];
     color=cssColor(base.map((v,i)=>v*(1-air)+[93,151,177][i]*air),1);
    }else{
     lum=.60+.56*Math.abs(norm.dot(light));const base=f.color.map(v=>v*lum);color=cssColor(base.map((v,i)=>v*(1-air)+[104,157,179][i]*air),1);
    }
   }
   faces.push({points,depth,color});
  }
  faces.sort((a,b)=>b.depth-a.depth);ctx.lineJoin='round';
  for(const f of faces){ctx.fillStyle=f.color;ctx.beginPath();ctx.moveTo(f.points[0].x,f.points[0].y);for(let j=1;j<f.points.length;j++)ctx.lineTo(f.points[j].x,f.points[j].y);ctx.closePath();ctx.fill();if(stroke){ctx.strokeStyle='rgba(6,15,25,.28)';ctx.lineWidth=.55;ctx.stroke();}}
 }
 function drawWaterGlints(time){
  if(altitude<0||altitude>1200)return;
  const fade=1-clamp((altitude-280)/900);
  ctx.lineCap='round';
  for(const item of WATER_GLINTS){
   const a=screen(item.p);if(!a||a.x<-20||a.x>width+20||a.y<-20||a.y>height+20)continue;
   const dist=cam.position.distanceTo(item.p);if(dist<100||dist>3100)continue;
   toView.copy(cam.position).sub(item.p).normalize();norm.copy(item.p).sub(PLANET_CENTER).normalize();halfLight.copy(toView).add(light).normalize();
   const sunSpec=Math.pow(Math.max(0,norm.dot(halfLight)),15),twinkle=.35+.65*Math.pow(.5+.5*Math.sin(time*1.4+item.phase),1.7);
   const len=item.span*(.4+.60*twinkle);const b=screen(world.copy(item.p).add(V(len,0,6)));
   if(!b||Math.hypot(b.x-a.x,b.y-a.y)<.5)continue;
   ctx.globalAlpha=(.10+.37*sunSpec)*twinkle*fade;ctx.strokeStyle=sunSpec>.16?'#fbd69e':'#b0e2eb';ctx.lineWidth=Math.max(.6,Math.min(1.6,850/dist));ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
  }ctx.globalAlpha=1;
 }
 function drawEngines(g,pos,q,power,team){
  if(power<.02)return;
  // Draw before the hull and only when the nozzle faces the camera.
  const aft=V(0,0,1).applyQuaternion(q),toward=cam.position.clone().sub(pos).normalize();
  if(aft.dot(toward)<.35)return;
  const opacity=clamp(power*.4,0,.5);
  const plume=team==='player'?(power>1?'186,255,64':'255,153,64'):'167,211,221';
  for(const e of g.engines){const a=V().copy(e.pos).applyQuaternion(q).add(pos),b=V().copy(e.pos).add(V(0,0,.65+power*1.4).multiplyScalar(g.scale)).applyQuaternion(q).add(pos);const p=screen(a),to=screen(b);if(!p||!to)continue;
   const r=Math.max(.7,e.r*focal/p.z);
   const grad=ctx.createLinearGradient(p.x,p.y,to.x,to.y);grad.addColorStop(0,'rgba('+plume+','+opacity+')');grad.addColorStop(.45,'rgba('+plume+','+opacity*.35+')');grad.addColorStop(1,'rgba('+plume+',0)');ctx.strokeStyle=grad;ctx.lineCap='round';ctx.lineWidth=Math.max(.7,r*.45);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(to.x,to.y);ctx.stroke();
  }
 }
 function drawRing(center,radius,horizontal,color){
  ctx.save();ctx.beginPath();let connected=false;
  for(let i=0;i<=48;i++){
   const a=TAU*i/48,b=radius*Math.sin(a);
   const point=screen(world.set(radius*Math.cos(a),horizontal?0:b,horizontal?b:0).add(center));
   if(point){
    if(connected)ctx.lineTo(point.x,point.y);else ctx.moveTo(point.x,point.y);
   }
   connected=!!point;
  }
  if(horizontal){ctx.fillStyle='#413d59';ctx.fill();}
  ctx.strokeStyle=color;ctx.lineWidth=clamp(4*focal/Math.max(1,cam.position.distanceTo(center)),2,20);ctx.stroke();ctx.restore();
 }
 function drawShot(shot){
  const p=screen(shot.pos),b=screen(shot.prev||shot.pos);
  if(!p||!b)return;
  const col=shot.color||TEAM[shot.team]||TEAM.player;
  const bolt=shot.kind==='plasma'||shot.kind==='bolt';
  ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(b.x,b.y);
  ctx.strokeStyle=col+'64';ctx.lineWidth=shot.kind==='plasma'?7:4;ctx.stroke();
  if(bolt){
   const tail=ctx.createLinearGradient(p.x,p.y,b.x,b.y);
   tail.addColorStop(0,'#fffde8');tail.addColorStop(.35,col);tail.addColorStop(1,col+'00');
   ctx.strokeStyle=tail;
   glow(p.x,p.y,shot.kind==='plasma'?8:6,col+'ac');
  }else ctx.strokeStyle=col;
  ctx.lineWidth=shot.kind==='missile'?5:shot.kind==='plasma'?3:1.5;ctx.stroke();
 }
 function drawEffect(e){
  const p=screen(e.pos);
  if(!p)return;
  const t=clamp(1-e.life/Math.max(.01,e.maxLife));
  const r=Math.min(width*.6,Math.max(2,(e.size||3)*(1+3*t)*focal/p.z));
  const burst=e.kind==='explosion';
  const color=burst?'#ffa25e':e.kind==='shield'||e.kind==='scan'||e.kind==='warp'?'#64e8ff':TEAM[e.team]||TEAM.enemy;
  ctx.save();
  ctx.globalAlpha=(1-t)*.82;
  glow(p.x,p.y,r,color+'99',.95);
  if(burst){
   for(let i=0;i<6;i++){
    const a=i*2.4,spread=r*.62*t;
    glow(p.x+Math.cos(a)*spread,p.y+Math.sin(a)*spread,r*(1-t),i%2?'#ff490caa':'#ffcf58cc',.76);
   }
   if(t<.48){
    ctx.globalAlpha=.7*(1-t/.48)**2;
    ctx.beginPath();ctx.arc(p.x,p.y,r*(1+2*t),0,TAU);
    ctx.lineWidth=1.4;ctx.strokeStyle='#ffbf71';ctx.stroke();
   }
   ctx.globalAlpha=(1-t)*.88;ctx.fillStyle='#ffcd93';
   for(let i=0;i<8;i++){
    const a=i*2.4,dist=r*(.42+t*(1+i*.18));
    ctx.fillRect(p.x+Math.cos(a)*dist,p.y+Math.sin(a)*dist,Math.max(1,2*(1-t)),1.5);
   }
  }
  ctx.restore();
 }
 function render(state,dt=1/60,view='chase',zoom=1){
  if(disposed||!state?.pos||!state.q)return null;
  const mode=typeof view==='string'?view:view?.mode||'chase',s=clamp(Math.floor(Number(state.sector)||0),0,2);
  dt=clamp(dt,0,.09);if(s!==sector){sector=s;valley=(sector||state.mode==='story')?ridgeMesh(sector,state.mode==='story'):null;asteroids=makeAsteroids(sector);ready=false;}
  const spec=getShipSpec(state.shipId),size=clamp(spec.size,8,118),dist=Math.max(26,size*2.08),elev=Math.max(8.2,size*.49);
  cam.aspect=(canvas.clientWidth||1)/(canvas.clientHeight||1);
  const camTarget=followShip(state,mode,size,dist,elev,dt,!ready,zoom);ready=true;
  if(sector===0)clearElysiumSurface(cam.position);
  hullAttitude(state,hullQ,reduced.matches);cam.lookAt(camTarget);cam.updateMatrixWorld(true);qInv.copy(cam.quaternion).invert();resize();light.copy(sunDirs[sector]);altitude=cam.position.distanceTo(PLANET_CENTER)-4100;planetUp.copy(cam.position).sub(PLANET_CENTER).normalize();haze=sector===0?.91*(1-clamp((altitude-190)/1080))**1.4:0;background();
  [...PLANETS[sector]].sort((a,b)=>b.pos.distanceToSquared(cam.position)-a.pos.distanceToSquared(cam.position)).forEach(drawPlanet);
  if(valley)drawMesh(valley,ZERO,IDENT,null,1.18);
  if(sector===0&&altitude<1700){
   // Water/terrain is a genuine curved world mesh. It moves and banks with the camera.
   drawMesh(SURFACE,ZERO,IDENT,null,.90);drawWaterGlints(Number(state.time)||0);
  }
  const objects=[];
  if(state.plates?.length){
    const dock=form();
    for(const {pos,half,finish} of state.plates){
      box(dock,pos.x,pos.y,pos.z,half.x*2,half.y*2,half.z*2,finish==='dock'?'#515776':'#c66f34');
      if(finish==='deck')box(dock,0,pos.y+9,pos.z,24,1,half.z*2,'#ffb034');
    }
    drawMesh(dock,ZERO,IDENT,null,1,true);
  }
  for(const body of state.bodies)if(body.kind==='yard'){
   const p=screen(body.pos);
   if(p)objects.push({type:'gantry',p,r:body.radius*focal/p.z});
  }

  if(state.guide?.waypoint){
   const p=screen(state.guide.pos);
   if(p)objects.push({type:'landmark',p,l:{pos:state.guide.pos,g:LANDMARKS[1][1].g}});
  }
  if(state.mode==='story'&&state.missionIndex===3){
   for(let i=0;i<24;i++){
    const a=i*2.4;
    const p=screen(V(130+Math.cos(a)*154,35+Math.sin(a)*150,-585-36*Math.cos(11*a)));
    if(!p)continue;
    const r=Math.min(35,6*focal/p.z);
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);
    ctx.fillStyle=i%4?'#556679':'#9e6247';ctx.fillRect(-r,-r*.24,2*r,r*.48);ctx.restore();
   }
  }
  for(const rock of asteroids){const p=screen(rock.pos);if(!p)continue;const r=rock.r*focal/p.z;if(r<1.1||p.x+r<-5||p.x-r>width+5||p.y+r<-5||p.y-r>height+5)continue;objects.push({type:'rock',p,rock});}
  for(const l of LANDMARKS[sector]){const p=screen(l.pos);if(p){const r=l.radius*focal/p.z;if(p.x+r>=0&&p.x-r<=width&&p.y+r>=0&&p.y-r<=height)objects.push({type:'landmark',p,l});}}
  for(const e of state.entities||[]){if(!e?.pos||!e.q||e.dead||e.hull<=0||e.id==='player')continue;const p=screen(e.pos);if(!p)continue;const r=getShipSpec(e.shipId).size*focal/p.z;if(r<.7||p.x+r<0||p.x-r>width||p.y+r<0||p.y-r>height)continue;objects.push({type:'ship',p,e,r});}
  objects.sort((a,b)=>b.p.z-a.p.z);
  for(const o of objects.slice(-170)){
   if(o.type==='gantry'){
    const {x,y}=o.p,r=o.r;
    const [wall,light]=paint[state.missionIndex].map(c=>'#'+c.toString(16).padStart(6,'0'));
    ctx.fillStyle=wall;ctx.fillRect(x-r*.86,y-r*.94,r*1.72,r*1.88);
    ctx.fillStyle='#252d42';ctx.fillRect(x-r*.72,y-r*.55,r*1.44,r*1.1);
    ctx.fillStyle=light;ctx.fillRect(x-r*.52,y-r*.72,r*1.04,r*.09);
   }else if(o.type==='rock')drawMesh(ROCK,o.rock.pos,o.rock.q,o.rock.scale,.85,true);
   else if(o.type==='landmark'){const q=o.l.kind==='gateway'?IDENT:new THREE.Quaternion().setFromEuler(new THREE.Euler(.12,.18,.1+(Number(state.time)||0)*.008));drawMesh(o.l.g,o.l.pos,q,null,1,true);}
   else if(o.e.role==='torpedo'||o.e.role==='generator'){
    const {p,r,e}=o;
    const radius=Math.max(2,Math.min(360,e.radius*focal/p.z));
    glow(p.x,p.y,radius*1.6,'#ff7157');
    ctx.strokeStyle='#ffbfa4';ctx.lineWidth=2;ctx.beginPath();
    ctx.arc(p.x,p.y,radius*.66,0,TAU);ctx.stroke();
   }
   else{const {e,p,r}=o,g=r<70?simplifiedShip(e.shipId):shipMesh(e.shipId);if(r<3){ctx.fillStyle=TEAM[e.team]||TEAM.ally;ctx.fillRect(p.x-1,p.y-1,2,2);}else{drawEngines(g,e.pos,e.q,.55,e.team);drawMesh(g,e.pos,e.q,null,1,true);}}
  }
  for(const pickup of state.powerups||[]){const p=screen(pickup.pos?.isVector3?pickup.pos:tmp2.fromArray(pickup.pos));if(!p)continue;const r=clamp(5*focal/p.z,3,26);ctx.save();ctx.translate(p.x,p.y);ctx.rotate((Number(state.time)||0)*.8);ctx.strokeStyle=CELLS[pickup.kind].color;ctx.lineWidth=2;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=6;ctx.strokeRect(-r,-r,r*2,r*2);ctx.rotate(Math.PI/4);ctx.fillStyle=ctx.strokeStyle;ctx.fillRect(-r*.42,-r*.42,r*.84,r*.84);ctx.restore();}
  for(const shot of traces(state).slice(0,720))drawShot(shot);
  for(const effect of (state.effects||[]).slice(0,90))drawEffect(effect);
  if(mode!=='cockpit'&&cam.position.distanceTo(state.pos)>size*.67){const g=shipMesh(state.shipId,state.pilot?.paint);drawEngines(g,state.pos,hullQ,(state.throttle||0)*(.6+.7*(state.spool??Number(state.boosting))),'player');drawMesh(g,state.pos,hullQ,null,1.09,true);}

  return state.target?project(state.target):null;
 }
 return {render,project,dispose(){disposed=true;planetImages.clear();nebulaImages.clear();},camera:cam,compatibility:true};
}
