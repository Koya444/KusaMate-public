// Each full-height reel has its own neighbours. The centre payline stays fixed.
const strips=[[0,3,1,4,2],[0,4,1,3,2],[0,1,2,3,4]]
const reels=[...document.querySelectorAll('canvas')].map(a=>a.getContext('2d'))
function stopped(t,mode){
 if(mode==='freeze')return reelRules.ice.stops.filter(x=>t>=x).length
 return t>=850?(mode==='aim'||t<1030?2:3):t>=680?1:0
}
function paint(ids,elapsed=2000,mode,pending,quiet=false){
 reels.forEach((c,i)=>{
 const f=Math.min(1,elapsed/(680+175*i+(pending?reelRules.delay(pending):0)))
 let y=(quiet?2:8)*(1-f)**1.65,face=ids[i],size=5
 if(mode==='aim'&&i===2){
  face=ids[0];size=3
  y=reelRules.position(elapsed)+Math.max(0,900-elapsed)/130
 }
 if(mode==='freeze'){
  const ice=reelRules.ice
  const t=Math.min(1,Math.max(0,(elapsed-ice.reverse)/(ice.stops[i]-ice.reverse)))
  y=elapsed<ice.out?9+i-elapsed/120:-(9-i)*(1-t)**1.65
 }
 if(pending?.hand&&mode!=='aim')y=mode==='freeze'&&elapsed<reelRules.ice.reverse?y:mode==='freeze'?-(9-i)+(elapsed-reelRules.ice.reverse)/157:-elapsed/(102+i*8)
 if(pending?.hand&&mode==='aim'&&i!==2)y=-elapsed/(102+i*8)
 if(pending?.held&(1<<i)){y=0;face=ids[i];size=5}
 y=(y%size+size)%size
 const tall=c.canvas.height===336
 const strip=tall&&size===5?strips[i]:null
 if(strip)face=strip.indexOf(face)
 if(pending?.replaying){
  const from=pending.decoy[i],to=pending.faces[i]
  face=strip?strip.indexOf(from):from
  const end=strip?strip.indexOf(to):to
  const progress=Math.max(0,Math.min(1,(elapsed-reelRules.rewind)/(reelRules.landAt-reelRules.rewind-110*(2-i))))
  y=from===to?0:((end-face-size)*progress*(2-progress)+size*3)%size
 }
 c.clearRect(0,0,c.canvas.width,c.canvas.height)
 for(let k=-2;k<=3;k++){
 const j=(face+Math.floor(y)+k)%size
 const ix=(j+size)%size,img=icons[strip?strip[ix]:ix],distance=k-y%1
 if(tall){
  const height=141-Math.min(28,Math.abs(distance)*22)
  c.drawImage(img,0,168+distance*136-height/2,224,height)
 }else c.drawImage(img,0,12+144*distance,168,120)
 }
 })
}
