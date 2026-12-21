import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceRace, stepRace, createRace, raceHUD, LAPS} from './sim.js';
import {recordFinish, normalizeGarage, stats, PARTS} from './garage.js';
import {sample, circuit, FORK, GATES} from './tracks.js';

const profile = normalizeGarage();
function start(id = 0, options = {}) {
  const race = createRace(id, {...profile, ...options});
  for (let i = 0; i < 180; i++) stepRace(race, {boost: true, steer: 1});
  assert.equal(race.tick, 0);
  assert.equal(race.racers[0].v, 0);
  return race;
}

test('replay stays identical at 30, 60 and 120 FPS including drift and heat', () => {
  function simulate(hz) {
    const r = start(1);
    for (let i = 0; i < 24 * hz; i++)
      advanceRace(r, 1 / hz, {
        throttle: true,
        steer: Math.floor(i / hz) % 2 ? -0.38 : 0.38,
        boost: i / hz < 9,
        drift: i / hz >= 6,
      });
    return r.racers;
  }
  const baseline = simulate(60);
  assert.deepEqual(simulate(30), baseline);
  assert.deepEqual(simulate(120), baseline);
  const r = start();
  advanceRace(r, Infinity, {});
  advanceRace(r, 999, {steer: NaN});
  assert.equal(r.tick, 7);
  assert.ok(Number.isFinite(r.racers[0].x));
});

test('heat cuts boost after five seconds, cools to 40%, and respects surface modifiers', () => {
  const r = start(),
    p = r.racers[0];
  for (let i = 0; i < 300; i++) stepRace(r, {boost: true});
  assert.equal(p.locked, true);
  assert.equal(p.boost, false);
  assert.equal(Math.round(p.heat), 100);
  for (let i = 0; i < 239; i++) stepRace(r, {boost: true});
  assert.equal(p.locked, true);
  stepRace(r, {boost: true});
  assert.equal(p.locked, false);
  stepRace(r, {boost: true});
  assert.equal(p.boost, true);
  for (const [id, t, loss] of [
    [0, 0.23, 30],
    [0, 0.4, 15],
    [2, 0.3, 4],
  ]) {
    const game = start(id),
      q = game.racers[0];
    q.s = game.track.length * t;
    q.heat = 60;
    for (let i = 0; i < 60; i++) stepRace(game);
    assert.ok(Math.abs(q.heat - (60 - loss)) < 1e-5);
  }
});

test('a left entry takes a shorter route and passes the same ordered gate', () => {
  function run(x) {
    const r = start(),
      p = r.racers[0];
    p.s = FORK - 1;
    p.x = x;
    p.v = 96;
    stepRace(r, {throttle: true});
    assert.equal(p.express, x < -8);
    for (let i = 0; i < 350; i++) stepRace(r, {throttle: true});
    assert.equal(p.gate, 1);
    assert.equal(p.express, false);
    return p.s;
  }
  assert.ok(run(-14) > run(1) + 15);
});

test('boosted contact with walls and mine barriers deflects instead of tunneling', () => {
  const r = start(1, {craft: 2, parts: {Engine: 'engine'}}),
    p = r.racers[0];
  const obstacle = r.track.obstacles[0];
  p.s = obstacle.s - 5.1;
  p.x = obstacle.x;
  p.v = 145;
  stepRace(r, {boost: true});
  assert.ok(p.v < 90 && Math.abs(p.x - obstacle.x) >= 7 && p.hit > 0);
  p.s += 50;
  p.x = 18.79;
  p.hit = 0;
  p.vx = 26;
  p.v = 130;
  stepRace(r, {boost: true, steer: 1});
  assert.ok(p.x <= 18.8 && p.vx < 0 && p.v < 110);
});

test('out of order gates cannot count, held recovery costs two seconds without extra progress', () => {
  const r = start(),
    p = r.racers[0];
  p.s = r.track.length - 0.1;
  p.v = 80;
  stepRace(r, {throttle: true});
  assert.equal(p.gate, 0);
  stepRace(r, {reset: true});
  for (let i = 0; i < 119; i++) stepRace(r, {reset: true, throttle: true});
  assert.equal(p.s, 0);
  assert.equal(p.gate, 0);
  stepRace(r, {reset: true, throttle: true});
  assert.ok(p.s > 0);
});

test('valid podiums unlock each tier once and a final win earns the cup', () => {
  const a = recordFinish(profile, 0, 4, 229);
  assert.equal(a.tier, 0);
  assert.equal(recordFinish(a, 2, 1, 211), a);
  const b = recordFinish(a, 0, 3, 239);
  assert.equal(b.tier, 1);
  assert.deepEqual(b.records[0], {place: 3, time: 229});
  assert.deepEqual(recordFinish(b, 0, 3, 239), b);
  const c = recordFinish(b, 1, 2, 240);
  assert.equal(c.tier, 2);
  const d = recordFinish(c, 2, 3, 253);
  assert.equal(d.tier, 3);
  assert.equal(normalizeGarage({...d, craft: 3}).craft, 0);
  const champ = recordFinish(d, 2, 1, 242);
  assert.equal(champ.tier, 4);
  assert.equal(normalizeGarage({...champ, craft: 3}).craft, 3);
  assert.deepEqual(normalizeGarage(JSON.parse(JSON.stringify(champ))), champ);
  assert.equal(normalizeGarage({tier: 4, records: [null, null, {place: 1, time: 3}], craft: 3}).tier, 0);
  assert.deepEqual(normalizeGarage({parts: {Engine: 'engine', Handling: 'fins'}}).parts, {});
  for (const part of PARTS) {
    const equipped = normalizeGarage({...champ, parts: {[part.slot]: part.id}});
    assert.notDeepEqual(stats(0, equipped.parts), stats(0));
  }
});

for (let i = 0; i < 3; i++) {
  test(circuit(i).name + ' AI finishes and cannot finish for an idle player', () => {
    const r = start(i, {difficulty: 'easy'});
    for (let j = 0; j < 60 * 420 && !r.racers.every((p) => p.id === 0 || p.finish); j++) stepRace(r);
    assert.ok(r.racers.slice(1).every((p) => p.finish && p.gate === LAPS * GATES));
    assert.equal(r.done, false);
    assert.equal(r.racers[0].gate, 0);
  });
  test(circuit(i).name + ' can be won on Hard with a stock Swift, with bounded hover physics', () => {
    const r = start(i, {difficulty: 'hard'}),
      p = r.racers[0];
    let jumped = false;
    for (let j = 0; j < 60 * 320 && !r.done; j++) {
      const ahead = sample(r.track, p.s + 10, p.express);
      stepRace(r, {throttle: true, boost: true, steer: (-p.x * 9 - p.vx * 2 + ahead.curve * p.v * p.v * 0.44) / 88});
      const f = sample(r.track, p.s, p.express);
      const h = p.y - f.y - p.x * f.bank;
      assert.ok(h >= 0.99 && h < 30 && p.heat >= 0 && p.heat <= 100 && p.v <= 96 * 1.35);
      if (p.air) jumped = true;
    }
    assert.equal(jumped, i === 2);
    assert.equal(r.done, true);
    assert.equal(p.gate, 42);
    assert.equal(raceHUD(r).place, 1);
    assert.ok(p.finish > 180 && p.finish < 300);
    const stopped = raceHUD(r);
    stepRace(r, {reset: true});
    assert.deepEqual(raceHUD(r), stopped);
  });
}

test('recovering inside the shortcut restores its lane and checkpoint', () => {
  const r = start(),
    p = r.racers[0];
  p.x = -14;
  p.s = FORK - 1;
  p.v = 95;
  while (!p.gate && r.tick < 300) stepRace(r, {throttle: true});
  assert.equal(p.gate, 1);
  for (let i = 0; i < 240; i++) stepRace(r, {throttle: true});
  assert.equal(p.express, false);
  stepRace(r, {reset: true});
  assert.equal(p.express, true);
  assert.equal(p.s, r.track.length / GATES);
  assert.ok(p.x < -10 && p.x > -19);
});

test('drift increases lateral travel and braking cuts a boost', () => {
  const normal = start(),
    drift = start();
  for (const r of [normal, drift]) {
    const p = r.racers[0];
    p.v = 85;
    p.s = 100;
    p.x = 0;
    for (let i = 0; i < 20; i++) stepRace(r, {steer: 1, throttle: true, drift: r === drift});
    const before = p.v;
    stepRace(r, {brake: true, boost: true});
    assert.equal(p.boost, false);
    assert.ok(p.v < before);
  }
  assert.ok(drift.racers[0].x > normal.racers[0].x);
});

test('a side impact separates the racers and slows the trailing driver', () => {
  const r = start(),
    [a, b] = r.racers;
  a.s = 132;
  b.s = 134;
  a.x = -1;
  b.x = 1;
  a.v = b.v = 80;
  stepRace(r, {throttle: true});
  assert.ok(a.v < 80 && b.x - a.x >= 4.4 && a.vx < 0 && b.vx > 0);
});

test('riding the rail with boost alone cannot win the championship', () => {
  const r = start(2);
  for (let i = 0; i < 26000 && !r.done; i++) stepRace(r, {throttle: true, boost: true});
  assert.equal(r.done, true);
  assert.ok(raceHUD(r).place > 3);
});
