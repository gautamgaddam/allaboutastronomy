import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {test} from 'node:test';

const html=readFileSync(new URL('../../public/Scrapjaw.html',import.meta.url),'utf8');
// Exercise the exact offline simulation, without a second copy of the game.
const sim=html.split('<script>')[1].split('// All materials')[0];
const build=Function('document','matchMedia',sim+`
function sound(){}
prepare(makeYard());
return {yard,solid,deck,near,update,input,fillTargets,STEP,
 auto(value){autoGuns=value},
 load(index){zone=index;prepare(makeYard(index));this.yard=yard;return maps[index]},
 score(){pointScored()},
 canShoot(){
   const b=axes(s.yaw,s.pitch,s.bank+s.roll);
   return [-1,1].some(side=>clearShot(muzzle(b,side),s.aim.t.p));
 },
 reset(){s=newFlight();return s}};
`);
const game=build({getElementById:()=>({getContext:()=>null})},()=>({matches:false}));
function run(seconds){for(let i=0;i<Math.round(seconds/game.STEP);i++)game.update(game.STEP)}
function start(){
 Object.assign(game.input,{boost:false,fire:false,x:0,y:0,roll:false});game.input.keys.clear();
 const player=game.reset();game.fillTargets();return player;
}
test('single-file game loads no external scripts, styles, audio or images',()=>{
 // The tab icon is an inline drawing. All other resource links are forbidden.
 const page=html.replace(/<link rel="icon" href="data:image\/svg\+xml,([^"]+)">/,(_,svg)=>{
   assert.doesNotMatch(decodeURIComponent(svg),/href\s*=|url\s*\(|@import|<(?!\/?svg\b|path\b)/i);
   return '';
 });
 assert.doesNotMatch(page,/<(?:script|audio|img|source|link|iframe)\b[^>]*\s(?:src|href)\s*=|@import\s|\bfetch\s*\(/i);
});
test('autopilot crosses a station wrap with a safe corridor',()=>{
 const s=start();
 for(let i=0;i<135;i++){
   run(1);assert.ok(Math.abs(s.p[0])<18);assert.equal(s.bump,0);
   assert.ok(s.p[1]>game.deck(s.p[0],s.p[2])+8);
 }
 assert.ok(s.p[2]<2500);
 assert.ok(Math.abs(game.deck(61,291)-game.deck(6205,6435))<1e-10);
});
test('a cannon round passes the open crane bay and strikes a post',()=>{
 const c=game.yard.cranes[0],x=c.beams[0][0][0],z=c.z-10;
 assert.ok(game.solid([x,45,z-2],[x,45,z+1],.48));
 assert.ok(!game.solid([x+Math.sign(x)*10,37,z-2],[x+Math.sign(x)*10,37,z+1],.48));
 assert.ok(game.solid([x+6144,45,z-2],[x+6144,45,z+1],.48));
});
test('paired fire awards scrap and locks during a sustained boost',()=>{
 const s=start();s.active=true;
 game.input.boost=game.input.fire=true;
 run(.01);assert.equal(s.shots.length,2);
 run(1.08);assert.ok(s.locked);assert.ok(s.speed>115);assert.ok(s.scrap>0);
 const heat=s.heat;run(1);assert.ok(s.locked&&s.heat<heat);assert.equal(s.cooldown,0);
 game.input.fire=false;run(2);assert.equal(s.heat,0);assert.ok(!s.locked);
});
test('an approach at boost speed cannot tunnel through a tower',()=>{
 const s=start();s.active=true;
 const building=game.yard.details.find(o=>o.h>65&&o.z<400&&o.x<290);
 s.p=[building.x,49,building.z-building.d-12];s.speed=156;
 game.input.boost=true;run(.1);
 assert.ok(s.bump>0);assert.ok(s.p[2]<building.z-building.d-7.9);
});
test('fast shells hit thin crane wires between simulation samples',()=>{
 const c=game.yard.cranes[0];
 const [a,b]=c.beams.find(([, ,r])=>r===.72);
 const y=(a[1]+b[1])/2;
 assert.equal(game.solid([a[0],y,a[2]-1.9],[a[0],y,a[2]+1.9],.48),true);
 assert.equal(game.solid([a[0]+6,y,a[2]-1.9],[a[0]+6,y,a[2]+1.9],.48),false);
});
test('boosted turns replenish separate contacts and avoid blocked sightlines',()=>{
 const s=start();s.active=true;game.input.boost=true;game.input.x=1;
 for(let i=0;i<120;i++){
   run(.1);
   assert.equal(new Set(s.targets.map(t=>t.p.join(','))).size,17);
   if(s.aim){
     assert.ok(game.canShoot());
   }
 }
});
test('easy automatic guns can earn a star with no steering or trigger input',()=>{
 const s=start();s.active=true;game.auto(true);
 try{run(15);assert.ok(s.kills>=3);assert.ok(s.scrap>=30)}
 finally{game.auto(false)}
});

test('new map goals finish with easy flight and award the bonus once per run',()=>{
 for(const index of [1,2,3]){
   const map=game.load(index),s=start();
   s.active=true;game.input.fire=index===3;
   run(50);
   assert.equal(s.score,map.goal,map.name);
   assert.ok(s.scrap>=100);
   assert.equal(s.pickups.length,0);
   const scrap=s.scrap;game.score();assert.equal(s.scrap,scrap);
   if(index!==3){
     assert.equal(game.yard.tiles.length,256);
     assert.ok(game.yard.mesh.length>1_500_000);
     for(const [x,z] of [[-4,15],[250,600],[4331,3672],[6143,6145]]){
       assert.ok(Math.abs(game.deck(x,z)-game.deck(x+6144,z-6144))<1e-9);
     }
   }
 }
});
test('random boost, turns and view changes stay clear on each new map for 500 seconds',()=>{
 for(const index of [1,2,3]){
   const map=game.load(index),s=start();
   let seed=2831,inside=0;
   const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   s.active=true;s.p[2]=6143;
   for(let n=0;n<60000;n++){
     if(n%71===0){
       game.input.x=random()*2-1;game.input.y=random()*1.55-.81;
       game.input.boost=random()>.3;game.input.fire=random()>.15;game.input.roll=random()>.7;
       s.view=1+Math.floor(random()*3);
     }
     game.update(game.STEP);
     if(game.solid(s.p,s.p,8))inside++;
     if(![...s.p,s.speed,s.pitch,s.bank,s.cameraYaw,s.turnRate,s.heat].every(Number.isFinite))
       assert.fail(map.name+' non-finite flight state at tick '+n);
     if(n%120===0){
       assert.ok(s.trail.length<=38&&s.heat>=0&&s.heat<=8);
       assert.ok(s.trail.every(o=>Math.hypot(...o.p.map((v,i)=>v-s.p[i]))<260));
       assert.ok(s.pickups.length<=4);
     }
   }
   assert.equal(inside,0,map.name);
   assert.equal(Math.round(s.clock),500);
 }
});
