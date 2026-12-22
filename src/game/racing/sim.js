import {hazardAhead, raceLine} from './tactics.js';
import {stats} from './garage.js';
import {circuit, clamp, field, FORK, MERGE, SPLIT, GATES, wrap, sample} from './tracks.js';

export const STEP = 1 / 60,
  LAPS = 3;
const PILOTS = ['You', 'Ari', 'Tess', 'Orin', 'Mako', 'Linn', 'Rhea', 'Zev'];
const radius = 2.2;
const finite = (x) => (Number.isFinite(x) ? x : 0);

export function createRace(trackId, profile) {
  const track = circuit(trackId);
  const racers = PILOTS.map((name, id) => {
    const row = (id + 3) % 8,
      x = row % 2 ? 6 : -6,
      s = -6 - 10 * Math.floor(row / 2);
    const matched = id === 0 || profile.difficulty === 'extra hard';
    const craft = matched ? profile.craft : (id - 1) % 4;
    const ground = sample(track, s);
    return {
      name,
      id,
      craft,
      s,
      x,
      prevS: s,
      gateExpress: false,
      y: ground.y + ground.bank * x + 1.7,
      vy: 0,
      v: 0,
      vx: 0,
      steer: 0,
      roll: 0,
      heat: 0,
      coolDelay: 0,
      lap: 1,
      spent: [],
      item: '',
      active: '',
      remaining: 0,
      useDown: false,
      contacts: 0,
      locks: 0,
      collected: 0,
      splits: [],
      sectors: [],
      draft: 0,
      tow: 0,
      locked: false,
      boost: false,
      drift: false,
      air: false,
      hit: 0,
      hold: 0,
      express: false,
      gate: 0,
      finish: 0,
      spec: stats(craft, matched ? profile.parts : {}),
    };
  });
  return {track, racers, difficulty: profile.difficulty, tick: -180, acc: 0, done: false, resetDown: false};
}
const pace = {easy: 0.71, medium: 0.84, hard: 0.95};
function driveAI(race, r) {
  const {track, difficulty, racers, tick} = race;
  if (difficulty === 'extra hard') return raceLine(race, r);
  const s = wrap(r.s, track.length);
  // Tess and Zev brake late, Orin attacks the bypass, Mako blocks the inside.
  const skill = pace[difficulty],
    reaction = (1 - skill) * 0.7;
  const braking = r.id === 2 || r.id === 7 ? 0.13 : 0.21;
  const frame = sample(track, r.s + r.v * (braking + reaction), r.express);
  const lap = Math.max(0, Math.floor(r.s / track.length));
  const usePass = r.id === 3 || (r.id + lap) % 3 === 0;
  let target = ((r.id % 3) - 1) * 9 + Math.sin(tick / 80 + r.id) * 8 * (1 - skill);
  let passing = false;
  for (const other of racers) {
    const gap = other.s - r.s;
    if (other.finish || r.express !== other.express) continue;
    if (r.id === 4 && gap < -8 && gap > -32 && Math.abs(other.x) < 13) target = other.x;
    if (gap > 0 && gap < 31 && Math.abs(other.x - r.x) < 6 && r.v >= other.v - 3) {
      target = other.x + (other.x > 0 ? -7 : 7);
      passing = true;
      break;
    }
  }
  if (s > FORK - 140 && s < FORK) target = usePass ? -14 : Math.max(0, target);
  if (s >= FORK && s < MERGE) target = r.express ? -14 : Math.max(0, target);
  const zone = track.pickups.find((z) => z.s > s && z.s - s < 185 && r.spent[z.index] !== r.lap);
  if (zone && !r.active && !r.item && (difficulty !== 'easy' || r.id % 2 === 0)) {
    target = zone.lanes[r.heat > 60 ? 1 : 0].x;
  }
  const obstacle = hazardAhead(track, s, r.lap);
  if (obstacle && obstacle.s - s < 220) target = -obstacle.x * 0.62;
  const bend = Math.abs(frame.curve);
  const speed = r.spec.speed * (skill + 0.018 * (r.id - 3)) * clamp(1 - bend * (19 + reaction * 25), 0.6, 1);
  const steer = ((target - r.x) * 9 - r.vx * 2.2 + frame.curve * r.v * r.v * 0.44) / r.spec.turn;
  const boost =
    (passing || r.id % 2 === 0 || skill > 0.9) &&
    bend < 0.0018 &&
    r.heat < 87 &&
    r.v > 68 &&
    (tick + r.id * 127) % 540 < (skill - 0.65) * 650;
  const use =
    !!r.item && (r.item === 'Cryo Cell' ? r.heat > 50 : r.item === 'Pulse Drive' ? !r.locked && bend < 0.002 : true);
  return {steer, use, drift: bend > 0.006, throttle: r.v < speed || boost, brake: r.v > speed + 10 && !boost, boost};
}
function recover(r, track) {
  r.s = (r.gate * track.length) / GATES;
  r.prevS = r.s;
  r.v = r.vx = r.vy = r.roll = r.steer = 0;
  r.express = r.gateExpress;
  r.x = r.express ? -14 : 0;
  r.y = sample(track, r.s, r.express).y + 1.7;
  r.hold = 120;
  r.item = r.active = '';
  r.remaining = r.tow = r.draft = 0;
  r.air = r.boost = r.drift = false;
}
function impact(r, loss, ticks) {
  r.contacts++;
  const shield = r.active === 'Impact Veil';
  r.v *= 1 - loss * (shield ? 0.5 : 1);
  if (shield) {
    r.remaining = 0;
    r.active = '';
  }
  r.hit = ticks;
}
function limits(r, frame) {
  const x = clamp(r.x, frame.left + radius, frame.right - radius);
  if (x !== r.x) {
    if (!r.hit) {
      impact(r, 0.26, 24);
    }
    r.vx = (x > r.x ? 1 : -1) * Math.max(5, Math.abs(r.vx) * 0.42);
    r.x = x;
  }
}
const durations = {'Pulse Drive': 120, 'Impact Veil': 300, 'Vector Fins': 240, 'Slipstream Coil': 480};
function power(r, input) {
  if (r.remaining && !--r.remaining) r.active = '';
  if (input.brake && r.active === 'Pulse Drive') {
    r.remaining = 0;
    r.active = '';
  }
  if (input.use && !r.useDown && r.item && !(r.item === 'Pulse Drive' && (r.locked || input.brake))) {
    if (r.item === 'Cryo Cell') {
      r.heat = Math.max(0, r.heat - 35);
      if (r.heat <= 40) r.locked = false;
    } else {
      r.active = r.item;
      r.remaining = durations[r.item];
    }
    r.item = '';
  }
  r.useDown = !!input.use;
}
function updateDraft(race, r) {
  if (!r.hold && !r.finish) {
    const drafting = race.racers.some(
      (o) =>
        !o.finish &&
        !o.hold &&
        o.express === r.express &&
        o.s - r.s > 8 &&
        o.s - r.s < 28 &&
        Math.abs(o.x - r.x) < 4.4 &&
        r.v > 40
    );
    if (r.tow) r.tow--;
    if (!drafting && r.draft >= 60) {
      r.tow = r.active === 'Slipstream Coil' ? 240 : 120;
      if (r.active === 'Slipstream Coil') {
        r.remaining = 0;
        r.active = '';
      }
    }
    r.draft = drafting ? r.draft + 1 : 0;
  }
}
function move(race, r, input) {
  const {track} = race;
  r.prevS = r.s;
  if (r.hold) {
    r.hold--;
    return;
  }
  if (r.hit) r.hit--;
  const {spec} = r,
    road = sample(track, r.s, r.express);
  const steer = clamp(finite(input.steer), -1, 1);
  r.steer += (steer - r.steer) * 0.22;
  r.drift = !!input.drift && Math.abs(r.steer) > 0.1 && r.v > 18 && !r.air;
  power(r, input);
  const pulse = r.active === 'Pulse Drive';
  const elite = race.difficulty === 'extra hard';
  r.boost = (pulse || r.tow > 0 || !!input.boost) && !input.brake && !r.locked;
  const zone = field(track, r.s);
  if (elite && r.boost) r.coolDelay = 21;
  const delta =
    (r.boost
      ? pulse || r.tow
        ? 0
        : 100 / spec.duration
      : r.coolDelay
      ? 0
      : -spec.cooling * (zone === 'water' ? 2 : 1)) + (zone === 'energy' ? 11 : 0);
  if (!r.boost && r.coolDelay) r.coolDelay--;
  r.heat = clamp(r.heat + delta * STEP, 0, 100);
  if (r.heat >= 100 - 1e-8) {
    if (!r.locked) r.locks++;
    r.locked = true;
    r.boost = false;
  }
  if (r.heat <= 40 + 1e-8) r.locked = false;
  const cap = spec.speed * (r.boost ? 1.35 : elite && r.locked ? 0.74 : 1);
  const accel = input.brake ? -85 : r.v > cap ? -46 : r.boost ? spec.thrust * 1.55 : input.throttle ? spec.thrust : -13;
  const rub = (r.x - road.left < radius + 0.8 && r.steer <= 0) || (road.right - r.x < radius + 0.8 && r.steer >= 0);
  const friction = rub && r.v > 38 ? 160 : 0;
  r.v = clamp(r.v + (accel - friction - (r.drift ? 9 : 0)) * STEP, 0, accel > 0 ? cap : spec.speed * 1.35);
  // Track-relative velocity. Heading assistance follows the road, leaving the
  // pilot to counter outward acceleration in corners or brake before entry.
  const grip = r.drift ? 2.2 : 4.1 * spec.recovery;
  const gripLimit = elite && !r.air ? Math.max(0, Math.abs(road.curve) * r.v ** 2 - 70) : 0;
  const turn = spec.turn * (r.active === 'Vector Fins' ? 1.2 : 1);
  const force =
    turn * r.steer * (r.drift ? 1.22 : 1) * Math.min(1, r.v / 18) -
    road.curve * r.v * r.v * 0.44 -
    Math.sign(road.curve) * gripLimit;
  const oldX = r.x;
  r.vx += (force * (r.air ? 0.36 : 1) - grip * r.vx) * STEP;
  r.roll += ((r.drift ? -0.48 : -0.27) * r.steer - r.roll) * 0.12;
  r.x += r.vx * STEP;
  r.s += (r.v * STEP) / (road.scale * clamp(1 - road.curve * r.x, 0.85, 1.15));
  const s = wrap(r.s, track.length);
  if (road.s < FORK && s >= FORK) r.express = r.x < SPLIT;
  if (s >= MERGE) r.express = false;
  const next = sample(track, r.s, r.express);
  limits(r, next);
  for (const z of track.pickups) {
    if (road.s >= z.s || s < z.s || r.spent[z.index] === r.lap || r.item || r.active) continue;
    const x = oldX + ((r.x - oldX) * (z.s - road.s)) / (s - road.s);
    const lane = z.lanes.find((l) => Math.abs(l.x - x) <= 4);
    if (lane && Math.abs(r.y - next.y - next.bank * x - 1.7) <= 3) {
      r.item = lane.item;
      r.collected++;
      r.spent[z.index] = r.lap;
    }
  }
  // Swept track intervals catch thin obstacles and jump lips even at boost speed.
  for (const o of track.obstacles) {
    if (o.lap && r.lap !== o.lap) continue;
    if (r.air && r.y - next.y - next.bank * r.x > 7) continue;
    if (road.s < o.s + 5 && s >= o.s - 5 && Math.abs(r.x - o.x) < 7) {
      r.x = o.x - Math.sign(o.x) * 7;
      r.vx = -Math.sign(o.x) * 9;
      if (!r.hit) {
        impact(r, 0.47, 30);
      }
    }
  }
  for (const ramp of track.ramps)
    if (road.s < ramp && s >= ramp && r.v > 48) {
      r.air = true;
      r.vy = 10 + r.v * 0.085;
    }
  const floor = next.y + next.bank * r.x;
  if (r.air) r.vy -= 42 * STEP;
  else r.vy += ((floor + 1.7 - r.y) * 220 - 23 * r.vy) * STEP;
  r.y += r.vy * STEP;
  if (r.y < floor + 1.7 && r.vy <= 0) r.air = false;
  if (r.y < floor + 1) {
    r.y = floor + 1;
    r.vy = Math.max(0, r.vy);
  }
  const gate = ((r.gate + 1) * track.length) / GATES;
  if (r.prevS < gate && r.s >= gate) {
    r.gateExpress = r.express;
    const time = (race.tick + (gate - r.prevS) / (r.s - r.prevS)) * STEP;
    r.splits.push(time);
    r.gate++;
    if ([5, 10, 0].includes(r.gate % GATES)) r.sectors.push(time);
    r.lap = Math.min(LAPS, 1 + Math.floor(r.gate / GATES));
    if (r.gate === GATES * LAPS) r.finish = time;
  }
}
function bump(a, b, track) {
  if (a.finish || b.finish || a.hold || b.hold || a.express !== b.express) return;
  const gap = wrap(a.s - b.s + track.length / 2, track.length) - track.length / 2;
  const dx = a.x - b.x;
  if (Math.abs(gap) >= 6.8 || Math.abs(dx) >= radius * 2 || Math.abs(a.y - b.y) > 3.5) return;
  const push = (dx >= 0 ? 1 : -1) * (radius * 2 - Math.abs(dx)) * 0.51;
  a.x += push;
  b.x -= push;
  a.vx += push * 3;
  b.vx -= push * 3;
  const behind = gap < 0 ? a : b;
  if (!behind.hit) {
    impact(behind, 0.06, 12);
  }
  limits(a, sample(track, a.s, a.express));
  limits(b, sample(track, b.s, b.express));
}
export function stepRace(race, input = {}) {
  if (race.done) return;
  if (race.tick < 0) {
    race.tick++;
    return;
  }
  if (input.reset && !race.resetDown && !race.racers[0].hold) recover(race.racers[0], race.track);
  race.resetDown = !!input.reset;
  if (race.track.id >= 3) for (const r of race.racers) updateDraft(race, r);
  const controls = race.racers.map((r) => (r.id && !r.finish ? driveAI(race, r) : input));
  for (const r of race.racers) if (!r.finish) move(race, r, controls[r.id]);
  for (let i = 0; i < 8; i++) for (let j = 0; j < i; j++) bump(race.racers[i], race.racers[j], race.track);
  race.tick++;
  if (race.racers[0].finish) race.done = true;
}
export function advanceRace(race, elapsed, input) {
  race.acc += clamp(finite(elapsed), 0, 0.125);
  while (race.acc + 1e-10 >= STEP && !race.done) {
    stepRace(race, input);
    race.acc -= STEP;
  }
}
export function raceHUD(race) {
  const p = race.racers[0],
    {track} = race;
  const order = [...race.racers].sort((a, b) => (a.finish || Infinity) - (b.finish || Infinity) || b.s - a.s);
  const s = wrap(p.s, track.length);
  const curve = sample(track, p.s + Math.max(40, p.v * 0.94), p.express).curve;
  const hazard = hazardAhead(track, s, p.lap);
  const turn = track.corners.find((c) => c.s > s && c.s - s < 260);
  const pickup = track.pickups.find((z) => z.s > s && z.s - s < 270);
  const brake = turn && Math.round(turn.s - s - 25 - Math.max(0, p.v ** 2 - turn.speed ** 2) / 170);
  const warning = hazard && (hazard.x > 0 ? '← Left ' : 'Right → ') + Math.max(0, Math.round(hazard.s - s));
  const hint = p.hold
    ? 'Recovering · ' + Math.ceil(p.hold / 60)
    : p.air
    ? 'Airborne'
    : turn && p.v > turn.speed
    ? (turn.sign > 0 ? '↱ ' : '↰ ') + (brake <= 0 ? 'Brake' : 'Brake in ' + brake)
    : pickup && !p.item && !p.active
    ? pickup.lanes[0].x > 0
      ? '❄ Left · Pulse →'
      : '← Pulse · Right ❄'
    : p.express
    ? track.shortcut
    : s >= FORK - 220 && s < FORK
    ? '↖ ' + track.shortcut
    : field(track, p.s) === 'water'
    ? 'Cooling ×2'
    : field(track, p.s) === 'energy'
    ? 'Heat surge'
    : Math.abs(curve) < 0.0016
    ? '↑ Straight'
    : curve > 0
    ? 'Turn →'
    : '← Turn';
  const index = order.indexOf(p),
    rival = index ? order[index - 1] : order[1];
  const split = Math.min(p.gate, rival.gate) - 1;
  const gap = split < 0 ? '' : (p.splits[split] - rival.splits[split]).toFixed(2) + 's';
  const k = p.sectors.length;
  const delta = k >= 4 ? p.sectors[k - 1] - p.sectors[k - 2] - p.sectors[k - 4] + (p.sectors[k - 5] || 0) : null;
  return {
    place: index + 1,
    rival: rival.name + ' ' + (gap && !gap.startsWith('-') ? '+' : '') + gap,
    sector: (k % 3) + 1,
    delta,
    item: p.item,
    active: p.active,
    remaining: p.remaining,
    tow: p.tow,
    contacts: p.contacts,
    locks: p.locks,
    missed: LAPS * track.pickups.length - p.collected,
    sectors: p.sectors.map((t, i) => t - (p.sectors[i - 1] || 0)),
    winner: order[0].sectors.map((t, i) => t - (order[0].sectors[i - 1] || 0)),
    lap: Math.min(LAPS, 1 + Math.floor(p.gate / GATES)),
    gate: p.finish ? GATES : (p.gate % GATES) + 1,
    time: p.finish || Math.max(0, race.tick * STEP),
    count: Math.ceil(-race.tick / 60),
    speed: Math.round(p.v),
    heat: Math.round(p.heat),
    locked: p.locked,
    boost: p.boost,
    drift: p.drift,
    hint,
    warning,
  };
}
