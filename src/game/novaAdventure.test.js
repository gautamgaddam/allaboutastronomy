import assert from 'node:assert/strict';
import test from 'node:test';
import {pilotProfile, refund, upgrade} from './novaAdventure.js';

import {createGame, retryMission, stepGame} from './novaSim.js';

function launch(mode, pilot = {}, sector = 0) {
  return createGame('spectre', mode, sector, {}, 'medium', pilot);
}

function fly(s, ticks, keys = []) {
  for (let i = 0; i < ticks; i++) stepGame(s, keys);
}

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
  assert.deepEqual(refund(next),start);
  const max = {...next, stars: 100};
  assert.deepEqual(upgrade(max, 'engine'), max);
});

test('paid upgrades improve actual thrust, recharge and shot damage in solo flights only', () => {
  const pilot = ['engine', 'shield', 'guns'].reduce(upgrade, pilotProfile({stars: 9}));
  assert.equal(pilot.stars, 0);
  const base = launch('story'), tuned = launch('story', pilot);
  for (const s of [base, tuned]) {
    s.shield = 0;
    stepGame(s, ['w', 'f']);
  }
  assert.ok(Math.abs(tuned.speed / base.speed - 1.1) < 1e-9);
  assert.ok(Math.abs(tuned.shield / base.shield - 1.3) < 1e-9);
  assert.ok(Math.abs(tuned.shots[0].damage / base.shots[0].damage - 1.15) < 1e-9);
  retryMission(tuned);
  assert.equal(tuned.ship.speed, base.ship.speed * 1.1);

});

test('junior pilots automatically engage nearby hostiles and withstand incoming fire', () => {
  for (const junior of [true, false]) {
    const s = launch('story', {junior});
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
    fly(s, 60);
    assert.equal(enemy.shield < enemy.maxShield, junior);
  }
});
