import {signalRoute} from './novaSignals.js';
import {MISSIONS, normalizeStoryChoices} from './novaSim.js';
import {SHIP_CATALOG} from './novaShips.js';

export const SAVE_KEY='nova-frontier-progress-v1';
export const DEFAULT_PROGRESS=Object.freeze({unlocked:0,started:false,difficulty:'extreme',checkpoint:null,ship:'spectre',completed:false,choices:{}});

export function normalizeProgress(value){
  const p=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
  const chapter=Number(p.unlocked);
  const unlocked=Number.isFinite(chapter)?Math.max(0,Math.min(MISSIONS.length-1,Math.floor(chapter))):0;
  const ship=SHIP_CATALOG.some(s=>s.id===p.ship&&s.playable)?p.ship:'spectre';
  return {unlocked,ship,started:p.started===true,difficulty:['easy','medium','hard','extreme'].includes(p.difficulty)?p.difficulty:value==null?'extreme':'medium',checkpoint:unlocked>=3?signalRoute(p.checkpoint):null,completed:p.completed===true,choices:normalizeStoryChoices(p.choices)};
}

export function mergeProgress(current,patch){
  const old=normalizeProgress(current),next=patch&&typeof patch==='object'?patch:{};
  return normalizeProgress({...old,...next,unlocked:Math.max(old.unlocked,Number(next.unlocked)||0),choices:{...old.choices,...next.choices}});
}
