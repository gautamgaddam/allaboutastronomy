import {integrityVisible} from './novaInstruments.js';
import React from 'react';

// Small bitmap lettering stays sharp at the two HUD scales.
const glyphs={
  V:'88888888885020',O:'70888888888870',I:'f82020202020f8',D:'f08888888888f0',
  S:'7c88807008887c',C:'78848080808478',R:'f88888f8a09088',A:'708888f8888888',P:'f08888f0808080',
  H:'888888f8888888',E:'f88080f08080f8',T:'f8202020202020',
  0:'708898a8c88870',1:'20602020202070',2:'708808102040f8',3:'f00808700808f0',4:'10305090f81010',
  5:'f88080f00808f0',6:'708080f0888870',7:'f8081020404040',8:'70888870888870',9:'70888878080870'
};
export function Pixel({text,logo=false}){
  let path='';
  [...text].forEach((ch,i)=>{
    for(let y=0;y<7;y++){
      const row=parseInt(glyphs[ch].slice(y*2,y*2+2),16);
      for(let x=0;x<5;x++)if(row&(128>>x))path+='M'+(i*6+x)+' '+y+'h1v1h-1Z';
    }
  });
  return <svg aria-hidden="true" width={text.length*12-2} height="14" viewBox={'0 0 '+(text.length*6-1)+' 7'} shapeRendering="crispEdges">
    {logo&&<defs><linearGradient id="vx-brass" x2="0" y2="1">
      {['#fff2bf','#ffca38','#ff831a','#ea4021'].map((color,i)=><stop key={i} stopColor={color} offset={i/3}/>)}
    </linearGradient></defs>}
    <path d={path} fill={logo?'url(#vx-brass)':'currentColor'}/></svg>
}
export function FlightGauges({game,hud,details}){
  const {shield,hull,heat}=hud;
  const scrap=game.salvage?.scrap||0, chain=(game.salvage?.kills||0)%3;

  return <>
    <div className="vx-pilot" aria-label={'Scrap '+scrap}>
      <div className="vx-plate">
        <svg viewBox="0 0 20 20" width="40" height="40" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#bb3c20" d="M2 6h2V3h3V1h6v2h3v3h2v10h-3v3H5v-3H2Z"/>
          <path fill="#ff8222" d="M3 6h2V4h2V2h6v2h2v2h2v6H3Z"/>
          <path fill="#fff2bf" d="M9 2h2v5H9zM1 9h2v5H1zm16 0h2v5h-2zM7 16h6v2H7z"/>
          <path fill="#100f20" d="M4 7h12v6h-3v2H7v-2H4z"/>
          <path fill="#62f3ff" d="M5 8h10v2h-3v1H6v-1H5z"/>
          <path fill="#fff" d="M6 8h4v1H6z"/>
        </svg>
        <div><Pixel text="SCRAP"/><Pixel text={String(scrap).padStart(5,'0')}/></div>
      </div>
      <div className="vx-plate vx-heat" data-hot={heat>=80}>
        <Pixel text="HEAT"/><span aria-label={'Gun heat '+Math.round(heat)+'%'}><i style={{width:heat+'%'}}/></span>
      </div>
      <div className="vx-score" title="Three ship kills activate your module">
        {game.moduleId||'Reforge'} {chain}/3
      </div>
    </div>
    <div className="vx-integrity" data-show={integrityVisible(game,details)} data-critical={hull<=25}>
      {[['Shield',shield],['Hull',hull]].map(([name,value])=>
        <div key={name} role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}>
          <i style={{height:value+'%'}}/><b>{name} {Math.ceil(value)}%</b>
        </div>)}
    </div>
  </>
}
