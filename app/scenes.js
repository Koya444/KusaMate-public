'use strict'
// 取り立て・最後の勝負・夜逃げ・シール袋の場面。結果は本体で確定済みで、ここでは見せるだけ。
const scenes=(()=>{
 const el=id=>document.getElementById(id),host=el('scene'),stuck=el('stuck'),num=n=>n.toLocaleString()
 let timers=[],stuckTimer,memoTimer
 const later=(fn,ms)=>timers.push(setTimeout(fn,ms))
 const snd=(ms,...a)=>later(()=>sounds.play(...a),ms)
 function clear(){timers.forEach(clearTimeout);timers=[];if(!host.hidden)sounds.hush();host.hidden=true;host.replaceChildren()}
 function show(kind,html,ms){
  clear()
  host.className=kind;host.innerHTML=html;host.hidden=false
  host.animate([{opacity:0},{opacity:1}],{duration:220})
  later(()=>host.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}),ms-330)
  later(()=>{clear();host.getAnimations().forEach(a=>a.cancel())},ms-20)
 }
 const line=t=>{const box=host.querySelector('.line');if(box){box.textContent=t;box.animate([{opacity:0,translate:'-50% 4px'},{opacity:1,translate:'-50% 0'}],{duration:220,easing:'ease-out'})}}
 const trio=(p,cls='')=>'<div class="trio '+cls+'">'+[1,0,2].map(h=>stickerArt.hero(h,p)).join('')+'</div>'
 function paid(x){
  show('paid',scenery.field(x.dun%3||3)+'<div class="crow">'+stickerArt.crow()+'</div>'+trio(7)+'<div class="slip"><small>'+x.dun+'回目</small><strong>−'+num(x.cost)+' くさ</strong><i>返済</i></div><div class="line">'+(x.dun%3?'まいど！ ひとうねぶん、まいておきますよ':'まいど！ これで、となり町まで草がつながる')+'</div>',debt.hold.paid)
  later(()=>host.querySelector('.slip').classList.add('done'),900)
  // 太鼓とひと鳴きで登場 → 小銭を払う → 判子 → 記録更新 → 機嫌よく鳴いて帰る
  snd(0,'taiko',.35);snd(60,'crow',.6);snd(3050,'crowfar',.5);snd(450,'payout',.5);snd(1000,'lever',.75)
  if(x.record)snd(2300,'flare',.45)
  later(()=>line((x.record?'★　':'')+'次は '+num(x.next)+' くさ'),2300)
 }
 function stand(x){
  show('stand','<div class="crow">'+stickerArt.crow(false)+'</div>'+trio(4)+'<div class="slip"><strong>あと '+num(x.short)+'</strong></div><div class="line">……まった！ 最後の勝負だ！</div>',debt.hold.stand)
  snd(0,'taiko',.6);snd(150,'crow',.75,{rate:.88});snd(650,'drumroll',.45)
 }
 function keepArt(k){
  if(!k)return ''
  return k.id?wearArt.svg(k.id,k.lv):wearArt.jewel(k.gem)
 }
 // カラスが追ってくるのは、怒っているからではない。落とし物と、つぎの種を届けにくる
 const packet=n=>stickerArt.seed(['さいごの種','ほんとに さいごの種','これで さいごの種'][n-1]||'また さいごの種')
 function flee(x,flights=1){
  const to=stickers.towns[x.to],gift=x.keep?'<div class="keep">'+keepArt(x.keep)+'</div>':''
  show('flee','<div class="moon"></div><div class="roofs"></div><div class="crow">'+stickerArt.crow(false)+(gift||'<div class="keep">'+packet(flights)+'</div>')+'</div>'+trio(5,'run')+'<div class="line">は、払えない……！</div>',debt.hold.flee)
  snd(0,'taiko',.55,{rate:.8})
  // 鳴きながら追ってくる。近づいたり、離れたり
  snd(200,'crow',.8,{rate:.84});snd(2500,'crow',.7,{rate:1.05});snd(3150,'crow',.55,{rate:1.12});snd(4500,'crow',.32,{rate:.96})
  ;[1,0,2].forEach((h,i)=>snd(1450+i*150,'voice'+h,.45,{rate:1.15}))
  // ３匹ぶんの、ぱたぱたした足音
  for(let i=0;i<24;i++)snd(1950+i*150,'stop',.3+(i%3)*.06,{rate:.62+(i%3)*.09})
  snd(3700,'replay',.4)
  later(()=>{host.classList.add('go');line('')},1500)
  // 夜明け前。眠る３匹の枕もとに、そっと置いて、飛んでいく
  later(()=>{
   host.classList.remove('go');host.classList.add('arrive')
   host.style.setProperty('--a',to.sky[0]);host.style.setProperty('--b',to.sky[1])
   host.innerHTML='<div class="night"></div><div class="place">'+vistaArt.scape(x.to,x.rooted?.8:.08)+'</div><div class="ground'+(x.rooted?' rooted':'')+'"></div>'+trio(8)+'<div class="left">'+gift+packet(flights)+'</div><div class="crow">'+stickerArt.crow()+'</div>'
  },5700)
  snd(7000,'grass',.4);snd(7900,'crowfar',.42)
  later(()=>host.classList.add('gone'),7700)
  later(()=>{
   host.classList.add('dawn')
   host.querySelectorAll('.trio img').forEach((img,i)=>img.outerHTML=stickerArt.hero([1,0,2][i],5))
   ;[1,0,2].forEach((h,i)=>sounds.play('voice'+h,.3,{rate:1+i*.05}))
  },9000)
  snd(9100,'sparkle',.25)
  later(()=>{
   host.insertAdjacentHTML('beforeend','<div class="slip"><small>'+(x.record?'★ 耐えた回数':'耐えた回数')+'</small><strong>'+x.dun+' 回</strong></div><div class="line"></div>')
   line(to.name)
  },9700)
 }
 function pack(x){
  show('pack','<div class="bag"><span>シール</span></div><div class="got">'+x.got.map(g=>'<div>'+stickerArt.town(g.town,g.i,g.up??g.finish)+'<small>'+(g.up!=null?'▲ '+stickers.finishes[g.up]:(g.isNew?'NEW ':'')+stickers.finishes[g.finish])+'</small></div>').join('')+'</div><div class="line">'+(x.cost?'−'+num(x.cost)+' くさ':'')+'</div>',debt.hold.pack)
  later(()=>host.classList.add('open'),800)
  snd(0,'paysmall',.3,{rate:1.5});snd(280,'paysmall',.3,{rate:1.65});snd(800,'lever',.4,{rate:1.5})
  const top=Math.max(...x.got.map(g=>g.up??g.finish))
  // 良い仕上げほど派手に
  if(top===0)snd(950,'replay',.3)
  else if(top===1)snd(950,'chance',.45)
  else if(top===2)snd(950,'flare',.5)
  else{snd(950,'impact',.7);snd(1000,'flare',.5)}
  later(()=>line(x.got.map(g=>stickers.info(g.town,g.i).name).join('　／　')),1500)
 }
 function commemorate(ids){
  clearTimeout(stuckTimer)
  const list=ids.map(id=>stickers.memos.find(m=>m.id===id))
  stuck.innerHTML=stickerArt.memo(list[0].id)+'<span><small>記念シール</small>'+list.map(m=>m.name).join('<br>')+'</span>'
  stuck.hidden=false
  stuck.animate([{opacity:0,scale:1.5,rotate:'-9deg'},{opacity:1,scale:1,rotate:'0deg'}],{duration:260,easing:'ease-in'})
  stuckTimer=setTimeout(()=>stuck.hidden=true,3000)
  sounds.play('lever',.5,{rate:1.25,loose:true});setTimeout(()=>sounds.play('replay',.3,{rate:1.2,loose:true}),130)
 }
 host.onclick=clear
 let town,green,waiting=false,growTimer
 // 返した町の景色。返済の場面が閉じてから、目の前で草がのびる
 function grow(s){
  const k=debt.bloom(s),same=green?.town===s.town
  if(same&&green.k===k)return
  const leap=same&&k-green.k>.1,vista=el('vista'),set=()=>el('buddy').style.setProperty('--k',green.k)
  green={town:s.town,k}
  if(!leap){
   if(!same){clearTimeout(growTimer);waiting=false;vista.classList.remove('growing')}
   if(!waiting){set();folk.show(s)}
   return
  }
  clearTimeout(growTimer);waiting=true
  growTimer=setTimeout(()=>{
   waiting=false;vista.classList.add('growing');set();folk.show(s,true)
   if(!s.quiet){sounds.play('grass',.4,{rate:.85});setTimeout(()=>sounds.play('sparkle',.2),350)}
   growTimer=setTimeout(()=>vista.classList.remove('growing'),2400)
  },s.scene&&!s.quiet?debt.hold.paid-250:0)
 }
 mate.listen(s=>{
  const t=stickers.page(s)
  if(town!==t){town=t;el('buddy').dataset.town=t;trail.visit(t)}
  if(s.scene?.type!=='trip'&&s.scene?.type!=='flee')grow(s)
  else setTimeout(grow,1200,s)
  if(!waiting&&!s.scene)folk.show(s)
  if(s.quiet){
   clearTimeout(memoTimer);clearTimeout(stuckTimer);stuck.hidden=true
   if(s.event==='quiet'){clear();onsen.clear();sky.clear()}
   return
  }
  const x=s.scene
  if(x?.type==='trip'){sky.clear();onsen.play(s);if(x.sky)sky.play(debt.hold.trip-60,x.again)}
  else if(x?.type==='paid')paid(x)
  else if(x?.type==='stand')stand(x)
  else if(x?.type==='flee')flee(x,s.flights)
  else if(x?.type==='pack')pack(x)
  else if(x?.type==='burnEnd'){
   if(x.end==='goal')flash(el('cash'),3)
   sounds.play(x.end==='goal'?'flare':'replay',x.end==='goal'?.6:.35,{rate:x.end==='goal'?1:.65,loose:true})
  }
  if(s.event==='win'&&(s.notice||reelRules.windfall(s)))setTimeout(folk.cheer,450)
  if(s.event==='burn')sounds.play(s.burn?'lever':'stop',.5,{loose:true})
  if(s.event==='burnNo')sounds.play('stop',.4,{rate:.6,loose:true})
  // 最後の勝負の間だけ、払うたびにチャリン
  if(s.event==='spin'&&s.burn?.last&&s.pending?.burn&&!debt.free(s))sounds.play('bet',.4,{loose:true})
  if(s.warn)sounds.play('replay',.3,{rate:.7,loose:true})
  if(s.warn)say('あと '+num(s.warn)+' 足りない…')
  // 確定の光や、直前の静けさには重ねない
  if(s.stuck?.length){
   const wait=s.notice==='at'||s.notice==='return'?7000:0,ids=s.stuck
   if(wait)memoTimer=setTimeout(()=>commemorate(ids),wait);else commemorate(ids)
  }
  if(!s.active&&!host.hidden)clear()
 })
 return {clear}
})()
