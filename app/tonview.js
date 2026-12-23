'use strict'
// 「トン」の手がかりと、正体に気づく場面。見えるのは、いつも画面の上にある、あの形。
const tonView=(()=>{
 const el=id=>document.getElementById(id),host=el('ton'),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 // カーソルの形をした、星座と雲
 const pts=[[0,0],[0,34],[8,27],[13,38],[19,35],[14,25],[25,25]]
 const stars=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path class="lines" fill="none" stroke="#fff6b9" stroke-width=".8" stroke-dasharray="1.6 1.8" d="M'+pts.map(p=>p.join(' ')).join('L')+'Z"/>'+pts.map((p,i)=>'<circle class="star" style="--i:'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%3?1.5:2.1)+'" fill="#fffbe0"/>').join('')+'</g>'
 const cloud=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')" fill="#fff"><path stroke="#fff" stroke-width="4.5" stroke-linejoin="round" d="M'+pts.map(p=>p.join(' ')).join('L')+'Z"/>'+[[-1,30,4.2],[12,36,4],[24,25,3.6]].map(([a,b,r])=>'<circle cx="'+a+'" cy="'+b+'" r="'+r+'"/>').join('')+'</g>'
 el('vista').querySelector('.stars').insertAdjacentHTML('afterend','<svg class="sign" viewBox="0 0 300 160"><g class="night">'+stars(202,11,.95)+'</g><g class="day">'+cloud(200,13,.86)+'</g></svg>')
 let state,taps=0,timers=[],waiting=false,found=false,lit=0
 const later=(fn,ms)=>timers.push(setTimeout(fn,ms))
 const snd=(ms,...a)=>later(()=>sounds.play(...a),ms)
 function clear(){timers.forEach(clearTimeout);timers=[];waiting=found=false;if(!host.hidden)sounds.hush(500);host.hidden=true;host.className='';host.replaceChildren()}
 const ring=(box,cls='')=>{const r=document.createElement('i');r.className='ripple '+cls;box.append(r);setTimeout(()=>r.remove(),1300)}
 const say=text=>{
  let box=host.querySelector('.say')
  if(!box){box=document.createElement('div');box.className='say';host.append(box)}
  box.textContent=text;box.animate([{opacity:0,translate:'-50% 5px'},{opacity:1,translate:'-50% 0'}],{duration:500})
 }
 const trio=p=>[1,0,2].map(h=>stickerArt.hero(h,p)).join('')
 const face=p=>{const box=host.querySelector('.three');if(box)box.innerHTML=trio(p)}
 function play(){
  clear()
  host.innerHTML='<div class="dusk"></div><svg class="sky" viewBox="0 0 90 60">'+many(26,i=>'<circle cx="'+(i*37%90)+'" cy="'+(i*17%43)+'" r="'+(.25+i%3*.14)+'" fill="#fff6b9" opacity=".6"/>')+'<g class="big">'+stars(39,3.5,.5)+'</g></svg><div class="glow"></div><div class="field"></div>'+
   '<div class="town">'+many(5,t=>'<div>'+folk.portrait(t)+'</div>')+'<div class="bird">'+stickerArt.crow()+'</div></div><div class="rock">'+folk.stone(false)+'</div><div class="three">'+trio(0)+'</div>'
  host.hidden=false
  host.animate([{opacity:0},{opacity:1}],{duration:600})
  // 昔の草原を知るおばあちゃんが、言い伝えを口にする
  later(()=>say('草が枯れると、「トン」が来る'),500)
  later(()=>host.querySelector('.say')?.remove(),2700)
  // 星がひとつずつ灯って、見覚えのある形になる
  pts.forEach((_,i)=>snd(500+i*260,'sparkle',.12+i*.02,{rate:.7+i*.07}))
  later(()=>{host.classList.add('lit');sounds.play('stop',.55,{rate:.55});ring(host,'low')},2900)
  later(()=>{face(5);[1,0,2].forEach((h,i)=>setTimeout(()=>sounds.play('voice'+h,.25,{rate:.95}),i*110))},3250)
  // ３匹が、こちらを見る
  later(()=>{host.classList.add('near');face(0);sounds.play('swell',.25,{rate:.7})},4300)
  later(()=>say('……ねえ'),5300)
  later(()=>{waiting=true;host.classList.add('wait')},6000)
  later(reveal,10500)
  later(()=>host.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'}),debt.hold.ton-660)
  later(()=>{clear();host.getAnimations().forEach(a=>a.cancel())},debt.hold.ton-60)
 }
 // クリックが、草を目ざめさせる。そのクリックで、気づく
 function reveal(){
  if(!waiting)return
  waiting=false;found=true
  host.classList.remove('wait');host.classList.add('found')
  ring(host);setTimeout(()=>ring(host),160)
  face(2);say('みつけた')
  sounds.play('stop',.6,{rate:.8});sounds.play('grass',.5);sounds.play('flare',.35,{rate:.9})
  ;[1,0,2].forEach((h,i)=>setTimeout(()=>sounds.play('voice'+h,.35,{rate:1.05}),200+i*120))
  later(()=>{
   host.querySelector('.say')?.remove()
   host.classList.remove('near');host.classList.add('dawn');face(1)
   host.querySelector('.bird').innerHTML=stickerArt.bare()
   sounds.play('sparkle',.35,{rate:.8})
  },2100)
  later(()=>say('いつも、ありがとう'),3200)
 }
 // 気づいたあとは、クリックするたびに、みんなが跳ねる
 function hop(){
  ring(host,'low')
  sounds.play('stop',.35,{rate:.8})
  host.querySelectorAll('.town>div,.three img').forEach((x,i)=>x.animate([{translate:'0 0'},{translate:'0 -12px'},{translate:'0 0'}],{duration:320,delay:i%4*45,easing:'ease-out'}))
 }
 function tap(s,stage){
  if(!host.hidden){if(waiting)reveal();else if(found)hop();return}
  if(stage>=4&&performance.now()-lit>160){
   lit=performance.now()
   document.querySelectorAll('.folk [data-key="stone"]').forEach(x=>x.animate([{filter:'none'},{filter:'brightness(1.35) drop-shadow(0 0 6px #fff1a0)',offset:.2},{filter:'none'}],{duration:650}))
  }
  const calm=!s.at&&!s.back&&!s.brew&&!s.omen&&!battle.active(s)&&s.pending?.mode!=='freeze'&&el('scene').hidden&&el('onsen').hidden
  if(!stage||!calm||++taps%(stage===5?40:55))return
  react(stage===5?1:5,1000)
  ring(el('buddy'),'foot')
 }
 mate.listen(s=>{
  state=s
  const stage=ton.stage(s)
  el('buddy').classList.toggle('signs',stage>=3)
  if(s.quiet){if(s.event==='quiet'||!host.hidden)clear();return}
  if(s.scene?.type==='ton')play()
  if(s.event==='tap')tap(s,stage)
 })
 return {play,clear}
})()
