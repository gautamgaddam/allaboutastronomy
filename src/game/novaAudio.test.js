import test from 'node:test';
import assert from 'node:assert/strict';
import {primeFlightAudio,createFlightAudio} from './novaAudio.js';

test('score transitions, audio controls, pause recovery and disposal remain bounded',()=>{
  const contexts=[];
  const param=()=>({value:0,setValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v}});
  class Context {
    constructor(){this.state='suspended';this.currentTime=0;this.sampleRate=1000;this.destination={};this.nodes=[];contexts.push(this);}
    resume(){this.state='running';return Promise.resolve();}
    node(kind){const c=this,n={kind,gain:param(),frequency:param(),connect(to){this.to=to},disconnect(){this.disconnected=true},start(t=0){this.started=t;this.active=true},stop(t=c.currentTime){this.ends=t;if(t<=c.currentTime){this.active=false;this.onended?.()}}};this.nodes.push(n);return n;}
    createGain(){return this.node('gain')}createOscillator(){return this.node('oscillator')}createBiquadFilter(){return this.node('filter')}createBufferSource(){return this.node('buffer')}
    createStereoPanner(){const p=this.node('panner');p.pan=param();return p;}
    createBuffer(c,n){return {getChannelData(){return new Float32Array(n)}}}
    advance(dt){this.currentTime+=dt;for(const n of this.nodes)if(n.active&&n.ends<=this.currentTime){n.active=false;n.onended?.()}}
  }
  globalThis.window={AudioContext:Context};
  const c=primeFlightAudio(),a=createFlightAudio();a.unlock();assert.equal(contexts.length,1);assert.equal(a.status(),'running');
  const game={speed:50,throttle:.6,boosting:false,sector:0,hull:100,pos:{},entities:[]};
  a.update(game,false);const gains=c.nodes.filter(n=>n.kind==='gain');
  assert.equal(gains[0].gain.value,.7);assert.equal(gains[1].gain.value,.45);assert.equal(a.mode(),'exploration');
  assert(c.nodes.filter(n=>n.kind==='oscillator').length>=9,'ambient chord must schedule audible voices');
  a.musicVolume(.2);a.volume(.3);assert.equal(gains[1].gain.value,.2);assert.equal(gains[0].gain.value,.3);
  a.mute(true);assert.equal(gains[0].gain.value,0);assert.equal(gains[1].gain.value,0);
  a.mute(false);assert.equal(gains[0].gain.value,.3);assert.equal(gains[1].gain.value,.2);
  a.channel('Weapons',.25);a.channel('Engines',.15);
  assert.equal(gains[2].gain.value,.25);assert.equal(gains[3].gain.value,.15);
  a.update(game,true,true);assert.equal(a.mode(),'scene');assert.equal(gains[1].gain.value,.2);
  a.update(game,true,false);assert.equal(gains[1].gain.value,0);
  a.play('near-miss',{side:-1});
  const pan=c.nodes.find(node=>node.kind==='panner');assert(pan.pan.value<0);
  assert.equal(pan.to,gains[2]);
  a.play('fire');a.update(game,false);assert.equal(a.mode(),'combat');
  for(let i=0;i<180;i++){c.advance(.1);a.update(game,false)}assert.equal(a.mode(),'exploration');
  game.entities=[{team:'enemy',hull:30,pos:{distanceTo(){return 200}}}];a.update(game,false);assert.equal(a.mode(),'combat');
  a.update(game,true);assert.equal(gains[1].gain.value,0);const pausedCount=c.nodes.length;c.advance(60);a.update(game,true);assert.equal(c.nodes.length,pausedCount,'paused score must not schedule');
  a.update(game,false);assert(c.nodes.length-pausedCount<40,'resume must not replay missed beats');
  for(let i=0;i<500;i++){c.advance(.05);a.play('fire');a.update(game,false);assert(c.nodes.filter(n=>n.active).length<=66,'bounded voices plus two engine sources');}
  assert.ok(pan.disconnected);
  game.entities[0].role='boss';a.update(game,false);assert.equal(a.mode(),'boss');
  c.state='suspended';a.unlock();assert.equal(c.state,'running');
  a.dispose();a.dispose();assert.equal(a.status(),'closed');assert(c.nodes.filter(n=>n.active).length===0);assert(gains[0].disconnected&&gains[1].disconnected);
  const solo=createFlightAudio(true);solo.unlock();
  const bursts=()=>c.nodes.filter(n=>n.kind==='buffer'&&n.ends>c.currentTime).length;
  game.boosting=true;solo.update(game,false);
  assert.equal(bursts(),1);
  solo.update(game,false);assert.equal(bursts(),1,'held boost plays one ignition');
  solo.play('fire',{team:'player',pattern:2});assert.equal(bursts(),2);
  solo.play('destroyed',{confirmed:true});assert.equal(bursts(),3);
  solo.mute(true);solo.play('fire',{team:'player'});assert.equal(bursts(),3);
  solo.mute(false);
  for(let i=0;i<100;i++)solo.play('destroyed',{confirmed:true});
  assert.ok(c.nodes.filter(n=>n.active).length<=66);
  solo.dispose();assert.equal(c.nodes.filter(n=>n.active).length,0);
  delete globalThis.window;
});
