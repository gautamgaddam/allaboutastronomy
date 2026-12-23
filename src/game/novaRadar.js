import {coverTime} from './novaTactics.js';
import {CELLS} from './novaCombat.js';
import {Vector3} from 'three';
import {leadSeconds} from './novaSim.js';

// The target ring is drawn at the projected centre. Captions and edge arrows
// can be moved independently without pushing the aim point off the ship.
export function markerPoint(projection, width, height) {
  let {x,y,front} = projection;
  if(!Number.isFinite(x+y))return null;
  const dx=x*width/2, dy=-y*height/2;
  if(projection.visible)return {left:width/2+dx,top:height/2+dy,edge:false};
  const rx=Math.max(1,width*.5-33), ry=Math.max(1,height*.5-86);
  if(!front && Math.hypot(dx,dy)<1)return {left:width-33,top:height/2,angle:0,edge:true};
  const angle=Math.atan2(dy,dx);
  const reach=1/Math.max(Math.abs(Math.cos(angle))/rx,Math.abs(Math.sin(angle))/ry);
  return {left:width/2+Math.cos(angle)*reach,top:height/2+Math.sin(angle)*reach,edge:true,angle};
}

export function lockInfo(game) {
  const ship=game.entities.find(e=>e.id===game.targetId && e.team==='enemy' && e.hull>0);
  if(!ship)return null;
  return {
    name:ship.name || ship.shipId,
    obstructed:game.mode==='story'&&coverTime(game,game.pos,ship.pos)<Infinity,
    role:ship.role || 'patrol',
    range:Math.round(ship.pos.distanceTo(game.pos)),
    hull:Math.ceil(100*ship.hull/(ship.maxHull||100)),
    shield:Math.ceil(100*ship.shield/(ship.maxShield||60))
  };
}

// Pool one DOM element per contact. Only the small text readouts are sampled
// by React. Screen positions always use the camera that rendered this frame.
export function createRadar(layer, renderer) {
  const nodes = new Map(), lead = new Vector3();
  let frame=0;
  function mark(id, point, style, text='') {
    let node=nodes.get(id);
    if(!node){
      node=document.createElement('div');
      node.append(document.createElement('i'),document.createElement('small'));
      layer.appendChild(node);
      nodes.set(id,node);
    }
    node.frame=frame;
    const classes='nf-target '+style+(point.edge?' edge':'');
    if(node.className!==classes)node.className=classes;
    node.style.transform='translate3d('+point.left+'px,'+point.top+'px,0)';
    if(point.edge)node.style.setProperty('--direction',point.angle+'rad');
    if(text)node.style.setProperty('--mark-x',point.left+'px');
    if(node.lastChild.textContent!==text)node.lastChild.textContent=text;
  }
  return (game,details)=>{
    frame++;
    const width=layer.clientWidth,height=layer.clientHeight;
    const pointAt=pos=>markerPoint(renderer.project(pos),width,height);
    const current=game.guide;
    const fighting=game.battle&&!game.battle.done;
    const ship=game.signals?.ship;
    const lock=game.entities.find(e=>e.id===game.targetId && !e.dead);
    for (const e of game.entities){
      if((e.dead||e.hull<=0)&&e!==ship)continue;
      const point=pointAt(e.pos);
      if(!point)continue;
      const selected=e===lock, enemy=e.team==='enemy'&&!e.dead;
      const mission=e===ship || e===current || ['escort','carrier','torpedo','generator'].includes(e.role);
      const near=e.pos.distanceToSquared(game.pos)<500*500;
      if(point.edge && !selected && !mission && !(enemy&&near))continue;
      let style=enemy?'hostile':e.team==='ally'?'friendly':'nf-nav-mark';
      if(selected)style+=' locked';
      if(mission)style+=' mission-mark';
      const name=e.role==='racer'?e.name:e.revealed?'Bomber':mission||details?e.name||e.shipId:'';
      mark(e.id,point,style,point.edge||(fighting&&!details)?'':name);
      if(selected && enemy && !point.edge && near && (game.mode!=='story'||coverTime(game,game.pos,e.pos)===Infinity)){
        lead.copy(e.pos).addScaledVector(e.velocity,leadSeconds(game.mode,e.pos.distanceTo(game.pos)));
        const aim=pointAt(lead);
        if(aim && !aim.edge && Math.hypot(aim.left-point.left,aim.top-point.top)>6)mark('lead',aim,'lead');
      }
    }
    for(const l of game.landmarks){
      if(game.mode==='story'&&game.missionIndex===3&&l.kind==='relay')continue;
      const mission=current===l;
      const selected=l.id===game.targetId;
      if(!mission&&!selected&&!details)continue;
      const point=pointAt(l.pos);
      if(point && (!point.edge||mission||selected))mark(l.id,point,'nf-nav-mark'+(mission?' mission-mark':'')+(selected?' locked':''),point.edge?'':l.name);
    }
    if(game.port&&!game.transit&&!fighting){
      const point=pointAt(game.port.pos);
      if(point)mark('pad',point,'nf-nav-mark mission-mark nv-pad',point.edge||point.top>height-125?'':game.port.name);
    }
    if(current?.waypoint&&!game.race?.countdown){
      const point=pointAt(current.pos);
      if(point)mark('waypoint',point,'nf-nav-mark mission-mark locked',point.edge?'':current.name);
    }
    const captions=[];
    for(const cell of game.powerups){
      if(cell.revealAt>game.time)continue;
      const point=pointAt(cell.pos);
      if(!point||point.edge)continue;
      const type=CELLS[cell.kind];
      const near=(game.mode==='story'||game.mode==='free')&&cell.pos.distanceToSquared(game.pos)<145**2;
      if(fighting&&!details&&(!near||game.killTicks>0))continue;
      const clear=!captions.some(p=>Math.abs(p.left-point.left)<130&&Math.abs(p.top-point.top)<26);
      const caption=clear&&(details||(!fighting&&near));
      if(caption)captions.push(point);
      mark(cell.id,point,'powerup',caption?type.name+' · '+Math.ceil(cell.pos.distanceTo(game.pos))+' u':'');
      nodes.get(cell.id).style.color=type.color;
    }
    for(const [id,node] of nodes){
      if(node.frame!==frame){node.remove();nodes.delete(id);}
    }
  };
}
