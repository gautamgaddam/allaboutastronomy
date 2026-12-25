import React, {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {MissileButton} from './NovaArmory.jsx';
import './mobileLayout.css';

const actions = ['Boost', 'Missiles', 'Fire'];
const storageKey = 'voidroit-flight-buttons-v1';
const layoutEvent = 'voidroit-layout-change';
const gap = 7;
let sessionLayout;
const bounded = (value, limit) => Math.min(Math.max(0, limit), Math.max(0, value));

function readLayout() {
  if (sessionLayout) return sessionLayout;
  try {
    const layout = JSON.parse(localStorage.getItem(storageKey));
    return {portrait: layout?.portrait, landscape: layout?.landscape};
  } catch {
    return {};
  }
}

// Candidates at the edges of the other controls allow a thumb to cross an
// occupied spot while dragging without leaving stacked controls at release.
function place(point, button, occupied, bounds) {
  const maxX = bounds.width - button.width;
  const maxY = bounds.height - button.height;
  const xs = [point.x, 0, maxX];
  const ys = [point.y, 0, maxY];
  for (const box of occupied) {
    xs.push(box.x - gap - button.width, box.x + box.width + gap);
    ys.push(box.y - gap - button.height, box.y + box.height + gap);
  }
  let best;
  let score = Infinity;
  for (const rawX of xs) {
    for (const rawY of ys) {
      const x = bounded(rawX, maxX);
      const y = bounded(rawY, maxY);
      const distance = (point.x - x) ** 2 + (point.y - y) ** 2;
      if (distance >= score) continue;
      const collision = occupied.some(box =>
        x < box.x + box.width + gap && x + button.width + gap > box.x &&
        y < box.y + box.height + gap && y + button.height + gap > box.y);
      if (!collision) {
        best = {...button, x, y};
        score = distance;
      }
    }
  }
  return best;
}

function arrange(saved, bounds) {
  const {width, height} = bounds;
  const compact = width < 350 || height < 245;
  const edge = compact ? 60 : 74;
  const sizes = [
    {width: edge, height: edge},
    {width: compact ? 84 : 100, height: compact ? 62 : 70},
    {width: edge + 6, height: edge + 6}
  ];
  const result = [];
  for (const [i, size] of sizes.entries()) {
    const preference = saved?.[actions[i]];
    const maxX = width - size.width, maxY = height - size.height;
    const x = [0, maxX - sizes[2].width - 12, maxX][i];
    const defaults = {x, y:maxY};
    const point = Number.isFinite(preference?.x) && Number.isFinite(preference?.y)
      ? {x: maxX * preference.x, y: maxY * preference.y} : defaults;
    const positioned = place(point, size, result, bounds);
    result.push(positioned || {...size,...defaults});
  }
  return {result};
}

function FlightPad({game, holdProps, layout, edit}) {
  const area = useRef(null);
  const drag = useRef(null);
  const [bounds, setBounds] = useState(null);
  useLayoutEffect(() => {
    const node = area.current;
    // The native dialog starts hidden. Wait for its first real box and never
    // cancel a drag on a duplicate initial ResizeObserver notification.
    let lastWidth=0,lastHeight=0;
    function measure() {
      const width=node.clientWidth, height=node.clientHeight;
      if (!width || !height || (width===lastWidth && height===lastHeight)) return;
      lastWidth=width; lastHeight=height;
      drag.current = null;
      setBounds({
        width, height,
        portrait: window.matchMedia('(orientation: portrait)').matches
      });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const orientation = bounds?.portrait ? 'portrait' : 'landscape';
  const {result} = useMemo(() => bounds ? arrange(layout[orientation], bounds) : {result:[]},
    [bounds, layout, orientation]);

  function move(index, x, y) {
    const button = result[index];
    const occupied = result.filter((_, i) => index !== i);
    const next = place({x, y}, button, occupied, bounds);
    if (!next) return;
    const normalized = {
      x:next.x / Math.max(1, bounds.width - button.width),
      y:next.y / Math.max(1, bounds.height - button.height)
    };
    edit(previous => ({
      ...previous, [orientation]:{...previous[orientation], [actions[index]]:normalized}
    }));
  }

  function handleDrag(index, box) {
    return {
      onPointerDown(e) {
        if (drag.current) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = {id:e.pointerId, dx:e.clientX - box.x, dy:e.clientY - box.y};
      },
      onPointerMove(e) {
        const start = drag.current;
        if (start?.id === e.pointerId) move(index, e.clientX - start.dx, e.clientY - start.dy);
      },
      onLostPointerCapture(e) {
        if (drag.current?.id === e.pointerId) drag.current = null;
      },
      onKeyDown(e) {
        const delta = {ArrowLeft:[-6,0], ArrowRight:[6,0], ArrowUp:[0,-6], ArrowDown:[0,6]}[e.key];
        if (!delta) return;
        e.preventDefault();
        move(index, box.x + delta[0], box.y + delta[1]);
      }
    };
  }

  return <div className="vm-actions vm-pad" ref={area}>
    {result.map((box, i) => <div key={actions[i]} className="vm-slot"
      style={{width:box.width, height:box.height, left:box.x, top:box.y}}>
      {edit ? <button className={['vm-boost','vm-missile','vm-fire'][i]}
        aria-label={'Move '+actions[i]} {...handleDrag(i,box)}>{actions[i]}</button> :
        i === 1 ? <MissileButton game={game} hold={holdProps('m')} mobile/> :
        i === 0 ? <button aria-label="Boost" className="vm-boost" {...holdProps('shift')}>
          Boost<progress aria-label="Boost charge" max="100" value={game.boost}/>
        </button> :
        <button aria-label="Fire" className="vm-fire" {...holdProps('fire')}>Fire</button>}
    </div>)}
  </div>;
}

export function MobileControls({game, holdProps}) {
  const [layout, setLayout] = useState(readLayout);
  useLayoutEffect(() => {
    const update = event => setLayout(event.detail);
    window.addEventListener(layoutEvent, update);
    return () => window.removeEventListener(layoutEvent, update);
  }, []);
  return <FlightPad game={game} holdProps={holdProps} layout={layout}/>;
}

export function LayoutSettings() {
  const dialog = useRef(null);
  const [draft, setDraft] = useState(null);
  useLayoutEffect(() => {
    if (!draft) return;
    const node = dialog.current;
    if (!node.open) node.showModal();
  }, [draft]);

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(draft)); sessionLayout = undefined; }
    catch { sessionLayout = draft; }
    window.dispatchEvent(new CustomEvent(layoutEvent, {detail:draft}));
    dialog.current.close();
  }
  function mirror(){
    const pad=dialog.current.querySelector('.vm-pad');
    const orientation=matchMedia('(orientation: portrait)').matches?'portrait':'landscape';
    const next={};
    pad.querySelectorAll('.vm-slot').forEach((box,i)=>{
      next[actions[i]]={
        x:1-box.offsetLeft/Math.max(1,pad.clientWidth-box.offsetWidth),
        y:box.offsetTop/Math.max(1,pad.clientHeight-box.offsetHeight)
      };
    });
    setDraft(previous=>({...previous,[orientation]:next}));
  }
  function reset() {
    const orientation = matchMedia('(orientation: portrait)').matches ? 'portrait' : 'landscape';
    setDraft(previous => ({...previous, [orientation]:undefined}));
  }

  return <>
    <button className="nf-outline" onClick={()=>setDraft(readLayout())}>Edit controls</button>
    {draft && <dialog ref={dialog} className="vm-editor" aria-label="Flight button layout"
      onClose={()=>setDraft(null)} onKeyDown={event=>event.stopPropagation()}>
      <div className="vm-toolbar">
        <strong>Drag controls</strong>
        <button onClick={mirror}>Mirror</button>
        <button onClick={reset}>Reset</button>
        <button onClick={()=>dialog.current.close()}>Cancel</button>
        <button className="vm-save" onClick={save}>Save</button>
      </div>
      <FlightPad layout={draft} edit={setDraft}/>
    </dialog>}
  </>;
}
