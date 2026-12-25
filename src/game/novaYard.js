import {Vector3} from 'three';

// A frame is assembled from modular, bevelled press housings. Its broad
// spherical sections are also cover for both teams and the camera.
const routes=[
  [[0,4,-345,108],[-30,-79,-716,105],[-855,5,-720,136],[-160,50,-905,124]],
  [[-65,-75,-1480,154]],
  [[0,25,-890,140],[0,-15,-1700,152]],
  [[130,38,-780,165]],
  [[0,12,-184,118],[0,55,-1120,160],[0,0,-1990,135]],
  [[0,90,-1300,220]],
  [[0,24,-2180,180],[0,22,-2670,136],[0,22,-2950,125]],
  [[0,20,-460,180]]
];
export function yardBodies(chapter){
  const out=[];
  for(const [x,y,z,width] of routes[chapter]||[]){
    const r=width/4;
    const add=(i,j,side)=>out.push({kind:'yard',pos:new Vector3(x+i*r,y+j*r,z),radius:r,side});
    for(const side of [-1,1]){
      for(let j=-4;j<=4;j+=2)add(side*4,j,side);
    }
    for(let i=-2;i<=2;i+=2)add(i,4,0);
  }
  return out;
}

export const paint=[
  [0x975534,0xfac581],[0x168d88,0x86ffea],[0x4b7ec0,0x8efbff],[0x854852,0xff8877],
  [0xd53528,0xff9b40],[0x47679e,0x64eeff],[0x932c38,0xff483b],[0x9552be,0xffca73]
];

// Deck, furnace and cranes share the same dimensions in both renderers.
// Hull clearance expands each slab by the pilot radius (square corners).
export function dockPlates(chapter){
  if(chapter!==0&&chapter!==4)return [];
  const parts=[];
  const put=(x,y,z,w,h,d,finish)=>parts.push({pos:new Vector3(x,y,z),half:new Vector3(w/2,h/2,d/2),finish});
  put(0,-72,-45,278,18,450,'deck');
  for(const side of [-1,1]){
    for(let i=0;i<5;i++){
      const h=64+((i*43+side*13+97)%90);
      put(side*134,h/2-63,132-i*88,54,h,78,'dock');
    }
    put(side*94,26,-81,12,178,14,'crane');
  }
  put(0,110,-81,196,12,16,'crane');
  put(58,79,-81,29,52,17,'load');
  if(chapter===0)put(-160,wreckHeight(0),-776,280,36,52,'wreck');
  return parts;
}

const axes=['x','y','z'];
export function slabHit(plate,from,to,r,normal){
  let enter=0,leave=1,side,sign=0,depth=Infinity;
  for(const a of axes){
    const q=from[a]-plate.pos[a],extent=plate.half[a]+r,d=to[a]-from[a];
    if(Math.abs(d)<1e-9){if(Math.abs(q)>extent)return Infinity}
    else{
      const t=(-Math.sign(d)*extent-q)/d;
      if(t>enter){enter=t;side=a;sign=-Math.sign(d)}
      leave=Math.min(leave,(Math.sign(d)*extent-q)/d);
      if(enter>leave)return Infinity;
    }
    if(enter===0&&extent-Math.abs(q)<depth){
      depth=extent-Math.abs(q);side=a;sign=q<0?-1:1;
    }
  }
  if(normal){normal.set(0,0,0);normal[side]=sign}
  return enter;
}

export const wreckHeight=seconds=>240-110*(1-Math.exp(-seconds*.37))-seconds*.78;
