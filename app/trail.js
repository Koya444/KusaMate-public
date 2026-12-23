'use strict'
const trail=(()=>{
 const el=id=>document.getElementById(id)
 const stage=el('buddy'),walk=el('walker'),enemy=el('rival'),hp=el('vitals')
 const stops=[...el('fieldStops').children]
 const layer=(name,art)=>'<div class="'+name+'">'+('<svg viewBox="0 0 300 160" preserveAspectRatio="none">'+art+'</svg>').repeat(2)+'</div>'
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const dots=repeat(26,i=>'<circle cx="'+(i*67%300)+'" cy="'+(i*31%76+6)+'" r="'+(.6+i%3*.35)+'"/>')
 const hills='<path fill="var(--ridge)" d="M0 78L33 52 45 59 86 32 138 81 182 49 200 60 238 41 300 78V120H0Z"/><path fill="#fff9dc" opacity=".7" d="M61 49L86 32 105 50 88 44 81 50 75 45Z"/><path fill="var(--hill)" d="M0 86Q70 46 150 86T300 86V120H0Z"/>'
 const grove=repeat(20,i=>'<g transform="translate('+(i*15+7)+' 103) scale('+(0.48+(i*7%11)/20)+')"><path fill="var(--wood)" d="M-16 0L-8 -17H-13L-5 -30H-9L0 -54 10 -30H6L14 -17H9L17 0Z"/><path fill="#fff" opacity=".14" d="M0 -54L0 -7 -13 -2 -6 -17 -10 -17 -4 -31 -7 -31Z"/></g>')
 const path='<path fill="var(--meadow)" d="M0 98Q55 88 150 98T300 98V160H0Z"/><path fill="var(--road)" d="M0 112Q75 106 150 112T300 112V137H0Z"/>'+repeat(32,i=>'<ellipse cx="'+(i*53%300)+'" cy="'+(115+i*7%17)+'" rx="'+(i%4+1)+'" ry=".95" fill="#713723" opacity=".18"/>')
 const grass='<path fill="var(--verge)" d="M0 133Q72 125 150 133T300 133V160H0Z"/>'+repeat(27,i=>'<g transform="translate('+(i*11+6)+' '+(139+i*7%20)+')"><path d="M0 1Q-7 -2 -6 -9L0 -4 5 -12 3 -2Z" fill="var(--grass)"/>'+(i%3?'':'<circle cy="-9" r="3.3" fill="'+(i%2?'#fff6d1':'#ffd05d')+'"/><circle cy="-9" r="1.4" fill="#ea915a"/>')+'</g>')
 el('vista').innerHTML='<span></span><svg viewBox="0 0 300 160" class="stars">'+dots+'</svg>'+layer('peaks',hills)+layer('pine',grove)+layer('road',path)+layer('flowers',grass)
 let current,prevRun=-1,vanish
 const mode=el('fieldMode')
 mode.onclick=()=>mate.act('fieldMode')
 stops.forEach((btn,index)=>{
  btn.onpointerdown=btn.onclick=e=>{
   if((e.type==='click'?e.detail!==0:e.button!==0)||btn.disabled)return
   mate.act({type:'brake',index,spin:current.spins,run:current.run})
  }
 })
 function brakes(s,t){
  const p=s.pending
  stops.forEach((btn,i)=>{
   btn.disabled=!s.active||!p?.hand||!reelRules.canStop(p,t,i)
   btn.classList.toggle('aiming',i===2&&!btn.disabled&&p.mode==='aim')
  })
 }
 let stepMotion
 function step(){
  if(current?.quiet)return
  stepMotion?.cancel()
  stepMotion=walk.animate([{translate:'0 0'},{translate:'2px -3px',offset:.4},{translate:'0 0'}],180)
 }
 function details(s,f,active){
  const box=el('report'),charge=el('charge'),skill=battle.skills[s.hero]
  if(!s.eventOpen||s.view!=='mini'||s.event==='spin'||s.event==='win')box.hidden=true
  charge.hidden=!active
  if(!s.eventOpen)return
  el('retreat').hidden=!active||!!f?.king||!!s.pending?.replaying
  if(active){
   const n=f.gauge[s.hero],e=battle.opponent(f.id,f.tier,f.elite),v=gear.total(s)
   charge.textContent=n===2?'★':n===1?'◆◇':'◇◇'
   charge.classList.toggle('primed',n===2)
   charge.title=skill.name+'まであと'+(3-n)+'回命中'
   el('reportTitle').textContent=e.name+'　HP '+f.left+'/'+(f.maxLife||e.hp)
   el('numbers').textContent='味方 '+f.hp+'/40　攻 '+(v.atk+(f.cz&&f.charm?27:f.cz||f.king?12:0))+'　守 '+v.def
   el('moveInfo').textContent=skill.name+'（あと'+(3-n)+'回）　'+skill.detail
  }else{
   el('reportTitle').textContent=s.back?'残照　残り '+s.back+'G':s.rush?'豊穣ラッシュ　残り '+s.rush+'G':(s.upper?'天穹草原':'黄金草原')+'　残り '+s.at+'G'
   el('numbers').textContent='AT獲得　'+s.atTotal+' くさ'
   el('moveInfo').textContent=s.back?'777で12G復帰。最終回転は救済抽選あり。':s.upper&&s.at>30?'上乗せは1Gにつき300くさに換算':s.rush?'ATを消費せず毎回上乗せ。計 ＋'+s.rushTotal+'G':s.upper?'配当10倍・残り上限50G':s.challenged?'黄金草原・配当５倍':'黄金獣を倒すと上位ATへ。配当５倍。'
  }
 }
 function attack(f){
  if(current.quiet){
   if(f.status==='won')enemy.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'})
   return
  }
  const delay=f.special?reelRules.skillHit:0
  if(f.special)finisher(el('magic'),f)
  walk.animate([{translate:'0 0'},{translate:'-7px 2px',offset:.2},{translate:'55px -10px',rotate:'10deg',offset:.5},{translate:'0 0'}],{duration:470,delay})
  const damage=el('damage')
  damage.textContent=f.missed?'':'−'+f.damage
  damage.animate([{opacity:0,scale:1.7},{opacity:1,scale:1,offset:.17},{opacity:1,translate:'0 -7px',offset:.72},{opacity:0,translate:'0 -18px'}],{duration:770,delay:delay+185})
  if(!f.missed)el('strike').animate([{opacity:0,scale:.2},{opacity:1,scale:1.15,rotate:'-14deg',offset:.38},{opacity:0,scale:1.45}],{duration:290,delay:delay+165})
  const moves=f.missed?[{translate:'0 0'},{translate:'14px -24px'},{translate:'0 0'}]:[{translate:'0 0'},{translate:'14px -5px',filter:'brightness(2)'},{translate:'-3px 0'},{translate:'0 0'}]
  enemy.animate(moves,{duration:305,delay:delay+175})
  if(f.status==='won'){
   enemy.animate([{opacity:1},{opacity:0,translate:'36px -30px',rotate:'40deg',scale:.4}],{duration:340,delay:delay+450,fill:'forwards'})
  }else if(f.hit){
   enemy.animate([{translate:'0 0'},{translate:'-47px -6px'},{translate:'0 0'}],{duration:295,delay:delay+465})
   walk.animate([{translate:'0 0'},{translate:'-9px 0',filter:'brightness(1.5)'},{translate:'0 0'}],{duration:220,delay:delay+600})
  }
 }
 function update(s){
  current=s
  const f=s.fight,active=battle.active(s),cz=active&&f.id===2
  details(s,f,active)
  const hit=s.event==='win'&&s.lastBattleSpin===s.spins&&f?.turn
  stage.dataset.sky=s.rush?'rush':s.at?'gold':s.back?1:s.pending?.phase??s.phase??0
  stage.classList.toggle('moving',!!s.active&&!s.rustle&&!active&&!s.hush&&!(s.brew?.step>=3)&&!s.pending?.replaying&&s.pending?.mode!=='freeze')
  stage.classList.toggle('paused',!s.active)
  stage.classList.toggle('fighting',active)
  mode.hidden=!cz
  mode.textContent=s.fieldHand?'手動':'AUTO'
  mode.title=s.fieldHand?'自動停止に切替':'手動停止に切替'
  const manual=cz&&s.fieldHand&&!s.pending?.replaying
  el('fieldStops').hidden=!manual
  el('box').classList.toggle('hands',manual)
  if(manual)brakes(s,Date.now()-s.started)
  if(active||hit){
   if(prevRun!==s.run){
    clearTimeout(vanish)
    enemy.getAnimations().forEach(a=>a.cancel())
    enemy.innerHTML=foe(f.id,f.tier,f.elite)
    enemy.hidden=false
    enemy.dataset.tier=f.id===2?f.tier:''
    enemy.dataset.size=f.id===2?'boss':f.elite?'elite':'small'
    if(!s.quiet)enemy.animate([{translate:'64px 10px',opacity:0},{translate:'-7px -16px',opacity:1,offset:.6},{translate:'0 0'}],470)
    prevRun=s.run
   }
   const e=battle.opponent(f.id,f.tier,f.elite)
   hp.hidden=false
   if(hit)hp.style.setProperty('--lag',!s.quiet&&f.special?'2s':'.16s')
   ;[f.hp/battle.max,f.left/(f.maxLife||e.hp)].forEach((ratio,i)=>hp.children[i].style.setProperty('--life',100*ratio+'%'))
   hp.title='HP '+f.hp+' ／ '+e.name+' '+f.left
   if(hit){
    attack(f)
    if(!active)vanish=setTimeout(()=>{enemy.hidden=hp.hidden=true},!s.quiet&&f.special?2600:930)
   }
  }else if(s.event==='spin'||s.event==='quest'||!f||f.status==='retreat'){
   enemy.hidden=hp.hidden=true
  }
 }
 return {update,brakes,step}
})()
