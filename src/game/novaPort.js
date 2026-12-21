// Static orbital matte. Sample the atmosphere and cloud bands once per resize.
// All coordinates use viewport fractions so the limb stays behind the vehicle.
export function paintPort(canvas) {
  if (!canvas) return;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(devicePixelRatio || 1, Math.sqrt(1400000 / (width * height)));
  const w = canvas.width = Math.round(width * scale);
  const h = canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(w,h);
  const pixels = image.data;
  let seed=2196;
  const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const field=Float32Array.from({length:65536},random);
  function noise(x,y){
    const a=Math.floor(x), b=Math.floor(y), i=(b*256+a)&65535;
    let u=x-a, v=y-b;
    u*=u*(3-2*u);v*=v*(3-2*v);
    return (field[i]*(1-u)+field[(i+1)&65535]*u)*(1-v)
      +(field[(i+256)&65535]*(1-u)+field[(i+257)&65535]*u)*v;
  }
  const mobile=width<=760, r=1.22*w, cx=.98*w, cy=r+h*(mobile?.196:.35);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dx=x-cx,dy=y-cy;
    const depth=1-Math.sqrt(dx*dx+dy*dy)/r;
    const rim=Math.exp(-Math.abs(depth)*34);
    const light=.24+.76*Math.exp(-((x/w-.8)**2)*12);
    let red=4,green=11,blue=22;
    if(depth>=0){
      // Foreshortening near the horizon, with a low frequency curl in the cloud cover.
      const u=dx/r*8,v=Math.sqrt(depth)*10;
      const t=v+noise(u*2,v*2)*.34;
      let cloud=0;
      for(let f=1;f<=64;f*=2) cloud+=noise(u*f,t*f)/Math.sqrt(f);
      const shade=light*Math.exp(-depth*14);
      const ice=shade*Math.max(0,cloud-1.05)*134;
      red+=ice*.86+shade*12;green+=ice+shade*58;blue+=ice+shade*98;
    }else{
      const dust=noise(x/w*6,y/w*6)*.6+noise(x/w*24,y/w*24)*.4;
      const haze=light*dust*Math.exp(depth*9);
      red+=haze*38;green+=haze*103;blue+=haze*156;
      if(random()<.0012){
        const star=180*random()**3;
        red+=star;green+=star;blue+=star;
      }
    }
    const air=light*rim,edge=air*rim**12;
    const i=(y*w+x)*4;
    pixels[i]=red+25*air+175*edge;
    pixels[i+1]=green+91*air+179*edge;
    pixels[i+2]=blue+156*air+172*edge;
    pixels[i+3]=255;
  }
  ctx.putImageData(image,0,0);
}
