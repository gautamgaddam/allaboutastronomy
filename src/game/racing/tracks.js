import {CatmullRomCurve3, Vector3} from 'three';

export const TRACKS = [
  {
    name: 'Elysium Coast',
    level: 'Beginner',
    color: '#59f6d6',
    shortcut: 'Waterfall pass',
    tip: 'Skim the blue shallows to cool your turbines twice as fast.',
    points: [
      [520, 480],
      [0, 320],
      [0, 0],
      [0, -420],
      [0, -950],
      [0, -1280],
      [320, -1570],
      [900, -1420],
      [1320, -1610],
      [1660, -1210],
      [1240, -650],
      [1500, -240],
      [1240, 280],
    ],
  },
  {
    name: 'Vesper Canyon',
    level: 'Intermediate',
    color: '#ffa569',
    shortcut: 'Mine tunnel',
    tip: 'Watch the striped barriers. Drift early through the hairpins.',
    points: [
      [520, 400],
      [0, 320],
      [0, 0],
      [0, -420],
      [0, -950],
      [0, -1300],
      [350, -1480],
      [640, -990],
      [1090, -1520],
      [1500, -1340],
      [1170, -770],
      [1680, -590],
      [1640, -120],
      [1000, -230],
      [860, 280],
    ],
  },
  {
    name: 'Helion Circuit',
    level: 'Championship',
    color: '#c0a0ff',
    shortcut: 'Reactor bypass',
    tip: 'Vent heat before the magenta fields. Hit the ramps at speed.',
    points: [
      [500, 570],
      [0, 320],
      [0, 0],
      [0, -420],
      [0, -950],
      [0, -1280],
      [480, -1600],
      [780, -1220],
      [1310, -1550],
      [1690, -1020],
      [1270, -600],
      [1670, -260],
      [1430, 210],
      [860, -40],
      [880, 460],
    ],
  },
];
// GP layouts share their home circuit's scenery and unlock, but have independent timing.
const layouts = [
  [
    'Elysium Sprint',
    'Brake for the double chicane. Save Pulse for the long exit.',
    [
      [0, -1600],
      [420, -1610],
      [570, -1320],
      [920, -1490],
      [1570, -1420],
      [1600, -380],
      [1330, -180],
      [1460, 260],
    ],
  ],
  [
    'Vesper Esses',
    'Link the alternating bends. Allow room for the lap two cargo lift.',
    [
      [0, -1250],
      [350, -1530],
      [620, -1160],
      [940, -1430],
      [1280, -1090],
      [1640, -1340],
      [1570, -420],
      [1110, -200],
      [1380, 230],
      [820, 490],
    ],
  ],
  [
    'Helion Night GP',
    'Take a late apex through the hairpin and boost onto the reactor straight.',
    [
      [0, -1350],
      [420, -1590],
      [870, -1160],
      [1260, -1510],
      [1590, -1220],
      [1610, 270],
      [1250, 410],
      [1080, -510],
      [750, -570],
      [800, 310],
    ],
  ],
];
for (const [i, [name, tip, points]] of layouts.entries()) {
  TRACKS.push({...TRACKS[i], name, tip, level: 'Grand Prix', points: [...TRACKS[i].points.slice(0, 5), ...points]});
}

export const HALF = 21,
  FORK = 340,
  MERGE = 800,
  SPLIT = -8,
  GATES = 14;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const wrap = (s, len) => ((s % len) + len) % len;
const TAU = 2 * Math.PI;
const curves = new Map();
export function circuit(id) {
  if (curves.has(id)) return curves.get(id);
  const theme = id % 3;
  const curve = new CatmullRomCurve3(
    TRACKS[id].points.map(([x, z]) => new Vector3(x, 0, z)),
    true
  );
  curve.arcLengthDivisions = 4096;
  const length = Math.round(curve.getLength()),
    start = curve.getLengths(4096)[Math.round((4096 * 2) / curve.points.length)];
  const points = Array.from({length}, (_, i) => curve.getPointAt(wrap(i + start, length) / length));
  // Arc distance is unwrapped for timing. Sample at one-unit intervals for both renderers and simulation.
  const road = points.map((p, i) => {
    const a = points[wrap(i - 2, length)],
      b = points[(i + 2) % length];
    const yaw = Math.atan2(b.x - a.x, a.z - b.z);
    const t = (i / length) * TAU;
    const y = 24 + Math.sin(3 * t) * 9 + Math.sin(7 * t) * (theme === 0 ? 3 : 7);
    return {x: p.x, z: p.z, y, yaw};
  });
  for (let i = 0; i < length; i++) {
    const d = road[(i + 12) % length].yaw - road[wrap(i - 12, length)].yaw;
    road[i].curve = Math.atan2(Math.sin(d), Math.cos(d)) / 24;
  }
  // Smooth banking separately from turn forces so sharp bends never twist
  // the road out from under an outside lane between adjacent mesh samples.
  for (let i = 0; i < length; i++) {
    const d = road[(i + 40) % length].yaw - road[wrap(i - 40, length)].yaw;
    road[i].bank = clamp((-Math.atan2(Math.sin(d), Math.cos(d)) * (theme === 2 ? 32 : 19)) / 80, -0.22, 0.22);
  }
  const ramps = theme === 2 ? [0.38, 0.73].map((t) => Math.round(length * t)) : [];
  const at = (t) => Math.round(t * length);
  const obstacles = (theme === 1 ? [0.29, 0.44, 0.58, 0.81] : [0.27, 0.54, 0.84]).map((t, i) => ({
    s: at(t),
    x: i % 2 ? 13 : -13,
  }));
  obstacles.push({s: at(0.69), x: 9, lap: 2, cargo: true});
  const pickups = [0.15, 0.48, 0.89].map((t, i) => ({
    s: at(t),
    index: i,
    lanes: [
      {x: i === 1 ? -10 : 10, item: 'Pulse Drive'},
      {x: i === 1 ? 10 : -10, item: 'Cryo Cell'},
    ],
  }));
  if (id >= 3)
    pickups.forEach((zone, i) => {
      zone.lanes.push({x: 0, item: ['Slipstream Coil', 'Vector Fins', 'Impact Veil'][i]});
    });
  // Find separated curvature peaks for braking boards and the two-turn preview.
  const corners = [];
  for (let s = 950; s < length - 100; s += 10) {
    const bend = Math.abs(road[s].curve);
    if (bend < 0.0032) continue;
    const last = corners.at(-1);
    if (last && s - last.s < 230) {
      if (last.bend >= bend) continue;
      corners.pop();
    }
    corners.push({s, bend, sign: Math.sign(road[s].curve), speed: clamp(Math.sqrt(55 / bend), 60, 125)});
  }
  const course = {...TRACKS[id], id, theme, length, road, ramps, obstacles, pickups, corners};
  curves.set(id, course);
  return course;
}
export function field(track, s) {
  const t = wrap(s, track.length) / track.length;
  if (track.theme === 0 && ((t > 0.22 && t < 0.26) || (t > 0.68 && t < 0.73))) return 'water';
  if (track.theme === 2 && ((t > 0.29 && t < 0.32) || (t > 0.62 && t < 0.65))) return 'energy';
  return '';
}
// The main road bows right around a ridge. The narrow left path stays straight.
// Keep both edges continuous at the split, including the divider nose.
export function sample(track, distance, express = false) {
  const s = wrap(distance, track.length),
    i = Math.floor(s),
    f = s - i;
  const a = track.road[i],
    b = track.road[(i + 1) % track.length];
  let y = a.y + (b.y - a.y) * f;
  for (const ramp of track.ramps) {
    const d = s - ramp;
    if (d >= -32 && d <= 25) y += d <= 0 ? 5 * (1 + d / 32) ** 2 : 5 * (1 - d / 25);
  }
  const yaw = a.yaw + Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw)) * f;
  const rightX = Math.cos(yaw),
    rightZ = Math.sin(yaw);
  const fork = s >= FORK && s < MERGE;
  const angle = ((s - FORK) * TAU) / (MERGE - FORK);
  const amplitude = fork && !express ? 46 : 0,
    offset = amplitude * (1 - Math.cos(angle));
  const slope = (amplitude * Math.sin(angle) * TAU) / (MERGE - FORK);
  const scale = Math.sqrt(1 + slope * slope);
  const curve = a.curve + (amplitude * Math.cos(angle) * (TAU / (MERGE - FORK)) ** 2) / scale ** 3;
  const bank = fork ? 0 : a.bank + (b.bank - a.bank) * f;
  return {
    s,
    x: a.x + (b.x - a.x) * f + offset * rightX,
    z: a.z + (b.z - a.z) * f + offset * rightZ,
    y,
    rightX,
    rightZ,
    yaw: yaw + Math.atan(slope),
    scale,
    curve,
    bank,
    left: fork && !express ? Math.max(-HALF, SPLIT - offset * 0.6) : -HALF,
    right: fork && express ? SPLIT : HALF,
  };
}
export function point(frame, x = 0, h = 0) {
  return new Vector3(frame.x + frame.rightX * x, frame.y + frame.bank * x + h, frame.z + frame.rightZ * x);
}
