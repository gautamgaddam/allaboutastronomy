import {focusBank,focusWeight} from './novaCombat.js';
import {Matrix4,Quaternion, Vector3} from 'three';
import {cameraClearance} from './novaSim.js';

export const boundZoom = value => Number.isFinite(value) ? Math.max(.55, Math.min(1.25,value)) : 1;
const axisZ = new Vector3(0,0,1), bank = new Quaternion();
const north = new Quaternion().setFromAxisAngle(new Vector3(1,0,0),-Math.PI/2);

// Coordinated bank is a rotation about the nose. It never steers weapons or changes thrust.
export function hullAttitude(state, result, reduced=false) {
  const t=1-(state.dash?.spin||0)/98;
  const roll=!reduced&&t<1 ? state.dash.side*2*Math.PI*t*t*(3-2*t) : 0;
  return result.copy(state.q).multiply(bank.setFromAxisAngle(axisZ,(state.bank||0)*(reduced?.25:1)+roll+(reduced?0:focusBank(state)*.22)));
}

// Interpolate a ship-relative boom. A world-space lerp makes the hull pulse
// when render and simulation ticks differ. The overhead view stays north up.
export function createFlightCamera(camera, animate=false) {
  const boom = new Vector3(), aim = new Vector3(), offset = new Vector3();
  const focus = new Vector3(), pivot = new Vector3(), axis = new Vector3();
  const frame = new Matrix4(), dest = new Quaternion();
  const up = new Vector3(), attitude = new Quaternion(), orbit = new Quaternion(), forward = new Vector3();
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let previousMode, zoom=1, transition=1, fromFov, thrust=0;
  return (state, mode, size, distance, elevation, dt, reset, requestedZoom=1) => {
    const cockpit = mode === 'cockpit', overhead=mode==='overhead';
    const changed=mode!==previousMode;
    const instant=!animate||reduced?.matches;
    const snap=reset||!previousMode||(changed&&instant);
    if(changed&&!snap){
      fromFov=camera.fov;
      transition=0;
    }
    if(snap)transition=1;
    previousMode=mode;
    const previous=transition*transition*(3-2*transition);
    transition=Math.min(1,transition+dt/.52);
    const t=transition*transition*(3-2*transition);
    zoom+=(boundZoom(requestedZoom)-zoom)*(snap?1:1-Math.exp(-dt*10));
    thrust+=((state.boosting?1:0)-thrust)*(1-Math.exp(-dt*5));
    const cinematic=!instant&&!overhead;
    const recoil=cinematic&&state.loadout?.gun==='Railgun'?Math.max(0,(state.cooldown||0)-state.ship.fireRate*3.2+.18):0;
    if(camera.updateProjectionMatrix){
      let fov=(cockpit?77-42*(zoom-1):overhead?51:64)+(instant||overhead?0:thrust*5-focusWeight(state)*4+recoil*6);
      if(t<1)fov=fromFov+(fov-fromFov)*t;
      if(Math.abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix();}
    }
    hullAttitude(state,attitude,reduced?.matches);
    if(overhead)offset.set(0,Math.max(108,size*7)/zoom,0);
    else if(cockpit)offset.set(0,Math.max(.8,size*.09),-size*.17).applyQuaternion(state.q);
    else offset.set(0,elevation,(distance+(cinematic?thrust*3.6:0))*Math.max(1,.63/camera.aspect)/zoom).applyQuaternion(state.q);
    if(cinematic&&!cockpit&&state.missionElapsed<2.2){
      const launch=1-state.missionElapsed/2.2;
      offset.add(forward.set(11,5,16).applyQuaternion(state.q).multiplyScalar(launch*launch));
    }
    if(overhead)focus.set(0,0,0);
    else if(cockpit)focus.copy(offset).addScaledVector(forward.set(0,0,-1).applyQuaternion(state.q),110);
    else focus.set(0,.5,-Math.max(25,size*.7)).applyQuaternion(state.q);
    const targetUp=forward.set(0,1,0).applyQuaternion(overhead?north:cockpit?attitude:state.q);
    // Roll around the viewing axis without moving the reticle off target.
    if(cinematic&&state.mode==='story'){
      const tilt=cockpit?-focusBank(state)*.15:(state.bank||0)*.18+focusBank(state)*.09;
      targetUp.applyAxisAngle(axis.copy(offset).sub(focus).normalize(),tilt);
    }
    if(previous<1){
      // Rotate the full camera frame, including roll. A plain up-vector lerp
      // becomes singular when entering the north-up view while flying south.
      const step=(t-previous)/(1-previous);
      orbit.setFromRotationMatrix(frame.lookAt(boom,aim,up));
      dest.setFromRotationMatrix(frame.lookAt(offset,focus,targetUp));
      const back=axis.set(0,0,1).applyQuaternion(orbit);
      const radius=boom.dot(back);
      pivot.copy(boom).addScaledVector(back,-radius);
      back.set(0,0,1).applyQuaternion(dest);
      const end=offset.dot(back);
      pivot.lerp(offset.addScaledVector(back,-end),step);
      orbit.slerp(dest,step);
      back.set(0,0,1).applyQuaternion(orbit);
      boom.copy(pivot).addScaledVector(back,radius+(end-radius)*step);
      aim.copy(boom).addScaledVector(back,-100);
      up.set(0,1,0).applyQuaternion(orbit);
      if(t===1)aim.copy(focus);
    }else{
      if(snap||cockpit||overhead){boom.copy(offset);aim.copy(focus);}
      else{
        boom.lerp(offset,1-Math.exp(-dt*11));
        aim.lerp(focus,1-Math.exp(-dt*14));
      }
      up.copy(targetUp);
    }
    camera.up?.copy(up);
    camera.position.copy(state.pos).add(boom);
    if(!cockpit && state.sector!==undefined)cameraClearance(state,camera.position);
    return offset.copy(state.pos).add(aim);
  };
}
