import * as T from 'three';

// One tiled texture for all road batches. UVs follow the circuit so the seams
// and abrasion lines run in the direction of travel, even on banked bends.
export function roadPaint() {
  const tile = document.createElement('canvas');
  tile.width = 1024;
  tile.height = 512;
  const c = tile.getContext('2d');
  const reflection = c.createLinearGradient(0, 0, 1024, 0);
  for (const [pos, shade] of [
    [0, '#acfaff'],
    [0.08, '#8597bc'],
    [0.2, '#b2c5df'],
    [0.5, '#f2faff'],
    [0.8, '#b2c5df'],
    [0.92, '#8597bc'],
    [1, '#acfaff'],
  ])
    reflection.addColorStop(pos, shade);
  c.fillStyle = reflection;
  c.fillRect(0, 0, 1024, 512);
  let seed = 39;
  const random = () => (seed = Math.imul(seed, 48271) >>> 0) / 4294967296;
  for (let i = 0; i < 11500; i++) {
    c.fillStyle = i % 2 ? '#ffffff1a' : '#07091522';
    c.fillRect(random() * 1024, random() * 512, 1 + random() * 2, 1 + random() ** 4 * 94);
  }
  for (let x = 0; x < 1024; x += 128) {
    c.fillStyle = '#101725aa';
    c.fillRect(x, 0, 2, 512);
    c.fillStyle = '#ffffff65';
    c.fillRect(x + 2, 0, 1, 512);
    for (let y = x % 256; y < 512; y += 256) {
      c.fillStyle = '#061025a6';
      c.fillRect(x, y, 128, 2);
      c.fillStyle = '#ffffff88';
      c.fillRect(x, y + 2, 128, 1);
      for (let k = 0; k < 4; k++) c.fillRect(x + 8 + k * 6, y + 9, 3, 9);
    }
  }
  const map = new T.CanvasTexture(tile);
  map.wrapT = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshBasicMaterial({map, vertexColors: true, side: T.DoubleSide});
}

export function engineGlow() {
  const disc = document.createElement('canvas');
  disc.width = disc.height = 96;
  const c = disc.getContext('2d'),
    g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.16, '#8affffed');
  g.addColorStop(0.39, '#26ccff70');
  g.addColorStop(1, '#0852ff00');
  c.fillStyle = g;
  c.fillRect(0, 0, 96, 96);
  return new T.SpriteMaterial({map: new T.CanvasTexture(disc), blending: T.AdditiveBlending, depthWrite: false});
}
