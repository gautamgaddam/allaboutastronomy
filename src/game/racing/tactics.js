import {clamp, FORK, MERGE, sample, wrap} from './tracks.js';

export function hazardAhead(track, s, lap) {
  let closest;
  for (const o of track.obstacles) {
    if (o.lap && o.lap !== lap) continue;
    if (o.s >= s - 6 && o.s < s + 560 && (!closest || o.s < closest.s)) closest = o;
  }
  return closest;
}

// Choose a line on a shared clock. Steering feedback below keeps that line between decisions.
function plan(race, r, s) {
  const {track, racers} = race;
  const cornerIndex = track.corners.findIndex((c) => c.s > s - 12);
  const turn = track.corners[cornerIndex];
  const next = turn && track.corners[cornerIndex + 1];
  const distance = turn ? turn.s - s : Infinity;
  const limit = turn ? Math.sqrt((turn.speed + 8) ** 2 + 2 * 85 * Math.max(0, distance - 18)) : Infinity;
  const brake = r.v > limit + 2;
  const straight = !turn || distance > 145;
  const hazard = hazardAhead(track, s, r.lap);
  const zone =
    !r.item && !r.active && track.pickups.find((z) => z.s >= s && z.s - s < 200 && r.spent[z.index] !== r.lap);
  const traffic = racers.filter((o) => o !== r && !o.finish && o.s > r.s && o.s - r.s < 55);
  let target = 0,
    best = Infinity;
  for (const x of [-14, -10, -5, 0, 5, 10, 14]) {
    if (s >= FORK && s < MERGE && (r.express ? x !== -14 : x < 0)) continue;
    let cost = Math.abs(x - r.x) * 0.13;
    if (s > FORK - 180 && s < FORK && x !== -14) cost += 9;
    if (turn && distance < 190) {
      const apex = distance > 100 ? -8 : 10;
      cost += Math.abs(x - apex * turn.sign) * 0.42;
      if (next && next.s - turn.s < 400) cost += Math.abs(x + next.sign * 9) * 0.13;
    }
    if (zone) {
      const lane = zone.lanes.find((l) => l.x === x);
      if (lane) cost -= (lane.item === 'Cryo Cell') === r.heat > 68 ? 13 : 7;
    }
    if (hazard && hazard.s - s < 220 && Math.abs(hazard.x - x) < 10) cost += 45;
    for (const o of traffic) if (Math.abs(o.x - x) < 5) cost += o.v < r.v + 2 ? 18 : 3;
    if (cost < best) {
      best = cost;
      target = x;
    }
  }
  const use =
    !!r.item &&
    (r.item === 'Cryo Cell'
      ? r.heat >= 45
      : r.item === 'Pulse Drive'
      ? straight && !r.locked
      : r.item === 'Slipstream Coil'
      ? traffic.length > 0
      : distance < 170 || !!hazard);
  const boost =
    !brake && (straight || limit > r.spec.speed * 1.35) && !r.locked && r.heat < (r.boost ? 94 : 66) && r.v > 30;
  return {target, brake, boost, use};
}

export function raceLine(race, r) {
  const s = wrap(r.s, race.track.length);
  if (!r.plan || race.tick % 12 === 0) r.plan = plan(race, r, s);
  const {target, brake, boost, use} = r.plan;
  const curve = sample(race.track, r.s + 8, r.express).curve;
  const steer = ((target - r.x) * 10 - 2 * r.vx + curve * r.v ** 2 * 0.44) / r.spec.turn;
  return {steer: clamp(steer, -1, 1), brake, boost, throttle: true, use};
}
