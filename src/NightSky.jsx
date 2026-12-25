import { sitePath } from './sitePath.js';
import { useEffect, useMemo, useRef, useState } from "react";
import {
  horizontalCoordinates,
  horizonMatrix,
  projectHorizontal,
  inverseHorizontal,
} from "./sky-observer";
import { COLORS } from "./atlas-data";

export default function NightSky({
  stars,
  objects,
  bodies,
  time,
  location,
  layers,
  sunAltitude,
  selected,
  onSelect,
  focus,
  onView,
  onInteract,
  commands,
}) {
  const host = useRef(null),
    canvas = useRef(null),
    hits = useRef([]),
    pointers = useRef(new Map()),
    gesture = useRef(null),
    flight = useRef(0);
  const [bounds, setBounds] = useState({ width: 1000, height: 700 });
  const [view, setView] = useState({ az: 180, alt: 25, fov: 125 });
  const [hover, setHover] = useState(null),
    [constellations, setConstellations] = useState([]),
    [texture, setTexture] = useState(null),
    [constellationNames, setConstellationNames] = useState([]);
  const state = useRef(view);
  state.current = view;
  const matrix = useMemo(() => horizonMatrix(time, location), [time, location]);
  const starPoints = useMemo(
    () =>
      stars.map((s) => ({
        ...s,
        ...horizontalCoordinates(s.ra, s.dec, matrix),
      })),
    [stars, matrix],
  );
  const objectPoints = useMemo(
    () =>
      objects.map((o) => ({
        ...o,
        ...horizontalCoordinates(o.ra, o.dec, matrix),
      })),
    [objects, matrix],
  );
  const bodyPoints = useMemo(
    () =>
      bodies.map((o) => ({
        ...o,
        ...horizontalCoordinates(o.ra, o.dec, matrix),
      })),
    [bodies, matrix],
  );
  const sun = bodyPoints.find((o) => o.name === "Sun");
  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const surface = document.createElement("canvas");
      surface.width = image.width;
      surface.height = image.height;
      const context = surface.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0);
      setTexture({
        width: image.width,
        height: image.height,
        pixels: context.getImageData(0, 0, image.width, image.height).data,
      });
    };
    image.src = sitePath("/data/sky-optical.jpg");
    return () => {
      image.onload = null;
    };
  }, []);
  useEffect(() => {
    fetch(sitePath("/data/constellations.json"))
      .then((r) => r.json())
      .then((d) => setConstellationNames(d.features))
      .catch(() => {});
  }, []);
  const surveyBackdrop = useMemo(() => {
    if (!texture || !layers.surveyBackground) return null;
    // The backdrop is a subtle reference texture; a small raster keeps pan
    // and pinch responsive on phones while the vector sky stays sharp.
    const width = Math.min(240, Math.round(bounds.width)),
      height = Math.min(160, Math.round(bounds.height));
    if (width <= 0 || height <= 0) return null;
    const surface = document.createElement("canvas");
    surface.width = width;
    surface.height = height;
    const context = surface.getContext("2d"),
      result = context.createImageData(width, height),
      rad = Math.PI / 180;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const h = inverseHorizontal(
            ((x + 0.5) * bounds.width) / width,
            ((y + 0.5) * bounds.height) / height,
            view,
            bounds.width,
            bounds.height,
          ),
          a = h.az * rad,
          b = h.alt * rad,
          n = Math.cos(b) * Math.cos(a),
          w = -Math.cos(b) * Math.sin(a),
          u = Math.sin(b);
        const ex = matrix[0][0] * n + matrix[0][1] * w + matrix[0][2] * u,
          ey = matrix[1][0] * n + matrix[1][1] * w + matrix[1][2] * u,
          ez = matrix[2][0] * n + matrix[2][1] * w + matrix[2][2] * u;
        const ra = (Math.atan2(ey, ex) / rad + 360) % 360,
          dec = Math.asin(Math.max(-1, Math.min(1, ez))) / rad;
        const tx = Math.min(
            texture.width - 1,
            Math.floor(((360 - ra) / 360) * texture.width),
          ),
          ty = Math.min(
            texture.height - 1,
            Math.max(0, Math.floor(((90 - dec) / 180) * texture.height)),
          ),
          source = (ty * texture.width + tx) * 4,
          target = (y * width + x) * 4;
        result.data[target] = texture.pixels[source];
        result.data[target + 1] = texture.pixels[source + 1];
        result.data[target + 2] = texture.pixels[source + 2];
        result.data[target + 3] = 255;
      }
    context.putImageData(result, 0, 0);
    return surface;
  }, [texture, view, bounds, matrix, layers.surveyBackground]);
  useEffect(() => {
    fetch(sitePath("/data/constellations.lines.json"))
      .then((r) => r.json())
      .then((d) => setConstellations(d.features))
      .catch(() => setConstellations([]));
  }, []);
  useEffect(() => {
    const r = new ResizeObserver((entries) => {
      const b = entries[0].contentRect;
      setBounds({ width: b.width, height: b.height });
    });
    r.observe(host.current);
    return () => r.disconnect();
  }, []);
  useEffect(() => onView(view), [view, onView]);
  useEffect(() => {
    if (!commands) return;
    cancelAnimationFrame(flight.current);
    if (commands.action === "zoom")
      setView((v) => ({
        ...v,
        fov: Math.max(8, Math.min(160, v.fov * commands.factor)),
      }));
    if (commands.action === "reset") setView({ az: 180, alt: 25, fov: 125 });
    if (commands.action === "direction")
      setView((v) => ({ ...v, az: commands.az, alt: 20 }));
  }, [commands]);
  useEffect(() => {
    if (!focus || !Number.isFinite(focus.ra)) return;
    const target = horizontalCoordinates(focus.ra, focus.dec, matrix),
      from = state.current;
    const delta = ((target.az - from.az + 540) % 360) - 180,
      start = performance.now();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = (now) => {
      const t = reduced ? 1 : Math.min(1, (now - start) / 850),
        ease = 1 - Math.pow(1 - t, 3);
      setView({
        az: (from.az + delta * ease + 360) % 360,
        alt: from.alt + (target.alt - from.alt) * ease,
        fov: from.fov + (Math.max(20, focus.fov || 55) - from.fov) * ease,
      });
      if (t < 1) flight.current = requestAnimationFrame(animate);
    };
    flight.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(flight.current);
  }, [focus]);
  useEffect(() => {
    const element = canvas.current,
      ctx = element.getContext("2d"),
      { width, height } = bounds;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    element.width = width * dpr;
    element.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const daylight = layers.atmosphere
      ? Math.max(0, Math.min(1, ((sunAltitude ?? sun?.alt ?? -30) + 16) / 35))
      : 0;
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(
      0,
      daylight > 0.3
        ? `rgb(${Math.round(7 + daylight * 14)},${Math.round(13 + daylight * 35)},${Math.round(24 + daylight * 62)})`
        : "#020516",
    );
    sky.addColorStop(1, daylight > 0.3 ? "#416575" : "#142d47");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);
    if (surveyBackdrop) {
      ctx.save();
      ctx.globalAlpha = 0.56 * (1 - daylight);
      ctx.globalCompositeOperation = "screen";
      ctx.drawImage(surveyBackdrop, 0, 0, width, height);
      ctx.restore();
    }
    const project = (az, alt) =>
      projectHorizontal(az, alt, view, width, height);
    const inside = (p) =>
      p && p.x >= -20 && p.x <= width + 20 && p.y >= -20 && p.y <= height + 20;
    const curve = (coords, color, lineWidth = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      let previous = null;
      for (const point of coords) {
        const p = project(point.az, point.alt);
        if (!p || Math.abs(p.x - (previous?.x || p.x)) > width / 2) {
          previous = null;
          continue;
        }
        if (previous) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
        previous = p;
      }
      ctx.stroke();
    };
    if (layers.azimuthal) {
      for (let az = 0; az < 360; az += 30)
        curve(
          Array.from({ length: 91 }, (_, i) => ({ az, alt: i })),
          "#91a2b229",
        );
      for (let alt = 0; alt <= 80; alt += 20)
        curve(
          Array.from({ length: 181 }, (_, i) => ({ az: i * 2, alt })),
          "#91a2b229",
        );
    }
    if (layers.equatorial) {
      for (let ra = 0; ra < 360; ra += 30)
        curve(
          Array.from({ length: 91 }, (_, i) =>
            horizontalCoordinates(ra, i * 2 - 90, matrix),
          ),
          "#b59c7438",
        );
      for (let dec = -60; dec <= 60; dec += 30)
        curve(
          Array.from({ length: 181 }, (_, i) =>
            horizontalCoordinates(i * 2, dec, matrix),
          ),
          "#b59c7438",
        );
    }
    if (layers.ecliptic)
      curve(
        Array.from({ length: 181 }, (_, i) => {
          const l = (i * 2 * Math.PI) / 180,
            e = (23.4393 * Math.PI) / 180;
          return horizontalCoordinates(
            (Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)) * 180) /
              Math.PI,
            (Math.asin(Math.sin(l) * Math.sin(e)) * 180) / Math.PI,
            matrix,
          );
        }),
        "#d5a77b90",
      );
    if (layers.meridian)
      curve(
        Array.from({ length: 181 }, (_, i) => ({
          az: i <= 90 ? 180 : 0,
          alt: i <= 90 ? i : 180 - i,
        })),
        "#c6b9a77a",
      );
    if (layers.constellations) {
      for (const con of constellations) {
        for (const line of con.geometry.coordinates) {
          curve(
            line.map(([ra, dec]) =>
              horizontalCoordinates((ra + 360) % 360, dec, matrix),
            ),
            `rgba(128,196,238,${0.46 * (1 - daylight * 0.85)})`,
            1,
          );
        }
      }
    }
    const names = [];
    if (layers.constellations && layers.labels) {
      for (const con of constellationNames) {
        if (width / view.fov < 5 && Number(con.properties.rank) > 1) continue;
        const [ra, dec] = con.geometry.coordinates;
        const h = horizontalCoordinates((ra + 360) % 360, dec, matrix);
        if (layers.ground && h.alt < 4) continue;
        const p = project(h.az, h.alt);
        if (inside(p))
          names.push({
            ...p,
            text: con.properties.name.toUpperCase(),
            constellation: true,
            color: `rgba(171,214,241,${0.8 * (1 - daylight)})`,
          });
      }
    }
    const labels = [],
      clickable = [];
    for (const star of starPoints) {
      if (layers.ground && star.alt < 0) continue;
      if (star.magnitude > (layers.atmosphere ? 6 - daylight * 5 : 6)) continue;
      const p = project(star.az, star.alt);
      if (!inside(p)) continue;
      const bv = Number(star.bv || 0);
      const color = bv > 0.9 ? "#ffdcad" : bv < 0.1 ? "#c0d8ff" : "#f0ebe1";
      const radius =
        Math.max(0.55, (6.5 - star.magnitude) * 0.48) *
        (125 / view.fov) ** 0.12;
      if (star.magnitude < 2) {
        const glow = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          radius * 5,
        );
        glow.addColorStop(0, color + "80");
        glow.addColorStop(1, color + "00");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      clickable.push({ ...p, object: star });
      if (layers.labels && (star.magnitude < 1.3 || star.id === selected?.id))
        labels.push({ ...p, text: star.name, color: "#c8d6e4" });
    }
    if (layers.deepSky && daylight < 0.35) {
      for (const object of objectPoints) {
        if (
          !object.featured &&
          (object.magnitude == null || object.magnitude > 8)
        )
          continue;
        if (layers.ground && object.alt < 0) continue;
        const p = project(object.az, object.alt);
        if (!inside(p)) continue;
        ctx.strokeStyle = COLORS[object.category] + "a0";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, 3.5, 2, -0.5, 0, Math.PI * 2);
        ctx.stroke();
        clickable.push({ ...p, object });
        if (layers.labels && (object.featured || object.id === selected?.id))
          labels.push({
            ...p,
            text: object.messier || object.name,
            color: "#88bfc4",
          });
      }
    }
    for (const body of bodyPoints) {
      if (layers.ground && body.alt < 0) continue;
      const p = project(body.az, body.alt);
      if (!inside(p)) continue;
      const radius =
        body.name === "Sun"
          ? Math.max(6, (width / view.fov) * 0.26)
          : body.name === "Moon"
            ? Math.max(5, (width / view.fov) * 0.25)
            : Math.max(2.5, 5 - body.magnitude * 0.5);
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 5);
      glow.addColorStop(0, body.color + "70");
      glow.addColorStop(1, body.color + "00");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = body.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (body.name === "Moon" && body.phase != null) {
        const fraction = (1 - Math.cos((body.phase * Math.PI) / 180)) / 2;
        ctx.fillStyle = "#07101dcc";
        ctx.beginPath();
        ctx.ellipse(
          p.x + (body.phase < 180 ? -1 : 1) * radius * 0.35,
          p.y,
          radius * Math.abs(1 - fraction),
          radius,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      clickable.push({ ...p, object: body });
      labels.unshift({ ...p, text: body.name, color: body.color });
    }
    if (layers.ground) {
      const ground = ctx.createLinearGradient(0, 0, 0, height);
      ground.addColorStop(0, "#14263b");
      ground.addColorStop(1, "#040812");
      ctx.fillStyle = ground;
      for (let x = 0; x < width; x += 2) {
        const top = inverseHorizontal(x, 0, view, width, height).alt,
          bottom = inverseHorizontal(x, height, view, width, height).alt;
        if (top < 0 && bottom < 0) {
          ctx.fillRect(x, 0, 2.5, height);
          continue;
        }
        if (top >= 0 && bottom >= 0) continue;
        let low = 0,
          high = height;
        for (let i = 0; i < 12; i++) {
          const mid = (low + high) / 2,
            a = inverseHorizontal(x, mid, view, width, height).alt;
          if (a >= 0 === top >= 0) low = mid;
          else high = mid;
        }
        const y = (low + high) / 2;
        ctx.fillRect(x, top < 0 ? 0 : y, 2.5, top < 0 ? y : height - y);
      }

      const horizon = Array.from({ length: 361 }, (_, az) => ({ az, alt: 0 }));
      ctx.save();
      ctx.shadowColor = "#5ebdff";
      ctx.shadowBlur = 24;
      curve(horizon, "#79caff55", 5);
      ctx.restore();
      curve(horizon, "#ade3ffab", 1);
      ctx.strokeStyle = "#abcfe799";
      ctx.beginPath();
      for (let az = 0; az < 360; az += 5) {
        const p = project(az, 0);
        if (!inside(p)) continue;
        ctx.moveTo(p.x, p.y + 3);
        ctx.lineTo(p.x, p.y + (az % 15 === 0 ? 12 : 7));
      }
      ctx.stroke();
      for (const [az, name] of [
        [0, "N"],
        [45, "NE"],
        [90, "E"],
        [135, "SE"],
        [180, "S"],
        [225, "SW"],
        [270, "W"],
        [315, "NW"],
      ]) {
        const p = project(az, 0);
        if (inside(p)) {
          ctx.fillStyle = "#b7c9c1";
          ctx.font =
            name.length === 1 ? "600 16px system-ui" : "500 11px system-ui";
          ctx.fillText(name, p.x - 5, p.y - 10);
        }
      }
    }
    const occupied = [];
    if (selected && Number.isFinite(selected.ra)) {
      const target = horizontalCoordinates(selected.ra, selected.dec, matrix);
      const p = project(target.az, target.alt);
      if (inside(p) && (!layers.ground || target.alt >= 0))
        labels.unshift({ ...p, text: selected.name, color: "#ffdb9b" });
    }
    // Reserve space for the title and tool rail. Object names take priority.
    for (const label of [...labels, ...names]) {
      ctx.font = label.constellation ? "500 11px system-ui" : "12px system-ui";
      const w = ctx.measureText(label.text).width,
        right = label.y < 345 ? width - (width < 800 ? 78 : 110) : width - 5,
        x = label.constellation
          ? label.x - w / 2
          : label.x + w + 10 > right
            ? label.x - w - 10
            : label.x + 9,
        y = label.constellation ? label.y : label.y - 8;
      if (
        x < 4 ||
        x + w > right ||
        y < 15 ||
        y > height - 8 ||
        (x < (width < 800 ? 180 : 265) && y < (width < 800 ? 100 : 140))
      )
        continue;
      if (
        occupied.some(
          (p) => x < p.x + p.w + 8 && p.x < x + w + 8 && Math.abs(p.y - y) < 20,
        )
      )
        continue;
      ctx.fillStyle = label.color;
      ctx.shadowColor = "#000";
      ctx.shadowBlur = 5;
      ctx.fillText(label.text, x, y);
      occupied.push({ x, y, w });
    }
    ctx.shadowBlur = 0;
    hits.current = clickable;
    if (selected) {
      const target = horizontalCoordinates(selected.ra, selected.dec, matrix),
        p = project(target.az, target.alt);
      if (inside(p)) {
        ctx.strokeStyle = "#e1c48a";
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 14, angle + 0.15, angle + 0.8);
          ctx.stroke();
        }
      }
    }
  }, [
    starPoints,
    objectPoints,
    bodyPoints,
    matrix,
    view,
    bounds,
    layers,
    selected,
    constellations,
    constellationNames,
    surveyBackdrop,
    sunAltitude,
  ]);
  function zoom(factor) {
    onInteract();
    cancelAnimationFrame(flight.current);
    setView((v) => ({ ...v, fov: Math.max(8, Math.min(160, v.fov * factor)) }));
  }
  useEffect(() => {
    const element = canvas.current;
    const wheel = (e) => {
      e.preventDefault();
      zoom(Math.exp(e.deltaY * 0.0015));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [onInteract]);
  const begin = () => {
    gesture.current = {
      points: [...pointers.current.values()],
      view: state.current,
      moved: false,
    };
  };
  const down = (e) => {
    onInteract();
    cancelAnimationFrame(flight.current);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    begin();
  };
  const move = (e) => {
    const rect = canvas.current.getBoundingClientRect();
    if (!pointers.current.has(e.pointerId)) {
      const hit = hits.current.find(
        (p) =>
          Math.hypot(
            p.x - (e.clientX - rect.left),
            p.y - (e.clientY - rect.top),
          ) < 10,
      );
      setHover(hit?.object || null);
      return;
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const now = [...pointers.current.values()],
      start = gesture.current;
    if (!start) return;
    const center = (points) => ({
      x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
      y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
    });
    const from = center(start.points),
      to = center(now),
      dx = to.x - from.x,
      dy = to.y - from.y;
    if (Math.hypot(dx, dy) > 4) start.moved = true;
    let fov = start.view.fov;
    if (now.length === 2 && start.points.length === 2) {
      const dist = (p) => Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      fov = Math.max(
        8,
        Math.min(
          160,
          (start.view.fov * dist(start.points)) / Math.max(1, dist(now)),
        ),
      );
      start.moved = true;
    }
    setView({
      az: (start.view.az - (dx * start.view.fov) / bounds.width + 360) % 360,
      alt: Math.max(
        -70,
        Math.min(89, start.view.alt + (dy * start.view.fov) / bounds.width),
      ),
      fov,
    });
  };
  const up = (e) => {
    if (
      gesture.current &&
      !gesture.current.moved &&
      pointers.current.size === 1
    ) {
      const r = canvas.current.getBoundingClientRect();
      const hit = hits.current
        .map((p) => ({
          ...p,
          d: Math.hypot(p.x - (e.clientX - r.left), p.y - (e.clientY - r.top)),
        }))
        .filter((p) => p.d < 15)
        .sort((a, b) => a.d - b.d)[0];
      if (hit) onSelect(hit.object);
    }
    pointers.current.delete(e.pointerId);
    begin();
  };
  return (
    <div ref={host} className="night-sky">
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label="Observing sky. Drag to look around, scroll or pinch to zoom. Arrow keys change direction and plus or minus changes zoom."
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => {
          pointers.current.clear();
          gesture.current = null;
        }}
        onPointerLeave={() => setHover(null)}
        onKeyDown={(e) => {
          if (
            [
              "ArrowLeft",
              "ArrowRight",
              "ArrowUp",
              "ArrowDown",
              "+",
              "=",
              "-",
            ].includes(e.key)
          ) {
            e.preventDefault();
            onInteract();
            cancelAnimationFrame(flight.current);
            if (e.key === "+" || e.key === "=") zoom(0.75);
            else if (e.key === "-") zoom(1.3);
            else
              setView((v) => ({
                ...v,
                az:
                  (v.az +
                    (e.key === "ArrowRight"
                      ? 1
                      : e.key === "ArrowLeft"
                        ? -1
                        : 0) *
                      10 +
                    360) %
                  360,
                alt: Math.max(
                  -70,
                  Math.min(
                    89,
                    v.alt +
                      (e.key === "ArrowUp"
                        ? 1
                        : e.key === "ArrowDown"
                          ? -1
                          : 0) *
                        10,
                  ),
                ),
              }));
          }
        }}
      />
      <div className="night-hover">
        {hover
          ? `${hover.name} · ${hover.magnitude == null ? "—" : Number(hover.magnitude).toFixed(1)} mag`
          : ""}
      </div>
      <div className="night-fov">{view.fov.toFixed(0)}° field of view</div>
    </div>
  );
}
