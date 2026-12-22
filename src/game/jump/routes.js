// Fictional sky bodies outside the playable volume, shared by both renderers.
export const twinSky = [
  {pos:[2400,1550,-12400],r:1800,kind:'gas',seed:2186,atmoColor:0x55ffdf},
  {pos:[-1800,1650,-9900],r:460,kind:'moon',seed:727},
  {pos:[-720,950,-11500],r:250,kind:'moon',seed:318},
];

const calls = {
  lock:['Computer','Coordinates confirmed.'],
  ready:['Flight','Stand by for jump.'],
  engage:['Computer','Jump drive engaged.'],
  steady:['Flight','Hold steady.'],
  approach:['Computer','Approaching destination.'],
  moons:['Science','Two moons in view.'],
  home:['Science','Home system in view.'],
  control:['Flight','Transit complete. You have control.'],
  guide:['Flight','Select a destination on the galaxy map.'],
  land:['Science','Drive to the crystals to collect samples.'],
};
export const lines = Object.fromEntries(Object.entries(calls).map(([id,[role,text]])=>[id,{id,role,text}]));

export function jumpCue(t){
  const s=t.elapsed;
  if(!t.gateway)return s<1.8?lines.lock:s<3.6?lines.engage:lines.steady;
  if(s<2)return lines.lock;
  if(s<4)return lines.ready;
  if(s<6)return lines.engage;
  if(s<8)return lines.steady;
  if(s<10)return lines.approach;
  return t.universe===2?lines.moons:lines.home;
}
