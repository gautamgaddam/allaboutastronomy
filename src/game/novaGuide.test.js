import test from 'node:test';
import assert from 'node:assert/strict';
import {flightGuide} from './novaGuide.js';
import {createGame, getSnapshot} from './novaSim.js';

test('pilot help follows the active mode, hazard and device', () => {
  const story = createGame();
  const hud = getSnapshot(story);
  assert.match(flightGuide(story, hud, true)[1], /Hold Fire/);
  assert.match(flightGuide(story, hud, false)[1], /Hold F$/);
  assert.match(flightGuide(story, hud, true, null, {obstructed: true})[1], /cover/);
  assert.match(flightGuide(story, {...hud, heat: 98}, true)[1], /cool/);
  const gates = createGame('spectre', 'race');
  const race = getSnapshot(gates);
  assert.match(flightGuide(gates, race, true)[0], /gate 1 of 9/);
  gates.race.index++;
  assert.match(flightGuide(gates, getSnapshot(gates), true)[0], /gate 2 of 9/);
});
test('rover guide advances through landing and collection', () => {
  const game = createGame('spectre', 'free');
  const guide = () => flightGuide(game, getSnapshot(game), true)[0];
  assert.match(guide(), /Land at Sunbreak/);
  game.surface = {x: 5, y: 5};
  assert.match(guide(), /3 left/);
  game.pilot.samples = 1;
  assert.match(guide(), /2 left/);
  game.pilot.samples = 7;
  assert.match(guide(), /Take off/);
  game.pilot.samples = 511;
  assert.match(guide(), /nine crystals/);
});
