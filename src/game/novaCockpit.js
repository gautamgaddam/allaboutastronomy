import {hullAttitude} from './novaCamera.js';
import { Vector3, Quaternion } from 'three';

const attitude = new Quaternion();
const forward = new Vector3(), right = new Vector3(), up = new Vector3();
const local = new Vector3(), inverse = new Quaternion();
const clamp = x => Math.min(1, Math.max(-1, x));

// The readout is relative to the sector's -Z axis. Orientation and contact
// positions come from the simulation, independently of chase zoom and camera lag.
export function instrumentData(state) {
  forward.set(0,0,-1).applyQuaternion(state.q);
  hullAttitude(state,attitude,globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  up.set(0,1,0).applyQuaternion(attitude);
  right.set(1,0,0).applyQuaternion(attitude);
  const target = state.mode === 'multiplayer'
    ? state.entities.find(e=>e.id===state.targetId&&!e.dead&&e.hull>0)?.pos
    : state.target;
  const heading = (360 + Math.round(Math.atan2(forward.x,-forward.z)*180/Math.PI))%360;
  return {
    heading, pitch: Math.asin(clamp(forward.y)), bank: Math.atan2(right.y,up.y),
    range: target ? Math.round(state.pos.distanceTo(target)) : null,
  };
}

// The same instrument layer serves both rendering modes. Keep the glass and instruments
// independent of the world resolution so changing zoom never crops the gauges.
export function drawCockpit(canvas, state, controls, hudWidth) {
  const width=canvas.clientWidth, height=canvas.clientHeight;
  if(!width||!height)return;
  const scale=Math.max(1,Math.min(3,width/440,height/310));
  const w=Math.round(width/scale), h=Math.round(height/scale);
  const ratio=Math.min(1.5,globalThis.devicePixelRatio||1);
  const pixelsWide=Math.round(width*ratio),pixelsHigh=Math.round(height*ratio);
  if(canvas.width!==pixelsWide||canvas.height!==pixelsHigh){canvas.width=pixelsWide;canvas.height=pixelsHigh;}
  const ctx=canvas.getContext('2d');
  ctx.setTransform(pixelsWide/w,0,0,pixelsHigh/h,0,0);
  ctx.clearRect(0,0,w,h);
  const dark='#060d18',shell='#1e344a',edge='#51748a',rim='#6aabc6',glow='#ffc46b',cyan='#88e8ff';
  const center=Math.round(w/2),half=Math.ceil(hudWidth/(2*scale))+7;
  const deck=h-Math.max(48,Math.round(94/scale));
  const {heading,bank,pitch,range}=instrumentData(state);
  function box(x,y,b,d,c){
    ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(b),Math.round(d));
  }
  function alloy(x,width,base,shine){
    const metal=ctx.createLinearGradient(x,0,x+width,0);
    metal.addColorStop(0,dark);
    metal.addColorStop(.18,shine);
    metal.addColorStop(.46,base);
    metal.addColorStop(1,dark);
    return metal;
  }
  function bevel(x,y,b,d,r,fill,stroke=dark){
    ctx.beginPath();ctx.roundRect(x,y,b,d,r);
    ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=.7;ctx.stroke();
  }
  function bolt(x,y){
    ctx.fillStyle=dark;ctx.beginPath();ctx.arc(x,y,1.4,0,2*Math.PI);ctx.fill();
    ctx.fillStyle=edge;ctx.beginPath();ctx.arc(x,y-.2,.8,0,2*Math.PI);ctx.fill();
  }
  function label(str,x,y,color){
    ctx.fillStyle=color;ctx.font='600 8px ui-monospace,monospace';ctx.textAlign='center';
    ctx.fillText(str,Math.round(x),Math.round(y));
  }
  function panel(x,y,b,d){
    bevel(x-1,y-1,b+2,d+2,3,'#08151f',edge);
  }
  const narrow=w<500;
  for(const side of [-1,1]){
    ctx.save();ctx.translate(side===1?0:w,0);ctx.scale(side,1);
    // Ribs follow the windscreen slope. Keep the reticle and line of flight clear.
    ctx.save();
    ctx.transform(1,0,-.19*w/deck,1,.19*w,0);
    ctx.fillStyle=alloy(-7,12,shell,edge);
    ctx.fillRect(-7,0,12,deck);
    ctx.fillStyle=rim;ctx.fillRect(4,0,.65,deck);
    for(let y=16;y<deck;y+=49)bolt(-1,y);
    ctx.restore();
    ctx.beginPath();ctx.moveTo(0,deck-5);
    ctx.bezierCurveTo(45,deck-5,80,deck+11,center+1,deck+11);
    ctx.lineTo(center+1,h);ctx.lineTo(0,h);ctx.closePath();
    const fascia=ctx.createLinearGradient(0,deck,0,h);
    fascia.addColorStop(0,edge);fascia.addColorStop(.35,shell);fascia.addColorStop(1,dark);
    ctx.fillStyle=fascia;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=dark;ctx.stroke();
    for(let j=0;j<5;j++)bevel(j*6+5,deck+11,4,2,1,j%2?dark:glow);
    for(let x=5;x<center-half;x+=29)bolt(x,h-6);
    ctx.restore();
  }
  box(center-half-3,deck,half*2+6,h-deck,dark);
  box(center-half,deck+2,half*2,h-deck,edge);
  box(center-half+2,deck+4,half*2-4,h-deck,shell);
  for(let i=-1;i<=1;i++)box(center-12+i*29,deck+3,24,2,state.boosting?cyan:glow);

  // Contact scope and attitude display sit beside the speed and systems cluster.
  const room=center-half;
  if(room>95&&height>510){
    const y=deck+25, x=center+half+30;
    panel(x-23,y-18,46,38);
    ctx.save();
    ctx.beginPath();ctx.arc(x,y,14,0,2*Math.PI);ctx.clip();
    ctx.translate(x,y);ctx.rotate(-bank);
    ctx.fillStyle='#295878';ctx.fillRect(-15,-15,30,30);
    ctx.fillStyle='#953e2b';ctx.fillRect(-15,pitch*12,30,30);
    ctx.fillStyle='#a7dff5';ctx.fillRect(-15,pitch*12,30,.6);
    ctx.restore();
    box(x-10,y,8,1,glow);box(x+3,y,8,1,glow);box(x,y,1,2,'white');
    const radar=center-half-30;
    panel(radar-23,y-18,46,38);
    ctx.strokeStyle='#598866';ctx.beginPath();ctx.arc(radar,y,16,0,Math.PI*2);ctx.stroke();
    box(radar-16,y,33,1,'#355442');box(radar,y-16,1,33,'#355442');
    inverse.copy(state.q).invert();
    for(const e of state.entities){
      if(e.dead||e.hull<=0)continue;
      local.copy(e.pos).sub(state.pos).applyQuaternion(inverse);
      if(local.lengthSq()>1000*1000)continue;
      box(radar+local.x*.015-1,y+local.z*.015-1,3,3,e.team==='enemy'?'#ff5d48':'#55d6ff');
    }
    box(radar-1,y-1,3,3,cyan);
  }
  // Right hand steers and fires. Left hand follows thrust and braking.
  const spin=state.angularVelocity, thrust=state.thrustAxes;
  const online=state.mode==='multiplayer';
  const axis=(a,b)=>Number(controls.has(a))-Number(controls.has(b));
  const firing=online?(controls.has('fire')||controls.has('f')):state.cooldown>0;
  const steer=online?axis('arrowright','arrowleft')+.4*axis('e','q'):-spin.y-state.aimOffset.y*6-spin.z*.4;
  const pitchInput=online?axis('arrowdown','arrowup'):-spin.x-state.aimOffset.x*6;
  const strafe=online?axis('d','a'):thrust.x;
  const throttle=online?axis('w','s'):thrust.z;
  for(const side of [-1,1]){
    const stick=side>0;
    const dx=stick?clamp(steer):strafe;
    const dy=stick?clamp(pitchInput):(controls.has(' ')?1:-throttle);
    const spread=narrow?w*.32:Math.min(center-30,Math.max(half+82,w*.29));
    const x=Math.round(center+side*spread+dx*8);
    const y=Math.round(deck+(narrow?-12:4)+dy*7-(state.boosting&&!stick?5:0));
    ctx.save();ctx.translate(x,y);ctx.scale(side,1);
    const glove=alloy(-10,24,'#263951','#60768d');
    const suit=alloy(-10,26,'#25364a','#49637b');
    bevel(-7,-7,15,57,4,alloy(-7,15,shell,edge));
    bevel(-4,-5,9,4,1.5,stick?(firing?'#fffa9a':'#ff6038'):(state.boosting?cyan:glow));
    // Sleeve and sealed cuff angle out from the wrist towards the seat.
    ctx.save();ctx.translate(4,16);ctx.rotate(-.51);
    bevel(-10,0,23,h-y,6,suit);
    bevel(-10,3,23,10,2,shell);
    bevel(-10,6,23,3,1,stick?rim:glow);
    bevel(-7,10,17,6,1,dark,edge);
    ctx.restore();
    bevel(-8,2,20,20,6,glove);
    for(let i=0;i<4;i++){
      const knuckle=-9+4.7*i;
      const offset=[2,0,1,3][i];
      bevel(knuckle,offset,4.7,10,2,glove);
      bevel(knuckle+.6,offset+1,3.5,3.8,1.2,'#71889e',edge);
    }
    ctx.rotate(-.5);
    bevel(-15,1,6,13,3,glove);
    bevel(-14,2,4,4,1,edge);
    ctx.restore();
  }
  const stripY=deck-16;
  panel(center-61,stripY,122,14);
  label('HDG '+String(heading).padStart(3,'0'),center-30,stripY+11,cyan);
  label('RNG '+(range??'---'),center+28,stripY+11,'#ffc765');
}
