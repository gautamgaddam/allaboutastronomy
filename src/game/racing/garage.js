export const RACE_KEY = 'nova-frontier-racing-v1';
export const LEVELS = ['easy', 'medium', 'hard', 'extra hard'];
export const recordKey = (track, difficulty) => 'v2/' + track + '/' + difficulty;
export const CRAFT = [
  {name: 'Swift', type: 'Balanced', color: '#ff5826', speed: 96, thrust: 38, turn: 88, duration: 5},
  {name: 'Vortex', type: 'Cornering', color: '#00dabe', speed: 93, thrust: 37, turn: 113, duration: 5},
  {name: 'Striker', type: 'Acceleration', color: '#ffc427', speed: 104, thrust: 46, turn: 73, duration: 4.6},
  {name: 'Zenith', type: 'Endurance', color: '#ac75ff', speed: 99, thrust: 40, turn: 91, duration: 6.5},
];
export const PARTS = [
  {id: 'turbines', name: 'Enhanced turbines', effect: '+10% thrust', slot: 'Engine', tier: 1},
  {id: 'fins', name: 'Stabilizer fins', effect: '+10% steering', slot: 'Handling', tier: 1},
  {id: 'radiator', name: 'Thermal radiator', effect: '+20% cooling', slot: 'Thermal', tier: 2},
  {id: 'engine', name: 'Racing engine', effect: '+8% top speed', slot: 'Engine', tier: 2},
  {id: 'core', name: 'Advanced boost core', effect: '+10% boost duration', slot: 'Thermal', tier: 3},
  {id: 'chassis', name: 'Championship chassis', effect: '+12% drift recovery', slot: 'Handling', tier: 4},
];
export const SLOTS = ['Engine', 'Handling', 'Thermal'];
export const available = (tier, id) => (id < 3 ? tier >= id : tier === 4);
export function stats(id, parts = {}) {
  const c = CRAFT[id];
  return {
    ...c,
    speed: c.speed * (parts.Engine === 'engine' ? 1.08 : 1),
    thrust: c.thrust * (parts.Engine === 'turbines' ? 1.1 : 1),
    turn: c.turn * (parts.Handling === 'fins' ? 1.1 : 1),
    recovery: parts.Handling === 'chassis' ? 1.12 : 1,
    cooling: parts.Thermal === 'radiator' ? 18 : 15,
    duration: c.duration * (parts.Thermal === 'core' ? 1.1 : 1),
  };
}

// Derive unlocks from best finishes. No consumable rewards or campaign data.
export function normalizeGarage(value) {
  let tier = 0;
  const records = [0, 1, 2].map((i) => {
    const r = value?.records?.[i];
    if (
      i > tier ||
      !Number.isInteger(r?.place) ||
      r.place < 1 ||
      r.place > 8 ||
      !Number.isFinite(r.time) ||
      r.time <= 0
    )
      return null;
    if (r.place <= 3) tier = i === 2 && r.place === 1 ? 4 : i + 1;
    return {place: r.place, time: r.time};
  });
  const parts = {};
  for (const p of PARTS) if (p.tier <= tier && value?.parts?.[p.slot] === p.id) parts[p.slot] = p.id;
  const craft = CRAFT.findIndex((_, i) => value?.craft === i && available(tier, i));
  return {
    best: Object.fromEntries(
      Object.entries(value?.best ?? {}).filter(
        ([key, time]) => /^v2\/[0-5]\/(easy|medium|hard|extra hard)$/.test(key) && Number.isFinite(time) && time > 0
      )
    ),
    records,
    tier,
    parts,
    craft: Math.max(0, craft),
    difficulty: LEVELS.includes(value?.difficulty) ? value.difficulty : 'medium',
    reduced:
      typeof value?.reduced === 'boolean'
        ? value.reduced
        : !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    muted: value?.muted === true,
  };
}
export function recordFinish(profile, track, place, time) {
  if (
    ![0, 1, 2, 3, 4, 5].includes(track) ||
    profile.tier < track % 3 ||
    !(time > 0 && Number.isFinite(time)) ||
    !Number.isInteger(place) ||
    place < 1 ||
    place > 8
  )
    return profile;
  const key = recordKey(track, profile.difficulty);
  const best = {...profile.best, [key]: Math.min(time, profile.best?.[key] ?? Infinity)};
  if (track >= 3) return normalizeGarage({...profile, best});
  const records = profile.records.slice(),
    old = records[track];
  records[track] = {place: Math.min(place, old?.place ?? 8), time: Math.min(time, old?.time ?? Infinity)};
  return normalizeGarage({...profile, records, best});
}
export function loadGarage() {
  try {
    return normalizeGarage(JSON.parse(localStorage.getItem(RACE_KEY)));
  } catch {
    return normalizeGarage();
  }
}
export function clock(seconds) {
  const ms = Math.round(seconds * 1000);
  return (
    String(Math.floor(ms / 60000)).padStart(2, '0') +
    ':' +
    String(Math.floor(ms / 1000) % 60).padStart(2, '0') +
    '.' +
    String(ms % 1000).padStart(3, '0')
  );
}
