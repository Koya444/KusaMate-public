'use strict'
// 雲の上の町に着く場面。のぼる → 草原 → カラスの帽子 → 下に、歩いてきた道
const sky=(()=>{
 const host=document.getElementById('sky'),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 let timers=[]
 const later=(fn,ms)=>timers.push(setTimeout(fn,ms))
 function clear(){timers.forEach(clearTimeout);timers=[];if(!host.hidden)sounds.hush(500);host.hidden=true;host.replaceChildren()}
 const puff=(x,y,k,c)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="'+c+'" d="M-52 20Q-72 18 -66 -2Q-58 -18 -40 -12Q-32 -38 -4 -31Q16 -46 36 -24Q62 -26 63 -2Q74 18 54 20Z"/>'
 const blades=(n,w,y,h,c,seed)=>'<path fill="'+c+'" d="M0 '+(y+60)+many(n,i=>{const x=i*w/n,t=h*(.6+((i*seed)%7)/14),lean=((i*3)%5-2)*2;return 'L'+x.toFixed(1)+' '+y+'Q'+(x+w/n*.3).toFixed(1)+' '+(y-t*.6).toFixed(1)+' '+(x+w/n*.5+lean).toFixed(1)+' '+(y-t).toFixed(1)+'Q'+(x+w/n*.7).toFixed(1)+' '+(y-t*.5).toFixed(1)+' '+(x+w/n).toFixed(1)+' '+y})+'V'+(y+60)+'Z"/>'
 const strip=(cls,inner)=>'<svg class="'+cls+'" viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice">'+inner+'</svg>'
 const leaf='M-1.500 1C-5 -1 -8 -4 -8.500 -8C-5 -7.500 -3 -5 -2 -3C-2.500 -7 -1 -11 1.500 -13.500C3.500 -10 3.500 -6 2 -3C3.500 -6 6 -7.500 8.500 -7C8 -3 5 0 1.500 1Z'
 const trio=p=>[1,0,2].map(h=>stickerArt.hero(h,p)).join('')
 const climb=()=>'<div class="part climb"><div class="haze">'+many(9,i=>'<svg viewBox="-75 -50 150 80" style="left:'+(i*37%96-14)+'%;top:'+(i*41%150-60)+'%;width:'+(120+i%3*50)+'px;--d:'+(1.5+i%3*.55)+'s;--w:-'+i*.37+'s">'+puff(0,0,1,['#fff','#e9f2ff','#dfe9fb'][i%3])+'</svg>')+'</div><svg class="slope" viewBox="0 0 450 176" preserveAspectRatio="none"><path fill="#b9dc86" d="M-10 176V120Q170 118 270 78T470 6V190H-10Z"/><path fill="#98cb6c" d="M-10 190V150Q150 142 240 104T470 34V190Z"/><path fill="#fff" opacity=".22" d="M-10 150Q150 142 240 104T470 34V40Q320 80 244 110T-10 156Z"/>'+many(26,i=>{const x=i*18+4,y=158-(x/460)**1.6*110+i*37%46;return '<path fill="'+(i%3?'#6fb35a':'#5c9f58')+'" transform="translate('+x+' '+y.toFixed(0)+') rotate(-9) scale('+(.7+i%4*.12).toFixed(2)+')" d="'+leaf+'"/>'})+'</svg><div class="walkers">'+trio(1)+'</div></div>'
 const meadow=()=>'<div class="part meadow"><div class="sun"></div>'+strip('far','<path fill="#fff" d="M0 70Q40 40 90 62Q130 34 180 60Q230 36 280 62Q330 34 380 58Q430 38 480 62Q540 40 600 66V120H0Z"/>')+strip('g1',blades(60,600,78,34,'#cfe37a',5))+strip('g2',blades(46,600,96,34,'#a9d765',3))+'<div class="friends">'+trio(5)+'</div><div class="home">'+stickerArt.crow()+'</div><div class="hat">'+stickerArt.hat+'</div>'+strip('g3',blades(38,600,112,30,'#7fbe52',4))+'<div class="motes">'+many(16,i=>'<i style="left:'+(i*61%100)+'%;top:'+(20+i*29%70)+'%;animation-delay:-'+(i*.41).toFixed(2)+'s"></i>')+'</div></div>'
 // 下の土地。町から町へ、みどりがつながっていく
 const spots=[[54,128],[150,104],[252,126],[352,100]]
 const below=()=>'<div class="part below"><svg viewBox="0 0 410 176" preserveAspectRatio="xMidYMid slice"><path fill="#dcc48f" d="M0 0H410V176H0Z"/>'+many(7,i=>'<ellipse fill="#cfb47c" opacity=".55" cx="'+(i*67%410)+'" cy="'+(18+i*59%150)+'" rx="'+(26+i%3*9)+'" ry="'+(9+i%3*3)+'"/>')+'<path class="road" pathLength="1" fill="none" stroke="#a3d076" stroke-width="58" stroke-linecap="round" d="M54 132Q100 92 150 108T252 130T352 104"/><path class="road thin" pathLength="1" fill="none" stroke="#f4e6bd" stroke-width="7" stroke-linecap="round" d="M54 132Q100 92 150 108T252 130T352 104"/>'+spots.map(([x,y],t)=>many(5,i=>'<path class="sprout" style="animation-delay:'+(1.3+t*.42+i*.09)+'s" fill="#5c9f58" d="'+leaf.replace(/-?[\d.]+ -?[\d.]+/g,v=>{const [a,b]=v.split(' ').map(Number);return (x-34+i*17+a).toFixed(1)+' '+(y+26-i%2*50+b).toFixed(1)})+'"/>')).join('')+'</svg>'+spots.map(([x,y],t)=>'<div class="town" style="--x:'+x/4.1+'%;--y:'+y/1.76+'%;animation-delay:'+(.5+t*.42)+'s">'+stickerArt.marks[t]+'</div>').join('')+'<div class="seeds">'+many(18,i=>'<i style="left:'+(i*53%100)+'%;animation-delay:'+(i*.17).toFixed(2)+'s"></i>')+'</div>'+many(4,i=>'<svg class="veil v'+i+'" viewBox="-75 -50 150 80">'+puff(0,0,1,'#fff')+'</svg>')+'</div>'
 function say(text){
  let box=host.querySelector('.say')
  if(!box){box=document.createElement('div');box.className='say';host.append(box)}
  box.textContent=text;box.animate([{opacity:0,translate:'-50% 5px'},{opacity:1,translate:'-50% 0'}],{duration:500})
 }
 const face=p=>host.querySelectorAll('.friends img').forEach((img,i)=>img.outerHTML=stickerArt.hero([1,0,2][i],p))
 const snd=(ms,...a)=>later(()=>sounds.play(...a),ms)
 function play(wait=0,again=false){
  clear()
  later(()=>{
   host.innerHTML=climb();host.hidden=false
   host.animate([{opacity:0},{opacity:1}],{duration:400})
   for(let i=0;i<14;i++)later(()=>sounds.play('stop',.18,{rate:.6+i%3*.08}),i*230)
   snd(1500,'swell',.4,{rate:.8});snd(900,'voice1',.25,{rate:.95});snd(2000,'voice0',.25,{rate:.95})
   // 雲を抜ける
   later(()=>host.insertAdjacentHTML('beforeend','<div class="light"></div>'),2900)
   later(()=>{host.querySelector('.climb').outerHTML=meadow();sounds.play('sparkle',.35,{rate:.8})},3700)
   later(()=>say(again?'ただいま':'ほんとうに、あった'),5100)
   snd(5100,'voice0',.32,{rate:.9})
   later(()=>{face(2);[1,0,2].forEach((h,i)=>setTimeout(()=>sounds.play('voice'+h,.32),i*130))},6500)
   // カラスが帰ってきて、帽子をとる
   later(()=>{host.querySelector('.say')?.remove();host.querySelector('.meadow').classList.add('visit')},7500)
   snd(7600,'crowfar',.4)
   later(()=>{host.querySelector('.home').innerHTML=stickerArt.bare();host.querySelector('.meadow').classList.add('bow');sounds.play('lever',.25,{rate:1.3})},9000)
   later(()=>say(again?'おかえりなさい':'……ただいま'),9900)
   later(()=>face(6),10400)
   // 見おろすと、歩いてきた道
   later(()=>{host.querySelector('.say')?.remove();host.insertAdjacentHTML('beforeend',below());host.classList.add('down');sounds.play('swell',.35,{rate:.9})},11500)
   ;[0,1,2,3].forEach(i=>snd(12500+i*420,'grass',.35,{rate:.9+i*.09}))
   snd(14100,'flare',.35,{rate:.9})
   later(()=>say(stickers.towns[4].name),14100)
   later(()=>host.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'}),debt.hold.sky-520)
   later(()=>{clear();host.className='';host.getAnimations().forEach(a=>a.cancel())},debt.hold.sky-60)
  },wait)
 }
 return {play,clear}
})()
