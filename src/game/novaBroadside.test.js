import test from 'node:test';
import assert from 'node:assert/strict';
import {createBroadside} from './novaBroadside.js';

test('weapon cues use separate ranges, pan hostile fire and group multi-hit salvos',()=>{
  const starts=[],pans=[];
  let stopped=0;
  const node={connect(){},disconnect(){}};
  const context={currentTime:0,
    createBufferSource:()=>({...node,playbackRate:{},start:(_,offset)=>starts.push(offset),stop:()=>stopped++}),
    createGain:()=>({...node,gain:{setValueAtTime(){},linearRampToValueAtTime(){}}}),
    createStereoPanner:()=>{const pan={};pans.push(pan);return {...node,pan}}
  };
  const audio=createBroadside(context,{},{}); 
  assert.equal(audio.play('ui',{},0),false);
  audio.play('fire',{team:'player'},0);
  audio.play('fire',{team:'enemy'},-.6);
  audio.play('launch',{},0);
  audio.play('detonation',{},0);
  audio.play('destroyed',{},0);
  assert.deepEqual(starts,[0,1,2,4.5]);
  assert.equal(pans[0].value,-.6);
  for(let i=0;i<80;i++){context.currentTime+=.06;audio.play('fire',{},0)}
  assert.equal(starts.length,18);
  audio.stop();assert.equal(stopped,18);
});
