// The main process also guards controls during the freeze, independently of animation frames.
const blackout=(()=>{
 const shutter=document.createElement('div')
 shutter.id='blackout'
 shutter.hidden=true
 shutter.innerHTML='<div></div><span class="point"></span>'
 const compact=!!document.getElementById('box')
 if(compact)shutter.className='round'
 document.body.append(shutter)
 const thaw=document.createElement('div')
 thaw.id='thaw';thaw.hidden=true
 if(compact)document.body.append(thaw)
 // 暗闇が割れる瞬間と、7が止まる瞬間に光って揺れる
 function blast(power,ms){
  if(!compact)return
  thaw.hidden=false;for(const a of thaw.getAnimations())a.cancel()
  thaw.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-out',fill:'forwards'})
  // bodyごと動かすと、固定配置の部品が画面の外へ飛ぶので、部品ごとに揺らす
  for(const id of ['buddy','box','cinema'])document.getElementById(id).animate(Array.from({length:12},(_,i)=>({translate:i%11?(i%2?1:-1)*power*(1-i/12)+'px '+((i%3)-1)*power*.7*(1-i/12)+'px':'0 0'})),Math.min(560,ms))
 }
 let epoch=0,timers=[],audio
 const ice=reelRules.ice
 function chirp(){
  try{
   audio??=new AudioContext()
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
   o.frequency.setValueAtTime(2200,t)
   o.frequency.exponentialRampToValueAtTime(80,t+.16)
   g.gain.setValueAtTime(.0001,t)
   g.gain.exponentialRampToValueAtTime(.075,t+.009)
   g.gain.exponentialRampToValueAtTime(.0001,t+.2)
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.21)
  }catch{}
 }
 function clear(){
  timers.forEach(clearTimeout);timers=[]
  shutter.hidden=true;thaw.hidden=true
  for(const a of shutter.getAnimations({subtree:true}))a.cancel()
 }
 return s=>{
  const start=!s.quiet&&s.active&&!s.pending?.landed&&s.pending?.mode==='freeze'?s.started:0
  if(epoch===start)return
  epoch=start;clear()
  if(!start)return
  const elapsed=Date.now()-start
  const at=(ms,fn)=>timers.push(setTimeout(fn,Math.max(0,ms-elapsed)))
  if(elapsed<ice.title){
   at(ice.out,()=>{
    document.querySelector('dialog[open]')?.close()
    shutter.hidden=false
    if(compact&&s.freezeSound&&Date.now()-start<ice.out+120)chirp()
    const delay=-Math.max(0,Date.now()-start-ice.out)
    shutter.firstChild.animate([
     {transform:'scale(1)',opacity:.64},
     {transform:'scale(1,.018)',opacity:1,offset:.34},
     {transform:'scale(.94,.009)',opacity:1,offset:.53},
     {transform:'scale(.01,.01)',opacity:0}
    ],{duration:340,delay,fill:'forwards'})
    shutter.lastChild.animate([{opacity:0},{opacity:0,offset:.45},{opacity:1,offset:.57},{opacity:0}],{duration:560,delay,fill:'forwards'})
   })
   // 何もない暗闇に、鼓動が２つ。光の点がふくらんで、画面ごと破裂する
   for(const [i,ms] of ice.beats.entries())at(ms,()=>shutter.lastChild.animate([{opacity:0,scale:1},{opacity:1,scale:2+i*1.6,offset:.18},{opacity:.25,scale:1.2+i,offset:.42},{opacity:.8,scale:1.8+i*1.4,offset:.56},{opacity:0,scale:1}],{duration:680,fill:'forwards'}))
   at(ice.title-260,()=>shutter.lastChild.animate([{opacity:.3,scale:1},{opacity:1,scale:7,offset:.55},{opacity:1,scale:190}],{duration:260,easing:'ease-in',fill:'forwards'}))
   at(ice.title,()=>{shutter.hidden=true;blast(8,620)})
  }
  if(!s.pending.hand)ice.stops.forEach((ms,i)=>{if(elapsed<ms)at(ms,()=>blast(3+i*3,260+i*170))})
  if(elapsed<ice.title+reelRules.skill)at(ice.title,()=>impact(document.getElementById('cinema'),s,s.pending.hero,true))
 }
})()
