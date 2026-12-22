function impact(host,s,h,legend=false){
 host.style.setProperty('--duration',reelRules.skill+'ms')
 const pose=[6,4,2][h],color=legend?3:h
 const [dark,mid,light]=[['#4e103a','#ef3761','#ffb683'],['#081548','#0065bd','#3afaff'],['#451631','#cb3915','#ffcf26'],['#271449','#ae5a08','#ffdf46']][color]
 const motifs=[
 '<path d="M0 15C-28 -5 -8 -20 0 -9C8 -20 28 -5 0 15Z"/>',
 '<path d="M0 -18Q-24 9 0 15Q22 12 0 -18Z"/>',
 '<path d="M-10 -3Q-14 10 0 16Q14 10 10 -3M-14 -3Q-14 -15 0 -14L2 -19L5 -14Q16 -12 14 -3Z"/>',
 '<path d="M0 -20L4 -5L16 0L5 5L0 20L-5 5L-16 0L-5 -5Z"/>'
 ]
 const sparks=Array.from({length:18},(_,i)=>'<g transform="translate('+((i*91+22)%418)+' '+((i*47+14)%169)+') rotate('+(i*103)+') scale('+(i%4*.13+.23)+')">'+motifs[color]+'</g>').join('')
 const rays=Array.from({length:63},(_,i)=>'<path transform="rotate('+(i*137.508)+' 97 84)" d="M'+(109+i%9*8)+' 84L488 '+(66-i%7*6)+'L488 91Z" opacity="'+(.16+i%5*.12)+'"/>').join('')
 const pic='cast/'+['Moko','Pappa','Kururi'][h]+'/'+['07_love','05_angry','03_joy'][h]+'.png'
 const body=(i,p,file)=>'<div class="fighter f'+i+'"><img alt="" src="'+file+'">'+wearArt.outfit(i,p,s.outfits[i],s.levels,gear.gem(s,s.socket?.[i]))+'</div>'
 // フリーズは３匹そろって、奥義は本人と大きな技の形で見せる
 const crew=legend?[(h+1)%3,(h+2)%3,h].map(i=>body(i,2,'cast/'+['Moko','Pappa','Kururi'][i]+'/03_joy.png')).join(''):body(h,pose,pic)
 const flying=legend?'':'<svg class="emblem" viewBox="-26 -26 52 52"><g fill="'+light+'" stroke="#fff" stroke-width="2" stroke-linejoin="round">'+motifs[color]+'</g></svg>'.repeat(1)
 host.innerHTML='<div class="impact'+(legend?' trio3':'')+'" style="--ink:'+dark+';--mid:'+mid+';--light:'+light+'"><svg viewBox="0 0 418 170" class="rays"><g fill="'+light+'">'+rays+'</g></svg><div class="halo"></div><svg class="bits" viewBox="0 0 418 170"><g fill="'+light+'" stroke="#fff" stroke-width="3">'+sparks+'</g></svg>'+crew+flying+flying+flying+'<div class="glint"></div></div>'
}
function finisher(host,f){
 const flower='<path fill="#ff86ac" d="M0 9Q-14 -2 -7 -7Q-2 -11 0 -5Q4 -12 9 -6Q14 0 0 9Z"/>'
 const nut='<path fill="#e99132" d="M-7 -3Q-10 5 0 10Q10 5 7 -3Z"/><path fill="#784025" d="M-9 -2Q-8 -10 0 -8L2 -12 3 -8Q10 -7 9 -2Z"/>'
 const wave='<path stroke="#c6ffff" stroke-width="4" fill="#0aa1ed" d="M-15 126Q46 131 96 79T185 48Q147 47 154 80Q168 98 186 69Q195 118 236 112V149H-15Z"/>'
 const particles=Array.from({length:10},(_,i)=>{
  const kind=f.actor
  const icon=kind===0?flower:kind===1?'<circle fill="#85eeff" r="5"/>':nut
  const x=kind===0?18+(i*19)%95:120+(i*29)%103
  const y=kind===0?86+i%3*19:kind===1?50+i%4*17:63+i%3*23
  return '<g transform="translate('+x+' '+y+')"><g class="mote" style="animation-delay:'+(1.78+i*.035)+'s">'+icon+'</g></g>'
 }).join('')
 host.innerHTML='<svg viewBox="0 0 232 160"><g stroke="#fff8cf" stroke-width="1.7" stroke-linejoin="round">'+(f.actor===1?'<g class="wave">'+wave+'</g>':'')+particles+'</g></svg>'+(f.heal?'<strong>＋'+f.heal+'</strong>':'')
 host.dataset.actor=f.actor
}
