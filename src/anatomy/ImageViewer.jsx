import { useEffect, useRef, useState } from "react";
import { sitePath } from "../sitePath.js";
import { images } from "./images.js";

export default function ImageViewer({ chapter, close }) {
  const image = images[chapter];
  const url = sitePath("anatomy-images/" + image.file);
  const dialog = useRef(),
    frame = useRef(),
    drag = useRef();
  const [size, setSize] = useState(null),
    [error, setError] = useState(false);
  const [bounds, setBounds] = useState(null);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    dialog.current.showModal();
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setBounds(contentRect);
      setZoom(1);
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const fit =
    size && bounds
      ? Math.min(bounds.width / size.w, bounds.height / size.h)
      : 0;
  const max = fit ? Math.max(2, 1 / fit) : 1;
  function scale(factor, x, y) {
    const el = frame.current;
    if (!fit) return;
    const next = Math.max(1, Math.min(max, zoom * factor));
    const ratio = next / zoom;
    const cx = x ?? el.clientWidth / 2,
      cy = y ?? el.clientHeight / 2;
    const position = (scroll, center, span, img) => {
      const padding = (z) => Math.max(0, (span - img * fit * z) / 2);
      return (scroll + center - padding(zoom)) * ratio - center + padding(next);
    };
    const left = position(el.scrollLeft, cx, el.clientWidth, size.w);
    const top = position(el.scrollTop, cy, el.clientHeight, size.h);
    setZoom(next);
    requestAnimationFrame(() => el.scrollTo(left, top));
  }
  return (
    <dialog
      className="an-image"
      ref={dialog}
      onClose={close}
      aria-labelledby="an-photo-title"
    >
      <div className="an-image-bar">
        <small>{size ? size.w + " × " + size.h + " PX" : "Image viewer"}</small>
        <button
          onClick={() => scale(0.5)}
          aria-label="Zoom image out"
          disabled={!size || zoom === 1}
        >
          −
        </button>
        <button onClick={() => scale(0)}>Fit</button>
        <button
          onClick={() => scale(2)}
          aria-label="Zoom image in"
          disabled={!fit || zoom >= max}
        >
          +
        </button>
        <button onClick={() => dialog.current.close()} aria-label="Close image">
          ×
        </button>
      </div>
      <div
        className="an-photo-stage"
        ref={frame}
        tabIndex={0}
        aria-label="Image. Use plus and minus to zoom and arrow keys to pan."
        onKeyDown={(e) => {
          if (["+", "=", "-"].includes(e.key)) scale(e.key === "-" ? 0.5 : 2);
        }}
        onDoubleClick={(e) => {
          const r = frame.current.getBoundingClientRect();
          scale(zoom > 1 ? 0 : 2, e.clientX - r.left, e.clientY - r.top);
        }}
        onPointerDown={(e) => {
          if (e.pointerType === "touch" || zoom === 1) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            left: e.currentTarget.scrollLeft,
            top: e.currentTarget.scrollTop,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d)
            e.currentTarget.scrollTo(
              d.left + d.x - e.clientX,
              d.top + d.y - e.clientY,
            );
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        {!size && (
          <p role="status">
            {error
              ? "Image unavailable. Use the source link below."
              : "Loading full resolution…"}
          </p>
        )}
        <img
          alt={image.title}
          draggable={false}
          src={url}
          style={{
            width: fit ? size.w * fit * zoom : "100%",
            height: fit ? size.h * fit * zoom : "100%",
            cursor: zoom > 1 ? "grab" : "zoom-in",
          }}
          onLoad={(e) =>
            setSize({ w: e.target.naturalWidth, h: e.target.naturalHeight })
          }
          onError={() => setError(true)}
        />
      </div>
      <div className="an-photo-text">
        <small>{image.kind}</small>
        <h2 id="an-photo-title">{image.title}</h2>
        <p>{image.caption}</p>
        <a href={image.source} target="_blank" rel="noreferrer">
          {image.credit} ↗
        </a>
        {image.cc && (
          <>
            {" "}
            ·{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY 4.0
            </a>
          </>
        )}
      </div>
    </dialog>
  );
}
