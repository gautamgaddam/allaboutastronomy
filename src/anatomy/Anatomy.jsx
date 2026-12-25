import { orbitTime } from "./positions";
import Theme from "../Theme";
import Location from "./Location";
import { images } from "./images";
import { useEffect, useState, useRef } from "react";
import { sitePath } from "../sitePath.js";
import { planets } from "../atlas-data.js";
import photos from "../galaxy-images.json";
import {
  chapters,
  readState,
  link,
  historyStops,
  sources,
  research,
  reviewed,
} from "./library.js";
import ImageViewer from "./ImageViewer.jsx";
import Findings, { Readout } from "./Findings.jsx";
import Sky from "./Sky.jsx";
import Emblem from "./Emblem.jsx";
import Viewer from "./Viewer.jsx";
import "./anatomy.css";

const number = (i) => String(i + 1).padStart(2, "0");
function Index({ close, index }) {
  const dialog = useRef();
  const [query, setQuery] = useState("");
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="an-index"
      onClose={close}
      aria-label="Chapters"
    >
      <button onClick={close} aria-label="Close chapters">
        ×
      </button>
      <small>ANATOMY OF THE UNIVERSE</small>
      <h2>Explore by object</h2>
      <input
        type="search"
        aria-label="Search chapters"
        placeholder="Search chapters or features"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {chapters.map(
        (c, i) =>
          [c.title, ...c.parts.map((p) => p.name)]
            .join(" ")
            .toLowerCase()
            .includes(query.trim().toLowerCase()) && (
            <a
              key={c.id}
              onClick={close}
              href={link(c)}
              aria-current={index === i ? "page" : undefined}
            >
              <small>{number(i)}</small>
              <div>
                {c.title}
                <p>{c.question}</p>
              </div>
              <span>↗</span>
            </a>
          ),
      )}
    </dialog>
  );
}
function Evidence({ c }) {
  const photo =
    c.id === "galaxies" ? photos[1] : c.id === "milky-way" ? photos[0] : null;
  const stories = research.filter((s) => s.chapter === c.id);
  return (
    <>
      <details>
        <summary>How do we know?</summary>
        <p>{c.evidence}</p>
        {photo && (
          <figure>
            <img loading="lazy" src={sitePath(photo.image)} alt={photo.title} />
            <figcaption>
              <a href={photo.source}>
                {photo.title} · NASA / {photo.credit} ↗
              </a>
            </figcaption>
          </figure>
        )}
      </details>
      {stories.length > 0 && (
        <details>
          <summary>Research & discoveries</summary>
          {stories.map((s) => (
            <article key={s.url}>
              <small>{s.date}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href={s.url}>Read the mission report ↗</a>
            </article>
          ))}
        </details>
      )}
      <details>
        <summary>Sources & credits</summary>
        <p>
          Science reviewed {reviewed}. Visualisations are educational models.
          Colours and boundaries simplify continuous structures.
        </p>
        {c.sources.map((id) => (
          <a key={id} href={sources[id][1]}>
            {sources[id][0]} ↗
          </a>
        ))}
        {["earth", "sun"].includes(c.id) && (
          <a href={sources.engine[1]}>
            Astronomy Engine · Position calculations ↗
          </a>
        )}
        {c.id === "earth" && (
          <a href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/">
            Surface · NASA Earth Observatory, Blue Marble, January 2004 ↗
          </a>
        )}
        {c.id === "solar-system" && (
          <a href="https://science.nasa.gov/jupiter/jupiter-facts/">
            NASA · Juno and Jupiter’s core ↗
          </a>
        )}
        {c.id === "milky-way" && (
          <a href={sitePath("data/DATA-CREDITS.txt")}>
            DSS2 / STScI / CDS and 2MASS credits ↗
          </a>
        )}
      </details>
      {c.map && (
        <a className="an-map" href={sitePath("/universe/") + "#" + c.map}>
          Open in Galaxy Map ↗
        </a>
      )}
    </>
  );
}
function Compare() {
  const [other, setOther] = useState("jupiter");
  const pair = [planets[2], planets.find((p) => p.id === other)];
  return (
    <details>
      <summary>Compare planets</summary>
      <label>
        Earth and{" "}
        <select value={other} onChange={(e) => setOther(e.target.value)}>
          {planets
            .filter((p) => p.id !== "earth")
            .map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
        </select>
      </label>
      <div className="an-pair">
        {pair.map((p) => (
          <div key={p.id}>
            <i
              style={{
                width:
                  (94 * p.diameter) / Math.max(...pair.map((o) => o.diameter)) +
                  "px",
                backgroundColor: p.color,
              }}
            />
            <strong>{p.name}</strong>
            {p.diameter.toLocaleString("en-US")} km
            <br />
            {p.au} AU
          </div>
        ))}
      </div>
      <p>
        Equatorial diameters shown to scale. AU measures orbital distance in
        Earth–Sun units.
      </p>
    </details>
  );
}
function Special({ view, step, setStep }) {
  const stages = {
    collision: ["Approach", "Tidal pull", "Overlap"],
    energy: ["Fusion", "Scattering", "Convection", "Escape"],
    timeline: historyStops.map((s) => s[0]),
  }[view];
  if (stages)
    return (
      <div className="an-special">
        <small>
          {view === "timeline" ? "COSMIC HISTORY" : "ILLUSTRATIVE SEQUENCE"} ·{" "}
          {step + 1} / {stages.length}
        </small>
        <h3>{stages[step]}</h3>
        <input
          aria-label="Sequence stage"
          type="range"
          min="0"
          max={stages.length - 1}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        {view === "timeline" && (
          <p>
            {historyStops[step][1]} The 3D model shows present-day structure.
          </p>
        )}
      </div>
    );
  if (view === "seismic")
    return (
      <p className="an-special">
        Follow the cyan shear wave to the liquid boundary. The white pressure
        wave bends and passes through. Paths are schematic.
      </p>
    );
  if (view === "matter")
    return (
      <div className="an-special">
        <small>PRESENT ENERGY BUDGET</small>
        <div className="an-budget" />
        <p>
          5% ordinary matter · 27% dark matter · 68% dark energy. These are
          approximate model estimates. Dark energy is associated with
          accelerated expansion.
        </p>
      </div>
    );
  if (view === "field")
    return (
      <p className="an-special">
        The blue curves follow an idealised dipole field. The real field changes
        over time and is distorted by the solar wind.
      </p>
    );
  if (view === "activity")
    return (
      <p className="an-special">
        Dark spots mark cooler plasma. Arches trace magnetic loops and outward
        streaks represent the solar wind.
      </p>
    );
  return null;
}
function Instrument({ state, change }) {
  const { lab, value, view, part } = state;
  const [running, setRunning] = useState(false);
  const motion = state.c.id === "motion";
  const canPlay = motion || view === "overview" || view === "distance";
  const callback = useRef(change);
  callback.current = change;
  useEffect(() => {
    if (!running) return;
    const start = performance.now(),
      from = value === lab.max ? 0 : value;
    const timer = setInterval(() => {
      const next = Math.min(
        lab.max,
        from + Math.floor(((performance.now() - start) * lab.max) / 16000),
      );
      callback.current(next);
      if (next >= lab.max) setRunning(false);
    }, 50);
    return () => clearInterval(timer);
  }, [running]);
  const units =
    value.toLocaleString("en-US") + (lab.unit.length > 1 ? " " : "") + lab.unit;
  return (
    <div className="an-instrument">
      {canPlay && (
        <button className="run-clock" onClick={() => setRunning(!running)}>
          {running ? "Ⅱ Pause" : "▷ Play motion"}
        </button>
      )}
      <label>
        <span>{lab.title}</span>
        <output>
          {view === "scan" ? part.name + " · " : ""}
          {state.c.id === "solar-system"
            ? orbitTime(value).toISOString().slice(0, 10) + " · " + units
            : motion
              ? {
                  orbit: (value * 3.6525).toFixed(1) + " days",
                  galactic: (value * 2.3).toFixed(1) + " million years",
                  cmb: value + " years",
                  expansion: (1 + value / 100).toFixed(2) + "×",
                }[part.id]
              : units}
        </output>
        <input
          type="range"
          aria-label={lab.title}
          min={lab.min || 0}
          max={lab.max}
          value={value}
          aria-valuetext={units}
          style={{
            "--portion":
              (100 * (value - (lab.min || 0))) / (lab.max - (lab.min || 0)) +
              "%",
          }}
          onChange={(e) => {
            setRunning(false);
            change(e.target.valueAsNumber);
          }}
        />
      </label>
    </div>
  );
}
function Journey({ state, open, setHash }) {
  const { c, index, view, part, options } = state;
  const frame = useRef();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const sync = () => setWide(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [step, setStep] = useState(0),
    [reading, setReading] = useState(true);
  useEffect(() => {
    setStep(0);
    setReading(true);
  }, [view]);
  const survey = ["optical", "infrared"].includes(view);
  const next = chapters[index + 1];
  useEffect(() => {
    if (next?.id !== "earth" || navigator.connection?.saveData) return;
    const image = new Image();
    image.fetchPriority = "low";
    image.src = sitePath("anatomy-earth.jpg");
  }, [next]);
  const navigate = (p) => {
    location.hash = link(
      c,
      view,
      p,
      view === "scan" || c.id === "motion" ? undefined : state.value,
    );
  };
  return (
    <main className="an-journey">
      <div className="an-heading">
        <div>
          <a className="an-return" href="#">
            <small>
              ← Atlas &nbsp; / &nbsp; {number(index)} of {chapters.length}
            </small>
          </a>
          <h1>{c.title}</h1>
        </div>
        <div className="an-stops">
          {chapters.map(
            (o, i) =>
              Math.abs(i - index) <= 2 && (
                <a
                  href={link(o)}
                  title={o.title}
                  aria-label={o.title}
                  key={o.id}
                  aria-current={o === c ? "step" : undefined}
                >
                  {number(i)}
                </a>
              ),
          )}
        </div>
      </div>
      <div className="an-layout">
        <section
          ref={frame}
          className="an-frame"
          aria-label="Interactive exhibit"
        >
          <div className="an-views">
            {Object.entries(c.views).map(([id, name]) => (
              <a
                key={id}
                href={link(
                  c,
                  id,
                  ["isolate", "cutaway", "exploded"].includes(id) ? part : null,
                )}
                aria-current={id === view ? "true" : undefined}
              >
                {name}
              </a>
            ))}
          </div>
          <div className="an-stage">
            {c.id === "stars" && (
              <div className="hr-key">← Hotter · Cooler →　 ↑ Brighter</div>
            )}
            {survey ? (
              <div className="an-bands">
                <img
                  className="an-survey"
                  src={sitePath("data/sky-optical.jpg")}
                  alt="Visible sky from the Digitized Sky Survey"
                />
                <img
                  className="an-survey"
                  src={sitePath("data/sky-infrared.jpg")}
                  alt="Near-infrared sky from 2MASS"
                  style={{
                    clipPath: "inset(0 " + (100 - state.value) + "% 0 0)",
                  }}
                />
                {state.value >= 28 && <span>Infrared</span>}
                {state.value <= 72 && <span data-visible="">Visible</span>}
                {state.value > 0 && state.value < 100 && (
                  <i style={{ left: state.value + "%" }} />
                )}
              </div>
            ) : (
              <Viewer
                {...state}
                step={step}
                pick={(id) => {
                  const p = options.find((p) => p.id === id);
                  if (p) navigate(p);
                }}
              />
            )}
          </div>
          {state.lab && (
            <Instrument
              key={view + (c.id === "motion" ? part.id : "")}
              state={state}
              change={(value) => {
                const hash = link(
                  c,
                  view,
                  view === "scan" ? null : part,
                  value,
                );
                history.replaceState(history.state, "", hash);
                setHash(hash);
              }}
            />
          )}
          <div className="an-caption">
            {images[c.id] && (
              <button
                className="an-image-open"
                onClick={() => setPhotoOpen(true)}
                aria-haspopup="dialog"
              >
                HD image ↗
              </button>
            )}
            {document.fullscreenEnabled && (
              <button
                className="an-expand"
                aria-label={wide ? "Exit fullscreen" : "Fullscreen model"}
                onClick={() =>
                  wide
                    ? document.exitFullscreen()
                    : frame.current.requestFullscreen()
                }
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path
                    d={
                      wide
                        ? "M9 3V9H3 M15 3V9H21 M3 15H9V21 M21 15H15V21"
                        : "M3 9V3H9 M15 3H21V9 M3 15V21H9 M15 21H21V15"
                    }
                  />
                </svg>
              </button>
            )}
            {photoOpen && (
              <ImageViewer chapter={c.id} close={() => setPhotoOpen(false)} />
            )}
            <span>{view === "cloud" ? "Beyond the planets" : c.scale}</span>
            {survey
              ? "2MASS infrared · DSS2 visible"
              : view === "overview"
                ? "Distances compressed · sizes enlarged"
                : view === "cloud"
                  ? "Hypothetical · scale compressed"
                  : c.note}
          </div>
        </section>
        <aside className="an-reading">
          <button
            className="an-fold"
            aria-expanded={reading}
            onClick={() => setReading(!reading)}
          >
            {c.question} <span>{reading ? "−" : "+"}</span>
          </button>
          <div className={reading ? "" : "an-closed"}>
            {c.summary && <p className="an-summary">{c.summary}</p>}
            <Special view={view} step={step} setStep={setStep} />
            {survey ? (
              <p>
                These maps show the sky from inside the Milky Way. Compare the
                dark dust lanes in visible light with the stars revealed through
                the dust in near-infrared light.
              </p>
            ) : (
              <>
                <div className="an-choices">
                  {options.map((p) => (
                    <button
                      key={p.id}
                      aria-pressed={p === part}
                      onClick={() => navigate(p)}
                    >
                      {p.color && <i style={{ backgroundColor: p.color }} />}
                      {p.name}
                    </button>
                  ))}
                </div>
                <div className="an-copy" aria-live="polite">
                  <small>{part.confidence}</small>
                  <h2>{part.name}</h2>
                  {part.measurement && <strong>{part.measurement}</strong>}
                  <p>{part.text}</p>
                  <Readout state={state} />
                </div>
              </>
            )}
            {["earth", "solar-system"].includes(c.id) && <Compare />}
            {state.lab && (
              <div className="an-lab-note">
                <small>Try it · {state.lab.title}</small>
                <p>{state.lab.note}</p>
              </div>
            )}
            <Location
              c={c}
              part={part}
              days={c.id === "solar-system" ? state.value : undefined}
            />
            <Findings state={state} />
            <Evidence c={c} />
          </div>
        </aside>
      </div>
      <div className="an-footer">
        <a href={index ? link(chapters[index - 1]) : "#"}>
          ← {index ? chapters[index - 1].title : "Introduction"}
        </a>
        <button onClick={open}>Chapters</button>
        <a href={next ? link(next) : "#"}>
          {next ? next.title : "Finish journey"} →
        </a>
      </div>
    </main>
  );
}
export default function Anatomy() {
  const [hash, setHash] = useState(location.hash),
    [menu, setMenu] = useState(false);
  const state = readState(hash);
  useEffect(() => {
    const sync = () => setHash(location.hash);
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    document.title =
      (state.index < 0 ? "" : state.c.title + " · ") +
      "Anatomy of the Universe | All About Astronomy";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [state.index]);
  const open = () => setMenu(true);
  return (
    <div className="an">
      <div className="an-top">
        <a
          className="an-logo"
          href={sitePath("/")}
          aria-label="All About Astronomy home"
        >
          <i />
          All About Astronomy
        </a>
        <a href={sitePath("/universe/")}>Galaxy Map ↗</a>
        <Theme />
        <button onClick={open}>☰ &nbsp; Chapters</button>
      </div>
      {state.index < 0 ? (
        <main className="an-intro">
          <Sky />
          <div className="an-sky">
            <Viewer
              {...readState("#chapter=earth")}
              intro
              step={0}
              pick={(id) =>
                (location.hash = link(chapters[5], "cutaway", { id }))
              }
            />
            <a className="an-preview" href={link(chapters[5])}>
              Inside Earth ↗
            </a>
          </div>
          <div className="an-hero">
            <small>
              <i /> Interactive 3D atlas
            </small>
            <h1>
              Anatomy of
              <br />
              <em>the Universe</em>
            </h1>
            <p>
              Trace the threads between galaxies, follow energy through the Sun
              and look beneath Earth’s crust.
            </p>
            <div>
              <a href={link(chapters[0])}>Begin the journey &nbsp; →</a>
              <button onClick={open}>Explore by object</button>
            </div>
          </div>
          <div className="an-more">
            <a href="#chapter=motion">↗ Motion through space</a>
            <a href="#chapter=mercury">Planet interiors</a>
            <a href="#chapter=nebulae">Nebulae & stars</a>
            <a href="#chapter=compact">Black holes</a>
            <button onClick={open}>All {chapters.length} chapters →</button>
          </div>
          <div className="an-strip">
            {chapters.slice(0, 6).map((o, i) => (
              <a href={link(o)} key={o.id}>
                <Emblem index={i} />
                <span>
                  <small>{number(i)}</small>
                  {o.title}
                </span>
              </a>
            ))}
          </div>
        </main>
      ) : (
        <Journey state={state} key={state.c.id} open={open} setHash={setHash} />
      )}
      {menu && <Index close={() => setMenu(false)} index={state.index} />}
    </div>
  );
}
