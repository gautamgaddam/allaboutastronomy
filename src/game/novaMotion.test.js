import assert from 'node:assert/strict';
import test from 'node:test';
import {Quaternion, Vector3} from 'three';
import {steerTo} from './novaMotion.js';
import {moveSignalShip} from './novaSignals.js';
import {aimMouse, createGame, FIXED_STEP, retryMission, selectSector, stepGame} from './novaSim.js';

function freeFlight(assist, ship = 'spectre') {
  const s = createGame(ship, 'test');
  selectSector(s, 2); // No atmosphere or gravity.
  s.entities = [];
  s.assist = assist;
  return s;
}

function fly(s, keys, frames) {
  for (let i = 0; i < frames*2; i++) stepGame(s, keys);
}

test('turns accelerate, coast briefly on release, then stabilize without exceeding the ship turn rate', () => {
  for (const assist of [true, false]) {
    const s = freeFlight(assist);
    const keys = ['arrowleft', 'arrowup', 'q'];
    stepGame(s, keys);
    const initial = s.angularVelocity.length();
    assert.ok(initial > 0 && initial < s.ship.turn);
    fly(s, keys, 30);
    const held = s.angularVelocity.length();
    assert.ok(held > initial && held <= s.ship.turn);
    const before = s.q.clone();
    stepGame(s, []);
    assert.ok(s.angularVelocity.length() < held);
    assert.ok(before.angleTo(s.q) > 0);
    fly(s, [], 120);
    assert.ok(s.angularVelocity.length() < 1e-5);
    assert.ok(Math.abs(s.q.length() - 1) < 1e-10);
  }
});

test('aim ignores nonfinite deltas, uses bounded fixed-step turns and clears queued motion on retry', () => {
  const s = freeFlight(false);
  aimMouse(s, 40, -20);
  const queued = s.aimOffset.clone();
  assert.ok(queued.length() > 0);
  aimMouse(s, NaN, Infinity);
  aimMouse(s, -Infinity, NaN);
  assert.deepEqual(s.aimOffset, queued);
  stepGame(s, []);
  assert.ok(s.q.x > 0 && s.q.y < 0);
  assert.ok(s.aimOffset.length() < queued.length());
  for (let i = 0; i < 120; i++) {
    const before = s.q.clone();
    aimMouse(s, 1e30, -1e30);
    assert.ok(s.aimOffset.length() < 1);
    assert.ok(before.equals(s.q));
    stepGame(s, ['arrowright', 'q']);
    const angle = before.angleTo(s.q);
    assert.ok(angle > 0 && angle <= s.ship.turn * FIXED_STEP + 1e-9);
    assert.ok(Math.abs(s.q.length() - 1) < 1e-10);
  }
  retryMission(s);
  stepGame(s, []);
  assert.equal(s.assist, false);
  assert.equal(s.aimOffset.length(), 0);
  assert.equal(s.angularVelocity.length(), 0);
  assert.ok(s.q.equals(new Quaternion()));
});

test('mixed mouse turns, thrust and drift replay identically at 30, 60 and 144 Hz', () => {
  function replay(hz) {
    const s = freeFlight(false, 'titan');
    for (const keys of [['w', 'shift'], ['arrowup', 'e'], ['a', 'w'], []]) {
      aimMouse(s, 62, -24);
      for (let i = 0; i < hz; i++) stepGame(s, keys, 1 / hz);
    }
    assert.equal(s.tick, 480);
    return [s.pos, s.velocity, s.q, s.angularVelocity, s.aimOffset, s.boost, s.energy, s.heat];
  }
  const baseline = replay(60);
  for (const hz of [30, 90, 120, 144]) assert.deepEqual(replay(hz), baseline);
});

test('simulation preserves world velocity while rotating, assisted flight damps idle drift', () => {
  for (const assist of [false, true]) {
    const s = freeFlight(assist);
    fly(s, ['w', 'r', 'a'], 30);
    const start = s.pos.clone(), velocity = s.velocity.clone();
    assert.ok(Math.abs(s.speed - s.ship.thrust * .5) < 1e-8, 'diagonal thrust shares one acceleration limit');
    fly(s, ['arrowleft'], 60);
    assert.ok(s.q.angleTo(new Quaternion()) > 1);
    if (assist) {
      assert.ok(s.speed > 0 && s.speed < velocity.length());
    } else {
      assert.deepEqual(s.velocity, velocity);
      assert.ok(s.pos.distanceTo(start.add(velocity)) < 1e-8);
    }
  }
});

test('assisted forward thrust sheds sideways velocity after a turn', () => {
  for (const assist of [false, true]) {
    const s = freeFlight(assist);
    fly(s, ['w'], 30);
    fly(s, ['arrowleft'], 54);
    fly(s, [], 120);
    const lateral = new Vector3(1, 0, 0).applyQuaternion(s.q);
    const before = Math.abs(s.velocity.dot(lateral));
    assert.ok(before > 20);
    fly(s, ['w'], 30);
    const after = Math.abs(s.velocity.dot(lateral));
    assert.ok(assist ? after < before * .5 : Math.abs(after - before) < .001);
  }
});

test('releasing boost at full thrust avoids an instant speed cut and respects flight mode', () => {
  for (const assist of [false, true]) {
    const s = freeFlight(assist);
    fly(s, ['shift', 'w'], 120);
    const boosted = s.speed;
    assert.ok(Math.abs(boosted - s.ship.speed * s.ship.boost) < 1e-8);
    stepGame(s, ['w']);
    assert.equal(s.boosting, false);
    assert.ok(s.speed > s.ship.speed && s.speed <= boosted);
    assert.ok(boosted - s.speed <= s.ship.thrust * FIXED_STEP);
    fly(s, ['w'], 90);
    assert.ok(Math.abs(s.speed - (assist ? s.ship.speed : boosted)) < 1e-8);
  }
});

test('brake overrides boost and thrust and stops without reversing direction', () => {
  for (const assist of [true, false]) {
    const s = freeFlight(assist);
    fly(s, ['shift', 'w', 'a'], 90);
    const direction = s.velocity.clone().normalize();
    for (let i = 0; i < 120; i++) {
      const speed = s.speed;
      stepGame(s, ['shift', 'w', 'space']);
      assert.equal(s.boosting, false);
      if (speed > 0) assert.ok(s.speed < speed);
      assert.ok(s.velocity.dot(direction) >= 0);
      if (!i) assert.ok(s.speed > 0);
    }
    assert.equal(s.speed, 0);
  }
});

test('an alerted patrol fighter accelerates and turns toward the pilot over multiple ticks', () => {
  const s = createGame('spectre', 'test');
  selectSector(s, 2);
  const fighter = s.entities.find(e => e.team === 'enemy' && e.shipId === 'wraith');
  s.entities = [fighter];
  s.pos.copy(fighter.pos);
  s.pos.x += 350;
  const initial = fighter.q.clone();
  for (let i = 0; i < 120; i++) {
    const velocity = fighter.velocity.clone(), facing = fighter.q.clone();
    stepGame(s, []);
    assert.ok(fighter.velocity.distanceTo(velocity) < 2);
    assert.ok(facing.angleTo(fighter.q) < 2 * FIXED_STEP);
    assert.ok(Math.abs(fighter.q.length() - 1) < 1e-10);
  }
  assert.ok(fighter.velocity.x > 20);
  assert.ok(fighter.q.angleTo(initial) > .5);
  assert.ok(new Vector3(0, 0, -1).applyQuaternion(fighter.q).x > .8);
});

test('NPC steering limits acceleration and rotation, then settles at a waypoint without overshoot', () => {
  const ship = {pos: new Vector3(), velocity: new Vector3(), q: new Quaternion()};
  const goal = new Vector3(65, 0, 0);
  const acceleration = 18, cruise = 24;
  for (let i = 0; i < 960; i++) {
    const velocity = ship.velocity.clone(), facing = ship.q.clone();
    steerTo(ship, goal, cruise, FIXED_STEP, acceleration);
    assert.ok(ship.velocity.distanceTo(velocity) <= acceleration * FIXED_STEP + 1e-9);
    // Three.js approximates spherical interpolation at small angles.
    assert.ok(facing.angleTo(ship.q) <= 1.4 * FIXED_STEP + 1e-6);
    assert.ok(Math.abs(ship.q.length() - 1) < 1e-10);
    assert.ok(ship.velocity.x >= 0 && ship.velocity.length() <= cruise + 1e-9);
    assert.ok(ship.pos.x <= goal.x);
  }
  assert.ok(ship.pos.distanceTo(goal) < .001);
  assert.ok(ship.velocity.length() < .002);
  assert.ok(new Vector3(0, 0, -1).applyQuaternion(ship.q).x > .999);
});

test('signal escort brakes gradually when left behind and accelerates again on reunion', () => {
  const ship = {pos: new Vector3(), velocity: new Vector3(), q: new Quaternion()};
  const s = {pos: new Vector3(), signals: {ship, phase: 'escort', leg: 0}};
  for (let i = 0; i < 120; i++) moveSignalShip(s, FIXED_STEP);
  const cruising = ship.velocity.length();
  assert.ok(cruising > 0);
  s.pos.set(1000, 0, 0);
  moveSignalShip(s, FIXED_STEP);
  assert.ok(ship.velocity.length() > 0 && ship.velocity.length() < cruising);
  for (let i = 0; i < 120; i++) moveSignalShip(s, FIXED_STEP);
  assert.equal(ship.velocity.length(), 0);
  const stopped = ship.pos.clone();
  moveSignalShip(s, FIXED_STEP);
  assert.deepEqual(ship.pos, stopped);
  s.pos.copy(stopped);
  moveSignalShip(s, FIXED_STEP);
  assert.ok(ship.velocity.length() > 0 && ship.velocity.length() < cruising);
});

test('boost spools progressively and pointer steering banks then levels the hull',()=>{
  const state=freeFlight(true);
  stepGame(state,['w','shift']);
  assert.ok(state.spool>0&&state.spool<.2);
  const first=state.speed;
  fly(state,['w','shift'],11);
  assert.equal(state.spool,1);
  assert.ok(state.speed>first*12);
  aimMouse(state,120,0);
  fly(state,[],6);
  assert.ok(state.bank<-.04);
  fly(state,[],150);
  assert.ok(Math.abs(state.bank)<.001);
  assert.equal(state.spool,0);
});
