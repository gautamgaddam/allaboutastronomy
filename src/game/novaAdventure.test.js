import assert from 'node:assert/strict';
import test from 'node:test';
import {GATE_RADIUS, guideRace, PORTS, land, pilotProfile, specimens, travel, upgrade} from './novaAdventure.js';
import {createGame, getSnapshot, retryMission, stepGame} from './novaSim.js';

function launch(mode, pilot = {}, sector = 0) {
  return createGame('spectre', mode, sector, {}, 'medium', pilot);
}

function fly(s, ticks, keys = []) {
  for (let i = 0; i < ticks; i++) stepGame(s, keys);
}

test('each race holds the start, disables weapons and lets all rivals finish without player input', () => {
  for (const sector of PORTS.keys()) {
    const s = launch('race', {}, sector);
    const start = s.pos.clone();
    assert.equal(s.sector, sector);
    assert.equal(s.race.racers.length, 3);
    assert.equal(s.race.gates.length, 9);
    assert.equal(travel(s, 1), false);
    assert.equal(land(s), false);
    fly(s, 150, ['w', 'shift', 'fire']);
    assert.deepEqual(s.pos, start);
    assert.equal(s.race.elapsed, 0);
    fly(s, 1800, ['fire', 'mouse0', 'f']);
    assert.equal(s.shots.length, 0);
    assert.equal(s.race.index, 0);
    assert.equal(s.race.place, 4);
    assert.equal(s.pilot.stars, 0);
    for (const rival of s.race.racers) {
      assert.equal(rival.gate, s.race.gates.length, rival.name);
      assert.ok(rival.finished > 0 && rival.finished <= s.race.elapsed);
    }
  }
});

test('junior guidance clears every gate in order, pays once and keeps the fastest time per course', () => {
  for (const sector of PORTS.keys()) {
    const s = launch('race', {junior: true, stars: 2}, sector);
    const r = s.race;
    const passed = [];
    for (let i = 0; i < 2400 && s.missionStatus === 'active'; i++) {
      const gate = r.gates[r.index];
      assert.equal(s.guide, gate);
      const events = stepGame(s, []);
      if (events.some(e => e.type === 'scan')) {
        assert.ok(s.pos.distanceTo(gate.pos) < GATE_RADIUS + 3);
        passed.push(r.index);
      }
    }
    assert.deepEqual(passed, [1,2,3,4,5,6,7,8,9]);
    assert.equal(s.missionStatus, 'finished');
    assert.equal(r.place, 1);
    assert.equal(r.record, true);
    assert.equal(s.pilot.best[sector], r.elapsed);
    assert.equal(s.pilot.best.filter(Boolean).length, 1);
    fly(s, 60, ['w']);
    assert.equal(getSnapshot(s).stars, 6);
    retryMission(s);
    assert.equal(s.race.index, 0);
    fly(s, 300, [' ']);
    fly(s, 2400);
    assert.equal(s.missionStatus, 'finished');
    assert.equal(s.race.record, false);
    assert.equal(s.pilot.best[sector], r.elapsed);
  }
});

test('missing a gate recenters the player before that gate and permits a second approach', () => {
  const s = launch('race');
  fly(s, 190);
  const gate = s.guide.pos.clone();
  s.pos.copy(gate);
  s.pos.x += GATE_RADIUS + 1;
  s.pos.z += .5;
  s.velocity.set(0, 0, -100);
  stepGame(s, ['arrowleft']);
  assert.equal(getSnapshot(s).race.missed, true);
  assert.equal(s.race.index, 0);
  assert.equal(s.pos.x, gate.x);
  assert.equal(s.pos.y, gate.y);
  assert.ok(s.pos.z > gate.z);
  assert.equal(s.velocity.length(), 0);
  assert.equal(s.angularVelocity.length(), 0);
  fly(s, 120, ['w']);
  assert.equal(getSnapshot(s).race.missed, false);
  assert.equal(s.race.index, 1);
  assert.equal(s.guide, s.race.gates[1]);
});

test('profile validation limits upgrades and rejects malformed progress and times', () => {
  const p = pilotProfile({stars: -1, samples: NaN, chapters: -1, junior: 'true',
    engine: 45, guns: -2, shield: .5, best: [Infinity, -3, 21.3]});
  assert.deepEqual(p, {...pilotProfile(), engine: 3, best: [null, null, 21.3]});
  const start = pilotProfile({stars: 20});
  assert.deepEqual(upgrade(start, 'unknown'), start);
  assert.equal(upgrade(p, 'guns').guns, 0);
  let next = start;
  for (const [level, stars] of [[1,17], [2,12], [3,5]]) {
    next = upgrade(next, 'engine');
    assert.equal(next.engine, level);
    assert.equal(next.stars, stars);
  }
  assert.equal(start.stars, 20);
  const max = {...next, stars: 100};
  assert.deepEqual(upgrade(max, 'engine'), max);
});

test('paid upgrades improve actual thrust, recharge and shot damage in solo flights only', () => {
  const pilot = ['engine', 'shield', 'guns'].reduce(upgrade, pilotProfile({stars: 9}));
  assert.equal(pilot.stars, 0);
  const base = launch('free'), tuned = launch('free', pilot);
  for (const s of [base, tuned]) {
    s.shield = 0;
    stepGame(s, ['w', 'f']);
  }
  assert.ok(Math.abs(tuned.speed / base.speed - 1.1) < 1e-9);
  assert.ok(Math.abs(tuned.shield / base.shield - 1.3) < 1e-9);
  assert.ok(Math.abs(tuned.shots[0].damage / base.shots[0].damage - 1.15) < 1e-9);
  retryMission(tuned);
  assert.equal(tuned.ship.speed, base.ship.speed * 1.1);
  const multiplayer = launch('multiplayer', {...pilot, junior: true});
  assert.equal(multiplayer.junior, false);
  assert.deepEqual(multiplayer.ship, base.ship);
});

test('junior pilots automatically engage nearby hostiles and withstand incoming fire', () => {
  for (const junior of [true, false]) {
    const s = launch('free', {junior});
    const enemy = s.entities.find(e => e.team === 'enemy');
    s.entities = [enemy];
    enemy.pos.copy(s.pos);
    enemy.pos.z -= 140;
    s.shots.push({team:'enemy', ownerId:enemy.id, damage:120, life:1,
      pos:s.pos.clone(), prev:s.pos.clone(), velocity:s.velocity.clone()});
    const events = stepGame(s, []);
    assert.equal(events.some(e => e.type === 'fire' && e.ownerId === 'player'), junior);
    assert.equal(s.shield, junior ? 100 : 0);
    assert.equal(s.hull, junior ? 100 : 80);
    fly(s, 30);
    assert.equal(enemy.shield < enemy.maxShield, junior);
  }
});

test('jump preserves fixed-step timing and blocks simultaneous landing and travel', () => {
  for (const hz of [30, 60, 144]) {
    const s = launch('free', {stars: 7, engine: 1});
    assert.equal(travel(s, 99), false);
    assert.equal(travel(s, 1), true);
    assert.equal(travel(s, 2), false);
    assert.equal(land(s), false);
    for (let i = 0; i < 2 * hz; i++) stepGame(s, [], 1 / hz);
    assert.equal(s.tick, 120, `${hz} Hz jump`);
    assert.equal(s.transit, null);
    assert.equal(s.sector, 1);
    assert.equal(s.port.name, PORTS[1].name);
    assert.equal(s.pilot.stars, 7);
    assert.equal(s.pilot.engine, 1);
  }
});

function visitSamples(s) {
  for (const point of specimens(s.sector)) {
    for (let i = 0; i < 180; i++) {
      const dx = point.x - s.surface.x, dy = point.y - s.surface.y;
      if (Math.hypot(dx, dy) < 1) break;
      const keys = [];
      if (Math.abs(dx) > .5) keys.push(dx > 0 ? 'd' : 'a');
      if (Math.abs(dy) > .6) keys.push(dy > 0 ? 's' : 'w');
      stepGame(s, keys);
    }
    assert.ok(Math.hypot(point.x - s.surface.x, point.y - s.surface.y) < 1);
    assert.ok(s.pilot.samples & point.bit);
  }
}

test('landing repairs the ship and rover discoveries pay once across takeoff, jumps and reloads', () => {
  const s = launch('free');
  const entry = s.pos.clone();
  s.pos.z += 800;
  assert.equal(land(s), false);
  s.pos.copy(entry);
  for (const sector of PORTS.keys()) {
    if (sector) {
      assert.ok(travel(s, sector));
      fly(s, 120);
    }
    s.hull = s.shield = 20;
    assert.ok(land(s));
    assert.equal(land(s), false);
    assert.equal(s.transit.kind, 'landing');
    fly(s, 245);
    assert.ok(s.surface);
    assert.equal(s.hull, 100);
    assert.equal(s.shield, 100);
    assert.equal(s.speed, 0);
    assert.equal(travel(s, 1), false);
    visitSamples(s);
    assert.equal(s.pilot.stars, (sector + 1) * 6);
    assert.ok(land(s));
    assert.equal(s.transit.kind, 'takeoff');
    fly(s, 160);
    assert.equal(s.surface, null);
    assert.ok(s.pos.distanceTo(entry) < 1e-8);
  }
  const restored = launch('free', JSON.parse(JSON.stringify(s.pilot)));
  assert.equal(restored.pilot.samples, 0b111111111);
  assert.ok(land(restored));
  fly(restored, 245);
  visitSamples(restored);
  assert.equal(getSnapshot(restored).stars, 18);
});

test('Gate Run rivals need a forward crossing inside the disk and recover on a miss', () => {
  const s = launch('race');
  const [behind, skim, miss] = s.race.racers;
  const gate = s.guide.pos;
  behind.pos.copy(gate);
  behind.pos.z -= 1;
  // Same small time to cross, opposite lateral velocities. The final
  // positions lie on the opposite side of the rim from the intersections.
  for (const [ship, direction] of [[skim, 1], [miss, -1]]) {
    ship.pos.copy(gate);
    ship.pos.z += 0.1;
    ship.pos.x += GATE_RADIUS - 0.5 * direction;
    ship.velocity.set(90 * direction, 0, -90);
  }
  guideRace(s, new Set(), 1 / 60);
  assert.equal(behind.gate, 0);
  assert.equal(skim.gate, 1);
  assert.equal(miss.gate, 0);
  assert.ok(miss.pos.z > gate.z);
  assert.equal(miss.velocity.length(), 0);
});
