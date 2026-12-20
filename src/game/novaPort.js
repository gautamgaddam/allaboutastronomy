// The port is painted only on resize. The ship and mooring deck render above it.
export function paintPort(canvas) {
  const height = Math.min(440, Math.round(canvas.clientHeight * .85));
  if (!height || !canvas.clientWidth) return;
  const width = Math.round(height * canvas.clientWidth / canvas.clientHeight);
  canvas.width = width;
  canvas.height = height;
  const c = canvas.getContext('2d');
  const mobile = canvas.clientWidth <= 760;
  const horizon = Math.round(height * (mobile ? .55 : .44));
  let seed = 42;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function rect(x,y,w,h,color) {
    c.fillStyle=color;
    c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  function line(x,y,X,Y,color,size=1) {
    const n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))||1;
    for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,size,size,color);
  }
  const sky=c.createLinearGradient(0,0,0,horizon);
  for(const [at,color] of [[0,'#0d1327'],[.34,'#263253'],[.60,'#8c455b'],[.82,'#ed6441'],[1,'#ffc777']])sky.addColorStop(at,color);
  rect(0,0,width,height,sky);
  for(let i=0;i<width;i++){
    const x=rand()*width,y=rand()*horizon*.8;
    rect(x,y,1,1,rand()<.68?'#fff8e299':'#fc9b7266');
    if(i%52===0){
      rect(x-2,y,5,1,'#ffd4a444');rect(x,y-2,1,5,'#ffd4a477');rect(x,y,1,1,'white');
    }
  }

  // Copper gas giant. Horizontal strata, a dark crescent and two broken rings.
  const r=Math.floor(Math.min(width*.145,horizon*.365)),cx=width*(mobile?.66:.713),cy=horizon*.55;
  const halo=c.createRadialGradient(cx,cy,r*.9,cx,cy,r*1.7);
  halo.addColorStop(0,'#ff9c6f99');halo.addColorStop(1,'#ee584000');
  rect(0,0,width,height,halo);
  function rings(front){
    for(let track=0;track<4;track++){
      const length=(1.67+track*.075)*r;
      for(let i=0;i<length*4;i++){
        const t=(i/(length*4)+(front?0:1))*Math.PI;
        if(track===3&&Math.cos(32*t)<-.25)continue;
        const x=length*Math.cos(t),y=length*.13*Math.sin(t);
        rect(cx+x*.95+y*.32,cy-x*.32+y*.95,1,track===1?3:1,
          front?['#643047','#ce6956','#ffd18b','#ff9a68'][track]:'#ffa766');
      }
    }
  }
  rings(false);
  const rock=['#271e39','#452039','#74233b','#a83535','#d84b34','#fa7133','#ffa340','#ffdd83'];
  for(let j=-r;j<=r;j++){
    const span=Math.floor(Math.sqrt(r*r-j*j)),band=rand()*.28;
    for(let i=-span;i<=span;i++){
      const x=i/r,y=j/r,z=Math.sqrt(Math.max(0,1-x*x-y*y));
      const strata=Math.sin((y+.09*z+.17*x)*37)*.08+band;
      const light=-x*.78-y*.46+z*.16+strata+((i+j)&1)*.04;
      const edge=Math.abs(i)===span||j===-r;
      rect(cx+i,cy+j,1,1,edge?'#ffb268':rock[Math.max(0,Math.min(7,Math.floor(light*6)))]);
    }
  }
  rings(true);
  for(let i=0;i<130;i++){
    const y=horizon*(.62+rand()*.4),x=width*rand();
    rect(x,y,rand()*width*.11,1+rand()*2,i%3?'#ffc68a44':'#8a334955');
  }
  // Tiered smelters and distant heat vents.
  for(let layer=0;layer<3;layer++){
    const base=horizon+layer*height*.075;
    const shade=['#ab4442','#632d40','#251c32'][layer];
    for(let x=0;x<width;){
      const w=5+Math.floor(rand()*17),h=5+rand()*height*.075;
      rect(x,base-h,w,height,shade);
      rect(x,base-h,2,h,'#ff8a4844');
      if(rand()<.45){
        rect(x+3,base-h-8,3,8,shade);
        rect(x+3,base-h-9,3,1,'#ffbb57');
      }
      for(let j=3;j<h;j+=4)if(rand()>.5)rect(x+3,base-h+j,w-4,1,'#ff9949aa');
      x+=w+Math.floor(rand()*2);
    }
  }
  function crane(x,top,d) {
    const iron='#181528',steel='#522c39',fire='#ff9535';
    c.save();c.translate(Math.round(x),Math.round(top));c.scale(d,1);
    const reach=Math.floor(height*.21);
    rect(-7,0,15,height,iron);
    for(let j=6;j<height*.5;j+=9)line(-5,j,5,j+8,steel,2);
    rect(-13,0,reach+13,2,iron);rect(-13,7,reach+13,3,iron);
    for(let j=-12;j<reach-6;j+=6)line(j,1,j+6,7,iron);
    rect(-9,-20,3,21,iron);rect(-9,-21,3,1,fire);
    line(-8,-19,reach-6,0,iron);
    rect(-10,10,23,9,iron);rect(1,12,9,3,fire);
    rect(reach-10,10,1,19,iron);rect(reach-5,10,1,19,iron);
    rect(reach-14,28,14,11,iron);rect(reach-13,29,12,7,steel);
    c.restore();
  }
  crane(width*.965,horizon*.44,-1);
  crane(width*(mobile?.075:.425),horizon*.68,1);
  const deck=horizon+.085*height;
  rect(0,deck,width,height,'#181829');
  rect(0,deck,width,2,'#ff743a');
  for(let i=-12;i<=12;i++){
    const x=width*.64+i*width*.068;
    line(x,deck+3,x+i*width*.17,height,'#593445',2);
    rect(x,deck+4,12,2,'#ffa93b');
  }
  for(let y=6;y<height-deck;y=y*1.5+3)rect(0,deck+y,width,2,'#372839');
  for(let i=0;i<100;i++){
    const x=width*rand(),y=height*(.23+rand()*.53);
    rect(x,y,1,rand()*2+1,i%3?'#ff9e47':'#ffe286');
  }
}
