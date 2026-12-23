import {Float32BufferAttribute} from 'three';
import {panels, v} from './models.js';
import {FORK, MERGE, HALF, field, GATES, point, sample} from './tracks.js';

const palettes = [
  {
    fog: '#a1e6fb',
    road: '#42526b',
    edge: '#00ffe1',
    stripe: '#ffd64d',
    base: '#06a4ba',
  },
  {
    fog: '#ffbd83',
    road: '#503947',
    edge: '#ffad37',
    stripe: '#f5f3df',
    base: '#cd7047',
  },
  {
    fog: '#8b529c',
    road: '#261d48',
    edge: '#49eeff',
    stripe: '#ff3f97',
    base: '#221d47',
  },
  {fog: '#efaa98', road: '#403b58', edge: '#90fff7', stripe: '#ff784a', base: '#195e78'},
  {fog: '#b88595', road: '#424861', edge: '#fd7257', stripe: '#ffd999', base: '#904552'},
  {fog: '#604fb9', road: '#292756', edge: '#a278ff', stripe: '#6dffff', base: '#19133e'},
];
export const palette = (id) => palettes[id];
export {skyline} from './horizon.js';
// All road faces and obstacles use the same frames and distances as the sim.
export function scenery(track) {
  const {theme: id, length} = track,
    p = palette(track.id),
    sections = [];
  let seed = 713 + id;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let start = 0; start < length; start += 160) {
    const {quad, tri, box, geometry} = panels();
    const glass = panels(),
      surface = panels(),
      uv = [];
    const end = Math.min(start + 160, length);
    function beam(f, x1, x2, y1, y2, color, offset = 0) {
      if (offset) f = {...f, x: f.x - Math.sin(f.yaw) * offset, z: f.z + Math.cos(f.yaw) * offset};
      quad(point(f, x1, y1), point(f, x2, y1), point(f, x2, y2), point(f, x1, y2), color);
    }
    function road(a, b, s, express) {
      const zone = field(track, s);
      const tone = zone === 'water' ? '#1dcad8' : zone === 'energy' ? '#ae1a8e' : express ? '#31526c' : p.road;
      function lane(x, y, w, h, color, factor = 1) {
        quad(point(a, x, h), point(b, y, h), point(b, y + w, h), point(a, x + w, h), color, factor);
      }
      const windowDeck =
        id === 2 && ((s > length * 0.41 && s < length * 0.46) || (s > length * 0.76 && s < length * 0.81));
      if (windowDeck) {
        glass.quad(point(a, a.left), point(a, a.right), point(b, b.right), point(b, b.left), '#7358d6');
        quad(point(a, -21, -0.18), point(a, 21, -0.18), point(a, 21, 0.03), point(a, -21, 0.03), p.edge);
        for (const x of [-15, -5, 5, 15]) lane(x, x, 0.28, -0.06, p.edge);
      } else {
        surface.quad(
          point(a, a.left),
          point(a, a.right),
          point(b, b.right),
          point(b, b.left),
          tone,
          s % 32 ? 0.98 : 0.89,
        );
        const from = a.s / 20,
          to = (b.s < a.s ? length : b.s) / 20;
        uv.push(0, from, 1, from, 1, to, 0, from, 1, to, 0, to);
      }
      if (!express) {
        for (const x of [-5, 5]) lane(x, x, 0.12, 0.035, '#242838');
        if (s % 24 === 0) lane(-0.11, -0.11, 0.22, 0.05, '#fff4c1');
      }
      if (zone || track.ramps.some((d) => s >= d - 30 && s < d)) {
        const mid = (a.left + a.right) / 2;
        for (const sign of [-1, 1])
          quad(
            point(a, mid + sign * 6, 0.08),
            point(a, mid + sign * 4.7, 0.08),
            point(b, mid, 0.08),
            point(b, mid + sign * 1.3, 0.08),
            zone ? '#fff6ba' : '#98ff79',
          );
      }
      for (const sign of [-1, 1]) {
        const x = sign < 0 ? a.left : a.right,
          y = sign < 0 ? b.left : b.right;
        const stripe = express ? '#b8ff41' : p.edge;
        const offset = sign < 0 ? 0 : -1;
        lane(x + offset, y + offset, 1, 0.045, s % 16 ? '#f2eee0' : p.stripe);
        lane(x - sign * 1.7, y - sign * 1.7, 0.18, 0.06, stripe);
        quad(point(a, x, -1.8), point(a, x, 1.44), point(b, y, 1.44), point(b, y, -1.8), '#182038');
        quad(point(a, x, 1.44), point(a, x, 1.8), point(b, y, 1.8), point(b, y, 1.44), stripe);
        if (s % 40 === 0) {
          beam(a, x - 0.23, x + 0.23, 0, 4.2, '#111635');
          beam(a, x - 0.26, x + 0.26, 3, 4.2, stripe, 0.07);
        }
      }
      if (express && s >= 400 && s < 720) {
        const h = id === 0 ? 17 : 10;
        quad(
          point(a, a.left, h),
          point(b, b.left, h),
          point(b, b.right, h),
          point(a, a.right, h),
          id === 0 ? '#35434b' : '#17132b',
        );
        for (const x of [a.left, a.right]) {
          quad(
            point(a, x, 0),
            point(b, x, 0),
            point(b, x, h),
            point(a, x, h),
            id === 0 ? '#45dcee' : '#292135',
            s % 24 ? 1 : 0.62,
          );
          if (s % 16 === 0) beam(a, x - 0.14, x + 0.14, 0, h, id === 0 ? '#e4ffff' : p.stripe);
        }
        if (s % 16 === 0) beam(a, a.left, a.right, h - 0.37, h, '#c6fffa');
      }
    }
    function arch(s) {
      const a = sample(track, s),
        b = sample(track, s + 16);
      for (const sign of [-1, 1]) {
        const path = [
          [23, -40],
          [24, 8],
          [18, 15],
          [9, 21],
          [0, 22],
          [0, 35],
          [18, 34],
          [34, 28],
          [41, 6],
          [43, -40],
        ];
        const stone = (f, i) => point(f, sign * path[i][0], path[i][1]);
        for (let i = 0; i < path.length - 1; i++) {
          quad(
            stone(a, i),
            stone(b, i),
            stone(b, i + 1),
            stone(a, i + 1),
            i >= 5 ? '#3a995f' : '#59444d',
            0.58 + 0.06 * i,
          );
          for (const f of [a, b])
            tri(stone(f, i), stone(f, i + 1), point(f, sign * 28, 23), i >= 5 ? '#339765' : '#8a6055', 0.68 + 0.05 * i);
        }
      }
    }
    for (let s = start; s < end; s += 8) {
      const to = Math.min(end, s + 8),
        inFork = s >= FORK && s < MERGE;
      // Insert the fork vertex rather than stretching a road panel across it.
      const cuts = s < FORK && to > FORK ? [s, FORK, to] : [s, to];
      for (let n = 1; n < cuts.length; n++) {
        const l = cuts[n - 1],
          r = cuts[n],
          fork = l >= FORK && l < MERGE;
        const a = sample(track, l),
          b = sample(track, r === MERGE || r === FORK ? r - 0.00001 : r);
        road(a, b, l, false);
        if (fork) road(sample(track, l, true), sample(track, r === MERGE ? r - 0.00001 : r, true), l, true);
      }
      const a = sample(track, s);
      if (id === 0 && [960, 2688, 4112, 5600].includes(s)) arch(s);
      if (s % 48 === 0 && Math.abs(a.curve) > 0.003) {
        const sign = Math.sign(a.curve),
          x = -sign * 24;
        beam(a, x - 3, x + 3, 2, 9, '#171529');
        for (const dy of [-1, 1]) {
          const q = (u, y) =>
            point(a, x + sign * u, 5.5 + dy * y).add(v(-Math.sin(a.yaw) * 0.18, 0, Math.cos(a.yaw) * 0.18));
          quad(q(-2, 2.75), q(0.3, 2.75), q(2.4, 0), q(0.1, 0), p.stripe);
        }
      }
      if (id === 1 && s % 384 === 0 && !inFork) {
        const side = s % 768 ? 1 : -1;
        const tower = point(a, side * 35);
        box(tower.x, a.y, tower.z, 8, 66, 8, '#453142');
        box(tower.x, a.y + 26, tower.z, 12, 7, 12, '#db7626');
        beam(a, side * 36, -side * 7, 29, 32, '#ff9526');
        beam(a, -side * 5, -side * 5 + 0.27, 17, 30, '#372838', 0.3);
        beam(a, -side * 5 - 2.5, -side * 5 + 2.5, 14, 18, '#ffcf4a');
      }
      if (s % 32 === 0) {
        const side = (s / 32) % 2 ? 1 : -1;
        if (inFork && side < 0) continue;
        const x = side * (HALF + 31 + random() * 45),
          loc = point(a, x);
        const {x: X, z: Z} = loc;
        if (id === 2 || track.id === 3) {
          const h = 30 + random() ** 3 * 174;
          box(X, h / 2 - 12, Z, 19, h, 19, s % 96 ? '#251e51' : '#51337b');
          for (let j = 0; j < 6; j++) box(X, h - 13 - j * 3, Z, 19.2, 0.53, 19.2, s % 64 ? p.edge : p.stripe);
          box(X, h - 8, Z, 1, 13, 1, p.edge);
          // Vertical light rails and inset window bands on the skyline.
          for (const sign of [-1, 1]) {
            box(X + sign * 9.55, h * 0.43 - 9, Z + sign * 6, 0.25, h * 0.8, 0.65, p.edge);
            if (h > 64) box(X - sign * 5, h * 0.43 - 9, Z + sign * 9.55, 1.6, h * 0.77, 0.28, p.stripe);
          }
        } else {
          const height = id === 0 ? 19 + random() ** 3 * 110 : 60 + random() * 88;
          const radius = id === 0 ? 13 + random() * 20 : 23;
          // Irregular ledges share vertices between strata. Stay inside the
          // original rock footprint, away from the playable surface.
          const cliff =
            id === 0
              ? ['#3a555c', '#61818a', '#405a5d', '#394747', '#287768', '#71b763']
              : track.id === 4
                ? ['#342b45', '#70445a', '#4d344f', '#966066', '#774158', '#e38163']
                : ['#963c39', '#d8673c', '#b14a32', '#ea8650', '#c35b37', '#ffb060'];
          const ledges = [
            [1, -8],
            [0.9, 0.39 * height],
            [0.88, 0.48 * height],
            [0.7, 0.62 * height],
            [0.75, 0.68 * height],
            [0.55, 0.86 * height],
            [0.5, height],
          ];
          const layers = ledges.map(([scale, y], l) =>
            Array.from({length: 8}, (_, k) => {
              const theta = (k * Math.PI) / 4 + s * 0.011;
              const size = radius * scale * (0.84 + 0.15 * Math.sin(k * 31 + s + 0.38 * l));
              return v(
                X + Math.sin(theta) * size,
                y + (l ? height * 0.078 * Math.sin(theta * 3 + l * 0.34) : 0),
                Z + Math.cos(theta) * size,
              );
            }),
          );
          for (let j = 0; j < 8; j++) {
            const next = (j + 1) % 8;
            const shade = 0.72 + 0.25 * Math.sin((j * Math.PI) / 4 + s * 0.011);
            for (let l = 0; l < cliff.length; l++) {
              const lo = layers[l],
                hi = layers[l + 1];
              quad(lo[j], lo[next], hi[next], hi[j], cliff[l], shade);
            }
            tri(layers[6][j], layers[6][next], v(X, height * 1.03, Z), cliff[5], shade);
          }
          if (!id) {
            const beach = point(a, side * 58);
            box(beach.x, 0, beach.z, 51, 5, 50, '#ffd78a');
            for (let j = 0; j < 9; j++)
              box(X + random() * 68 - 34, 1, Z + random() * 77 - 32, 3 + random() * 15, 0.23, 0.7, '#80f8e5');
          }
        }
      }
      if (s % 80 === 0 && !inFork) {
        const side = s % 160 ? 1 : -1;
        const x = side * 22;
        beam(a, x - 0.19, x + 0.19, -3, 13, '#25374d');
        beam(a, x, x + side * 4, 5, 13, s % 240 ? p.stripe : p.edge);
        beam(a, x, x + side * 4, 11, 11.8, '#ffffff', 0.1);
      }
      if (s % 80 === 0 && inFork && s >= 480 && s <= 640) {
        const mid = point(a, -42);
        box(mid.x, 33, mid.z, 19, 84, 18, id === 0 ? '#318983' : id === 1 ? '#ac5235' : '#4d2979');
        if (id === 0) {
          for (let k = -8; k <= 8; k += 2)
            box(mid.x + k, 26, mid.z + 10, 2.01, 62 + Math.cos(k) * 3, 0.8, k % 4 ? '#93f6ff' : '#4ad4ee');
        }
        if (id === 2) for (let k = 0; k < 6; k++) box(mid.x, 12 + k * 8, mid.z, 24, 3, 24, k % 2 ? p.stripe : p.edge);
        box(mid.x, 61, mid.z, 20, 3, 19, p.edge);
      }
      if (s % 16 === 0 && (s < 240 || s > length - 180 || Math.abs(s - length * 0.51) < 96)) {
        const b = sample(track, s + 16);
        for (const side of [-1, 1]) {
          const stand = (x, h, along = 0) =>
            point(a, side * x, h).add(v(Math.sin(a.yaw) * along, 0, -Math.cos(a.yaw) * along));
          const strip = (x, y, u, w, color) =>
            quad(stand(x, y), point(b, side * x, y), point(b, side * u, w), stand(u, w), color);
          strip(25, -15, 25, 4, '#182645');
          strip(25, 4, 39, 12, '#394471');
          strip(39, 12, 39, 17, '#192440');
          strip(24, 16, 40, 17, '#131c3a');
          strip(24, 16, 24, 15, p.edge);
          strip(25, 3, 25, 3.7, p.stripe);
          for (let row = 0; row < 3; row++)
            for (let seat = 0; seat < 7; seat++) {
              const x = 26 + row * 4,
                h = 5 + row * 2.3,
                z = seat * 2.2;
              const banner = (y, w, height, color) =>
                quad(stand(x, y, z), stand(x, y, z + w), stand(x, y + height, z + w), stand(x, y + height, z), color);
              const height = 1.2 + 0.32 * Math.sin(seat * 7 + row + s);
              banner(h, 1.25, height, [p.edge, p.stripe, '#889fbc', '#232443', '#405180'][(seat + row + s / 16) % 5]);
              banner(h + height, 0.74, 0.68, '#a19a9c');
            }
          if (s % 64 === 0) {
            beam(a, side * 24, side * 24 + 0.4, 0, 22, '#1c2640');
            beam(a, side * 24, side * 24 + 0.25, 22, 28, '#eee');
            tri(stand(24, 28), stand(24, 24), stand(24, 25, 8), p.stripe);
            beam(a, side * 24, side * 19, 20, 22, '#fffbe7');
          }
        }
      }
    }
    if (!start) {
      const f = sample(track, 125);
      const base = point(f, 27);
      box(base.x, f.y + 14, base.z, 7, 39, 6, '#192440');
      for (let i = 0; i < 8; i++) {
        const y = 30 - i * 2.5;
        beam(f, 24.1, 25.4, y, y + 1.3, [p.edge, p.stripe, '#ff8761', '#9faafa'][i % 4], 3.1);
        beam(f, 26, 29.7 - (i % 3), y, y + 0.55, '#f7f7fd', 3.1);
      }
      beam(f, 23.5, 30.5, 32, 33.5, p.edge, 3.1);
    }
    // Seven-segment distance boards at the approach to major braking zones.
    for (const turn of track.corners)
      for (const distance of [150, 100, 50]) {
        const d = turn.s - distance;
        if (d < start || d >= end || turn.speed > 95) continue;
        const f = sample(track, d),
          x = -turn.sign * 26;
        beam(f, x - 4.6, x + 4.6, 2, 8, '#10152a');
        [...String(distance)].forEach((digit, i) => {
          const left = x + (i - 1) * 2.65 - 1;
          const segments = [
            [0, 4, 2, 4.35],
            [1.65, 2, 2, 4],
            [1.65, 0, 2, 2],
            [0, 0, 2, 0.35],
            [0, 0, 0.35, 2],
            [0, 2, 0.35, 4],
            [0, 2, 2, 2.35],
          ];
          for (const index of {0: '012345', 1: '12', 5: '05623'}[digit]) {
            const [l, b, r, t] = segments[index];
            beam(f, left + l, left + r, b + 2.8, t + 2.8, '#fff', 0.15);
          }
        });
      }
    for (let gate = 0; gate < GATES; gate++) {
      const d = (gate * length) / GATES;
      if (d < start || d >= end) continue;
      const f = sample(track, d);
      if (d > FORK && d < MERGE) {
        const pass = sample(track, d, true);
        beam(pass, pass.left, pass.right, 8, 8.9, '#b8ff41');
      }
      for (const side of [-1, 1]) {
        const x = side * HALF;
        beam(f, x - 1, x + 1, 0, 15, '#1b1932');
        beam(f, x - 0.46, x + 0.46, 2, 13, p.edge, 0.12);
        beam(f, x - 2, x + 2, 12, 16, p.stripe, 0.24);
      }
      beam(f, -HALF, HALF, 12, 15, '#1b1932');
      beam(f, -HALF, HALF, 11.75, 12.12, p.edge, 0.15);
      if (!gate) {
        for (let i = -20; i < 20; i++)
          for (let j = 0; j < 2; j++) {
            beam(f, i, i + 1, 12.5 + j, 13.5 + j, (i + j) % 2 ? '#fff' : '#16172c', 0.1);
            const b = sample(track, j * 1.05),
              c = sample(track, (j + 1) * 1.05);
            quad(
              point(b, i, 0.1),
              point(c, i, 0.1),
              point(c, i + 1, 0.1),
              point(b, i + 1, 0.1),
              (i + j) % 2 ? '#fff' : '#151631',
            );
          }
      } else for (let i = -12; i <= 12; i += 6) beam(f, i - 1, i + 1, 13, 14, p.stripe, 0.12);
    }
    for (const o of track.obstacles)
      if (!o.cargo && o.s >= start && o.s < end) {
        const a = sample(track, o.s - 5),
          b = sample(track, o.s + 5);
        for (const f of [a, b])
          for (let i = -5; i < 5; i++) beam(f, o.x + i, o.x + i + 1, 0, 6, i % 2 ? '#ffcf33' : '#231c32');
        for (const x of [o.x - 5, o.x + 5]) quad(point(a, x), point(b, x), point(b, x, 6), point(a, x, 6), '#9e3934');
        quad(point(a, o.x - 5, 6), point(b, o.x - 5, 6), point(b, o.x + 5, 6), point(a, o.x + 5, 6), '#ffb023');
      }
    sections.push(geometry());
    if (uv.length) {
      const deck = surface.geometry();
      deck.setAttribute('uv', new Float32BufferAttribute(uv, 2));
      sections.push(deck);
    }
    if (id === 2) {
      const pane = glass.geometry();
      if (pane.attributes.position.count) {
        pane.userData.glass = true;
        sections.push(pane);
      }
    }
  }
  return sections;
}

// One batched mesh per collectible. Both renderers see the same lane markings and icons.
export function pickupMesh(item) {
  const {quad, geometry} = panels();
  const ice = item === 'Cryo Cell';
  const pulse = item === 'Pulse Drive';
  const color = pulse ? '#00fff2' : ice ? '#aabaff' : '#ffbd38';
  const at = (x, y) => v(x, y + 3, 0);
  quad(at(-3, 0), at(0, 3), at(3, 0), at(0, -3), color);
  quad(v(-2.4, 3, 0.05), v(0, 5.4, 0.05), v(2.4, 3, 0.05), v(0, 0.6, 0.05), '#09204a');
  const line = (x, y, u, w) => {
    const a = Math.atan2(w - y, u - x),
      dx = 0.17 * Math.sin(a),
      dy = -0.17 * Math.cos(a);
    quad(
      v(x + dx, 3 + y + dy, 0.1),
      v(u + dx, 3 + w + dy, 0.1),
      v(u - dx, 3 + w - dy, 0.1),
      v(x - dx, 3 + y - dy, 0.1),
      color,
    );
  };
  if (ice)
    for (let i = 0; i < 3; i++) {
      const x = Math.sin((i * Math.PI) / 3) * 1.65,
        y = Math.cos((i * Math.PI) / 3) * 1.65;
      line(-x, -y, x, y);
    }
  else if (pulse) for (const y of [-0.15, 1]) for (const sign of [-1, 1]) line(0, y, sign * 1.1, y - 0.86);
  else if (item === 'Impact Veil') {
    line(-1, 1, 1, 1);
    for (const sign of [-1, 1]) {
      line(sign, 1, sign, -0.45);
      line(sign, -0.45, 0, -1.4);
    }
  } else if (item === 'Slipstream Coil') {
    for (const y of [-0.65, 0, 0.65]) line(-1.25 + Math.abs(y), y, 1.25 - Math.abs(y), y);
  } else for (const sign of [-1, 1]) line(sign * 1.35, 1, sign * 0.25, -1);
  for (const z of [3, 8, 13])
    for (const sign of [-1, 1])
      quad(v(0, 0.14, z), v(4 * sign, 0.14, z + 2), v(4 * sign, 0.14, z + 3), v(0, 0.14, z + 1), color);
  return geometry();
}

export function cargoMesh() {
  const {box, geometry} = panels();
  box(0, 3, 0, 10, 6, 10, '#e75328');
  for (let i = -4; i <= 4; i += 2) box(i, 3, 5.1, 1, 6, 0.2, '#18182a');
  for (const x of [-4, 4]) box(x, 12, 0, 0.25, 12, 0.25, '#231c32');
  box(9, 18, 0, 30, 1, 2, '#ffba30');
  return geometry();
}
