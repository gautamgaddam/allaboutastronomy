import * as THREE from 'three';

// Camera-space view model: its scale stays readable in every playable ship.
export function createCockpitView(camera){
  const root=new THREE.Group();root.visible=false;camera.add(root);
  const paint=(color,emissive=0)=>new THREE.MeshBasicMaterial({color,depthTest:false,depthWrite:false,toneMapped:false,transparent:false});
  const shell=paint(0x182934),edge=paint(0x557585),trim=paint(0x91aeb6),seat=paint(0x263c4a);
  const suit=paint(0x758b92),suitDark=paint(0x354c58),glove=paint(0x151f2c),skin=paint(0xb38d72);
  const cyan=paint(0x53dfed),amber=paint(0xffba74),screen=paint(0x123645);
  function part(geometry,material,position,rotation){const mesh=new THREE.Mesh(geometry,material);mesh.position.set(...position);if(rotation)mesh.rotation.set(...rotation);mesh.renderOrder=100;root.add(mesh);return mesh;}
  function box(size,material,position,rotation){return part(new THREE.BoxGeometry(...size),material,position,rotation);}
  function bar(a,b,r,material){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);const m=part(new THREE.CylinderGeometry(r,r,delta.length(),8),material,start.clone().add(end).multiplyScalar(.5).toArray());m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return m;}

  // Canopy and dashboard frame leave the aiming axis unobstructed.
  bar([-1.5,-.82,-1.65],[-1.04,.75,-2.45],.055,edge);
  bar([1.5,-.82,-1.65],[1.04,.75,-2.45],.055,edge);
  bar([-1.04,.75,-2.45],[1.04,.75,-2.45],.042,trim);
  bar([-1.5,-.82,-1.65],[-1.96,.22,-2.9],.07,shell);
  bar([1.5,-.82,-1.65],[1.96,.22,-2.9],.07,shell);
  box([3.75,.48,.68],shell,[0,-1.33,-2.05],[-.18,0,0]);
  box([2.45,.17,.64],edge,[0,-1.03,-2.39],[-.34,0,0]);
  box([1.33,.045,.43],screen,[0,-.95,-2.40],[-.34,0,0]);
  box([.82,.014,.017],cyan,[0,-.91,-2.17]);
  for(const side of [-1,1]){
    box([.65,.26,.60],seat,[side*1.30,-1.20,-1.98],[-.20,side*.16,0]);
    box([.48,.08,.30],screen,[side*1.32,-1.03,-2.18],[-.26,side*.12,0]);
    for(let i=0;i<3;i++)box([.10,.018,.025],i===2?amber:cyan,[side*(1.14+i*.13),-.975,-2.01]);
    box([.27,.11,.48],suitDark,[side*.96,-1.27,-1.43],[0,side*.35,0]);
  }
  // Visible pilot forearms and hands holding independent flight grips.
  const hands=[];
  for(const side of [-1,1]){
    bar([side*.97,-1.44,-.85],[side*.74,-1.09,-1.62],.19,suit);
    bar([side*.74,-1.09,-1.62],[side*.67,-.92,-1.98],.125,suitDark);
    const hand=new THREE.Group();hand.position.set(side*.68,-.91,-1.98);root.add(hand);hands.push(hand);
    const palm=new THREE.Mesh(new THREE.BoxGeometry(.22,.16,.29),glove);palm.renderOrder=101;hand.add(palm);
    const grip=new THREE.Mesh(new THREE.CylinderGeometry(.07,.075,.33,10),shell);grip.position.set(0,-.19,-.04);grip.renderOrder=100;hand.add(grip);
    for(let i=0;i<3;i++){const finger=new THREE.Mesh(new THREE.BoxGeometry(.06,.055,.20),glove);finger.position.set(side*(i-1)*.065,-.045,-.17);finger.renderOrder=102;hand.add(finger);}
    const thumb=new THREE.Mesh(new THREE.BoxGeometry(.08,.075,.15),skin);thumb.position.set(-side*.135,-.02,.06);thumb.rotation.z=side*.35;thumb.renderOrder=102;hand.add(thumb);
    const cuff=new THREE.Mesh(new THREE.BoxGeometry(.28,.19,.12),edge);cuff.position.z=.19;cuff.renderOrder=101;hand.add(cuff);
  }
  const lights=[];
  for(let i=0;i<9;i++){const led=box([.07,.018,.034],i===4?amber:cyan,[(i-4)*.11,-.984,-2.16]);lights.push(led);}
  return {
    root,
    update(state,mode,time){root.visible=mode==='cockpit';if(!root.visible)return;
      const t=Number(time)||0,roll=state?.q?.z||0;
      root.position.set(Math.sin(t*8)*.004,Math.sin(t*5)*.005,0);
      hands[0].rotation.x=Math.sin(t*1.8)*.035;hands[1].rotation.x=-Math.sin(t*1.8)*.035;
      hands[0].rotation.z=-roll*.13;hands[1].rotation.z=roll*.13;
      lights.forEach((led,i)=>{led.visible=i===4||Math.sin(t*2+i*.8)>-.4;});
    },
    dispose(){camera.remove(root);root.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});}
  };
}
