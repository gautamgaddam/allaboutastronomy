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

// A single pixel plane for both rendering modes. Keep the glass and instruments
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
  const dark='#100f1c',shell='#30273b',edge='#705064',rim='#d67948',glow='#ffad39',lime='#c1fc66';
  const center=Math.round(w/2),half=Math.ceil(hudWidth/(2*scale))+7;
  const deck=h-Math.max(48,Math.round(94/scale));
  const {heading,bank,pitch,range}=instrumentData(state);
  function box(x,y,b,d,c){
    ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(b),Math.round(d));
  }
  function bolt(x,y){
    box(x-2,y-2,5,5,dark);box(x-1,y-1,3,3,edge);box(x-1,y-1,2,1,'#dfaa81');
  }
  function label(str,x,y,color){
    ctx.fillStyle=color;ctx.font='bold 10px monospace';ctx.textAlign='center';
    ctx.fillText(str,Math.round(x),Math.round(y));
  }
  function panel(x,y,b,d){
    box(x-2,y-2,b+4,d+4,edge);box(x-1,y-1,b+2,d+2,dark);box(x,y,b,d,'#0c171e');
  }
  const narrow=w<500;
  for(const side of [-1,1]){
    ctx.save();ctx.translate(side===1?0:w,0);ctx.scale(side,1);
    // Stepped canopy ribs with a copper lip and illuminated fasteners.
    for(let y=0;y<deck;y++){
      const x=Math.round(Math.max(0,(.19-y/h*.25))*w)-9;
      box(x,y,14,1,dark);box(x+2,y,8,1,shell);box(x+9,y,2,1,edge);box(x+12,y,1,1,rim);
      if(y%49===0)bolt(x+6,y);
    }
    for(let x=0;x<=center+1;x+=3){
      const top=deck+Math.min(14,Math.floor(x/9))-5;
      box(x,top,3,h-top,dark);box(x,top+2,3,2,rim);
      box(x,top+5,3,h-top,shell);box(x,top+5,3,2,edge);
    }
    for(let j=0;j<7;j++)box(j*6+5,deck+11,4,4,j%2?dark:glow);
    for(let x=5;x<center-half;x+=29)bolt(x,h-6);
    ctx.restore();
  }
  box(center-half-3,deck,half*2+6,h-deck,dark);
  box(center-half,deck+2,half*2,h-deck,edge);
  box(center-half+2,deck+4,half*2-4,h-deck,shell);
  for(let i=-1;i<=1;i++)box(center-12+i*29,deck+3,24,2,state.boosting?lime:glow);

  // Contact scope and attitude display sit beside the speed and systems cluster.
  const room=center-half;
  if(room>95&&height>510){
    const y=deck+25, x=center+half+30;
    panel(x-23,y-18,46,38);
    for(let j=-14;j<=14;j++){
      for(let i=-14;i<=14;i++)if(i*i+j*j<=196)
        box(x+i,y+j,1,1,j*Math.cos(bank)+i*Math.sin(bank)>pitch*12?'#953e2b':'#295878');
    }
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
    box(radar-1,y-1,3,3,lime);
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
    box(-6,-6,14,57,dark);box(-4,-4,10,24,edge);
    box(-3,-4,8,4,stick?(firing?'#fffa9a':'#ff6038'):(state.boosting?lime:glow));
    for(let j=0;j<h-y;j+=3){
      const shift=Math.max(0,Math.floor((j-14)*.6));
      box(shift-10,j,25,3,dark);
      box(shift-7,j,19,3,j<20?'#3a3547':j<27?rim:'#772b2d');
      box(shift-7,j,3,3,j<20?edge:glow);
    }
    for(let i=0;i<4;i++){
      box(-10+4*i,1,3,9,dark);box(-10+4*i,1,3,6,'#846070');box(-10+4*i,1,3,2,'#e8b78a');
    }
    box(-13,7,7,9,dark);box(-12,8,6,6,edge);box(-11,8,4,2,rim);
    box(-5,20,19,3,'#ffce61');box(-4,29,20,3,dark);
    ctx.restore();
  }
  const stripY=deck-16;
  panel(center-61,stripY,122,14);
  label('HDG '+String(heading).padStart(3,'0'),center-30,stripY+11,lime);
  label('RNG '+(range??'---'),center+28,stripY+11,'#ffc765');
}
