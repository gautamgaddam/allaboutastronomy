import http from 'node:http';
import { randomBytes, randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { Vector3, Quaternion, Matrix4 } from 'three';
import { createGame, stepGame, aimMouse, playerShotSpeed, SHIP_STATS } from '../src/game/novaSim.js';
import { SHIP_CATALOG } from '../src/game/novaShips.js';

const DT = 1 / 60;
const KEYS = new Set(['w','s','a','d','r','v','q','e','arrowup','arrowdown','arrowleft','arrowright',' ','space','shift','f','fire']);
const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
const encodeVector = v => v.toArray();
const pose = e => ({
  id:e.id, name:e.name, shipId:e.shipId, team:e.team,
  pos:encodeVector(e.pos), q:encodeVector(e.q),
  velocity:encodeVector(e.velocity), hull:e.hull, shield:e.shield
});
const shotPose = s => ({pos:encodeVector(s.pos),prev:encodeVector(s.prev),team:s.team});
const effectPose = e => ({pos:encodeVector(e.pos),life:e.life,maxLife:e.maxLife,kind:e.kind});
const shipIds = new Set(SHIP_CATALOG.filter(s=>s.playable).map(s=>s.id));

/** Resolve one room projectile segment using the same pilot radius and armor as solo flight. */
export function resolveShotHit(room, pos, prev, team) {
  let best=null,bestT=Infinity;
  const line=pos.clone().sub(prev),len=line.lengthSq();
  const targets=team==='ally'?room.enemies.filter(e=>e.hull>0):
    [...room.players.values()].filter(p=>p.game.hull>0).map(p=>({
      pos:p.game.pos,radius:SHIP_STATS[p.game.shipId]?.radius??SHIP_STATS.spectre.radius,player:p
    }));
  for(const t of targets){
    const f=len?clamp(t.pos.clone().sub(prev).dot(line)/len,0,1):0;
    if(prev.clone().addScaledVector(line,f).distanceToSquared(t.pos)<(t.radius??8)**2&&f<bestT){best=t;bestT=f;}
  }
  if(!best)return false;
  const target=best.player?best.player.game:best;
  let damage=22/(best.player?(SHIP_STATS[target.shipId]?.armor??1):1);
  const shieldDamage=Math.min(target.shield,damage);
  target.shield-=shieldDamage;damage-=shieldDamage;
  target.hull=Math.max(0,target.hull-damage);
  room.effects.push({pos:best.pos.clone(),life:.45,maxLife:.45,kind:target.hull<=0?'explosion':'impact'});
  return true;
}

export function createNovaServer({
  allowedOrigins = (process.env.NOVA_ALLOWED_ORIGINS || '').split(',').map(s=>s.trim()).filter(Boolean),
  maxRooms = 32, maxPlayers = 8
} = {}) {
  const rooms = new Map(), sessions = new Map();
  let tick = 0;
  const originAllowed = req => {
    const origin = req.headers.origin;
    if (!origin) return true;
    try {
      const u = new URL(origin);
      return allowedOrigins.includes(origin) ||
        (u.host === req.headers.host && (u.protocol === 'http:' || u.protocol === 'https:')) ||
        (['localhost','127.0.0.1','[::1]'].includes(u.hostname) && ['http:','https:'].includes(u.protocol));
    } catch { return false; }
  };
  const respond = (res,status,data) => {
    res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'});
    res.end(JSON.stringify(data));
  };
  function makeRoom(id) {
    const room = {id, players:new Map(), enemies:[], shots:[], effects:[], respawn:0};
    spawnEnemies(room);
    return room;
  }
  function spawnEnemies(room) {
    room.enemies = Array.from({length:4}, (_,i)=>({
      id:randomUUID(), name:'Dominion patrol '+(i+1), shipId:'wraith', team:'enemy',
      pos:new Vector3((i-1.5)*28, (i%2)*15, -190-i*18), q:new Quaternion(),
      velocity:new Vector3(), hull:100, shield:60, cooldown:2+i*.6, phase:i*1.5
    }));
  }
  function removeSession(s) {
    if (s.stream) {s.stream.end();s.stream=null;}
    sessions.delete(s.token);
    const room = rooms.get(s.room);
    if (room) {room.players.delete(s.id);if(!room.players.size) rooms.delete(s.room);}
  }
  function stateFor(s, room) {
    const g=s.game;
    return {
      tick, ack:s.seq, self: {
        id:s.id, name:s.name, shipId:g.shipId, team:'ally', pos:encodeVector(g.pos),
        q:encodeVector(g.q), velocity:encodeVector(g.velocity), hull:g.hull, shield:g.shield,
        speed:g.velocity.length(), throttle:g.throttle, energy:g.energy, boost:g.boost,
        boosting:g.boosting, boostCooling:g.boostCooling, heat:g.heat
      },
      peers:[...room.players.values()].filter(p=>p.id!==s.id).map(p=>pose({
        ...p.game,id:p.id,name:p.name,shipId:p.game.shipId,team:'ally'
      })),
      entities:room.enemies.filter(e=>e.hull>0).map(pose),
      shots:room.shots.map(shotPose), effects:room.effects.map(effectPose), sector:0
    };
  }
  function fire(room, pos, q, team) {
    const dir=new Vector3(0,0,-1).applyQuaternion(q);
    room.shots.push({pos:pos.clone().addScaledVector(dir,8),prev:pos.clone(),velocity:dir.multiplyScalar(playerShotSpeed('multiplayer')),team,life:2});
  }
  function simulate() {
    tick++;
    const now=Date.now();
    for (const s of [...sessions.values()]) {
      if ((!s.stream && now-s.lastSeen>25000) || now-s.lastInput>120000) removeSession(s);
    }
    for (const room of rooms.values()) {
      for (const p of room.players.values()) {
        const g=p.game;
        if (!p.stream || now-p.lastInput>350) p.keys.clear();
        if (p.dx || p.dy) {aimMouse(g,p.dx,p.dy);p.dx=0;p.dy=0;}
        // Keep the local simulation's NPCs and projectiles out of the room simulation.
        g.entities=[];g.shots=[];g.effects=[];
        const flightKeys=new Set([...p.keys].filter(k=>k!=='fire'&&k!=='f'));
        if (g.hull>0) stepGame(g,flightKeys,DT);
        p.cooldown=Math.max(0,p.cooldown-DT);
        if (g.hull>0 && (p.keys.has('fire')||p.keys.has('f')) && p.cooldown<=0) {
          fire(room,g.pos,g.q,'ally');p.cooldown=.24;
        }
        if (g.hull<=0) {
          p.deadTime+=DT;
          if(p.deadTime>4) {
            const ship=g.shipId;p.game=createGame(ship,'free');p.game.pos.set(0,0,0);
            p.game.velocity.set(0,0,0);p.game.q.identity();p.deadTime=0;
          }
        }
      }
      for (const e of room.enemies) {
        if(e.hull<=0)continue;
        const targets=[...room.players.values()].filter(p=>p.game.hull>0);
        targets.sort((a,b)=>a.game.pos.distanceToSquared(e.pos)-b.game.pos.distanceToSquared(e.pos));
        if(!targets.length)continue;
        const target=targets[0].game;
        const d=target.pos.clone().sub(e.pos), distance=d.length();
        if(distance>1) {
          const look=new Matrix4().lookAt(e.pos,target.pos,new Vector3(0,1,0));
          const goal=new Quaternion().setFromRotationMatrix(look);
          e.q.rotateTowards(goal,DT*.72);
          const forward=new Vector3(0,0,-1).applyQuaternion(e.q);
          const speed=distance>75?26:12;
          e.pos.addScaledVector(forward,speed*DT);
          e.velocity.copy(forward).multiplyScalar(speed);
          e.cooldown-=DT;
          if(e.cooldown<=0 && distance<230 && forward.dot(d.normalize())>.93) {
            fire(room,e.pos,e.q,'enemy');e.cooldown=1.6;
          }
        }
      }
      room.shots=room.shots.filter(s=>{
        s.prev.copy(s.pos);s.pos.addScaledVector(s.velocity,DT);s.life-=DT;
        return s.life>0&&!resolveShotHit(room,s.pos,s.prev,s.team);
      });
      room.effects=room.effects.filter(e=>(e.life-=DT)>0);
      if(room.enemies.every(e=>e.hull<=0)) {
        room.respawn+=DT;
        if(room.respawn>8){spawnEnemies(room);room.respawn=0;}
      }
      if(tick%4===0) {
        for (const p of room.players.values()) if(p.stream) {
          const ok=p.stream.write('data: '+JSON.stringify(stateFor(p,room))+'\n\n');
          if(!ok){p.stream.destroy();p.stream=null;p.lastSeen=now;}
        }
      }
    }
  }
  const timer=setInterval(simulate,1000/60);timer.unref();
  const server=http.createServer(async(req,res)=>{
    if(!originAllowed(req)){respond(res,403,{error:'Origin not allowed'});return;}
    if(req.headers.origin) {
      res.setHeader('Access-Control-Allow-Origin',req.headers.origin);
      res.setHeader('Vary','Origin');
      res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type');
      res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
    }
    if(req.method==='OPTIONS'){res.writeHead(204);res.end();return;}
    const path=new URL(req.url,'http://localhost').pathname;
    const bearer=/^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization||'')?.[1];
    const s=bearer ? sessions.get(bearer) : null;
    if(req.method==='GET' && path==='/api/nova/stream') {
      if(!s){respond(res,401,{error:'Invalid session'});return;}
      if(s.stream){s.stream.end();s.stream=null;}
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no'});
      s.stream=res;s.lastSeen=Date.now();
      res.write('data: '+JSON.stringify(stateFor(s,rooms.get(s.room)))+'\n\n');
      res.on('close',()=>{if(s.stream===res){s.stream=null;s.lastSeen=Date.now();s.keys.clear();}});
      return;
    }
    if(req.method!=='POST' || !['/api/nova/rooms/join','/api/nova/input','/api/nova/leave'].includes(path)){
      respond(res,404,{error:'Not found'});return;
    }
    if(path!=='/api/nova/rooms/join' && !s){respond(res,401,{error:'Invalid session'});return;}
    const chunks=[];let size=0;
    try {
      for await (const chunk of req) {
        size+=chunk.length;
        if(size>2048){respond(res,413,{error:'Request too large'});return;}
        chunks.push(chunk);
      }
    } catch {return;}
    let data;
    try {data=JSON.parse(Buffer.concat(chunks).toString()||'{}');}
    catch {respond(res,400,{error:'Invalid JSON'});return;}
    if(!data||typeof data!=='object'||Array.isArray(data)){respond(res,400,{error:'Invalid request'});return;}
    if(path==='/api/nova/rooms/join') {
      const roomId=typeof data.room==='string'?data.room.trim().toLowerCase():'';
      if(!/^[a-z0-9-]{1,32}$/.test(roomId)||!shipIds.has(data.shipId)){
        respond(res,400,{error:'Invalid room or ship'});return;
      }
      if(!rooms.has(roomId)&&rooms.size>=maxRooms){respond(res,503,{error:'Room limit reached'});return;}
      const room=rooms.get(roomId)||makeRoom(roomId);
      if(room.players.size>=maxPlayers){respond(res,409,{error:'Room full'});return;}
      rooms.set(roomId,room);
      const id=randomUUID(), token=randomBytes(32).toString('hex'), now=Date.now();
      const game=createGame(data.shipId,'free');
      game.pos.set(room.players.size*16,0,0);game.q.identity();game.velocity.set(0,0,0);
      const player={id,token,room:roomId,name:typeof data.name==='string'?data.name.trim().slice(0,24)||'Pilot':'Pilot',
        game,keys:new Set(),seq:0,dx:0,dy:0,cooldown:0,deadTime:0,stream:null,lastSeen:now,lastInput:now,rateStart:now,rateCount:0};
      room.players.set(id,player);sessions.set(token,player);
      respond(res,200,{token,playerId:id,room:roomId,protocol:1});return;
    }
    if(path==='/api/nova/leave'){removeSession(s);respond(res,200,{ok:true});return;}
    const now=Date.now();
    if(now-s.rateStart>=1000){s.rateStart=now;s.rateCount=0;}
    if(++s.rateCount>40){respond(res,429,{error:'Input rate exceeded'});return;}
    if(!Number.isSafeInteger(data.seq)||data.seq<=s.seq||!Array.isArray(data.keys)||data.keys.length>16||
      !data.keys.every(k=>KEYS.has(k))||
      (data.dx!==undefined&&(!Number.isFinite(data.dx)||Math.abs(data.dx)>100))||
      (data.dy!==undefined&&(!Number.isFinite(data.dy)||Math.abs(data.dy)>100))){
      respond(res,400,{error:'Invalid or stale input'});return;
    }
    s.seq=data.seq;s.keys=new Set(data.keys);s.dx=clamp(s.dx+(data.dx||0),-100,100);s.dy=clamp(s.dy+(data.dy||0),-100,100);s.lastInput=now;
    respond(res,200,{ack:s.seq});
  });
  server.requestTimeout=10000;
  server.on('close',()=>clearInterval(timer));
  return {
    server,
    close:()=>{for(const s of [...sessions.values()])removeSession(s);clearInterval(timer);return new Promise(resolve=>server.close(resolve));}
  };
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {server}=createNovaServer();
  const port=Number(process.env.PORT||8787), host=process.env.HOST||'127.0.0.1';
  server.listen(port,host,()=>console.log('VOIDROIT multiplayer listening on http://'+host+':'+port));
}
