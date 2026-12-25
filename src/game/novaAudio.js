import {createBroadside} from './novaBroadside.js';
import {createRadio} from './novaRadio.js';

// Sound exports are decoded once per page and shared across mission retries.
const samples=new Map();
function loadSample(context,name){
  if(!context.decodeAudioData)return Promise.resolve(null);
  if(!samples.has(name)){
    const url=(import.meta.env?.BASE_URL||'/')+'helion/audio/'+name;
    samples.set(name,fetch(url).then(r=>{
      if(!r.ok)throw Error('Missing audio');
      return r.arrayBuffer();
    }).then(data=>context.decodeAudioData(data)).catch(()=>{samples.delete(name);return null}));
  }
  return samples.get(name);
}
export function switchClick(context=primeFlightAudio(),output=context?.destination){
  if(!context||!output)return;
  loadSample(context,'Switch.wav').then(buffer=>{
    if(!buffer||context.state!=='running')return;
    const press=context.createBufferSource(),gain=context.createGain();
    press.buffer=buffer;gain.gain.value=.42;
    press.connect(gain);gain.connect(output);
    press.onended=()=>{press.disconnect();gain.disconnect()};
    press.start();
  });
}
export function onGamePress(event,play){
  const control=event.target.closest?.('button,select,summary');
  if(!control||control.disabled||event.button>0||event.type==='click'&&event.detail!==0)return;
  play();
}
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

export function createFlightAudio(){

  let context=null,master=null,musicMaster=null,score=null,scoreGain=null,engine=null,engineGain=null,air=null,airGain=null,filter=null;
  let muted=false,volume=.7,musicLevel=.45,disposed=false,wasPaused=true,combatUntil=0,musicMode='exploration';

  const channels={},levels={Weapons:.85,Engines:.7,Radio:1};
  const voices=new Set(),nodes=new Set();
  const connect=(a,b)=>{a.connect(b);nodes.add(a);return a;};
  function mix(){if(!master)return;const t=context.currentTime;master.gain.setTargetAtTime(muted?0:volume,t,.05);musicMaster.gain.setTargetAtTime(muted||wasPaused?0:musicLevel,t,.12);}
  const radio=createRadio();
  let recording,transmission,broadside;
  function silence(){
    if(!transmission)return;
    transmission.stop();
    transmission.disconnect();
    transmission=null;
  }
  function transmit(cue){
    silence();
    const source=transmission=context.createBufferSource();
    source.buffer=recording;
    source.connect(channels.Radio);
    source.onended=()=>{
      source.disconnect();
      if(transmission===source)transmission=null;
    };
    source.start(0,cue.offset,cue.duration);
  }
  function unlock(){
    if(disposed)return;
    context=primeFlightAudio();
    if(!context||master)return;
    master=context.createGain();master.gain.value=muted?0:volume;connect(master,context.destination);
    musicMaster=context.createGain();musicMaster.gain.value=0;connect(musicMaster,context.destination);
    for(const name of Object.keys(levels)){
      const bus=channels[name]=context.createGain();
      bus.gain.value=levels[name];connect(bus,master);
    }
    scoreGain=context.createGain();scoreGain.gain.value=.38;connect(scoreGain,musicMaster);
    loadSample(context,'Broadside.mp3').then(buffer=>{
      if(buffer&&!disposed)broadside=createBroadside(context,channels.Weapons,buffer);
    });
    loadSample(context,'Flight-Control.mp3').then(buffer=>{if(!disposed)recording=buffer});
    loadSample(context,'Afterburn.mp3').then(buffer=>{
      if(disposed||!buffer)return;
      score=context.createBufferSource();score.loop=true;score.buffer=buffer;
      connect(score,scoreGain);score.start();
    });
    engine=context.createOscillator();engine.type='sawtooth';engine.frequency.value=42;
    const low=context.createBiquadFilter();low.type='lowpass';low.frequency.value=260;
    engineGain=context.createGain();engineGain.gain.value=0;connect(engine,low);connect(low,engineGain);connect(engineGain,channels.Engines);engine.start();
    const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate),data=buffer.getChannelData(0);
    let previous=0;for(let i=0;i<data.length;i++){previous=(previous+.02*(Math.random()*2-1))/1.02;data[i]=previous*3.5;}
    air=context.createBufferSource();air.buffer=buffer;air.loop=true;
    filter=context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=400;
    airGain=context.createGain();airGain.gain.value=0;connect(air,filter);connect(filter,airGain);connect(airGain,channels.Engines);air.start();
  }
  function note(from,to,duration,gain,type='sine',delay=0,bus=master,attack=.012,pan=0){
    if(!bus||disposed||context.state!=='running'||muted||voices.size>=64)return;
    const t=context.currentTime+Math.max(0,delay),o=context.createOscillator(),g=context.createGain();
    voices.add(o);
    o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+duration);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+Math.min(attack,duration*.3));g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(g);
    const stereo=pan&&context.createStereoPanner?.();
    if(stereo){stereo.pan.value=pan;g.connect(stereo);stereo.connect(bus);}
    else g.connect(bus);
    o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect();if(stereo)stereo.disconnect();};o.start(t);o.stop(t+duration+.03);
  }
  function play(type,event={}){
    if(disposed||!master)return;
    const pan=(event.side||0)*.68;
    const weapon=(f,end,length,gain,wave='sine',delay=0)=>note(f,end,length,gain,wave,delay,channels.Weapons,.004,pan);
    if(['fire','hit','player-hit','destroyed','lock'].includes(type))combatUntil=context.currentTime+7;
    if(!muted&&context.state==='running'&&broadside?.play(type,event,pan))return;
    switch(type){
      case 'launch':weapon(95,690,.46,.092,'sawtooth');weapon(220,38,.68,.12,'triangle');return;
      case 'fire': {
        if(event.team==='enemy'){weapon(435,73,.28,.047,'triangle');return;}
        const f=({Rotary:380,Plasma:1260,Autocannon:275,Scatter:430,Arc:1750,Flak:250,Laser:1480,Railgun:90})[event.gun]||[980,740,540][event.pattern]||980;
        weapon(f,112,.135,.064,'sawtooth');
        weapon(f*.48,54,.23,.115,'triangle');
        if(event.pattern)weapon(f*1.18,184,.11,.046,'sine',.036);
        return;
      }
      case 'destroyed':
        weapon(114,24,.88,.105,'sawtooth');weapon(74,28,1.35,.22,'sine',.034);
        weapon(381,63,.29,.046,'triangle',.1);return;
      case 'hit': case 'player-hit':
        weapon(event.shield?660:173,event.shield?210:35,.18,.095,'triangle');
        if(type==='player-hit')weapon(129,26,.31,.13,'sawtooth');return;
      case 'near-miss':weapon(1160,124,.24,.045,'triangle');return;
      case 'lock':note(715,715,.085,.059,'sine',0,master,.005,pan);note(715,930,.1,.057,'sine',.14,master,.005,pan);return;
      case 'break-lock':note(800,340,.17,.063);return;
      case 'dash':note(68,245,.32,.085,'sawtooth',0,channels.Engines,.06,pan);return;
      case 'ui':if(!muted)switchClick(context,master);return;
      case 'mission-success':combatUntil=0;return;
    }
    const spec={powerup:[480,1240,.23,.065],scan:[680,1320,.35,.08],dock:[280,560,.4,.09],collision:[95,30,.31,.11,'triangle']}[type];
    if(spec)note(...spec);
  }
  return {
    unlock,play,

    channel(name,value){
      if(!Object.hasOwn(levels,name))return;
      levels[name]=clamp(value);
      channels[name]?.gain.setTargetAtTime(levels[name],context.currentTime,.04);
    },
    update(game,paused,scene=false){
      if(!master||disposed)return;
      const t=context.currentTime,speed=Math.min(1,(game.speed||0)/160),throttle=game.throttle||0,boost=game.boosting?1:0;
      const isPaused=!!paused&&!scene;

      if(isPaused!==wasPaused){
        if(isPaused)broadside?.stop();
        wasPaused=isPaused;
        mix();
      }

      engine.frequency.setTargetAtTime(38+speed*65+throttle*24+boost*40,t,.12);
      engineGain.gain.setTargetAtTime(paused?0:.018+throttle*.05+speed*.015+boost*.025,t,.14);
      // The air layer is restricted to the atmospheric sector.
      airGain.gain.setTargetAtTime(paused||game.sector!==0?0:.015+speed*.12+boost*.13,t,.18);
      filter.frequency.setTargetAtTime(250+speed*1100+boost*900,t,.16);

      if(paused||scene||muted||!levels.Radio||!volume||context.state!=='running'||game.missionStatus!=='active')silence();
      else if(recording){
        const cue=radio(game);
        if(cue)transmit(cue);
      }
      if(isPaused||context.state!=='running')return;
      if(!scene&&!game.docked&&game.hull>0&&(game.entities||[]).some(e=>e.team==='enemy'&&!e.dead&&e.hull>0&&e.pos?.distanceTo?.(game.pos)<300))combatUntil=Math.max(combatUntil,t+3);
      const boss=game.entities?.some(e=>e.role==='boss'&&e.hull>0&&!e.dead);
      const fighting=!scene&&(boss||t<combatUntil);
      musicMode=scene?'scene':boss?'boss':fighting?'combat':'exploration';
      scoreGain.gain.setTargetAtTime(transmission?.16:boss?.82:fighting?.68:scene?.26:.39,t,transmission?.055:.45);
    },
    mute(v){muted=!!v;if(muted){silence();broadside?.stop()}mix();},
    volume(v){volume=clamp(v);mix();},
    musicVolume(v){musicLevel=clamp(v);mix();},
    mode(){return musicMode;},
    status(){return disposed?'closed':context?.state||'unavailable';},
    dispose(){if(disposed)return;disposed=true;broadside?.stop();silence();recording=null;for(const o of voices){try{o.stop()}catch{}}voices.clear();try{engine?.stop();air?.stop();score?.stop()}catch{}for(const n of nodes)n.disconnect();nodes.clear();master=null;musicMaster=null;}
  };
}
