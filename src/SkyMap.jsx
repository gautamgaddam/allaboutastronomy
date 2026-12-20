import { sitePath } from './sitePath.js';
import { useEffect, useRef, useState } from "react";
import { COLORS, raHours, skyProjection, wrapRa } from "./atlas-data";

const surveyTileCache = new Map();
const surveyTileRequests = new Map();

function surveyTileKey(view, width, height, survey) {
  return [
    survey,
    width,
    height,
    Number(view.ra).toFixed(2),
    Number(view.dec).toFixed(2),
    Number(view.fov).toFixed(2),
  ].join(":");
}

function loadSurveyTile(view, bounds, survey) {
  const imageScale = Math.min(
      1.6,
      2200 / bounds.width,
      1500 / bounds.height,
      Math.max(1, devicePixelRatio || 1),
    ),
    width = Math.max(1, Math.round(bounds.width * imageScale)),
    height = Math.max(1, Math.round(bounds.height * imageScale)),
    key = surveyTileKey(view, width, height, survey);
  if (surveyTileCache.has(key)) {
    const cached = surveyTileCache.get(key);
    surveyTileCache.delete(key);
    surveyTileCache.set(key, cached);
    return Promise.resolve(cached);
  }
  if (surveyTileRequests.has(key)) return surveyTileRequests.get(key);

  const query = new URLSearchParams({
    hips: survey === "infrared" ? "CDS/P/2MASS/color" : "CDS/P/DSS2/color",
    width: String(width),
    height: String(height),
    projection: "TAN",
    fov: String((view.fov * Math.max(bounds.width, bounds.height)) / bounds.width),
    ra: String(view.ra),
    dec: String(view.dec),
    coordsys: "icrs",
    format: "jpg",
  });
  const request = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const tile = {
        image,
        view: { ...view },
        survey,
        width: bounds.width,
        height: bounds.height,
      };
      surveyTileCache.set(key, tile);
      while (surveyTileCache.size > 4)
        surveyTileCache.delete(surveyTileCache.keys().next().value);
      surveyTileRequests.delete(key);
      resolve(tile);
    };
    image.onerror = () => {
      surveyTileRequests.delete(key);
      reject(new Error("Survey image could not be loaded"));
    };
    image.src = `https://alasky.cds.unistra.fr/hips-image-services/hips2fits?${query}`;
  });
  surveyTileRequests.set(key, request);
  return request;
}

function nearlySameSky(a, b) {
  const raDelta = Math.abs(((a.ra - b.ra + 540) % 360) - 180);
  return (
    raDelta < 0.015 &&
    Math.abs(a.dec - b.dec) < 0.015 &&
    Math.abs(a.fov - b.fov) < Math.max(0.015, b.fov * 0.002)
  );
}

export default function SkyMap({
  objects,
  selected,
  onSelect,
  focus,
  grid,
  labels,
  onView,
  onInteract,
  photographic,
  survey,
  rotation,
}) {
  const canvas = useRef(null),
    container = useRef(null),
    points = useRef([]),
    pointers = useRef(new Map()),
    gesture = useRef(null),
    animation = useRef(0),
    requestedZoom = useRef(null),
    zoomToken = useRef(0);
  const [view, setView] = useState({ ra: 180, dec: 10, fov: 260 });
  const [bounds, setBounds] = useState({ width: 900, height: 600 });
  const [hover, setHover] = useState(null);
  const [background, setBackground] = useState(null);
  const [photo, setPhoto] = useState(null),
    [imageState, setImageState] = useState("");
  const angle = (rotation * Math.PI) / 180;
  const current = useRef(view);
  current.current = view;
  useEffect(() => {
    const image = new Image();
    image.onload = () => setBackground(image);
    setBackground(null);
    image.src =
      survey === "infrared"
        ? sitePath("/data/sky-infrared.jpg")
        : sitePath("/data/sky-optical.jpg");
    return () => {
      image.onload = null;
    };
  }, [survey]);
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setBounds({ width: r.width, height: r.height });
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    onView(view);
  }, [view, onView]);
  useEffect(() => {
    if (!photographic || view.fov >= 45) {
      setImageState("");
      return;
    }
    let cancelled = false;
    if (photo?.survey !== survey)
      setImageState("Loading survey tiles…");
    const timer = setTimeout(() => {
      loadSurveyTile(view, bounds, survey)
        .then((tile) => {
          if (!cancelled) {
            setPhoto(tile);
            setImageState("");
          }
        })
        .catch(() => {
          if (!cancelled)
            setImageState(
              "High-resolution survey unavailable · catalogue remains interactive",
            );
        });
    }, 110);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [view, bounds, photographic, survey, photo?.survey]);
  useEffect(() => {
    if (!focus) return;
    zoomToken.current++;
    requestedZoom.current = null;
    cancelAnimationFrame(animation.current);
    const from = current.current,
      target = { ra: focus.ra, dec: focus.dec, fov: focus.fov || 15 };
    let active = true;
    if (photographic && target.fov < 45) {
      setImageState(photo?.survey === survey ? "" : "Loading survey tiles…");
      loadSurveyTile(target, bounds, survey)
        .then((tile) => {
          if (active) {
            setPhoto(tile);
            setImageState("");
          }
        })
        .catch(() => {
          if (active && photo?.survey !== survey)
            setImageState(
              "High-resolution survey unavailable · catalogue remains interactive",
            );
        });
    }
    const delta = ((target.ra - from.ra + 540) % 360) - 180;
    const start = performance.now();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = (now) => {
      const t = reduced || focus.instant ? 1 : Math.min(1, (now - start) / 1400),
        ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setView({
        ra: wrapRa(from.ra + delta * ease),
        dec: from.dec + (target.dec - from.dec) * ease,
        fov: from.fov * Math.pow(target.fov / from.fov, ease),
      });
      if (t < 1) animation.current = requestAnimationFrame(animate);
    };
    animation.current = requestAnimationFrame(animate);
    return () => {
      active = false;
      cancelAnimationFrame(animation.current);
    };
  }, [focus, photographic, survey, bounds]);
  useEffect(() => {
    const element = canvas.current,
      ctx = element.getContext("2d"),
      { width, height } = bounds;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    element.width = width * dpr;
    element.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#050a13";
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(angle);
    ctx.translate(-width / 2, -height / 2);
    if (background && photographic) {
      const scale = width / view.fov;
      const bw = 360 * scale,
        bh = 180 * scale;
      const x = width / 2 + (view.ra - 180) * scale - bw / 2,
        y = height / 2 + (view.dec - 90) * scale;
      ctx.globalAlpha = 0.97;
      for (let repeat = -1; repeat <= 1; repeat++)
        ctx.drawImage(background, x + repeat * bw, y, bw, bh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(4,9,18,.03)";
      ctx.fillRect(0, 0, width, height);
    }
    if (photographic && photo?.survey === survey) {
      const tileScale = Math.min(1, photo.view.fov / view.fov),
        raOffset = ((photo.view.ra - view.ra + 540) % 360) - 180,
        tileX =
          width / 2 +
          ((raOffset * Math.cos((view.dec * Math.PI) / 180)) / view.fov) *
            width,
        tileY = height / 2 + ((view.dec - photo.view.dec) / view.fov) * width,
        tileWidth = width * tileScale,
        tileHeight = height * tileScale;
      if (
        tileScale > 0 &&
        tileX + tileWidth / 2 > 0 &&
        tileX - tileWidth / 2 < width &&
        tileY + tileHeight / 2 > 0 &&
        tileY - tileHeight / 2 < height
      ) {
        ctx.drawImage(
          photo.image,
          tileX - tileWidth / 2,
          tileY - tileHeight / 2,
          tileWidth,
          tileHeight,
        );
      }
    }
    if (grid) {
      const spacing = view.fov < 10 ? 1 : view.fov < 40 ? 5 : 30;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(137,181,204,.14)";
      ctx.fillStyle = "#8599ae";
      ctx.font = "11px monospace";
      for (let ra = 0; ra < 360; ra += spacing) {
        const p = skyProjection({ ra, dec: view.dec }, view, width, height);
        if (p.x < 0 || p.x > width) continue;
        ctx.beginPath();
        ctx.moveTo(p.x, 0);
        ctx.lineTo(p.x, height);
        ctx.stroke();
        ctx.fillText(raHours(ra), p.x + 5, 22);
      }
      for (let dec = -90; dec <= 90; dec += spacing) {
        const p = skyProjection({ ra: view.ra, dec }, view, width, height);
        if (p.y < 0 || p.y > height) continue;
        ctx.beginPath();
        ctx.moveTo(0, p.y);
        ctx.lineTo(width, p.y);
        ctx.stroke();
        ctx.fillText(`${dec}°`, 8, p.y - 5);
      }
    }
    const visible = [];
    for (const object of objects) {
      const p = skyProjection(object, view, width, height);
      if (p.x < 0 || p.y < 0 || p.x > width || p.y > height) continue;
      const dx = p.x - width / 2,
        dy = p.y - height / 2;
      visible.push({
        ...p,
        hitX: width / 2 + dx * Math.cos(angle) - dy * Math.sin(angle),
        hitY: height / 2 + dx * Math.sin(angle) + dy * Math.cos(angle),
        object,
      });
      const isSelected = selected?.id === object.id,
        isHover = hover?.id === object.id;
      // In photographic survey mode the DSS/2MASS imagery is the sky. Keep
      // catalogue coordinates clickable, but do not paint synthetic colored
      // circles over real survey objects.
      if (!photographic) {
        const radius = isSelected
          ? 5
          : Math.max(1.3, Math.min(4, 5 - (object.magnitude || 12) / 5));
        ctx.fillStyle = COLORS[object.category] || "#fff";
        ctx.globalAlpha = isSelected || isHover ? 1 : 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (isSelected || isHover) {
        ctx.strokeStyle = "#f5e9a3";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    points.current = visible;
    if (labels || photographic) {
      const occupied = [];
      const labelLimit = view.fov > 180 ? 4 : view.fov > 60 ? 7 : 12;
      const candidates = visible
        .filter((p) => {
          const focused =
            p.object.id === selected?.id || p.object.id === hover?.id;
          if (focused) return true;
          if (!labels) return photographic && view.fov > 180 && p.object.featured;
          return p.object.featured || p.object.messier;
        })
        .sort(
          (a, b) =>
            Number(b.object.id === selected?.id || b.object.id === hover?.id) -
              Number(a.object.id === selected?.id || a.object.id === hover?.id) ||
            Number(!!b.object.featured) - Number(!!a.object.featured) ||
            Number(a.object.magnitude ?? 99) - Number(b.object.magnitude ?? 99),
        )
        .slice(0, labelLimit);
      ctx.font = "12px system-ui";
      for (const p of candidates) {
        const text = p.object.messier || p.object.name,
          w = ctx.measureText(text).width,
          x = Math.min(width - w - 8, Math.max(8, p.x + 13)),
          y = p.y > 30 ? p.y - 12 : p.y + 22,
          box = { x, y, w, h: 16 };
        if (
          occupied.some(
            (b) =>
              Math.abs(b.x - box.x) < Math.max(b.w, box.w) + 8 &&
              Math.abs(b.y - box.y) < 18,
          )
        )
          continue;
        occupied.push(box);
        if (Math.hypot(box.x - p.x, box.y - p.y) > 19) {
          ctx.strokeStyle = "rgba(224,218,202,.45)";
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(box.x - 4, box.y - 4);
          ctx.stroke();
        }
        ctx.lineJoin = "round";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(2,6,12,.92)";
        ctx.strokeText(text, box.x, box.y);
        ctx.fillStyle = "#e7e1d4";
        ctx.fillText(text, box.x, box.y);
      }
    }
    ctx.restore();
    ctx.strokeStyle = "#87a5b7";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 7, height / 2);
    ctx.lineTo(width / 2 + 7, height / 2);
    ctx.moveTo(width / 2, height / 2 - 7);
    ctx.lineTo(width / 2, height / 2 + 7);
    ctx.stroke();
  }, [
    objects,
    selected,
    hover,
    view,
    bounds,
    background,
    grid,
    labels,
    photo,
    photographic,
    angle,
    survey,
  ]);
  function zoom(
    factor,
    x = bounds.width / 2,
    y = bounds.height / 2,
    smooth = true,
  ) {
    onInteract();
    cancelAnimationFrame(animation.current);
    const from = requestedZoom.current || current.current,
      fov = Math.max(0.3, Math.min(360, from.fov * factor)),
      ratio = fov / from.fov,
      target = {
        fov,
        ra: wrapRa(
          from.ra +
            (((bounds.width / 2 - x) * from.fov) / bounds.width) * (1 - ratio),
        ),
        dec: Math.max(
          -90,
          Math.min(
            90,
            from.dec +
              (((bounds.height / 2 - y) * from.fov) / bounds.width) *
                (1 - ratio),
          ),
        ),
      };
    const fly = (destination, duration = 360) => {
      const startView = current.current,
        delta = ((destination.ra - startView.ra + 540) % 360) - 180,
        start = performance.now(),
        reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const animate = (now) => {
        const t = reduced ? 1 : Math.min(1, (now - start) / duration),
        ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setView({
          ra: wrapRa(startView.ra + delta * ease),
          dec: startView.dec + (destination.dec - startView.dec) * ease,
          fov: startView.fov * Math.pow(destination.fov / startView.fov, ease),
      });
      if (t < 1) animation.current = requestAnimationFrame(animate);
      };
      animation.current = requestAnimationFrame(animate);
    };
    if (photographic && target.fov < 45) {
      const requestToken = ++zoomToken.current;
      requestedZoom.current = target;
      loadSurveyTile(target, bounds, survey)
        .then((tile) => {
          if (requestToken !== zoomToken.current) return;
          setPhoto(tile);
          setImageState("");
          requestedZoom.current = null;
          fly(target, smooth ? 440 : 280);
        })
        .catch(() => {
          if (requestToken !== zoomToken.current) return;
          requestedZoom.current = null;
          setImageState(
            "High-resolution survey unavailable · catalogue remains interactive",
          );
        });
      return;
    }
    requestedZoom.current = null;
    if (!smooth || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setView(target);
      return;
    }
    fly(target);
  }
  useEffect(() => {
    const element = canvas.current;
    const wheel = (e) => {
      e.preventDefault();
      const r = element.getBoundingClientRect();
      zoom(
        Math.exp(e.deltaY * 0.0015),
        e.clientX - r.left,
        e.clientY - r.top,
        false,
      );
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [bounds]);
  const nearest = (x, y) =>
    points.current
      .filter((p) => Math.hypot(p.hitX - x, p.hitY - y) < 12)
      .sort(
        (a, b) =>
          Math.hypot(a.hitX - x, a.hitY - y) -
          Math.hypot(b.hitX - x, b.hitY - y),
      )[0]?.object;
  const down = (e) => {
    onInteract();
    zoomToken.current++;
    requestedZoom.current = null;
    cancelAnimationFrame(animation.current);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current = {
      points: [...pointers.current.values()],
      view: current.current,
      moved: false,
    };
  };
  const move = (e) => {
    const r = canvas.current.getBoundingClientRect();
    if (!pointers.current.has(e.pointerId)) {
      setHover(nearest(e.clientX - r.left, e.clientY - r.top) || null);
      return;
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const now = [...pointers.current.values()],
      start = gesture.current;
    if (!start) return;
    const center = (ps) => ({
      x: ps.reduce((s, p) => s + p.x, 0) / ps.length,
      y: ps.reduce((s, p) => s + p.y, 0) / ps.length,
    });
    const old = center(start.points),
      next = center(now);
    if (Math.hypot(next.x - old.x, next.y - old.y) > 4) start.moved = true;
    let fov = start.view.fov;
    if (now.length === 2 && start.points.length === 2) {
      const distance = (ps) => Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y);
      fov = Math.max(
        0.3,
        Math.min(
          360,
          (start.view.fov * distance(start.points)) /
            Math.max(1, distance(now)),
        ),
      );
      start.moved = true;
    }
    const screenX = next.x - old.x,
      screenY = next.y - old.y;
    const deltaX = screenX * Math.cos(angle) + screenY * Math.sin(angle);
    const deltaY = -screenX * Math.sin(angle) + screenY * Math.cos(angle);
    const raFactor =
      start.view.fov < 45
        ? 1 / Math.max(0.05, Math.cos((start.view.dec * Math.PI) / 180))
        : 1;
    setView({
      ra: wrapRa(
        start.view.ra + ((deltaX * start.view.fov) / bounds.width) * raFactor,
      ),
      dec: Math.max(
        -90,
        Math.min(90, start.view.dec + (deltaY * start.view.fov) / bounds.width),
      ),
      fov,
    });
  };
  const up = (e) => {
    const start = gesture.current;
    if (start && !start.moved && pointers.current.size === 1) {
      const r = canvas.current.getBoundingClientRect();
      const object = nearest(e.clientX - r.left, e.clientY - r.top);
      if (object) onSelect(object);
    }
    pointers.current.delete(e.pointerId);
    gesture.current = {
      points: [...pointers.current.values()],
      view: current.current,
      moved: true,
    };
  };
  return (
    <div ref={container} className="sky-map">
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label="Interactive sky atlas. Drag to pan, scroll or pinch to zoom. Use arrow keys to pan and plus or minus to zoom."
        onKeyDown={(e) => {
          if (
            [
              "ArrowLeft",
              "ArrowRight",
              "ArrowUp",
              "ArrowDown",
              "+",
              "-",
              "=",
            ].includes(e.key)
          ) {
            e.preventDefault();
            onInteract();
            cancelAnimationFrame(animation.current);
            if (e.key === "+" || e.key === "=") zoom(0.7);
            else if (e.key === "-") zoom(1.4);
            else
              setView((v) => ({
                ...v,
                ra: wrapRa(
                  v.ra +
                    (e.key === "ArrowLeft"
                      ? 1
                      : e.key === "ArrowRight"
                        ? -1
                        : 0) *
                      v.fov *
                      0.1,
                ),
                dec: Math.max(
                  -90,
                  Math.min(
                    90,
                    v.dec +
                      (e.key === "ArrowUp"
                        ? 1
                        : e.key === "ArrowDown"
                          ? -1
                          : 0) *
                        v.fov *
                        0.1,
                  ),
                ),
              }));
          }
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => {
          pointers.current.clear();
          gesture.current = null;
        }}
        onPointerLeave={() => setHover(null)}
      />
      {imageState && (
        <div className="survey-state" role="status">
          {imageState}
        </div>
      )}
      <div className="map-controls">
        <button onClick={() => zoom(0.65)} aria-label="Zoom in">
          +
        </button>
        <button onClick={() => zoom(1.5)} aria-label="Zoom out">
          −
        </button>
        <button
          onClick={() => {
            onInteract();
            cancelAnimationFrame(animation.current);
            setView({ ra: 180, dec: 10, fov: 260 });
          }}
          aria-label="Reset sky view"
        >
          Reset
        </button>
      </div>
      <div className="scale-bar">
        <span style={{ width: 100 }} />
        {((view.fov * 100) / bounds.width).toFixed(view.fov < 10 ? 2 : 0)}° on
        sky
      </div>
      <div className="map-hint">
        {hover
          ? `${hover.messier || hover.id} · ${hover.name}`
          : "Drag to pan · scroll / pinch to zoom"}
      </div>
    </div>
  );
}
