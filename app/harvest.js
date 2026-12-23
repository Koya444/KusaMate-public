'use strict'
const harvest=(()=>{
 const stage=document.getElementById('buddy'),scene=document.getElementById('harvest'),award=document.getElementById('award')
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const ray='<path d="M0 -7L2 -2L6 0L2 2L0 7L-2 2L-6 0L-2 -2Z"/>'
 const field=many(28,i=>'<g transform="translate('+i*10+' '+(31+i%3*3)+') rotate('+(i%4*5-16)+') scale('+(0.6+i%5*.09)+')"><path d="M0 0V-28M0 -9L-8 -16M0 -13L7 -20" stroke="#b05b14" stroke-width="2"/><path fill="#ffdf46" stroke="#bd701a" d="M0 -10Q-8 -19 -5 -25L0 -22L2 -33L6 -27L4 -16Z"/><path d="M-3 -22L2 -18M3 -26L0 -22" fill="none" stroke="#fff8ad" stroke-width="2"/></g>')
 const windmill='<svg class="mill" viewBox="0 0 80 80"><path fill="#bd5222" d="M24 79L29 33 40 20 51 33 56 79Z"/><path fill="#fff2a3" d="M28 77L32 38H48L52 77Z"/><path fill="#89422d" d="M36 77V64Q40 58 44 64V77"/><g fill="#fff7cb" stroke="#914424" stroke-width="1.5">'+many(4,i=>'<path transform="rotate('+i*90+' 40 38)" d="M40 38V3H50L46 29H40"/>')+'<circle cx="40" cy="38" r="4" fill="#f6a33c"/></g></svg>'
 const wheat='<svg viewBox="0 0 280 40">'+field+'</svg>'
 const glitter='<svg class="pollen" viewBox="0 0 232 160" fill="#fffcca">'+many(21,i=>'<g transform="translate('+(i*83%232)+' '+(8+i*71%131)+') scale('+(0.32+i%4*.16)+')" style="--beat:-'+(i*.31)+'s">'+ray+'</g>')+'</svg>'
 function clouds(speed){
  const tile='<svg viewBox="0 0 260 80">'+many(13,i=>'<circle cx="'+(10+i*20)+'" cy="'+(45+Math.sin(i*1.45)*12)+'" r="'+(20+i%3*4)+'" fill="currentColor"/>')+'<path fill="currentColor" d="M0 51H260V80H0Z"/></svg>'
  return '<div class="bank '+speed+'">'+tile+tile+'</div>'
 }
 const sky='<div class="firmament"><div class="corona"></div><div class="aurora"></div>'+many(7,i=>'<i style="--y:'+(5+i*10)+'px;--lag:-'+i*.83+'s;--speed:'+(3+i%3*.71)+'s"></i>')+clouds('far')+clouds('near')+'</div>'
 scene.innerHTML=sky+windmill+'<div class="wheat">'+wheat+wheat+'</div><div class="team"></div>'+glitter+'<div class="skyLabel">天穹草原 <b>×10</b></div>'
 const team=scene.querySelector('.team')
 let links=[],signature='',entry,clearAward,previous
 function cast(s,h,joy){
  const src=sprites[h][joy?2:0].src
  return '<img draggable="false" src="'+src+'">'+wearArt.outfit(h,joy?2:0,s.outfits[h],s.levels,gear.gem(s,s.socket[h]))
 }
 function dress(s){
  const key=JSON.stringify([s.hero,s.outfits,s.levels,s.stones,s.socket,!!s.rush])
  if(key===signature)return
  signature=key
  team.innerHTML=many(3,i=>{
   const h=(s.hero+i+1)%3
   return '<div class="runner r'+i+'"><div class="leap"><div class="body">'+cast(s,h,!!s.rush)+'</div></div></div>'
  })
 }
 function number(n,unit='G'){
  const text='+'+n+unit
  return '<svg class="gain" viewBox="0 0 340 148" aria-hidden="true"><defs><linearGradient id="foil" x2="0" y2="1"><stop stop-color="#fffce1"/><stop offset=".28" stop-color="#ffff9c"/><stop offset=".48" stop-color="#ffc52e"/><stop offset=".51" stop-color="#e76c03"/><stop offset=".82" stop-color="#ffda27"/><stop offset="1" stop-color="#fff9cc"/></linearGradient></defs><g font-family="Arial Black,Arial,sans-serif" font-size="135" font-weight="1000" text-anchor="middle" stroke-linejoin="round" transform="translate(13 0) skewX(-9)">'+['#50102b','#fff5a3','#9e370c','url(#foil)'].map((color,i)=>'<text x="170" y="'+(119+(i?0:5))+'" textLength="294" lengthAdjust="spacingAndGlyphs" fill="'+color+'" stroke="'+color+'" stroke-width="'+[21,14,9,2][i]+'">'+text+'</text>').join('')+'</g></svg>'
 }
 // 連鎖した上乗せは、ひとつずつ積み上げて見せる
 function announce(s){
  const steps=s.chain?.length?s.chain:[s.added]
  let sum=0
  clearTimeout(clearAward);links.forEach(clearTimeout)
  links=steps.map((n,i)=>{const t=sum+=n;return i?setTimeout(()=>panel(s,t,n),i*850):panel(s,t,n)})
  clearAward=setTimeout(()=>{award.hidden=true;award.replaceChildren()},2220+850*(steps.length-1))
 }
 function panel(s,sum,n){
  const last=s.notice==='rushEnd',start=s.notice==='rush',rush=!!s.rush||last
  const header=start?'豊穣ラッシュ突入':last?'豊穣ラッシュ 最終G':rush?'豊穣ラッシュ':s.upper?'天穹草原':'黄金草原'
  // ラッシュは残り回転を玉で、合計を数字で見せる
  const sub=s.converted?'上限分 ＋'+s.converted.toLocaleString()+'くさ':rush?'●'.repeat(s.rush||0)+'○'.repeat(3-(s.rush||0))+(start?'':'　＋'+(s.rushTotal-s.added+sum)+'G'):'AT '+(s.at-s.added+sum)+'G'
  award.className=(s.upper?'heaven ':'')+(rush?'festival ':'')+(sum>=10?'jackpot ':'')+(sum>=30?'blast':'')
  award.setAttribute('aria-label',header+' ＋'+s.added+'G　'+sub)
  award.innerHTML='<div class="prize"><div class="beams"></div><div class="prism"></div><div class="confetti">'+many(32,i=>'<span style="left:'+i*47%101+'%;top:'+i*61%97+'%;--turn:'+i*97+'deg;--dt:-'+(i%9)*.13+'s"></span>')+'</div><div class="medal">'+many(3,i=>'<div class="pal p'+i+'">'+cast(s,(s.hero+i+1)%3,true)+'</div>')+'</div>'+number(sum)+'<div class="gainSub">'+sub+'</div><div class="foilSweep"></div></div>'
  award.hidden=false
  slam(sum,n)
 }
 // 数字が叩きつけられる瞬間に、光って揺れる。多いほど強い
 function slam(sum,n){
  const prize=award.firstChild,power=n>=30||sum>=30?9:sum>=10?6:3.5,delay=360
  const flash=document.createElement('div');flash.className='slamFlash';prize.append(flash)
  flash.animate([{opacity:0},{opacity:1,offset:.04},{opacity:0}],{duration:power>8?620:380,delay,fill:'both'})
  for(let i=0;i<(power>8?3:power>5?2:1);i++){
   const ring=document.createElement('div');ring.className='slamRing';prize.append(ring)
   ring.animate([{scale:.1,opacity:1},{scale:power>5?5:3.4,opacity:0}],{duration:560,delay:delay+i*110,easing:'ease-out',fill:'both'})
  }
  prize.animate(Array.from({length:10},(_,i)=>({translate:i%9?(i%2?1:-1)*power*(1-i/10)+'px '+((i%3)-1)*power*.8*(1-i/10)+'px':'0 0'})),{duration:power>8?460:280,delay})
 }
 function ascend(s){
  const bonus=s.entryG===0?'上限50G':'＋'+(s.entryG??5)+'G'
  award.className='ascension'
  award.setAttribute('aria-label','天穹草原　'+bonus+'　配当10倍　豊穣ラッシュ３G')
  award.innerHTML='<div class="zenith">'+sky+'<div class="crownRay"></div><strong>天穹草原</strong><div class="skyTeam">'+many(3,i=>'<div class="pal" style="--i:'+i+'">'+cast(s,(s.hero+2+i)%3,true)+'</div>')+'</div><b>'+bonus+'　×10</b><small>豊穣ラッシュ ３G'+(s.converted?'　＋'+s.converted.toLocaleString()+'くさ':'')+'</small></div>'
  award.hidden=false
  clearTimeout(clearAward)
  clearAward=setTimeout(()=>{award.hidden=true;award.replaceChildren()},3750)
 }
 function show(s){
  stage.classList[s.upper?'add':'remove']('celestial')
  dress(s)
  scene.hidden=false
  stage.classList.add('parade')
 }
 const update=s=>{
  if(s.quiet||!s.active||s.pending||!s.at){
   award.hidden=true
   clearTimeout(clearAward);links.forEach(clearTimeout)
  }
  if((s.quiet||!s.active)&&entry){clearTimeout(entry);entry=null}
  if(!s.at||s.rustle||s.fight?.king&&s.fight.status==='active'){
   clearTimeout(entry);entry=null;signature='';previous=0
   stage.classList.remove('parade','celestial')
   scene.hidden=true
   return
  }
  if(!s.quiet&&s.event==='win'&&(s.notice==='upper'||s.notice==='escape'||s.notice==='at'&&!previous)){
   const ms=(s.fight?.special?2600:1000)+(s.notice==='at'&&s.lastBattleSpin===s.spins?reelRules.sure.lull(s.fight):0)
   entry=setTimeout(()=>{entry=null;show(s);if(s.active&&s.notice==='upper')ascend(s)},ms)
  }else if(!entry)show(s)
  previous=s.at
  if(!s.quiet&&s.event==='win'&&s.added>0)announce(s)
 }
 return Object.assign(update,{number,cast})
})()
