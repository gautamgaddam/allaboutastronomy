import assert from 'node:assert/strict';
import test from 'node:test';
import { Matrix4, Vector3 } from 'three';
import {
  createGame, stepGame, selectMission, setMissionApproach, advanceMission, retryMission,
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


test('First Flight can be won through normal keyboard propulsion and firing', () => {
  const state = createGame('spectre', 'story');
  const events = ticks(state, 12, new Set(['w', 'fire']), s => s.missionStatus !== 'active');
  assert.equal(state.missionStatus, 'success', 'opening encounter should be playable');
  assert.equal(state.kills, 2);
  assert.ok(events.some(e => e.type === 'fire' && e.ownerId === 'player'));
  assert.ok(events.some(e => e.type === 'hit'));
  assert.ok(events.some(e => e.type === 'mission-success'));
});

test('all eight authored chapter objectives resolve in order and final gate completes once', () => {
  const state = createGame('spectre', 'story');
  const clear = () => { for (const target of enemies(state)) target.hull = 0; };
  for (let i = 0; i < MISSIONS.length; i++) {
    assert.equal(state.missionIndex, i);
    assert.equal(state.missionStatus, 'active');
    const m = MISSIONS[i];
    if (m.kind === 'escort') {
      assert.ok(enemies(state).length > 0);
      ticks(state, 0.1);
      assert.equal(state.missionStatus, 'active', 'the transport has not docked');
      const transport = state.entities.find(e => e.role === 'escort');
      transport.pos.copy(transport.destination);
      ticks(state, 0.2);
      assert.ok(state.escortArrived);
      assert.ok(enemies(state).length > 0, 'escort can finish without destroying every attacker');
    } else if (m.kind === 'breakthrough') {
      const blocker = state.entities.find(e => e.id === 'corridor-blocker');
      assert.ok(blocker);
      blocker.hull = 0;
      ticks(state, 0.1);
      assert.equal(state.missionStatus, 'active', 'opening the corridor alone is insufficient');
      const rally = state.landmarks.find(l => l.id === m.landmark);
      state.pos.copy(rally.pos);
      ticks(state, 0.1);
      assert.ok(enemies(state).length > 0, 'remaining patrols are optional');
    } else if (m.kind === 'scan') {
      assert.ok(enemies(state).length > 0);
      ticks(state, 0.1);
      assert.equal(state.missionStatus, 'active', 'a survey needs data');
      const landmark = state.landmarks.find(l => l.id === m.landmark);
      assert.ok(selectTarget(state, landmark.id));
      assert.equal(scanTarget(state), false, 'cannot scan from outside the survey range');
      state.pos.copy(landmark.pos);
      ticks(state, 2, new Set(['x']));
      assert.ok(state.scanned.has(landmark.id));
      assert.ok(enemies(state).length > 0, 'a scan can succeed while the patrol remains');
    } else if (m.kind === 'defend') {
      assert.ok(state.entities.find(e => e.id === 'aurora-carrier'));
      clear();
      ticks(state, m.holdSeconds - 1);
      assert.equal(state.missionStatus, 'active', 'clearing enemies cannot bypass the hold timer');
      ticks(state, 1.2);
    } else if (m.kind === 'boss') {
      const boss = state.entities.find(e => e.id === 'eclipse-boss');
      boss.shield = 0; ticks(state, 0.1);
      assert.equal(state.bossPhase, 2);
      assert.equal(state.missionStatus, 'active');
      boss.hull = 90; ticks(state, 0.1);
      assert.equal(state.bossPhase, 3);
      assert.equal(state.missionStatus, 'active');
      boss.hull = 0; ticks(state, 0.1);
      assert.ok(enemies(state).length > 0, 'escorts remain when the boss is disabled');
    } else if (m.kind === 'arrival') {
      ticks(state, 0.1);
      assert.equal(state.missionStatus, 'active', 'gateway arrival is not automatic');
      const gateway = state.landmarks.find(l => l.id === m.landmark);
      state.pos.copy(gateway.pos);
      ticks(state, 0.1);
    } else {
      clear(); ticks(state, 0.1);
    }
    assert.equal(state.missionStatus, 'success', m.title);
    assert.ok(state.completedMissions.includes(m.id));
    assert.ok(advanceMission(state));
  }
  assert.equal(state.missionStatus, 'complete');
  assert.equal(state.completedMissions.length, MISSIONS.length);
  const reward = MISSIONS.reduce((sum, m) => sum + m.reward, 0);
  assert.equal(state.credits, reward, 'every chapter pays exactly once');
  assert.equal(advanceMission(state), false);
  assert.equal(state.credits, reward);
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


test('a deterministic pilot completes the whole campaign via real weapons, travel and surveys', () => {
  const state = createGame('spectre', 'story');
  const look = new Matrix4(), up = new Vector3(0, 1, 0);
  let shotCount = 0, hitCount = 0;
  for (let chapter = 0; chapter < MISSIONS.length; chapter++) {
    for (let i = 0; i < 60 * 120 && state.missionStatus === 'active'; i++) {
      const mission = MISSIONS[state.missionIndex];
      const live = enemies(state).sort((a, b) => a.pos.distanceTo(state.pos) - b.pos.distanceTo(state.pos));
      const target = mission.kind === 'breakthrough'
        ? live.find(e => e.id === 'corridor-blocker')
        : mission.kind === 'boss'
          ? live.find(e => e.id === 'eclipse-boss')
          : mission.kind === 'scan' || mission.kind === 'arrival' ? null : live[0];
      const keys = [];
      // Idealized auto-aim removes dependence on human steering skill. This does not
      // modify health, rewards, mission flags, positions, velocities or objectives.
      if (target) {
        const range = target.pos.distanceTo(state.pos);
        const intercept = target.pos.clone().addScaledVector(target.velocity, range / 440);
        state.q.setFromRotationMatrix(look.lookAt(state.pos, intercept, up));
        selectTarget(state, target.id);
        keys.push('fire', range > 220 ? 'w' : range < 75 ? 's' : ' ');
      } else if (mission.landmark &&
        (mission.kind === 'breakthrough' || !state.scanned.has(mission.landmark))) {
        const landmark = state.landmarks.find(l => l.id === mission.landmark);
        selectTarget(state, landmark.id);
        state.q.setFromRotationMatrix(look.lookAt(state.pos, landmark.pos, up));
        if (state.pos.distanceTo(landmark.pos) > landmark.radius * 0.65) keys.push('w');
        else {
          keys.push(' ');
          if (mission.kind === 'scan' && !state.scanning) scanTarget(state);
        }
      } else {
        keys.push(' ');
      }
      for (const event of stepGame(state, new Set(keys), STEP)) {
        if (event.type === 'fire' && event.ownerId === 'player') shotCount++;
        if (event.type === 'hit') hitCount++;
      }
    }
    assert.equal(state.missionStatus, 'success', MISSIONS[chapter].title + ': ' + state.message);
    assertFinite(state);
    assert.ok(advanceMission(state));
  }
  assert.equal(state.missionStatus, 'complete');
  assert.equal(state.credits, MISSIONS.reduce((total, m) => total + m.reward, 0));
  assert.ok(shotCount > 0 && hitCount > 0);
  assert.equal(state.completedMissions.length, MISSIONS.length);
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
  assert.equal(state.missionStatus, 'success');
  assert.ok(!state.scanned.has(relay.id));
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
