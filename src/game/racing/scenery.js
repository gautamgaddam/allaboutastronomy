import {panels, v} from './models.js';
import {FORK, MERGE, HALF, field, GATES, point, sample} from './tracks.js';

const palettes = [
  {
    sky: ['#295ab2', '#76d8fc', '#fff1c9'],
    fog: '#a1e6fb',
    road: '#42526b',
    edge: '#00ffe1',
    stripe: '#ffd64d',
    base: '#06a4ba',
  },
  {
    sky: ['#543276', '#ff8260', '#ffe2a4'],
    fog: '#ffbd83',
    road: '#503947',
    edge: '#ffad37',
    stripe: '#f5f3df',
    base: '#cd7047',
  },
  {
    sky: ['#0b072c', '#31227b', '#ed619c'],
    fog: '#8b529c',
    road: '#261d48',
    edge: '#49eeff',
    stripe: '#ff3f97',
    base: '#221d47',
  },
];
export const palette = (id) => palettes[id];
export function skyline(canvas, id) {
  const c = canvas.getContext('2d'),
    w = (canvas.width = 1600),
    h = (canvas.height = 900);
  const sky = palette(id).sky,
    g = c.createLinearGradient(0, 0, 0, h * 0.56);
  sky.forEach((s, i) => g.addColorStop(i / 2, s));
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 350; i++) {
    c.fillStyle = i % 3 ? '#ffffff80' : '#fff';
    c.fillRect((i * 971) % w, (i * i * 337) % 440, i % 4 ? 1 : 2, 2);
  }
  c.save();
  c.translate(id === 1 ? 440 : 1140, 238);
  c.rotate(-0.23);
  const disc = c.createLinearGradient(0, -152, 0, 152);
  disc.addColorStop(0, '#fff7ca');
  disc.addColorStop(1, ['#ff9175', '#ff8145', '#ec46e3'][id]);
  c.beginPath();
  c.arc(0, 0, 152, 0, Math.PI * 2);
  c.fillStyle = disc;
  c.fill();
  c.save();
  c.clip();
  for (let i = 0; i < 21; i++) {
    c.fillStyle = '#ffffff36';
    c.fillRect(-156, Math.cos(4 * i) * 148, 312, 2 + (i % 7));
  }
  c.restore();
  c.strokeStyle = '#fff6d399';
  c.lineWidth = 8;
  c.beginPath();
  c.ellipse(0, 0, 271, 26, 0, 0, Math.PI);
  c.stroke();
  c.restore();
  for (let i = 0; i < 70; i++) {
    c.fillStyle = id === 2 ? '#f4a3ff2a' : '#fff9e844';
    c.fillRect(((761 * i) % 1800) - 180, 120 + ((i * 69) % 335), 44 + ((i * 73) % 260), 2 + (i % 8));
  }
}
// All road faces and obstacles use the same frames and distances as the sim.
export function scenery(track) {
  const {id, length} = track,
    p = palette(id),
    sections = [];
  let seed = 713 + id;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let start = 0; start < length; start += 160) {
    const {quad, tri, box, geometry} = panels();
    const glass = panels();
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
      } else quad(point(a, a.left), point(a, a.right), point(b, b.right), point(b, b.left), tone, s % 32 ? 0.98 : 0.84);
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
            zone ? '#fff6ba' : '#98ff79'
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
          id === 0 ? '#35434b' : '#17132b'
        );
        for (const x of [a.left, a.right]) {
          quad(
            point(a, x, 0),
            point(b, x, 0),
            point(b, x, h),
            point(a, x, h),
            id === 0 ? '#45dcee' : '#292135',
            s % 24 ? 1 : 0.62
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
            0.58 + 0.06 * i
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
        if (id === 2) {
          const h = 30 + random() ** 3 * 174;
          box(X, h / 2 - 12, Z, 19, h, 19, s % 96 ? '#251e51' : '#51337b');
          for (let j = 0; j < 6; j++) box(X, h - 13 - j * 3, Z, 19.2, 0.53, 19.2, s % 64 ? p.edge : p.stripe);
          box(X, h - 8, Z, 1, 13, 1, p.edge);
        } else {
          const height = id === 0 ? 19 + random() ** 3 * 110 : 60 + random() * 88;
          const radius = id === 0 ? 13 + random() * 20 : 23;
          for (let j = 0; j < 7; j++) {
            const hill = (k, scale, y) =>
              v(
                X + Math.sin((k * 2 * Math.PI) / 7) * radius * scale,
                y,
                Z + Math.cos((k * 2 * Math.PI) / 7) * radius * scale
              );
            const shade = 0.54 + (1 + Math.sin(j)) * 0.23;
            const base = id === 0 ? '#87605b' : '#a53e36';
            const cap = id === 0 ? '#43a46d' : '#fd9552';
            quad(
              hill(j, 1, -8),
              hill(j + 1, 1, -8),
              hill(j + 1, 0.76, height * 0.7),
              hill(j, 0.76, height * 0.7),
              base,
              shade
            );
            quad(
              hill(j, 0.76, height * 0.7),
              hill(j + 1, 0.76, height * 0.7),
              hill(j + 1, 0.73, height * 0.78),
              hill(j, 0.73, height * 0.78),
              id ? '#e46c39' : '#15525b',
              shade
            );
            tri(hill(j, 0.73, height * 0.78), hill(j + 1, 0.73, height * 0.78), v(X, height, Z), cap, shade);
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
      if (s < 240 || s > length - 180) {
        if (s % 16 === 0)
          for (const side of [-1, 1]) {
            const bleacher = point(a, side * 32);
            box(bleacher.x, a.y, bleacher.z, 14, 13, 16, '#2d3151');
            box(bleacher.x, a.y + 14, bleacher.z, 16, 1, 16, p.stripe);
            for (let n = 0; n < 9; n++) {
              const fan = point(a, side * (26 + random() * 5));
              box(
                fan.x,
                a.y + 7 + random() * 4,
                fan.z + random() * 14 - 7,
                1,
                1.8,
                1,
                [p.edge, p.stripe, '#fff5cf', '#fa4e58'][n % 4]
              );
            }
          }
      }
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
              (i + j) % 2 ? '#fff' : '#151631'
            );
          }
      } else for (let i = -12; i <= 12; i += 6) beam(f, i - 1, i + 1, 13, 14, p.stripe, 0.12);
    }
    for (const o of track.obstacles)
      if (o.s >= start && o.s < end) {
        const a = sample(track, o.s - 5),
          b = sample(track, o.s + 5);
        for (const f of [a, b])
          for (let i = -5; i < 5; i++) beam(f, o.x + i, o.x + i + 1, 0, 6, i % 2 ? '#ffcf33' : '#231c32');
        for (const x of [o.x - 5, o.x + 5]) quad(point(a, x), point(b, x), point(b, x, 6), point(a, x, 6), '#9e3934');
        quad(point(a, o.x - 5, 6), point(b, o.x - 5, 6), point(b, o.x + 5, 6), point(a, o.x + 5, 6), '#ffb023');
      }
    sections.push(geometry());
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
