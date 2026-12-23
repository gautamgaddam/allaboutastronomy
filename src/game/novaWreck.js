import {Vector3, Quaternion, Euler, Group, Mesh, BufferGeometry} from 'three';

// Face centroids select a rigid panel. Never move individual vertices of a face.
export function hullSection(x, z, length) {
  if (Math.abs(x) > length * 0.15) return x < 0 ? 0 : 1;
  return z < -length * 0.12 ? 2 : z > length * 0.14 ? 3 : 4;
}
const jets = [
  [-1.37, 0.4, 0.22],
  [1.17, -0.53, 0.37],
  [0.15, 0.48, -1.16],
  [-0.17, -0.2, 1.43],
  [0.09, -0.5, -0.08],
];
const spin = new Euler();
export function fragmentPose(i, t, length, pos, q) {
  const [x, y, z] = jets[i];
  const age = Math.max(0, t - 0.025 * (i % 3));
  q.setFromEuler(spin.set(age * (i - 1.4) * 3, age * (i % 2 ? 3 : -5), age * (i - 2) * 2.4));
  pos.set(x, y, z).multiplyScalar(length * age * 1.65);
  return Math.min(1, (1 - t) * 2.2);
}

export function splitHull(model) {
  const visual = model.getObjectByName('ship_visual');
  const length = model.userData.size / visual.scale.x;
  const chunks = jets.map(() => new Group());
  for (const mesh of [...visual.children]) {
    mesh.visible = false;
    if (!mesh.name.startsWith('ship_surface_')) continue;
    const source = mesh.geometry,
      p = source.attributes.position;
    const bins = chunks.map(() => []);
    const index = (i) => (source.index ? source.index.getX(i) : i);
    for (let k = 0; k < (source.index?.count ?? p.count); k += 3) {
      const a = index(k),
        b = index(k + 1),
        c = index(k + 2);
      bins[
        hullSection((p.getX(a) + p.getX(b) + p.getX(c)) / 3, (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3, length)
      ].push(a, b, c);
    }
    bins.forEach((ids, i) => {
      if (!ids.length) return;
      // The original mesh and fragments share attributes and disposal lifetime.
      const geo = new BufferGeometry();
      for (const [key, value] of Object.entries(source.attributes)) geo.setAttribute(key, value);
      geo.setIndex(ids);
      chunks[i].add(new Mesh(geo, mesh.material));
    });
  }
  visual.add(...chunks);
  return (t) =>
    chunks.forEach((chunk, i) =>
      chunk.scale.setScalar(fragmentPose(i, t, length, chunk.position, chunk.quaternion)),
    );
}

const local = new Vector3(),
  turn = new Quaternion(),
  rotation = new Quaternion();
export function drawWreck(mesh, fx, t, length, draw) {
  const bins = jets.map(() => []);
  for (const face of mesh.faces) {
    local.set(0, 0, 0);
    for (const id of face.ids) local.add(mesh.vertices[id]);
    local.divideScalar(face.ids.length);
    bins[hullSection(local.x, local.z, length)].push(face);
  }
  bins.forEach((faces, i) => {
    const scale = fragmentPose(i, t, length, local, turn);
    local.applyQuaternion(fx.orientation).add(fx.pos);
    rotation.multiplyQuaternions(fx.orientation, turn);
    draw({...mesh, faces}, local, rotation, new Vector3(scale, scale, scale), 1, true);
  });
}
