import FlatStudy from "./FlatStudy";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { buildModel } from "./models.js";

function dispose(root, keep) {
  const resources = new Set();
  root.traverse((obj) => {
    if (obj.geometry) resources.add(obj.geometry);
    if (obj.material) {
      resources.add(obj.material);
      if (obj.material.map && obj.material.map !== keep)
        resources.add(obj.material.map);
    }
  });
  for (const resource of resources) resource.dispose();
}
function engine(canvas, label, guides, lost) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const camera = new T.PerspectiveCamera(39, 1, 0.01, 100);
  const scene = new T.Scene(),
    ray = new T.Raycaster();
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minDistance = 1.35;
  controls.maxDistance = 11;
  let earthTexture;
  let model,
    frame = 0,
    width,
    height,
    base,
    intro,
    dead = false;
  let playing = false,
    last = 0;
  let animationStart;
  function render(now) {
    if (playing) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.6;
      controls.update(Math.min(0.06, (now - last) / 1000));
      last = now;
    }
    frame = 0;
    if (dead || !model) return;
    if (animationStart !== undefined && model.animate) {
      const t = Math.min(1, (now - animationStart) / 3500);
      model.animate(Math.max(t, 0));
      if (t < 1) refresh();
      else animationStart = undefined;
    }
    renderer.render(scene, camera);
    if (guides) {
      for (const item of guides.children) {
        const world = model.root.localToWorld(
          model.anchors[item.dataset.layer].clone(),
        );
        const p = world.clone().project(camera);
        ray.setFromCamera(p, camera);
        const face = ray
          .intersectObjects(model.hits, false)
          .find((h) => !h.object.material.transparent);
        const visible =
          face?.object.userData.id === item.dataset.layer &&
          Math.abs(p.x) < 1 &&
          Math.abs(p.y) < 1;
        item.style.display = visible ? "" : "none";
        if (!visible) continue;
        const x = ((p.x + 1) * width) / 2,
          y = ((1 - p.y) * height) / 2;
        const tx = width - 18,
          ty = height * Number(item.dataset.y);
        item.children[0].setAttribute(
          "points",
          x + "," + y + " " + (tx - 116) + "," + ty + " " + tx + "," + ty,
        );
        item.children[1].setAttribute("cx", x);
        item.children[1].setAttribute("cy", y);
        item.children[2].setAttribute("x", tx);
        item.children[2].setAttribute("y", ty - 8);
      }
    }
    if (model.anchor) {
      const world = model.root.localToWorld(model.anchor.clone());
      const p = world.clone().project(camera);
      const x = ((p.x + 1) * width) / 2,
        y = ((1 - p.y) * height) / 2;
      ray.setFromCamera(p, camera);
      const front = ray
        .intersectObjects(model.hits, false)
        .find((h) => !h.object.material.transparent);
      label.hidden =
        p.z > 1 ||
        p.z < 0 ||
        x < 8 ||
        x > width - 8 ||
        y < 38 ||
        y > height - 8 ||
        !!(
          front &&
          front.object.userData.id !== model.selected &&
          front.distance + 0.025 < world.distanceTo(camera.position)
        );
      label.style.left = x + "px";
      label.style.top = y + "px";
      label.classList.toggle("to-left", x > width / 2);
    } else label.hidden = true;
    if (playing) refresh();
  }
  function refresh() {
    if (!frame && !dead) frame = requestAnimationFrame(render);
  }
  function reset() {
    camera.position.set(0, 0, base);
    controls.target.set(0, 0, 0);
    controls.update();
    refresh();
  }
  function size() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 2, Math.sqrt(3500000 / (width * height))),
    );
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    base =
      (intro
        ? 3.62
        : model?.chapter.id === "galaxies" &&
            model.view === "spiral" &&
            camera.aspect > 1.3
          ? 3.55
          : 4.32) / Math.min(1, camera.aspect);
    if (model?.view === "exploded")
      base /= Math.min(1.42, Math.max(1, camera.aspect));
    reset();
  }
  const resize = new ResizeObserver(size);
  resize.observe(canvas);
  controls.addEventListener("change", refresh);
  let start;
  function down(e) {
    start = [e.clientX, e.clientY];
  }
  function pick(e) {
    if (
      !model ||
      !start ||
      Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 5
    )
      return;
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      {
        x: ((e.clientX - rect.left) * 2) / width - 1,
        y: 1 - ((e.clientY - rect.top) * 2) / height,
      },
      camera,
    );
    const hit = ray
      .intersectObjects(model.hits, false)
      .find((h) => !h.object.material.transparent);
    if (hit) model.pick(hit.object.userData.id);
  }
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointerup", pick);
  canvas.addEventListener("webglcontextlost", lost);
  function move(key) {
    if (key === "Reset") return reset();
    const p = new T.Spherical().setFromVector3(camera.position);
    if (key === "Left") p.theta -= 0.22;
    if (key === "Right") p.theta += 0.22;
    if (key === "Up") p.phi -= 0.22;
    if (key === "Down") p.phi += 0.22;
    if (key === "+") p.radius *= 0.8;
    if (key === "−") p.radius *= 1.25;
    camera.position.setFromSpherical(p.makeSafe());
    controls.update();
    refresh();
  }
  return {
    move,
    adjust(value) {
      if (model?.adjust && value !== undefined) {
        model.anchor = model.adjust(value);
        refresh();
      }
    },
    trace() {
      animationStart = performance.now();
      refresh();
    },
    play(value) {
      playing = value;
      controls.autoRotate = value;
      refresh();
    },
    update(props) {
      if (model) {
        scene.remove(model.root);
        dispose(model.root, earthTexture);
      }
      const change =
        intro !== props.intro ||
        model?.view !== props.view ||
        model?.chapter !== props.c;
      animationStart = undefined;
      intro = props.intro;
      controls.enableZoom = !intro;
      model = {
        ...buildModel(
          props,
          (url) => (earthTexture ??= new T.TextureLoader().load(url, refresh)),
        ),
        view: props.view,
        chapter: props.c,
        pick: props.pick,
      };
      scene.add(model.root);
      if (change) size();
      refresh();
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerup", pick);
      canvas.removeEventListener("webglcontextlost", lost);
      controls.dispose();
      if (model) dispose(model.root, earthTexture);
      earthTexture?.dispose();
      renderer.dispose();
    },
  };
}
function Diagram({ c, part, intro, value, view }) {
  const shells = c.parts[0].radius;
  return (
    <div className="an-diagram">
      <svg
        viewBox="-150 -150 300 300"
        role="img"
        aria-label={c.title + " schematic"}
      >
        {c.scene || c.id === "solar-system" ? (
          <FlatStudy c={c} part={part} view={view} value={value} />
        ) : c.id === "cosmic-web" ? (
          <g stroke="#94c9ef" fill="#ffcb87">
            {Array.from({ length: 52 }, (_, i) => {
              const x = ((i * 47) % 260) - 130,
                y = ((i * 83) % 240) - 120;
              return (
                <g key={i}>
                  <path
                    d={`M${x} ${y} q18 -10 47 23 l-25 23 Z`}
                    fill="none"
                    opacity=".45"
                  />
                  <circle cx={x} cy={y} r={1 + (i % 4)} />
                </g>
              );
            })}
          </g>
        ) : shells ? (
          [...c.parts]
            .reverse()
            .map((p) => (
              <circle
                key={p.id}
                r={p.radius * 107}
                fill={p.color}
                stroke={p === part ? "white" : "none"}
                strokeWidth="3"
              />
            ))
        ) : (
          Array.from({ length: c.id === "solar-system" ? 8 : 110 }, (_, i) => {
            const r = 12 + i * (c.id === "solar-system" ? 15 : 1),
              a = i * 2.4;
            return (
              <g key={i}>
                <ellipse
                  rx={r}
                  ry={r * 0.6}
                  fill="none"
                  stroke="#94c9ef"
                  opacity=".24"
                  transform={
                    "rotate(" + (c.id === "solar-system" ? 0 : i * 0.6) + ")"
                  }
                />
                <circle
                  cx={Math.cos(a) * r}
                  cy={Math.sin(a) * r * 0.6}
                  r={2 + (i % 3)}
                  fill="#ffcb87"
                />
              </g>
            );
          })
        )}
      </svg>
      {!intro && <span>Illustrated view · {part.name} · 3D unavailable</span>}
    </div>
  );
}
export default function Viewer(props) {
  const surface = useRef(),
    guides = useRef(),
    label = useRef(),
    api = useRef();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (failed) return;
    try {
      api.current = engine(surface.current, label.current, guides.current, () =>
        setFailed(true),
      );
    } catch {
      setFailed(true);
    }
    return () => {
      api.current?.destroy();
      api.current = null;
    };
  }, [failed]);
  const { c, view, part, step, intro, value } = props;
  useEffect(() => {
    api.current?.update(props);
  }, [c, view, part, step, intro]);
  useEffect(() => {
    api.current?.adjust(value);
  }, [c, view, part, step, value]);
  useEffect(() => {
    api.current?.play(playing);
  }, [playing]);
  if (failed) return <Diagram {...props} />;
  return (
    <>
      <canvas
        className="an-canvas"
        ref={surface}
        tabIndex={intro ? -1 : 0}
        aria-label={
          c.title +
          " 3D model. Drag or use arrow keys to rotate. Plus and minus zoom. Home resets."
        }
        onKeyDown={(e) => {
          const key =
            { Home: "Reset", "-": "−", "=": "+", "+": "+" }[e.key] ||
            e.key.match(/^Arrow(Left|Right|Up|Down)$/)?.[1];
          if (key) {
            e.preventDefault();
            api.current.move(key);
          }
        }}
      />
      {intro && (
        <svg className="an-guides" ref={guides} aria-hidden="true">
          {[
            ["lower", "Lower mantle", 0.3],
            ["outer-core", "Outer core", 0.52],
            ["inner-core", "Inner core", 0.76],
          ].map(([id, name, y]) => (
            <g key={id} data-layer={id} data-y={y}>
              <polyline />
              <circle r="3.5" />
              <text>{name}</text>
            </g>
          ))}
        </svg>
      )}
      <div className="an-pin" ref={label} hidden>
        <span>{part.name}</span>
      </div>
      {view === "seismic" && (
        <button className="an-trace" onClick={() => api.current.trace()}>
          ▷ Trace waves
        </button>
      )}
      {!intro && (
        <div className="an-camera">
          <button
            aria-pressed={playing}
            title={playing ? "Pause rotation" : "Auto rotate"}
            aria-label={playing ? "Pause rotation" : "Auto rotate"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? "Ⅱ" : "▷"}
          </button>
          {Object.entries({
            Left: "↶",
            Right: "↷",
            "+": "+",
            "−": "−",
            Reset: "⟲",
          }).map(([key, glyph]) => (
            <button
              key={key}
              aria-label={
                {
                  Left: "Rotate left",
                  Right: "Rotate right",
                  "+": "Zoom in",
                  "−": "Zoom out",
                  Reset: "Reset view",
                }[key]
              }
              onClick={() => api.current.move(key)}
            >
              {glyph}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
