import {Vector3} from 'three';

import {steerTo} from './novaMotion.js';

// The route loops back inside the asteroid belt. Only the relay at the end
// is a physical landmark. The other points are turns in the pilot's course.
const course = [
  [-230, 170, -2040], [240, -130, -3220], [-160, 90, -4440],
  [-250, -220, -3080], [220, 150, -1670], [-180, 75, -500]
].map(p => new Vector3(...p));
const escape = new Vector3(-240, 150, 1280);
const TRACE_SPEED = 26;
const ESCAPE_SPEED = 52;
const LINK_SECONDS = 18;
const REPAIR_SECONDS = 12;

export function signalRoute(value) {
  return value === 'rescue' || value === 'pursuit' ? value : null;
}

export function startSignals(s, route, createEntity) {
  const rescue = route === 'rescue';
  const ship = createEntity(s, rescue ? 'horizon' : 'wraith', rescue ? 'ally' : 'neutral',
    [85, 45, -900], rescue ? 'shuttle' : 'courier', {
      id: 'signal-ship', name: rescue ? 'Nia Sol · civilian shuttle' : 'Masked courier',
      maxHull: rescue ? 165 : 85 * s.difficultyRules.enemyHull, maxShield: rescue ? 115 : 55
    });
  s.pos.set(130, 35, -545);
  s.scanned.add('beacon');
  s.signals = {route, ship, phase: rescue ? 'repair' : 'trace', leg: 0, link: 0, wave: 0};
  s.message = rescue ? 'Nia: My drive is cold. Come close and hold position to transfer power.'
    : 'Iona: We need three transmissions to break its mask. Stay close and hold fire on the courier.';
  s.objectiveTotal = course.length + 1;
  updateSignalObjective(s);
}

function updateSignalObjective(s) {
  const {ship, phase, leg, link} = s.signals;
  const range = Math.ceil(ship.pos.distanceTo(s.pos));
  if (phase === 'repair') {
    s.objective = `Repair within 125 units · ${Math.floor(link / REPAIR_SECONDS * 100)}%`;
  } else if (phase === 'escort') {
    s.objective = range > 350 ? 'Shuttle waiting · return within 350 units'
      : `Guard Nia · leg ${leg + 1}/${course.length} · hull ${Math.ceil(100 * ship.hull / ship.maxHull)}%`;
  } else if (phase === 'trace') {
    const transmission = 1 + Math.floor(leg / 2);
    const turn = Math.ceil(ship.pos.distanceTo(course[leg]) / TRACE_SPEED);
    if (range > 650) s.objective = 'Closing on signal loss at 950 units · boost to catch up';
    else if (link < LINK_SECONDS) s.objective = `Trace ${transmission}/3 · ${Math.floor(link / LINK_SECONDS * 100)}% · stay within 400`;
    else s.objective = `Trace ${transmission}/3 secured · follow courier · turn in ${turn}s`;
  } else if (phase === 'intercept') {
    s.objective = `Disable the courier · jump in ${Math.ceil(ship.pos.distanceTo(escape) / ESCAPE_SPEED)}s`;
  } else {
    s.objective = 'Recover route data · fly within 85 units';
  }
}

// A courier stays neutral to weapons until all three transmission locks
// expose its drive. After that it remains on course even while under fire.
export function moveSignalShip(s, dt) {
  const {ship, phase, leg} = s.signals;
  if (ship.dead || phase === 'repair' || phase === 'recover') return;
  const waiting = phase === 'escort' && ship.pos.distanceTo(s.pos) > 350;
  const goal = phase === 'intercept' ? escape : course[leg];
  const speed = phase === 'intercept' ? ESCAPE_SPEED : TRACE_SPEED;
  steerTo(ship, goal, waiting ? 0 : speed, dt);

}

function ambush(s, spawnEnemy) {
  const {ship, leg, route} = s.signals;
  const side = leg % 2 ? -1 : 1;
  const ahead = leg < 3 ? -1 : 1;
  const {x, y, z} = ship.pos;
  const bomber = route === 'rescue' || leg % 2 === 1;
  spawnEnemy(s, bomber ? 'ravager' : 'wraith', [x + 115 * side, y + 40, z + 245 * ahead]);
  if (leg === 2 || leg === 5) spawnEnemy(s, 'wraith', [x - 145 * side, y - 70, z + 315 * ahead]);
  s.message = route === 'rescue' ? 'Nia: Incoming bomber! Cover my engines.'
    : 'Iona: Patrol closing in. Keep the courier in range.';
}

// Resolve after projectile hits, so a last-tick kill counts before escape.
export function updateSignals(s, dt, spawnEnemy, fail, success) {
  const run = s.signals;
  const {ship, phase, leg, route} = run;
  const range = ship.pos.distanceTo(s.pos);
  if (route === 'rescue' && ship.hull <= 0) return fail(s, 'Nia’s shuttle was lost.');
  if (phase === 'repair') {
    if (range <= 125) run.link += dt;
    if (run.link >= REPAIR_SECONDS) {
      run.phase = 'escort';
      run.link = 0;
      ship.shield = ship.maxShield;
      s.message = 'Nia: Engines online. Stay within 350 units while I fly the safe passage.';
    }
  } else if (phase === 'intercept') {
    if (ship.hull <= 0) {
      run.phase = 'recover';
      ship.name = 'Route data';
      s.message = 'Sera: The flight recorder survived. Fly to its signal to download the route.';
    } else if (ship.pos.distanceTo(escape) < 2) return fail(s, 'The courier jumped away with the route data.');
  } else if (phase === 'recover') {
    if (range <= 85) return success(s);
  } else {
    if (phase === 'trace') {
      if (range > 950) return fail(s, 'The courier slipped out of sensor range.');
      if (range <= 400) run.link = Math.min(LINK_SECONDS, run.link + dt);
    }
    const remaining = ship.pos.distanceTo(course[leg]);
    if (run.wave === leg && remaining < 1060) {
      ambush(s, spawnEnemy);
      run.wave++;
    }
    if (remaining < .12) {
      run.leg++;
      if (phase === 'trace' && run.leg % 2 === 0) {
        if (run.link < LINK_SECONDS) return fail(s, 'Missed a transmission. Stay within 400 units to trace the courier.');
        run.link = 0;
        s.message = 'Sera: Transmission logged. Tracking the next frequency.';
      }
      if (run.leg === course.length) {
        if (route === 'rescue') return success(s);
        run.phase = 'intercept';
        ship.team = 'enemy';
        ship.name = 'Dominion courier';
        s.message = 'Iona: Mask down! Fire on the courier before it jumps.';
      } else if (run.leg === 3 && route === 'rescue') {
        run.phase = 'repair';
        ship.velocity.set(0, 0, 0);
        s.message = 'Nia: The drive is overheating. Come close to recharge my shields for the return run.';
      } else if (run.leg === 3) {
        s.message = 'Iona: It’s doubling back toward the relay. Turn around!';
      }
    }
  }
  s.objectiveProgress = run.leg;
  updateSignalObjective(s);
}
