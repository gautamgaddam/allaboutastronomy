import {Vector3} from 'three';

// Local x, y and setback from the front rank, in flight units.
const formations = {
  Chevron: [
    [0, 0, 0],
    [-68, 10, 55],
    [68, 10, 55],
  ],
  Diamond: [
    [0, 0, 0],
    [-57, 0, 35],
    [57, 0, 35],
    [0, 36, 70],
  ],
  Pincer: [
    [-72, 18, 0],
    [72, 18, 0],
    [-36, -18, 45],
    [36, -18, 45],
  ],
  Escort: [
    [0, 0, 45],
    [-94, 16, 0],
    [94, 16, 0],
  ],
};
export const sorties = {
  'great-siege': {
    steps: ['Protect the carrier', 'Shoot down torpedoes', 'Survive three waves'],
    brief: 'Destroy bombers and incoming torpedoes. The carrier recharges automatically between volleys.',
  },
  'first-flight': {
    plan: ['Scouts', 'Chevron', 'Escort'],
    steps: ['Destroy both scouts', 'Break the V formation', 'Destroy the bomber and escorts'],
    brief: 'The scouts are jamming the warning network. Clear three waves to get Aurora’s alarm back online.',
  },
  shadows: {
    plan: ['Blockade', 'Pincer'],
    steps: ['Break the blockade', 'Defeat the pincer'],
    brief: 'Fight straight through the blockade. The alarms will burn your stealth code.',
  },
  'lost-signals': {
    plan: ['Jammers'],
    steps: ['Destroy both jammers', 'Choose a signal', 'Secure survivors or intel'],
    brief: 'Destroy the two jamming ships to reveal both distress calls. No beacon scan needed.',
  },
  'enemy-lines': {
    plan: ['Guards', 'Diamond', 'Escort'],
    steps: ['Clear the relay guard', 'Break the diamond', 'Stop the bomber wing'],
    brief:
      'Clear the relay airspace while Sera transmits the coordinates. A stolen code bypasses the diamond patrol.',
  },
};
const patrol = ['Chevron', 'Diamond', 'Pincer'];
const forward = new Vector3();
function deploy(s, spawn) {
  const battle = s.battle,
    name = battle.plan[battle.index];
  // Use a fixed approach heading. The formation cannot turn with the player's camera.
  const heading = forward.set(0, 0, -1).applyQuaternion(s.q);
  heading.y = 0;
  if (heading.lengthSq() < 0.01) heading.set(0, 0, -1);
  heading.normalize();
  const right = new Vector3(-heading.z, 0, heading.x);
  const origin = s.pos.clone().addScaledVector(heading, 340);
  origin.y = Math.max(origin.y, 0);
  const slots = formations[name];
  for (const [i, [x, y, z]] of slots.entries()) {
    const position = origin.clone().addScaledVector(right, x).addScaledVector(heading, -z);
    position.y += y;
    const bomber = name === 'Escort' && !i;
    const enemy = spawn(s, bomber ? 'ravager' : 'wraith', position.toArray(), {
      name: bomber ? 'Dock raider' : name + ' ' + (i + 1),
    });
    enemy.entry = {direction: heading.clone().negate(), age: 0, side: Math.sign(x), pincer: name === 'Pincer'};
    enemy.cooldown = 2.4 + i * 0.38;
  }
  s.manualTarget = false;
  s.message =
    name === 'Pincer' ? 'Two pairs splitting wide. Pick one side.' : name + ' incoming. Fire on the lead ship.';
}

// Three seconds on station, then break off into normal pursuit. Positions are
// integrated by the same acceleration and speed limits as individual fighters.
export function approachWing(e, dt, velocity) {
  const entry = e.entry;
  if (!entry) return;
  entry.age += dt;
  if (entry.age >= 3.4) {
    e.entry = null;
    return;
  }
  velocity.copy(entry.direction).multiplyScalar(42);
  if (entry.pincer) {
    const spread = entry.side * (entry.age < 1.65 ? 28 : -32);
    velocity.x += entry.direction.z * spread;
    velocity.z -= entry.direction.x * spread;
  }
}

export function beginWings(s, spawn, route) {
  const free = s.mode === 'free';
  const mission = sorties[route];
  if (!free && !mission) return;
  const plan = free
    ? patrol
    : route === 'enemy-lines' && s.storyChoices.shadows === 'ghost'
      ? ['Guards', 'Escort']
      : mission.plan;
  s.battle = {plan, index: 0, delay: 0, kills: 0, done: false};
  s.objectiveTotal = plan.length;
  s.objectiveProgress = 0;
  s.guide = null;
  s.scanning = false;
  if (free) {
    // A patrol replaces idle sector enemies, never the allied patrol.
    s.entities = s.entities.filter((e) => e.team !== 'enemy' && !e.dead);
    s.shots = [];
    s.docked = false;
    deploy(s, spawn);
  } else {
    for (const e of s.entities) if (e.team === 'enemy') delete e.guard;
    if (route === 'shadows') s.alarmsRaised = 1;
    s.message = mission.brief;
  }
}

export function updateWings(s, dt, spawn, success) {
  const b = s.battle;
  if (b.done) return;
  if (b.delay > 0) {
    b.delay--;
    if (b.delay) return;
    deploy(s, spawn);
  }
  const enemies = s.entities.filter((e) => e.team === 'enemy' && e.hull > 0 && !e.dead);
  const wave = b.plan[b.index];
  if (enemies.length) {
    // Prefer a clear shot near the nose over an enemy behind the pilot.
    forward.set(0, 0, -1).applyQuaternion(s.q);
    let best = -Infinity;
    for (const e of enemies) {
      const delta = e.pos.clone().sub(s.pos);
      const score = delta.dot(forward) / Math.max(1, delta.length()) - delta.length() / 1500 - (e.blocked ? 2 : 0);
      if (score > best) {
        best = score;
        s.guide = e;
      }
    }
    s.objective = wave + ' · ' + enemies.length + ' left';
    return;
  }
  s.guide = null;
  s.objectiveProgress = ++b.index;
  if (b.index < b.plan.length) {
    b.delay = 105;
    s.objective = 'Wave clear · ' + b.plan[b.index] + ' inbound';
    return;
  }
  b.done = true;
  s.objective = 'Airspace clear';
  if (s.mode === 'free') {
    b.summary = 5;
    const stars = Math.min(3, b.kills);
    s.pilot.stars += stars;
    s.objective = 'Patrol clear · ' + b.kills + ' kills · +' + stars + ' ★';
    s.message = s.objective;
  } else if (s.combatRoute === 'lost-signals') {
    s.scanned.add('beacon');
    s.status = s.missionStatus = 'decision';
    s.message = 'Jammers down. Choose a distress call.';
  } else {
    if (s.combatRoute === 'first-flight') s.linOutcome = s.battery;
    success(s);
  }
}
