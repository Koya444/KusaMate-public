'use strict'
const reelRules=(()=>{
 const open=1050,step=300,end=open+12*step,freeze=8600
 // out：消灯　beats：暗闇の鼓動　title：爆発　stops：最後の１つだけ、長くじらす
 const ice={out:480,beats:[1250,2050],title:3000,reverse:4750,unlock:5200,stops:[5700,6500,7800]}
 const curtain=2200,returnHold=4900,skill=1720,skillHit=1830
 // AT確定から黄金草原まで。land：確定音の着地、lead：二次演出の始まり、burst：噴き上がり、end：終わり
 const sure={
  land:n=>190*(n-1)+130,
  // ヌシに勝ったときは、眠って花が咲くのを見せてから始める
  lull:f=>f?.cz&&f.status==='won'?1900:0,
  lead:(n,f)=>Math.max(190*(n-1)+430,f?(f.special?skillHit+900:1000)+sure.lull(f):0),
  drops:n=>(n===5?[0,300,600]:[]).concat([350,720,1090].map(t=>t+(n===5?1250:0))),
  burst:n=>n===5?2850:1600,
  end:n=>n===5?5700:4000
 }
 // 確定音の回数。虹の直撃とフリーズだけ５連
 const calls=(s,grade)=>s.event==='open'&&grade===4||s.event==='win'&&s.result==='freeze'?5:3
 const ceremony=(n,f)=>sure.lead(n,f)+sure.end(n)
 function duration(p){
  if(p.replaying)return revealEnd
  if(p.mode==='freeze')return freeze
  if(p.mode==='aim')return end
  return 1080+delay(p)
 }
 // 残りが多いATの7。回転は増えず、大量のくさが降る（cycle.temper）
 const windfall=s=>s.at>0&&!(s.fight?.king&&s.lastBattleSpin===s.spins)&&!s.added&&!!s.faces?.every(x=>x===4)
 function after(s,p){
  const battle=s.lastBattleSpin===s.spins
  const special=battle&&s.fight?.special
  return Math.max(740,
   s.notice==='upper'?6550:0,
   s.notice==='at'?ceremony(p.mode==='freeze'?5:3,battle?s.fight:null)+150:0,
   s.result?1050:0,windfall(s)?4000:0,p.cue?1060:0,
   p.replaying?1620:0,p.mode==='freeze'?4100:0,
   battle?1250:0,battle&&s.fight.status!=='active'?2450:0,
   special?3320:0,s.notice?2300:0,s.added?2940+850*((s.chain?.length||1)-1):0,
   s.notice==='return'?returnHold:0)
 }
 // The same strip position drives the canvas and the stop decision.
 const position=t=>1-(t-open)/step
 const index=t=>((Math.round(position(t))%3)+3)%3
 const rise=1380,rewind=950,landAt=2170,revealEnd=2990
 // Upgrade any saved spin from the old fake-out without rerolling its result.
 function restore(p){
  if(!p?.decoy)return
  const x=p.faces[0]
  if(p.faces.every(v=>v===x))p.decoy=[x,x,(x+1)%3]
  else{
   delete p.decoy
   if(p.replaying){delete p.replaying;p.held=0}
  }
 }
 function shown(p,t){return p.decoy&&(!p.replaying||t<landAt)?p.decoy:p.faces}
 function delay(p){return p.mode?0:(p.from?rise:0)+(p.cue?490:0)}
 function mask(p,t){
  if(p.replaying)return t<rewind||t>=landAt?7:3
  t-=delay(p)
  if(p.hand)return p.held||0
  const stops=p.mode==='freeze'?ice.stops:[680,850,p.mode==='aim'?end:1030]
  return stops.reduce((m,ms,i)=>t>=ms?m|(1<<i):m,p.held||0)
 }
 function canStop(p,t,i){
  if(!p?.hand||p.replaying||!Number.isInteger(i)||i<0||i>2||(p.held&(1<<i)))return false
  if(t<(p.mode==='freeze'?ice.unlock:p.cue&&!p.mode?1280+(p.from?rise:0):320))return false
  return p.mode!=='aim'||i!==2||(t>=open&&(p.held&3)===3)
 }
 function press(p,t,i){
  if(!canStop(p,t,i))return false
  if(p.mode==='aim'&&i===2)land(p,t)
  p.held|=1<<i
  return true
 }
 function land(p,t){
  if(p?.mode!=='aim'||(!p.hand&&(t<open||t>=end)))return false
  const delta=index(t)
  p.faces[2]=(p.faces[0]+delta)%3
  if(delta===0)Object.assign(p,p.triple)
  if(delta===2)Object.assign(p,p.other)
  p.mode=delta===0?'perfect':'miss'
  return true
 }
 return {windfall,sure,calls,ceremony,ice,curtain,returnHold,skill,skillHit,duration,after,restore,rise,rewind,landAt,revealEnd,shown,delay,mask,canStop,press,open,step,end,freeze,position,index,land}
})()
if(typeof module!=='undefined')module.exports=reelRules
