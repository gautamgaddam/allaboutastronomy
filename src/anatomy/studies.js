import * as T from "three";
import bright from "./bright.json" with { type: "json" };
const V = T.Vector3,
  tau = 2 * Math.PI;
export function study({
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
}) {
  const key = part.id,
    anchor = (anchors[key] = new V());
  const light = new T.DirectionalLight(0xffeee2, 3);
  light.position.set(-3, 4, 3);
  root.add(light, new T.AmbientLight(0xffffff, 0.55));
  function swarm(n, size, opacity, sample) {
    const dust = cloud(size, opacity);
    for (let i = 0; i < n; i++) dust.add(...sample(i));
    dust.finish();
  }
  function polar(a, r, y = 0) {
    return new V(Math.cos(a) * r, y, Math.sin(a) * r);
  }
  function sphere(r) {
    const z = rand() * 2 - 1;
    return polar(tau * rand(), r * Math.sqrt(1 - z * z), r * z);
  }
  function fire(r, color) {
    ball(r, color, new V());
    swarm(5000, 10, 0.45, () => [
      sphere(r * (1 + rand() * 0.08)),
      rand() < 0.5 ? color : "#fff1a2",
    ]);
  }
  function sky(ra, dec) {
    const b = (dec * tau) / 360;
    return polar((-ra * tau) / 360, 1.17 * Math.cos(b), 1.17 * Math.sin(b));
  }
  if (c.id === "north" || c.id === "south") {
    const sign = c.id === "north" ? 1 : -1;
    root.rotation.x = sign * 0.98;
    ring(1.17, "#aeedff", 0.75);
    for (let i = 0; i < 12; i++)
      curve(
        Array.from({ length: 20 }, (_, j) => sky(i * 30, (sign * 90 * j) / 19)),
        "#294363",
        0.002,
      );
    for (const [ra, dec, mag] of bright)
      if (dec * sign > 0)
        ball(0.007 * (4 - mag * 0.7), "#d3e7ff", sky(ra, dec));
    for (const p of c.parts) {
      anchors[p.id] = sky(p.ra, p.dec);
      ball(0.042, p === part ? "#ffd184" : "#79cedc", anchors[p.id], p.id);
    }
    return;
  }
  if (c.id === "motion") {
    if (key === "expansion") {
      const groups = [];
      for (let i = 0; i < 48; i++) {
        const centre = i === 0 ? new V() : sphere(0.16 + 0.49 * rand());
        const group = new T.Group();
        root.add(group);
        groups.push({ centre, group });
        for (let j = 0; j < 2; j++) {
          ball(
            j ? 0.014 : 0.026,
            i ? "#8acbff" : "#ffbb64",
            new V(j * 0.046, j * 0.018, 0),
            null,
            1,
            group,
          );
        }
      }
      return (value) => {
        for (const { centre, group } of groups)
          group.position.copy(centre).multiplyScalar(1 + value / 100);
        return anchor;
      };
    }
    const drift = key === "cmb",
      gal = key === "galactic";
    root.rotation.x = drift ? 0.18 : 0.89;
    if (drift) {
      // Galactic longitude zero along X, north along Y, positive longitude toward -Z.
      const axis = sky(264.021, 48.253).normalize();
      swarm(9000, 6, 0.5, () => {
        const p = sphere(1.18);
        return [p, p.dot(axis) > 0 ? "#ff7550" : "#56b2ff"];
      });
      curve(
        [
          axis.clone().multiplyScalar(-1.16),
          new V(),
          axis.clone().multiplyScalar(1.16),
        ],
        "#ffcd8a",
        0.007,
      );
      const marker = ball(0.066, "#ffe0a0", anchor);
      return (v) => {
        anchor.copy(axis).multiplyScalar(v / 100);
        marker.position.copy(anchor);
        return anchor;
      };
    }
    ring(0.85, "#b5ecff", 1);
    if (gal) {
      swarm(28000, 8, 0.65, (i) => {
        const r = 0.03 + rand() * 1.22;
        return [
          polar(
            ((i % 4) * tau) / 4 + r * 4 + noise() * 0.38,
            r + noise() * 0.054,
            noise() * 0.065,
          ),
          r < 0.3 ? "#ffac72" : "#91c2ff",
        ];
      });
    } else fire(0.18, "#ff9e35");
    const marker = ball(0.06, gal ? "#ffd261" : "#75daff", anchor);
    return (v) => {
      anchor.copy(polar((-tau * v) / 100, 0.85));
      marker.position.copy(anchor);
      return anchor;
    };
  }
  if (c.id === "stars") {
    curve([new V(-1, 1, 0), new V(-1, 0, 0), new V(-1, -1, 0)], "#94acc8");
    curve([new V(-1, -1, 0), new V(0, -1, 0), new V(1, -1, 0)], "#94acc8");
    for (const p of c.parts) {
      const k = p.id,
        main = k === "main",
        giant = k === "giant";
      const pos = (anchors[k] = new V(
        main ? 0 : giant ? 0.63 : -0.55,
        main ? 0 : giant ? 0.61 : -0.6,
        0,
      ));
      swarm(main ? 440 : 110, 9, 0.72, () => {
        const x = main ? noise() * 0.79 : pos.x + noise() * 0.23;
        return [
          new V(x, main ? -x + noise() * 0.16 : pos.y + noise() * 0.16, 0),
          x < -0.2 ? "#89c8ff" : x > 0.3 ? "#ff7631" : "#ffe9ba",
        ];
      });
      ball(
        p === part ? 0.068 : 0.033,
        p === part ? "#fff" : "#eec69b",
        pos,
        p.id,
      );
    }
    return;
  }
  if (key === "rock" || key === "comet") {
    const geo = new T.IcosahedronGeometry(key === "rock" ? 0.83 : 0.26, 5),
      pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const p = new V().fromBufferAttribute(pos, i);
      p.multiplyScalar(
        1 +
          0.11 * Math.cos(p.x * 8) * Math.sin(p.y * 6) +
          0.035 * Math.cos(p.z * 54 + p.x * 35),
      );
      pos.setXYZ(i, p.x, p.y * 0.78, p.z);
    }
    geo.computeVertexNormals();
    mesh(
      geo,
      new T.MeshStandardMaterial({ color: "#988279", flatShading: true }),
    ).position.copy(anchor.set(key === "rock" ? 0 : -0.78, 0, 0));
    if (key === "comet")
      swarm(12500, 11, 0.46, (i) => {
        const t = rand(),
          dust = i % 3 !== 0;
        return [
          new V(
            -0.78 + 1.83 * t,
            noise() * (0.1 + (dust ? 0.42 : 0.04) * t) +
              (dust ? -0.65 * t * t : 0.45 * t),
            noise() * 0.18,
          ),
          dust ? "#ffce8f" : "#58bfff",
        ];
      });
  } else if (key === "meteor") {
    ball(2, "#0c467a", new V(0, -2.46, 0));
    ball(2.06, "#60caff", new V(0, -2.46, 0), null, 0.2);
    ball(0.038, "#fff", anchor.set(0.58, -0.28, 0));
    swarm(2200, 8, 0.74, () => {
      const t = rand();
      return [
        new V(
          0.58 - 1.55 * t,
          -0.28 + 1.14 * t + noise() * 0.12 * t,
          noise() * 0.07 * t,
        ),
        "#ffb066",
      ];
    });
  } else if (key === "pulse") {
    fire(0.29, "#8ddcff");
    for (const s of [-1, 1]) {
      const beam = mesh(
        new T.ConeGeometry(0.2, 1, 56),
        new T.MeshBasicMaterial({
          color: "#66e8ff",
          transparent: true,
          opacity: 0.49,
        }),
      );
      beam.rotation.z = s === 1 ? Math.PI : 0;
      beam.position.y = s * 0.68;
    }
    for (let i = 0; i < 10; i++)
      curve(
        Array.from({ length: 48 }, (_, j) => {
          const a = (tau * j) / 47;
          return polar(
            (i * tau) / 10,
            0.52 * (1 - Math.cos(a)),
            0.65 * Math.sin(a),
          );
        }),
        "#3872ab",
      );
    root.rotation.z = 0.52;
  } else if (key === "hole") {
    ball(0.39, "#010208", new V());
    swarm(32000, 10, 0.8, () => {
      const r = 0.43 + rand() ** 2 * 0.81;
      return [
        polar(rand() * tau, r, noise() * 0.057),
        r < 0.55 ? "#fff9cb" : "#fa6523",
      ];
    });
    root.rotation.x = 0.4;
    root.rotation.z = 0.28;
    anchor.set(0.55, 0, 0.23);
  } else if (["main", "dwarf", "giant"].includes(key)) {
    fire(
      key === "dwarf" ? 0.17 : key === "main" ? 0.62 : 0.99,
      key === "dwarf" ? "#d8f6ff" : key === "main" ? "#ffb933" : "#f04412",
    );
  } else if (key === "onion") {
    const colors = [
      "#fffedd",
      "#fff690",
      "#ffc05c",
      "#fc8460",
      "#c34353",
      "#813860",
      "#552956",
    ];
    colors.forEach((color, i) => {
      const m = mesh(
        new T.SphereGeometry(
          0.16 + i * 0.14,
          92,
          64,
          Math.PI * 0.75,
          Math.PI * 1.5,
        ),
        new T.MeshStandardMaterial({ color, side: T.DoubleSide }),
      );
      for (const s of [-1, 1]) {
        const face = mesh(
          new T.RingGeometry(
            i ? 0.02 + i * 0.14 : 0,
            0.16 + i * 0.14,
            90,
            1,
            -Math.PI / 2,
            Math.PI,
          ),
          new T.MeshBasicMaterial({ color }),
        );
        face.rotation.y = s === 1 ? -Math.PI / 4 : -Math.PI * 0.75;
      }
    });
    root.rotation.z = -0.35;
  } else {
    const cluster = key === "cluster",
      shell = key === "shell",
      gas = key === "cloud";
    swarm(18000, cluster ? 5 : 12, 0.58, (i) => {
      const q = rand(),
        r = cluster ? q * q * 1.16 : gas ? q : 0.77 + noise() * 0.23;
      const p = sphere(r);
      if (!cluster) p.y += Math.sin(p.x * 9) * 0.13 + Math.cos(p.z * 14) * 0.06;
      if (shell) p.y *= 0.7;
      return [
        p,
        cluster
          ? i % 4
            ? "#ffe6ae"
            : "#b9deff"
          : p.y > 0
            ? "#f45163"
            : "#659dff",
      ];
    });
    if (!cluster) fire(0.045, "#fff");
  }
}
