import test from 'node:test';
import assert from 'node:assert/strict';
import {Quaternion, Vector3} from 'three';
import {
  createGame,
  beginSortie,
  startPatrol,
  cycleTarget,
  stepGame,
  getSnapshot,
  retryMission,
  chooseSignalRoute,
  advanceMission,
} from './novaSim.js';
import {land} from './novaAdventure.js';
import {splitHull} from './novaWreck.js';
import {createShip} from './novaShips.js';

function fly(s) {
  const waves = new Set();
  for (let n = 0; n < 3600 && !s.battle.done && s.missionStatus === 'active'; n++) {
    waves.add(getSnapshot(s).battle.name);
    if (s.guide)
      s.q.rotateTowards(
        new Quaternion().setFromUnitVectors(new Vector3(0, 0, -1), s.guide.pos.clone().sub(s.pos).normalize()),
        0.04,
      );
    stepGame(s, ['fire']);
  }
  assert.ok(s.battle.done);
  return [...waves];
}
test('Story can win with flight and fire alone and award Lin and chapter stars once', () => {
  const s = createGame();
  assert.ok(beginSortie(s, 'wing'));
  assert.deepEqual(fly(s), ['Scouts', 'Chevron', 'Escort']);
  assert.equal(s.missionStatus, 'success');
  assert.equal(s.storyChoices['first-flight'], 'wing');
  assert.equal(s.pilot.stars, 3);
  retryMission(s);
  fly(s);
  assert.equal(s.pilot.stars, 3);
  advanceMission(s);
  assert.equal(s.battle, null);
});
test('Combat keeps campaign consequences and the signal checkpoint', () => {
  for (const index of [2, 3, 4]) {
    const s = createGame('spectre', 'story', index, {shadows: 'ghost'});
    assert.ok(beginSortie(s));
    const waves = fly(s);
    if (index === 2) assert.equal(s.storyChoices.shadows, 'traced');
    if (index === 3) {
      assert.equal(s.missionStatus, 'decision');
      assert.ok(chooseSignalRoute(s, 'pursuit'));
      assert.equal(s.battle, null);
      assert.equal(s.signals.route, 'pursuit');
    }
    if (index === 4) assert.deepEqual(waves, ['Guards', 'Escort']);
  }
});
test('Solo patrol resets on retry and pays at most three stars once per clear', () => {
  const s = createGame('spectre', 'free');
  assert.ok(startPatrol(s));
  assert.equal(land(s), false);
  assert.equal(startPatrol(s), false);
  retryMission(s);
  assert.deepEqual(fly(s), ['Chevron', 'Diamond', 'Pincer']);
  assert.equal(s.pilot.stars, 3);
  for (let n = 0; n < 310; n++) stepGame(s, []);
  assert.equal(s.battle, null);
  assert.equal(s.pilot.stars, 3);
  assert.ok(startPatrol(s));
  assert.equal(s.battle.kills, 0);
  assert.equal(startPatrol(createGame()), false);
});
test('Chevron stays symmetric across render rates', () => {
  const runs = [30, 60, 120].map((rate) => {
    const s = createGame('spectre', 'free');
    startPatrol(s);
    for (let n = 0; n < rate; n++) stepGame(s, [], 1 / rate);
    return s.entities.filter((e) => e.entry).map((e) => e.pos.toArray());
  });
  assert.deepEqual(runs[0], runs[1]);
  assert.deepEqual(runs[1], runs[2]);
  const [lead, left, right] = runs[0];
  assert.ok(left[0] < lead[0] && right[0] > lead[0]);
  assert.equal(left[2], right[2]);
});
test('Breakup separates actual ship geometry and fades out', () => {
  const model = createShip('wraith');
  const animate = splitHull(model);
  const parts = model.getObjectByName('ship_visual').children.slice(-5);
  animate(0.4);
  assert.ok(parts.every((p) => p.children.length && p.position.length() > 0));
  assert.ok(parts[0].position.x < 0 && parts[1].position.x > 0);
  animate(1);
  assert.ok(parts.every((p) => p.scale.x === 0));
});

test('cycling combat targets never locks a survey beacon or port', () => {
  for (const mode of ['story', 'free']) {
    const s = createGame('spectre', mode, 3);
    if (mode === 'story') beginSortie(s);
    else startPatrol(s);
    for (let i = 0; i < 10; i++) assert.equal(cycleTarget(s).team, 'enemy');
  }
});

test('siege combat recharges in place and completes on the third salvo after retry', () => {
  const s = createGame('spectre', 'story', 5);
  assert.ok(beginSortie(s));
  s.entities.find(e => e.role === 'carrier').hull = 0;
  stepGame(s, []);
  assert.equal(s.missionStatus, 'failed');
  retryMission(s);
  for (let n = 0; n < 2600 && s.missionStatus === 'active'; n++) {
    for (const e of s.entities) if (e.team === 'enemy') e.hull = 0;
    stepGame(s, []);
    assert.equal(s.service, null);
  }
  assert.equal(s.leg, 3);
  assert.equal(s.missionStatus, 'success');
  assert.equal(s.pilot.stars, 3);
});
