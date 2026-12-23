import {createFlightCamera} from './novaCamera.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { Matrix4, Vector3 } from 'three';
import {
  chooseGateway, chooseSignalRoute, resumeSignalRoute, createGame, stepGame, selectMission, setMissionApproach, advanceMission, retryMission,
  selectSector, cycleTarget, selectTarget, scanTarget, dock, aimMouse, getSnapshot,
  MISSIONS, SECTORS,
} from './novaSim.js';
import {normalizeProgress,mergeProgress} from './novaProgress.js';
import {ELYSIUM_ISLANDS,islandSurfaceAt,clearElysiumSurface} from './novaTerrain.js';

const STEP = 1 / 60;
const NONE = new Set();
test('trusting Kade changes the relay encounter and brings him to the siege', () => {
  const state=createGame('spectre','story',4);
  assert.equal(state.entities.filter(e=>e.team==='enemy').length,3);
  assert.equal(setMissionApproach(state,'trust'),true);
  assert.equal(state.entities.filter(e=>e.team==='enemy').length,4);
  assert.ok(state.entities.some(e=>e.id==='kade-wing'&&e.team==='ally'));
  assert.equal(selectMission(state,5),true);
  assert.ok(state.entities.some(e=>e.id==='kade-wing'&&e.team==='ally'));
  assert.equal(setMissionApproach(state,'jam'),false,'the route is only changed during chapter five');
});
test('legacy progress and a saved route restore the correct encounter after reload', () => {
  const legacy=normalizeProgress({unlocked:5,ship:'spectre',completed:false});
  assert.deepEqual(legacy.choices,{});
  const saved=mergeProgress(legacy,{choices:{'enemy-lines':'trust'}});
  const restored=normalizeProgress(JSON.parse(JSON.stringify(saved)));
  const relay=createGame(restored.ship,'story',4,restored.choices);
  assert.equal(relay.entities.filter(e=>e.team==='enemy').length,4);
  assert.ok(relay.entities.some(e=>e.id==='kade-wing'));
  retryMission(relay);
  assert.ok(relay.entities.some(e=>e.id==='kade-wing'),'retry retains the saved route');
  const siege=createGame(restored.ship,'story',restored.unlocked,restored.choices);
  assert.ok(siege.entities.some(e=>e.id==='kade-wing'&&e.team==='ally'));
  const jam=mergeProgress(restored,{choices:{'enemy-lines':'jam'}});
  assert.ok(!createGame('spectre','story',5,jam.choices).entities.some(e=>e.id==='kade-wing'));
  assert.deepEqual(normalizeProgress({unlocked:500,ship:'wraith',choices:{'enemy-lines':'unknown'}}).choices,{});
});
function ticks(state, seconds, keys = NONE, stop = () => false) {
  const events = [];
  for (let i = 0; i < Math.ceil(seconds / STEP); i++) {
    const next = stepGame(state, keys, STEP);
    if (Array.isArray(next)) events.push(...next);
    if (stop(state)) break;
  }
  return events;
}
function assertFinite(state) {
  for (const v of [state.pos, state.velocity, state.q]) {
    for (const component of v.toArray()) {
      assert.ok(Number.isFinite(component), 'all transform components should be finite');
    }
  }
  assert.ok(Math.abs(state.q.length() - 1) < 1e-6, 'quaternion must remain normalized');
  for (const key of ['hull', 'shield', 'energy', 'heat', 'boost', 'throttle', 'speed', 'credits', 'kills', 'time']) {
    assert.ok(Number.isFinite(state[key]), key + ' should be finite');
  }
  for (const key of ['hull', 'shield', 'energy', 'heat', 'boost', 'credits', 'kills']) {
    assert.ok(state[key] >= 0, key + ' cannot be negative');
  }
  for (const key of ['hull', 'shield', 'energy', 'heat', 'boost']) assert.ok(state[key] <= 100);
  assert.equal(typeof state.boosting, 'boolean');
}
const enemies = (state) => state.entities.filter((entity) => entity.team === 'enemy' && entity.hull > 0);

test('story launches at chapter one and a clean selectable ship', () => {
  const state = createGame('spectre', 'story');
  assert.equal(state.mode, 'story');
  assert.equal(state.shipId, 'spectre');
  assert.equal(state.missionIndex, 0);
  assert.equal(state.missionStatus, 'active');
  assert.ok(MISSIONS.length >= 8, 'the full campaign is available');
  assert.ok(enemies(state).length > 0, 'training mission needs targets');
  assertFinite(state);
  const snapshot = getSnapshot(state);
  assert.ok(snapshot && typeof snapshot === 'object');
});

test('difficulty changes enemy durability and preserves the selected rule across retry', () => {
  const easy=createGame('spectre','story',0,{},'easy');
  const medium=createGame('spectre','story',0,{},'medium');
  const hard=createGame('spectre','story',0,{},'hard');
  const hull=s=>s.entities.find(e=>e.team==='enemy').maxHull;
  assert.ok(hull(easy)<hull(medium));
  assert.ok(hull(medium)<hull(hard));
  assert.equal(getSnapshot(hard).difficulty,'hard');
  retryMission(hard);
  assert.equal(hard.difficulty,'hard');
  assert.equal(hull(hard),hull(createGame('spectre','story',0,{},'hard')));
  assert.equal(createGame('spectre','story',0,{},'invalid').difficulty,'medium');
});

test('weapon overcharge pickup increases shot damage then expires on fixed simulation time', () => {
  const state=createGame('spectre','free');
  for(const enemy of state.entities)if(enemy.team==='enemy')enemy.dead=true;
  stepGame(state,new Set(['fire']),STEP);
  const standard=state.shots.find(shot=>shot.ownerId==='player').damage;
  state.shots=[];state.cooldown=0;
  const pickup=state.powerups[0];
  state.pos.copy(pickup.pos);
  const events=stepGame(state,NONE,STEP);
  assert.ok(events.some(event=>event.type==='powerup'));
  assert.ok(!state.powerups.some(p=>p.id===pickup.id));
  assert.ok(getSnapshot(state).weaponBoostSeconds>29);
  stepGame(state,new Set(['fire']),STEP);
  const boosted=state.shots.find(shot=>shot.ownerId==='player').damage;
  assert.ok(boosted>standard*1.5);
  ticks(state,31);
  assert.equal(state.weaponBoostSeconds,0);
  state.cooldown=0;state.shots=[];
  stepGame(state,new Set(['fire']),STEP);
  assert.equal(state.shots.find(shot=>shot.ownerId==='player').damage,standard);
});

test('selecting another ship changes gameplay handling, not merely the label', () => {
  const interceptor = createGame('spectre', 'free');
  const gunship = createGame('titan', 'free');
  assert.equal(gunship.shipId, 'titan');
  ticks(interceptor, 2, new Set(['w']));
  ticks(gunship, 2, new Set(['w']));
  assert.ok(Math.abs(interceptor.speed - gunship.speed) > 1, 'ship classes should accelerate or cruise differently');
  assertFinite(interceptor);
  assertFinite(gunship);
});

test('keyboard thrust, brake, and roll/yaw act on the actual flight state', () => {
  const state = createGame('spectre', 'free');
  const initial = state.pos.clone();
  const orientation = state.q.clone();
  ticks(state, 1.5, new Set(['w']));
  assert.ok(state.pos.distanceTo(initial) > 1);
  assert.ok(state.velocity.length() > 1);
  const flyingSpeed = state.velocity.length();
  ticks(state, 2, new Set(['space']));
  assert.ok(state.velocity.length() < flyingSpeed, 'brake should slow the player');
  ticks(state, 0.75, new Set(['q', 'arrowleft']));
  assert.ok(orientation.angleTo(state.q) > 0.01, 'rotation changes orientation');
  const keyboardOrientation = state.q.clone();
  aimMouse(state, 0.1, 0.1);
  ticks(state, 0.2);
  assert.ok(keyboardOrientation.angleTo(state.q) > 1e-6, 'mouse aim should rotate the ship');
  assertFinite(state);
});

test('fixed-step input replay leaves the same ship transform and resource state', () => {
  const run = () => {
    const s = createGame('spectre', 'free');
    for (const keys of [['w'], ['a', 'q'], ['w', 'shift'], ['arrowright', 'e'], ['space']]) {
      ticks(s, 0.5, new Set(keys));
    }
    assertFinite(s);
    return s;
  };
  const a = run(), b = run();
  assert.ok(a.pos.distanceTo(b.pos) < 1e-6);
  assert.ok(a.velocity.distanceTo(b.velocity) < 1e-6);
  assert.ok(a.q.angleTo(b.q) < 1e-6);
  for (const resource of ['hull', 'shield', 'energy', 'heat', 'boost', 'credits', 'kills']) {
    assert.equal(a[resource], b[resource]);
  }
});

test('fire input produces real shots and applies damage to a target held in range', () => {
  const state = createGame('spectre', 'story');
  const target = enemies(state)[0];
  assert.ok(target);
  // A controlled, nearby target removes the aiming skill requirement from this fixture.
  state.pos.set(0, 0, 0);
  state.velocity.set(0, 0, 0);
  state.q.identity();
  target.pos.set(0, 0, -40);
  target.velocity?.set(0, 0, 0);
  const priorHull = target.hull;
  const priorShield = target.shield;
  let sawShot = false;
  for (let i = 0; i < 120; i++) {
    target.pos.set(0, 0, -40);
    target.velocity?.set(0, 0, 0);
    stepGame(state, new Set(['fire']), STEP);
    sawShot ||= state.shots.length > 0;
    if (target.hull < priorHull || target.shield < priorShield || state.kills > 0) break;
  }
  assert.ok(sawShot || state.kills > 0, 'firing creates a projectile or immediately hits');
  assert.ok(target.hull < priorHull || target.shield < priorShield || state.kills > 0, 'actual firing damages the target');
  assertFinite(state);
});

test('mission cannot be advanced while active; training completion awards once then advances', () => {
  const state = createGame('spectre', 'story');
  const credits = state.credits;
  advanceMission(state);
  assert.equal(state.missionIndex, 0, 'premature advance should not skip a chapter');
  // Resolve the objective via a controlled fixture; combat damage is independently tested above.
  for (const target of enemies(state)) target.hull = 0;
  ticks(state, 0.5);
  assert.equal(state.missionStatus, 'active', 'the alarm network is still offline');
  flyChapter(state);
  assert.equal(state.missionStatus, 'success');
  assert.ok(state.credits > credits, 'mission earns credits');
  const rewarded = state.credits;
  ticks(state, 0.5);
  assert.equal(state.credits, rewarded, 'completed missions cannot reward every tick');
  advanceMission(state);
  assert.equal(state.missionIndex, 1);
  assert.equal(state.missionStatus, 'active');
});

test('failed mission stops normal progression and retries the same chapter', () => {
  const state = createGame('spectre', 'story');
  state.hull = 0;
  ticks(state, 0.2);
  assert.equal(state.missionStatus, 'failed');
  advanceMission(state);
  assert.equal(state.missionIndex, 0);
  retryMission(state);
  assert.equal(state.missionIndex, 0);
  assert.equal(state.missionStatus, 'active');
  assert.ok(state.hull > 0, 'retry repairs/reallocates the player ship');
  assertFinite(state);
});

test('free roam switches sectors, targets real entities, and does not advance the story', () => {
  const state = createGame('spectre', 'free');
  assert.ok(SECTORS.length >= 2);
  const initialMission = state.missionIndex;
  selectSector(state, 1);
  assert.equal(state.mode, 'free');
  assert.equal(state.missionIndex, initialMission);
  assert.ok(state.entities.length > 0);
  cycleTarget(state);
  assert.ok(state.targetId, 'target cycling selects an entity');
  const target = [...state.entities, ...state.landmarks].find(e => e.id === state.targetId);
  assert.ok(target, 'target must exist');
  state.pos.copy(target.pos);
  state.velocity.set(0, 0, 0);
  scanTarget(state);
  assertFinite(state);
});

test('mixed control sequences keep transforms and resources sane over a sustained run', () => {
  const state = createGame('spectre', 'free');
  for (let i = 0; i < 10; i++) {
    for (const keys of [['w', 'shift'], ['a', 'r', 'q'], ['arrowright', 'fire'], ['s', 'd'], ['space']]) {
      ticks(state, 0.3, new Set(keys));
      assertFinite(state);
    }
  }
});


test('First Flight keyboard propulsion and firing clear the scouts, then the network needs the pilot', () => {
  const state = createGame('spectre', 'story');
  const events = ticks(state, 12, new Set(['w', 'fire']), s => s.missionStatus !== 'active');
  assert.equal(state.missionStatus, 'active');
  assert.equal(state.leg, 1);
  assert.equal(state.kills, 2);
  assert.ok(events.some(e => e.type === 'fire' && e.ownerId === 'player'));
  assert.ok(events.some(e => e.type === 'hit'));
  assert.ok(!events.some(e => e.type === 'mission-success'));
  assertFinite(state);
});

test('all eight authored chapter objectives resolve in order and final gate completes once', () => {
  const state = createGame('eclipse','story',0,{'enemy-lines':'trust'},'easy');
  for(let i=0;i<MISSIONS.length;i++){
    assert.equal(state.missionIndex,i);
    assert.equal(state.missionStatus,'active');
    flyChapter(state,'seal');
    if(state.missionStatus==='decision')flySignals(state,'pursuit');
    assert.equal(state.missionStatus,'success',state.objective);
    assert.ok(advanceMission(state));
  }
  assert.equal(state.missionStatus, 'complete');
  assert.equal(state.completedMissions.length, MISSIONS.length);
  assert.equal(state.storyChoices.gateway,'seal');
  assert.equal(state.credits,MISSIONS.reduce((sum,m)=>sum+m.reward,0));
  assert.equal(advanceMission(state),false);
});

test('idle pilots cannot win an escort or carrier defense on any difficulty',()=>{
  for(const difficulty of ['easy','medium','hard'])for(const chapter of [1,5,7]){
    const s=createGame('spectre','story',chapter,{},difficulty);
    ticks(s,245,NONE,g=>g.missionStatus!=='active');
    assert.ok(['failed','active'].includes(s.missionStatus));
    assert.equal(s.credits,0);
  }
});

test('a linked Eclipse ignores shots until its generators fall',()=>{
  const s=createGame('spectre','story',6);
  const boss=s.entities.find(e=>e.role==='boss');
  const generators=s.entities.filter(e=>e.role==='generator');
  assert.equal(generators.length,2);
  boss.pos.set(0,0,-240);
  selectTarget(s,boss.id);
  ticks(s,1.8,new Set(['fire']));
  assert.equal(boss.shield,boss.maxShield);
  for(const e of generators)e.hull=0;
  boss.shield=0;
  stepGame(s,[]);
  assert.equal(s.bossPhase,2);
  boss.hull=90;
  stepGame(s,[]);
  assert.equal(s.bossPhase,3);
  boss.hull=0;
  stepGame(s,[]);
  assert.equal(s.missionStatus,'success');
});

test('gateway waits for the convoy and only a completed crossing commits its ending',()=>{
  const s=createGame('spectre','story',7,{gateway:'seal'});
  assert.equal(chooseGateway(s,'open'),false);
  s.pos.copy(s.landmarks[0].pos);
  stepGame(s,[]);
  assert.equal(s.missionStatus,'active');
  s.leg=3;
  stepGame(s,[]);
  assert.equal(s.missionStatus,'gateway');
  assert.equal(chooseGateway(s,'invalid'),false);
  assert.ok(chooseGateway(s,'open'));
  assert.equal(s.storyChoices.gateway,'seal');
  retryMission(s);
  assert.equal(s.gatePolicy,null);
  assert.equal(s.storyChoices.gateway,'seal');
  assert.deepEqual(normalizeProgress({choices:{gateway:'other'}}).choices,{});
});

test('protected ally destruction independently fails escort and carrier defense', () => {
  for (const id of ['invasion', 'great-siege']) {
    const state = createGame('spectre', 'story', MISSIONS.findIndex(m => m.id === id));
    const ally = state.entities.find(e => ['carrier', 'escort'].includes(e.role));
    assert.ok(ally);
    ally.hull = 0;
    ticks(state, 0.1);
    assert.equal(state.missionStatus, 'failed');
  }
});

test('free-roam scan and docking require proximity, reward unique discoveries and restore the ship', () => {
  const state = createGame('spectre', 'free');
  const station = state.landmarks.find(l => l.kind === 'station');
  assert.equal(scanTarget(state), false);
  assert.equal(dock(state), false);
  assert.ok(selectTarget(state, station.id));
  state.pos.copy(station.pos);
  ticks(state, 2, new Set(['x']));
  assert.ok(state.scanned.has(station.id));
  assert.equal(state.credits, 85);
  ticks(state, 2, new Set(['x']));
  assert.equal(state.credits, 85, 'no repeated reward for the same discovery');
  state.hull = 43;
  state.shield = 20;
  state.energy = 10;
  ticks(state, 0.1, new Set(['c']));
  assert.equal(state.docked, true);
  assert.equal(state.hull, 100);
  assert.equal(state.shield, 100);
  assert.equal(state.energy, 100);
  ticks(state, 0.1, new Set(['w']));
  assert.equal(state.docked, false);
  assertFinite(state);
});

test('boost consumes energy and increases heat while boosting; brake accepts the browser Space key', () => {
  const state = createGame('spectre', 'free');
  ticks(state, 1, new Set(['w', 'shift']));
  assert.equal(state.boosting, true);
  assert.ok(state.boost < 100);
  assert.ok(state.energy < 100 && state.heat > 0);
  const speed = state.speed;
  ticks(state, 1, new Set([' ']));
  assert.equal(state.boosting, false);
  assert.ok(state.speed < speed);
  assertFinite(state);
});

test('different render cadence partitions produce equal fixed-step results', () => {
  const run = hz => {
    const state = createGame('spectre', 'free');
    for (const keys of [['w'], ['w', 'shift'], ['q', 'r'], ['space']]) {
      for (let i = 0; i < hz; i++) stepGame(state, new Set(keys), 1 / hz);
    }
    assertFinite(state);
    return state;
  };
  const base = run(60);
  for (const hz of [30, 120]) {
    const state = run(hz);
    assert.equal(state.tick, base.tick);
    assert.ok(state.pos.distanceTo(base.pos) < 1e-6);
    assert.ok(state.velocity.distanceTo(base.velocity) < 1e-6);
    assert.ok(state.q.angleTo(base.q) < 1e-6);
    assert.equal(state.energy, base.energy);
  }
});

test('extreme elapsed time is capped and non-finite mouse deltas cannot corrupt the ship', () => {
  const state = createGame('spectre', 'free');
  const initialTick = state.tick;
  aimMouse(state, NaN, Infinity);
  stepGame(state, new Set(['w']), 1000);
  assert.ok(state.tick - initialTick <= 12, 'no runaway catchup after background suspension');
  stepGame(state, new Set(['w']), NaN);
  assertFinite(state);
});


function flyChapter(state, policy='open') {
  const look=new Matrix4(), up=new Vector3(0,1,0);
  let shots=0, hits=0;
  for(let i=0; i<60*720; i++){
    if(state.missionStatus==='gateway')assert.ok(chooseGateway(state,policy));
    if(state.missionStatus!=='active')break;
    const guide=state.guide;
    const hostiles=enemies(state).filter(e=>e.role!=='boss'||!enemies(state).some(t=>t.role==='generator'));
    hostiles.sort((a,b)=>a.pos.distanceTo(state.pos)-b.pos.distanceTo(state.pos));
    let target=hostiles.find(e=>e.role==='torpedo')||hostiles.find(e=>e.pos.distanceTo(state.pos)<410);
    if(!target&&guide?.team==='enemy'&&guide.hull>0)target=guide;
    const keys=[];
    // Only orientation is idealized. Travel, braking, shots, scans and data
    // transfers still need to succeed under the regular flight rules.
    if(target){
      const range=target.pos.distanceTo(state.pos);
      const intercept=target.pos.clone().addScaledVector(target.velocity,range/440);
      state.q.setFromRotationMatrix(look.lookAt(state.pos,intercept,up));
      selectTarget(state,target.id);
      keys.push('fire',range>240?'w':' ');
    }else if(guide){
      const distance=guide.pos.distanceTo(state.pos);
      state.q.setFromRotationMatrix(look.lookAt(state.pos,guide.pos,up));
      const radius=guide.role==='escort'?150:guide.radius*.62;
      if(distance>radius)keys.push('w');
      else{
        keys.push(' ');
        if(getSnapshot(state).survey?.inRange&&!state.scanning)scanTarget(state);
      }
    }
    for(const event of stepGame(state,keys)){
      if(event.type==='fire'&&event.ownerId==='player')shots++;
      if(event.type==='hit')hits++;
    }
  }
  return {shots,hits};
}

test('a deterministic pilot completes the whole campaign via real weapons, travel and surveys', t => {
  const state = createGame('spectre', 'story');
  let shots=0, hits=0;
  for(const mission of MISSIONS){
    const flight=flyChapter(state);
    shots+=flight.shots;
    hits+=flight.hits;
    if(state.missionStatus==='decision')flySignals(state,'rescue');
    assert.equal(state.missionStatus,'success',mission.title+' · '+state.objective);
    t.diagnostic(mission.title+' · '+state.missionElapsed.toFixed(1)+'s');
    assertFinite(state);
    assert.ok(advanceMission(state));
  }
  assert.equal(state.missionStatus, 'complete');
  assert.equal(state.storyChoices.gateway,'open');
  assert.equal(state.credits,MISSIONS.reduce((total,m)=>total+m.reward,0));
  assert.ok(shots>0&&hits>0);
  assert.equal(state.completedMissions.length,MISSIONS.length);
});

test('a descending ship cannot tunnel through the approximate ocean collision boundary', () => {
  const state = createGame('spectre', 'free');
  state.entities = []; // isolate terrain contact from enemy fire
  state.pos.set(0, -230, 0);
  state.velocity.set(0, -115, 0);
  const events = ticks(state, 0.25, new Set(['v']));
  assert.ok(events.some(e => e.type === 'collision'));
  assert.ok(state.pos.y > -250, 'ship remains above the ocean boundary');
  assert.ok(state.shield < 100, 'impact applies damage');
  assertFinite(state);
});
test('a ship stays above the same Elysium island surface used by the renderer', () => {
  const state=createGame('spectre','free');state.entities=[];state.assist=false;
  const island=ELYSIUM_ISLANDS[0],surface=islandSurfaceAt(island.cx,island.cz);
  assert.ok(surface&&surface.y>-100,'the island rises above the ocean');
  state.pos.set(island.cx,surface.y+18,island.cz);
  state.velocity.set(0,-115,0);
  let hit=false;
  for(let i=0;i<35;i++){
    const events=stepGame(state,new Set(['v']),STEP);
    hit ||= events.some(e=>e.type==='collision'&&e.kind==='terrain');
    const beneath=islandSurfaceAt(state.pos.x,state.pos.z);
    if(beneath)assert.ok(state.pos.y>=beneath.y+state.ship.radius-.01,'ship hull does not enter the island terrain');
  }
  assert.ok(hit,'terrain impact is reported');
  assert.ok(state.shield<100,'terrain impact costs shields');
});

test('Lost Signals guides the pilot to the beacon even with the relay selected', () => {
  const state = createGame('spectre', 'story', 3);
  const relay = state.landmarks.find(l => l.id === 'relay');
  const beacon = state.landmarks.find(l => l.id === 'beacon');
  state.pos.copy(relay.pos);
  selectTarget(state, relay.id);
  assert.equal(getSnapshot(state).survey.inRange, false);
  assert.equal(scanTarget(state), false);
  assert.equal(state.targetId, beacon.id);
  state.pos.copy(beacon.pos);
  selectTarget(state, relay.id);
  assert.equal(getSnapshot(state).survey.inRange, true);
  assert.equal(scanTarget(state), true);
  ticks(state, .5);
  assert.ok(state.scanProgress > 0 && state.scanProgress < 1);
  state.pos.copy(relay.pos);
  ticks(state, STEP);
  assert.equal(state.scanning, false);
  assert.equal(state.missionStatus, 'active');
  state.pos.copy(beacon.pos);
  assert.equal(scanTarget(state), true);
  ticks(state, 2);
  assert.equal(state.missionStatus, 'decision');
  assert.equal(state.credits, 0);
  assert.ok(!state.scanned.has(relay.id));
  const tick = state.tick;
  ticks(state, 3, new Set(['w']));
  assert.equal(state.tick, tick, 'the world waits for the pilot’s decision');
  assert.equal(chooseSignalRoute(state, 'invalid'), false);
  assert.equal(advanceMission(state), false);
});

test('fleet ships survive save restoration and can thrust and fire in solo modes', () => {
  for (const ship of ['leviathan', 'wraith', 'ravager', 'executioner', 'eclipse']) {
    const restored = normalizeProgress({ship});
    assert.equal(restored.ship, ship);
    for (const mode of ['story', 'free']) {
      const state = createGame(restored.ship, mode);
      const origin = state.pos.clone();
      const events = ticks(state, .5, new Set(['w', 'fire']));
      assert.equal(state.shipId, ship);
      assert.ok(state.pos.distanceTo(origin) > 0);
      assert.ok(events.some(event => event.type === 'fire' && event.ownerId === 'player'));
    }
  }
});


test('a low flight camera clears the ridge and ocean while preserving altitude above them', () => {
  const {cx,cz}=ELYSIUM_ISLANDS[0];
  const ground=islandSurfaceAt(cx,cz).y;
  const camera=new Vector3(cx,ground-5,cz);
  clearElysiumSurface(camera);
  assert.ok(camera.y>ground);
  camera.set(0,-300,0);
  clearElysiumSurface(camera);
  assert.ok(camera.y>-247);
  camera.set(cx,ground+100,cz);
  clearElysiumSurface(camera);
  assert.equal(camera.y,ground+100);
});

test('holding boost through depletion gives a stable recharge interval', () => {
  const state = createGame('spectre', 'free');
  const switches = [];
  for (let frame = 0; frame < 600; frame++) {
    const previous = state.boosting;
    stepGame(state, ['w', 'shift']);
    if (previous !== state.boosting) switches.push(frame);
    assertFinite(state);
  }
  assert.equal(switches.length, 3);
  assert.ok(switches[2] - switches[1] >= 180);
  stepGame(state, ['w','shift',' ']);
  assert.equal(state.boosting, false);
});

test('camera framing stays fixed relative to a boosting ship between sim ticks', () => {
  const state = createGame('spectre', 'free');
  const camera = {position: new Vector3(), aspect: 16/9};
  const follow = createFlightCamera(camera);
  camera.aspect = 390/844;
  follow(state, 'chase', 12, 24, 5, STEP);
  assert.ok(camera.position.z - state.pos.z > 30, 'portrait leaves room for the wings');
  camera.aspect = 16/9;
  follow(state, 'chase', 12, 24, 5, STEP, true);
  for (const dt of [1/30, 1/60, 1/144]) {
    for (let i = 0; i < 85; i++) {
      stepGame(state, ['w','shift'], dt);
      const aim = follow(state, 'chase', 12, 24, 5, dt);
      assert.ok(camera.position.clone().sub(state.pos).distanceTo(new Vector3(0,5,24)) < 1e-8);
      assert.ok(aim.clone().sub(state.pos).distanceTo(new Vector3(0,.5,-25)) < 1e-8);
    }
  }
});

// Same ideal steering as the campaign pilot. Travel, repair, combat, carrier
// survival and data recovery still require the normal simulation inputs.
function flySignals(state, route) {
  assert.ok(chooseSignalRoute(state, route));
  const look = new Matrix4(), up = new Vector3(0, 1, 0);
  const {ship} = state.signals;
  for (let tick = 0; tick < 60 * 480 && state.missionStatus === 'active'; tick++) {
    const range = ship.pos.distanceTo(state.pos);
    const hostile = state.signals.phase === 'intercept' ? ship :
      enemies(state).find(e => e.pos.distanceTo(state.pos) < 420);
    const attack = hostile && (range < 300 || hostile === ship);
    const goal = attack ? hostile.pos.clone().addScaledVector(hostile.velocity, hostile.pos.distanceTo(state.pos)/440) : ship.pos;
    state.q.setFromRotationMatrix(look.lookAt(state.pos, goal, up));
    const keys = [];
    if (attack) {
      selectTarget(state, hostile.id);
      keys.push('fire', hostile.pos.distanceTo(state.pos) > 240 ? 'w' : ' ');
    } else {
      const close = ['repair', 'recover'].includes(state.signals.phase);
      keys.push(range > (close ? 60 : 140) ? 'w' : ' ');
    }
    stepGame(state, keys);
  }
  assert.equal(state.missionStatus, 'success', state.message + ' · ' + state.objective);
  assert.equal(state.storyChoices['lost-signals'], route);
  assertFinite(state);
}

for (const route of ['rescue','pursuit']) {
  test('Lost Signals ' + route + ' survives reload alongside Kade and changes the siege', t => {
    const state = createGame('spectre','story',3,{'enemy-lines':'trust'});
    state.pos.copy(state.landmarks[0].pos);
    ticks(state, 2, new Set(['x']));
    flySignals(state, route);
    t.diagnostic('Scripted ' + route + ' flight after scan: ' + state.missionElapsed.toFixed(1) + 's');
    assert.equal(state.credits, 450);
    const saved = normalizeProgress(JSON.parse(JSON.stringify({unlocked:5,choices:state.storyChoices})));
    const siege = createGame('spectre', 'story', 5, saved.choices);
    assert.ok(siege.entities.some(e=>e.id==='kade-wing'));
    assert.equal(siege.entities.some(e=>e.id==='nia-wing'), route==='rescue');
    assert.equal(siege.entities.filter(e=>e.revealed && e.cooldown>8).length, route==='pursuit'?2:0);
    retryMission(state);
    assert.equal(state.signals.route, route);
    assert.equal(state.signals.leg, 0);
    assert.equal(state.credits, 450);
  });
}

test('Lost Signals checkpoints preserve earned choices until the new route succeeds', () => {
  const old = {unlocked:5,choices:{'lost-signals':'rescue','enemy-lines':'jam'}};
  const progress = mergeProgress(old, {checkpoint:'pursuit'});
  assert.equal(mergeProgress(old,{checkpoint:'other'}).checkpoint, null);
  assert.equal(normalizeProgress({unlocked:1,checkpoint:'rescue'}).checkpoint, null);
  const state = createGame('titan', 'story', 3, progress.choices, 'hard');
  assert.equal(chooseSignalRoute(state,'pursuit'), false);
  assert.ok(resumeSignalRoute(state,progress.checkpoint));
  assert.equal(getSnapshot(state).survey,null);
  assert.equal(scanTarget(state),false);
  ticks(state, 35);
  assert.equal(state.missionStatus, 'failed');
  assert.match(state.message,/sensor range/);
  assert.equal(state.credits,0);
  assert.deepEqual(state.storyChoices,old.choices);
  retryMission(state);
  assert.equal(state.difficulty,'hard');
  assert.equal(state.signals.phase,'trace');
  assert.equal(state.hull,100);
  assert.equal(state.missionElapsed,0);
  selectMission(state,3);
  assert.ok(resumeSignalRoute(state,'rescue'));
  ticks(state,15);
  assert.equal(state.signals.phase,'repair','repair needs proximity');
  state.signals.ship.hull=0;
  stepGame(state,[]);
  assert.equal(state.missionStatus,'failed');
  assert.equal(state.credits,0);
  assert.equal(advanceMission(state),false);
});

test('retrying a signal checkpoint replays the same ambush after any prior flight time', () => {
  const state = createGame('spectre','story',3);
  assert.ok(resumeSignalRoute(state,'pursuit'));
  const fly = () => {
    ticks(state, 18);
    const [patrol] = enemies(state);
    assert.ok(patrol);
    return [patrol.pos.toArray(), patrol.q.toArray(), state.signals.ship.pos.toArray()];
  };
  const initial = fly();
  ticks(state, 2);
  retryMission(state);
  assert.deepEqual(fly(), initial);
});

test('a disabled courier still needs recovery, a repeat flight pays only once, and a jump fails', () => {
  const state = createGame('horizon', 'story', 3);
  assert.ok(resumeSignalRoute(state, 'pursuit'));
  const intercept = () => {
    const {ship} = state.signals;
    state.signals.phase = 'intercept';
    ship.team = 'enemy';
    ship.pos.set(-240, 150, 1277);
    return ship;
  };
  intercept();
  ticks(state, 1);
  assert.equal(state.missionStatus, 'failed');
  assert.equal(state.credits, 0);
  for (let replay = 0; replay < 2; replay++) {
    retryMission(state);
    const ship = intercept();
    ship.hull = 0;
    stepGame(state, []);
    assert.equal(state.signals.phase, 'recover');
    assert.equal(state.missionStatus, 'active');
    state.pos.copy(ship.pos);
    stepGame(state, []);
    assert.equal(state.missionStatus,'success');
    assert.equal(state.credits, 450);
    assert.equal(state.missionRewarded, replay === 0);
  }
});

test('each receiver can trigger a fresh ambush and an early kill changes the final order',()=>{
  const s=createGame('spectre','story',2);
  for(const e of enemies(s))e.hull=0;
  for(let i=0;i<3;i++){
    stepGame(s,[]);
    s.pos.copy(s.guide.pos);
    s.velocity.set(0,0,-119);
    stepGame(s,[]);
    assert.equal(enemies(s).length,2);
    assert.equal(s.alarm,true);
    for(const e of enemies(s))e.hull=0;
    ticks(s,6,new Set([' ']),state=>state.leg===i+1);
    assert.equal(s.leg,i+1);
    assert.equal(s.alarm,false);
  }
  stepGame(s,[]);
  assert.match(s.message,/Ravager is gone/);
  assert.equal(s.guide.id,'beacon');
});

test('siege torpedoes can hit the carrier or be intercepted and the next task starts immediately',()=>{
  const s=createGame('spectre','story',5);
  const carrier=s.entities.find(e=>e.role==='carrier');
  for(const e of enemies(s))e.hull=0;
  ticks(s,10.1);
  const torpedoes=enemies(s);
  assert.equal(torpedoes.length,2);
  assert.equal(s.guide.role,'torpedo');
  torpedoes[0].hull=0;
  ticks(s,20,NONE,state=>state.recharging);
  assert.equal(carrier.shield,carrier.maxShield-115);
  assert.equal(s.recharging,true);
  assert.equal(s.guide.name,'Power coupling');
  assert.ok(s.missionElapsed<30);
});

test('the convoy clears the actual gate before the final choice and a late crossing fails',()=>{
  const s=createGame('spectre','story',7);
  const tal=s.guide;
  for(let leg=1;leg<=3;leg++){
    for(const e of enemies(s))e.hull=0;
    tal.pos.copy(tal.destination);
    s.pos.copy(tal.pos);
    stepGame(s,[]);
    assert.equal(s.missionStatus,'active');
    assert.equal(s.leg,leg);
    if(s.leg<3)assert.equal(tal.arrived,false);
  }
  stepGame(s,[]);
  assert.equal(s.missionStatus,'gateway');
  assert.ok(tal.pos.distanceTo(s.landmarks[0].pos)<s.landmarks[0].radius);
  assert.ok(!s.entities.includes(tal));
  chooseGateway(s,'seal');
  stepGame(s,[]);
  s.pos.copy(s.guide.pos);
  ticks(s,5.1);
  assert.equal(s.guide.id,'gateway');
  ticks(s,91);
  assert.equal(s.missionStatus,'failed');
  assert.equal(s.storyChoices.gateway,undefined);
});

test('Aurora is lost if the pilot ignores the bomber after powering all four masts',()=>{
  const s=createGame('spectre','story',0);
  for(const e of enemies(s))e.hull=0;
  for(let tower=1;tower<=4;tower++){
    stepGame(s,[]);
    assert.equal(s.leg,tower);
    s.pos.copy(s.guide.pos);
    ticks(s,4.1,NONE,state=>state.leg>tower);
  }
  s.legTime=90;
  stepGame(s,[]);
  assert.equal(s.missionStatus,'failed');
  assert.match(s.message,/docking arm/);
  assert.equal(s.credits,0);
});

test('canyon interceptors and player stay above the same terrain when flying away from the corridor',async()=>{
  const {ridgeHeight}=await import('./novaTerrain.js');
  for(const [index,keys] of [[4,['d']],[2,['a','w','shift']]]){
    const state=createGame('spectre','story',index,{},'easy',{junior:true});
    for(let tick=0;tick<1200;tick++){
      stepGame(state,keys);
      for(const e of [state,...state.entities.filter(e=>!e.dead&&e.role==='interceptor')]){
        assert.ok(e.pos.y>=ridgeHeight(state.sector,e.pos.x,e.pos.z)+(e.radius||0)-.01);
      }
    }
  }
});

test('story volleys keep a centered aim, pay once and combine distinct timed cells', async () => {
  const {cyclePattern} = await import('./novaCombat.js');
  const s=createGame('spectre','story');
  s.assist=false;
  function fire(count) {
    s.shots=[];s.cooldown=0;s.energy=100;s.heat=0;
    const events=stepGame(s,['fire']);
    assert.equal(events.filter(e=>e.type==='fire'&&e.ownerId==='player').length,1);
    const volley=s.shots.filter(b=>b.ownerId==='player');
    assert.equal(volley.length,count);
    const direction=new Vector3();
    for(const shot of volley){
      assert.ok(Math.abs(shot.velocity.length()-440)<1e-8);
      direction.add(shot.velocity);
    }
    assert.ok(direction.normalize().distanceTo(new Vector3(0,0,-1).applyQuaternion(s.q))<1e-8);
    assertFinite(s);
    return volley;
  }
  const single=fire(1)[0];
  cyclePattern(s);
  const twin=fire(2);
  assert.ok(twin[0].pos.x<twin[1].pos.x);
  assert.ok(twin[0].velocity.equals(twin[1].velocity));
  cyclePattern(s);
  const fan=fire(3);
  assert.ok(fan[0].velocity.x<0&&fan[2].velocity.x>0);
  assert.equal(s.energy,95.2);
  const normalCooldown=s.cooldown;
  for(const pickup of s.powerups)pickup.pos.copy(s.pos);
  const collected=stepGame(s,[]);
  assert.equal(collected.filter(e=>e.type==='powerup').length,4);
  assert.equal(s.powerups.length,0);
  const spread=fire(5);
  assert.ok(spread[1].damage>fan[1].damage*1.5);
  assert.ok(s.cooldown<normalCooldown);
  assert.ok(s.energy>95.2);
  assert.equal(getSnapshot(s).combat.bolts,5);
  cyclePattern(s);
  assert.ok(fire(3)[0].damage>single.damage);
  s.splitterSeconds=s.weaponBoostSeconds=s.rapidSeconds=STEP;
  assert.equal(fire(1)[0].damage,single.damage);
  assert.equal(s.cooldown,s.ship.fireRate);
  s.entities[0].hull=0;
  stepGame(s,[]);
  assert.equal(s.powerups.length,1);
  s.pos.copy(s.powerups[0].pos);
  stepGame(s,[]);
  assert.equal(s.rapidSeconds,20);
  stepGame(s,[]);
  assert.equal(s.powerups.length,0);
  cyclePattern(s);
  retryMission(s);
  assert.equal(s.rapidSeconds,0);
  assert.equal(getSnapshot(s).combat.pattern,'Pulse');
  assert.equal(s.powerups.length,4);
});

test('combat focus reacts only to closing hostiles and the camera never changes aim', async () => {
  const {focusBank,combatRate,updateFocus}=await import('./novaCombat.js');
  const {hullAttitude}=await import('./novaCamera.js');
  const s=createGame('titan','story',0,{},'hard');
  const e=s.entities[0];
  s.entities=[e];
  for(const side of [-1,1]){
    s.focus={side:0,ticks:0,lockout:0};
    e.pos.set(40*side,0,-90);
    e.velocity.set(0,0,-70);
    updateFocus(s);
    assert.equal(s.focus.ticks,0);
    e.velocity.z=70;
    for(let i=0;i<=12;i++)updateFocus(s);
    assert.equal(s.focus.side,side);
    assert.equal(focusBank(s),-side);
    assert.ok(Math.abs(combatRate(s)-.45)<1e-8);
    const before=s.q.clone();
    const bank=hullAttitude(s,s.q.clone());
    assert.ok(Math.sign(bank.z)===-side);
    assert.ok(hullAttitude(s,s.q.clone(),true).equals(before));
    assert.ok(s.q.equals(before));
    for(let i=0;i<90;i++)updateFocus(s);
    assert.equal(combatRate(s),1);
    assert.equal(s.focus.ticks,0);
  }
  retryMission(s);
  s.focusEnabled=false;
  ticks(s,3,['w']);
  assert.equal(combatRate(s),1);
  assert.equal(s.focus.lockout,0);
});

test('combat time is cadence independent and excludes free flight, racing and co-op', async () => {
  const {runFlightClock,cyclePattern}=await import('./novaCombat.js');
  const simulate=(fps,mode)=>{
    const s=createGame('spectre',mode);
    cyclePattern(s);
    let lowest=1;
    for(let i=0;i<fps*4;i++){
      runFlightClock(s,1/fps,STEP,step=>{
        stepGame(s,['w'],step);
        lowest=Math.min(lowest,getSnapshot(s).combat?.rate??1);
      });
    }
    return {ticks:s.tick,position:s.pos.toArray(),pattern:s.pattern,lowest};
  };
  const slow=simulate(30,'story');
  assert.ok(slow.ticks<225&&slow.lowest<.5);
  assert.deepEqual(slow,simulate(60,'story'));
  assert.deepEqual(slow,simulate(120,'story'));
  for(const mode of ['free','race','multiplayer']){
    const other=simulate(60,mode);
    assert.equal(other.lowest,1);
    assert.equal(other.ticks,240);
    assert.equal(other.pattern,0);
  }
});

test('Lin’s battery transfer commits only on success and changes both convoy flights', async () => {
  const {divertToLin}=await import('./novaCampaign.js');
  assert.deepEqual(normalizeProgress({choices:{'first-flight':'unknown'}}).choices,{});
  for(const route of ['wing','shield']){
    const s=createGame('spectre','story',0,{},'medium',{junior:true});
    assert.equal(divertToLin(s),false);
    for(const e of enemies(s))e.hull=0;
    function hold(){
      stepGame(s,[]);
      s.pos.copy(s.guide.pos);
      s.velocity.set(0,0,0);
      ticks(s,5.2,[' ']);
    }
    hold();hold();
    assert.equal(getSnapshot(s).linChoice,'shield');
    assert.ok(divertToLin(s));
    assert.equal(getSnapshot(s).linChoice,'wing');
    if(route==='shield')assert.ok(divertToLin(s));
    hold();
    assert.equal(s.linOutcome,route);
    assert.equal(divertToLin(s),false);
    assert.equal(s.storyChoices['first-flight'],undefined);
    if(route==='wing')hold();
    hold();
    for(const e of enemies(s))e.hull=0;
    hold();
    assert.equal(s.missionStatus,'success');
    const {choices}=normalizeProgress(JSON.parse(JSON.stringify({choices:s.storyChoices})));
    assert.equal(choices['first-flight'],route);
    for(const index of [1,7]){
      const run=createGame('titan','story',index,choices,'hard');
      assert.equal(run.entities.find(e=>e.role==='escort').maxShield,route==='shield'?220:155);
      assert.equal(run.entities.some(e=>e.id==='lin-wing'),route==='wing');
      ticks(run,2,['w']);
      assertFinite(run);
    }
    retryMission(s);
    assert.equal(s.linOutcome,null);
    assert.equal(s.storyChoices['first-flight'],route);
    assert.equal(s.pilot.stars,3);
  }
});

test('quiet passage across all three receivers bypasses only the first relay patrol', () => {
  for(const quiet of [false,true]){
    const s=createGame('spectre','story',2,{},'medium',{junior:true});
    for(const e of enemies(s))e.hull=0;
    for(let i=0;i<3;i++){
      stepGame(s,[]);
      s.pos.copy(s.guide.pos);
      if(!quiet&&i===1){
        s.velocity.set(0,0,-119);
        stepGame(s,[]);
        for(const e of enemies(s))e.hull=0;
      }
      ticks(s,6,[' '],state=>state.leg===i+1);
    }
    stepGame(s,[]);
    s.pos.copy(s.guide.pos);
    stepGame(s,[]);
    assert.equal(s.missionStatus,'success');
    const {choices}=normalizeProgress({choices:s.storyChoices});
    assert.equal(choices.shadows,quiet?'ghost':'traced');
    const relay=createGame('spectre','story',4,choices,'medium',{junior:true});
    for(const e of enemies(relay))e.hull=0;
    relay.scanned.add('relay');
    for(let i=1;i<=2;i++){
      stepGame(relay,[]);
      relay.pos.copy(relay.guide.pos);
      ticks(relay,7,[' '],state=>state.leg===i+1);
      assert.equal(enemies(relay).length,i===1&&quiet?0:2);
      for(const e of enemies(relay))e.hull=0;
    }
    retryMission(s);
    assert.equal(s.alarmsRaised,0);
  }
});

for(const [difficulty,route,policy] of [['easy','rescue','open'],['hard','pursuit','seal']]){
  test('all eight chapters on '+difficulty+' with '+route+' and '+policy,()=>{
    const s=createGame('spectre','story',0,{},difficulty);
    for(const mission of MISSIONS){
      flyChapter(s,policy);
      if(s.missionStatus==='decision')flySignals(s,route);
      assert.equal(s.missionStatus,'success',mission.title+' · '+s.objective+' · '+s.message);
      assertFinite(s);
      assert.ok(advanceMission(s));
    }
    assert.equal(s.missionStatus,'complete');
    assert.equal(s.storyChoices.gateway,policy);
  });
}

test('solo kill slowdown, drifting wreckage and recovery are independent of render rate',async()=>{
  const {runFlightClock}=await import('./novaCombat.js');
  function flight(mode,fps,enabled=true,owner='player'){
    const s=createGame('spectre',mode);
    const victim=s.entities.find(e=>e.role==='interceptor');
    victim.hull=0;victim.hitBy=owner;victim.velocity.set(12,0,0);
    s.focusEnabled=enabled;
    const events=stepGame(s,NONE,STEP);
    const confirmed=owner==='player';
    assert.equal(events.find(e=>e.type==='destroyed').confirmed,confirmed);
    const fx=s.effects.find(e=>e.breakup);
    // All destroyed fighters break up. Only a personal kill triggers slow motion.
    assert.equal(fx?.unitId,victim.id);
    assert.ok(fx.orientation.equals(victim.q));
    if(confirmed)assert.ok(s.powerups.find(p=>p.id==='salvage-'+victim.id).revealAt>s.time);
    assert.equal(getSnapshot(s).feedback.rate,enabled&&confirmed?.35:1);
    const start=fx?.pos.x;
    let ticks=0;
    for(let i=0;i<fps;i++)runFlightClock(s,1/fps,STEP,dt=>{ticks++;stepGame(s,NONE,dt)});
    if(fx)assert.ok(Math.abs(fx.pos.x-start-12*ticks*STEP)<1e-8);
    assert.equal(getSnapshot(s).feedback.rate,1);
    assert.equal(s.kills,1);
    assert.ok(s.powerups.some(p=>p.kind==='rapid'));
    return ticks;
  }
  for(const mode of ['story','free']){
    const ticks=flight(mode,30);
    assert.ok(ticks<60);
    assert.equal(flight(mode,60),ticks);
    assert.equal(flight(mode,120),ticks);
    assert.equal(flight(mode,60,false),60);
    assert.equal(flight(mode,60,true,'ally'),60);
  }
});

test('free roam splitter pickup fires extra bolts and expires on the simulation clock',()=>{
  const s=createGame('spectre','free');
  s.powerups.find(p=>p.kind==='splitter').pos.copy(s.pos);
  stepGame(s,new Set(['fire']),STEP);
  assert.equal(s.shots.filter(b=>b.team==='player').length,3);
  assert.equal(getSnapshot(s).feedback.splitter,25);
  s.splitterSeconds=STEP;
  stepGame(s,NONE,STEP);
  assert.equal(getSnapshot(s).feedback.splitter,0);
});
