'use strict'
// 普段の遊びの効果音：リール・払い出し・予告・草むら・戦闘・AT・操作。
// 取り立てなどの場面の音は scenes.js、音量は sounds.js が受け持つ。
const se=(()=>{
 let timers=[],ticker,spinKey='',mask=0,now
 const play=(name,vol,rate=1)=>sounds.play(name,vol,{rate})
 const later=(ms,fn)=>timers.push(setTimeout(fn,ms))
 const snd=(ms,...a)=>ms>0?later(ms,()=>play(...a)):play(...a)
 function clear(){timers.forEach(clearTimeout);timers=[]}
 // scope：scene=場面だけ、play=戦闘や予告も、all=リールの音も
 const wide=s=>(s.seScope??'all')!=='scene',reelsOn=s=>(s.seScope??'all')==='all'
 // 確定音。ｷｭｲｷｭｲｷｭｲｰﾝ（虹の直撃だけ５連）。着地するまでの時間を返す。ATが確定したときだけ使う
 function sure(rainbow){play(rainbow?'kyuin5':'kyuin',.95);return reelRules.sure.land(rainbow?5:3)}
 // 二次演出：１匹ずつ着地して、最後に全部が噴き上がる
 function grand(s,n,f){
  const t0=reelRules.sure.lead(n,f),drops=reelRules.sure.drops(n),t=t0+reelRules.sure.burst(n),order=[(s.hero+1)%3,(s.hero+2)%3,s.hero]
  drops.forEach((ms,i)=>{
   const close=drops.length>3&&i<3
   snd(t0+ms,close?'bighit':'taiko',close?.4:.45+.08*(i%3),close?1+i*.12:.9+(i%3)*.12);snd(t0+ms+60,'voice'+order[i%3],.4,1+.06*(i%3))
  })
  // 祝うのは曲（bgm.js が同じ瞬間に、一番盛り上がる所から流す）。ここは、タメと一撃だけ
  if(n===5)snd(t0+500,'swell',.5)
  snd(t-1100,'swell',.6);snd(t,'impact',.95);snd(t+140,'payout',.4);snd(t+1000,'payout',.36,1.12)
  // 突入も引き戻しも、噴き上がりに３匹の喜ぶ声を重ねる。言葉も出だしも、わざとそろえない（そろえると機械っぽい）
  snd(t+240,'yatta',.85)
  snd(t0+reelRules.sure.end(n)-650,'sparkle',.4,1.2)
 }
 // 何も起きていない間は、ごく小さく。静けさがあるから、違和感に気づける
 const calm=s=>!(s.at||s.back||s.brew||s.fight?.status==='active')
 const soft=s=>calm(s)?.4:1
 // 止まった瞬間を見て鳴らすので、手動停止・目押し・逆回転でもずれない
 function watch(){
  const p=now?.pending
  if(!p||!now.active)return clearInterval(ticker)
  const m=reelRules.mask(p,Date.now()-now.started)
  for(let i=0;i<3;i++)if(m>>i&1&&!(mask>>i&1)){
   // フリーズの7は、ひとつ止まるごとに重く、高く
   if(p.mode==='freeze'&&wide(now)){const n=((m&(2<<i)-1).toString(2).match(/1/g)||[]).length;play('impact',.6+.13*n,.8+.12*n);play('hit',.5,.9+.1*n)}
   else if(reelsOn(now))play('stop',.34*soft(now),1-.05*i)
  }
  mask|=m
  if(mask===7)clearInterval(ticker)
 }
 function notice(c){
  if(c===1)snd(60,'replay',.22,1.15)
  else if(c===2)snd(60,'chance',.32)
  else if(c===3){snd(0,'taiko',.42,1.12);snd(220,'voice'+now.hero,.3)}
  else if(c===4){snd(0,'flare',.55)}
 }
 function spin(s){
  const p=s.pending,key=s.spins+':'+Number(!!p.replaying)
  if(spinKey===key)return
  spinKey=key;clear();mask=p.held||0
  const past=Date.now()-s.started
  if(past>400)mask|=reelRules.mask(p,past) // 途中から見たときは、済んだ音を鳴らさない
  else{
   if(p.replaying){
    if(wide(s)){snd(reelRules.rewind,'lever',.45,.8);snd(reelRules.landAt,'chance',.45)}
   }else{
    if(reelsOn(s))play('lever',.24*soft(s))
    if(wide(s)&&p.mode==='freeze'){
     const ice=reelRules.ice
     for(const ms of ice.beats)snd(ms,'beat',.95)
     snd(ice.title-1100,'swell',.8)
     snd(ice.title,'impact',1);for(const h of [0,1,2])snd(ice.title+330+h*150,'voice'+(p.hero+1+h)%3,.45,1.05+.06*h)
     snd(ice.title+90,'flare',.6)
     if(!p.hand)snd(ice.stops[2]-1100,'swell',.85)
    }else if(wide(s)&&p.from){notice(p.from);later(reelRules.rise,()=>notice(3))}
    else if(wide(s))notice(p.cue)
    if(wide(s)&&p.mode==='aim')snd(reelRules.open,'replay',.32,1.3)
   }
  }
  clearInterval(ticker);ticker=setInterval(watch,25)
 }
 function fight(s,f){
  const hit=f.special?reelRules.skillHit:0
  if(f.special){play('chance',.42,.85);snd(260,'voice'+f.actor,.42,1.05);snd(620,'voice'+f.actor,.34,1.2)}
  if(f.missed)snd(hit+180,'miss',.4)
  else snd(hit+180,f.special||f.damage>=60?'bighit':'hit',f.special?.7:.5)
  if(f.status==='won'){snd(hit+480,'down',.45);snd(hit+720,'flare',.4);snd(hit+1000,'payout',.36)}
  else{
   if(f.hit)snd(hit+600,'hit',.3,.8)
   if(f.status==='lost'){snd(hit+900,'down',.4,.85);snd(hit+1200,'replay',.3,.6)}
  }
  return hit
 }
 function win(s){
  const f=s.fight,turn=f&&f.turn&&s.lastBattleSpin===s.spins,same=s.faces.every(x=>x===s.faces[0]),pair=new Set(s.faces).size===2
  // 決着がATにつながるときは、確定音を主役にして、攻撃は着地の一発だけ
  const won=s.notice==='at'
  const n=reelRules.calls(s)
  if(won){const land=sure(n===5);snd(Math.max(land,f?.special?reelRules.skillHit+180:0),'bighit',.5)}
  const wait=!turn?0:won?(f.special?reelRules.skillHit:0)+1300:fight(s,f)+(f.status==='active'?0:1300)
  // 「フィーバー！！」と叫ぶのは、豊穣ラッシュに突入した瞬間だけ
  if(s.notice==='rush')snd(260,'fever',1)
  if(s.notice==='upper'){
   const lead=f.special?2600:1000
   snd(lead,'swell',.48);snd(lead+720,'flare',.64)
   for(let i=0;i<3;i++)snd(lead+970+i*175,'sparkle',.36,.85+i*.2)
   snd(lead+1640,'addbig',.6);snd(lead+2180,'yatta',.5)
  }
  else if(s.result==='freeze'&&won){}
  else if(s.result==='freeze'){snd(0,'flare',.6);for(let i=0;i<3;i++)snd(180+i*170,'voice'+(s.hero+1+i)%3,.45,1.1+.06*i);for(let i=0;i<4;i++)snd(250+i*620,'payout',.55-.06*i,1+i*.06)}
  else if(reelRules.windfall(s)){
   snd(0,'impact',.9);snd(90,'flare',.6);for(let i=0;i<5;i++)snd(220+i*560,'payout',.62-.05*i,1+i*.07)
   snd(1300,'sparkle',.4,1.2)
  }
  else if(same&&s.faces[0]===4){if(s.notice!=='rush'&&!s.added)snd(0,'impact',.8);snd(250,'payout',.45)}
  else if(!turn&&s.amount){
   if(s.result==='perfect'){snd(0,'flare',.45);snd(180,'payout',.4)}
   else if(same){snd(0,'chance',.34*soft(s));snd(150,'payout',.42*soft(s))}
   else if(pair&&reelsOn(s))snd(0,'paysmall',.32*soft(s))
  }
  // ヌシが眠り、種がとんで、花が咲く
  const lull=turn?reelRules.sure.lull(f):0
  if(lull&&won){const t=(f.special?reelRules.skillHit:0)+520;snd(t,'voice0',.2,.5);snd(t+140,'rise',.28,1.2);snd(t+900,'grass',.5,.9);snd(t+980,'sparkle',.4,.9)}
  if(s.find?.spin===s.spins){snd(wait+lull+250,'sparkle',.26,1.2);snd(wait+lull+300,'replay',.28,1.25)}
  // ATの節目
  if(s.notice==='at')grand(s,n,f)
  else if(s.notice==='rush')snd(0,'impact',.95)
  else if(s.added){
   // 連鎖するたびに音が上がり、大きい上乗せほど派手になる
   let sum=0
   ;(s.chain?.length?s.chain:[s.added]).forEach((n,i)=>{
    sum+=n
    // 駆け上がって、数字が叩きつけられる瞬間（harvest.slam）に炸裂する
    const at=i*850,last=i===(s.chain?.length||1)-1,big=n>=30||last&&(sum>=30||same&&s.faces[0]===4||s.notice==='rushEnd')
    if(big)snd(at,'addbig',1)
    else snd(at,'add',.8+.04*Math.min(5,i),Math.min(1.35,1+i*.06))
    if(!big&&sum>=10)snd(at+360,'flare',.5,Math.min(1.4,1+i*.06))
    snd(at+470,'payout',big?.6:.45,1+Math.min(.3,i*.05))
    if(big&&last)snd(at+1250,'payout',.5,1.15)
   })
  }
  if(s.notice==='end')snd(250,'replay',.34,.62)
  if(s.notice==='failed')snd(wait+100,'replay',.32,.55)
  if(s.notice==='curtain')snd(150,'taiko',.4,.7)
  // 前兆：一歩ごとに、低い音がせり上がる
  if(s.brew)snd(wait+80,'rise',.22+.09*s.brew.grade,.8+.1*s.brew.step)
 }
 mate.listen(s=>{
  const before=now
  now=s
  if(s.quiet||!s.active){clear();clearInterval(ticker);spinKey='';return}
  if(s.pending&&['spin','revive'].includes(s.event))spin(s)
  // 最後の１つを手で止めると、すぐ結果に進むので、ここで止まる音を鳴らす
  if(s.event==='win'&&before?.pending&&mask!==7&&s.result!=='freeze'&&reelsOn(s)){play('stop',.34*soft(s),.9);mask=7}
  if(!wide(s)){if(s.event==='win')clear();return}
  if(s.event==='win'){clear();win(s)}
  // 答えの直前は、ほかの音を全部止めて、心音だけ
  if(s.event==='hush'){
   clear();sounds.hush(180)
   for(let i=0;i<10;i++)snd(420+i*980,'beat',i<4?.75:.5)
  }
  if(s.event==='open'){
   clear();sounds.hush(60)
   if(s.notice==='at'){
    const rainbow=before?.brew?.grade===4
    sure(rainbow);grand(s,rainbow?5:3)
   }
   else if(s.notice==='cz'){play('taiko',.7);snd(420,'drumroll',.3)}
   else play('replay',.26,.6)
  }
  if(s.event==='rustle'){
   clear()
   for(const at of [0,s.rustle===2?1410:1040])snd(at,'grass',at&&s.rustle===2?.6:.4,at?1.1:1)
   snd(540,'replay',.24,1.35)
   if(s.rustle===2)snd(1450,'chance',.4,1.2)
  }
  if(s.event==='uncover'){
   clear()
   if(s.notice==='cz'){play('taiko',.6);snd(420,'drumroll',.3)}
   else if(s.notice==='encounter')play('taiko',.42,1.15)
   else play('replay',.24,.7)
  }
  if(s.event==='reveal'){
   clear()
   if(s.notice==='return'){sure(false);grand(s,3)}
   else if(s.hint)play('sparkle',.4,s.hint==='nap'||s.hint==='bath'?.86:1.16)
   else play('replay',.32,.55)
  }
  if(before&&s.event==='switch')play('voice'+s.hero,.4)
  if(s.event==='gear'){play('lever',.4,1.15);snd(120,'chance',.32,1.1)}
  if(s.event==='quest')play('replay',.3,.7)
 })
 return {clear}
})()
