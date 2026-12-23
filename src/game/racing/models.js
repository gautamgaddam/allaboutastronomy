import {BufferGeometry, Color, Float32BufferAttribute, Vector3} from 'three';
import {CRAFT} from './garage.js';

export const v = (...args) => new Vector3(...args);
// Batch flat-shaded panels into one draw per craft or section of scenery.
// Keep the same vertex colors for the CPU painter.
export function panels() {
  const vertices = [],
    colors = [];
  const tint = new Color();
  function tri(a, b, c, color, shade = 1) {
    tint.set(color).multiplyScalar(shade);
    for (const p of [a, b, c]) {
      vertices.push(p.x, p.y, p.z);
      colors.push(tint.r, tint.g, tint.b);
    }
  }
  function quad(a, b, c, d, color, shade = 1) {
    tri(a, b, c, color, shade);
    tri(a, c, d, color, shade);
  }
  function box(x, y, z, w, h, l, color) {
    const p = (a, b, c) => v(x + (a * w) / 2, y + (b * h) / 2, z + (c * l) / 2);
    for (const s of [-1, 1]) {
      quad(p(s, 1, 1), p(s, 1, -1), p(s, -1, -1), p(s, -1, 1), color, s > 0 ? 0.79 : 0.5);
      quad(p(-1, 1, s), p(1, 1, s), p(1, -1, s), p(-1, -1, s), color, 0.57);
      quad(p(1, s, 1), p(-1, s, 1), p(-1, s, -1), p(1, s, -1), color, s > 0 ? 1 : 0.3);
    }
  }
  function geometry() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(vertices, 3));
    g.setAttribute('color', new Float32BufferAttribute(colors, 3));
    g.computeBoundingSphere();
    return g;
  }
  return {tri, quad, box, geometry};
}

export function engineOffset(id) {
  return [1.43, 1.77, 1.15, 1.6][id];
}
export function model(id, livery = CRAFT[id].color) {
  const {tri, quad, box, geometry} = panels();
  const black = '#161b31',
    metal = '#687592',
    silver = '#e5edf5',
    light = '#9dffff';
  // Faceted shells along local -Z, with a separate canopy, nacelles and fins.
  function shell(x, y, sections, color) {
    const loops = sections.map(([z, w, h]) =>
      [
        [-0.65, 1],
        [0.65, 1],
        [1, 0.25],
        [0.82, -0.72],
        [0.46, -1],
        [-0.46, -1],
        [-0.82, -0.72],
        [-1, 0.25],
      ].map(([dx, dy]) => v(x + w * dx, y + h * dy, z)),
    );
    for (let j = 0; j < loops.length; j++) {
      const a = loops[j],
        b = loops[j + 1];
      for (let i = 0; i < 8; i++) {
        const k = (i + 1) % 8;
        if (b) quad(a[i], b[i], b[k], a[k], color, [1, 0.85, 0.53, 0.32, 0.18, 0.24, 0.39, 0.72][i]);
        if (!j || !b) tri(a[i], a[k], v(x, y, a[i].z), color, 0.55);
      }
    }
  }
  const tip = [-3.72, -2.95, -4.15, -3.55][id],
    e = engineOffset(id);
  shell(
    0,
    0,
    [
      [tip, 0.17, 0.07],
      [-1.4, 0.89, 0.4],
      [0.6, 1.18, 0.56],
      [2.86, 0.74, 0.39],
    ],
    silver,
  );
  shell(
    0,
    0.46,
    [
      [-2, 0.18, 0.02],
      [-0.39, 0.68, 0.46],
      [0.74, 0.72, 0.55],
      [1.62, 0.58, 0.16],
    ],
    '#214468',
  );
  shell(
    0,
    0.52,
    [
      [0.69, 0.75, 0.54],
      [1.38, 0.84, 0.41],
      [2.8, 0.6, 0.07],
    ],
    livery,
  );
  box(0, 0.96, 0.43, 0.078, 0.08, 0.56, silver);
  box(0, 0.24, 2.9, 1.18, 0.17, 0.12, black);
  for (let i = -2; i <= 2; i++) box(0.19 * i, 0.25, 2.97, 0.14, 0.08, 0.03, '#ff4432');
  for (const s of [-1, 1]) {
    const x = e * s;
    const a = v(0.47 * s, 0.12, -1.7),
      b = v((id === 1 ? 2.72 : 2.23) * s, -0.02, id === 3 ? -1.35 : 1.43),
      c = v(0.55 * s, 0.28, 2.63);
    tri(a, b, c, livery);
    tri(a, b, v(0.65 * s, -0.28, 2.26), metal);
    shell(
      x,
      -0.02,
      [
        [-2.8 + id * 0.32, 0.08, 0.12],
        [-1.1, 0.47, 0.38],
        [1.9, 0.57, 0.53],
        [2.78, 0.47, 0.47],
      ],
      livery,
    );
    shell(
      x,
      0,
      [
        [2.55, 0.49, 0.44],
        [2.94, 0.52, 0.48],
        [3.19, 0.43, 0.39],
      ],
      black,
    );
    shell(
      x,
      0,
      [
        [3.19, 0.41, 0.37],
        [3.29, 0.41, 0.37],
      ],
      '#00bfff',
    );
    shell(
      x,
      0,
      [
        [3.29, 0.29, 0.26],
        [3.305, 0.29, 0.26],
      ],
      light,
    );
    box(x, 0.48, 1.15, 0.41, 0.07, 1.02, black);
    for (let i = 0; i < 5; i++) box(x, 0.538, 0.78 + i * 0.19, 0.4, 0.05, 0.074, metal);
    box(x, 0.4, -0.42, 0.17, 0.05, 1.2, silver);
    box(x + s * 0.5, 0.03, 1.49, 0.036, 0.09, 1.18, light);
    // Chevron identification bands and inset running lights on the nacelles.
    for (let j = 0; j < 3; j++) {
      const z = -0.86 + j * 0.22;
      const y = 0.373 + (z + 1.1) * 0.05;
      quad(
        v(x + s * 0.14, y, z),
        v(x + s * 0.274, y + 0.008, z + 0.13),
        v(x + s * 0.274, y + 0.012, z + 0.21),
        v(x + s * 0.14, y + 0.004, z + 0.08),
        black,
      );
    }
    box(x + s * 0.49, 0.04, 0.17, 0.05, 0.16, 1.58, black);
    box(x + s * 0.522, 0.045, 0.2, 0.025, 0.055, 1.22, light);
    const fin = v(x + s * (id === 1 ? 0.9 : 0.38), id === 2 ? 1.62 : 1.13, 2.85);
    tri(v(x, 0.3, 0.9), fin, v(x, 0.22, 2.66), silver);
    tri(v(x, 0.3, 1.41), fin, v(x + s * 0.14, 0.38, 2.56), livery);
    if (id === 1) {
      // Split swept stabilizers frame the nose of the cornering chassis.
      const nose = v(s * 2.28, 0.15, -3.23),
        blade = v(s * 2.66, 0.3, 1.8);
      tri(nose, blade, v(s * 1.25, 0.19, -0.45), livery);
      tri(nose, blade, v(s * 2.21, -0.26, 0.89), metal);
      box(s * 0.94, 1.01, 2.4, 2.12, 0.1, 0.37, black);
    }
    if (id === 3) {
      const outer = v(s * 2.52, 0.26, -1.33);
      tri(outer, v(s * 0.84, 0.12, -3.39), v(s * 1.09, 0.46, 0.2), livery);
      tri(outer, v(s * 0.84, 0.12, -3.39), v(s * 1.48, -0.4, 0.2), silver);
      const arch = v(s * 2.09, 0.78, 2.89);
      quad(arch, v(0, 1.41, 2.35), v(0, 1.36, 1.83), v(s * 2.12, 0.69, 2.44), livery);
      quad(arch, v(0, 1.41, 2.35), v(0, 1.32, 2.35), v(s * 2.09, 0.69, 2.89), light);
    }
    if (id === 2) {
      box(s * 0.84, 0.58, 1.82, 0.13, 0.24, 2.7, metal);
      shell(
        s * 0.82,
        0.14,
        [
          [-3.84, 0.06, 0.08],
          [-2.2, 0.31, 0.32],
          [-0.4, 0.27, 0.23],
        ],
        black,
      );
      box(s * 0.82, 0.44, -2.23, 0.22, 0.045, 0.36, light);
    }
    tri(v(0.11 * s, 0.09, tip), v(0.53 * s, 0.415, -1.4), v(0.15 * s, 0.424, -1.4), livery);
    quad(
      v(0.15 * s, 0.94, -0.54),
      v(0.51 * s, 0.935, -0.4),
      v(0.37 * s, 0.693, -1.19),
      v(0.12 * s, 0.67, -1.37),
      '#6fdbfb',
    );
  }
  return geometry();
}
