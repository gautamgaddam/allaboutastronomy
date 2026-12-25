// Salvage is per sortie. Every third direct ship kill triggers the fitted module.
export const modules={
  Reforge:'Restore 25 shield',
  Afterburn:'Refill boost and vent heat',
  Spitfire:'Rapid fire for 6 seconds'
};
export function awardSalvage(s,e){
  if(e.hitBy!=='player')return;
  const tally=s.salvage??={kills:0,scrap:0,intercepts:0,links:0};
  if(e.role==='torpedo'){tally.intercepts++;return;}
  if(e.role==='generator'){tally.links++;return;}
  tally.kills++;
  tally.last=e.command?50:10;
  tally.scrap+=tally.last;
  if(tally.kills%3)return;
  s.arsenal.ammo=Math.min(6,s.arsenal.ammo+1);
  switch(s.moduleId){
    case 'Afterburn':s.boost=100;s.heat=0;break;
    case 'Spitfire':s.rapidSeconds=Math.max(s.rapidSeconds||0,6);break;
    default:s.shield=Math.min(s.maxShield,s.shield+25);
  }
}
const escortSafe=s=>s.entities.filter(e=>e.role==='escort').every(e=>e.hull>=e.maxHull*.75);
const challenges=[
  ['Trigger your module with three ship kills',s=>s.salvage?.kills>=3],
  ['Bring every transport home with 75% hull',escortSafe],
  ['Slip past every sensor without an alarm',s=>!s.alarmsRaised],
  ['Collect 30 scrap on the beacon run',s=>s.salvage?.scrap>=30],
  ['Finish the infiltration with 80% hull',s=>s.hull>=80],
  ['Shoot down a siege torpedo',s=>s.salvage?.intercepts>0],
  ['Destroy both shield generators yourself',s=>s.salvage?.links===2],
  ['Bring the convoy through with 75% hull',escortSafe]
];
export function contract(s){
  const [label,met]=challenges[s.missionIndex];
  return {label,earned:Boolean(met(s))};
}
