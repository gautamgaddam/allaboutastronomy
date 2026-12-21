import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/*
 * NOVA FRONTIER — original procedural hard-surface spacecraft.
 * All lengths are game units, Y is up and local -Z points toward the nose.
 * Meshes and materials are independent per ship instance. Static details are
 * merged into a few draw calls; emissive exhaust cores/sockets remain separate.
 */
const spec = (id, name, role, faction, color, engineColor, size, hull, shield, speed, turn, acceleration, damage, description, playable = true) => ({
  id, name, role, class: role, faction, color, engineColor, size, length: size,
  hull, shield, shields: shield, maxHull: hull, maxShield: shield,
  speed, maxSpeed: speed, turn, acceleration, thrust: acceleration, mass: size * 2,
  damage, range: id === 'eclipse' ? 700 : id === 'executioner' ? 550 : 350,
  boost: id === 'spectre' || id === 'wraith' ? 1.9 : 1.55,
  cost: id === 'spectre' ? 0 : Math.round(size * 25),
  description, playable
});

export const SHIP_CATALOG = [
  spec('spectre', 'V-01 Spectre', 'Light interceptor', 'Aurora Vanguard', '#ff6228', '#ffbe51', 12, 100, 90, 178, 2.25, 54, 19, 'Fast, precise interceptor with swept flight surfaces, twin engines and agile handling.'),
  spec('titan', 'V-07 Titan', 'Heavy gunship', 'Aurora Vanguard', '#f3aa62', '#ffb66c', 13, 180, 135, 125, 1.35, 38, 33, 'Heavily armored strike craft with three thrusters and reinforced side batteries.'),
  spec('horizon', 'V-12 Horizon', 'Survey spacecraft', 'Aurora Vanguard', '#83e2c2', '#75f5db', 14, 120, 150, 146, 1.6, 42, 15, 'Long-range exploration craft equipped with sensor arrays, cargo pods and redundant propulsion.'),
  spec('leviathan', 'V-90 Leviathan', 'Fleet carrier', 'Aurora Vanguard', '#9bc9fd', '#8dccff', 90, 1700, 1150, 75, .45, 16, 56, 'Massive carrier with launch bays, defensive emplacements and an illuminated docking spine.'),
  spec('wraith', 'D-03 Wraith', 'Pursuit fighter', 'Obsidian Dominion', '#ff646e', '#ff4659', 11.5, 80, 70, 186, 2.35, 59, 17, 'Dark, forked-wing pursuit fighter built for close-range raids.'),
  spec('ravager', 'D-09 Ravager', 'Siege bomber', 'Obsidian Dominion', '#f38163', '#ff7245', 15, 170, 90, 109, 1.15, 31, 38, 'Large armored bomber with a segmented hull, twin assault pods and heavy ordnance.'),
  spec('executioner', 'D-40 Executioner', 'Battle cruiser', 'Obsidian Dominion', '#e66e78', '#ff4158', 68, 1050, 750, 83, .58, 21, 48, 'Towering siege cruiser with stepped armor, side batteries and a dorsal command blade.'),
  spec('eclipse', 'D-99 Eclipse', 'Command dreadnought', 'Obsidian Dominion', '#ff596d', '#ff3b60', 116, 2500, 1600, 60, .36, 14, 80, 'A monumental flagship with a divided prow, protected reactor and layered defensive armor.')
];
export const getShipSpec = (id) => SHIP_CATALOG.find((s) => s.id === id) || SHIP_CATALOG[0];

const mat = (color, metalness = .65, roughness = .34, extra = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
const emissive = (color, intensity = 1.9) => mat(color, .04, .28, { emissive: color, emissiveIntensity: intensity });
const deg = a => a * Math.PI / 180;

// Original deterministic ceramic panel atlas. Shared immutable GPU maps keep fleet
// materials inexpensive while adding surface scale in close hangar inspection.
let surfaceMaps;
function getSurfaceMaps() {
  if(surfaceMaps)return surfaceMaps;
  const n=512, color=new Uint8Array(n*n*4), rough=new Uint8Array(n*n*4), height=new Uint8Array(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=(y*n+x)*4, row=Math.floor(y/64), offset=row%2*32, xx=(x+offset)%128;
    const seam=xx<2||y%64<2, rivet=(xx===8||xx===119)&&(y%64===8||y%64===55);
    const noise=((x*73+y*131+x*y*17)%31)/31;
    const panel=(Math.floor((x+offset)/128)*13+row*7)%19;
    const v=seam?117:rivet?177:229+panel+noise*6;
    color[i]=color[i+1]=color[i+2]=v;color[i+3]=255;
    rough[i]=rough[i+1]=rough[i+2]=seam?210:150+noise*35;rough[i+3]=255;
    height[i]=height[i+1]=height[i+2]=seam?80:rivet?155:128+noise*3;height[i+3]=255;
  }
  const make=data=>{const t=new THREE.DataTexture(data,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;t.userData.sharedShipTexture=true;return t};
  surfaceMaps={map:make(color),roughnessMap:make(rough),bumpMap:make(height)};
  surfaceMaps.map.colorSpace=THREE.SRGBColorSpace;
  return surfaceMaps;
}
function plated(color, metalness=.32, roughness=.48){return mat(color,metalness,roughness,{...getSurfaceMaps(),bumpScale:.036,envMapIntensity:1.65})}

function palette(s,paint) {
  const enemy = s.faction === 'Obsidian Dominion';
  return {
    hull: plated(paint?.body || (enemy ? '#534257' : '#eddfbe'), .38, .53),
    armor: plated(paint?.trim || (enemy ? '#826071' : '#fff6dc'), .26, .45),
    mid: plated(enemy ? '#35293b' : '#934032', .5, .5),
    dark: mat(enemy ? '#0c1017' : '#1c2c38', .65, .46),
    steel: mat(enemy ? '#737b86' : '#8fabb6', .9, .31),
    accent: mat(paint?.trim||s.color, .45, .35),
    muted: mat(enemy ? '#962440' : '#b64624', .6, .44),
    glass: new THREE.MeshPhysicalMaterial({color:enemy?'#5d2738':'#153946',metalness:.35,roughness:.08,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:2.2,emissive:enemy?'#41101b':'#0a2635',emissiveIntensity:.16}),
    light: emissive(paint?.jet||s.engineColor, .65),
    signal: emissive(enemy ? '#ffc3a0' : '#fff5d3', .95),
    navGreen: emissive('#47f9c0', 1.5),
    navRed: emissive('#ff3954', 1.5)
  };
}

const transform = new THREE.Matrix4(), pos = new THREE.Vector3(), scale = new THREE.Vector3(), quat = new THREE.Quaternion(), euler = new THREE.Euler();
function ensureAttributes(geometry) {
  if (!geometry.attributes.normal) geometry.computeVertexNormals();
  if (!geometry.attributes.uv) {
    const p=geometry.attributes.position,n=geometry.attributes.normal,uv=new Float32Array(p.count*2);
    for(let i=0;i<p.count;i++){
      const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));
      uv[i*2]=(ax>ay&&ax>az?p.getZ(i):p.getX(i))*.32;
      uv[i*2+1]=(ay>az&&ay>ax?p.getZ(i):p.getY(i))*.32;
    }
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  }
  if (geometry.index) {
    const result = geometry.toNonIndexed();
    geometry.dispose();
    return result;
  }
  return geometry;
}

class Builder {
  constructor(group, palette) { this.group = group; this.m = palette; this.batches = new Map(); this.glows = []; this.sockets = []; }
  static(geom, material, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    let g = ensureAttributes(geom);
    transform.compose(pos.set(...p), quat.setFromEuler(euler.set(...r)), scale.set(...s));
    g.applyMatrix4(transform);
    if (!this.batches.has(material)) this.batches.set(material, []);
    this.batches.get(material).push(g);
  }
  box(material, size, p, r = [0, 0, 0]) { this.static(Math.min(...size)>.14&&Math.max(...size)>.65?new RoundedBoxGeometry(...size,1,Math.min(.045,Math.min(...size)*.18)):new THREE.BoxGeometry(...size), material, p, r); }
  sphere(material, p, s, seg = 18) { this.static(new THREE.SphereGeometry(1, seg, Math.max(8, seg / 2)), material, p, [0, 0, 0], s); }
  cyl(material, top, bottom, len, p, r = [Math.PI / 2, 0, 0], segments = 14) {
    this.static(new THREE.CylinderGeometry(top, bottom, len, segments), material, p, r);
  }
  torus(material, radius, tube, p, r = [0, 0, 0], radial = 8, tubular = 28) {
    this.static(new THREE.TorusGeometry(radius, tube, radial, tubular), material, p, r);
  }
  plate(material, points, y = 0, depth = .15, bevel = .06) {
    const shape = new THREE.Shape();
    points.forEach(([x, z], i) => i ? shape.lineTo(x, -z) : shape.moveTo(x, -z));
    shape.closePath();
    this.static(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, steps: 1, curveSegments: 1 }), material, [0, y, 0], [-Math.PI / 2, 0, 0]);
  }
  fin(material, side, x, z, height, length, cant=.25) {
    const shape=new THREE.Shape();shape.moveTo(0,0);shape.lineTo(.13,height*.82);shape.lineTo(length*.42,height);shape.lineTo(length,0);shape.closePath();
    this.static(new THREE.ExtrudeGeometry(shape,{depth:.11,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,steps:1}),material,[x,.44,z],[0,Math.PI/2,side*cant]);
  }
  // Chamfered octagonal hull cross-sections [z, halfWidth, heightTop, heightBottom, centerX, centerY].
  hull(rings, materials) {
    const ringVerts = ([z, w, t, b, cx = 0, cy = 0]) => [
      [-.57*w,t,z],[.57*w,t,z],[w,.38*t,z],[w,-.38*b,z],
      [.57*w,-b,z],[-.57*w,-b,z],[-w,-.38*b,z],[-w,.38*t,z]
    ].map(v => [v[0] + cx, v[1] + cy, v[2]]);
    const verts = rings.map(ringVerts);
    const materialVerts = new Map();
    const tri = (material, a, b, c) => {
      if (!materialVerts.has(material)) materialVerts.set(material, []);
      materialVerts.get(material).push(...a, ...b, ...c);
    };
    for (let i = 0; i < verts.length - 1; i++) for (let j = 0; j < 8; j++) {
      const k = (j + 1) % 8, a = verts[i][j], b = verts[i][k], c = verts[i+1][j], d = verts[i+1][k];
      const m = materials[j] || materials[0];
      tri(m, a, d, b); tri(m, a, c, d);
    }
    const front=verts[0], tail=verts[verts.length-1];
    const endMat=materials[8] || materials[0];
    for(let i=1;i<7;i++){tri(endMat,front[0],front[i],front[i+1]);tri(endMat,tail[0],tail[i+1],tail[i]);}
    for (const [material, p] of materialVerts) {
      const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      geometry.computeVertexNormals(); this.static(geometry, material);
    }
  }
  socket(name, xyz, engine = false) {
    const socket = new THREE.Object3D(); socket.name = name; socket.position.set(...xyz); socket.userData.engineSocket = engine;
    this.group.add(socket); if (engine) this.sockets.push(socket); return socket;
  }
  glow(name, geometry, p, r = [0, 0, 0], color = null, intensity = 2.7) {
    const g = new THREE.Mesh(geometry, emissive(color || this.m.light.color, intensity));
    g.name = name; g.position.set(...p); g.rotation.set(...r); g.userData.engine = true;
    this.group.add(g); this.glows.push(g); return g;
  }
  finish() {
    for (const [material, geos] of this.batches) {
      const geometry = mergeGeometries(geos, false);
      if (!geometry) throw new Error('Unable to combine spacecraft geometry');
      const mesh = new THREE.Mesh(geometry, material); mesh.name = 'ship_surface_' + this.group.children.length;
      mesh.castShadow = true; mesh.receiveShadow = true;
      this.group.add(mesh);
      geos.forEach(g => g.dispose());
    }
    this.batches.clear();
  }
}
const hullMaterials = m => [m.armor,m.hull,m.hull,m.mid,m.dark,m.mid,m.hull,m.hull,m.dark];
const darkMaterials = m => [m.mid,m.dark,m.dark,m.dark,m.dark,m.dark,m.dark,m.dark,m.steel];
const cockpitMaterials = m => [m.glass,m.glass,m.dark,m.dark,m.dark,m.dark,m.dark,m.glass,m.dark];

function engine(b, x, y, rear, radius, length, name, rectangular = false) {
  const m = b.m, z = rear - length * .52;
  if (rectangular) {
    b.hull([[rear-length,radius*.72,radius*.66,radius*.66,x,y],[rear-length*.8,radius,radius*.91,radius*.91,x,y],[rear-.18,radius,radius*.9,radius*.9,x,y]],darkMaterials(m));
    b.hull([[rear-length*.82,radius*.94,radius*.88,radius*.9,x,y],[rear-length*.55,radius*1.07,radius,radius,x,y]], [m.hull,m.steel,m.mid,m.dark,m.dark,m.dark,m.mid,m.steel,m.dark]);
  } else {
    b.cyl(m.dark, radius*.95, radius*.7, length*.92, [x,y,z], [Math.PI/2,0,0], 14);
    b.cyl(m.hull, radius*1.04, radius*.9, length*.42, [x,y,rear-length*.55], [Math.PI/2,0,0], 14);
  }
  b.cyl(m.steel, radius*.95, radius*1.08, .24, [x,y,rear-.2], [Math.PI/2,0,0], 16);
  b.torus(m.dark, radius*.78, radius*.15, [x,y,rear+.01]);
  b.torus(m.steel, radius*.88, radius*.05, [x,y,rear+.095]);
  b.torus(m.light, radius*.67, radius*.041, [x,y,rear+.10], [0,0,0], 6,24);
  b.cyl(m.dark, radius*.69, radius*.68, .11, [x,y,rear+.055], [Math.PI/2,0,0], 16);
  b.glow('engine_core_'+name, new THREE.CylinderGeometry(radius*.48, radius*.43, .075, 20), [x,y,rear+.118],[Math.PI/2,0,0],null,.82);
  b.glow('engine_hot_'+name, new THREE.CylinderGeometry(radius*.19, radius*.17,.052,12), [x,y,rear+.165],[Math.PI/2,0,0],null,1.0);
  b.socket('engine_main_'+name,[x,y,rear+.20],true);
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    b.box(j%3===0?m.steel:m.mid,[radius*.12,radius*.21,length*.23],[x+Math.cos(a)*radius*.96,y+Math.sin(a)*radius*.96,rear-.08],[0,0,a-Math.PI/2]);
  }

  for(let k=0;k<8;k++){
    const a=k*Math.PI/4;
    b.box(m.mid,[radius*.13,radius*.29,length*.30],[x+Math.cos(a)*radius*.88,y+Math.sin(a)*radius*.88,rear-length*.33],[0,0,a+Math.PI/2]);
  }
}
function vent(b, x, y, z, width, count, side=1) {
  const m=b.m;
  b.box(m.dark,[width,.036,.19*count+.14],[x,y,z]);
  for(let i=0;i<count;i++)b.box(m.steel,[width*.84,.04,.045],[x,y+.026,z+(i-(count-1)/2)*.19],[0,side*.08,.02]);
}
function gun(b,x,y,z,r=.16,label='L'){
  const m=b.m;
  b.cyl(m.dark,r*1.35,r*1.35,1.04,[x,y,z+.55],[Math.PI/2,0,0],10);
  b.cyl(m.steel,r*.66,r*.88,1.1,[x,y,z-.15],[Math.PI/2,0,0],10);
  b.cyl(m.mid,r*1.1,r*1.1,.22,[x,y,z-.75],[Math.PI/2,0,0],10);
  b.torus(m.dark,r*.65,r*.17,[x,y,z-.875]);
  b.socket('weapon_'+label,[x,y,z-.90]);
}
function antenna(b,x,y,z,h){
  const m=b.m;
  b.cyl(m.dark,.095,.16,h,[x,y+h*.5,z],[0,0,0],8);
  b.sphere(m.signal,[x,y+h,z],[.11,.09,.11],8);
}
function stripe(b, points, y, depth=.028) { b.plate(b.m.accent,points,y,depth,.012); }
// Fine recessed seam strips and fasteners. Every detail remains geometry,
// so lighting and occlusion are coherent during real 3D camera movement.
function seam(b, a, c, y, width=.031, material=b.m.mid) {
  const dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz);
  if(l<.005)return;
  const px=-dz/l*width*.5,pz=dx/l*width*.5;
  b.plate(material,[[a[0]+px,a[1]+pz],[c[0]+px,c[1]+pz],[c[0]-px,c[1]-pz],[a[0]-px,a[1]-pz]],y,.012,0);
}
function bolts(b, x, y, z, n, spacing=.29, r=.045) {
  for (let j=0;j<n;j++) b.cyl(b.m.steel,r*.75,r,.030,[x,y,z+j*spacing],[0,0,0],6);
}
function panel(b,x,y,z,w,l,rotation=0) {
  const m=b.m;
  b.box(m.dark,[w,.028,l],[x,y,z],[0,rotation,0]);
  b.box(m.hull,[w*.81,.026,l*.84],[x,y+.022,z],[0,rotation,0]);
}


function spectre(b) {
  const m=b.m;
  b.hull([[-5.98,.12,.08,.09],[-4.85,.48,.22,.23],[-2.68,.84,.48,.4],[-.70,1.25,.81,.58],[2.78,1.38,.76,.66],[4.46,.96,.45,.49],[5.15,.61,.22,.31]],hullMaterials(m));
  b.hull([[-4,.17,.06,.07,0,.29],[-2.5,.62,.19,.1,0,.47],[-.9,.91,.43,.13,0,.71],[.65,.9,.40,.13,0,.78],[1.4,.54,.13,.1,0,.75]], cockpitMaterials(m));
  b.box(m.steel,[.06,.065,1.53],[0,1.17,-.31]);
  b.box(m.accent,[.20,.045,.96],[0,.33,-3.56]);
  b.box(m.dark,[.79,.25,1.55],[0,.71,2.88]);
  b.box(m.accent,[.39,.08,1.23],[0,.86,2.87]);
  vent(b,0,.91,3.05,.52,5);
  for(const s of [-1,1]){
    const label=s<0?'L':'R';
    const a=(x,z)=>[s*x,z];
    b.plate(m.dark,[a(.84,-2.2),a(3.12,-.75),a(5.06,2.69),a(4.29,4.7),a(1.06,3.18)],-.16,.23,.14);
    b.plate(m.hull,[a(.92,-2.03),a(2.95,-.65),a(4.95,2.70),a(4.20,4.33),a(1.12,3.13)],.11,.15,.09);
    b.plate(m.armor,[a(1.28,-1.46),a(2.85,-.27),a(4.11,2.04),a(3.5,2.16),a(1.26,.66)],.31,.095,.035);
    b.plate(m.mid,[a(3.5,.67),a(4.80,2.70),a(4.26,4.05),a(3.6,2.75)],.31,.065,.035);
    stripe(b,[a(3.14,.17),a(3.36,.40),a(4.60,2.72),a(4.39,2.85)],.40);
    stripe(b,[a(1.42,1.95),a(2.34,2.44),a(2.43,2.74),a(1.48,2.48)],.41);
    seam(b,a(1.43,-.70),a(2.28,-.10),.46,.026);
    seam(b,a(1.36,.45),a(2.5,.99),.45,.031);
    seam(b,a(2.97,.06),a(3.54,1.16),.46,.026);
    seam(b,a(3.99,2.45),a(3.60,3.46),.42,.031);
    seam(b,a(2.79,2.96),a(3.57,3.61),.355,.032,m.dark);
    panel(b,s*3.40,.43,1.58,.28,.48,s*.37);
    bolts(b,s*1.48,.31,1.14,4,.24,.034);
    b.hull([[-.39,.30,.35,.25,s*2.10,0],[.36,.64,.56,.50,s*2.10,0],[2.82,.74,.60,.54,s*2.10,0],[4.03,.56,.40,.39,s*2.10,0]],hullMaterials(m));
    engine(b,s*2.10,-.03,5.03,.64,2.2,label);
    gun(b,s*3.64,.18,.43,.135,label);
    vent(b,s*2.10,.67,1.86,.49,5,s);
    b.plate(m.dark,[a(.55,1.18),a(.78,1.3),a(.78,2.81),a(.55,2.68)],.89,.04,.026);
    b.box(m.hull,[.14,.64,.79],[s*4.55,.51,3.15],[0,s*.28,s*.30]);
    b.box(m.accent,[.12,.16,.54],[s*4.57,.79,3.18],[0,s*.28,s*.30]);
    b.sphere(s<0?m.navRed:m.navGreen,[s*4.91,.28,2.68],[.075,.075,.075],8);
    b.box(m.signal,[.065,.04,.45],[s*1.12,.74,.75]);
  }
  for(const side of [-1,1]){
    b.fin(m.hull,side,side*2.42,2.15,1.38,2.1,.36);
    b.fin(m.accent,side,side*2.44,2.27,1.20,.31,.36);
    b.box(m.dark,[.075,.075,1.34],[side*.72,1.12,-.25],[0,side*.12,side*.22]);
    b.box(m.signal,[.14,.06,.09],[side*.51,.27,-3.1]);
  }
  b.socket('camera_cockpit',[0,1.15,-1.2]);
  b.socket('camera_chase',[0,5.2,15]);
  b.socket('dock_port',[0,-.6,2]);
}

function titan(b) {
  const m=b.m;
  b.hull([[-5.7,.45,.27,.22],[-4.92,1.24,.55,.43],[-2.9,1.66,.66,.72],[.1,1.89,.94,.82],[3.45,2.08,.78,.76],[4.84,1.24,.46,.54]],hullMaterials(m));
  b.hull([[-3.77,.39,.13,.14,0,.63],[-2.75,.87,.43,.10,0,.69],[-.9,1.11,.49,.14,0,.86],[.03,.72,.22,.1,0,.94]],cockpitMaterials(m));
  b.box(m.steel,[.08,.055,1.33],[0,1.38,-1.80]);
  b.plate(m.armor,[[-.6,-.45],[.6,-.45],[.98,.67],[.98,2.88],[-.98,2.88],[-.98,.67]],.95,.21,.08);
  b.plate(m.accent,[[-.20,.23],[.20,.23],[.43,.95],[.43,2.18],[-.43,2.18],[-.43,.95]],1.27,.035,.012);
  vent(b,0,1.35,1.35,.62,6);
  engine(b,0,-.1,5.56,.69,2.47,'C',true);
  for(const s of [-1,1]){
    const label=s<0?'L':'R', a=(x,z)=>[s*x,z];
    b.plate(m.dark,[a(1.24,-3.42),a(4.2,-2.04),a(4.68,1.65),a(3.72,3.62),a(1.29,3.52)],-.31,.45,.15);
    b.plate(m.armor,[a(1.44,-3.2),a(4.0,-1.83),a(4.47,1.62),a(3.51,3.35),a(1.53,3.27)],.25,.36,.12);
    b.hull([[-3.95,.41,.41,.42,3.18*s,.07],[-2.8,.99,.75,.61,3.18*s,.07],[.25,1.11,.84,.68,3.18*s,.07],[3.62,.89,.72,.64,3.18*s,.07],[4.3,.76,.46,.52,3.18*s,.07]],hullMaterials(m));
    b.plate(m.hull,[a(2.32,-2.70),a(3.87,-2.42),a(4.15,-.41),a(2.24,-.58)],.91,.14,.06);
    stripe(b,[a(2.40,-1.53),a(3.91,-1.42),a(4.04,-1.00),a(2.33,-1.07)],1.13);
    b.plate(m.mid,[a(2.33,.20),a(4.05,.31),a(3.83,2.19),a(2.43,2.28)],.99,.10,.06);
    vent(b,s*3.18,1.18,1.16,1.23,8,s);
    seam(b,a(2.45,-2.40),a(3.77,-2.34),1.13,.038);
    seam(b,a(2.36,-.92),a(3.91,-.80),1.13,.025);
    bolts(b,s*2.42,1.10,-2.24,4,.31,.049);
    bolts(b,s*3.93,1.10,-2.18,3,.37,.049);
    panel(b,s*2.61,1.16,2.75,.46,.46);
    panel(b,s*3.74,1.16,2.76,.40,.46);
    engine(b,s*3.18,-.06,5.49,.79,2.5,label,true);
    gun(b,s*3.30,.36,-3.38,.25,label);
    gun(b,s*1.46,-.24,-3.05,.19,label+'_INNER');
    b.box(m.dark,[.34,.52,1.22],[s*4.40,.41,.93],[0,s*.12,s*.25]);
    b.box(m.signal,[.17,.065,.36],[s*4.38,.76,.91]);
    b.sphere(s<0?m.navRed:m.navGreen,[s*4.45,.19,1.72],[.10,.09,.10],8);
  }
  for(const side of [-1,1]){
    b.fin(m.armor,side,side*3.51,2.29,.98,1.65,.15);
    b.box(m.dark,[.42,.35,1.44],[side*1.2,-.86,-1.35]);
    b.box(m.steel,[.24,.08,.83],[side*1.2,-1.05,-1.35]);
  }
  b.socket('camera_cockpit',[0,1.32,-1.8]); b.socket('camera_chase',[0,6.5,18]); b.socket('dock_port',[0,-.86,1.7]);
}

function horizon(b) {
  const m=b.m;
  // Broad lenticular survey deck and raised outboard drives distinguish the explorer.
  b.sphere(m.mid,[0,-.06,-2.35],[3.0,.47,2.30],48);
  b.sphere(m.armor,[0,.09,-2.38],[2.90,.43,2.22],48);
  b.sphere(m.hull,[0,.26,-2.34],[2.42,.34,1.89],40);
  for(const side of [-1,1]){
    b.box(m.dark,[.15,.7,2.9],[side*3.73,.40,.97],[0,0,-side*.42]);
    b.hull([[-1.6,.24,.24,.19,side*4.15,.95],[-.7,.40,.35,.31,side*4.15,.95],[3.0,.40,.31,.30,side*4.15,.95],[3.7,.23,.22,.22,side*4.15,.95]],hullMaterials(m));
    b.box(m.light,[.055,.09,2.35],[side*4.54,1.05,1.05]);
    b.box(m.accent,[.30,.055,1.64],[side*4.15,1.32,.85]);
    engine(b,side*4.15,.95,4.15,.33,1.05,side<0?'SURVEY_L':'SURVEY_R');
  }

  b.hull([[-5.77,.28,.18,.18],[-4.87,1.38,.6,.54],[-2.95,1.8,.74,.72],[.23,1.38,.8,.78],[3.5,1.26,.66,.64],[4.8,.56,.37,.37]],hullMaterials(m));
  b.hull([[-4.88,.35,.10,.09,0,.56],[-4.19,1.0,.35,.08,0,.68],[-2.95,1.34,.46,.1,0,.77],[-1.98,.77,.19,.11,0,.76]],cockpitMaterials(m));
  b.box(m.steel,[.045,.065,1.40],[0,1.19,-3.42]);
  b.box(m.dark,[1.18,.29,3.22],[0,.79,1.82]);
  b.plate(m.armor,[[-.52,-.5],[.52,-.5],[.93,.48],[.82,3.16],[-.82,3.16],[-.93,.48]],.92,.13,.06);
  b.torus(m.steel,.7,.063,[0,1.18,1.1],[Math.PI/2,0,0],8,32);
  b.cyl(m.dark,.56,.45,.18,[0,1.13,1.1],[0,0,0],24);
  b.cyl(m.hull,.54,.12,.12,[0,1.50,1.1],[deg(13),0,0],24);
  b.cyl(m.light,.08,.08,.28,[0,1.68,1.1],[0,0,0],8);
  antenna(b, .62, .85, 3.18, .81);
  for(const s of [-1,1]){
    const label=s<0?'L':'R',a=(x,z)=>[s*x,z];
    b.plate(m.dark,[a(1.0,-2.3),a(2.5,-2.0),a(4.34,-.43),a(4.86,2.18),a(3.23,4.33),a(1.05,2.58)],-.30,.32,.12);
    b.plate(m.hull,[a(1.12,-2.14),a(2.40,-1.85),a(4.17,-.37),a(4.65,2.08),a(3.16,4.11),a(1.24,2.46)],.06,.19,.075);
    b.plate(m.armor,[a(1.47,-1.65),a(2.33,-1.42),a(3.56,-.32),a(2.74,.73),a(1.42,.36)],.38,.11,.040);
    stripe(b,[a(3.54,-.73),a(3.85,-.52),a(4.55,2.03),a(4.31,2.32)],.39);
    seam(b,a(1.61,-1.21),a(2.39,-.75),.54,.034);
    seam(b,a(1.52,-.14),a(2.50,.48),.54,.03);
    seam(b,a(3.40,2.12),a(3.0,3.69),.37,.027);
    bolts(b,s*1.43,.34,1.07,4,.27,.034);
    panel(b,s*3.75,.38,1.12,.27,.65,s*.38);
    b.hull([[-2.9,.34,.38,.37,s*2.70,.12],[-2.14,.65,.65,.63,s*2.70,.12],[.16,.73,.69,.68,s*2.70,.12],[3.52,.66,.56,.56,s*2.70,.12],[4.17,.47,.36,.36,s*2.70,.12]],hullMaterials(m));
    for(let j=0;j<3;j++){
      b.box(m.dark,[.97,.14,.78],[s*2.7,.84,-.6+j*1.02]);
      b.box(m.hull,[.80,.09,.61],[s*2.7,.95,-.6+j*1.02]);
      b.box(m.muted,[.17,.05,.51],[s*2.7,1.02,-.6+j*1.02]);
    }
    engine(b,s*2.7,.05,5.03,.57,1.9,label);
    b.hull([[-1.31,.14,.12,.13,s*4.44,.13],[-.76,.35,.28,.30,s*4.44,.13],[1.97,.38,.28,.31,s*4.44,.13],[2.75,.29,.22,.22,s*4.44,.13]],darkMaterials(m));
    b.box(m.accent,[.33,.07,1.14],[s*4.44,.46,.55]);
    b.sphere(s<0?m.navRed:m.navGreen,[s*4.44,.39,1.50],[.09,.09,.09],8);
    gun(b,s*1.55,-.04,-2.20,.11,label);
    b.box(m.dark,[.7,.32,1.72],[s*1.32,-.66,.56]);
    b.box(m.signal,[.39,.045,.12],[s*1.32,-.84,.94]);
  }
  b.socket('camera_cockpit',[0,1.14,-3.4]); b.socket('camera_chase',[0,6.1,18]); b.socket('dock_port',[0,-.78,2.7]);
}

function wraith(b) {
  const m=b.m;
  b.hull([[-5.6,.12,.06,.08],[-4.6,.42,.23,.21],[-2.40,.83,.49,.46],[.4,1.22,.66,.61],[2.7,1.06,.65,.55],[4.15,.58,.39,.32]],hullMaterials(m));
  b.hull([[-3.85,.22,.10,.08,0,.29],[-2.65,.58,.32,.07,0,.47],[-.96,.79,.35,.12,0,.67],[.44,.54,.18,.09,0,.62]],cockpitMaterials(m));
  b.plate(m.accent,[[-.05,-4.73],[.05,-4.73],[.20,-3.65],[-.20,-3.65]],.30,.028,.012);
  for(const s of [-1,1]){
    const label=s<0?'L':'R',a=(x,z)=>[s*x,z];
    // Unbroken hooked wing silhouette, twin forward points unlike hero wings.
    b.plate(m.dark,[a(.71,-1.5),a(3.14,-3.96),a(4.78,-4.55),a(4.31,-1.56),a(3.53,.8),a(5.11,3.79),a(3.5,4.32),a(1.11,2.2)],-.18,.21,.12);
    b.plate(m.hull,[a(.86,-1.39),a(3.22,-3.74),a(4.62,-4.29),a(4.16,-1.54),a(3.43,.76),a(4.94,3.66),a(3.49,4.13),a(1.16,2.04)],.12,.10,.08);
    b.plate(m.armor,[a(2.12,-1.37),a(3.32,-3.39),a(4.34,-3.85),a(3.79,-1.34),a(2.92,.46),a(1.62,.77)],.31,.075,.045);
    b.plate(m.mid,[a(2.62,.55),a(3.28,1.1),a(4.70,3.54),a(3.47,3.92),a(2.26,2.25)],.31,.08,.04);
    stripe(b,[a(3.45,-3.17),a(3.79,-3.36),a(3.38,-.74),a(3.10,-.15),a(3.02,-.46)],.42);
    stripe(b,[a(3.36,2.06),a(3.65,2.16),a(4.24,3.53),a(3.96,3.62)],.42);
    seam(b,a(3.24,-2.70),a(3.72,-1.80),.44,.035,m.dark);
    seam(b,a(2.28,-1.26),a(3.26,-1.14),.44,.036,m.dark);
    seam(b,a(2.42,.81),a(3.04,1.2),.44,.025);
    seam(b,a(3.17,2.84),a(3.66,3.33),.44,.029,m.dark);
    panel(b,s*3.08,.43,-.48,.30,.52,-s*.22);
    b.hull([[-.70,.30,.28,.26,s*1.8,-.07],[.32,.61,.51,.46,s*1.8,-.07],[2.91,.64,.56,.53,s*1.8,-.07],[4.0,.37,.34,.31,s*1.8,-.07]],darkMaterials(m));
    b.plate(m.mid,[a(1.27,.3),a(2.23,.07),a(2.31,2.41),a(1.39,2.50)],.49,.1,.06);
    engine(b,s*1.80,-.10,4.66,.61,2.1,label);
    gun(b,s*3.7,.22,-2.83,.125,label);
    vent(b,s*1.8,.67,1.3,.56,6);
    b.box(m.accent,[.12,.47,.72],[s*3.68,.54,3.68],[0,-s*.39,s*.25]);
    b.sphere(m.navRed,[s*4.58,.22,-4.04],[.08,.08,.08],8);
  }
  b.socket('camera_cockpit',[0,.98,-1.9]); b.socket('camera_chase',[0,5.6,15]);
}

function ravager(b) {
  const m=b.m;
  b.hull([[-5.26,.52,.49,.39],[-4.51,1.32,.73,.68],[-2.77,1.87,.89,.85],[.28,2.15,.91,.94],[3.48,1.96,.84,.83],[4.7,1.20,.58,.57]],hullMaterials(m));
  b.hull([[-4.28,.37,.08,.1,0,.63],[-3.58,.89,.34,.1,0,.78],[-2.39,.95,.35,.11,0,.93],[-1.64,.68,.17,.1,0,.95]],cockpitMaterials(m));
  b.plate(m.dark,[[-.82,-1.45],[.82,-1.45],[1.30,.8],[1.02,3.52],[-1.02,3.52],[-1.30,.8]],1,.20,.10);
  b.plate(m.accent,[[-.3,-.3],[.3,-.3],[.46,.64],[.29,2.83],[-.29,2.83],[-.46,.64]],1.32,.06,.02);
  for(let k=0;k<5;k++){b.box(m.dark,[.7,.07,.10],[0,1.45,.3+k*.48]);b.box(m.light,[.55,.04,.046],[0,1.50,.3+k*.48]);}
  engine(b,0,-.08,5.42,.65,2.6,'C',true);
  for(const s of [-1,1]){
    const label=s<0?'L':'R',a=(x,z)=>[s*x,z];
    b.plate(m.dark,[a(1.38,-3.26),a(3.2,-4.02),a(4.42,-2.8),a(4.51,2.15),a(3.55,4.73),a(1.3,3.44)],-.39,.26,.16);
    b.plate(m.mid,[a(1.55,-3.16),a(3.25,-3.77),a(4.25,-2.69),a(4.35,2.01),a(3.43,4.41),a(1.50,3.20)],.09,.30,.10);
    b.hull([[-4.65,.4,.33,.59,s*3.62,-.12],[-3.72,.86,.58,.74,s*3.62,-.12],[1.0,.91,.72,.80,s*3.62,-.12],[3.25,.83,.70,.70,s*3.62,-.12],[4.4,.56,.45,.50,s*3.62,-.12]],hullMaterials(m));
    b.plate(m.armor,[a(2.87,-3.6),a(4.22,-3.38),a(4.33,-.73),a(2.76,-.60)],.58,.16,.075);
    stripe(b,[a(2.85,-1.84),a(4.24,-1.91),a(4.29,-1.48),a(2.81,-1.42)],.86);
    vent(b,s*3.62,.75,1.52,.97,9,s);
    seam(b,a(2.97,-3.17),a(4.09,-3.02),.83,.04,m.dark);
    seam(b,a(3.0,-2.38),a(4.16,-2.28),.83,.03,m.dark);
    bolts(b,s*2.9,.84,-3.17,4,.38,.048);
    bolts(b,s*4.15,.84,-3.1,4,.39,.048);
    panel(b,s*3.49,.82,3.12,.75,.64);
    engine(b,s*3.62,-.12,5.41,.67,2.4,label,true);
    gun(b,s*3.62,-.28,-4.16,.29,label);
    for(let k=0;k<3;k++){
      b.box(m.dark,[.75,.38,.73],[s*2.50,-.46,-1.1+k*1.18]);
      b.box(m.light,[.23,.066,.42],[s*2.5,-.68,-1.1+k*1.18]);
      b.box(m.armor,[.16,.20,1.05],[s*4.48,.19,-1.65+k*1.75]);
    }
    b.sphere(m.navRed,[s*4.52,.21,2.02],[.08,.08,.08],8);
  }
  b.socket('camera_cockpit',[0,1.43,-2.8]); b.socket('camera_chase',[0,7.4,19]);
}

function turret(b,x,y,z,label,r=.35){
  const m=b.m;
  b.cyl(m.dark,r*1.25,r*1.25,.15,[x,y,z],[0,0,0],10);
  b.cyl(m.hull,r*.8,r*1.01,.29,[x,y+.18,z],[0,0,0],8);
  for(const s of [-1,1])b.cyl(m.steel,.062,.075,.65,[x+s*.13,y+.3,z-.37],[Math.PI/2,0,0],8);
  b.socket('turret_'+label,[x,y+.30,z-.75]);
}
function windowRows(b, side, x, y, z0, count, gap=.38){ const m=b.m;for(let j=0;j<count;j++){b.box(m.dark,[.052,.18,.27],[side*x,y,z0+j*gap]);b.box(m.signal,[.058,.06,.18],[side*x,y+.02,z0+j*gap]);} }

function leviathan(b) {
  const m=b.m;
  b.hull([[-6.0,.61,.35,.35],[-5.23,1.44,.61,.52],[-4.1,2.18,.73,.64],[-.90,2.49,.87,.73],[3.59,2.51,.82,.63],[5.30,1.70,.49,.46]],hullMaterials(m));
  b.plate(m.dark,[[-1.87,-3.92],[1.87,-3.92],[2.27,-.97],[2.27,3.56],[-2.27,3.56],[-2.27,-.97]],.69,.20,.08);
  stripe(b,[[-.14,-3.74],[.14,-3.74],[.14,3.28],[-.14,3.28]],1.02);
  b.hull([[-3.92,.55,.16,.09,0,.92],[-3.10,1.01,.39,.08,0,.99],[-1.20,.93,.52,.08,0,1.02],[-.08,.67,.29,.08,0,.99]],hullMaterials(m));
  b.plate(m.glass,[[-.55,-3.07],[.55,-3.07],[.68,-2.72],[-.68,-2.72]],1.46,.06,.02);
  for(let j=0;j<7;j++)b.box(m.signal,[.065,.024,.065],[-.45+j*.15,1.54,-2.88]);
  b.plate(m.armor,[[-.32,-2.30],[.32,-2.30],[.54,-1.11],[-.54,-1.11]],1.58,.11,.05);
  antenna(b,0,1.65,-1.8,.83);
  engine(b,0,-.12,5.72,.76,2.25,'C',true);
  for(const s of [-1,1]){
    const label=s<0?'L':'R',a=(x,z)=>[s*x,z];
    b.plate(m.hull,[a(2.09,-3.26),a(3.70,-2.62),a(4.43,-.99),a(4.28,3.89),a(3.27,4.65),a(1.81,3.38)],-.35,.67,.17);
    b.hull([[-2.84,.3,.3,.28,s*3.46,.17],[-2.22,.74,.60,.59,s*3.46,.17],[.8,.90,.79,.66,s*3.46,.17],[3.62,.79,.63,.58,s*3.46,.17],[4.33,.45,.35,.35,s*3.46,.17]],hullMaterials(m));
    // Dark recessed flight decks and illuminated docking lane.
    b.plate(m.dark,[a(2.53,-1.83),a(4.08,-1.66),a(4.23,1.96),a(2.58,2.36)],.95,.065,.045);
    stripe(b,[a(2.63,-1.59),a(2.73,-1.59),a(2.82,2.10),a(2.72,2.14)],1.10);
    stripe(b,[a(3.92,-1.55),a(4.02,-1.55),a(4.14,1.77),a(4.04,1.78)],1.10);
    for(let i=0;i<9;i++){
      b.box(m.signal,[.105,.046,.16],[s*2.68,1.12,-1.45+i*.41]);
      b.box(m.signal,[.105,.046,.16],[s*3.96,1.12,-1.45+i*.36]);
    }
    for(let i=0;i<4;i++){
      vent(b,s*1.56,.94,-1.08+i*1.12,.48,3,s);
      b.box(m.steel,[.12,.075,.88],[s*4.28,.84,-.82+i*1.15]);
      seam(b,a(2.76,-1.18+i*.94),a(3.89,-1.18+i*.94),1.12,.018,m.mid);
      for(let j=0;j<3;j++)b.box(m.signal,[.045,.045,.080],[s*(2.84+j*.19),1.14,-1.11+i*.94]);
      b.box(m.armor,[.18,.19,.31],[s*1.91,.94,-1.37+i*1.13]);
      b.box(m.dark,[.11,.052,.20],[s*1.91,1.07,-1.37+i*1.13]);
    }
    bolts(b,s*2.45,.99,-1.65,12,.29,.022);
    bolts(b,s*4.18,.99,-1.54,12,.29,.022);
    b.box(m.dark,[.11,.55,1.35],[s*4.39,-.03,.45]);
    b.box(m.light,[.12,.032,1.14],[s*4.45,.23,.45]);
    b.box(m.armor,[.31,.08,1.5],[s*4.43,.28,.45]);
    engine(b,s*2.70,-.06,5.59,.69,2.4,label,true);
    engine(b,s*3.93,-.02,5.03,.44,1.8,label+'_OUT',true);
    for(let j=0;j<3;j++)turret(b,s*1.50,.96,-3.07+j*2.66,label+j,.27);
    for(let j=0;j<2;j++)turret(b,s*3.66,1.07,-2.55+j*5.26,label+'_OUT_'+j,.22);
    windowRows(b,s,2.22,.42,-3.6,6,.36);
    windowRows(b,s,4.25,.43,-.74,12,.27);
    for(let j=0;j<10;j++)b.box(m.light,[.028,.03,.058],[s*1.03,.99,-.22+j*.33]);
    b.sphere(s<0?m.navRed:m.navGreen,[s*4.25,.81,3.45],[.07,.07,.07],8);
    b.socket('hangar_port_'+label,[s*3.53,1.12,1.48]);
  }
  b.socket('camera_cockpit',[0,2.43,-2.61]); b.socket('camera_chase',[0,8.0,19]); b.socket('dock_port',[0,-.67,3.3]);
}

function executioner(b) {
  const m=b.m;
  b.hull([[-6.14,.24,.16,.15],[-5.38,.95,.39,.45],[-3.24,1.52,.65,.63],[-.40,2.22,.81,.81],[3.45,2.48,.83,.70],[5.3,1.48,.51,.52]],hullMaterials(m));
  b.hull([[-4.46,.22,.14,.08,0,.42],[-3.49,.56,.35,.09,0,.72],[-.8,1.08,.78,.07,0,.92],[2.89,.84,.67,.1,0,.93],[3.64,.53,.23,.11,0,.80]],darkMaterials(m));
  b.plate(m.armor,[[-.27,-3.67],[.27,-3.67],[.60,-1.2],[.76,.87],[.52,2.38],[-.52,2.38],[-.76,.87],[-.60,-1.2]],1.31,.17,.07);
  b.hull([[-.86,.4,.13,.09,0,1.48],[-.26,.67,.46,.09,0,1.55],[.9,.51,.83,.09,0,1.63],[1.9,.33,.28,.11,0,1.6]],hullMaterials(m));
  b.box(m.glass,[.42,.10,.16],[0,2.10,-.2]);
  b.box(m.light,[.38,.055,.055],[0,2.14,-.29]);
  antenna(b,0,2.34,1,.72);
  engine(b,0,-.1,5.8,.83,2.44,'C',true);
  for(const s of [-1,1]){
    const label=s<0?'L':'R',a=(x,z)=>[s*x,z];
    b.plate(m.dark,[a(1.41,-2.58),a(3.25,-1.31),a(4.7,2.77),a(4.1,4.53),a(1.94,4.16)],-.31,.53,.13);
    b.plate(m.hull,[a(1.62,-2.37),a(3.14,-1.11),a(4.50,2.75),a(3.92,4.31),a(2.02,3.94)],.32,.30,.09);
    for(let j=0;j<4;j++){
      const z=-.45+j*1.05,x=s*(2.56+j*.38);
      b.hull([[z-.40,.39,.13,.18,x,.69],[z-.13,.57,.27,.18,x,.69],[z+.47,.52,.20,.13,x,.69]],hullMaterials(m));
      turret(b,x,.98,z,label+j,.29);
      b.box(m.dark,[.12,.19,.66],[x+s*.56,.47,z]);
      b.box(m.light,[.13,.05,.44],[x+s*.57,.52,z]);
    }
    b.plate(m.mid,[a(.85,-2.98),a(1.45,-1.95),a(2.19,.08),a(1.69,2.85),a(.91,2.82)],.90,.10,.06);
    stripe(b,[a(1.14,-2.29),a(1.41,-1.91),a(1.64,-1.12),a(1.40,-1.12)],1.10);
    engine(b,s*2.66,-.11,5.55,.64,2.4,label,true);
    engine(b,s*3.86,-.11,4.91,.40,1.56,label+'_OUT',true);
    windowRows(b,s,1.95,.43,-1.2,7,.43);
    for(let j=0;j<7;j++){
      panel(b,s*(1.15+.10*j),1.10,-1.75+j*.54,.26,.33,s*.09);
      b.box(m.light,[.05,.025,.20],[s*(1.01+.10*j),1.16,-1.75+j*.54]);
    }
    seam(b,a(2.80,2.9),a(3.82,3.95),.78,.037,m.dark);
  }
  b.socket('camera_cockpit',[0,2.4,-.5]); b.socket('camera_chase',[0,8.7,20]);
}

function eclipse(b) {
  const m=b.m;
  b.hull([[-5.63,.28,.22,.23],[-4.4,.54,.40,.39],[-2.26,1.12,.65,.67],[.85,1.71,.89,.84],[3.75,2.02,.91,.79],[5.22,1.42,.56,.54]],hullMaterials(m));
  b.hull([[-3.3,.36,.13,.10,0,.54],[-2.6,.71,.42,.1,0,.72],[1.25,1.02,.8,.12,0,.93],[3.3,.80,.6,.1,0,.94]],darkMaterials(m));
  b.hull([[-2.25,.24,.16,.09,0,1.23],[-1.6,.62,.38,.1,0,1.49],[-.33,.87,.75,.13,0,1.7],[1.78,.59,.93,.12,0,1.69],[2.52,.34,.32,.10,0,1.50]],hullMaterials(m));
  b.plate(m.glass,[[-.50,-1.33],[.50,-1.33],[.69,-.88],[-.69,-.88]],1.95,.08,.03);
  b.box(m.light,[.75,.06,.065],[0,2.06,-1.34]);
  // Reactor exposed inside the fork of the forward armor: distinct original silhouette.
  for(const z of [-3.76,-3.12,-2.48]){
    b.torus(m.mid,.61,.11,[0,.32,z],[0,0,0],8,28);
    b.torus(m.light,.52,.055,[0,.32,z+.075],[0,0,0],6,24);
  }
  b.cyl(m.dark,.46,.46,1.85,[0,.30,-3.1],[Math.PI/2,0,0],12);
  b.cyl(m.light,.29,.22,.94,[0,.41,-4.12],[Math.PI/2,0,0],14);
  engine(b,0,-.1,5.85,.84,2.55,'C',true);
  for(const s of [-1,1]){
    const label=s<0?'L':'R',a=(x,z)=>[s*x,z];
    // Massive forward-curving outer armor arms enclose the central reactor corridor.
    b.plate(m.dark,[a(.96,-2.52),a(2.12,-4.55),a(3.1,-6.12),a(4.28,-5.45),a(4.95,-2.37),a(5.0,.96),a(4.27,3.8),a(2.4,5.19),a(1.25,2.71)],-.31,.65,.17);
    b.plate(m.hull,[a(1.09,-2.38),a(2.26,-4.47),a(3.12,-5.96),a(4.14,-5.35),a(4.79,-2.31),a(4.84,.91),a(4.12,3.65),a(2.39,4.97),a(1.40,2.65)],.49,.32,.13);
    b.plate(m.armor,[a(2.2,-4.22),a(3.12,-5.74),a(3.97,-5.2),a(4.46,-2.87),a(3.11,-1.13),a(2.03,-1.88)],.96,.26,.10);
    b.plate(m.mid,[a(3.20,-.96),a(4.58,-2.39),a(4.69,.9),a(4.00,3.45),a(2.25,4.56),a(1.84,2.99)],1.02,.25,.10);
    stripe(b,[a(3.2,-5.33),a(3.52,-5.25),a(3.79,-3.4),a(3.48,-3.22)],1.35);
    stripe(b,[a(4.35,-1.81),a(4.58,-2.06),a(4.59,.80),a(4.10,2.50),a(3.9,2.35),a(4.29,.74)],1.36);
    for(let j=0;j<5;j++) {
      const z=-1.46+j*1.1,x=s*(3.51-(j>2?(j-2)*.30:0));
      b.box(m.dark,[1.0,.11,.59],[x,1.36,z],[0,s*.16,0]);
      b.box(m.light,[.70,.055,.15],[x,1.44,z]);
      turret(b,x-s*.69,1.39,z,label+j,.31);
    }
    turret(b,s*3.49,1.37,-4.08,label+'_FORWARD',.31);
    engine(b,s*2.35,-.06,5.57,.74,2.75,label,true);
    engine(b,s*3.96,-.05,4.83,.50,2.2,label+'_OUT',true);
    windowRows(b,s,4.67,.54,-2.18,7,.38);
    windowRows(b,s,4.67,.31,-2.18,7,.38);
    for(let j=0;j<5;j++){
      seam(b,a(3.01,-4.88+j*.56),a(4.04,-4.64+j*.56),1.34,.030,m.dark);
      b.box(m.steel,[.11,.06,.21],[s*3.88,1.34,-4.69+j*.56],[0,s*.18,0]);
    }
    for(let j=0;j<8;j++){
      panel(b,s*1.94,1.39,-.8+j*.65,.34,.44);
      b.box(m.signal,[.044,.040,.17],[s*2.12,1.44,-.8+j*.65]);
    }
    b.sphere(m.navRed,[s*3.2,1.12,-5.55],[.09,.09,.09],8);
  }
  b.socket('camera_cockpit',[0,2.68,-.60]); b.socket('camera_chase',[0,9.6,22]);
}

const build = {spectre,titan,horizon,wraith,ravager,leviathan,executioner,eclipse};

/** Build an independent original ship. No DOM, external textures or GPU required here. */
export function createShip(id = 'spectre',paint) {
  const s=getShipSpec(id), group=new THREE.Group(), visual=new THREE.Group(), builder=new Builder(visual,palette(s,paint));
  group.name=s.id; visual.name='ship_visual'; group.add(visual);
  build[s.id](builder); builder.finish();
  // Normalize geometric length from original geometry so all ship dimensions agree with catalog.
  const bounds=new THREE.Box3().setFromObject(visual), dimensions=bounds.getSize(new THREE.Vector3());
  const normalization=s.size/Math.max(.0001,dimensions.z);
  visual.scale.setScalar(normalization);
  group.userData.shipId=s.id; group.userData.spec=s; group.userData.size=s.size;
  group.userData.glows=builder.glows;
  group.userData.engineSockets=builder.sockets;
  group.userData.engines=builder.sockets;
  // Locate the real port and starboard extremities of every hull, including carriers.
  const tips=[new THREE.Vector3(Infinity,0,0),new THREE.Vector3(-Infinity,0,0)];
  visual.updateMatrixWorld(true);
  const v=new THREE.Vector3();
  visual.traverse(node=>{
    if(!node.isMesh)return;
    const vertices=node.geometry.attributes.position;
    for(let i=0;i<vertices.count;i++){
      v.fromBufferAttribute(vertices,i).applyMatrix4(node.matrixWorld);
      if(v.x<tips[0].x)tips[0].copy(v);
      if(v.x>tips[1].x)tips[1].copy(v);
    }
  });
  group.userData.tips=tips;
  group.updateMatrixWorld(true);
  return group;
}
