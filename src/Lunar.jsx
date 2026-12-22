import { useState, useEffect, useRef } from 'react';
import { MoonPhase, Illumination, KM_PER_AU } from 'astronomy-engine';
import { sitePath } from './sitePath';

const phases = [
  'New moon',
  'Waxing crescent',
  'First quarter',
  'Waxing gibbous',
  'Full moon',
  'Waning gibbous',
  'Last quarter',
  'Waning crescent',
];
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
});
function observation(now, offset) {
  const date = new Date(now);
  date.setDate(date.getDate() + offset);
  const phase = MoonPhase(date);
  const light = Illumination('Moon', date);
  // Name the quarter or syzygy on the nearest daily sample.
  const quadrant = Math.round(phase / 90);
  const nearQuarter = Math.abs(phase - 90 * quadrant) < 6;
  return {
    date,
    offset,
    name: phases[
      nearQuarter ? (quadrant * 2) % 8 : Math.floor(phase / 90) * 2 + 1
    ],
    fraction: light.phase_fraction,
    distance: Math.round(light.geo_dist * KM_PER_AU),
    waxing: phase < 180,
  };
}

// Orthographic lunar relief. R stores reflectance and G an east-west slope
// sampled from NASA's LROC and LOLA maps. North up, no libration.
function drawMoon(canvas, texture, { fraction, waxing }) {
  const w = canvas.width;
  const ctx = canvas.getContext('2d');
  const frame = ctx.createImageData(w, w);
  const out = frame.data;
  const zSun = 2 * fraction - 1;
  const xSun = Math.sqrt(1 - zSun * zSun) * (waxing ? 1 : -1);
  for (let j = 0; j < w; j++) {
    const y = ((j + 0.5) * 2) / w - 1;
    for (let i = 0; i < w; i++) {
      const x = ((i + 0.5) * 2) / w - 1;
      const r = 1 - x * x - y * y;
      if (r <= 0) continue;
      const z = Math.sqrt(r);
      const k = 4 * (j * w + i);
      const t = texture
        ? 4 *
          (Math.floor((j * texture.width) / w) * texture.width +
            Math.floor((i * texture.width) / w))
        : 0;
      const slope = texture ? (texture.data[t + 1] - 128) / 216 : 0;
      const albedo = texture
        ? Math.max(28, (texture.data[t] - 54) * 1.52)
        : 165;
      const sun = x * xSun + z * zSun;
      const incidence = Math.max(
        0,
        sun + (slope * (xSun * z - zSun * x)) / Math.sqrt(1 - y * y),
      );
      const shade = sun < -0.03 ? 0 : incidence / (incidence + z);
      const v = albedo * (0.105 + Math.sqrt(shade * 2) * (0.83 + 0.19 * z));
      out[k] = v * 1.04;
      out[k + 1] = v * 1.01 + 1;
      out[k + 2] = v * 0.95 + 5;
      out[k + 3] = 255;
    }
  }
  ctx.putImageData(frame, 0, 0);
}
function Disc({ day, texture, large = false }) {
  const canvas = useRef(null);
  const size = large ? 1152 : 80;
  useEffect(() => {
    drawMoon(canvas.current, texture, day);
  }, [texture, day.fraction, day.waxing]);
  return <canvas ref={canvas} width={size} height={size} aria-hidden="true" />;
}

const ticks = Array.from({ length: 180 }, (_, i) => (
  <path
    key={i}
    d={'M300 28v' + (i % 15 === 0 ? 13 : i % 5 === 0 ? 8 : 3)}
    transform={'rotate(' + i * 2 + ' 300 300)'}
  />
));
function Dial({ day, texture, zoom, setZoom }) {
  const [point, setPoint] = useState([50, 50]);
  const surface = useRef(null);
  useEffect(() => {
    if (zoom) surface.current.focus({ preventScroll: true });
  }, [zoom]);
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const drag = useRef(null);
  function pan(e) {
    if (!zoom) return;
    if (
      drag.current &&
      Math.hypot(e.clientX - drag.current.x, e.clientY - drag.current.y) > 5
    )
      drag.current.moved = true;
    const rect = e.currentTarget.getBoundingClientRect();
    setPoint([
      clamp((100 * (e.clientX - rect.left)) / rect.width),
      clamp((100 * (e.clientY - rect.top)) / rect.height),
    ]);
  }

  return (
    <div
      className="dial"
      role="group"
      aria-label={day.name + ', simulated north-up view of the Moon'}
    >
      <button
        ref={surface}
        className="surface"
        aria-label={
          zoom
            ? 'Reset magnification. Use arrow keys to pan'
            : 'Magnify lunar surface'
        }
        aria-pressed={zoom}
        style={{ '--point': point.join('% ') + '%' }}
        onPointerMove={pan}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY };
          pan(e);
        }}
        onClick={(e) => {
          if (e.detail && drag.current?.moved) return;
          setPoint([50, 50]);
          setZoom(!zoom);
        }}
        onKeyDown={(e) => {
          if (!zoom) return;
          if (e.key === 'Escape') setZoom(false);
          if (!e.key.startsWith('Arrow')) return;
          e.preventDefault();
          e.stopPropagation();
          const [x, y] = point;
          setPoint([
            clamp(
              x +
                (e.key === 'ArrowLeft' ? -10 : e.key === 'ArrowRight' ? 10 : 0),
            ),
            clamp(
              y + (e.key === 'ArrowUp' ? -10 : e.key === 'ArrowDown' ? 10 : 0),
            ),
          ]);
        }}
      >
        <Disc day={day} texture={texture} large />
      </button>
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g fill="none" stroke="#ffe1aa" strokeOpacity=".52">
          {ticks}
          <circle cx="300" cy="300" r="278" opacity=".5" />
        </g>
        <g
          fill="#fbc277"
          textAnchor="middle"
          fontSize="12"
          fontFamily="monospace"
        >
          <text x="300" y="14">
            N
          </text>
          <text x="300" y="595">
            S
          </text>
          <text x="9" y="304">
            W
          </text>
          <text x="591" y="304">
            E
          </text>
        </g>
        <g
          visibility={zoom ? 'hidden' : 'visible'}
          stroke="#ffc37d"
          fill="none"
        >
          <path d="M496 232l34-75h58M263 461l-74 51H61" />
          <circle cx="496" cy="232" r="6" />
          <circle cx="263" cy="461" r="6" />
        </g>
        <g
          visibility={zoom ? 'hidden' : 'visible'}
          fill="#ffce93"
          fontFamily="monospace"
          fontSize="13"
        >
          <text x="526" y="147">
            Crisium
          </text>
          <text x="63" y="502">
            Tycho
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function Lunar() {
  const [zoom, setZoom] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [offset, setOffset] = useState(0);
  const [texture, setTexture] = useState(null);
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = img.width;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      setTexture(ctx.getImageData(0, 0, c.width, c.height));
    };
    img.src = sitePath('/lunar-relief.webp');
    return () => {
      clearInterval(timer);
      img.onload = null;
    };
  }, []);
  const days = Array.from({ length: 11 }, (_, i) =>
    observation(now, offset + i - 5),
  );
  const current = days[5];
  return (
    <section
      className="observing"
      aria-label="Lunar observatory"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setOffset(offset - 1);
        if (e.key === 'ArrowRight') setOffset(offset + 1);
      }}
    >
      <div className="wrap lunar-stage">
        <div className="lunar-copy">
          <div className="kicker">
            <i /> Lunar observatory
          </div>
          <h1>The Moon</h1>
          <div aria-live="polite" aria-atomic="true">
            <div className="phase">{current.name}</div>
            <dl>
              <div>
                <dt>Illuminated</dt>
                <dd>{(current.fraction * 100).toFixed(1)}%</dd>
              </div>
              <div>
                <dt>From Earth</dt>
                <dd>
                  {current.distance.toLocaleString('en-US')} <small>km</small>
                </dd>
              </div>
            </dl>
          </div>
          <div className="lunar-actions">
            <a className="atlas-link" href={sitePath('/universe')}>
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m17 7-3.4 6.6L7 17l3.4-6.6Z" />
              </svg>
              Open Galaxy Map
            </a>
            <button
              className="magnify"
              aria-pressed={zoom}
              onClick={() => setZoom(!zoom)}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 20 20"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              >
                <circle cx="8" cy="8" r="6.4" />
                <path d="M13 13l6 6M5 8h6" />
                {!zoom && <path d="M8 5v6" />}
              </svg>
              {zoom ? 'Zoom out' : 'Magnify'}
            </button>
          </div>
        </div>
        <Dial zoom={zoom} setZoom={setZoom} day={current} texture={texture} />
      </div>
      <div className="wrap ephemeris">
        <div className="row">
          <h2>{dateFormat.format(current.date)}</h2>
          <button disabled={!offset} onClick={() => setOffset(0)}>
            ↺ Today
          </button>
        </div>
        <div className="dates">
          <button
            aria-label="Previous day"
            onClick={() => setOffset(offset - 1)}
          >
            ←
          </button>
          {days.map((day, i) => (
            <button
              key={i}
              className="day"
              aria-label={dateFormat.format(day.date) + ' ' + day.name}
              aria-pressed={i === 5}
              onClick={(e) => {
                setOffset(day.offset);
                e.currentTarget.parentElement
                  .querySelector('[aria-pressed=true]')
                  .focus({ preventScroll: true });
              }}
            >
              <Disc day={day} texture={texture} />
              {shortDate.format(day.date)}
            </button>
          ))}
          <button aria-label="Next day" onClick={() => setOffset(offset + 1)}>
            →
          </button>
        </div>
        <div className="credit">
          North-up simulation ·{' '}
          {current.date.toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
          })}{' '}
          local time ·{' '}
          <a
            href="https://science.nasa.gov/svs/cgi-moon-kit/"
            target="_blank"
            rel="noreferrer"
          >
            NASA / GSFC lunar maps ↗
          </a>
        </div>
      </div>
    </section>
  );
}
