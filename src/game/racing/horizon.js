// Painted once per layout. The thumbnail and race share a horizon and solar palette.
const horizons = [
  ['#051c42', '#137fb4', '#ffe6ac', '#d8fff5', '#1a6373'],
  ['#281449', '#a44357', '#ffbd67', '#ffd69a', '#ad4030'],
  ['#090c29', '#333478', '#fb9662', '#ffc291', '#642469'],
  ['#301453', '#bf5976', '#ffeabe', '#ccfff6', '#157fb9'],
  ['#06162e', '#304864', '#ed9260', '#fb815a', '#893252'],
  ['#040424', '#221b65', '#b657e3', '#a8eaff', '#5330c4'],
];
export function skyline(canvas, id, miniature = false) {
  const ctx = canvas.getContext('2d');
  const w = 1600,
    h = 900;
  canvas.width = miniature ? 480 : w;
  canvas.height = miniature ? 270 : h;
  ctx.scale(canvas.width / w, canvas.height / h);
  const [top, mid, light, lit, shade] = horizons[id];
  let seed = id + 23;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function fill(g, colors) {
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    ctx.fillStyle = g;
  }
  function disc(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const baseline = miniature ? 690 : 510;
  fill(ctx.createLinearGradient(0, 0, 0, baseline), [top, mid, light]);
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 1100; i++) {
    ctx.fillStyle = i % 21 ? '#f1ffff77' : '#fbffff';
    disc(rand() * w, rand() * baseline * 0.75, rand() ** 4 * 1.7 + 0.2);
  }
  const x = miniature ? 1160 : [1080, 504, 997, 549, 1150, 592][id];
  const y = miniature ? 350 : 224;
  const r = miniature ? 265 : [137, 125, 161, 97, 158, 129][id];
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(id % 2 ? 0.29 : -0.31);
  fill(ctx.createRadialGradient(0, 0, r * 0.94, 0, 0, r * 1.96), [lit + '98', lit + '26', lit + '00']);
  disc(0, 0, r * 2);
  function rings(start) {
    if (id === 1 || id === 3) return;
    for (let j = 0; j < 90; j++) {
      ctx.beginPath();
      const a = r * (1.32 + j * 0.011);
      ctx.ellipse(0, 0, a, a * 0.158, 0, start, start + Math.PI);
      ctx.strokeStyle = j > 48 && j < 56 ? shade + '55' : j % 7 ? lit + '59' : '#ffffffb9';
      ctx.lineWidth = j % 6 ? 1.1 : 2.6;
      ctx.stroke();
    }
  }
  rings(Math.PI);
  fill(ctx.createRadialGradient(-r * 0.7, -r * 0.72, 0, 0, 0, r * 1.24), [lit, shade, top]);
  disc(0, 0, r);
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 240; i++) {
    const dy = (rand() * 2 - 1) * r;
    ctx.strokeStyle = rand() < 0.54 ? '#ffffff13' : '#090d2610';
    ctx.lineWidth = rand() ** 4 * 15 + 0.45;
    ctx.beginPath();
    ctx.moveTo(-r, dy);
    ctx.quadraticCurveTo(0, dy + r * 0.19, r, dy);
    ctx.stroke();
  }
  fill(ctx.createRadialGradient(r * 0.55, r * 0.44, r * 0.6, 0, 0, r), [top + '86', mid + '23', lit + 'a8']);
  disc(0, 0, r);
  ctx.restore();
  rings(0);
  ctx.restore();
  // Long, wind-swept cloud banks behind the silhouettes.
  for (let i = 0; i < 55; i++) {
    const cx = rand() * w,
      cy = baseline * (0.42 + rand() * 0.54);
    ctx.fillStyle = light + '13';
    for (let j = 0; j < 18; j++) {
      ctx.beginPath();
      ctx.ellipse(cx + rand() * 270, cy - rand() * 12, rand() * 130, rand() * 3.4, -0.048, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (let l = 0; l < 3; l++) {
    ctx.fillStyle = [shade + '40', top + '55', top + '88'][l];
    ctx.beginPath();
    ctx.moveTo(0, h);
    let ridge = 0;
    for (let i = 0; i <= w; i += 3) {
      ridge = ridge * 0.94 + rand() * 11 - 5.5;
      ctx.lineTo(i, baseline - 53 + 55 * l + ridge + Math.sin(i * 0.019 + l) * 14 + Math.sin(i * 0.006 + id + l) * 38);
    }
    ctx.lineTo(w, h);
    ctx.fill();
  }
  if (id >= 2 && id !== 4)
    for (let i = 0; i < 80; i++) {
      const a = rand() * w,
        b = baseline + 16 - rand() ** 3 * 200;
      ctx.fillStyle = top + '99';
      ctx.fillRect(a, b, 20, 280);
      ctx.fillRect(a + 9, b - 34, 2, 38);
      ctx.fillStyle = lit;
      ctx.fillRect(a + 9, b - 34, 2, 4);
      if (i % 3) ctx.fillRect(a + 2, b + 3, 2, rand() * 72);
    }
  if (miniature) {
    ctx.fillStyle = top;
    ctx.fillRect(0, baseline + 62, w, h);
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = mid;
      ctx.fillRect(rand() * w, baseline + 62 + rand() * 180, rand() * 70, 2);
    }
  }
}
