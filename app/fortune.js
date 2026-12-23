'use strict'
const fortune=(()=>{
 // Cumulative internal lottery cutoffs: 777, other triples, pairs, then misses.
 const phases=[
  {name:'昼',seven:2,triple:18,pair:54},
  {name:'夕暮れ',seven:3,triple:30,pair:65},
  {name:'夜',seven:6,triple:55,pair:85}
 ]
 function next(phase,age,draw,nightExit=22){
  const advance=phase===0?(age>=14||age>=8&&draw(4)===0):phase===1?age>=3:age>=10||age>=2&&draw(100)<nightExit
  return advance?{phase:(phase+1)%3,age:0}:{phase,age}
 }
 // Weights out of 10,000 spins. Rows: 777, triple, pair, miss.
 // Columns: rainbow, red, green, blue. Remainder carries no cue.
 const weights=[
  [[99,60,15,6],[0,390,245,74],[0,60,440,420],[1,90,700,1500]],
  [[99,110,40,10],[0,600,360,110],[0,100,500,510],[1,90,600,1170]],
  [[99,280,100,20],[0,1410,630,150],[0,210,470,280],[1,100,400,550]]
 ]
 // 何も起きていない通常時用。当たりやすさの比率は同じまま、予告そのものを減らす
 const quiet=[[30,4,2],[195,61,18],[30,110,105],[45,175,375]]
 function murmur(row,ticket){
  for(const [i,n] of quiet[row].entries()){
   if(ticket<n)return 3-i
   ticket-=n
  }
  return 0
 }
 function bucket(phase,row){
  const {seven,triple,pair}=phases[phase]
  return [seven,triple-seven,pair-triple,100-pair][row]*100
 }
 function cue(phase,row,ticket){
  for(const [i,n] of weights[phase][row].entries()){
   if(ticket<n)return 4-i
   ticket-=n
  }
  return 0
 }
 function show(p,draw){
  // The final cue and payout are already fixed. Never override a skill stop.
  if(p.mode||!p.cue||p.cue===4)return
  if(p.cue===3&&draw(2)===0)p.from=draw(2)===0?1:2
  if(!p.whiff&&p.faces.every(v=>v===p.faces[0])&&draw(4)===0){
   const x=p.faces[0]
   p.decoy=[x,x,(x+1)%3]
  }
 }
 return {phases,next,cue,murmur,bucket,show}
})()
if(typeof module!=='undefined')module.exports=fortune
