// Shared deterministic terrain sampling for visible islands and flight collision.
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const ELYSIUM_ISLANDS=Object.freeze([
  Object.freeze({cx:-480,cz:-600,sx:400,sz:600,seed:79}),
  Object.freeze({cx:520,cz:-850,sx:410,sz:640,seed:859}),
  Object.freeze({cx:1000,cz:370,sx:640,sz:570,seed:90}),
  Object.freeze({cx:-370,cz:920,sx:710,sz:490,seed:31}),
  Object.freeze({cx:-610,cz:-1790,sx:660,sz:525,seed:23}),
  Object.freeze({cx:825,cz:-1880,sx:650,sz:440,seed:72}),
  Object.freeze({cx:-1570,cz:-760,sx:410,sz:570,seed:16}),
  Object.freeze({cx:1640,cz:-590,sx:420,sz:545,seed:44}),
  Object.freeze({cx:-980,cz:-160,sx:250,sz:350,seed:13}),
]);
export const ISLAND_RADIUS=4100,ISLAND_LEVEL=-247;
export function hash(x,y,seed){let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(seed,1597334677);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
function noise(u,v,f,seed){
 const x=u*f,y=v*f,ix=Math.floor(x),iy=Math.floor(y),a=x-ix,b=y-iy;
 const w=((ix%f)+f)%f,w1=(w+1)%f;
 return mix(mix(hash(w,iy,seed),hash(w1,iy,seed),a*a*(3-2*a)),mix(hash(w,iy+1,seed),hash(w1,iy+1,seed),a*a*(3-2*a)),b*b*(3-2*b));
}
export function fbm(u,v,seed,f=3,oct=5){let s=0,a=.55,n=0;for(let i=0;i<oct;i++){s+=a*noise(u,v,f,seed+i*101);n+=a;f*=2;a*=.5;}return s/n;}
/** Local x/z to world-space island surface. Terrain mesh and collision use this exact sample. */
export function islandHeight(cx,cz,sx,sz,seed,R,level,x,z){
 const nx=x/sx,nz=z/sz,u=nx*.5+.5,v=nz*.5+.5;
 const f=fbm(u,v,seed,4,5);
 // An offset spine with branching ribs breaks up the silhouette along each coast.
 const bend=.20*Math.sin(nz*4+seed)+.30*(fbm(u,v,seed+11,2,3)-.5);
 const crest=Math.exp(-((nx-bend)**2)*10);
 const saddle=.76+.24*Math.cos(nz*8+seed*.16);
 const tributary=1-Math.abs(2*fbm(u+f*.18,v,seed+39,7,4)-1);
 const coast=clamp((1-Math.hypot(nx,nz))*(1.6+.8*f));
 const envelope=coast*coast*(3-2*coast);
 // Keep the two starting ridges low enough to cross on the training route.
 const relief=sx>600||cx*cx+cz*cz>1150*1150?1.72:1;
 const elev=relief*envelope*(25+crest*saddle*(210+120*f)+92*tributary**4+35*f);
 const wx=x+cx,wz=z+cz,t=-R+Math.sqrt(Math.max(0,R*R-wx*wx-wz*wz));
 return {y:level+t-14+elev,elev,f};
}
/** Highest exposed Elysium island surface at world x/z, or null over open water. */
export function islandSurfaceAt(x,z){
 let surface=null;
 for(const island of ELYSIUM_ISLANDS){
  const lx=x-island.cx,lz=z-island.cz;
  if((lx/island.sx)**2+(lz/island.sz)**2>1)continue;
  const sample=islandHeight(island.cx,island.cz,island.sx,island.sz,island.seed,ISLAND_RADIUS,ISLAND_LEVEL,lx,lz);
  if(sample.elev<=11)continue; // shoreline is below the ocean mesh
  if(!surface||sample.y>surface.y)surface={y:sample.y,island};
 }
 return surface;
}

// The camera can trail a banking ship into a hillside even while its hull is clear.
export function clearElysiumSurface(position) {
  if (position.y < -4350) return;
  const horizontal = position.x ** 2 + position.z ** 2;
  const seaRadius = ISLAND_RADIUS + 3;
  if (horizontal >= seaRadius ** 2) return;
  const water = -4350 + Math.sqrt(seaRadius ** 2 - horizontal);
  const land = islandSurfaceAt(position.x, position.z);
  position.y = Math.max(position.y, water + 5, land ? land.y + 5 : -Infinity);
}

// A 40 unit grid forms each canyon. Use the same two triangles per cell
// for WebGL, the flight floor and camera clearance, even at sector edges.
export const GRID = 40, EXTENT = 5520;
const CELLS=EXTENT*2/GRID;
const fields=new Map();
function buildRidges(sector){
 const data=new Float32Array((CELLS+1)**2);
 for(let j=0;j<=CELLS;j++)for(let i=0;i<=CELLS;i++){
   const x=i*GRID-EXTENT,z=j*GRID-EXTENT;
   const u=x/3800,v=z/3800;
   const f=fbm(u,v,sector*41,6,5);
   const cut=Math.abs(Math.sin(z*.003+x*.006+f*3.1));
   const bend=125*Math.sin(z*.0037)+72*Math.sin(z*.008);
   const edge=clamp((Math.abs(x-bend)-285-f*105)/535);
   const ridge=(1-cut)*.46+f*.73;
   // Two cross-valleys leave room to reach the siege generators and their guards.
   const pass=sector===2?clamp((Math.abs(z+1700)-420)/490):1;
   const slope=edge*edge*(3-2*edge)*pass*pass*(3-2*pass);
   const basin=sector===1?-312+f*76:-330+f*85;
   const crest=sector===1?ridge*760:ridge*622+58*(fbm(u,v,57,36,3)-.5);
   data[i+j*(CELLS+1)]=basin+slope*crest-0.000027*(x*x+z*z);
 }
 return data;
}
export function ridgeHeight(sector,x,z){
 if(!fields.has(sector))fields.set(sector,buildRidges(sector));
 const data=fields.get(sector),stride=CELLS+1;
 const a=clamp((x+EXTENT)/GRID,0,CELLS),b=clamp((z+EXTENT)/GRID,0,CELLS);
 const i=Math.min(CELLS-1,Math.floor(a)),j=Math.min(CELLS-1,Math.floor(b));
 const u=a-i,v=b-j,k=i+stride*j;
 return u+v<=1 ? data[k]*(1-u-v)+data[k+1]*u+data[k+stride]*v :
   data[k+stride+1]*(u+v-1)+data[k+1]*(1-v)+data[k+stride]*(1-u);
}

// The ice needles and refinery stacks share placement and dimensions with
// the hull, projectile and camera collision envelopes in the simulator.
const sites = new Map();
export function ridgeSites(sector){
 if(!sector)return [];
 if(sites.has(sector))return sites.get(sector);
 const placements=[];
 for(let i=0;i<21;i++){
   const side=i%2?-1:1;
   const z=400-i*285;
   if(sector===2&&Math.abs(z+1700)<530)continue;
   const x=side*(535+hash(i,sector,126)*225);
   const base=ridgeHeight(sector,x,z)-58;
   const height=206+hash(i,sector,9)*156;
   const radius=36+hash(i,sector,12)*19;
   placements.push({x,z,base,height,radius});
   if(sector===1){
     const dx=x+side*radius*1.45;
     placements.push({x:dx,z:z+44,base:ridgeHeight(sector,dx,z+44)-35,height:height*.67,radius:radius*.56});
   }
 }
 sites.set(sector,placements);
 return placements;
}
