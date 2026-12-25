import { planetXYZ } from "./positions.js";
import { study } from "./studies.js";
import { worldSurface } from "./materials.js";
import {
  dustDisk,
  winding,
  sectionMaterial,
  luminousSphere,
  limbMaterial,
} from "./materials.js";
import { sampleDepth } from "./experiments.js";
import * as T from "three";
import { planets } from "../atlas-data.js";
import { sitePath } from "../sitePath.js";

const V = T.Vector3,
  pi = Math.PI,
  tau = 2 * pi;
export function buildModel({ c, view, part, step, intro }, loadEarth) {
  const root = new T.Group(),
    anchors = {},
    hits = [];
  let seed = 578,
    animate,
    adjust;
  const slice = { value: 5 };
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const noise = () => rand() + rand() + rand() - 1.5;
  function mesh(geometry, material, id, parent = root) {
    const obj = new T.Mesh(geometry, material);
    parent.add(obj);
    if (id) {
      obj.userData.id = id;
      hits.push(obj);
    }
    return obj;
  }
  function ball(r, color, pos, id, opacity = 1, parent = root) {
    const m = mesh(
      new T.SphereGeometry(r, 48, 32),
      new T.MeshBasicMaterial({
        color,
        transparent: opacity < 1,
        opacity,
        depthWrite: opacity === 1,
      }),
      id,
      parent,
    );
    m.position.copy(pos);
    return m;
  }
  function curve(points, color, width = 0.007) {
    return mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 72, width, 6),
      new T.MeshBasicMaterial({ color }),
    );
  }
  function ring(r, color, opacity) {
    const m = mesh(
      new T.RingGeometry(r - 0.002, r + 0.002, 160),
      new T.MeshBasicMaterial({
        color,
        side: T.DoubleSide,
        transparent: true,
        opacity,
      }),
    );
    m.rotation.x = pi / 2;
  }
  // Radial point sprites keep the glow proportional to the projected model.
  function cloud(size, opacity = 1, parent = root) {
    const pos = [],
      rgb = [];
    const geom = new T.BufferGeometry();
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { slice, size: { value: size }, opacity: { value: opacity } },
      vertexShader:
        "attribute vec3 tint; uniform float slice; varying vec3 v; uniform float size; void main(){v=tint;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=max(1.,size*projectionMatrix[1][1]/-p.z);if(abs(position.z)>slice)gl_Position=vec4(2.,2.,2.,1.);}",
      fragmentShader:
        "varying vec3 v; uniform float opacity; void main(){float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(v,opacity*pow(max(0.,1.-d),3.));}",
    });
    const obj = new T.Points(geom, mat);
    // Point diameter is measured in framebuffer pixels rather than CSS pixels.
    obj.onBeforeRender = (renderer) => {
      mat.uniforms.size.value = size * renderer.getPixelRatio();
    };
    parent.add(obj);
    return {
      add(p, color) {
        pos.push(p.x, p.y, p.z);
        rgb.push(...new T.Color(color).toArray());
      },
      finish() {
        geom.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
        geom.setAttribute("tint", new T.Float32BufferAttribute(rgb, 3));
      },
    };
  }
  function scatter(p, w) {
    return p.clone().add(new V(noise(), noise(), noise()).multiplyScalar(w));
  }
  function web() {
    adjust = (value) => {
      slice.value = value === 100 ? 5 : value * 0.015;
      return Math.abs(anchors[part.id].z) <= slice.value
        ? anchors[part.id]
        : null;
    };
    const dust = cloud(5, 0.88),
      glow = cloud(48, 0.19),
      mist = cloud(115, 0.038);
    const nodes = [
      new V(0.1, 0.08, 0),
      new V(-0.95, 0.65, 0.32),
      new V(0.85, -0.66, 0.14),
    ];
    for (let i = 0; i < 105; i++)
      nodes.push(
        new V((rand() - 0.5) * 3.8, (rand() - 0.5) * 2.8, (rand() - 0.5) * 2.4),
      );
    const dark = view === "matter";
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => ({ b, j, d: a.distanceTo(b) }))
        .sort((x, y) => x.d - y.d);
      for (let k = 0; k < (i < 3 ? 1600 : 100); k++) {
        const p = scatter(a, rand() ** 2 * 0.25);
        dust.add(p, k % 3 ? "#ffda99" : "#cdeeff");
        if (k % 6 === 0) glow.add(p, "#ff964d");
      }
      for (const { b, j } of near.slice(1, 6)) {
        if (j < i) continue;
        const mid = scatter(a.clone().lerp(b, 0.5), 0.22);
        const arc = new T.QuadraticBezierCurve3(a, mid, b);
        if (i === 0 && !anchors.filament) anchors.filament = arc.getPoint(0.56);
        for (let k = 0; k < 330; k++) {
          const t = rand(),
            p = scatter(arc.getPoint(t), 0.008 + rand() ** 3 * 0.15);
          dust.add(p, k % 7 ? "#80c7ff" : "#ffe5c2");
          if (k % 12 === 0) glow.add(p, "#4d9efe");
          if (dark && k % 4 === 0) mist.add(p, "#9848ff");
        }
      }
    });
    const wall = nodes[1];
    for (let k = 0; k < 2200; k++)
      dust.add(
        wall.clone().add(new V(noise() * 0.65, noise() * 0.04, noise() * 0.55)),
        "#9fcfff",
      );
    Object.assign(anchors, {
      cluster: nodes[0],
      wall,
      void: new V(0.48, 0.63, 0.3),
      dark: nodes[2],
    });
    dust.finish();
    glow.finish();
    mist.finish();
  }
  function galaxy() {
    const milky = c.id === "milky-way",
      ell = view === "elliptical",
      irr = view === "irregular";
    const count = view === "collision" ? 2 : 1;
    for (let j = 0; j < count; j++) {
      const group = new T.Group();
      root.add(group);
      if (count === 2) {
        const sign = j ? 1 : -1;
        group.position.x = sign * [0.84, 0.38, 0.04][step];
        group.rotation.y = sign * step;
        group.rotation.z = sign * 0.35;
        group.scale.setScalar(0.61);
      }
      const stars = cloud(3.5, 0.5, group),
        glow = cloud(23, 0.05, group),
        haze = cloud(68, 0.023, group);
      // A warm bulge and a diffuse disk behind broken, blue star-forming arms.
      // Neighbouring knots share an angle, with independent depth and density.
      const arms = milky ? 4 : 2;
      if (!ell && !irr) {
        const disk = mesh(
          new T.PlaneGeometry(2.7, 2.7),
          dustDisk(arms),
          null,
          group,
        );
        disk.rotation.x = pi / 2;
      }
      const knots = Array.from({ length: 360 }, (_, k) => {
        const r = 0.14 + rand() ** 0.82 * 1.03;
        const a =
          ((k % arms) * tau) / arms +
          winding * Math.log(1 + 3.8 * r) +
          noise() * 0.21;
        return { r, a, spread: 0.012 + rand() * 0.052 };
      });
      for (let i = 0; i < 40000; i++) {
        const knot = knots[Math.floor(rand() * knots.length)];
        const r = knot.r + noise() * knot.spread;
        const a = knot.a + noise() * knot.spread * 1.95;
        let p = new V(Math.cos(a) * r, noise() * 0.064, Math.sin(a) * r);
        let color =
          rand() < 0.07 ? "#ff7c8a" : rand() < 0.5 ? "#a3caff" : "#6c98dc";
        if (i % 7 === 0 || ell) {
          p = scatter(new V(), rand() ** 1.3 * (ell ? 1.05 : 0.37));
          p.y *= 0.7;
          color = "#ffd18c";
        } else if (irr)
          p = scatter(p, 0.42).add(new V(0.28 * Math.sin(9 * r), 0, 0));
        else if (i % 3 === 0) {
          const d = rand() ** 0.78,
            theta = rand() * tau;
          p.set(Math.cos(theta) * d, noise() * 0.11, Math.sin(theta) * d);
          color = d < 0.38 ? "#eeaa67" : "#9d8787";
        } else if (i % 10 === 1) {
          p = scatter(new V(), 1.05);
          color = "#7082ac";
        } else if (milky && i % 5 === 2) {
          p.set(noise() * 0.55, noise() * 0.1, noise() * 0.13);
          color = "#ffcb87";
        }
        if (count === 2 && i % 7 === 0) p.x += (j ? 1 : -1) * step * r * 0.65;
        stars.add(p, color);
        if (rand() < 0.11) glow.add(p, color);
        if (rand() < 0.04) haze.add(p, color);
      }
      stars.finish();
      glow.finish();
      haze.finish();
    }
    Object.assign(anchors, {
      home: new V(0.52, 0, 0.08),
      nucleus: new V(),
      centre: new V(),
      bar: new V(0.25, 0, 0),
      arms: new V(0.77 * Math.cos(4.17), 0, 0.77 * Math.sin(4.17)),
      bulge: new V(0.1, 0.1, 0),
      disk: new V(-0.56, 0, 0.45),
      halo: new V(-0.36, 0.52, 0),
      ellipse: new V(),
      irregular: new V(),
      merger: new V(),
    });
    if (milky) ball(0.026, "#ffcf58", anchors.home, "home");
    if (part.id === "halo" && !milky) ball(1.3, "#8466ff", new V(), null, 0.13);
    adjust = (value) => {
      root.rotation.x = ((90 - value) * pi) / 180;
      return anchors[part.id];
    };
    root.rotation.x = view === "edge" ? 0.07 : view === "face" ? pi / 2 : 0.64;
  }
  function system() {
    const linear = view === "distance",
      outer = view === "cloud";
    anchors.star = new V();
    ball(
      outer ? 0.04 : linear ? 0.013 : 0.084,
      "#ffda80",
      anchors.star,
      "star",
    );
    if (!outer) {
      const lamp = new T.PointLight(0xffe3c3, 3, 0, 1);
      root.add(lamp, new T.AmbientLight(0xcde5ff, 0.36));
      const rays = cloud(linear ? 32 : 116, 0.55);
      for (let i = 0; i < 6; i++) rays.add(new V(), "#ff902b");
      rays.finish();
    }
    const dots = cloud(4);
    if (outer) {
      for (let i = 0; i < 18000; i++) {
        const u = rand() * 2 - 1,
          a = tau * rand(),
          r = 0.63 + rand() * 0.58;
        const p = new V(
          Math.sqrt(1 - u * u) * Math.cos(a),
          u,
          Math.sqrt(1 - u * u) * Math.sin(a),
        ).multiplyScalar(r);
        dots.add(p, "#99cff7");
      }
      anchors.oort = new V(0.85, 0, 0.1);
    } else {
      const orbits = [];
      adjust = (days) => {
        for (const { planet, r, p } of orbits) {
          anchors[p.id].set(...planetXYZ(p.name, days, linear ? undefined : r));
          planet.position.copy(anchors[p.id]);
        }
        return anchors[part.id];
      };
      planets.forEach((p, i) => {
        const r = linear ? p.au / 36 : 0.15 + i * 0.115 + (i > 3 ? 0.1 : 0),
          a = i * 2.42;
        ring(r, "#c0dcff", part.id === p.id ? 1 : 0.42);
        anchors[p.id] = new V(Math.cos(a) * r, 0, Math.sin(a) * r);
        const size =
          (0.013 + 0.034 * Math.sqrt(p.diameter / 142984)) *
          (linear ? 0.43 : 1);
        const planet = mesh(
          new T.SphereGeometry(size, 36, 20),
          new T.MeshStandardMaterial({ color: p.color, roughness: 0.86 }),
          p.id,
        );
        planet.position.copy(anchors[p.id]);
        orbits.push({ planet, r, p });
        if (p.id === "saturn")
          mesh(
            new T.RingGeometry(size * 1.24, size * 1.9, 48),
            new T.MeshBasicMaterial({ color: p.color, side: T.DoubleSide }),
            p.id,
            planet,
          ).rotation.x = 1.2;
      });
      for (const [id, r, w] of [
        ["belt", linear ? 0.075 : 0.6, linear ? 0.014 : 0.055],
        ["kuiper", linear ? 1 : 1.17, linear ? 0.155 : 0.07],
      ]) {
        anchors[id] = new V(r, 0, 0);
        for (let i = 0; i < 2000; i++) {
          const a = rand() * tau,
            d = r + noise() * w;
          dots.add(
            new V(Math.cos(a) * d, noise() * 0.02, Math.sin(a) * d),
            i % 3 ? "#80a3c0" : "#efc293",
          );
        }
      }
    }
    dots.finish();
    root.rotation.x = linear ? 1.48 : 0.79;
  }
  function body() {
    const sun = c.id === "sun",
      exploded = view === "exploded",
      isolated = view === "isolate";
    const whole = ["exterior", "field", "activity"].includes(view);
    const light = new T.DirectionalLight(0xfffffa, 3.65);
    light.position.set(-3, 4, 4);
    root.add(light, new T.AmbientLight(0xffffff, 0.64));
    c.parts.forEach((p, i) => {
      const atmosphere = !c.world && i > (sun ? 3 : 4);
      if (isolated && p !== part) return;
      if (whole && i < (c.world ? c.parts.length - 1 : sun ? 3 : 4)) return;
      const group = new T.Group();
      root.add(group);
      const r = p.radius,
        inner = c.parts[i - 1]?.radius || 0;
      if (exploded) {
        // Lay the shells out in two rows, retaining their relative radii.
        const top = i < 3;
        const column = top ? i : i - 3;
        const count = top ? 3 : c.parts.length - 3;
        group.position.set(
          (column - (count - 1) / 2) * 2.46,
          top ? 1.15 : -1.15,
          0,
        );
        group.rotation.y = 0.5;
      }
      let material;
      if (c.world && i === c.parts.length - 1)
        material = worldSurface(c.id, p.color);
      else if ((!c.world && i === 0) || p.id === "photosphere")
        material = luminousSphere(i === 0);
      else if (atmosphere && !isolated)
        material = limbMaterial(sun, p === part ? 0.97 : 0.55);
      else
        material = new T.MeshStandardMaterial({
          color: p.color,
          side: T.DoubleSide,
          roughness: 0.8,
          emissive: p.color,
          emissiveIntensity: sun ? 0.46 : 0.21,
        });
      if (p.id === "crust") {
        material.color.set(0xffffff);
        material.emissive.set(0);
        material.map = loadEarth(sitePath("anatomy-earth.jpg"));
        material.map.colorSpace = T.SRGBColorSpace;
        // The remaining surface spans three quarters of the full longitude range.
        material.map.anisotropy = 4;
        material.map.wrapS = T.RepeatWrapping;
        material.map.repeat.x = whole ? 1 : 0.75;
        material.map.offset.x = whole ? 0.32 : 0.56;
      }
      const cut = !whole && (i > 0 || view === "scan");
      mesh(
        new T.SphereGeometry(
          r,
          112,
          64,
          cut ? pi * 0.75 : 0,
          cut ? pi * 1.5 : tau,
        ),
        material,
        p.id,
        group,
      );
      if (cut) {
        const face = sectionMaterial(p, inner, p === part, sun);
        for (const side of [-1, 1]) {
          const half = mesh(
            new T.RingGeometry(inner, r, 96, 1, -pi / 2, pi),
            face,
            p.id,
            group,
          );
          half.rotation.y = side === 1 ? -pi / 4 : -pi * 0.75;
        }
        if (exploded || isolated)
          mesh(
            new T.SphereGeometry(inner, 88, 48, pi * 0.75, pi * 1.5),
            face,
            p.id,
            group,
          );
      }
      anchors[p.id] = new V(
        ...(cut
          ? [(r + inner) * 0.35355, 0, (r + inner) * 0.35355]
          : [0, 0, r]),
      )
        .applyEuler(group.rotation)
        .add(group.position);
    });
    if (intro) {
      // Spread callout endpoints across the exposed meridian.
      for (const [id, r, a] of [
        ["lower", 0.74, 0.77],
        ["outer-core", 0.43, 0.16],
      ]) {
        const d = r * Math.cos(a) * Math.SQRT1_2;
        anchors[id].set(d, r * Math.sin(a), d);
      }
    }
    if (
      c.id === "saturn" &&
      (!isolated || part === c.parts.at(-1)) &&
      !exploded
    ) {
      for (let i = 0; i < 110; i++)
        if (i < 68 || i > 75)
          ring(1.14 + i * 0.006, "#ebd2aa", 0.15 + rand() * 0.7);
      root.scale.setScalar(0.72);
      if (whole) root.rotation.set(0.34, 0, -0.26);
    }
    if (!whole) root.rotation.set(0.1, 0.58, -0.34, "ZXY");
    if (exploded) {
      root.rotation.set(0, 0, 0);
      root.scale.setScalar(sun ? 0.28 : 0.36);
    }
    if (view === "field" || view === "activity") {
      for (let j = 0; j < 12; j++) {
        const a = (j * tau) / 12;
        const path = Array.from({ length: 65 }, (_, i) => {
          const t = (pi * i) / 64;
          if (sun)
            return new V(
              0.22 * Math.cos(t),
              0.98 + 0.32 * Math.sin(t),
              0.1,
            ).applyAxisAngle(new V(0, 0, 1), a);
          const r = 1.7 * Math.sin(t) ** 2;
          return new V(
            r * Math.sin(t) * Math.cos(a),
            r * Math.cos(t),
            r * Math.sin(t) * Math.sin(a),
          );
        });
        curve(path, sun ? "#ff8f44" : "#65d3ff", 0.005);
      }
      if (!sun) root.scale.setScalar(0.73);
      else {
        for (let i = 0; i < 6; i++)
          ball(
            0.048,
            "#994314",
            new V(-0.35 + i * 0.035, 0.36 + noise() * 0.12, 0.9).normalize(),
            "photosphere",
          );
        for (let i = 0; i < 70; i++) {
          const a = rand() * tau;
          curve(
            [1.06, 1.24, 1.31 + rand() * 0.23].map(
              (r) => new V(r * Math.cos(a), r * Math.sin(a), 0),
            ),
            "#ffbb61",
            0.002,
          );
        }
      }
    }
    if (view === "scan") {
      const radial = (r) =>
        new V(r * Math.SQRT1_2, 0, r * Math.SQRT1_2 + 0.012);
      const mark = ball(0.022, "#b1ffff", radial(1));
      curve([radial(0), radial(0.5), radial(sun ? 0.94 : 1)], "#b1ffff", 0.004);
      adjust = (value) => {
        mark.position.copy(radial(sampleDepth(c, value).radius));
        return mark.position;
      };
    }
    if (view === "seismic") {
      // Section plane, drawn slightly above the exposed face.
      const at = (x, y) => new V(x * 0.707, y, x * 0.707 + 0.018);
      const shear = curve(
        [at(0.6, 0.8), at(0.51, 0.32), at(0.522, 0.16)],
        "#70faff",
        0.013,
      );
      const pressure = curve(
        [
          at(0.6, 0.8),
          at(0.37, 0.4),
          at(0.29, 0),
          at(0.37, -0.4),
          at(0.6, -0.8),
        ],
        "#fff",
        0.009,
      );
      const pulse = ball(0.035, "#fff", at(0.6, 0.8));
      const stopped = ball(0.038, "#70faff", at(0.6, 0.8));
      animate = (t) => {
        pressure.geometry.parameters.path.getPointAt(t, pulse.position);
        shear.geometry.parameters.path.getPointAt(
          Math.min(1, t * 1.3),
          stopped.position,
        );
      };
    }
    if (view === "energy") {
      const path = Array.from(
        { length: 60 },
        (_, i) => new V(0.0129 * i, noise() * 0.13, 0.0129 * i + 0.03),
      );
      curve(path, "#773112", 0.008);
      ball(0.034, "#fff", path[[0, 24, 44, 57][step]]);
    }
  }
  if (c.id === "cosmic-web") web();
  else if (c.id === "solar-system") system();
  else if (c.scene)
    adjust = study({
      c,
      part,
      root,
      ball,
      ring,
      curve,
      cloud,
      mesh,
      rand,
      noise,
      anchors,
    });
  else if (c.parts[0].radius) body();
  else galaxy();
  return {
    root,
    hits,
    anchors,
    anchor: intro || view === "field" ? null : anchors[part.id],
    selected: part.id,
    adjust,
    animate,
  };
}
