// Shared deterministic terrain sampling for visible islands and flight collision.
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const ELYSIUM_ISLANDS=Object.freeze([
  Object.freeze({cx:-480,cz:-600,sx:400,sz:600,seed:79}),
  Object.freeze({cx:520,cz:-850,sx:410,sz:640,seed:859}),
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
 const elev=envelope*(25+crest*saddle*(210+120*f)+92*tributary**4+35*f);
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
