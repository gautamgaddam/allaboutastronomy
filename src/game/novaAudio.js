import {createRadio} from './jump/radio.js';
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
export function createFlightAudio(solo=false){
  let boosting=false,noise;
  let radio,drive=false,ignited=false;
  let context=null,master=null,musicMaster=null,ambient=null,action=null,engine=null,engineGain=null,air=null,airGain=null,filter=null;
  let muted=false,volume=.7,musicLevel=.45,disposed=false,wasPaused=true,combatUntil=0,musicMode='exploration';
  let nextPulse=0,pulse=0;
  const channels={},levels={Weapons:.85,Engines:.7,Radio:1};
  const voices=new Set(),musicVoices=new Set(),nodes=new Set();
  const connect=(a,b)=>{a.connect(b);nodes.add(a);return a;};
  function mix(){if(!master)return;const t=context.currentTime;master.gain.setTargetAtTime(muted?0:volume,t,.05);musicMaster.gain.setTargetAtTime(muted||wasPaused?0:musicLevel*(drive?.12:1),t,.12);}
  function unlock(){
    if(disposed)return;
    context=primeFlightAudio();
    if(!context||master)return;
    master=context.createGain();master.gain.value=muted?0:volume;if(solo&&context.createDynamicsCompressor){
      const limiter=context.createDynamicsCompressor();
      limiter.threshold.value=-9;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.13;
      connect(master,limiter);connect(limiter,context.destination);
    }else connect(master,context.destination);
    musicMaster=context.createGain();musicMaster.gain.value=0;connect(musicMaster,context.destination);
    for(const name of Object.keys(levels)){
      const bus=channels[name]=context.createGain();
      bus.gain.value=levels[name];connect(bus,master);
    }
    ambient=context.createGain();ambient.gain.value=1;connect(ambient,musicMaster);
    action=context.createGain();action.gain.value=0;connect(action,musicMaster);
    engine=context.createOscillator();engine.type='sawtooth';engine.frequency.value=42;
    const low=context.createBiquadFilter();low.type='lowpass';low.frequency.value=260;
    engineGain=context.createGain();engineGain.gain.value=0;connect(engine,low);connect(low,engineGain);connect(engineGain,channels.Engines);engine.start();
    const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate),data=buffer.getChannelData(0);
    let previous=0;for(let i=0;i<data.length;i++){previous=(previous+.02*(Math.random()*2-1))/1.02;data[i]=previous*3.5;}
    if(solo){
      noise=context.createBuffer(1,context.sampleRate,context.sampleRate);
      const samples=noise.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    }
    air=context.createBufferSource();air.buffer=buffer;air.loop=true;
    filter=context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=400;
    airGain=context.createGain();airGain.gain.value=0;connect(air,filter);connect(filter,airGain);connect(airGain,channels.Engines);air.start();
  }
  function note(from,to,duration,gain,type='sine',delay=0,bus=master,attack=.012,pan=0){
    if(!bus||disposed||context.state!=='running'||muted||voices.size>=64)return;
    const t=context.currentTime+Math.max(0,delay),o=context.createOscillator(),g=context.createGain();
    const musical=bus===ambient||bus===action;voices.add(o);if(musical)musicVoices.add(o);
    o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+duration);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+Math.min(attack,duration*.3));g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(g);
    const stereo=pan&&context.createStereoPanner?.();
    if(stereo){stereo.pan.value=pan;g.connect(stereo);stereo.connect(bus);}
    else g.connect(bus);
    o.onended=()=>{voices.delete(o);musicVoices.delete(o);o.disconnect();g.disconnect();if(stereo)stereo.disconnect();};o.start(t);o.stop(t+duration+.03);
  }
  // One shared sample, independent filtered envelopes. Count transients against the voice cap.
  function rush(bus,from,to,duration,peak){
    if(!noise||muted||disposed||context.state!=='running'||voices.size>=64)return;
    const src=context.createBufferSource(),band=context.createBiquadFilter(),gain=context.createGain(),t=context.currentTime;
    src.buffer=noise;band.type='bandpass';
    band.frequency.setValueAtTime(from,t);band.frequency.exponentialRampToValueAtTime(to,t+duration);
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(peak,t+.006);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    src.connect(band);band.connect(gain);gain.connect(bus);voices.add(src);
    src.onended=()=>{voices.delete(src);src.disconnect();band.disconnect();gain.disconnect()};
    src.start(t);src.stop(t+duration);
  }
  function play(type,event={}){
    if(disposed||!master)return;
    const pan=(event.side||0)*.68;
    const weapon=(f,end,length,gain,wave='sine',delay=0)=>note(f,end,length,gain,wave,delay,channels.Weapons,.004,pan);
    if(['fire','hit','player-hit','destroyed','lock'].includes(type))combatUntil=context.currentTime+7;
    switch(type){
      case 'fire': {
        if(event.team==='enemy'){weapon(435,73,.28,.047,'triangle');return;}
        if(solo&&event.team==='player'){
          const pitch=[1260,840,610][event.pattern]||1260;
          rush(channels.Weapons,4100,720,.095,.17);
          weapon(pitch,158,.17,.105,'triangle');
          weapon(172,48,.21,.135,'sine');
          if(event.pattern)weapon(pitch*1.27,240,.16,.064,'triangle',.029);
          if(event.pattern===2)weapon(920,135,.19,.043,'sine',.055);
          return;
        }
        const f=[980,740,540][event.pattern]||980;
        weapon(f,112,.135,.064,'sawtooth');
        weapon(f*.48,54,.23,.115,'triangle');
        if(event.pattern)weapon(f*1.18,184,.11,.046,'sine',.036);
        return;
      }
      case 'destroyed':
        if(solo&&event.confirmed){
          rush(channels.Weapons,2900,85,.95,.42);
          weapon(185,41,.42,.17,'sine');
          weapon(555,99,.2,.045,'triangle',.16);
          weapon(330,55,.28,.04,'triangle',.28);
        }
        weapon(114,24,.88,.105,'sawtooth');weapon(74,28,1.35,.22,'sine',.034);
        weapon(381,63,.29,.046,'triangle',.1);return;
      case 'hit': case 'player-hit':
        weapon(event.shield?660:173,event.shield?210:35,.18,.095,'triangle');
        if(type==='player-hit')weapon(129,26,.31,.13,'sawtooth');return;
      case 'near-miss':weapon(1160,124,.24,.045,'triangle');return;
      case 'lock':note(715,715,.085,.059,'sine',0,master,.005,pan);note(715,930,.1,.057,'sine',.14,master,.005,pan);return;
      case 'break-lock':note(800,340,.17,.063);return;
      case 'dash':note(68,245,.32,.085,'sawtooth',0,channels.Engines,.06,pan);return;
      case 'mission-success':
        combatUntil=0;
        if(musicLevel)[45,52,59,64,69].forEach((n,i)=>note(hz(n),hz(n),1.68,.1*musicLevel,'triangle',i*.14,master,.08));return;
    }
    const spec={powerup:[480,1240,.23,.065],ui:[620,820,.065,.05],scan:[680,1320,.35,.08],dock:[280,560,.4,.09],collision:[95,30,.31,.11,'triangle']}[type];
    if(spec)note(...spec);
  }
  // Two bars per chord. Keep the bass and drums on the same audio clock as the pads.
  const chords=[[45,52,59,64],[41,48,55,60],[48,55,62,67],[43,50,57,62]];
  const eighth=60/92/2;
  function scheduleScore(t){
    if(muted||musicLevel===0){nextPulse=t;pulse=0;return;}
    if(nextPulse<t-.25){nextPulse=t;pulse=0;}
    while(nextPulse<=t+.15){
      const delay=Math.max(0,nextPulse-t),chord=chords[Math.floor(pulse/16)%4];
      const step=pulse%8,heavy=musicMode==='boss';
      if(pulse%16===0)for(const n of chord){
        note(hz(n),hz(n)*.998,6.3,.057,'sine',delay,ambient,1.15);
        note(hz(n+12),hz(n+12)*1.005,5.4,.015,'triangle',delay,ambient,1.25);
      }
      if(step===0||step===3||step===6){
        const pitch=hz(chord[[2,0,0,3,0,0,1,0][step]]+12);
        note(pitch,pitch,1.65,.041,'sine',delay,ambient,.055);
      }
      if(musicMode==='combat'||heavy){
        const bass=hz(chord[0]-12+(step===7?7:0));
        note(bass,bass,.44,.17,'triangle',delay+.032,action,.015);
        note(bass*2,bass*2,.27,.041,'sawtooth',delay+.04,action,.022);
        if(step%2===0||heavy&&step===7)note(149,35,.33,.28,'sine',delay,action,.005);
        if(step===2||step===6)note(275,82,.21,.095,'triangle',delay,action,.003);
        if(step%2||heavy)note(5870,3190,.055,.014,'square',delay,action,.003);
      }
      pulse++;nextPulse+=eighth;
    }
  }
  return {
    unlock,play,
    warmRadio(){
      if(!master||disposed)return;
      radio??=createRadio(context,channels.Radio);
      radio.warm();
    },
    channel(name,value){
      if(!Object.hasOwn(levels,name))return;
      levels[name]=clamp(value);
      channels[name]?.gain.setTargetAtTime(levels[name],context.currentTime,.04);
    },
    update(game,paused,scene=false){
      if(!master||disposed)return;
      const t=context.currentTime,speed=Math.min(1,(game.speed||0)/160),throttle=game.throttle||0,boost=game.boosting?1:0;
      const isPaused=!!paused&&!scene;
      const jump=game.transit?.kind==='jump'?game.transit:null;
      if(game.mode==='free'&&(jump||game.junior||radio)){
        radio??=createRadio(context,channels.Radio);
        radio.update(game,isPaused||muted);
      }
      const duck=!!(jump||game.arrival);
      if(drive!==duck){drive=duck;mix();}
      if(isPaused!==wasPaused){
        wasPaused=isPaused;
        if(isPaused){for(const o of musicVoices){try{o.stop()}catch{}}musicVoices.clear();}
        else{pulse=0;nextPulse=t;}
        mix();
      }
      if(solo){
        const active=!!boost&&!paused&&!jump&&!game.surface;
        if(active&&!boosting){
          rush(channels.Engines,430,3450,.52,.28);
          note(53,235,.48,.15,'triangle',0,channels.Engines,.055);
        }else if(!active&&boosting&&!paused&&!jump){
          note(187,48,.34,.09,'triangle',0,channels.Engines);
        }
        boosting=active;
      }
      if(jump){
        const ignition=jump.gateway?4:1.8;
        if(!isPaused&&jump.elapsed>=ignition&&!ignited){
          ignited=true;
          note(165,28,.65,.2,'sine',0,channels.Engines,.02,-.72);
          note(90,470,.48,.07,'triangle',.08,channels.Engines,.04,.72);
        }
        const left=jump.duration-jump.elapsed;
        const charge=Math.min(1,jump.elapsed/ignition);
        const silence=jump.elapsed>ignition-.32&&jump.elapsed<ignition;
        const power=jump.elapsed<ignition?charge*.45:Math.min(1,left);
        engine.frequency.setTargetAtTime(42+power*95,t,.06);
        engineGain.gain.setTargetAtTime(paused||silence?0:.04+power*.13,t,.04);
        airGain.gain.setTargetAtTime(paused||silence?0:power*.43,t,.04);
        filter.frequency.setTargetAtTime(240+power*3200,t,.1);
      }else{
      ignited=false;
      engine.frequency.setTargetAtTime(38+speed*65+throttle*24+boost*40,t,.12);
      engineGain.gain.setTargetAtTime(paused?0:.018+throttle*.05+speed*.015+boost*(solo?.064:.025),t,.14);
      // The air layer is restricted to the atmospheric sector.
      airGain.gain.setTargetAtTime(paused||game.sector!==0?0:.015+speed*.12+boost*.13,t,.18);
      filter.frequency.setTargetAtTime(250+speed*1100+boost*900,t,.16);
      }
      if(isPaused||context.state!=='running')return;
      if(!scene&&!game.docked&&game.hull>0&&(game.entities||[]).some(e=>e.team==='enemy'&&!e.dead&&e.hull>0&&e.pos?.distanceTo?.(game.pos)<300))combatUntil=Math.max(combatUntil,t+3);
      const boss=game.entities?.some(e=>e.role==='boss'&&e.hull>0&&!e.dead);
      const fighting=!scene&&(boss||t<combatUntil);
      musicMode=scene?'scene':boss?'boss':fighting?'combat':'exploration';
      ambient.gain.setTargetAtTime(fighting?.52:1,t,1.3);
      action.gain.setTargetAtTime(fighting?1:0,t,.8);
      scheduleScore(t);
    },
    mute(v){muted=!!v;mix();},
    volume(v){volume=clamp(v);mix();},
    musicVolume(v){musicLevel=clamp(v);mix();},
    mode(){return musicMode;},
    status(){return disposed?'closed':context?.state||'unavailable';},
    dispose(){if(disposed)return;disposed=true;radio?.dispose();for(const o of voices){try{o.stop()}catch{}}voices.clear();musicVoices.clear();try{engine?.stop();air?.stop()}catch{}for(const n of nodes)n.disconnect();nodes.clear();master=null;musicMaster=null;}
  };
}
