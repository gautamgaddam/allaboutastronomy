// Deterministic driving policies, no browser, writes, or changes to the game.
import assert from 'node:assert/strict';
import {createRace, raceHUD, stepRace, STEP, LAPS} from '../../../../src/game/racing/sim.js';
import {TRACKS, GATES, sample, wrap} from '../../../../src/game/racing/tracks.js';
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
const round = (n) => Number(n.toFixed(2));
const maxTicks = Math.round(600 / STEP);

function pilot(race, p) {
  const {track} = race,
    s = wrap(p.s, track.length),
    c = sample(track, p.s + 9, p.express).curve;
  const turn = track.corners.find((t) => t.s > s - 5);
  const distance = turn ? turn.s - s : Infinity;
  const zone = track.pickups.find((z) => z.s >= s && z.s - s < 210);
  const obstacle = track.obstacles.find((o) => (!o.lap || p.lap === o.lap) && o.s > s - 9 && o.s - s < 140);
  let x = s > 120 && s < 805 ? -14 : distance < 105 ? turn.sign * 9 : 0;
  if (zone && !p.item && !p.active) x = zone.lanes[p.heat > 67 ? 1 : 0].x;
  if (obstacle && Math.abs(x - obstacle.x) < 9) x = -Math.sign(obstacle.x) * 2;
  const brake = turn && p.v ** 2 > (turn.speed + 10) ** 2 + 170 * Math.max(distance - 12, 0);
  const use = p.item === 'Cryo Cell' ? p.heat > 42 : distance > 130;
  return {
    throttle: true,
    steer: ((x - p.x) * 10 - 2 * p.vx + c * p.v ** 2 * 0.44) / p.spec.turn,
    boost: !brake && distance > 90 && p.heat < (p.boost ? 97 : 68),
    brake,
    use: !!p.item && use,
  };
}

function run(track, difficulty, policy) {
  const craft = CRAFT.findIndex((c) => c.name === policy.model);
  assert.ok(craft >= 0, 'Update the benchmark for the current vehicle catalog');
  const race = createRace(track, {craft, difficulty, parts: policy.parts ?? {}});
  const [player, ...rivals] = race.racers;
  if (policy.grid !== undefined) {
    const other = race.racers[policy.grid];
    for (const key of ['s', 'prevS', 'x', 'y']) [player[key], other[key]] = [other[key], player[key]];
  }
  let locks = 0,
    contacts = 0,
    changes = 0,
    lastPlace;
  while (!race.done && race.tick < maxTicks) {
    const ahead = sample(race.track, player.s + 10, player.express);
    const correction = -9 * player.x - 2 * player.vx + 0.44 * ahead.curve * player.v ** 2;
    const {hit, locked} = player;
    stepRace(
      race,
      policy.line
        ? pilot(race, player)
        : {
            throttle: true,
            steer: policy.steer === false ? 0 : correction / player.spec.turn,
            boost: policy.boost !== false && (!policy.pulse || player.heat < 96),
          }
    );
    if (player.locked && !locked) locks++;
    if (player.hit && !hit) contacts++;
    if (race.tick > 10 / STEP) {
      const place = 1 + rivals.filter((r) => r.s > player.s).length;
      if (lastPlace !== undefined && place !== lastPlace) changes++;
      lastPlace = place;
    }
  }
  const title = [race.track.name, difficulty, policy.name].join(' / ');
  assert.ok(race.done && player.finish > 0 && player.gate === GATES * LAPS, title + ' failed to finish');
  const {place, time} = raceHUD(race);
  // The normal game stops on the player's finish. In this isolated simulation
  // finished racers no longer move or collide. Let every rival cross too.
  while (!rivals.every((r) => r.finish > 0) && race.tick < maxTicks) {
    race.done = false;
    stepRace(race);
  }
  assert.ok(
    rivals.every((r) => r.finish && r.gate === GATES * LAPS),
    title + ' incomplete grid'
  );
  const lastSplit = GATES * (LAPS - 1) - 1;
  const lastGap = Math.min(...rivals.map((r) => Math.abs(r.splits[lastSplit] - player.splits[lastSplit])));
  const bestAI = Math.min(...rivals.map((r) => r.finish || Infinity));
  assert.ok(Number.isFinite(bestAI), title + ' has no AI finisher');
  return {
    track: race.track.name,
    difficulty,
    policy: policy.name,
    place,
    seconds: round(time),
    fastestRival: round(bestAI),
    lead: round(bestAI - time),
    lastGap: round(lastGap),
    pickups: player.collected,
    locks,
    contacts,
    changesAfter10s: changes,
  };
}

const rows = [];
for (const difficulty of ['easy', 'medium', 'hard', 'extra hard']) {
  for (const track of TRACKS.keys()) {
    for (const policy of policies) rows.push(run(track, difficulty, policy));
    if (difficulty === 'extra hard')
      for (const model of ['Swift', 'Striker']) {
        for (let grid = 0; grid < 8; grid++)
          rows.push(
            run(track, difficulty, {
              name: 'line ' + model + ' grid ' + grid,
              model,
              grid,
              line: true,
              parts: model === 'Swift' ? {} : equipped,
            })
          );
      }
  }
}
if (process.argv.includes('--json')) console.log(JSON.stringify(rows, null, 2));
else console.table(rows);
