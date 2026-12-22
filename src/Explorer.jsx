import Theme from "./Theme";
import { sitePath } from './sitePath.js';
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SkyMap from "./SkyMap";
import SolarMap from "./SolarMap";
import SkyTrails from "./SkyTrails";
import NightSky from "./NightSky";
import {
  LocationPanel,
  TimePanel,
  Icon,
  observingPlaces,
} from "./ObservingPanels";
import { solarSky, horizonMatrix, horizontalCoordinates } from "./sky-observer";
import {
  enrichCatalog,
  planets,
  objectTitle,
  raHours,
  cutoutUrl,
  CATALOG_SOURCE,
  angularSeparation,
} from "./atlas-data";
import { formatDistance } from "./galaxy-facts";
import "./explorer.css";

const modes = [
  ["planetarium", "Observing sky"],
  ["sky", "Sky survey"],
  ["solar", "Solar system"],
  ["catalog", "Catalogue"],
];
const tourIds = [
  "NGC0224",
  "NGC0598",
  "NGC1976",
  "NGC5194",
  "NGC6720",
  "NGC4486",
];
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem("cosmic-atlas-saved") || "[]")
      .filter((v) => v && typeof v.id === "string")
      .slice(0, 30);
  } catch {
    return [];
  }
}
function Photo({ object }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [object.id]);
  if (object.category === "planet")
    return (
      <div className="planet-portrait" style={{ "--planet": object.color }}>
        <span />
      </div>
    );
  return failed ? (
    <div className="photo-failure">
      Image service unavailable.
      <br />
      Catalogue data remains available.
    </div>
  ) : (
    <img
      className="object-photo"
      src={object.image ? sitePath(object.image) : cutoutUrl(object)}
      alt={
        object.title || `Optical sky survey centred on ${objectTitle(object)}`
      }
      onError={() => setFailed(true)}
    />
  );
}
function ObjectStats({ object, unit }) {
  const rows = object.ephemeris
    ? [
        [
          "Distance from Earth",
          object.distanceAu < 0.01
            ? `${Math.round(object.distanceKm).toLocaleString()} km`
            : `${object.distanceAu.toFixed(4)} AU`,
        ],
        ["RA · J2000", raHours(object.ra)],
        ["Dec · J2000", `${object.dec.toFixed(3)}°`],
        ["Apparent magnitude", object.magnitude.toFixed(2)],
        ...(object.phase != null
          ? [
              [
                "Moon illumination",
                `${Math.round((1 - Math.cos((object.phase * Math.PI) / 180)) * 50)}%`,
              ],
            ]
          : []),
        ["Position model", "Astronomy Engine · topocentric"],
      ]
    : object.category === "planet"
      ? [
          ["Mean distance from Sun", `${object.au} AU`],
          ["Orbital period", `${object.period.toLocaleString()} days`],
          ["Diameter", `${object.diameter.toLocaleString()} km`],
          ["Gravity", `${object.gravity} m/s²`],
        ]
      : [
          [
            object.distanceLabel || "Distance from Earth",
            object.distanceLy
              ? formatDistance(object.distanceLy, unit)
              : "Unavailable in this catalogue",
          ],
          ["Type", object.type],
          ["RA · J2000", `${raHours(object.ra)} (${object.ra.toFixed(4)}°)`],
          [
            "Dec · J2000",
            `${object.dec >= 0 ? "+" : ""}${object.dec.toFixed(4)}°`,
          ],
          ["Constellation", object.constellation],
          [
            "Apparent magnitude",
            object.magnitude != null
              ? `${object.magnitude} ${object.band || "V"}`
              : "Unavailable",
          ],
          [
            "Angular size",
            object.size ? `${object.size} arcmin` : "Unavailable",
          ],
          [
            "Redshift",
            object.redshift != null ? String(object.redshift) : "Unavailable",
          ],
        ];
  return (
    <dl className="inspector-stats">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Explorer() {
  const [catalog, setCatalog] = useState([]),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const [solarView, setSolarView] = useState("solar");
  const [mode, setMode] = useState("planetarium"),
    [selected, setSelected] = useState(null),
    [query, setQuery] = useState("");
  const [categories, setCategories] = useState({
      galaxy: true,
      nebula: true,
      cluster: true,
      star: true,
      planet: true,
    }),
    [magnitude, setMagnitude] = useState(13);
  const [grid, setGrid] = useState(false),
    [labels, setLabels] = useState(false),
    [unit, setUnit] = useState("ly");
  const [focus, setFocus] = useState(null),
    [view, setView] = useState({ ra: 10.6847, dec: 41.269, fov: 6 });
  const [mobilePanel, setMobilePanel] = useState(null),
    [saved, setSaved] = useState(loadSaved),
    [savedOnly, setSavedOnly] = useState(false);
  const [comparison, setComparison] = useState([]),
    [showCompare, setShowCompare] = useState(false),
    [tour, setTour] = useState(-1);
  const [playing, setPlaying] = useState(false),
    [speed, setSpeed] = useState(100),
    [day, setDay] = useState(0),
    [notice, setNotice] = useState("");
  const [survey, setSurvey] = useState("optical"),
    [rotation, setRotation] = useState(0);
  const search = useRef(null);
  const root = useRef(null);
  const [stars, setStars] = useState([]);
  const [observingLocation, setObservingLocation] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem("atlas-observer"));
      if (
        v &&
        Number.isFinite(v.lat) &&
        Number.isFinite(v.lon) &&
        Math.abs(v.lat) <= 90 &&
        Math.abs(v.lon) <= 180
      )
        return v;
    } catch {}
    return observingPlaces[0];
  });
  const [time, setTime] = useState(Date.now),
    [rate, setRate] = useState(1);
  const [observationPanel, setObservationPanel] = useState(null),
    [nightMode, setNightMode] = useState(false);
  const [layers, setLayers] = useState({
    constellations: true,
    surveyBackground: true,
    azimuthal: false,
    equatorial: false,
    ground: true,
    atmosphere: false,
    deepSky: false,
    labels: true,
    ecliptic: false,
    meridian: false,
  });
  const [commands, setCommands] = useState(null),
    [nightView, setNightView] = useState({ az: 180, alt: 25, fov: 125 });
  const bodies = useMemo(
    () => solarSky(time, observingLocation),
    [time, observingLocation],
  );
  const matrix = useMemo(
    () => horizonMatrix(time, observingLocation),
    [time, observingLocation],
  );
  const [trail,setTrail] = useState(null);
  function exitTrail(){
    if(!trail) return;
    setLayers(trail.originalLayers);
    setTrail(null);
    setSelected(null);
    setFocus(null);
    skyCommand("reset");
  }
  useEffect(() => {
    if(trail && trail.id !== selected?.id) {
      setLayers(trail.originalLayers);
      setTrail(null);
    }
  },[trail,selected]);
  const trailTargets = useMemo(() => new Map(
    [...catalog, ...stars].map(object => [object.id,object])
  ), [catalog, stars]);
  const currentSelected = selected?.ephemeris
    ? bodies.find((o) => o.id === selected.id) || selected
    : selected;
  const selectedHorizontal =
    currentSelected && Number.isFinite(currentSelected.ra)
      ? horizontalCoordinates(currentSelected.ra, currentSelected.dec, matrix)
      : null;
  const sunAltitude = horizontalCoordinates(
    bodies[0].ra,
    bodies[0].dec,
    matrix,
  ).alt;
  const visibleTargets = useMemo(
    () =>
      [
        ...bodies,
        ...stars.filter((o) => o.magnitude < 2),
        ...catalog.filter((o) => o.featured),
      ]
        .map((o) => ({ ...o, ...horizontalCoordinates(o.ra, o.dec, matrix) }))
        .filter((o) => o.alt > 15 && o.name !== "Sun")
        .sort((a, b) => (a.magnitude ?? 20) - (b.magnitude ?? 20))
        .slice(0, 24),
    [bodies, stars, catalog, matrix],
  );
  const onNightView = useCallback((v) => setNightView(v), []);
  const toggleLayer = (id) => setLayers((old) => ({ ...old, [id]: !old[id] }));
  const openObservation = (id) => {
    setMobilePanel(null);
    setObservationPanel((old) => (old === id ? null : id));
  };
  const skyCommand = (action, extra = {}) =>
    setCommands({ action, ...extra, token: performance.now() });
  function fullscreen() {
    const action = document.fullscreenElement
      ? document.exitFullscreen()
      : root.current?.requestFullscreen?.();
    action?.catch(() =>
      setNotice("Fullscreen is unavailable in this browser."),
    );
  }
  useEffect(() => {
    const controller = new AbortController();
    fetch(sitePath("/data/stars.json"), { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(setStars)
      .catch((e) => {
        if (e.name !== "AbortError")
          setNotice("Bright-star catalogue could not load. Reload to retry.");
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("atlas-observer", JSON.stringify(observingLocation));
    } catch {}
  }, [observingLocation]);
  useEffect(() => {
    if (!rate) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now(),
        delta = now - last;
      last = now;
      setTime((t) =>
        Math.max(
          Date.UTC(1900, 0, 1),
          Math.min(Date.UTC(2101, 0, 1) - 1, t + delta * rate),
        ),
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [rate]);
  useEffect(() => {
    document.title = "Cosmic Atlas · All About Astronomy";
    const viewport = window.visualViewport;
    const updateHeight = () =>
      document.documentElement.style.setProperty(
        "--observatory-height",
        `${viewport?.height || window.innerHeight}px`,
      );
    updateHeight();
    viewport?.addEventListener("resize", updateHeight);
    return () => {
      viewport?.removeEventListener("resize", updateHeight);
      document.documentElement.style.removeProperty("--observatory-height");
    };
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch(sitePath("/data/catalog.json"), { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error("Catalogue could not be loaded");
        return r.json();
      })
      .then((data) => {
        const enriched = enrichCatalog(data);
        setCatalog(enriched);
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("cosmic-atlas-saved", JSON.stringify(saved));
    } catch {
      setNotice(
        "Browser storage is unavailable. Saved views last for this session.",
      );
    }
  }, [saved]);
  const select = useCallback((object) => {
    setTour(-1);
    setSelected(object);
    setMobilePanel("details");
  }, []);
  const goTo = useCallback(
    (object) => {
      setSelected(object);
      if (
        mode === "planetarium" &&
        horizontalCoordinates(
          object.ra,
          object.dec,
          horizonMatrix(time, observingLocation),
        ).alt < 0
      ) {
        setLayers((old) => ({ ...old, ground: false }));
        setNotice(
          "This target is below the horizon at the selected time. Ground is hidden so you can inspect it.",
        );
      }
      if (mode === "solar" && object.category === "planet")
        setFocus({ planetId: object.id, token: Date.now() });
      else
        setFocus({
          ...object,
          fov:
            mode === "planetarium"
              ? 55
              : Math.max(0.7, Math.min(12, ((object.size || 12) / 60) * 3)),
          token: Date.now(),
        });
      setMobilePanel(null);
      setObservationPanel(null);
    },
    [mode, time, observingLocation],
  );
  const onView = useCallback((next) => setView(next), []);
  const onDay = useCallback((next) => setDay(next), []);
  const stopTour = useCallback(() => setTour(-1), []);
  useEffect(() => {
    if (tour < 0 || !catalog.length) return;
    const object = catalog.find((o) => o.id === tourIds[tour % tourIds.length]);
    if (object) goTo(object);
    const timer = setTimeout(
      () => setTour((index) => (index + 1) % tourIds.length),
      7500,
    );
    return () => clearTimeout(timer);
  }, [tour, catalog, mode]);
  const skyObjects = useMemo(
    () =>
      catalog.filter(
        (o) =>
          categories[o.category] &&
          (o.magnitude == null || o.magnitude <= magnitude),
      ),
    [catalog, categories, magnitude],
  );
  const list = useMemo(() => {
    const source =
      mode === "solar"
        ? planets
        : mode === "planetarium"
          ? [...bodies, ...stars, ...catalog]
          : catalog;
    const normalize = (value) =>
      String(value || "")
        .toLowerCase()
        .replace(/\s/g, "")
        .replace(/^(ngc|ic|m)0+(?=\d)/, "$1");
    const term = normalize(query);
    return source
      .filter(
        (o) =>
          (mode === "solar" || categories[o.category]) &&
          (!savedOnly || saved.some((s) => s.id === o.id)) &&
          (!term ||
            [o.id, o.name, o.messier, o.type, o.constellation].some((s) =>
              normalize(s).includes(term),
            )),
      )
      .sort(
        (a, b) =>
          Number(!!b.featured) - Number(!!a.featured) ||
          (a.magnitude ?? 99) - (b.magnitude ?? 99),
      );
  }, [catalog, stars, bodies, mode, query, categories, savedOnly, saved]);
  const items = list.slice(0, 80);
  function changeMode(next) {
    exitTrail();
    setMode(next);
    setObservationPanel(null);
    if (next === "planetarium") {
      setFocus(null);
      setCommands(null);
    }
    setTour(-1);
    setMobilePanel(null);
    setQuery("");
    setSavedOnly(false);
    setSelected(
      next === "planetarium"
        ? null
        : next === "solar"
          ? planets[2]
          : catalog.find((o) => o.id === "NGC0224") || null,
    );
    if (next !== "solar" && next !== "planetarium")
      setFocus({
        ra: 10.6847,
        dec: 41.269,
        fov: next === "catalog" ? 260 : 6,
        token: Date.now(),
      });
  }
  function saveView() {
    if (!selected) return;
    setSaved((old) =>
      old.some((o) => o.id === selected.id)
        ? old.filter((o) => o.id !== selected.id)
        : [
            ...old,
            {
              id: selected.id,
              name: objectTitle(selected),
              mode,
              view:
                mode === "planetarium"
                  ? { ra: selected.ra, dec: selected.dec, fov: nightView.fov }
                  : view,
              rotation,
              survey,
            },
          ],
    );
    setNotice(
      saved.some((o) => o.id === selected.id)
        ? "View removed from saved views"
        : "View saved in this browser",
    );
  }
  function restoreSaved(item) {
    setTour(-1);
    const object = (
      item.mode === "solar" ? planets : [...bodies, ...stars, ...catalog]
    ).find((o) => o.id === item.id);
    if (!object) return;
    setMode(item.mode);
    setSelected(object);
    setRotation(item.rotation || 0);
    setSurvey(item.survey || "optical");
    if (item.view) setFocus({ ...item.view, token: Date.now() });
    setMobilePanel(null);
  }
  function compare() {
    if (!selected) return;
    if (
      comparison.length === 3 &&
      !comparison.some((o) => o.id === selected.id)
    ) {
      setNotice("Comparison has three objects. Remove one to add another.");
      setShowCompare(true);
      return;
    }
    setComparison((old) =>
      old.some((o) => o.id === selected.id)
        ? old
        : old.length < 3
          ? [...old, selected]
          : old,
    );
    setShowCompare(true);
  }
  function share() {
    if (!selected) return;
    const url = new URL(location.href);
    url.hash = new URLSearchParams({
      object: selected?.id || "",
      mode,
      ra: (mode === "planetarium" ? selected.ra : view.ra).toFixed(5),
      dec: (mode === "planetarium" ? selected.dec : view.dec).toFixed(5),
      fov: (mode === "planetarium" ? nightView.fov : view.fov).toFixed(3),
    });
    navigator.clipboard
      ?.writeText(url.href)
      .then(() => setNotice("Link copied"))
      .catch(() => setNotice(url.href));
    if (!navigator.clipboard) setNotice(url.href);
  }
  useEffect(() => {
    if (!catalog.length || !location.hash) return;
    const params = new URLSearchParams(location.hash.slice(1)),
      m = params.get("mode");
    const object = (
      m === "solar" ? planets : [...bodies, ...stars, ...catalog]
    ).find((o) => o.id === params.get("object"));
    if (object) {
      setSelected(object);
      if(m==="solar")setFocus({planetId:object.id,token:Date.now()});
      if(m==="planetarium" && horizontalCoordinates(object.ra,object.dec,matrix).alt<0){
        setLayers(old=>({...old,ground:false}));
        setNotice("Target below the horizon. Ground hidden for inspection.");
      }
    }
    if (modes.some(([id]) => id === m)) setMode(m);
    const ra = Number(params.get("ra")),
      dec = Number(params.get("dec")),
      fov = Number(params.get("fov"));
    if (Number.isFinite(ra) && Math.abs(dec) <= 90 && fov >= 0.3 && fov <= 360)
      setFocus({ ra, dec, fov, token: Date.now() });
  }, [catalog, stars]);
  return (
    <main
      ref={root}
      className={`observatory immersive${nightMode ? " night-vision" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setShowCompare(false);
          setMobilePanel(null);
          setObservationPanel(null);
        }
      }}
    >
      <header className="observatory-header">
        <a
          className="atlas-logo"
          href={sitePath("/")}
          aria-label="All About Astronomy home"
        >
          <span aria-hidden="true">⊙</span> Cosmic Atlas
        </a>
        <select
          className="mobile-mode"
          aria-label="Map view"
          value={mode}
          onChange={(e) => changeMode(e.target.value)}
        >
          {modes.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <Theme/>
        <nav aria-label="Map views">
          {modes.map(([id, name]) => (
            <button
              key={id}
              className={mode === id ? "active" : ""}
              onClick={() => changeMode(id)}
              aria-pressed={mode === id}
            >
              {name}
            </button>
          ))}
        </nav>
        <label className="global-search">
          <span aria-hidden="true">⌕</span>
          <input
            ref={search}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSavedOnly(false);
              setMobilePanel("catalog");
              setObservationPanel(null);
            }}
            placeholder="Find an object or catalogue ID"
            aria-label="Find an object or catalogue ID"
          />
        </label>
        <button
          className="catalog-open"
          onClick={() => {
            setMobilePanel((p) => (p === "catalog" ? null : "catalog"));
            setObservationPanel(null);
          }}
          aria-expanded={mobilePanel === "catalog"}
        >
          <Icon name="catalog" />
          Catalogue
        </button>
        <button
          className="saved-button"
          onClick={() => {
            setSavedOnly((v) => !v);
            setMobilePanel("catalog");
          }}
        >
          Saved views <span>{saved.length}</span>
        </button>
      </header>
      <div className={`observatory-body${mobilePanel ? " panel-open" : ""}`}>
        <aside
          className={`catalogue-rail${mobilePanel === "catalog" ? " mobile-open" : ""}`}
          aria-label="Object catalogue"
        >
          <div className="rail-title">
            <h1>{savedOnly ? "Saved views" : "Catalogue"}</h1>
            <button
              className="mobile-close"
              onClick={() => setMobilePanel(null)}
              aria-label="Close catalogue"
            >
              ×
            </button>
          </div>
          <a href={sitePath("/anatomy/")} className="anatomy-link">
            Explore Anatomy of the Universe →
          </a>
          <input
            className="panel-search"
            aria-label="Search catalogue"
            placeholder="Search name, M31, HIP…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSavedOnly(false);
            }}
          />
          <div className="catalog-tabs">
            <button
              aria-pressed={!savedOnly}
              onClick={() => setSavedOnly(false)}
            >
              All objects
            </button>
            <button aria-pressed={savedOnly} onClick={() => setSavedOnly(true)}>
              Saved ({saved.length})
            </button>
          </div>
          <p className="catalog-count">
            {loading
              ? "Loading catalogue…"
              : `${(mode === "solar" ? 8 : mode === "planetarium" ? catalog.length + stars.length + bodies.length : catalog.length).toLocaleString()} objects`}
          </p>
          {mode !== "solar" && !savedOnly && (
            <div className="catalog-filters">
              {Object.entries(categories).map(([id, checked]) => (
                <label key={id}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      setCategories({ ...categories, [id]: e.target.checked })
                    }
                  />
                  <span className={`category-dot ${id}`} />
                  {
                    {
                      galaxy: "Galaxies",
                      nebula: "Nebulae",
                      cluster: "Clusters",
                      star: "Stars",
                      planet: "Solar bodies",
                    }[id]
                  }
                </label>
              ))}
              <label className="magnitude-filter">
                Map magnitude limit <output>{magnitude}</output>
                <input
                  type="range"
                  min="6"
                  max="20"
                  step="1"
                  value={magnitude}
                  onChange={(e) => setMagnitude(Number(e.target.value))}
                />
              </label>
            </div>
          )}
          {error && (
            <p className="empty-state" role="alert">
              {error}. Reload the page to retry.
            </p>
          )}
          <div className="catalogue-list">
            {savedOnly
              ? saved.map((item) => (
                  <button
                    key={item.id}
                    className="catalogue-item"
                    onClick={() => restoreSaved(item)}
                  >
                    <strong>{item.name}</strong>
                    <small>{item.mode} · restore saved view</small>
                  </button>
                ))
              : items.map((o) => (
                  <button
                    key={o.id}
                    className={`catalogue-item${selected?.id === o.id ? " selected" : ""}`}
                    onClick={() => {
                      setTour(-1);
                      goTo(o);
                    }}
                  >
                    <strong>
                      {o.category === "planet" || o.category === "star"
                        ? o.name
                        : o.messier || o.id}{" "}
                      <span>
                        {o.category !== "planet" &&
                        o.category !== "star" &&
                        o.name !== o.id
                          ? o.name
                          : ""}
                      </span>
                    </strong>
                    <small>
                      {o.type}
                      {o.magnitude != null
                        ? ` · ${o.magnitude} ${o.band || "V"}`
                        : ""}
                      {o.category === "planet" && o.au ? ` · ${o.au} AU` : ""}
                    </small>
                  </button>
                ))}
            {!loading && !(savedOnly ? saved.length : list.length) && (
              <p className="empty-state">
                {savedOnly
                  ? "No saved views yet. Select an object and choose Save view."
                  : "No matching objects. Try M31, NGC 1976, or clear a filter."}
              </p>
            )}
            {!savedOnly && list.length > 80 && (
              <p className="list-note">
                Showing 80 of {list.length.toLocaleString()} matches. Search to
                narrow the list.
              </p>
            )}
          </div>
          <details className="source-notes">
            <summary>Data & credits</summary>
            <p>
              J2000 positions, apparent sizes, magnitudes and redshifts from{" "}
              <a href={CATALOG_SOURCE} target="_blank" rel="noreferrer">
                OpenNGC
              </a>{" "}
              by Mattia Verga, CC BY-SA 4.0. Catalogue fields have been
              converted for this atlas and are distributed under the same CC
              BY-SA 4.0 licence.
            </p>
            <a href={sitePath("/data/catalog.json")} download>
              Download adapted catalogue
            </a>
            <p>
              Survey imagery via CDS HiPS2FITS. DSS2 optical and 2MASS infrared
              imagery retain their original survey credits. Featured photos from
              NASA. Distances appear where sourced.
            </p>
            <p>
              Earth-orbit positions join{" "}
              <a
                href="https://celestrak.org/NORAD/documentation/gp-data-formats.php"
                target="_blank"
                rel="noreferrer"
              >
                CelesTrak GP orbital elements
              </a>{" "}
              with{" "}
              <a
                href="https://celestrak.org/satcat/satcat-format.php"
                target="_blank"
                rel="noreferrer"
              >
                SATCAT object types
              </a>{" "}
              and propagate them using SGP4. They are orbital estimates from
              each element epoch, not live spacecraft telemetry. Recent launches
              and potential decays use separate CelesTrak feeds. A dated
              CelesTrak snapshot backs up active objects, debris, and rocket
              bodies when the live feed cannot be reached; its capture time is
              shown in the map. Planet paths use mean periods with compressed
              spacing; the dust belt is an illustration, not a list of
              individually tracked grains.
            </p>
          </details>
        </aside>
        <section
          className="map-workspace"
          data-mode={mode}
          aria-label="Map workspace"
        >
          <div className="viewport-header">
            <div>
              <strong>
                {mode === "planetarium"
                  ? "Observing sky"
                  : mode === "solar"
                    ? "Our solar system"
                    : mode === "catalog"
                      ? "All-sky catalogue"
                      : selected
                        ? objectTitle(selected)
                        : "Photographic sky"}
              </strong>
              <span>
                {mode === "planetarium"
                  ? `${sunAltitude > -6 ? "Daylight / twilight" : "Night sky"} · ${layers.atmosphere ? "atmosphere on" : "atmosphere off"}`
                  : mode === "solar"
                    ? `Simulation day ${day.toLocaleString()}`
                    : mode === "catalog"
                      ? "J2000 equatorial coordinates"
                      : survey === "optical"
                        ? "DSS2 optical survey"
                        : "2MASS infrared survey"}
              </span>
            </div>
            {mode !== "solar" && mode !== "planetarium" && (
              <div className="layer-controls">
                {mode === "sky" && (
                  <select
                    aria-label="Image survey"
                    value={survey}
                    onChange={(e) => setSurvey(e.target.value)}
                  >
                    <option value="optical">Optical</option>
                    <option value="infrared">Infrared</option>
                  </select>
                )}
                <label>
                  <input
                    type="checkbox"
                    checked={grid}
                    onChange={(e) => setGrid(e.target.checked)}
                  />
                  Grid
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={labels}
                    onChange={(e) => setLabels(e.target.checked)}
                  />
                  Labels
                </label>
              </div>
            )}
          </div>
          <details className="explorer-learning-guide">
            <summary>Map guide</summary>
            <p>
              Drag the picture to look around. Use + and −, your mouse wheel, or
              two fingers to zoom. Tap an object to learn about it.
            </p>
            <p>
              {mode === "solar"
                ? "Press Play to watch planets travel around the Sun. Earth takes about 365 days to go around once. Choose Earth orbit to find human-made satellites around our planet."
                : mode === "planetarium"
                  ? "Search for the Moon. Change the time to discover how the sky moves. Horizon shows where the ground meets the sky."
                  : mode === "catalog"
                    ? "Select a coloured marker to identify a catalogue object. Use Grid to see its coordinates."
                    : "Search for Andromeda and zoom in. Compare the optical and infrared surveys of the same patch of sky."}
            </p>
          </details>
          <SkyTrails
            mode={mode}
            hidden={!!(mobilePanel || observationPanel)}
            selected={currentSelected}
            horizontal={selectedHorizontal}
            find={(id) =>
              trailTargets.get(id) || bodies.find((body) => body.id === id)
            }
            onExit={exitTrail}
            step={trail}
            onVisit={(target, route, index) => {
              const originalLayers = trail?.originalLayers ?? layers;
              setTrail({ route, index, id: target.id, originalLayers });
              setMode("planetarium");
              setTour(-1);
              setSelected(target);
              setCommands(null);
              setLayers((old) => ({
                ...old,
                atmosphere: false,
                ground:
                  originalLayers.ground &&
                  horizontalCoordinates(target.ra, target.dec, matrix).alt >= 0,
                labels: true,
                constellations: true,
              }));
              setFocus({
                ...target,
                fov: target.category === "star" ? 72 : 34,
                token: Date.now(),
              });
            }}
            onSurvey={(target) => {
              setMode("sky");
              setSurvey("optical");
              setFocus({
                ...target,
                fov: Math.min(12, Math.max(0.7, target.size / 25)),
                token: Date.now(),
              });
            }}
          />
          <div className="clipped-viewport">
            {mode === "planetarium" ? (
              <NightSky
                stars={categories.star ? stars : []}
                objects={skyObjects}
                bodies={categories.planet ? bodies : []}
                time={time}
                location={observingLocation}
                layers={layers}
                sunAltitude={sunAltitude}
                selected={currentSelected}
                onSelect={select}
                focus={focus}
                onView={onNightView}
                onInteract={stopTour}
                commands={commands}
              />
            ) : mode === "solar" ? (
              <SolarMap
                onViewMode={setSolarView}
                focus={focus}
                selected={selected}
                onSelect={select}
                playing={playing}
                speed={speed}
                onDay={onDay}
              />
            ) : (
              <SkyMap
                objects={skyObjects}
                selected={selected}
                onSelect={select}
                focus={focus}
                grid={grid}
                labels={labels}
                onView={onView}
                onInteract={stopTour}
                photographic={mode === "sky"}
                survey={survey}
                rotation={rotation}
              />
            )}
          </div>
          <div
            className={`instrument-strip${mode === "planetarium" ? " hidden" : ""}`}
          >
            {mode === "solar" && solarView === "earth" ? (
              <span className="instrument-note">
                Satellites move automatically using the current time. Search by
                name, then tap a marker to see its height above Earth. Positions
                are estimates; check the element date.
              </span>
            ) : mode === "solar" ? (
              <>
                <button
                  className="play-button"
                  onClick={() => setPlaying((v) => !v)}
                >
                  {playing ? "Pause" : "Play"} orbits
                </button>
                <label className="instrument-slider">
                  How fast?{" "}
                  <select
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                  >
                    {[20, 100, 365, 2000].map((n) => (
                      <option key={n} value={n}>
                        {n === 20
                          ? "Slow"
                          : n === 100
                            ? "Medium"
                            : n === 365
                              ? "Fast"
                              : "Very fast"}{" "}
                        · {n} days each second
                      </option>
                    ))}
                  </select>
                </label>
                <span className="instrument-note">
                  Mean periods · illustrative orbit layout
                </span>
              </>
            ) : (
              <>
                <label className="instrument-slider">
                  Field of view{" "}
                  <output>{view.fov.toFixed(view.fov < 10 ? 2 : 0)}°</output>
                  <input
                    aria-label="Field of view"
                    type="range"
                    min={Math.log(0.3)}
                    max={Math.log(360)}
                    step=".01"
                    value={Math.log(view.fov)}
                    onChange={(e) => {
                      stopTour();
                      setFocus({
                        ...view,
                        fov: Math.exp(Number(e.target.value)),
                        instant: true,
                        token: Date.now(),
                      });
                    }}
                  />
                  <span className="scale-ticks">
                    <span>0.3°</span>
                    <span>10°</span>
                    <span>360°</span>
                  </span>
                </label>
                <div className="coordinate-display">
                  <span>
                    RA · centre<strong>{raHours(view.ra)}</strong>
                  </span>
                  <span>
                    DEC · centre
                    <strong>
                      {view.dec >= 0 ? "+" : ""}
                      {view.dec.toFixed(3)}°
                    </strong>
                  </span>
                </div>
                <label className="orientation-control">
                  <span
                    className="orientation-dial"
                    style={{ transform: `rotate(${rotation}deg)` }}
                  >
                    N
                  </span>
                  <input
                    aria-label="Map rotation"
                    type="range"
                    min="0"
                    max="360"
                    value={rotation}
                    onChange={(e) => {
                      setTour(-1);
                      setRotation(Number(e.target.value));
                    }}
                  />
                  <span>{rotation}°</span>
                </label>
                <div className="instrument-actions">
                  <button
                    onClick={() => {
                      setFocus({
                        ra: 180,
                        dec: 0,
                        fov: 260,
                        token: Date.now(),
                      });
                      setRotation(0);
                      stopTour();
                    }}
                  >
                    Reset
                  </button>
                  <button
                    aria-pressed={tour >= 0}
                    onClick={() => setTour((v) => (v < 0 ? 0 : -1))}
                  >
                    {tour >= 0 ? "Stop tour" : "Tour"}
                  </button>
                </div>
              </>
            )}
          </div>
          {mode === "planetarium" && (
            <>
              <div className="sky-tools" aria-label="Sky controls">
                <button
                  onClick={() => openObservation("layers")}
                  aria-expanded={observationPanel === "layers"}
                >
                  <Icon name="layers" />
                  <span>Layers</span>
                </button>
                <button
                  onClick={() => toggleLayer("constellations")}
                  aria-pressed={layers.constellations}
                >
                  <Icon name="constellations" />
                  <span>Lines</span>
                </button>
                <button
                  onClick={() => toggleLayer("ground")}
                  aria-pressed={layers.ground}
                >
                  <Icon name="ground" />
                  <span>Horizon</span>
                </button>
                <button
                  onClick={() => setNightMode((v) => !v)}
                  aria-pressed={nightMode}
                >
                  <Icon name="eye" />
                  <span>Night view</span>
                </button>
                <button onClick={fullscreen}>
                  <Icon name="fullscreen" />
                  <span>Full screen</span>
                </button>
              </div>
              <div className="sky-navigation">
                <button
                  aria-label="Zoom in"
                  onClick={() => skyCommand("zoom", { factor: 0.75 })}
                >
                  +
                </button>
                <button
                  aria-label="Zoom out"
                  onClick={() => skyCommand("zoom", { factor: 1.3 })}
                >
                  −
                </button>
                <button
                  aria-label="Reset sky direction"
                  onClick={() => skyCommand("reset")}
                >
                  <Icon name="compass" />
                </button>
              </div>
            </>
          )}
          <footer
            className={`workspace-status${mode === "planetarium" ? " hidden" : ""}`}
          >
            <span>
              {mode === "solar"
                ? "NASA planetary fact sheet"
                : `${skyObjects.length.toLocaleString()} objects pass map filters · north up at 0°`}
            </span>
            <span>
              {tour >= 0
                ? `Tour ${tour + 1} / ${tourIds.length}`
                : mode === "solar"
                  ? "Select a planet to inspect"
                  : "Drag to pan · scroll / pinch to zoom"}
            </span>
          </footer>
        </section>
        <aside
          className={`object-inspector${mobilePanel === "details" ? " mobile-open" : ""}`}
          aria-label="Object details"
        >
          <div className="rail-title">
            <h2>
              {selected
                ? selected.category === "planet"
                  ? selected.name
                  : selected.messier || selected.id
                : "Object details"}
            </h2>
            <button
              className="mobile-close"
              onClick={() => setMobilePanel(null)}
              aria-label="Close object details"
            >
              ×
            </button>
          </div>
          {selected ? (
            <>
              <h3>{selected.name}</h3>
              <Photo object={selected} />
              {["galaxy", "planet", "star","nebula","cluster"].includes(selected.category) && (
                <a
                  className="anatomy-link"
                  href={sitePath(
                    "/anatomy/#chapter=" +
                      (selected.category === "galaxy"
                        ? "galaxies"
                        : selected.category === "star"
                          ? "stars" : selected.category==="planet" ? selected.id.replace(/^sky-/,"") : "nebulae"),
                  )}
                >
                  Explore in 3D Anatomy →
                </a>
              )}
              {selected.category !== "planet" && (
                <label className="unit-select">
                  Distance units
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                  >
                    <option value="ly">Light-years</option>
                    <option value="pc">Parsecs</option>
                    <option value="km">Kilometres</option>
                  </select>
                </label>
              )}
              <ObjectStats object={currentSelected} unit={unit} />
              {mode === "planetarium" && selectedHorizontal && (
                <dl className="inspector-stats">
                  <div>
                    <dt>Altitude · geometric</dt>
                    <dd>
                      {selectedHorizontal.alt.toFixed(2)}°{" "}
                      {selectedHorizontal.alt < 0 ? "· Below horizon" : ""}
                    </dd>
                  </div>
                  <div>
                    <dt>Azimuth · north = 0°</dt>
                    <dd>{selectedHorizontal.az.toFixed(2)}°</dd>
                  </div>
                </dl>
              )}
              {selected.fact && <p className="object-fact">{selected.fact}</p>}
              <div className="inspector-links">
                <a
                  href={
                    selected.factsSource ||
                    `https://simbad.cds.unistra.fr/simbad/sim-id?Ident=${encodeURIComponent(selected.id)}`
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {selected.ephemeris
                    ? "Ephemeris source"
                    : selected.factsSource
                      ? "NASA facts"
                      : "SIMBAD record"}
                </a>
                <a
                  href={
                    selected.source ||
                    (selected.category === "planet"
                      ? selected.factsSource
                      : CATALOG_SOURCE)
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {selected.source
                    ? "Image credits"
                    : selected.category === "planet"
                      ? selected.ephemeris
                        ? "Astronomy Engine"
                        : "NASA source"
                      : "Catalogue source"}
                </a>
              </div>
              <div className="inspector-actions">
                <button
                  onClick={() => {
                    setTour(-1);
                    goTo(selected);
                  }}
                >
                  Focus
                </button>
                <button onClick={compare}>
                  Compare{comparison.length ? ` (${comparison.length})` : ""}
                </button>
                <button onClick={saveView}>
                  {saved.some((o) => o.id === selected.id)
                    ? "Unsave"
                    : "Save view"}
                </button>
                <button onClick={share}>Share</button>
              </div>
            </>
          ) : (
            <p className="empty-state">
              Select an object on the map or in the catalogue to see its
              observations and sources.
            </p>
          )}
        </aside>
      </div>
      <div className="observation-dock">
        <button
          onClick={() => {
            setMobilePanel((p) => (p === "catalog" ? null : "catalog"));
            setObservationPanel(null);
          }}
          aria-expanded={mobilePanel === "catalog"}
        >
          <Icon name="catalog" />
          <span>Find object</span>
        </button>
        {mode === "planetarium" && (
          <>
            <button
              className="location-readout"
              onClick={() => openObservation("location")}
            >
              <Icon name="location" />
              <span>
                {observingLocation.label}
                <small>
                  {Math.abs(observingLocation.lat).toFixed(2)}°
                  {observingLocation.lat >= 0 ? "N" : "S"} ·{" "}
                  {Math.abs(observingLocation.lon).toFixed(2)}°
                  {observingLocation.lon >= 0 ? "E" : "W"}
                </small>
              </span>
            </button>
            <button
              className="time-readout"
              onClick={() => openObservation("time")}
            >
              <Icon name="clock" />
              <span>
                {new Date(time).toISOString().slice(11, 19)} UTC
                <small>
                  {new Date(time).toISOString().slice(0, 10)} ·{" "}
                  {rate === 1
                    ? "Real time"
                    : rate === 0
                      ? "Paused"
                      : `${rate}×`}
                </small>
              </span>
            </button>
            <button onClick={() => openObservation("tonight")}>
              <Icon name="star" />
              <span>Visible now</span>
            </button>
            <span className="dock-bearing">
              AZ {nightView.az.toFixed(0)}° · ALT {nightView.alt.toFixed(0)}°
            </span>
          </>
        )}
        <button
          onClick={() => {
            setMobilePanel((p) => (p === "details" ? null : "details"));
            setObservationPanel(null);
          }}
          aria-expanded={mobilePanel === "details"}
        >
          <Icon name="info" />
          <span>Details</span>
        </button>
        <button
          className="credits-trigger"
          onClick={() => openObservation("credits")}
        >
          Credits
        </button>
      </div>
      {observationPanel === "location" && (
        <LocationPanel
          value={observingLocation}
          onChange={setObservingLocation}
          onClose={() => setObservationPanel(null)}
        />
      )}
      {observationPanel === "time" && (
        <TimePanel
          time={time}
          rate={rate}
          onTime={setTime}
          onRate={setRate}
          onClose={() => setObservationPanel(null)}
        />
      )}
      {observationPanel === "layers" && (
        <section
          className="observing-panel"
          role="dialog"
          aria-label="Sky layers"
        >
          <div className="rail-title">
            <h2>Sky layers</h2>
            <button
              aria-label="Close layers"
              onClick={() => setObservationPanel(null)}
            >
              ×
            </button>
          </div>
          {Object.entries({
            constellations: "Constellation lines",
            surveyBackground: "Optical survey backdrop",
            azimuthal: "Altitude / azimuth grid",
            equatorial: "Equatorial grid",
            ground: "Ground & horizon",
            atmosphere: "Atmosphere & daylight",
            deepSky: "Deep-sky objects",
            labels: "Object labels",
            ecliptic: "Ecliptic",
            meridian: "Local meridian",
          }).map(([id, name]) => (
            <label className="layer-option" key={id}>
              <span>{name}</span>
              <input
                type="checkbox"
                checked={layers[id]}
                onChange={() => toggleLayer(id)}
              />
            </label>
          ))}
          <small>
            Star positions use J2000 coordinates transformed to your horizon.
            Proper motion and atmospheric refraction are not included.
          </small>
        </section>
      )}
      {observationPanel === "tonight" && (
        <section
          className="observing-panel targets-panel"
          role="dialog"
          aria-label="Visible targets"
        >
          <div className="rail-title">
            <h2>Above your horizon</h2>
            <button
              aria-label="Close targets"
              onClick={() => setObservationPanel(null)}
            >
              ×
            </button>
          </div>
          <p>
            {sunAltitude > -6
              ? "The Sun is up or twilight is present. Most stars need a darker sky."
              : "Night sky at the selected time."}{" "}
            Targets are at least 15° above the geometric horizon. Weather and
            light pollution affect visibility.
          </p>
          {visibleTargets.map((o) => (
            <button className="target-row" key={o.id} onClick={() => goTo(o)}>
              <span>
                {o.name}
                <small>
                  {o.type} · mag{" "}
                  {o.magnitude != null ? Number(o.magnitude).toFixed(1) : "—"}
                </small>
              </span>
              <strong>{o.alt.toFixed(0)}° ↑</strong>
            </button>
          ))}
        </section>
      )}
      {observationPanel === "credits" && (
        <section
          className="observing-panel credits-panel"
          role="dialog"
          aria-label="Data credits"
        >
          <div className="rail-title">
            <h2>Data & credits</h2>
            <button
              aria-label="Close credits"
              onClick={() => setObservationPanel(null)}
            >
              ×
            </button>
          </div>
          <h3>Stars & constellation lines</h3>
          <p>
            5,044 bright stars adapted from the XHIP / Hipparcos compilation
            distributed by{" "}
            <a
              href="https://github.com/ofrohn/d3-celestial"
              target="_blank"
              rel="noreferrer"
            >
              D3 Celestial
            </a>
            . Star names and constellation line geometry from the same project.{" "}
            <a href={sitePath("/data/d3-celestial-LICENSE.txt")}>BSD licence</a>
            .{" "}
            <a href={sitePath("/data/stars.json")} download>
              Adapted star data
            </a>
            .
          </p>
          <h3>Sun, Moon & planets</h3>
          <p>
            <a
              href="https://github.com/cosinekitty/astronomy"
              target="_blank"
              rel="noreferrer"
            >
              Astronomy Engine
            </a>{" "}
            (
            <a href={sitePath("/data/astronomy-engine-LICENSE.txt")}>
              MIT licence
            </a>
            ) calculates topocentric positions and distances for the chosen
            location and time. Discs are illustrative, not telescope images. The
            separate orbit view uses schematic circular paths.
          </p>
          <h3>Deep sky & photographs</h3>
          <p>
            <a href={CATALOG_SOURCE}>OpenNGC</a> by Mattia Verga, CC BY-SA 4.0;
            adapted catalogue available in the catalogue panel. Featured images
            and sourced galaxy distances from NASA. Optical / infrared cutouts
            are served by CDS HiPS2FITS.
          </p>
          <h3>Digitized Sky Survey</h3>
          <p>
            DSS imagery was produced at the Space Telescope Science Institute
            under U.S. Government grant NAG W-2166, using photographic data from
            the Oschin Schmidt Telescope on Palomar Mountain and the UK Schmidt
            Telescope, with permission from these institutions. Colour HiPS
            processing by CDS.{" "}
            <a href="https://archive.stsci.edu/dss/copyright.html">
              STScI credits
            </a>
            .{" "}
            <a href={sitePath("/data/DATA-CREDITS.txt")}>
              Full acknowledgements
            </a>
            .
          </p>
          <h3>2MASS</h3>
          <p>
            The Two Micron All Sky Survey is a joint project of the University
            of Massachusetts and IPAC / Caltech, funded by NASA and the National
            Science Foundation.
          </p>
          <small>
            This atlas does not include the complete Gaia catalogue, satellite
            tracking, or a measured 3D map of the universe. Sky positions are
            directions as seen from Earth.
          </small>
        </section>
      )}
      <div className="mobile-toolbar legacy-toolbar">
        <button
          aria-expanded={mobilePanel === "catalog"}
          onClick={() =>
            setMobilePanel((p) => (p === "catalog" ? null : "catalog"))
          }
        >
          Search & filters
        </button>
        <span>{selected?.messier || selected?.name || "Explore"}</span>
        <button
          aria-expanded={mobilePanel === "details"}
          onClick={() =>
            setMobilePanel((p) => (p === "details" ? null : "details"))
          }
        >
          Details
        </button>
      </div>
      {notice && (
        <div role="status" className="atlas-notice">
          <span>{notice}</span>
          <button aria-label="Dismiss message" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}
      {showCompare && (
        <div
          className="comparison-backdrop"
          onClick={() => setShowCompare(false)}
        >
          <section
            onKeyDown={(e) => {
              if (e.key !== "Tab") return;
              const elements = [
                ...e.currentTarget.querySelectorAll("button,a,select,input"),
              ];
              const first = elements[0],
                last = elements[elements.length - 1];
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last?.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first?.focus();
              }
            }}
            className="comparison-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Compare objects"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rail-title">
              <h2>Compare objects</h2>
              <button
                autoFocus
                aria-label="Close comparison"
                onClick={() => setShowCompare(false)}
              >
                ×
              </button>
            </div>
            <p>
              Select another object and choose Compare to add it. Up to three
              objects.
            </p>
            {comparison.length === 2 &&
              comparison.every((o) => Number.isFinite(o.ra)) && (
                <p>
                  Angular separation on sky ·{" "}
                  {angularSeparation(comparison[0], comparison[1]).toFixed(3)}°
                </p>
              )}
            <div className="comparison-grid">
              {comparison.map((o) => (
                <article key={o.id}>
                  <h3>{objectTitle(o)}</h3>
                  <ObjectStats object={o} unit={unit} />
                  <button
                    onClick={() =>
                      setComparison((old) =>
                        old.filter((item) => item.id !== o.id),
                      )
                    }
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
