const signal=(()=>{
 const host=document.createElement('div')
 host.className='forecast'
 document.getElementById('buddy').append(host)
 const palette=['','blue','green','red','rainbow']
 let epoch,fade,timers=[]
 function cancel(){
  clearTimeout(fade)
  timers.forEach(clearTimeout)
  timers=[]
  document.body.removeAttribute('data-encore')
  host.replaceChildren()
 }
 function beam(p,c,extra=''){
  document.body.dataset.heat=palette[c]
  if(!c){host.replaceChildren();return}
  const slot=document.getElementById('slot')
  const stacked=document.body.classList.contains('stacked')
  slot.animate([{translate:stacked?'0 -4px':'-5px 0',filter:'brightness(1.4)'},{translate:'0 0',filter:'none'}],{delay:175,duration:320})
  // 強いほど、駆けつける仲間が増える（青１匹・緑２匹・赤と虹は３匹）
  const crew=[p.hero,(p.hero+1)%3,(p.hero+2)%3].slice(0,Math.min(3,c))
  host.innerHTML='<div class="beam n'+crew.length+' '+extra+'">'+crew.map(h=>'<img alt="" src="cast/'+['Moko','Pappa','Kururi'][h]+'/'+(extra==='rescue'?'03_joy':'05_angry')+'.png">').join('')+'</div>'
  const card=host.firstElementChild
  card.addEventListener('animationend',e=>{if(e.target===card&&['streak','breakIn'].includes(e.animationName))card.remove()})
 }
 return s=>{
  const p=s.pending
  document.body.dataset.sky=p?.phase??(s.back?1:s.phase??0)
  document.body.classList.toggle('afterglow',!!s.back)
  document.body.classList.toggle('curtain',s.notice==='curtain')
  if(s.quiet||!s.active||p?.mode==='freeze'){
   cancel();epoch=undefined;document.body.dataset.heat='';return
  }
  if((s.event==='reveal'||s.event==='win')&&s.notice==='return'){
   cancel();epoch=undefined
   document.body.dataset.encore='return'
   beam({hero:s.hero},4,'rescue')
   fade=setTimeout(()=>{document.body.dataset.heat='';cancel()},2460)
   return
  }
  if(!p){
   if(epoch!==undefined){
    cancel()
    fade=setTimeout(()=>{document.body.dataset.heat=''},s.active?520:0)
   }
   epoch=undefined
   return
  }
  const key=s.spins+':'+Number(!!p.replaying)
  if(epoch===key)return
  epoch=key;cancel()
  const elapsed=Date.now()-s.started
  const at=(ms,fn)=>{if(ms<=elapsed)fn();else timers.push(setTimeout(fn,ms-elapsed))}
  if(p.replaying){
   document.body.dataset.heat=''
   document.body.dataset.encore='hold'
   at(reelRules.rewind,()=>{document.body.dataset.encore='spin'})
   at(reelRules.landAt,()=>{document.body.dataset.encore='match'})
   return
  }
  if(p.mode==='aim'){
   beam(p,p.cue||0)
   if(host.firstElementChild)host.firstElementChild.style.animationDuration='.9s'
   return
  }
  if(p.from){
   beam(p,p.from)
   at(reelRules.rise,()=>beam(p,3,'upgrade'))
  }else beam(p,p.cue||0)
 }
})()
