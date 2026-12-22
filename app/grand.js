'use strict'
// AT確定のあとの二次演出。３匹が１匹ずつ着地し、光とコインが噴き上がって、黄金草原へなだれ込む。
const grandView=(()=>{
 const host=document.getElementById('grand')
 let timers=[],frame=0
 const later=(ms,fn)=>timers.push(setTimeout(fn,ms))
 function clear(){
  timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(frame)
  host.getAnimations().forEach(a=>a.cancel())
  host.hidden=true;host.replaceChildren()
 }
 const pic=(s,h,p)=>'<img alt="" draggable="false" src="'+sprites[h][p].src+'">'+wearArt.outfit(h,p,s.outfits[h],s.levels,gear.gem(s,s.socket[h]))
 // コイン・紙吹雪・星。下から噴き上がって、降ってくる
 function shower(canvas,rainbow,w,h){
  const c=canvas.getContext('2d'),ratio=2,list=[],hues=[340,28,48,140,200,265]
  canvas.width=w*ratio;canvas.height=h*ratio;c.scale(ratio,ratio)
  const spray=(n,x,power)=>{for(let i=0;i<n;i++)list.push({x:x+(Math.random()-.5)*26,y:h+8,vx:(Math.random()-.5)*w*.95,vy:-(h*(1.5+Math.random()*1.7))*power,kind:i%5<2?0:i%5<4?1:2,spin:Math.random()*6,rate:5+Math.random()*9,size:4+Math.random()*4.5,hue:rainbow?hues[i%6]:[44,28,50,8][i%4]})}
  const waves=rainbow?[0,240,520,850,1200,1600]:[0,300,700,1150]
  waves.forEach((ms,i)=>later(ms,()=>{spray(rainbow?46:36,w*[.5,.2,.8,.5,.3,.7][i],1+i%2*.12)}))
  let last=performance.now()
  const draw=now=>{
   const dt=Math.min(.04,(now-last)/1000);last=now
   c.clearRect(0,0,w,h)
   for(let i=list.length;i--;){
    const p=list[i];p.vy+=h*3.1*dt;p.vx*=1-.6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.spin+=p.rate*dt
    if(p.y>h+20&&p.vy>0){list.splice(i,1);continue}
    c.save();c.translate(p.x,p.y);c.rotate(p.spin*.35)
    const turn=Math.abs(Math.cos(p.spin))*.85+.15
    if(p.kind===0){
     c.scale(turn,1);c.beginPath();c.arc(0,0,p.size,0,7);c.fillStyle='#ffcf33';c.fill();c.lineWidth=1.5;c.strokeStyle='#a4570a';c.stroke()
     c.beginPath();c.arc(-p.size*.2,-p.size*.25,p.size*.45,0,7);c.fillStyle='#fff6b8';c.fill()
    }else if(p.kind===1){
     c.scale(1,turn);c.fillStyle='hsl('+p.hue+' 100% 66%)';c.fillRect(-p.size*.45,-p.size*.9,p.size*.9,p.size*1.8)
    }else{
     c.beginPath();for(let k=0;k<8;k++){const r=k%2?p.size*.35:p.size*1.25;c.lineTo(Math.cos(k*.785)*r,Math.sin(k*.785)*r)}
     c.closePath();c.fillStyle='#fffbd6';c.shadowColor='hsl('+p.hue+' 100% 60%)';c.shadowBlur=9;c.fill()
    }
    c.restore()
   }
   frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
 }
 const shake=n=>host.animate(Array.from({length:7},(_,i)=>({translate:i%6?(i%2?n:-n)*(1-i/7)+'px '+(i%3-1)*n*.7+'px':'0 0'})),240)
 function start(s,n){
  const rainbow=n===5,tall=document.body.classList.contains('stacked'),w=tall?236:442,h=tall?330:164
  const T=reelRules.sure,drops=T.drops(n),burst=T.burst(n),end=T.end(n),order=[(s.hero+1)%3,(s.hero+2)%3,s.hero]
  host.className=rainbow?'rainbow':''
  host.innerHTML='<div class="sky"></div><div class="spokes"></div><div class="spokes back"></div>'+
   (rainbow?'<div class="strips">'+order.map((q,i)=>'<div class="strip q'+q+'" style="--i:'+i+'"><img alt="" src="'+sprites[q][5].src+'"></div>').join('')+'</div>':'')+
   '<div class="cast">'+order.map((q,i)=>'<div class="star s'+i+'"><div class="hop"><div class="body">'+pic(s,q,2)+'</div></div><b></b></div>').join('')+'</div>'+
   '<div class="tally">'+harvest.number(s.at)+'</div><canvas></canvas><div class="sweep"></div>'
  host.hidden=false
  host.animate([{opacity:0},{opacity:1}],{duration:200})
  if(rainbow){
   const strips=[...host.querySelectorAll('.strip')]
   strips.forEach((el,i)=>later(drops[i],()=>{
    el.classList.add('in');shake(3)
    el.firstChild.animate([{scale:2.1,filter:'brightness(2.4)'},{scale:1,filter:'none',offset:.45},{scale:1.12}],{duration:1300,easing:'ease-out',fill:'forwards'})
   }))
   later(drops[3]-120,()=>host.querySelector('.strips').animate([{opacity:1,scale:1,filter:'none'},{opacity:0,scale:1.7,filter:'brightness(3)'}],{duration:280,fill:'forwards'}))
  }
  ;[...host.querySelectorAll('.star')].forEach((el,i)=>later(drops.at(i-3),()=>{
   el.classList.add('in');shake(3+i)
   el.firstChild.animate([{translate:'0 -'+h+'px',scale:'1.5 1.7'},{translate:'0 0',scale:'1.26 .72',offset:.5},{translate:'0 -9px',scale:'.93 1.09',offset:.75},{translate:'0 0',scale:'1 1'}],{duration:330,easing:'ease-in'})
  }))
  later(burst,()=>{
   host.classList.add('burst');shake(rainbow?8:6)
   host.querySelector('.sky').animate([{filter:'brightness(3)'},{filter:'none'}],420)
   shower(host.querySelector('canvas'),rainbow,w,h)
  })
  later(end-560,()=>host.classList.add('leave'))
  later(end-330,()=>host.animate([{opacity:1},{opacity:0}],{duration:330,fill:'forwards'}))
  later(end,clear)
 }
 function play(s,n,f){
  clear()
  if(s.view!=='mini')return
  later(reelRules.sure.lead(n,f),()=>start(s,n))
 }
 // フリーズの7揃い。上乗せや戦闘の画面があるときは、その上にコインだけを降らせる
 function fever(s){
  clear()
  if(s.view!=='mini')return
  const alone=!s.added&&s.lastBattleSpin!==s.spins,tall=document.body.classList.contains('stacked'),w=tall?236:442,h=tall?330:164,order=[(s.hero+1)%3,(s.hero+2)%3,s.hero]
  host.className=alone?'rainbow burst':'rain'
  host.innerHTML=(alone?'<div class="sky"></div><div class="spokes"></div><div class="spokes back"></div><div class="cast">'+order.map((q,i)=>'<div class="star in s'+i+'"><div class="hop"><div class="body">'+pic(s,q,2)+'</div></div><b></b></div>').join('')+'</div><div class="tally">'+harvest.number(s.amount,'')+'</div>':'')+'<canvas></canvas>'
  host.hidden=false
  shower(host.querySelector('canvas'),true,w,h)
  if(alone)shake(8)
  later(3500,()=>host.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}))
  later(3850,clear)
 }
 return {play,clear,fever}
})()
