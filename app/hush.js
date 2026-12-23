'use strict'
// 前兆・答えの直前の静けさ・確定の光。言葉は使わず、空の色と仲間の数と光だけで見せる。
const hushView=(()=>{
 const el=id=>document.getElementById(id),body=document.body
 const veil=el('hush'),sure=el('sure'),mist=el('brewing'),mates=[...mist.querySelectorAll('img')]
 let ready,off,grade=0
 // ATが確定したときだけ光る。ほかの場面では絶対に使わない
 // 音の「ｷｭｲ」に合わせて n 回またたき、最後に大きく開く
 function confirm(n){
  clearTimeout(off)
  const beat=190,land=reelRules.sure.land(n)
  sure.replaceChildren(...Array.from({length:n+2},(_,i)=>{
   const ring=document.createElement('i'),last=i>=n-1
   ring.style.animationDelay=(last?land+(i-n+1)*130:i*beat+60)+'ms'
   if(!last)ring.className='small'
   return ring
  }))
  sure.hidden=false
  for(const a of sure.getAnimations())a.cancel()
  for(let i=0;i<n-1;i++)sure.animate([{background:'#fff0'},{background:'#fff3',boxShadow:'inset 0 0 24px 8px #ffe25a',offset:.35},{background:'#fff0'}],{duration:170,delay:i*beat+30})
  sure.animate([{background:'#fff',boxShadow:'inset 0 0 0 4px #fff'},{background:'#fffd',offset:.09},{background:'#fff0',boxShadow:'inset 0 0 26px 7px #ffe25a',offset:.3},{boxShadow:'inset 0 0 20px 5px #ff5ab8',offset:.62},{background:'#fff0',boxShadow:'inset 0 0 0 0 #fff0'}],{duration:1500,delay:land})
  off=setTimeout(()=>{sure.hidden=true},land+1500)
 }
 mate.listen(s=>{
  const b=s.active||s.brew?s.brew:null
  mist.dataset.step=b?.step||0
  body.dataset.brew=b?b.grade:''
  mates.forEach((img,i)=>{
   if(b)img.src=sprites[(s.hero+1+i)%3][s.hush?5:b.step>=3?4:0].src
   img.classList.toggle('here',!!b&&b.step>=i+2)
  })
  body.classList.toggle('hush',!!s.hush)
  veil.dataset.kind=s.hush||''
  if(s.event==='hush'){
   clearTimeout(ready)
   veil.hidden=false;veil.classList.remove('ready')
   ready=setTimeout(()=>veil.classList.add('ready'),1200)
  }
  if(!s.hush){clearTimeout(ready);veil.hidden=true}
  if(s.quiet){
   if(s.event==='quiet'){clearTimeout(off);sure.hidden=true;grandView.clear()}
   grade=s.brew?.grade||0
   return
  }
  if(s.event==='win'&&s.notice==='at'||s.event==='open'&&s.notice==='at'||s.event==='reveal'&&s.notice==='return'){
   const n=reelRules.calls(s,grade)
   confirm(n);grandView.play(s,n,s.event==='win'&&s.lastBattleSpin===s.spins?s.fight:null)
  }else if(s.event==='win'&&s.notice!=='upper'&&(s.result==='freeze'||reelRules.windfall(s)))grandView.fever(s)
  else if(s.event==='spin'||!s.active)grandView.clear()
  grade=s.brew?.grade||0
  if(!s.active)sure.hidden=true
 })
 return {confirm}
})()
