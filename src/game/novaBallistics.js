// Fictional units per simulation second. Missiles use their own guidance speeds.
export const playerShotSpeed=(_mode,gun)=>gun==='Laser'?520:gun==='Railgun'?640:330;
export const hostileShotSpeed=e=>e.variant==='sniper'?390:240;
export const leadSeconds=(mode,distance,gun)=>distance/playerShotSpeed(mode,gun);

// Extend only the visible tail. Collision still tests the latest swept segment.
export function gunTrace(shot){
  if(!shot.velocity||!['bolt','plasma'].includes(shot.kind))return shot;
  const length=shot.gun==='Laser'?78:shot.gun==='Railgun'?54:shot.team==='enemy'?36:46;
  const speed=shot.velocity.length();
  if(!speed)return shot;
  const elapsed=Math.max(0,(shot.duration??2.9)-shot.life);
  const tail=shot.pos.clone().addScaledVector(shot.velocity,-Math.min(elapsed,length/speed));
  return {...shot,prev:tail};
}
