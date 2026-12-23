'use strict'
// ぽんの店の仕入れ。１時間ごと、または町が変わるたびに、棚の品が入れ替わる
const market=(()=>{
 const gears=typeof gear==='undefined'?require('./gear'):gear
 const hour=3600000,towns=5
 function stock(s,now,draw){
  const here=(s.town-1)%towns,left=i=>!s.levels[i.id]
  const ids=[0,1,2].map(slot=>{
   const pool=gears.items.filter(i=>i.slot===slot&&left(i)),out=[]
   const take=(from,weigh)=>{
    let n=draw(from.reduce((sum,i)=>sum+weigh(i),0))
    const it=from.find(i=>(n-=weigh(i))<0)
    out.push(it.id);pool.splice(pool.indexOf(it),1)
   }
   // 定番をひとつは置く。残りは、いる町の名物が並びやすい
   const plain=pool.filter(i=>i.town===undefined)
   if(plain.length)take(plain,()=>1)
   while(out.length<3&&pool.length)take(pool,i=>i.town===here?4:1)
   return out
  })
  const all=ids.flat()
  // 掘り出し物をひとつ。３回に１回は、もう鍛えてある
  const hot=all.length?{id:all[draw(all.length)],off:[30,40,50][draw(3)],lv:draw(3)?1:2}:null
  return {hour:Math.floor(now/hour),town:s.town,ids,hot,fresh:true}
 }
 function refresh(s,now,draw){
  const m=s.market
  if(m&&m.hour===Math.floor(now/hour)&&m.town===s.town)return false
  s.market=stock(s,now,draw)
  return true
 }
 const wait=now=>Math.ceil((hour-now%hour)/60000)
 return {hour,stock,refresh,wait}
})()
if(typeof module!=='undefined')module.exports=market
