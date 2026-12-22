import { useEffect, useRef, useState } from "react";
import { planets } from "./atlas-data";
import {
  elementEpoch,
  fetchOrbitalObjects,
  objectType,
  propagateOrbitalObjects,
} from "./space-objects";

export default function SolarMap({
  selected,
  onSelect,
  playing,
  speed,
  onDay,
  focus,
  onViewMode,
}) {
  const container = useRef(null),
    canvas = useRef(null),
    hits = useRef([]),
    elapsed = useRef(0);
  const [zoom, setZoom] = useState(1),
    [pan, setPan] = useState({ x: 0, y: 0 }),
    [viewMode, setViewMode] = useState("solar"),
    [objectFeed, setObjectFeed] = useState("active"),
    [objects, setObjects] = useState([]),
    [dataStatus, setDataStatus] = useState("idle"),
    [dataFetchedAt, setDataFetchedAt] = useState(null),
    [objectTypeFilter, setObjectTypeFilter] = useState("all"),
    [objectSearch, setObjectSearch] = useState(""),
    [orbitalSelection, setOrbitalSelection] = useState(null),
    [showDust, setShowDust] = useState(true),
    [refreshRevision, setRefreshRevision] = useState(0);
  const orbitalPositions = useRef([]),
    lastOrbitCalculation = useRef(0),
    forceFeedRefresh = useRef(false);
  const pointers = useRef(new Map()),
    gesture = useRef(null);
  const viewRef = useRef({ zoom, pan });
  viewRef.current = { zoom, pan };
  useEffect(() => { onViewMode?.(viewMode); }, [viewMode, onViewMode]);
  useEffect(() => {
    if (viewMode !== "earth" && dataStatus === "loading") setDataStatus("idle");
  }, [viewMode, dataStatus]);
  useEffect(() => {
    if (viewMode !== "earth" || objects.length || dataStatus !== "idle") return;
    let active = true;
    setDataStatus("loading");
    fetchOrbitalObjects(objectFeed, forceFeedRefresh.current)
      .then(({ data, fetchedAt, cached, fallback }) => {
        if (!active) return;
        forceFeedRefresh.current = false;
        setObjects(data);
        setDataFetchedAt(fetchedAt);
        setDataStatus(fallback ? "fallback" : cached ? "cached" : "ready");
        setPan({ x: 0, y: 0 });
        setZoom(1);
      })
      .catch(() => {
        if (active) setDataStatus("error");
      });
    return () => {
      active = false;
    };
  }, [viewMode, objectFeed, refreshRevision]);
  useEffect(() => {
    if (!focus?.planetId) return;
    const index = planets.findIndex((p) => p.id === focus.planetId);
    if (index < 0) return;
    const rect = container.current.getBoundingClientRect(),
      radius =
        Math.min(rect.width, rect.height) * 0.43 * 1.4 * (0.17 + index * 0.115),
      angle =
        (elapsed.current / planets[index].period) * Math.PI * 2 + index * 0.81;
    setZoom(1.4);
    setPan({
      x: -Math.cos(angle) * radius,
      y: -Math.sin(angle) * radius * 0.78,
    });
  }, [focus]);
  const startGesture = (moved = false) => {
    gesture.current = {
      points: [...pointers.current.values()],
      view: viewRef.current,
      moved,
    };
  };
  const down = (e) => {
    if (viewMode === "earth" && e.button !== 0) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    startGesture();
  };
  const move = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const current = [...pointers.current.values()],
      start = gesture.current;
    if (!start) return;
    const dx = current[0].x - start.points[0].x,
      dy = current[0].y - start.points[0].y;
    if (Math.hypot(dx, dy) > 4) start.moved = true;
    setPan({ x: start.view.pan.x + dx, y: start.view.pan.y + dy });
    if (current.length === 2 && start.points.length === 2) {
      const distance = (points) =>
        Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      setZoom(
        Math.max(
          0.4,
          Math.min(
            4,
            (start.view.zoom * distance(current)) /
              Math.max(1, distance(start.points)),
          ),
        ),
      );
      start.moved = true;
    }
  };
  const up = (e) => {
    if (
      gesture.current &&
      !gesture.current.moved &&
      pointers.current.size === 1
    ) {
      const rect = canvas.current.getBoundingClientRect(),
        found = hits.current
          .map((hit) => ({
            hit,
            distance: Math.hypot(
              hit.x - (e.clientX - rect.left),
              hit.y - (e.clientY - rect.top),
            ),
          }))
          .filter(({ distance }) => distance < 24)
          .sort((a, b) => a.distance - b.distance)[0]?.hit;
      if (found?.craft) setOrbitalSelection(found.craft);
      else if (found?.object) setOrbitalSelection(found.object);
      else if (found?.planet) onSelect(found.planet);
    }
    pointers.current.delete(e.pointerId);
    // Lifting one finger after a pinch/pan must not turn the final release
    // into a tap on whichever planet happens to be underneath.
    startGesture(true);
  };
  useEffect(() => {
    const element = canvas.current,
      wheel = (e) => {
        e.preventDefault();
        setZoom((v) =>
          Math.max(0.4, Math.min(4, v * Math.exp(-e.deltaY * 0.0015))),
        );
      };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, []);
  useEffect(() => {
    const element = canvas.current,
      ctx = element.getContext("2d");
    let frame,
      previous = performance.now(),
      lastReport = 0,
      lastPaint = 0;
    const draw = (now) => {
      if (document.hidden || now - lastPaint < (viewMode === "earth" ? 100 : 33)) {
        if (document.hidden) previous = now;
        frame = requestAnimationFrame(draw);
        return;
      }
      lastPaint = now;
      const rect = container.current.getBoundingClientRect(),
        width = rect.width,
        height = rect.height,
        dpr = Math.min(devicePixelRatio || 1, 2);
      if (
        element.width !== Math.round(width * dpr) ||
        element.height !== Math.round(height * dpr)
      ) {
        element.width = Math.round(width * dpr);
        element.height = Math.round(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (playing)
        elapsed.current += Math.min((now - previous) / 1000, 0.1) * speed;
      previous = now;
      if (now - lastReport > 250) {
        onDay(Math.floor(elapsed.current));
        lastReport = now;
      }
      ctx.fillStyle = "#080c12";
      ctx.fillRect(0, 0, width, height);
      if (viewMode === "earth") {
        const cx = width / 2 + pan.x,
          cy = height / 2 + pan.y,
          earthRadius = Math.min(width, height) * 0.075 * zoom,
          kmScale = earthRadius / 6378.137,
          date = new Date();
        if (now - lastOrbitCalculation.current > 2000) {
          orbitalPositions.current = propagateOrbitalObjects(objects, date);
          lastOrbitCalculation.current = now;
        }
        const halo = ctx.createRadialGradient(cx, cy, earthRadius, cx, cy, earthRadius * 8);
        halo.addColorStop(0, "#4f91d126");
        halo.addColorStop(1, "#04081000");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
        for (const [multiplier, color, label] of [
          [2.5, "#7b94aa28", "LEO"],
          [6.6, "#cbb27b32", "GEO / GNSS"],
        ]) {
          ctx.beginPath();
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.arc(cx, cy, earthRadius * multiplier, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#99a9b8a0";
          ctx.font = "10px system-ui";
          ctx.fillText(label, cx + earthRadius * multiplier + 5, cy - 3);
        }
        const globe = ctx.createRadialGradient(
          cx - earthRadius * 0.42,
          cy - earthRadius * 0.42,
          1,
          cx,
          cy,
          earthRadius,
        );
        globe.addColorStop(0, "#6ca8c1");
        globe.addColorStop(0.48, "#23607e");
        globe.addColorStop(1, "#102439");
        ctx.beginPath();
        ctx.arc(cx, cy, earthRadius, 0, Math.PI * 2);
        ctx.fillStyle = globe;
        ctx.fill();
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, earthRadius, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = "#5a775f70";
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4,
            px = cx + Math.sin(a) * earthRadius * 0.65,
            py = cy + Math.cos(a * 1.7) * earthRadius * 0.52;
          ctx.beginPath();
          ctx.ellipse(px, py, earthRadius * 0.28, earthRadius * 0.13, a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        hits.current = [];
        const visibleObjects = orbitalPositions.current.filter(({ object }) =>
          (objectTypeFilter === "all" || objectType(object, objectFeed) === objectTypeFilter) &&
          (!objectSearch ||
            `${object.OBJECT_NAME || ""} ${object.NORAD_CAT_ID || ""}`
              .toLowerCase()
              .includes(objectSearch.toLowerCase())),
        );
        const visible = visibleObjects.length > 18000 ? visibleObjects.slice(0, 18000) : visibleObjects;
        for (const item of visible) {
          const x = cx + item.x * kmScale,
            y = cy - item.y * kmScale,
            type = objectType(item.object, objectFeed),
            isSelected = orbitalSelection?.NORAD_CAT_ID === item.object.NORAD_CAT_ID;
          if (x < -4 || x > width + 4 || y < -4 || y > height + 4) continue;
          ctx.beginPath();
          ctx.fillStyle =
            type === "Rocket body"
              ? "#d9a85e"
              : type === "Debris"
                ? "#d98287"
                : type === "Satellite"
                  ? "#91cde1"
                  : "#c5c8ce";
          ctx.globalAlpha = isSelected ? 1 : 0.72;
          ctx.fillRect(x - 1, y - 1, isSelected ? 4 : 2, isSelected ? 4 : 2);
          ctx.globalAlpha = 1;
          if (isSelected) {
            ctx.strokeStyle = "#f3d18b";
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.stroke();
          }
          hits.current.push({ x, y, object: item.object, position: item });
        }
        if (orbitalSelection) {
          const selectedPosition = orbitalPositions.current.find(
            (item) => item.object.NORAD_CAT_ID === orbitalSelection.NORAD_CAT_ID,
          );
          const altitude = selectedPosition
            ? Math.round(Math.hypot(selectedPosition.x, selectedPosition.y, selectedPosition.z) - 6378.137)
            : null;
          ctx.fillStyle = "#0c131eea";
          ctx.fillRect(18, height - 98, Math.min(330, width - 36), 78);
          ctx.fillStyle = "#e7e1d4";
          ctx.font = "13px system-ui";
          ctx.fillText(orbitalSelection.OBJECT_NAME || "Tracked object", 30, height - 76);
          ctx.fillStyle = "#9aabba";
          ctx.font = "11px system-ui";
          ctx.fillText(
            `NORAD ${orbitalSelection.NORAD_CAT_ID} · ${objectType(orbitalSelection, objectFeed)}${altitude ? ` · ${altitude.toLocaleString()} km altitude` : ""}`,
            30,
            height - 56,
          );
          const epoch = elementEpoch(orbitalSelection.EPOCH),
            epochAge = epoch
              ? Math.max(0, (Date.now() - epoch.valueOf()) / 86400000)
              : null;
          ctx.fillText(
            `Elements epoch ${orbitalSelection.EPOCH || "unknown"}${epochAge == null ? "" : ` · ${epochAge.toFixed(1)} d old`}`,
            30,
            height - 36,
          );
        }
        frame = requestAnimationFrame(draw);
        return;
      }
      const x = width / 2 + pan.x,
        y = height / 2 + pan.y,
        extent = Math.min(width, height) * 0.43 * zoom;
      const halo = ctx.createRadialGradient(x, y, 0, x, y, extent);
      halo.addColorStop(0, "#cda25c26");
      halo.addColorStop(1, "#060b1000");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);
      if (showDust) {
        ctx.save();
        ctx.globalAlpha = 0.36;
        for (let i = 0; i < 220; i++) {
          const radius = extent * (0.54 + ((i * 29) % 41) / 600),
            speed = 0.02 + ((i * 7) % 13) / 700,
            angle = elapsed.current * speed + i * 2.399963,
            px = x + Math.cos(angle) * radius,
            py = y + Math.sin(angle) * radius * 0.78;
          ctx.fillStyle = i % 5 === 0 ? "#d9c08a" : "#9caebb";
          ctx.beginPath();
          ctx.arc(px, py, i % 9 === 0 ? 1.4 : 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.strokeStyle = "#9ccaff42";
      ctx.lineWidth = 1;
      hits.current = [];
      planets.forEach((planet, index) => {
        const radius = extent * (0.17 + index * 0.115);
        ctx.beginPath();
        ctx.ellipse(x, y, radius, radius * 0.78, 0, 0, Math.PI * 2);
        ctx.stroke();
        const angle =
          (elapsed.current / planet.period) * Math.PI * 2 + index * 0.81;
        const px = x + Math.cos(angle) * radius,
          py = y + Math.sin(angle) * radius * 0.78;
        const size =
          planet.id === "jupiter"
            ? 13
            : planet.id === "saturn"
              ? 11
              : planet.id === "earth"
                ? 8
                : 7;
        const shade = ctx.createRadialGradient(
          px - size * 0.4,
          py - size * 0.4,
          0,
          px,
          py,
          size,
        );
        shade.addColorStop(0, "#eee5d7");
        shade.addColorStop(0.3, planet.color);
        shade.addColorStop(1, "#111a25");
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
        if (planet.id === "saturn") {
          ctx.strokeStyle = "#d0bc9380";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(px, py, 20, 6, -0.4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.lineWidth = 1;
          ctx.strokeStyle = "#9ccaff42";
        }
        if (selected?.id === planet.id) {
          ctx.strokeStyle = "#e5c78a";
          ctx.beginPath();
          ctx.arc(px, py, size + 7, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = "#9ccaff42";
        }
        ctx.fillStyle = "#d7e0ea";
        ctx.font = "12px system-ui";
        const labelWidth = ctx.measureText(planet.name).width;
        const left = px+size+labelWidth+10 > width;
        ctx.fillText(planet.name, left ? px-size-labelWidth-7 : px+size+7, py+4);
        hits.current.push({ x: px, y: py, planet });
      });
      const sun = ctx.createRadialGradient(x - 4, y - 4, 0, x, y, 18);
      sun.addColorStop(0, "#ffedb5");
      sun.addColorStop(0.65, "#e4a953");
      sun.addColorStop(1, "#b96e32");
      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e8d0a7";
      ctx.font = "12px system-ui";
      ctx.fillText("Sun", x - 11, y - 25);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [selected, playing, speed, zoom, pan, onDay, onSelect, viewMode, objects, objectTypeFilter, objectSearch, orbitalSelection, showDust]);
  return (
    <div className="sky-map" ref={container}>
      <canvas
        ref={canvas}
        aria-label="Animated solar system simulation. Select a planet from the catalogue or click its orbit marker."
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => {
          pointers.current.clear();
          gesture.current = null;
        }}
      />
      <div className="solar-view-switch" aria-label="Solar system map view">
        <button className={viewMode === "solar" ? "active" : ""} onClick={() => setViewMode("solar")}>Solar system</button>
        <button className={viewMode === "earth" ? "active" : ""} onClick={() => setViewMode("earth")}>Earth orbit · tracked</button>
      </div>
      {viewMode === "earth" ? (
        <div className="orbit-data-panel">
          <label>
            Object set
            <select
              value={objectFeed}
              onChange={(event) => {
                setObjectFeed(event.target.value);
                setObjects([]);
                setDataStatus("idle");
                setOrbitalSelection(null);
              }}
            >
              <option value="active">Active satellites</option>
              <option value="launches">Recent launches · 30 days</option>
              <option value="decaying">Potential decays</option>
              <option value="rockets">Tracked rocket bodies</option>
              <option value="debris">Tracked orbital debris</option>
            </select>
          </label>
          <label>
            Class
            <select value={objectTypeFilter} onChange={(event) => setObjectTypeFilter(event.target.value)}>
              <option value="all">All tracked classes</option>
              <option value="Satellite">Satellites</option>
              <option value="Rocket body">Rocket bodies</option>
              <option value="Debris">Debris</option>
              <option value="Other">Other / unknown</option>
            </select>
          </label>
          <label>
            Find a tracked object
            <input
              type="search"
              value={objectSearch}
              onChange={(event) => setObjectSearch(event.target.value)}
              placeholder="Name or NORAD ID"
            />
          </label>
          <button
            className="orbit-refresh"
            onClick={() => {
              forceFeedRefresh.current = true;
              setObjects([]);
              setDataStatus("idle");
              setDataFetchedAt(null);
              setRefreshRevision((revision) => revision + 1);
            }}
          >
            Refresh orbital elements
          </button>
          <strong>{dataStatus === "loading" ? "Loading orbital elements…" : dataStatus === "error" ? "Catalog unavailable · tap refresh orbital elements" : `${objects.length.toLocaleString()} orbital records · SGP4 positions`}</strong>
          <span>{dataFetchedAt ? `${dataStatus === "fallback" ? "Fallback snapshot captured" : dataStatus === "cached" ? "Local catalog cache" : "Feed fetched"} ${new Date(dataFetchedAt).toLocaleTimeString()} · element epoch shown per object` : "CelesTrak GP elements + SATCAT classifications · positions calculated locally with SGP4"}</span>
          <span>Positions are SGP4 estimates from each element epoch, not live telemetry. Cataloged Earth-orbit debris is included; individual dust grains are not tracked.</span>
        </div>
      ) : (
        <label className="solar-dust-toggle"><input type="checkbox" checked={showDust} onChange={(event) => setShowDust(event.target.checked)} /> Dust / asteroid belt (illustrative)</label>
      )}
      <div className="map-controls">
        <button
          aria-label="Enlarge solar system"
          onClick={() => setZoom((v) => Math.min(2, v * 1.2))}
        >
          +
        </button>
        <button
          aria-label="Reduce solar system"
          onClick={() => setZoom((v) => Math.max(0.5, v / 1.2))}
        >
          −
        </button>
        <button
          aria-label="Reset solar system view"
          onClick={() => {
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
        >
          Reset
        </button>
      </div>
      <div className="map-hint">
        {viewMode === "earth"
          ? "Earth-centred orbital positions · click a vehicle for its element epoch and estimated altitude"
          : "Planet orbits use mean periods · sizes and spacing compressed · dust belt is illustrative"}
      </div>
    </div>
  );
}
