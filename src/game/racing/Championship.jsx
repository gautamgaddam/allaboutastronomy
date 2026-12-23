import {Glyph} from '../FlightDeck.jsx';
import React, {useEffect, useRef, useState} from 'react';
import {
  RACE_KEY,
  LEVELS,
  recordKey,
  available,
  CRAFT,
  PARTS,
  SLOTS,
  clock,
  stats,
  loadGarage,
  normalizeGarage,
  recordFinish,
} from './garage.js';
import {TRACKS, circuit, clamp, FORK, MERGE, GATES, sample} from './tracks.js';
import {createRace, advanceRace, raceHUD, LAPS} from './sim.js';
import {raceWorld, preview} from './renderer.js';
import {raceAudio} from './audio.js';
import {raceLine} from './tactics.js';
import {skyline} from './scenery.js';
import './championship.css';
import './paddock.css';

const labels = ['Coast podium', 'Canyon podium', 'Circuit podium', 'Helion Cup'];
const ordinal = (n) => n + (['', 'st', 'nd', 'rd'][n] || 'th');
const mapPaths = new Map();
export function CourseMap({id, race}) {
  const track = circuit(id);
  if (!mapPaths.has(id)) {
    let path = '';
    for (let s = 0; s < track.length; s += 20) {
      const {x, z} = sample(track, s);
      path += (s ? 'L' : 'M') + Math.round(x) + ' ' + Math.round(z);
    }
    mapPaths.set(id, path + 'Z');
  }
  return (
    <svg viewBox="-220 -1820 2120 2660" aria-hidden="true" className="hr-map">
      <path d={mapPaths.get(id)} fill="none" stroke="currentColor" strokeWidth="74" strokeLinejoin="round" />
      <path stroke="currentColor" strokeWidth="42" d={'M0 -' + FORK + 'V-' + MERGE} />
      <path stroke="#fff" strokeWidth="75" d="M-152 0h304" />
      {[5, 10].map((gate) => {
        const f = sample(track, (gate * track.length) / GATES);
        return <circle key={gate} cx={f.x} cy={f.z} r="78" fill="#ff955e" />;
      })}
      {race &&
        race.racers
          .slice()
          .reverse()
          .map((r) => {
            const f = sample(track, r.s, r.express);
            return (
              <circle
                key={r.id}
                cx={f.x}
                cy={f.z}
                r={r.id ? 83 : 144}
                stroke="#201625"
                strokeWidth="27"
                fill={r.id ? '#fff' : '#ffcc47'}
              />
            );
          })}
    </svg>
  );
}
export function Turntable({id, reduced}) {
  const canvas = useRef();
  useEffect(() => preview(canvas.current, id, reduced), [id, reduced]);
  return (
    <div className="hr-pad">
      <span aria-hidden="true">0{id + 1}</span>
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label={
          CRAFT[id].name +
          ' hover racer. Drag or use arrow keys to rotate. Pinch, scroll or use plus and minus to zoom.'
        }
      />
      <small>Drag to rotate · Pinch or scroll to zoom</small>
    </div>
  );
}

function Landscape({id}) {
  const ref = useRef();
  useEffect(() => skyline(ref.current, id, true), [id]);
  return <canvas ref={ref} className="hr-landscape" aria-hidden="true" />;
}

// A separate race instance for scouting. Never writes to the player's garage.
function Tour({id, profile, close}) {
  const [index, select] = useState(id);
  const [run, restart] = useState(0);
  const [settings, setSettings] = useState(profile);
  const demo = React.useMemo(() => createRace(index, profile), [index, profile, run]);
  const next = (offset) => select((index + TRACKS.length + offset) % TRACKS.length);
  return (
    <Race
      key={index + '-' + run}
      race={demo}
      profile={settings}
      save={setSettings}
      retry={() => restart(run + 1)}
      finish={() => next(1)}
      back={close}
      tour={next}
    />
  );
}

function Garage({profile, save, track, setTrack, start, exit}) {
  const [tour, setTour] = useState(false);
  const [inspect, setInspect] = useState(profile.craft);
  const [tuning, setTuning] = useState(false);
  const craft = stats(inspect, profile.parts),
    owned = available(profile.tier, inspect);
  const current = stats(profile.craft, profile.parts);
  const stage = TRACKS[track];
  const gp = track >= 3;
  if (tour) return <Tour id={track} profile={profile} close={() => setTour(false)} />;
  return (
    <main className="hr hr-lobby" style={{'--paint': craft.color}}>
      <div className="hr-frame">
        <header>
          <div className="hr-kicker">
            <i /> VOIDROIT <em>/</em> RACING DIVISION
          </div>
          <button onClick={exit} aria-label="Hangar">
            ← Hangar
          </button>
        </header>
        <div className="hr-intro">
          <h1>
            Helion <span>Championship</span>
          </h1>
          <strong>
            {gp
              ? 'Grand Prix · Exhibition'
              : profile.tier === 4
                ? '★ Helion Cup won'
                : profile.tier >= 2
                  ? 'Win the final for the cup'
                  : 'Finish top 3 to advance'}
          </strong>
        </div>
        <div className="hr-layout">
          <section className="hr-left">
            <div className="hr-tabs">
              <button
                aria-pressed={!tuning && !gp}
                onClick={() => {
                  setTrack(track % 3);
                  setTuning(false);
                }}
              >
                Circuits
              </button>
              <button
                aria-pressed={!tuning && gp}
                onClick={() => {
                  setTrack((track % 3) + 3);
                  setTuning(false);
                }}
              >
                Grand Prix
              </button>
              <button aria-pressed={tuning} onClick={() => setTuning(true)}>
                Performance parts
              </button>
            </div>
            {!tuning ? (
              <>
                {TRACKS.map((c, i) => {
                  if (i >= 3 !== gp) return null;
                  const best = profile.best[recordKey(i, profile.difficulty)];
                  const record = profile.records[i],
                    open = i % 3 <= profile.tier;
                  return (
                    <button
                      className="hr-course"
                      key={c.name}
                      style={{'--tint': c.color}}
                      disabled={!open}
                      aria-pressed={i === track}
                      onClick={() => setTrack(i)}
                    >
                      <Landscape id={i} />
                      <CourseMap id={i} />
                      <span>
                        <small>
                          0{(i % 3) + 1} / {c.level}
                        </small>
                        <b>{c.name}</b>
                        <small>
                          {!open
                            ? 'Requires ' + labels[(i % 3) - 1]
                            : best
                              ? profile.difficulty + ' · ' + clock(best)
                              : record
                                ? 'Cup best · ' + ordinal(record.place)
                                : '3 laps · 3 sectors'}
                        </small>
                      </span>
                      <strong aria-hidden="true">
                        {!open ? (
                          <svg
                            width="16"
                            height="18"
                            viewBox="0 0 16 18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          >
                            <rect x="2" y="8" width="12" height="9" rx="2" />
                            <path d="M4 8V5a4 4 0 018 0v3M8 11v3" />
                          </svg>
                        ) : record?.place === 1 ? (
                          '★'
                        ) : (
                          '›'
                        )}
                      </strong>
                    </button>
                  );
                })}
                <div className="hr-tip">
                  <b>{stage.shortcut}</b> · Take the narrow left split. {stage.tip}
                </div>
              </>
            ) : (
              <div className="hr-parts">
                <p>One part per slot. Select again to remove.</p>
                {SLOTS.map((slot) => (
                  <section key={slot}>
                    <small>{slot}</small>
                    {PARTS.filter((p) => p.slot === slot).map((p) => {
                      const on = profile.parts[slot] === p.id,
                        locked = profile.tier < p.tier;
                      return (
                        <button
                          key={p.id}
                          disabled={locked}
                          aria-pressed={on}
                          onClick={() => save({...profile, parts: {...profile.parts, [slot]: on ? null : p.id}})}
                        >
                          <span>
                            {on ? '✓ ' : ''}
                            {p.name}
                          </span>
                          <small>{locked ? labels[p.tier - 1] : p.effect}</small>
                        </button>
                      );
                    })}
                  </section>
                ))}
              </div>
            )}
          </section>
          <section className="hr-bay">
            <div className="hr-craft-title">
              <h2>
                <span>R-0{inspect + 1}</span> {craft.name}
              </h2>
              <small>{owned ? craft.type : 'Unlock · ' + labels[inspect === 3 ? 3 : inspect - 1]}</small>
            </div>
            <button className="hr-tour" onClick={() => setTour(true)}>
              ▷ &nbsp; Preview all tracks
            </button>
            <Turntable id={inspect} reduced={profile.reduced} />
            <div className="hr-specs">
              {[
                ['Speed', 'speed', 120],
                ['Thrust', 'thrust', 55],
                ['Steering', 'turn', 130],
                ['Boost', 'duration', 7.5],
              ].map(([label, key, max]) => (
                <div key={key}>
                  <small>
                    {label} <b>{+craft[key].toFixed(1)}</b>
                  </small>
                  <div>
                    <i style={{width: (craft[key] * 100) / max + '%'}} />
                  </div>
                  {!owned && <small>{(craft[key] - current[key]).toFixed(1)} vs equipped</small>}
                </div>
              ))}
            </div>
            <div className="hr-picks">
              {CRAFT.map((c, i) => (
                <button
                  key={i}
                  aria-pressed={inspect === i}
                  onClick={() => {
                    setInspect(i);
                    if (available(profile.tier, i)) save({...profile, craft: i});
                  }}
                >
                  <small>{available(profile.tier, i) ? (profile.craft === i ? 'Equipped' : 'Select') : 'Locked'}</small>
                  <i style={{background: c.color}} />
                  {c.name}
                </button>
              ))}
            </div>
          </section>
        </div>
        <footer>
          <div className="hr-level">
            {LEVELS.map((d) => (
              <button key={d} aria-pressed={profile.difficulty === d} onClick={() => save({...profile, difficulty: d})}>
                {d === 'extra hard' ? 'Extra Hard' : d}
              </button>
            ))}
          </div>
          <button className="hr-primary" onClick={start}>
            Race {stage.name} →
          </button>
        </footer>
        <div className="hr-foot">
          <span>
            {profile.difficulty === 'extra hard' && 'Equal setup · 8 × '}
            {CRAFT[profile.craft].name} · {Object.keys(profile.parts).length}/3 parts · 7 rivals · 3 laps
          </span>
          <label>
            <input
              type="checkbox"
              checked={profile.reduced}
              onChange={() => save({...profile, reduced: !profile.reduced})}
            />{' '}
            Reduced motion
          </label>
        </div>
      </div>
    </main>
  );
}

const driving = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', ' ', 'r', 'f'];
function Controls({state, auto, item}) {
  function steer(e) {
    const box = e.currentTarget.getBoundingClientRect();
    const value = clamp(((e.clientX - box.left) / box.width) * 2 - 1, -1, 1);
    state.current.axis = value;
    e.currentTarget.style.setProperty('--x', value * 60 + '%');
  }
  const hold = (key, label) => (
    <button className={'pedal-'+label.toLowerCase()}
      onPointerUp={()=>state.current.touch.delete(key)}
      onPointerCancel={()=>state.current.touch.delete(key)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        state.current.touch.add(key);
      }}
      onLostPointerCapture={() => state.current.touch.delete(key)}
    >
      <Glyph name={key==='w'?'cruise':label.toLowerCase()}/>{label}
    </button>
  );
  return (
    <div className="hr-touch">
      <div
        className="hr-stick"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          steer(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) steer(e);
        }}
        onLostPointerCapture={(e) => {
          state.current.axis = 0;
          e.currentTarget.style.setProperty('--x', '0%');
        }}
      >
        <span>‹</span>
        <b>Steer</b>
        <span>›</span>
      </div>
      <div className="hr-pedals">
        {!auto && hold('w', 'Gas')}
        {hold(' ', 'Drift')}
        {hold('s', 'Brake')}
        {item&&<button className="pedal-use" aria-label="Use" onClick={() => (state.current.use = true)}>Use</button>}
        {hold('shift', 'Boost')}
      </div>
    </div>
  );
}
function Cockpit({hud}) {
  return (
    <svg viewBox="0 0 1200 330" preserveAspectRatio="none" className="hr-canopy" aria-hidden="true">
      <path fill="#0d1024" d="M0 0 185 163 360 192 444 260H756L840 192 1015 163 1200 0V330H0Z" />
      {[1, -1].map((sign) => (
        <g key={sign} transform={sign === 1 ? '' : 'translate(1200 0) scale(-1 1)'}>
          <path fill="#383e57" d="M0 10 178 165 311 190 394 280H0Z" />
          <path fill="#919ab0" d="M0 10 178 165 324 189 346 205 174 177Z" />
          <path fill="#242437" d="M0 31 153 176 128 224 0 164Z" />
          <path fill="#0d1625" stroke="#616b86" strokeWidth="4" d="M186 197 318 217 368 277H153Z" />
          <path fill="none" stroke="#7af2ef" strokeWidth="4" d="M3 45 137 179 125 193" />
          {Array.from({length: 8}, (_, i) => (
            <path
              key={i}
              d={'M' + (190 + i * 17) + ' 262v-' + (45 - i * 3)}
              strokeWidth="11"
              stroke={
                i < (sign === 1 ? hud.speed / 17 : hud.heat / 13) ? (sign === 1 ? '#60efea' : '#ff9943') : '#3d4058'
              }
            />
          ))}
          <path fill="#505b71" d="M0 260 142 270 101 297H0Z" />
          <path fill="#41202b" stroke="#ffbb4f" strokeWidth="3" d="M356 207 406 250 398 262 342 207Z" />
        </g>
      ))}
    </svg>
  );
}
function Race({race, profile, finish, retry, back, save, tour}) {
  const [touch, setTouch] = useState(() => matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0);
  const sky = useRef(),
    canvas = useRef(),
    runtime = useRef({paused: false, cockpit: false, auto: touch, axis: 0, keys: new Set(), touch: new Set()});
  const [paused, setPaused] = useState(false),
    [cockpit, setCockpit] = useState(false),
    [auto, setAuto] = useState(touch);
  const [hud, setHud] = useState(() => raceHUD(race)),
    [compat, setCompat] = useState(false);
  const cfg = useRef(profile);
  cfg.current = profile;
  const live = runtime.current;
  function clear() {
    live.keys.clear();
    live.touch.clear();
    live.axis = 0;
    live.use = false;
  }
  function pause(on) {
    live.paused = on;
    setPaused(on);
    clear();
    if (!on) live.audio?.unlock();
  }
  function view() {
    live.cockpit = !live.cockpit;
    setCockpit(live.cockpit);
  }
  function toggle() {
    live.auto = !live.auto;
    setAuto(live.auto);
  }
  function recover() {
    live.recover = true;
    pause(false);
  }
  useEffect(() => {
    const renderer = raceWorld(canvas.current, sky.current, race);
    setCompat(renderer.compat);
    try {
      live.audio = raceAudio(profile.craft, profile.muted);
    } catch {
      /* Audio is optional. */
    }
    const down = (e) => {
      const k = e.key.toLowerCase();
      if (e.metaKey || e.altKey || e.ctrlKey) return;
      if (k === 'p' || k === 'escape') {
        if (!e.repeat) pause(!live.paused);
        return;
      }
      if (live.paused) return;
      if (k === 'f' && !e.repeat) live.use = true;
      if (k === 'z' && !e.repeat) view();
      if (driving.includes(k)) {
        e.preventDefault();
        live.keys.add(k);
      }
    };
    const up = (e) => live.keys.delete(e.key.toLowerCase());
    const blur = () => pause(true);
    const visibility = () => {
      if (document.hidden) blur();
    };
    const unlock = () => live.audio?.unlock();
    const listeners = [
      [window, 'keydown', down],
      [window, 'keyup', up],
      [window, 'blur', blur],
      [document, 'visibilitychange', visibility],
      [window, 'pointerdown', unlock],
      [window, 'keydown', unlock],
    ];
    listeners.forEach(([el, name, fn]) => el.addEventListener(name, fn));
    let last = 0,
      updated = -100,
      raf;
    const has = (k) => live.keys.has(k) || live.touch.has(k);
    function loop(now) {
      const elapsed = last ? (now - last) / 1000 : 0;
      last = now;
      if (!live.paused) {
        const tick = race.tick;
        advanceRace(
          race,
          elapsed,
          tour
            ? raceLine(race, race.racers[0])
            : {
                throttle: live.auto || has('w') || has('arrowup'),
                brake: has('s') || has('arrowdown'),
                steer: live.axis || Number(has('d') || has('arrowright')) - Number(has('a') || has('arrowleft')),
                drift: has(' '),
                boost: has('shift'),
                use: live.use,
                reset: has('r') || live.recover,
              },
        );
        if (tick !== race.tick) live.use = live.recover = false;
      }
      live.audio?.update(race, live.paused, cfg.current.muted);
      if (!live.paused || updated < 0) {
        renderer.render(live.cockpit, cfg.current.reduced);
        if (now - updated >= 65) {
          setHud(raceHUD(race));
          updated = now;
        }
      }
      if (race.done || (tour && race.racers[0].lap > 1)) {
        finish(raceHUD(race));
        return;
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      renderer.dispose();
      live.audio?.dispose();
      listeners.forEach(([el, name, fn]) => el.removeEventListener(name, fn));
    };
  }, [race]);
  return (
    <main className={'hr hr-race'+(touch&&!tour?' hr-mobile':'')}>
      <canvas className="hr-sky" ref={sky} />
      <canvas className="hr-scene" ref={canvas} aria-label={race.track.name + ' hover race'} />
      {tour && !paused && (
        <nav className="hr-tourbar" aria-label="Circuit preview">
          <button aria-label="Previous track" onClick={() => tour(-1)}>
            ‹
          </button>
          <div>
            <small>Demo lap · 0{race.track.id + 1} / 06</small>
            <b>{race.track.name}</b>
          </div>
          <button aria-label="Next track" onClick={() => tour(1)}>
            ›
          </button>
          <button onClick={back}>Exit preview</button>
        </nav>
      )}
      {hud.boost && !profile.reduced && <div className="hr-rush" />}
      {cockpit && <Cockpit hud={hud} />}
      <div className="hr-progress" aria-hidden="true">
        <i style={{width: (100 * Math.max(0, race.racers[0].s)) / (race.track.length * LAPS) + '%'}} />
      </div>
      <div className="hr-racetop">
        <div className="hr-score">
          <strong>
            {hud.place}
            <small>/8</small>
          </strong>
          <div>
            <b>
              LAP {hud.lap}/{LAPS}
            </b>
            <small>
              Gate {hud.gate}/{GATES}
            </small>
          </div>
        </div>
        <div className="hr-timer">
          {clock(hud.time)}
          <small>
            S{hud.sector} {hud.delta != null && ' · Prev ' + (hud.delta > 0 ? '+' : '') + hud.delta.toFixed(2) + 's'}
          </small>
          <small className="hr-call">{hud.hint}</small>
          {hud.warning && <small className="hr-danger">⚠ {hud.warning}</small>}
        </div>
        <div className="hr-commands">
          <button onClick={view} aria-label="Switch race camera">
            <Glyph name="camera"/>
          </button>
          <button onClick={() => pause(true)} aria-label="Pause race">
            <Glyph name="pause"/>
          </button>
        </div>
      </div>
      <div className="hr-radar">
        <CourseMap id={race.track.id} race={race} />
        <small>{hud.rival}</small>
      </div>
      {!paused && hud.count >= 0 && (
        <div className="hr-count">
          <div className="hr-lights">
            {[3, 2, 1].map((n) => (
              <i key={n} style={{background: !hud.count ? '#21ffbd' : hud.count <= n ? '#ff4434' : '#481b2a'}} />
            ))}
          </div>
          <strong>{hud.count || 'GO'}</strong>
          <span>
            {tour
              ? 'Autopilot · No progress saved'
              : touch
                ? auto?'Auto throttle · Drag left pad to steer':'Hold Gas · Drag left pad to steer'
                : 'W / ↑ Accelerate · A D Steer · Shift Boost · Space Drift · F Use'}
          </span>
        </div>
      )}
      <div className={'hr-dash' + (hud.locked ? ' hot' : '')}>
        <div>
          <b>{hud.speed}</b>
          <small>Speed</small>
        </div>
        <div>
          <small className="hr-charge">
            {hud.tow
              ? 'Draft · ' + (hud.tow / 60).toFixed(1) + 's'
              : hud.active
                ? hud.active + ' · ' + (hud.remaining / 60).toFixed(1) + 's'
                : hud.item
                  ? hud.item + (hud.locked && hud.item === 'Pulse Drive' ? ' · Locked' : touch ? ' · Use' : ' · F')
                  : '◇ Collect charge'}
          </small>
          <small>
            {hud.locked
              ? 'Cooling'
              : hud.boost && hud.heat >= 85
                ? 'Release boost'
                : hud.boost
                  ? 'Boosting'
                  : hud.drift
                    ? 'Drifting'
                    : 'Boost ready'}{' '}
            · {hud.heat}% heat
          </small>
          <div>
            <i style={{width: hud.heat + '%'}} />
          </div>
        </div>
      </div>
      {!tour && touch && !paused && <Controls state={runtime} auto={auto} item={hud.item} />}
      {paused && (
        <div className="hr-overlay">
          <section role="dialog" aria-label="Race paused">
            <small>
              {race.track.name} · {compat ? 'Compatibility' : '3D graphics'}
            </small>
            <h2>Race paused</h2>
            <p>3 laps · {race.track.id>=3?'Set a personal best. Grand Prix results do not unlock circuits.':race.track.id===2?'Win to claim the Helion Cup.':'Finish in the top three to unlock the next circuit.'}</p>
            <div className="hr-actions">
              <button className="hr-primary" onClick={() => pause(false)}>Resume race</button>
              <button onClick={back}>Racing garage</button>
              {!tour&&touch&&<button onClick={toggle} aria-pressed={auto}>Auto {auto?'on':'off'}</button>}
            </div>
            <details><summary>How to race</summary>
            <p>{touch?(auto?'The craft accelerates automatically. ':'Hold Gas to move. ')+'Drag the left pad. Hold Drift while steering through bends. Hold Boost on straights.':'W accelerates. A and D steer. S brakes. Shift boosts. Space and steer to drift. Z switches view. R recovers.'}</p>
            <p>Release boost before 100% heat. Drive over a pickup and {touch?'tap Use':'press F'}.</p>
            <p>
              Pulse boosts for 2s. Cryo vents 35 heat.{' '}
              {race.difficulty === 'extra hard' && 'Equal setup. Overheating limits speed until 40% heat.'}
              {race.track.id >= 3 &&
                ' Draft behind a rival for 1s and pull out. Coil doubles the burst. Fins sharpen turns. Veil softens one hit.'}
              {race.track.tip} {touch ? 'Drag the steering pad and hold Gas or tap Auto.' : ''}
            </p>
            </details>
            <div className="hr-actions">
              {!tour && <button onClick={recover}>Recover +2s</button>}
              <button onClick={retry}>Restart race</button>
              <button onClick={() => save({...profile, muted: !profile.muted})}>
                {profile.muted ? 'Enable sound' : 'Mute sound'}
              </button>
              {!tour && (
                <button
                  onClick={() => {
                    if (live.auto===touch) toggle();
                    setTouch(!touch);
                  }}
                >
                  {touch ? 'Hide' : 'Show'} touch controls
                </button>
              )}
              <button onClick={() => save({...profile, reduced: !profile.reduced})}>
                Reduced motion {profile.reduced ? 'on' : 'off'}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
export default function Championship({exit,runTrack,navigate}) {
  const [profile, setProfile] = useState(loadGarage);
  const [track, setTrack] = useState(() => Math.min(profile.tier, 2));
  const [race, setRace] = useState(null),
    [result, setResult] = useState(null),
    [local, setLocal] = useState(true);
  const current = useRef(profile),
    run = useRef(0);
  function save(data) {
    const next = normalizeGarage(data);
    current.current = next;
    setProfile(next);
    try {
      localStorage.setItem(RACE_KEY, JSON.stringify(next));
      setLocal(true);
    } catch {
      setLocal(false);
    }
  }
  function start(index = track) {
    navigate('run',index);
    run.current++;
    setTrack(index);
    setRace(createRace(index, profile));
    setResult(null);
  }
  function finish(hud) {
    const old = current.current;
    const next = recordFinish(old, track, hud.place, hud.time);
    save(next);
    setResult({...hud, old: old.tier, record: hud.time < (old.best[recordKey(track, old.difficulty)] ?? Infinity)});
    setRace(null);
  }
  useEffect(()=>{
    if(runTrack===null){
      setRace(null);
      setResult(null);
    }else if(!race&&!result&&TRACKS[runTrack]&&profile.tier>=runTrack%3){
      setTrack(runTrack);
      setRace(createRace(runTrack,profile));
    }
  },[runTrack]);
  const back = () => {
    navigate('cup');
    setRace(null);
    setResult(null);
  };
  const again = () => start();
  return (
    <>
      {!local && (
        <small className="hr-storage" role="status">
          Storage unavailable · Progress lasts until you leave Race mode
        </small>
      )}
      {race ? (
        <Race key={run.current} race={race} profile={profile} finish={finish} save={save} retry={again} back={back} />
      ) : result ? (
        <main className="hr hr-results">
          <section>
            <div className="hr-kicker">Helion Championship / {TRACKS[track].name}</div>
            <h1>{track === 2 && result.place === 1 ? '★ Helion Cup' : ordinal(result.place) + ' place'}</h1>
            <h2>
              {clock(result.time)} {result.record && <small>Personal best</small>}
            </h2>
            <p>
              {track >= 3
                ? 'Grand Prix · ' + profile.difficulty
                : result.place > 3
                  ? 'Finish in the top three to earn a podium.'
                  : track === 2
                    ? result.place === 1
                      ? 'Championship won!'
                      : 'Win the final to lift the cup.'
                    : 'Qualified for ' + TRACKS[track + 1].name}
            </p>
            <div className="hr-analysis">
              <small>{result.place === 1 ? 'Sector totals' : 'Sector gaps to winner'}</small>
              <div>
                {[0, 1, 2].map((i) => {
                  const time = result.sectors.reduce(
                    (sum, t, k) => sum + (k % 3 === i ? t - (result.place === 1 ? 0 : result.winner[k]) : 0),
                    0,
                  );
                  return (
                    <b key={i}>
                      S{i + 1} {result.place !== 1 && time > 0 ? '+' : ''}
                      {time.toFixed(2)}s
                    </b>
                  );
                })}
              </div>
              <p>
                {result.contacts} contacts · {result.locks} lockouts · {result.missed} pickups missed
              </p>
              <p>
                {result.locks
                  ? 'Release boost before full heat. Cool down through the bends.'
                  : result.contacts
                    ? 'Brake before turn-in and give the barriers more room.'
                    : result.missed
                      ? 'Try the cyan chevrons for a burst on exit.'
                      : 'Clean run. Compare your sector splits on retry.'}
              </p>
            </div>
            {profile.tier > result.old && (
              <p>
                Unlocked ·{' '}
                {[
                  ...CRAFT.filter((_, i) => available(profile.tier, i) && !available(result.old, i)).map((c) => c.name),
                  ...PARTS.filter((p) => p.tier > result.old && p.tier <= profile.tier).map((p) => p.name),
                ].join(' · ')}
              </p>
            )}
            <div className="hr-actions">
              {track < 2 && result.place <= 3 && (
                <button className="hr-primary" onClick={() => start(track + 1)}>
                  Next circuit →
                </button>
              )}
              <button onClick={again}>Retry</button>
              <button onClick={back}>Racing garage</button>
              <button onClick={exit}>Hangar</button>
            </div>
          </section>
        </main>
      ) : (
        <Garage profile={profile} save={save} track={track} setTrack={setTrack} start={again} exit={exit} />
      )}
    </>
  );
}
