import {engineGlow, roadPaint} from './materials.js';
import * as T from 'three';
import {model, engineOffset, v} from './models.js';
import {palette, scenery, skyline, pickupMesh, cargoMesh} from './scenery.js';
import {point, sample, field} from './tracks.js';

// The fallback projects the same mesh vertices and camera to a Canvas2D
// painter. Clip faces at the near plane so the road continues under the nose.
function painter(canvas) {
  const ctx = canvas.getContext('2d');
  const m = new T.Matrix4(),
    proj = new T.Matrix4(),
    frustum = new T.Frustum(),
    tint = new T.Color();
  const colors = new WeakMap();
  return (scene, camera) => {
    camera.updateMatrixWorld();
    scene.updateMatrixWorld();
    proj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(proj);
    const w = canvas.width,
      h = canvas.height,
      scale = (h * camera.projectionMatrix.elements[5]) / 2,
      faces = [];
    ctx.clearRect(0, 0, w, h);
    scene.traverseVisible((obj) => {
      if (!obj.isMesh || !frustum.intersectsObject(obj)) return;
      m.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld);
      // The base plane spans the whole map. Its triangle centers can sort in
      // front of the camera even though the entire circuit is above it.
      const background = obj.geometry.type === 'PlaneGeometry';
      const {position, color} = obj.geometry.attributes,
        idx = obj.geometry.index;
      if (!colors.has(position)) {
        const list = [];
        if (color) for (let j = 0; j < position.count; j += 3) list.push(tint.fromBufferAttribute(color, j).getStyle());
        colors.set(position, list);
      }
      const shades = colors.get(position);
      const vertex = (j) =>
        v()
          .fromBufferAttribute(position, idx ? idx.getX(j) : j)
          .applyMatrix4(m);
      for (let j = 0; j < (idx?.count ?? position.count); j += 3) {
        const a = vertex(j),
          b = vertex(j + 1),
          c = vertex(j + 2);
        const depth = -(a.z + b.z + c.z) / 3;
        if ((!background && depth > 350) || Math.min(a.z, b.z, c.z) > -0.25) continue;
        let pts = [a, b, c];
        if (Math.max(a.z, b.z, c.z) > -0.25) {
          const clipped = [];
          for (let k = 0; k < 3; k++) {
            const u = pts[k],
              q = pts[(k + 1) % 3];
            if (u.z <= -0.25) clipped.push(u);
            if (u.z <= -0.25 !== q.z <= -0.25) clipped.push(u.clone().lerp(q, (-0.25 - u.z) / (q.z - u.z)));
          }
          pts = clipped;
        }
        faces.push({
          pts,
          depth,
          background,
          fill: shades[j / 3] || obj.material.color.getStyle(),
          alpha: obj.material.opacity,
        });
      }
    });
    faces.sort((a, b) => Number(b.background) - Number(a.background) || b.depth - a.depth);
    for (const f of faces) {
      ctx.globalAlpha = f.background ? 1 : f.alpha * Math.min(1, (350 - f.depth) / 90);
      ctx.fillStyle = ctx.strokeStyle = f.fill;
      ctx.beginPath();
      for (const p of f.pts) ctx.lineTo(w / 2 - (p.x * scale) / p.z, h / 2 + (p.y * scale) / p.z);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

function stage(canvas) {
  let gl = null;
  const context = canvas.getContext('webgl2', {alpha: true, antialias: true});
  if (context) gl = new T.WebGLRenderer({canvas, context, alpha: true, antialias: true});
  const draw = gl ? null : painter(canvas);
  const camera = new T.PerspectiveCamera(58, 1, 0.24, 1050),
    scene = new T.Scene();
  const hull = new T.MeshBasicMaterial({vertexColors: true, side: T.DoubleSide});
  function mesh(geometry, material = hull, parent = scene) {
    const item = new T.Mesh(geometry, material);
    parent.add(item);
    return item;
  }
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    const dpr = Math.min(gl ? 1.5 : 1, devicePixelRatio || 1, 1800 / w);
    if (gl) gl.setSize(w * dpr, h * dpr, false);
    else {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  function render(fov) {
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    if (gl) gl.render(scene, camera);
    else draw(scene, camera);
  }
  function dispose() {
    observer.disconnect();
    const resources = new Set([hull]);
    scene.traverse((o) => {
      if (o.isMesh) {
        resources.add(o.geometry);
        resources.add(o.material);
      }
    });
    resources.forEach((r) => r.dispose());
    gl?.dispose();
  }
  return {mesh, camera, scene, render, dispose, compat: !gl};
}
export function preview(canvas, id, reduced) {
  const env = stage(canvas);
  const body = model(id);
  body.computeVertexNormals();
  const vehicle = env.compat
    ? env.mesh(body)
    : env.mesh(
        body,
        new T.MeshPhongMaterial({
          vertexColors: true,
          side: T.DoubleSide,
          shininess: 32,
          specular: 0x586179,
        }),
      );
  if (!env.compat) {
    const key = new T.DirectionalLight(0xffedcd, 2.3);
    key.position.set(-5, 8, -5);
    const rim = new T.DirectionalLight(0x8bcfff, 3.3);
    rim.position.set(3, 3, 4);
    env.scene.add(key, rim, new T.HemisphereLight(0xf1fcff, 0x9388ac, 1.45));
  }
  const pointers = new Map();
  let distance = 1,
    yaw = -0.88,
    frame;
  function adjustZoom(delta) {
    distance = T.MathUtils.clamp(distance + delta, 0.78, 1.38);
  }
  function magnify(event) {
    event.preventDefault();
    adjustZoom(event.deltaY * 0.001);
  }
  function keydown(event) {
    if (event.key === 'ArrowLeft') yaw -= 0.2;
    else if (event.key === 'ArrowRight') yaw += 0.2;
    else if (event.key === '+' || event.key === '=') adjustZoom(-0.08);
    else if (event.key === '-') adjustZoom(0.08);
    else return;
    event.preventDefault();
  }
  canvas.addEventListener('keydown', keydown);
  canvas.addEventListener('wheel', magnify, {passive: false});
  const down = (e) => {
    pointers.set(e.pointerId, e);
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const prior = pointers.get(e.pointerId);
    if (!prior) return;
    if (pointers.size === 1) yaw += (e.clientX - prior.clientX) * 0.013;
    if (pointers.size === 2) {
      const other = [...pointers.values()].find((p) => p.pointerId !== e.pointerId);
      const gap = (p) => Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY);
      adjustZoom((gap(prior) - gap(e)) * 0.003);
    }
    pointers.set(e.pointerId, e);
  };
  const up = (e) => pointers.delete(e.pointerId);
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', up);
  function draw(t) {
    const zoom = distance * Math.max(0.92, 1.72 / env.camera.aspect);
    env.camera.position.set(0, 4.2 * zoom, -11.2 * zoom);
    env.camera.lookAt(0, 0, 0);
    vehicle.rotation.y = yaw + (reduced || pointers.size ? 0 : Math.sin(t * 0.00042) * 0.17);
    vehicle.position.y = reduced ? 0 : Math.sin(t * 0.0019) * 0.12;
    env.render(28);
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    env.dispose();
    canvas.removeEventListener('keydown', keydown);
    canvas.removeEventListener('wheel', magnify);
    canvas.removeEventListener('pointerdown', down);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('lostpointercapture', up);
  };
}

export function raceWorld(canvas, sky, race) {
  const env = stage(canvas),
    {camera, scene, mesh} = env,
    {track} = race;
  const pal = palette(track.id);
  const road = env.compat ? undefined : roadPaint();
  const glow = env.compat ? null : engineGlow();
  skyline(sky, track.id);
  sky.style.objectPosition = [65, 34, 60, 37, 67, 40][track.id] + '% 40%';
  scene.fog = new T.Fog(pal.fog, 160, 760);
  const ground = mesh(new T.PlaneGeometry(5000, 5000), new T.MeshBasicMaterial({color: pal.base}));
  ground.rotation.x = -Math.PI / 2;
  const course = scenery(track).map((g) =>
    mesh(
      g,
      g.attributes.uv
        ? road
        : g.userData.glass
          ? new T.MeshBasicMaterial({
              transparent: true,
              opacity: 0.48,
              vertexColors: true,
              side: T.DoubleSide,
              depthWrite: false,
            })
          : undefined,
    ),
  );
  function marker(geometry, s, x) {
    const obj = mesh(geometry),
      f = sample(track, s);
    obj.position.copy(point(f, x));
    obj.rotation.set(0, -f.yaw, Math.atan(f.bank), 'YXZ');
    return obj;
  }
  const pickups = track.pickups.flatMap((zone) =>
    zone.lanes.map((lane) => ({zone, obj: marker(pickupMesh(lane.item), zone.s, lane.x)})),
  );
  const cargo = track.obstacles.find((o) => o.cargo);
  const lift = marker(cargoMesh(), cargo.s, cargo.x);
  const raised = lift.position.y;
  const livery = [null, '#f93970', '#46ddff', '#874aff', '#f2f063', '#53ff8e', '#ffaf24', '#f7efff'];
  const shadowMat = new T.MeshBasicMaterial({color: '#100b29', transparent: true, opacity: 0.56, depthWrite: false});
  const exhaustMat = new T.MeshBasicMaterial({
    color: '#6deeff',
    transparent: true,
    opacity: 0.69,
    side: T.DoubleSide,
    depthWrite: false,
  });
  const crafts = race.racers.map((r) => {
    const ship = mesh(model(r.craft, livery[r.id] || undefined));
    const shadow = mesh(new T.CircleGeometry(1, 12), shadowMat);
    shadow.scale.set(2.36, 3.95, 1);
    const flames = [-1, 1].map((sign) => {
      const f = mesh(new T.ConeGeometry(0.33, 1, 8), exhaustMat, ship);
      if (glow) {
        const flare = new T.Sprite(glow);
        flare.position.set(sign * engineOffset(r.craft), 0, 3.44);
        ship.add(flare);
        f.userData.flare = flare;
      }
      f.rotation.x = Math.PI / 2;
      f.position.set(sign * engineOffset(r.craft), 0, 3.4);
      return f;
    });
    return {ship, shadow, flames};
  });
  const sparks = new T.MeshBasicMaterial({color: '#ffc443'});
  const spray = new T.MeshBasicMaterial({color: '#cffbff'});
  const dust = new T.MeshBasicMaterial({color: '#ffbc7a'});
  const particles = Array.from({length: 28}, () => mesh(new T.BoxGeometry(0.082, 0.08, 0.6), dust));
  let boostZoom = 0,
    previousTick = race.tick;
  function render(cockpit, reduced) {
    const p = race.racers[0],
      a = sample(track, p.s, p.express);
    for (const {zone, obj} of pickups) obj.visible = p.spent[zone.index] !== p.lap;
    lift.position.y = raised + (p.lap === cargo.lap ? 0 : 13);
    for (const r of race.racers) {
      const {ship, shadow, flames} = crafts[r.id];
      const localGap = r.s - p.s;
      const obstructsView = r.id && localGap < -5 && localGap > -23 && Math.abs(r.x - p.x) < 4;
      shadow.visible = ship.visible = (!r.id || !r.finish) && !(cockpit && !r.id) && !obstructsView;
      if (!ship.visible) continue;
      const f = sample(track, r.s, r.express);
      const ahead = sample(track, r.s + 4, r.express);
      shadow.position.copy(point(f, r.x, 0.11));
      const pitch = Math.atan2(ahead.y - f.y, 4);
      shadow.rotation.set(pitch - Math.PI / 2, -f.yaw, 0, 'YXZ');
      shadow.rotateY(-Math.atan(f.bank));
      ship.position.copy(point(f, r.x));
      ship.position.y = r.y;
      ship.rotation.set(
        r.air ? Math.atan2(r.vy, r.v) : pitch,
        -f.yaw - r.steer * (r.drift ? 0.41 : 0.15),
        Math.atan(f.bank) + r.roll,
        'YXZ',
      );
      for (const f of flames) {
        f.scale.y = (r.boost ? 4.1 : 0.32 + r.v * 0.01) * (1 + 0.12 * Math.sin(race.tick * 2));
        f.position.z = 3.31 + f.scale.y / 2;
        f.userData.flare?.scale.setScalar(1.8 + 0.62 * f.scale.y);
      }
    }
    const water = field(track, p.s) === 'water';
    particles.forEach((o, i) => {
      o.visible = !reduced && !cockpit && p.v > 10 && (water || p.hit || p.drift || track.theme === 1);
      if (!o.visible) return;
      const t = ((i * 17 + race.tick * 2) % 29) / 29;
      o.material = p.hit || p.drift ? sparks : water ? spray : dust;
      o.position.copy(point(a, p.x + (i % 2 ? 1 : -1) * (1.7 + t * (1 + (i % 3))), 0.4 + t * (i % 5) * 0.58));
      o.position.x -= Math.sin(a.yaw) * (3 + t * 8);
      o.position.z += Math.cos(a.yaw) * (3 + t * 8);
      o.rotation.y = -a.yaw;
    });
    const facing = v(Math.sin(a.yaw), 0, -Math.cos(a.yaw));
    const behind = cockpit ? -0.75 : camera.aspect < 0.85 ? 18 : 14.4;
    camera.position.copy(point(a, p.x)).addScaledVector(facing, -behind);
    camera.position.y = p.y + (cockpit ? 1.03 : 4.55);
    if (!reduced && p.hit) camera.position.y += Math.sin(race.tick * 3) * p.hit * 0.008;
    const look = sample(track, p.s + 31, p.express);
    const target = point(look, p.x * 0.87, cockpit ? 1.64 : camera.aspect < 0.85 ? -3 : -0.3);
    target.y += Math.max(0, p.y - a.y - a.bank * p.x - 2) * 0.6;
    camera.lookAt(target);
    camera.rotateZ(Math.atan(a.bank) * 0.62 + (reduced ? 0 : p.roll * 0.2));
    for (const m of course) {
      const b = m.geometry.boundingSphere;
      m.visible = b.center.distanceTo(camera.position) < b.radius + (env.compat ? 350 : 755);
    }
    boostZoom += ((p.boost ? 4 : 0) - boostZoom) * (1 - Math.exp(-(race.tick - previousTick) * 0.17));
    previousTick = race.tick;
    env.render((camera.aspect < 0.85 ? 74 : 60) + (reduced ? 0 : p.v * 0.04 + boostZoom));
  }
  return {
    render,
    compat: env.compat,
    dispose() {
      env.dispose();
      road?.map.dispose();
      glow?.map.dispose();
      glow?.dispose();
      sparks.dispose();
      spray.dispose();
      dust.dispose();
    },
  };
}
