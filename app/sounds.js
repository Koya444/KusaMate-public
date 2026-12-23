'use strict'
// イベントの音。素材は sound/（出典は sound/CREDITS.txt）。
const sounds=(()=>{
 const levels={off:0,small:.3,mid:.6,large:1},pools={},live=new Set()
 let level=0
 for(const name of ['payout','impact','swell','flare','add','addbig','fever','yatta','taiko','drumroll','sparkle','bet','lever','stop','paysmall','replay','voice0','voice1','voice2','chance','crow','crowfar','hit','bighit','miss','down','grass','kyuin','kyuin5','beat','rise'])pools[name]=Array.from({length:name==='stop'?4:2},()=>{
  const a=new Audio('sound/se_'+name+'.mp3')
  a.preload='auto'
  return a
 })
 function fade(a,ms){
  const from=a.volume,t0=performance.now()
  clearInterval(a.fader)
  a.fader=setInterval(()=>{
   const left=1-(performance.now()-t0)/ms
   if(left>0)a.volume=from*left
   else{clearInterval(a.fader);a.pause();live.delete(a)}
  },30)
 }
 // loose：場面が閉じても最後まで鳴らす
 function play(name,vol=.5,{rate=1,loose=false}={}){
  if(!level)return
  const pool=pools[name],a=pool.find(x=>x.paused||x.ended)||pool[0]
  clearInterval(a.fader)
  a.volume=Math.min(1,vol*level);a.preservesPitch=false;a.playbackRate=rate;a.currentTime=0
  if(loose)live.delete(a);else live.add(a)
  a.play().catch(()=>{})
 }
 const hush=(ms=320)=>{for(const a of live)if(!a.paused)fade(a,ms);else live.delete(a)}
 mate.listen(s=>{
  level=s.quiet?0:(levels[s.sound]??levels.mid)
  if(s.quiet&&s.event==='quiet'){
   for(const pool of Object.values(pools))for(const a of pool)if(!a.paused)fade(a,120)
   return
  }
  if(!level||!s.active&&s.event!=='sound')hush(120)
  if(s.event==='sound')play('chance',.5,{loose:true})
 })
 return {play,hush}
})()
