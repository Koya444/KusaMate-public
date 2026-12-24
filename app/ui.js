const $=id=>document.getElementById(id),names=['もこ','カッパ','くるり'],dirs=['Moko','Pappa','Kururi']
const poses=['01_base','02_wave','03_joy','04_cry','05_angry','06_surprise','07_love','08_bow','09_sleep']
const sprites=dirs.map(d=>poses.map(p=>{let im=new Image();im.src='cast/'+d+'/'+p+'.png';return im}))
let state,frame,reset,nap,motion,seen=false,lastWin=0
$('meter').innerHTML='<i></i>'.repeat(10)
let cueTimer,freezeShown=false
function cue(label,ms=0){
 clearTimeout(cueTimer)
 $('cue').hidden=!label
 $('cue').textContent=label
 if(ms)cueTimer=setTimeout(()=>cue(''),ms)
}
function resetSlot(){
 $('box').classList.remove('aim','ice','hit','tempt','back')
 $('stopReel').hidden=true
 cue('')
}
function roll(){
 if(!state.active||!state.pending)return
 const t=Date.now()-state.started,p=state.pending
 const faces=reelRules.shown(p,t)
 paint(faces,t,p.mode,p,state.quiet)
 if(p.replaying){
  $('box').classList.toggle('hit',t>=reelRules.landAt)
 }
 if(p.hand&&state.fieldHand)trail.brakes(state,t)
 if(state.fight?.id===2&&battle.active(state)&&p.run===state.run){
  const mask=reelRules.mask(p,t),roll=battle.bossRoll({...p,faces})
  if(p.replaying&&t<reelRules.landAt)$('info').textContent=''
  else if(mask&&p.mode!=='freeze')$('info').textContent='⚔ '+roll.parts.reduce((x,y,i)=>x+((mask>>i&1)?y:0),0)
 }
 if(p.mode==='aim'&&!p.hand)$('box').classList.toggle('tempt',(reelRules.mask(p,t)&3)===3)
 if(!p.landed&&!p.hand&&p.mode==='aim'&&t>=reelRules.open){
  if($('stopReel').hidden){
   cue('');$('box').classList.add('aim')
   $('stopReel').hidden=false
   // 狙う絵柄そのものを、ボタンに出す
   $('stopReel').replaceChildren(target(p.faces[0]))
   $('stopReel').setAttribute('aria-label','この絵柄で右を止める')
  }
  $('stopReel').style.setProperty('--time',Math.max(0,(reelRules.end-t)/(reelRules.end-reelRules.open)*100)+'%')
 }else if(p.mode==='freeze'&&t>=reelRules.ice.out){
  if(!freezeShown&&!state.quiet){
   freezeShown=true
   $('box').classList.add('ice')
  }
  if(!state.quiet&&t>=reelRules.ice.reverse){
   const all=reelRules.mask(p,t)===7
   $('box').classList.toggle('back',!all);$('box').classList.toggle('hit',all)
  }
 }
 if(!p.landed&&(p.hand||t<reelRules.duration(p)))frame=requestAnimationFrame(roll)
}
function attempt(){
 if(!$('stopReel').hidden)mate.act('reelStop')
}
$('stopReel').onpointerdown=$('slot').onpointerdown=e=>{if(e.button===0)attempt()}
$('stopReel').onclick=e=>{if(!e.detail)attempt()}
function pose(id){
 $('sprite').src=sprites[state.hero][id].src
 $('layers').innerHTML=wearArt.outfit(state.hero,id,state.outfits[state.hero],state.levels,gear.gem(state))
}
function react(id,ms=370){
 clearTimeout(reset);clearTimeout(nap)
 motion?.cancel();pose(id)
 const dir=state.hero===2?10:state.hero===1?-6:4
 if(!state.quiet)motion=$('face').animate([{transform:'translateY(0)'},{transform:'translateY(-'+(id===2?19:9)+'px) rotate('+dir+'deg)'},{transform:'translateY(0)'}],{duration:Math.min(ms,360),easing:'ease-out'})
 reset=setTimeout(()=>pose(0),ms)
 nap=setTimeout(()=>{if(!state.active)pose(8)},45000)
}
function say(t){
 if(state?.quiet)return
 $('pop').textContent=t
 $('pop').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,offset:.12},{opacity:1,offset:.78},{opacity:0,transform:'translateY(-6px)'}],1050)
}
// Stagger the tufts so a ripple travels towards the mascot.
$('tufts').innerHTML=Array.from({length:7},(_,i)=>{
 const h=[19,27,31,25,33,24,18][i]
 return '<svg viewBox="0 0 52 42" style="left:'+i*22+'px;height:'+h+'px;--lag:'+(6-i)*45+'ms;--leaf:'+['#83bb52','#aedb57','#58b075'][i%3]+'">'+
 '<g stroke="#334b29" stroke-width="2.6" stroke-linejoin="round"><path fill="var(--leaf)" d="M8 39Q9 26 1 16Q14 17 19 26Q13 14 20 2Q30 10 30 23Q36 12 50 11Q40 24 43 38Q27 42 8 39Z"/><path fill="none" stroke="#e6f995" stroke-width="3" stroke-linecap="round" d="M21 10L24 18M37 22L35 26"/></g></svg>'
}).join('')
let lookTimer,secondTimer,quietTimer
function undergrowth(s){
 clearTimeout(lookTimer);clearTimeout(secondTimer)
 clearTimeout(quietTimer)
 const quiet=s.event==='uncover'&&!s.notice
 $('brush').classList.toggle('quiet',quiet)
 $('brush').hidden=!s.rustle&&!quiet
 if(quiet)quietTimer=setTimeout(()=>$('brush').hidden=true,510)
 $('perk').hidden=true
 $('brush').classList.toggle('wild',s.rustle===2)
 if(!s.rustle)return
 resetSlot()
 react(0,400)
 lookTimer=setTimeout(()=>{
  $('perk').textContent='？';$('perk').hidden=false
  react(5,2200)
  if(state.quiet)return
  motion?.cancel()
  motion=$('face').animate([{transform:'none'},{transform:'translate(-6px,-13px) rotate(-8deg)',offset:.24},{transform:'translate(5px,-2px) rotate(7deg)',offset:.55},{transform:'translate(7px) rotate(5deg)'}],{duration:850,fill:'forwards'})
 },540)
 if(s.rustle===2)secondTimer=setTimeout(()=>{
  $('perk').textContent='！'
  if(!state.quiet)$('perk').animate([{transform:'scale(.6)'},{transform:'scale(1.4)'},{transform:'none'}],320)
  react(5,1200)
 },1450)
}
function target(id){
 const c=document.createElement('canvas')
 c.width=168;c.height=120;c.getContext('2d').drawImage(icons[id],0,0)
 return c
}
// 言葉の代わりの光。n が大きいほど強い
function flash(el,n=1){
 if(state?.quiet)return
 el.animate([{filter:'none'},{filter:'brightness('+(1.25+n*.2)+') drop-shadow(0 0 '+(3+n*3)+'px #ffd23c)'},{filter:'none'}],{duration:300,iterations:Math.min(3,n)})
}
// 敵の登場。ヌシは暗転と地響きで、強いほど長く大きく揺れる
function arrive(power){
 if(state.quiet)return
 const stage=$('buddy'),big=2+power*1.6
 if(!power){stage.animate([0,-3,3,0].map(x=>({translate:x+'px 0'})),230);return}
 $('vista').animate([{filter:'none'},{filter:'brightness(.25) saturate(1.6)',offset:.12},{filter:'brightness(.35) saturate(1.6)',offset:.7},{filter:'none'}],1100+power*150)
 stage.animate(Array.from({length:13},(_,i)=>({translate:i%12?(i%2?big:-big)*(1-i/13)+'px '+(i%3-1)*big*.5*(1-i/13)+'px':'0 0'})),500+power*110)
}
mate.listen(s=>{
 $('shop').classList.toggle('fresh',!!s.market?.fresh)
 document.body.classList.toggle('stacked',s.layout==='vertical')
 signal(s)
 blackout(s)
 const first=!state,wasRustling=state?.rustle;state=s
 const b=s.fight
 trail.update(s)
 harvest(s)
 const turn=s.event==='win'&&b&&b.turn&&s.lastBattleSpin===s.spins
 $('hunt').hidden=!s.eventOpen
 $('hunt').textContent=battle.active(s)&&b.king?'黄金獣 '+(b.limit-b.turn)+'G':s.back?'残照 '+(s.notice==='curtain'?0:s.back)+'G':s.rush?'豊穣 '+s.rush+'G　AT '+s.at+'G':s.at?(s.upper?'極AT ':'AT ')+s.at+'G':b?.cz?'CZ '+Math.max(1,8-b.turn)+'G':battle.active(s)&&b.limit?'強敵 '+(b.limit-b.turn)+'G':'⚔'
 $('hunt').classList.toggle('gold',!!s.at)
 $('hunt').classList.toggle('chance',battle.active(s)&&b.id===2)
 if(s.event==='intro')seen=false
 $('intro').hidden=s.asked||seen
 ;[...$('pals').children].forEach((b,h)=>{b.setAttribute('aria-pressed',h===s.hero);if(h!==s.hero)b.firstChild.src='cast/'+dirs[h]+'/02_wave.png'})

 $('nameTag').textContent=names[s.hero]+' ▸'
 const pause=$('pause')
 pause.title=s.active?'計測を一時停止':s.asked?'計測を再開':'計測を開始'
 pause.setAttribute('aria-label',pause.title)
 if(pause.dataset.mode!==String(s.active))pause.innerHTML='<svg viewBox="0 0 24 24">'+(s.active?'<path stroke-width="5" d="M7 5V19M17 5V19"/>':'<path fill="#537e46" d="M6 4L20 12L6 20Z"/>')+'</svg>'
 const balance=$('grass')
 balance.textContent=s.grass.toLocaleString()
 balance.title=balance.textContent+' くさ'
 balance.style.fontSize='21px'
 if(balance.offsetWidth>$('cash').clientWidth-49){
  balance.textContent=new Intl.NumberFormat('ja-JP',{notation:'compact',maximumFractionDigits:1}).format(s.grass)
  balance.style.fontSize='16px'
 }
 pause.dataset.mode=String(s.active)
 const need=debt.bill(s),rest=debt.left(s),price=debt.price(s)
 $('info').textContent=s.err||(!s.active?'計測停止':s.spins%2&&rest||s.burn?.last?'返済 '+need.toLocaleString():'取立まで '+rest+'回')
 $('info').title='クリックで通帳を開く ｜ '+(s.dun+1)+'回目の取り立て　あと'+rest+'回転 ・ '+need.toLocaleString()+' くさ'+(s.grass<need?'（あと '+(need-s.grass).toLocaleString()+' 足りない）':'（足りています）')
 $('info').classList.toggle('short',s.active&&rest<=60&&s.grass<need)
 const spare=Math.floor(s.total/10)+(s.extra||0)-s.spins-Number(!!s.pending)
 // くさ回し中でも、ストックが残っている間はそちらを先に使う
 $('stock').textContent=s.burn&&(s.burn.last||spare<1)?(debt.free(s)?'無料':'−'+price)+'／回':'ストック '+spare
 $('stock').title=s.burn?.last?'３匹が最後の勝負中':s.burn?'くさ回し中（ストックが切れたら1回 '+price+' くさ） ・ 押すと止まる':'押すと、くさ回し（１回 '+price+' くさ。AT中は無料）'
 $('stock').classList.toggle('burning',!!s.burn)
 if(!s.quiet&&s.event==='burn')$('stock').animate([{transform:'scale(.8)'},{transform:'scale(1.18)'},{transform:'none'}],300)
 if(!s.quiet&&s.event==='burnNo')for(const el of [$('cash'),$('stock')])el.animate([0,-5,5,-4,3,0].map(x=>({translate:x+'px 0',color:'#d5322c'})),420)
 $('progress').textContent=s.total%10+' / 10'
 $('progress').title='累計 '+s.total.toLocaleString()+' クリック'
 ;[...$('meter').children].forEach((el,i)=>el.classList.toggle('on',i<s.total%10))
 if(first||s.event==='switch'){
 react(1,810);if(!first)say(['めぇ〜！','よろしくね！','クピャ！'][s.hero])
 }
 if(!s.pending||!s.active){cancelAnimationFrame(frame);paint(s.faces)}
 if(s.event==='gear'){react(2,730);flash($('face'))};if(first)react(0,500);if(s.event==='tap'&&!s.rustle&&!s.eventOpen&&performance.now()>lastWin)trail.step()
 if(!s.active)$('cinema').replaceChildren()
 if(s.event==='spin'||s.event==='revive'||s.event==='control'||!s.active){
  cancelAnimationFrame(frame);resetSlot();freezeShown=false
  if(s.event==='spin'||s.event==='revive'||s.event==='control'){
   $('cinema').replaceChildren()
   roll()
  }
 }
 if(s.exchanged)cue('超過分 ＋'+s.exchanged.toLocaleString()+'くさ',4800)
 if(s.rustle!==wasRustling){
  undergrowth(s)
  if(wasRustling&&!s.rustle)react(0,300)
 }
 if(s.event==='hush'){
  cancelAnimationFrame(frame);resetSlot()
  paint(s.pending?s.pending.faces:s.faces)
  react(s.notice==='curtain'?3:5,60000)
 }
 if(s.event==='open'&&s.notice==='at')react(2,2600)
 else if(s.event==='uncover'||s.event==='open'){
  if(s.notice==='king'||s.notice==='encounter'||s.notice==='cz'){
   react(4,1320)
   arrive(b.king?5:s.notice==='cz'?1+b.tier:0)
   if(b.king)cue('黄金獣グランガ',1600)
   else if(b.cz&&b.charm)cue('牙のお守り　攻撃＋15',1600)
   if(!s.quiet)$('hunt').animate([{transform:'scale(.65)',opacity:0},{transform:'scale(1.06)'},{transform:'none',opacity:1}],330)
  }else{
   react(7,570);say('……')
  }
 }
 if(s.event==='reveal'){
  if(s.notice==='over'&&(!s.hint||s.quiet))cue('＋'+s.atTotal.toLocaleString()+' くさ',2050)
  else if(s.notice==='return')react(2,1900)
 }
 if(s.event==='win'){
 resetSlot()
 const triple=s.faces.every(x=>x===s.faces[0])
 if(triple&&!s.quiet){
  $('box').classList.add('hit')
  reels.forEach((c,i)=>c.canvas.animate([{transform:'scale(1)'},{transform:'scale(1.2)'},{transform:'none'}],{duration:340,delay:i*80}))
 }
 if(triple)flash($('slot'),s.faces[0]===4||s.result==='perfect'?3:1)
 lastWin=performance.now()+560
 react(s.amount>=20?2:s.amount>=10?6:1,700)
 if(turn){
  react(b.status==='won'?2:b.status==='lost'?3:4,680)
  if(b.special&&!s.quiet){
   impact($('cinema'),s,b.actor)
   say(b.move+'！')
   $('box').animate([{filter:'brightness(1)'},{filter:'drop-shadow(0 0 5px #ffbb33) brightness(1.12)'},{filter:'brightness(1)'}],820)
  }
  if(!s.quiet)$('hunt').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],230)
 }else if(s.amount)say('＋'+s.amount.toLocaleString()+' くさ')
 if(s.find?.spin===s.spins){
  const drop=s.find
  say(drop.dust&&!drop.best?'結晶 ＋'+drop.dust:'◆ '+gear.gems[drop.id].name)
  flash($('pop'),1+drop.rank)
 }
 if(s.converted&&!s.quiet&&!s.added&&s.notice!=='upper')cue('換算 ＋'+s.converted.toLocaleString()+'くさ',1950)
 if(s.notice==='escape')cue('黄金獣逃走　AT継続',2150)
 if(s.notice==='end')cue('＋'+s.atTotal.toLocaleString()+' くさ',1930)
 if(s.notice==='curtain')react(3,reelRules.curtain)
 $('box').classList.add('win')
 setTimeout(()=>$('box').classList.remove('win'),640)
 }
})

$('nameTag').onclick=()=>mate.act((state.hero+1)%3)
$('pause').onpointerdown=e=>{
 if(e.button!==0)return
 mate.act(state.active?'pausePointer':state.asked?'resume':'intro')
}
$('pause').onclick=e=>{
 if(!e.detail)mate.act(state.active?'pauseKey':state.asked?'resume':'intro')
}
$('start').onclick=()=>mate.act('pause')
// はじめての画面の３匹。さわると喜んで、相棒になる
$('pals').replaceChildren(...dirs.map((d,h)=>{
 const b=document.createElement('button');b.setAttribute('aria-label',names[h])
 b.innerHTML='<img alt="" draggable="false" src="cast/'+d+'/02_wave.png">'
 b.onclick=()=>{
  mate.act(h)
  b.firstChild.src='cast/'+d+'/03_joy.png'
  b.firstChild.animate([{transform:'none'},{transform:'translateY(2px) scale(1.1,.88)',offset:.2},{transform:'translateY(-12px) scale(.95,1.06)',offset:.5},{transform:'none'}],{duration:420,easing:'ease-out'})
 }
 return b
}))
$('info').onclick=()=>mate.act('counter')
$('stock').onclick=()=>mate.act('burn')
$('later').onclick=()=>{seen=true;$('intro').hidden=true}
$('closeApp').onclick=()=>mate.act('exit')
$('more').onclick=()=>mate.act('menu')
oncontextmenu=e=>{e.preventDefault();mate.act('menu')}


$("shop").onclick=()=>mate.act("shop")
$('hunt').onclick=()=>{$('report').hidden=false}
$('dismiss').onclick=()=>{$('report').hidden=true}
$('retreat').onclick=()=>{
 $('report').hidden=true
 mate.act({type:'retreat',run:state.run})
}
window.addEventListener('keydown',e=>{if(e.key==='Escape')$('report').hidden=true})
