// Original procedural score and cockpit effects. No recordings or borrowed melodies.
// Prime from the launch gesture so mobile browsers can start the shared context.
let sharedContext;
export function primeFlightAudio(){
  try {
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return null;
    if(!sharedContext||sharedContext.state==='closed')sharedContext=new Audio();
    if(sharedContext.state!=='running')sharedContext.resume().catch(()=>{});
    return sharedContext;
  }catch{return null;}
}
const clamp=(v)=>Math.max(0,Math.min(1,Number(v)||0));
const hz=n=>440*2**((n-69)/12);
export function createFlightAudio(){
  let context=null,master=null,musicMaster=null,ambient=null,action=null,engine=null,engineGain=null,air=null,airGain=null,filter=null;
  let muted=false,volume=.7,musicLevel=.45,disposed=false,wasPaused=true,combatUntil=0,musicMode='exploration';
  let nextPad=0,nextPulse=0,bar=0,pulse=0;
  const voices=new Set(),musicVoices=new Set(),nodes=new Set();
  const connect=(a,b)=>{a.connect(b);nodes.add(a);return a;};
  function mix(){if(!master)return;const t=context.currentTime;master.gain.setTargetAtTime(muted?0:volume,t,.05);musicMaster.gain.setTargetAtTime(muted||wasPaused?0:musicLevel,t,.12);}
  function unlock(){
    if(disposed)return;
    context=primeFlightAudio();
    if(!context||master)return;
    master=context.createGain();master.gain.value=muted?0:volume;connect(master,context.destination);
    musicMaster=context.createGain();musicMaster.gain.value=0;connect(musicMaster,context.destination);
    ambient=context.createGain();ambient.gain.value=1;connect(ambient,musicMaster);
    action=context.createGain();action.gain.value=0;connect(action,musicMaster);
    engine=context.createOscillator();engine.type='sawtooth';engine.frequency.value=42;
    const low=context.createBiquadFilter();low.type='lowpass';low.frequency.value=260;
    engineGain=context.createGain();engineGain.gain.value=0;connect(engine,low);connect(low,engineGain);connect(engineGain,master);engine.start();
    const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate),data=buffer.getChannelData(0);
    let previous=0;for(let i=0;i<data.length;i++){previous=(previous+.02*(Math.random()*2-1))/1.02;data[i]=previous*3.5;}
    air=context.createBufferSource();air.buffer=buffer;air.loop=true;
    filter=context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=400;
    airGain=context.createGain();airGain.gain.value=0;connect(air,filter);connect(filter,airGain);connect(airGain,master);air.start();
  }
  function note(from,to,duration,gain,type='sine',delay=0,bus=master,attack=.012){
    if(!bus||disposed||context.state!=='running'||muted||voices.size>=64)return;
    const t=context.currentTime+Math.max(0,delay),o=context.createOscillator(),g=context.createGain();
    const musical=bus!==master;voices.add(o);if(musical)musicVoices.add(o);
    o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+duration);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+Math.min(attack,duration*.3));g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(g);g.connect(bus);o.onended=()=>{voices.delete(o);musicVoices.delete(o);o.disconnect();g.disconnect();};o.start(t);o.stop(t+duration+.03);
  }
  function play(type){
    if(disposed)return;
    if(['fire','hit','player-hit','destroyed'].includes(type)&&context)combatUntil=context.currentTime+7;
    const spec={jump:[80,1150,1.2,.12,'triangle'],ui:[620,820,.065,.05,'sine'],fire:[780,95,.14,.11,'sawtooth'],hit:[230,48,.16,.14,'triangle'],'player-hit':[150,28,.28,.17,'sawtooth'],destroyed:[115,22,.8,.18,'sawtooth'],'mission-success':[440,660,.4,.10],scan:[680,1320,.35,.08],dock:[280,560,.4,.09]}[type];
    if(spec)note(...spec);
    if(type==='destroyed')note(56,24,1.2,.20,'triangle');
    if(type==='mission-success'){combatUntil=0;note(550,550,.4,.08,'sine',.15);note(880,880,.6,.08,'sine',.3);}
  }
  // Sparse suspended chords and an original eight-step motif share a slow harmonic cycle.
  const chords=[[45,52,59,64],[41,48,55,60],[48,55,62,67],[43,50,57,62]];
  const motif=[0,2,1,3,2,0,3,1];
  function scheduleScore(t){
    if(muted||musicLevel===0){nextPad=t;nextPulse=t;return;}
    // Skip missed beats after tab suspension rather than queueing a burst of notes.
    if(nextPulse<t-.25){nextPulse=t;nextPad=t;}
    if(nextPad<=t+.15){
      const chord=chords[bar%chords.length],delay=Math.max(0,nextPad-t);
      for(const n of chord){note(hz(n),hz(n),5.6,.035,'sine',delay,ambient,1.1);note(hz(n+12),hz(n+12),5.2,.009,'triangle',delay,ambient,1.3);}
      bar++;nextPad=t+5;
    }
    let scheduled=0;
    while(nextPulse<=t+.15&&scheduled++<2){
      const delay=Math.max(0,nextPulse-t),chord=chords[(bar-1+chords.length)%chords.length];
      if(pulse%3===0)note(hz(chord[motif[(pulse/3|0)%8]]+12),hz(chord[motif[(pulse/3|0)%8]]+12),1.1,.027,'sine',delay,ambient,.035);
      if(musicMode==='combat'){
        note(hz(chord[motif[pulse%8]]),hz(chord[motif[pulse%8]]),.24,.065,'triangle',delay,action,.008);
        if(pulse%2===0)note(105,39,.20,.16,'sine',delay,action,.006);
        if(pulse%4===2)note(210,70,.09,.04,'triangle',delay,action,.004);
      }
      pulse++;nextPulse+=.3125;
    }
  }
  return {
    unlock,play,
    update(game,paused){
      if(!master||disposed)return;
      const t=context.currentTime,speed=Math.min(1,(game.speed||0)/160),throttle=game.throttle||0,boost=game.boosting?1:0;
      const isPaused=!!paused;
      if(isPaused!==wasPaused){
        wasPaused=isPaused;
        if(isPaused){for(const o of musicVoices){try{o.stop()}catch{}}musicVoices.clear();}
        else{nextPad=t;nextPulse=t;}
        mix();
      }
      engine.frequency.setTargetAtTime(38+speed*65+throttle*24+boost*40,t,.12);
      engineGain.gain.setTargetAtTime(isPaused?0:.018+throttle*.05+speed*.015+boost*.025,t,.14);
      // The air layer is restricted to the atmospheric sector.
      airGain.gain.setTargetAtTime(isPaused||game.sector!==0?0:.015+speed*.12+boost*.13,t,.18);
      filter.frequency.setTargetAtTime(250+speed*1100+boost*900,t,.16);
      if(isPaused||context.state!=='running')return;
      if(!game.docked&&game.hull>0&&(game.entities||[]).some(e=>e.team==='enemy'&&!e.dead&&e.hull>0&&e.pos?.distanceTo?.(game.pos)<300))combatUntil=Math.max(combatUntil,t+3);
      musicMode=t<combatUntil?'combat':'exploration';
      ambient.gain.setTargetAtTime(musicMode==='combat'?.32:1,t,1.3);
      action.gain.setTargetAtTime(musicMode==='combat'?1:0,t,.8);
      scheduleScore(t);
    },
    mute(v){muted=!!v;mix();},
    volume(v){volume=clamp(v);mix();},
    musicVolume(v){musicLevel=clamp(v);mix();},
    mode(){return musicMode;},
    status(){return disposed?'closed':context?.state||'unavailable';},
    dispose(){if(disposed)return;disposed=true;for(const o of voices){try{o.stop()}catch{}}voices.clear();musicVoices.clear();try{engine?.stop();air?.stop()}catch{}for(const n of nodes)n.disconnect();nodes.clear();master=null;musicMaster=null;}
  };
}
