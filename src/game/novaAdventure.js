export const LIVERIES = [
  {name:'Factory'}, {name:'Solar',body:'#ea4922',trim:'#ffd350',jet:'#ffe070'},
  {name:'Glacier',body:'#3685ca',trim:'#a2fff9',jet:'#57ffff'},
  {name:'Hornet',body:'#343444',trim:'#cdff45',jet:'#bdff36'},
  {name:'Orchid',body:'#ae55cc',trim:'#ffbded',jet:'#ff64e2'},
];
export const MODULES = [
  {id:'engine',name:'Engines',bonus:'+10% speed and thrust'},
  {id:'shield',name:'Shield',bonus:'+30% shield recharge'},
  {id:'guns',name:'Blasters',bonus:'+15% shot damage'},
];
export const PILOT_KEY='nova-frontier-pilot-v1';
export const price=level=>3+level*2;
const count=(x,max)=>Number.isInteger(x)&&x>=0?Math.min(max,x):0;
export function pilotProfile(data){
  const p=data||{};
  const best=[0,1,2].map((_,i)=>Number.isFinite(p.best?.[i])&&p.best[i]>0?p.best[i]:null);
  return {stars:count(p.stars,999999),samples:count(p.samples,511),chapters:count(p.chapters,255),
    cruise:p.cruise!==false,autoGuns:p.autoGuns===true,clearance:p.clearance!==false,
    paint:count(p.paint,LIVERIES.length-1),junior:p.junior===true,best,
    engine:count(p.engine,3),shield:count(p.shield,3),guns:count(p.guns,3)};
}
export function refund(profile){
  const next={...profile};
  for(const {id} of MODULES)while(next[id]>0)next.stars+=price(--next[id]);
  return next;
}
export function upgrade(profile,id){
  if(!MODULES.some(m=>m.id===id)||profile[id]>=3||profile.stars<price(profile[id]))return profile;
  return {...profile,stars:profile.stars-price(profile[id]),[id]:profile[id]+1};
}
export function equippedStats(base,p){
  if(!p||!(p.engine||p.shield||p.guns))return base;
  return {...base,speed:base.speed*(1+p.engine*.1),thrust:base.thrust*(1+p.engine*.1),
    shieldRegen:base.shieldRegen*(1+p.shield*.3),damage:base.damage*(1+p.guns*.15)};
}
