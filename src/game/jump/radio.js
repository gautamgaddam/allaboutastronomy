import {jumpCue} from './routes.js';

// Keep recorded lines on the game's audio graph. Missing clips leave subtitles intact.
export function createRadio(context,bus){
  const clips=new Map();
  let source,requested,disposed=false;
  // A short radio squelch at the beginning of Flight transmissions.
  const click=context.createBuffer(1,Math.ceil(context.sampleRate*.07),context.sampleRate);
  const samples=click.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=(Math.random()-.5)*.065*(1-i/samples.length);
  function preload(id){
    if(!clips.has(id)){
      const url=new URL(`./${id}.mp3`,import.meta.url);
      clips.set(id,fetch(url).then(r=>r.arrayBuffer()).then(data=>context.decodeAudioData(data)).catch(()=>null));
    }
    return clips.get(id);
  }
  function stop(){
    requested=null;
    if(source){source.stop();source.disconnect();source=null;}
  }
  function speak(id){
    if(id===requested)return;
    stop();
    if(!id)return;
    requested=id;
    preload(id).then(buffer=>{
      if(disposed||requested!==id||!buffer||source)return;
      if(['ready','steady','control','guide'].includes(id)){
        const noise=context.createBufferSource();
        noise.buffer=click;noise.connect(bus);
        noise.onended=()=>noise.disconnect();
        noise.start();
      }
      source=context.createBufferSource();
      source.buffer=buffer;
      source.connect(bus);
      source.start();
    });
  }
  return {
    update(game,paused){
      const jump=game.transit?.kind==='jump'?game.transit:null;
      if(paused){stop();return;}
      if(jump)speak(jumpCue(jump).id);
      else if(game.arrival&&!game.transit)speak('control');
      else if(game.junior&&game.surface)speak('land');
      else if(game.junior&&!game.transit&&game.tick<200)speak('guide');
      else stop();
    },
    warm(){for(const id of ['lock','ready','engage','steady','approach','control','home','moons'])preload(id);},
    dispose(){disposed=true;stop();clips.clear();}
  };
}
