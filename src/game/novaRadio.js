// Flight-Control starts with eight 4s orders, then eight 3.5s radio calls.
const calls=['missile','shield','hull','kill','clear','beacon','hold','masts'];
export function createRadio(){
  let mission,elapsed,leg,shield,hull,kills,incoming,next=0;
  return game=>{
    const index=game.missionIndex,time=game.missionElapsed;
    if(!Number.isInteger(index)||index<0||index>=8||game.missionStatus!=='active'||!game.hull)return;
    const fresh=index!==mission||time<elapsed;
    const threat=game.shots?.some(s=>s.team==='enemy'&&s.seek==='player');
    const tally=game.salvage?.kills??0;
    let call;
    if(fresh){
      next=time;
      if(time<6){
        next=time+4.25;
        call={offset:index*4,duration:4};
      }
    }else if(time>=next){
      let name;
      if(game.hull<=25&&hull>25)name='hull';
      else if(game.shield<=0&&shield>0)name='shield';
      else if(threat&&!incoming)name='missile';
      else if(index===0&&leg!==game.leg&&game.leg===1)name='masts';
      else if(index===0&&leg!==game.leg&&game.leg===6)name='clear';
      else if(game.linkTime>0&&game.linkTime<.3&&index===0&&game.leg>=1&&game.leg<=3)name='hold';
      else if(index===2&&leg!==game.leg&&game.leg<3)name='beacon';
      else if(tally>kills)name='kill';
      if(name){
        call={offset:32+calls.indexOf(name)*3.5,duration:3.5};
        next=time+5;
      }
    }
    mission=index;elapsed=time;leg=game.leg;shield=game.shield;hull=game.hull;kills=tally;incoming=threat;
    return call;
  };
}
