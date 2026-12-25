import {useEffect, useRef, useState} from 'react';

const radians = Math.PI / 180;

// Express the phone's gravity projection in the current screen axes.
export function screenTilt(beta, gamma, angle) {
  if (![beta, gamma, angle].every(Number.isFinite)) return null;
  const pitch = beta * radians, roll = gamma * radians, screen = angle * radians;
  const x = Math.sin(roll) * Math.cos(pitch), y = Math.sin(pitch);
  return {
    x: x * Math.cos(screen) - y * Math.sin(screen),
    y: x * Math.sin(screen) + y * Math.cos(screen),
    z: Math.cos(roll) * Math.cos(pitch),
    angle
  };
}

function axis(value) {
  return Math.sign(value) * Math.min(1, Math.max(0, (Math.abs(value) - .035) / .3));
}

export function tiltAxes(neutral, current) {
  const pitch = v => Math.atan2(v.y, v.z);
  const delta = pitch(current) - pitch(neutral);
  return {x: axis(current.x - neutral.x), y: axis(Math.atan2(Math.sin(delta), Math.cos(delta)))};
}

// Reject free fall and large shocks. Map measured gravity to the same axes
// as beta/gamma so both landscape orientations share a calibration.
export function gravityTilt(g,angle){
  if(!g||![g.x,g.y,g.z,angle].every(Number.isFinite))return null;
  const length=Math.hypot(g.x,g.y,g.z);
  if(length<6||length>14)return null;
  const a=angle*radians;
  return {x:(-g.x*Math.cos(a)-g.y*Math.sin(a))/length,
    y:(-g.x*Math.sin(a)+g.y*Math.cos(a))/length,z:g.z/length,angle};
}

export function useTiltSteering(touch) {
  const orientation=window.DeviceOrientationEvent,motion=window.DeviceMotionEvent;
  const supported=Boolean(touch&&window.isSecureContext&&(orientation||motion));
  const permissions=[orientation,motion].filter(api=>typeof api?.requestPermission==='function');
  const [enabled,setEnabled]=useState(supported&&!permissions.length);
  const [ready,setReady]=useState(false),[denied,setDenied]=useState(false);
  const [waiting,setWaiting]=useState(false);
  const sample=useRef(null),neutral=useRef(null),filtered=useRef({x:0,y:0});
  function center(){
    neutral.current=sample.current;
    filtered.current={x:0,y:0};
  }
  useEffect(()=>{
    if(!enabled||!supported)return;
    let timeout,lastOrientation=-Infinity;
    const angle=()=>window.screen.orientation?.angle??window.orientation??0;
    function lost(){
      sample.current=null;center();setReady(false);setWaiting(true);
    }
    function receive(next,source){
      if(!next)return;
      const old=sample.current;
      sample.current={...next,source};
      if(!old||old.angle!==next.angle||old.source!==source)center();
      setWaiting(false);setReady(true);
      clearTimeout(timeout);timeout=setTimeout(lost,1100);
    }
    function turn(e){
      const next=screenTilt(e.beta,e.gamma,angle());
      if(next){lastOrientation=performance.now();receive(next,'orientation')}
    }
    function move(e){
      if(performance.now()-lastOrientation>450)receive(gravityTilt(e.accelerationIncludingGravity,angle()),'gravity');
    }
    timeout=setTimeout(lost,1500);
    window.addEventListener('deviceorientation',turn);
    window.addEventListener('devicemotion',move);
    return ()=>{
      window.removeEventListener('deviceorientation',turn);
      window.removeEventListener('devicemotion',move);
      clearTimeout(timeout);sample.current=null;center();setReady(false);setWaiting(false);
    };
  },[enabled,supported]);
  async function toggle(){
    if(!supported)return;
    if(enabled){setEnabled(false);return;}
    try{
      // Request both before yielding the user gesture on Safari.
      const results=await Promise.allSettled(permissions.map(api=>api.requestPermission()));
      const ok=!results.length||results.some(r=>r.value==='granted');
      setDenied(!ok);setEnabled(ok);
    }catch{setDenied(true)}
  }
  function steer(dt){
    if(!sample.current||!neutral.current)return null;
    const axes=tiltAxes(neutral.current,sample.current),blend=1-Math.exp(-dt*14);
    const smooth=filtered.current;
    smooth.x+=(axes.x-smooth.x)*blend;
    smooth.y+=(axes.y-smooth.y)*blend;
    return smooth;
  }
  const status=!window.isSecureContext?'Tilt requires HTTPS or localhost. Drag to steer on this Wi-Fi link.':
    !supported?'No motion sensor available. Drag to steer.':denied?'Motion permission denied. Allow motion in your browser settings.':
    ready?'Tilt active. Hold the phone comfortably and center before flying.':
    waiting?'No sensor readings. Check browser motion access. Drag still works.':
    enabled?'Hold steady while calibrating…':'Drag steering active.';
  return {enabled,supported,ready,center,steer,toggle,status};
}
