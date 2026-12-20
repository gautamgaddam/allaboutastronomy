import {Vector3, Quaternion} from 'three';

const vector = a => new Vector3().fromArray(Array.isArray(a)?a:[0,0,0]);
const rotation = a => new Quaternion().fromArray(Array.isArray(a)?a:[0,0,0,1]).normalize();
export async function joinRoom(url,room,name,shipId) {
  const base=new URL(url);
  if(!['https:','http:'].includes(base.protocol) || (base.protocol==='http:'&&!['localhost','127.0.0.1','[::1]'].includes(base.hostname)))throw new Error('Use an HTTPS server address or localhost.');
  const endpoint=base.href.replace(/\/$/,'');
  const r=await fetch(endpoint+'/api/nova/rooms/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({room,name,shipId})});
  const data=await r.json();if(!r.ok)throw new Error(data.error||'Unable to join room.');
  return {endpoint,token:data.token,playerId:data.playerId,room:data.room};
}
export function leaveRoom(session) {
  return fetch(session.endpoint+'/api/nova/leave',{method:'POST',headers:{Authorization:'Bearer '+session.token,'Content-Type':'application/json'},body:'{}',keepalive:true}).catch(()=>{});
}
export function connectRoom(session,onState,onError) {
  const abort=new AbortController(),headers={Authorization:'Bearer '+session.token},keysRef={keys:[],dx:0,dy:0};
  let seq=0,closed=false,ready=false,sending=false;
  const send=async()=>{
    if(closed||!ready||sending)return;
    sending=true;const {dx,dy}=keysRef;keysRef.dx=keysRef.dy=0;
    try{
      const r=await fetch(session.endpoint+'/api/nova/input',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({seq:++seq,keys:[...keysRef.keys],dx:Math.max(-100,Math.min(100,dx)),dy:Math.max(-100,Math.min(100,dy))}),signal:abort.signal});
      if(!r.ok)throw new Error('Input rejected by server.');
    }catch(e){if(!closed){ready=false;onError(e.message||'Connection lost.')}}finally{sending=false}
  };
  const timer=setInterval(send,50);
  (async()=>{
    try{
      const r=await fetch(session.endpoint+'/api/nova/stream',{headers,signal:abort.signal,cache:'no-store'});
      if(!r.ok||!r.body)throw new Error('Unable to open the room stream.');
      ready=true;
      const reader=r.body.getReader(),decoder=new TextDecoder();let buffer='';
      while(!closed){
        const {value,done}=await reader.read();if(done)break;
        buffer+=decoder.decode(value,{stream:true});let end;
        while((end=buffer.indexOf('\n\n'))>=0){
          const packet=buffer.slice(0,end);buffer=buffer.slice(end+2);
          for(const line of packet.split('\n'))if(line.startsWith('data: '))onState(JSON.parse(line.slice(6)));
        }
      }
      if(!closed)throw new Error('Room stream ended.');
    }catch(e){if(!closed){ready=false;onError(e.message||'Connection lost.')}}
  })();
  return {
    input(keys){keysRef.keys=[...keys].filter(k=>['w','s','a','d','r','v','q','e','arrowup','arrowdown','arrowleft','arrowright',' ','shift','f','fire'].includes(k));},
    aim(dx,dy){keysRef.dx+=dx;keysRef.dy+=dy;},
    dispose(){closed=true;clearInterval(timer);abort.abort();}
  };
}
export function applyRoomState(game,packet) {
  if(!packet?.self)return;
  const s=packet.self;
  game.pos.copy(vector(s.pos));game.q.copy(rotation(s.q));game.velocity.copy(vector(s.velocity));
  for(const k of ['speed','hull','shield','energy','throttle','boost'])game[k]=s[k];
  game.boosting=Boolean(s.boosting);
  game.boostCooling=Boolean(s.boostCooling);
  game.heat=s.heat??0;
  game.time=packet.tick/60;game.sector=packet.sector||0;
  game.mode='multiplayer';game.objective='Defend the sector with your flight team';
  game.message='Connected to cooperative patrol';
  game.entities=[...(packet.entities||[]),...(packet.peers||[])].map(e=>({...e,pos:vector(e.pos),q:rotation(e.q),velocity:vector(e.velocity)}));
  game.shots=(packet.shots||[]).map(e=>({...e,pos:vector(e.pos),prev:vector(e.prev)}));
  game.effects=(packet.effects||[]).map(e=>({...e,pos:vector(e.pos)}));
}
