// Deterministic driving policies, no browser, writes, or changes to the game.
import assert from 'node:assert/strict';
import {createRace, raceHUD, stepRace, STEP, LAPS} from '../../../../src/game/racing/sim.js';
import {TRACKS, GATES, sample} from '../../../../src/game/racing/tracks.js';
import {CRAFT} from '../../../../src/game/racing/garage.js';

const equipped = {Engine: 'engine', Handling: 'fins', Thermal: 'radiator'};
const policies = [
  {name: 'no steering', model: 'Swift', steer: false},
  {name: 'no boost', model: 'Swift', boost: false},
  {name: 'stock Swift', model: 'Swift'},
  {name: 'stock Striker', model: 'Striker'},
  {name: 'tuned Striker', model: 'Striker', parts: equipped},
  {name: 'pulse Swift', model: 'Swift', pulse: true},
  {name: 'pulse Striker+', model: 'Striker', parts: equipped, pulse: true},
];
const round = n => Number(n.toFixed(2));
const maxTicks = Math.round(600 / STEP);

function run(track, difficulty, policy) {
  const craft = CRAFT.findIndex(c => c.name === policy.model);
  assert.ok(craft >= 0, 'Update the benchmark for the current vehicle catalog');
  const race = createRace(track, {craft, difficulty, parts: policy.parts ?? {}});
  const [player, ...rivals] = race.racers;
  let locks = 0, contacts = 0, changes = 0, lastPlace;
  while (!race.done && race.tick < maxTicks) {
    const ahead = sample(race.track, player.s + 10, player.express);
    const correction = -9 * player.x - 2 * player.vx + .44 * ahead.curve * player.v ** 2;
    const {hit, locked} = player;
    stepRace(race, {
      throttle: true,
      steer: policy.steer === false ? 0 : correction / player.spec.turn,
      boost: policy.boost !== false && (!policy.pulse || player.heat < 96),
    });
    if (player.locked && !locked) locks++;
    if (player.hit && !hit) contacts++;
    if (race.tick > 10 / STEP) {
      const place = 1 + rivals.filter(r => r.s > player.s).length;
      if (lastPlace !== undefined && place !== lastPlace) changes++;
      lastPlace = place;
    }
  }
  const title = [race.track.name, difficulty, policy.name].join(' / ');
  assert.ok(race.done && player.finish > 0 && player.gate === GATES * LAPS, title + ' failed to finish');
  const {place, time} = raceHUD(race);
  // The normal game stops on the player's finish. In this isolated simulation
  // finished racers no longer move or collide. Let the first rival cross too.
  while (!rivals.some(r => r.finish > 0) && race.tick < maxTicks) {
    race.done = false;
    stepRace(race);
  }
  const bestAI = Math.min(...rivals.map(r => r.finish || Infinity));
  assert.ok(Number.isFinite(bestAI), title + ' has no AI finisher');
  return {track: race.track.name, difficulty, policy: policy.name, place,
    seconds: round(time), fastestRival: round(bestAI), lead: round(bestAI - time),
    locks, contacts, changesAfter10s: changes};
}

const rows = [];
for (const difficulty of ['easy', 'medium', 'hard']) {
  for (const track of TRACKS.keys()) {
    for (const policy of policies) rows.push(run(track, difficulty, policy));
  }
}
if (process.argv.includes('--json')) console.log(JSON.stringify(rows, null, 2));
else console.table(rows);
