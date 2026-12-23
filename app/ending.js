'use strict'
// Share the travel stage, but never advance the trip counter for a hint.
;(()=>{
 const stage=document.getElementById('onsen')
 const cast=['Pappa','Moko','Kururi']
 const trio=pose=>'<div class="endCast">'+cast.map(name=>'<img alt="" src="cast/'+name+'/'+pose+'.png">').join('')+'</div>'
 const stars='<div class="endStars">'+Array.from({length:14},(_,i)=>'<i style="left:'+(5+i*37%91)+'%;top:'+(7+i*23%68)+'%;animation-delay:-'+i*.17+'s">✦</i>').join('')+'</div>'
 function cup(rainbow){
  const colors=rainbow?['#ff6078','#ffd875','#88ffb7','#6ce4ff','#a796ff','#ff8de5']:['#bc690e','#fffaaa','#ffca38','#fff7c4','#eca42a','#a8520a']
  return '<svg class="endCup" viewBox="0 0 150 130" fill="url(#cupMetal)" stroke="#723918" stroke-width="3" stroke-linejoin="round">'+
   '<defs><linearGradient id="cupMetal">'+colors.map((c,i)=>'<stop offset="'+i/5+'" stop-color="'+c+'"/>').join('')+'</linearGradient></defs>'+
   '<path fill="none" stroke-width="13" d="M37 26H13Q12 63 52 66M113 26H137Q138 63 98 66"/><path stroke="url(#cupMetal)" stroke-width="8" fill="none" d="M37 26H13Q12 63 52 66M113 26H137Q138 63 98 66"/>'+
   '<path d="M66 72H84Q79 94 97 98H53Q71 94 66 72Z"/><path d="M32 13H118Q114 81 75 81Q36 81 32 13Z"/><rect x="27" y="8" width="96" height="11" rx="5"/>'+
   '<path d="M75 63V46Q74 25 95 27Q94 47 75 46Q54 47 54 32Q73 31 75 46" fill="#67b66c"/><path d="M47 97H103L111 119H39Z" fill="#622f34"/><rect x="51" y="102" width="48" height="12" rx="2"/>'+
   '<path d="M40 20L43 31L54 34L43 37L40 48L37 37L26 34L37 31Z" fill="white" stroke="none"/></svg>'
 }
 let timer
 function clear(){
  if(!stage.dataset.ending)return
  clearTimeout(timer)
  delete stage.dataset.ending
  stage.hidden=true
  stage.replaceChildren()
 }
 mate.listen(s=>{
  if(s.quiet||!s.active||s.view!=='mini'||s.event==='spin'||s.event==='scene'){clear();return}
  if(s.event!=='reveal'||s.notice!=='over'||!s.hint)return
  clear()
  const k=s.hint,bonus=k==='456'||k==='666'
  let art,title
  if(k==='nap'){
   title='すやすや、お昼寝'
   art='<div class="endField"></div>'+trio('09_sleep')+'<span class="endZ">z Z</span>'
  }else if(k==='bath'){
   title='湯けむりの夜'
   art=onsen.poolScene()
  }else{
   title=bonus?'草原のおみやげ':k==='gold'?'金のトロフィー':'虹のトロフィー'
   art=stars+(bonus?'<div class="endBonus">＋'+k+'<small> くさ</small></div>':cup(k==='rainbow'))+trio('03_joy')
  }
  stage.dataset.ending=k
  stage.innerHTML=art+'<div class="tripNo">'+title+'</div><div class="story">AT　＋'+s.atTotal.toLocaleString()+' くさ</div>'
  stage.hidden=false
  timer=setTimeout(clear,4400)
 })
})()
