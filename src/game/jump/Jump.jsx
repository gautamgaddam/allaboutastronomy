import {beginJumpFrame,createChase,jumpShot} from './chase.js';
import {useEffect,useRef} from 'react';
import {SECTORS} from '../novaSim.js';
import {jumpCue,lines} from './routes.js';
import deck from './deck.webp';
import warp from './warp.webp';
import gate from './gate.webp';
import './jump.css';

export function warmJump(){
  for(const src of [warp,gate,deck])new Image().src=src;
}

const unit=n=>Math.max(0,Math.min(1,n));
const smooth=n=>unit(n)**2*(3-2*unit(n));
const stars=Array.from({length:760},(_,i)=>{
  const a=i*2.39996;
  const r=.022+.4*((i*.754877)%1)**2;
  return {x:r*Math.cos(a),y:r*Math.sin(a),depth:(i*.56984)%1,ratio:(i*.317837)%1};
});

function drawSky(canvas,trip,reduced,drawShip){
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  beginJumpFrame(ctx,w,h,window.devicePixelRatio);
  const {elapsed,duration,gateway}=trip;
  const time=elapsed-(gateway?4:1.8);
  const shot=jumpShot(trip);
  const {speed,travel}=shot;
  canvas.parentElement.style.setProperty('--cockpit',reduced?1:1-shot.chase);
  const reveal=reduced?1:smooth(time*2);
  const portal=gateway?(reduced?1:smooth((elapsed-6)/2)):0;
  // Project the near rim as the ship accelerates through it. The far sky stays at infinity.
  const exit=gateway&&!reduced?smooth((elapsed-10.85)/1.15):0;
  const radius=Math.min(h*.336,w*.279);
  canvas.parentElement.style.setProperty('--warp',reveal*(1-exit)*(reduced?1:.44));
  canvas.parentElement.style.setProperty('--radius',radius+'px');
  canvas.parentElement.style.setProperty('--portal',portal*(1-exit));
  // Move the gate toward the observer in perspective, while the sky behind it stays distant.
  const approach=reduced?1:smooth((elapsed-6)/5);
  canvas.parentElement.style.setProperty('--gate-size',(1/(2.6-1.6*approach)).toFixed(4));
  canvas.parentElement.style.setProperty('--rim',portal*smooth(exit*6));
  canvas.parentElement.style.setProperty('--depth',1/(1-.89*exit));
  canvas.parentElement.style.opacity=String(smooth(elapsed*3)*smooth((duration-elapsed)*2));
  if(reduced)return;
  const span=Math.max(h*.76,w*.58);
  const opening=radius/(2.6-1.6*approach);
  // Draw moving light on the near side of the gate. Its arcs pass the camera at different depths.
  if(gateway&&portal>0){
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<6;i++){
      const depth=1-(travel*.45+i/6)%1;
      const r=opening/(.08+.92*depth);
      if(r>Math.hypot(w,h)*.55)continue;
      ctx.lineWidth=1+3*(1-depth);
      ctx.globalAlpha=.52*portal*Math.sin(Math.PI*depth);
      ctx.strokeStyle=i%2?'#ffbf71':'#ab82ff';
      const angle=i*2.4+elapsed*.72;
      ctx.beginPath();ctx.arc(0,0,r,angle,angle+1.4);ctx.stroke();
    }
    ctx.restore();
  }

  ctx.globalCompositeOperation='lighter';
  for(const star of stars){
    const z=1.03-((star.depth+travel*(.68+.65*star.ratio))%1);
    const x=span*star.x/z,y=span*star.y/z;
    if(Math.abs(x)>w*.74||Math.abs(y)>h*.74)continue;
    const tail=z/(z+.001+speed*.12);
    const fade=1-portal*(1-smooth((Math.hypot(x,y)*tail/opening-1)/.25));
    if(!fade)continue;
    ctx.globalAlpha=fade*unit((1.03-z)*2)*.83;
    const streak=ctx.createLinearGradient(x*tail,y*tail,x,y);
    streak.addColorStop(0,'transparent');
    streak.addColorStop(.75,portal?'#ffb872':'#69beff');
    streak.addColorStop(1,'white');
    ctx.strokeStyle=streak;
    ctx.lineWidth=Math.min(4,.5+.37/z);
    ctx.beginPath();ctx.moveTo(x*tail,y*tail);ctx.lineTo(x,y);ctx.lineCap='round';ctx.stroke();
  }
  drawShip(ctx,w,h,shot,elapsed);
}

export function RadioCaption({cue=lines.control}){
  return <div className="nj-caption" role="status">
    <b><svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path stroke="currentColor" strokeWidth="2" d="M1 6v4m4-8v12m4-10v8m4-12v16m4-12v8m4-6v4"/></svg>{cue.role}</b>
    <span>{cue.text}</span>
  </div>;
}

export function Jump({game,trip,skip,pause}){
  const canvas=useRef(null);
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const drawShip=createChase(game.shipId,game.pilot.paint);
    let frame,last=-1;
    const refresh=()=>{last=-1;};
    motion.addEventListener('change',refresh);
    window.addEventListener('resize',refresh);
    const render=()=>{
      const t=game.transit;
      if(t?.kind!=='jump')return;
      if(t.elapsed!==last)drawSky(canvas.current,t,motion.matches,drawShip);
      last=t.elapsed;
      frame=requestAnimationFrame(render);
    };
    render();
    return ()=>{
      motion.removeEventListener('change',refresh);
      window.removeEventListener('resize',refresh);
      cancelAnimationFrame(frame);
    };
  },[game]);
  const {gateway,universe,origin,destination,progress}=trip;
  return <div className="nj">
    <div className="nj-scene">
      <img className="nj-blue" src={warp} alt=""/>
      {gateway&&<img className="nj-gold" src={gate} alt=""/>}
      {gateway&&<div className="nj-rim"/>}
      <canvas ref={canvas} aria-hidden="true"/>
      <img className="nj-deck" src={deck} alt=""/>
      <div className="nj-sight"/>
    </div>
    <div className="nj-brand"><svg aria-hidden="true" viewBox="0 0 48 40"><path fill="currentColor" d="M0 5h15l9 13L33 5h15L24 39zm10 5 14 21 14-21h-3L24 26 13 10z"/><path fill="#fff" d="m24 0 4 6-4 6-4-6z"/></svg> VOIDROIT</div>
    <div className="nj-route">
      {gateway?'Universe 0'+(3-universe):SECTORS[origin].name} → {gateway?'Universe 0'+universe:SECTORS[destination].name}
      <div role="progressbar" aria-label="Jump progress" aria-valuenow={Math.round(progress*100)}><i style={{transform:'scaleX('+progress+')'}}/></div>
    </div>
    <div className="nj-mode">● Free Roam</div>
    <RadioCaption cue={jumpCue(trip)}/>
    <button className="nj-pause" onClick={pause}>Pause</button>
    <button className="nj-skip" onClick={skip}>Skip jump »</button>
  </div>;
}
