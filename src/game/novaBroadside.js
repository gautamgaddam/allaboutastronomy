// Offsets in Broadside.mp3. Overlapping salvos share a single detonation tail.
const shots={
  cannon:[0,.68,.34,.045],
  plasma:[1,.76,.23,.08],
  launch:[2,1.94,.52,.12],
  blast:[4.5,2.35,.57,.22],
};
const pitch={Trident:.86,Breaker:.71,Rotary:1.34,Plasma:.84,Autocannon:.91,Scatter:.76,Arc:1.15,Flak:.72,Laser:1.29,Railgun:.64};
export function createBroadside(context,output,buffer){
  const active=new Set(),last=new Map();
  let cycle=0;
  return {
    play(type,event,pan){
      const key=type==='fire'?(event.team==='enemy'?'plasma':'cannon'):
        type==='launch'?'launch':type==='destroyed'||type==='detonation'?'blast':null;
      if(!key)return false;
      const [offset,duration,level,gap]=shots[key];
      const now=context.currentTime;
      if(now-last.get(key)<gap||active.size>=18)return true;
      last.set(key,now);
      const source=context.createBufferSource(),gain=context.createGain();
      const stereo=pan&&context.createStereoPanner?.();
      const variation=[1,.968,1.025,.988][cycle++%4];
      const rate=(key==='cannon'?pitch[event.gun]||1:key==='blast'?.88:1)*variation;
      source.buffer=buffer;
      source.playbackRate.value=rate;
      gain.gain.value=level;
      gain.gain.setValueAtTime(level,now+duration*.68/rate);
      gain.gain.linearRampToValueAtTime(0,now+duration/rate);
      source.connect(gain);
      if(stereo){stereo.pan.value=pan;gain.connect(stereo);stereo.connect(output)}
      else gain.connect(output);
      active.add(source);
      source.onended=()=>{
        active.delete(source);source.disconnect();gain.disconnect();if(stereo)stereo.disconnect();
      };
      source.start(now,offset,duration);
      return true;
    },
    stop(){
      for(const source of active)source.stop();
      active.clear();last.clear();
    }
  };
}
