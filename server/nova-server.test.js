import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {createNovaServer,resolveShotHit} from './nova-server.js';

test('room projectiles use ship hull radius and armor while shields absorb first',()=>{
  const pilot=(shipId)=>({game:{shipId,pos:new Vector3(0,0,0),shield:5,hull:100}});
  const room={players:new Map([['pilot',pilot('leviathan')]]),enemies:[],effects:[]};
  const from=new Vector3(14,0,20),to=new Vector3(14,0,-20);
  assert.equal(resolveShotHit(room,to,from,'enemy'),true,'a shot through the carrier hull must hit');
  assert.equal(room.players.get('pilot').game.shield,0);
  assert.equal(room.players.get('pilot').game.hull,91.25,'22 damage divided by 1.6 armor, after five shield points');
  room.players.set('pilot',pilot('spectre'));
  assert.equal(resolveShotHit(room,to,from,'enemy'),false,'the same shot misses the smaller fighter');
  assert.equal(room.players.get('pilot').game.hull,100);
});

async function fixture(options={}) {
  const app=createNovaServer(options);
  await new Promise(resolve=>app.server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+app.server.address().port;
  const post=async(path,body={},token,headers={})=>{
    const response=await fetch(base+path,{method:'POST',headers:{
      'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...headers
    },body:JSON.stringify(body)});
    return {status:response.status,body:await response.json()};
  };
  return {...app,base,post};
}
async function nextSnapshot(reader, decoder) {
  let buffer='';
  for (;;) {
    const {done,value}=await reader.read();
    if(done)throw Error('Stream ended');
    buffer+=decoder.decode(value,{stream:true});
    const line=buffer.split('\n\n').find(s=>s.startsWith('data: '));
    if(line)return JSON.parse(line.slice(6));
  }
}
test('two pilots join one room, receive server state, move and leave',async()=>{
  const app=await fixture();
  let stream;
  try {
    const a=await app.post('/api/nova/rooms/join',{room:'test',name:'A',shipId:'eclipse'});
    const b=await app.post('/api/nova/rooms/join',{room:'test',name:'B',shipId:'leviathan'});
    assert.equal(a.status,200);assert.equal(b.status,200);
    assert.notEqual(a.body.token,b.body.token);
    stream=await fetch(app.base+'/api/nova/stream',{headers:{Authorization:'Bearer '+a.body.token}});
    assert.equal(stream.status,200);
    const reader=stream.body.getReader(),decoder=new TextDecoder();
    const initial=await nextSnapshot(reader,decoder);
    assert.equal(initial.self.shipId,'eclipse');
    assert.equal(initial.peers.length,1);
    assert.equal(initial.peers[0].shipId,'leviathan');
    assert.equal(initial.peers[0].id,b.body.playerId);
    assert.ok(initial.entities.length>0);
    assert.equal((await app.post('/api/nova/input',{seq:1,keys:['w','shift']},a.body.token)).status,200);
    let latest=initial, observedBoost=false;
    for(let i=0;i<12;i++){
      latest=await nextSnapshot(reader,decoder);
      if(latest.self.boosting && latest.self.heat>0 && latest.self.boost<100)observedBoost=true;
    }
    assert.ok(observedBoost,'the client can render server-authoritative boost');
    assert.notDeepEqual(latest.self.pos,initial.self.pos);
    assert.equal(latest.ack,1);
    assert.equal((await app.post('/api/nova/leave',{},b.body.token)).status,200);
    await reader.cancel();
  } finally {await app.close();}
});
test('reject invalid input, stale sequence, unauthorized requests and origins',async()=>{
  const app=await fixture({maxPlayers:1,allowedOrigins:['https://game.example']});
  try {
    assert.equal((await app.post('/api/nova/rooms/join',{room:'bad space',shipId:'spectre'})).status,400);
    assert.equal((await app.post('/api/nova/rooms/join',{room:'test',shipId:'invalid'})).status,400);
    assert.equal((await app.post('/api/nova/rooms/join',{room:'test',shipId:'spectre'},null,{Origin:'https://evil.example'})).status,403);
    const a=await app.post('/api/nova/rooms/join',{room:'test',shipId:'spectre'});
    assert.equal(a.status,200);
    assert.equal((await app.post('/api/nova/rooms/join',{room:'test',shipId:'spectre'})).status,409);
    assert.equal((await app.post('/api/nova/input',{seq:1,keys:['w']},'a'.repeat(64))).status,401);
    assert.equal((await app.post('/api/nova/input',{seq:1,keys:['teleport']},a.body.token)).status,400);
    assert.equal((await app.post('/api/nova/input',{seq:1,keys:['w'],dx:10000},a.body.token)).status,400);
    assert.equal((await app.post('/api/nova/input',{seq:1,keys:['w']},a.body.token)).status,200);
    assert.equal((await app.post('/api/nova/input',{seq:1,keys:['w']},a.body.token)).status,400);
    assert.equal((await app.post('/api/nova/leave',{},a.body.token)).status,200);
    assert.equal((await app.post('/api/nova/input',{seq:2,keys:[]},a.body.token)).status,401);
  } finally {await app.close();}
});
