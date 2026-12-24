'use strict'
// 相棒が花の種を見つけたとき。足もとに咲いて、右下の花畑へとんでいく
;(()=>{
 const stage=document.getElementById('buddy'),walk=document.getElementById('walker'),door=document.getElementById('meadow')
 const count=document.getElementById('blooms')
 let blooms=0,flying=0
 const tell=()=>{count.textContent=blooms.toLocaleString()}
 door.onclick=()=>mate.act('garden')
 mate.listen(s=>{
  if(s.blooms!==undefined){blooms=s.blooms;door.hidden=!blooms;if(s.quiet||!s.bud&&!flying)tell()}
  if(!s.bud||s.view!=='mini')return
  const {id,daily,isNew}=s.bud,big=daily||isNew||garden.rare(id)>=2
  if(s.quiet)return
  flying++
  const box=document.createElement('div')
  box.className='bud'+(big?' big':'')+(garden.rare(id)===3?' best':'');box.innerHTML=flowerArt.svg(id)
  stage.append(box)
  walk.animate([{transform:'none'},{transform:'translateY(3px) scale(1.06,.92)',offset:.2},{transform:'translateY(-12px) scale(.97,1.05)',offset:.5},{transform:'none'}],{duration:480,delay:260,easing:'ease-out'})
  const stay=big?1500:900
  box.animate([{transform:'scale(0)'},{transform:'scale(1.18,.95)',offset:.6},{transform:'none'}],{duration:420,easing:'ease-out'})
  setTimeout(()=>{
   const a=box.getBoundingClientRect(),b=door.getBoundingClientRect(),x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2
   box.animate([{transform:'none'},{transform:'translate('+x*.4+'px,'+(y*.4-46)+'px) scale(.8) rotate(24deg)',offset:.5},{transform:'translate('+x+'px,'+y+'px) scale(.2) rotate(60deg)',opacity:.4}],{duration:620,easing:'ease-in',fill:'forwards'}).onfinish=()=>{
    // 数字は、花が着いてから増える
    box.remove();flying--;tell();door.animate([{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:260})
   }
  },stay)
  sounds.play('grass',.3,{loose:true});if(big)setTimeout(()=>sounds.play('sparkle',garden.rare(id)===3?.5:.28,{loose:true}),180)
 })
})()
