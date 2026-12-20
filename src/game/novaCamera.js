import {Vector3} from 'three';
import {cameraClearance} from './novaSim.js';

export const boundZoom = value => Number.isFinite(value) ? Math.max(.55, Math.min(1.25,value)) : 1;

// Smooth the camera boom in ship-relative coordinates. Following translation
// with a world-space lerp makes the hull pulse when render and sim ticks differ.
export function createFlightCamera(camera) {
  const boom = new Vector3(), aim = new Vector3(), offset = new Vector3();
  let previousMode, zoom=1;
  return (state, mode, size, distance, elevation, dt, reset, requestedZoom=1) => {
    const cockpit = mode === 'cockpit';
    const snap = reset || mode !== previousMode;
    previousMode = mode;
    zoom += (boundZoom(requestedZoom)-zoom)*(snap ? 1 : 1-Math.exp(-dt*10));
    if (camera.updateProjectionMatrix) {
      const fov = cockpit ? 77 - 42*(zoom-1) : 64;
      if(Math.abs(fov-camera.fov)>.01){
        camera.fov=fov;
        camera.updateProjectionMatrix();
      }
    }
    if (cockpit) offset.set(0, Math.max(.8, size * .09), -size * .17);
    else {
      // Portrait screens need more clearance for the wings and thumb controls.
      const framing = Math.max(1, .63 / camera.aspect);
      offset.set(0, elevation, distance * framing / zoom);
    }
    offset.applyQuaternion(state.q);
    if(snap)boom.copy(offset);
    else boom.lerp(offset,1-Math.exp(-dt*(cockpit?22:11)));
    offset.set(0, cockpit ? .3 : .5, cockpit ? -110 : -Math.max(25, size * .7));
    offset.applyQuaternion(state.q);
    if(snap)aim.copy(offset);
    else aim.lerp(offset,1-Math.exp(-dt*14));
    camera.position.copy(state.pos).add(boom);
    if(!cockpit && state.sector!==undefined)cameraClearance(state,camera.position);
    return offset.copy(state.pos).add(aim);
  };
}
