'use strict'
// 取り立て・夜逃げ・くさ回し。返しても終わらず、何回目まで耐えられるかの勝負。
const debt=(()=>{
 const gears=typeof gear==='undefined'?require('./gear'):gear
 const album=typeof stickers==='undefined'?require('./stickers'):stickers
 const period=200,packGap=100,tripAt=3
 // 前半は装備づくりの余裕を残し、後半は普段の収入ぎりぎりで少しずつ苦しくなる
 const bills=[2300,5500,11000,17000,24000,30000],rise=1.06
 const round=n=>n<10000?Math.round(n/100)*100:Math.round(n/1000)*1000
 // 取り立て屋の機嫌で±30%ぶれる。金額は前回の取り立て直後に決まっていて、ずっと見えている。
 const bill=s=>{const n=s.dun||0;return round((bills[n]??bills.at(-1)*rise**(n-bills.length+1))*(s.mood??100)/100)}
 const temper=(s,draw)=>{s.mood=70+draw(61)}
 const left=s=>Math.max(0,period-(s.clock||0))
 const busy=s=>!!(s.fight?.status==='active'||s.at||s.back||s.notice==='curtain'||s.omen||s.brew||s.pending)
 // 普段のくさ回しでは、期限を延ばせない。待ってもらえるのは最後の勝負だけ
 const due=s=>left(s)===0&&!busy(s)&&!s.burn?.last
 function init(s){
  if(s.town===undefined)delete s.packed
  s.town??=1;s.dun??=0;s.clock??=0;s.best??=0;s.flights??=0;s.extra??=0
  s.burn??=null
  if(s.burn?.goal)s.burn.goal=bill(s)
  s.stopAt??='half'
  s.stand??=true;s.stood??=false
  return album.init(s)
 }
 // 消費元によらず、停止した１回転につき１つ進む。決着待ちも最後の勝負も期限は０のまま。
 function tick(s){
  s.clock=Math.min(period,(s.clock||0)+1)
 }
 function travel(s){
  if(!s.packed||busy(s))return null
  s.packed=false
  s.trips=(s.trips||0)+1
  s.town++
  return {type:'trip',destination:album.towns[album.page(s)].name}
 }
 const packCost=s=>3000+500*(s.dun||0)
 // 次の取り立て分は必ず残し、余ったくさだけでシール袋を買う
 function canPack(s){return !s.burn&&!busy(s)&&s.spins-s.packAt>=packGap&&s.grass-bill(s)>=packCost(s)}
 function buyPack(s,draw){
  const cost=packCost(s)
  s.grass-=cost;s.packAt=s.spins
  return {type:'pack',cost,got:album.open(s,draw)}
 }
 function gift(s,draw){
  s.packs--
  return {type:'pack',cost:0,got:album.open(s,draw)}
 }
 function flee(s,draw){
  const set=s.outfits[s.hero].filter(Boolean),stone=s.socket[s.hero]
  const bag=[...set.map(id=>({id,lv:s.levels[id]})),...(stone!=null&&s.stones[stone]?[{gem:stone,...s.stones[stone]}]:[])]
  // とっさに、身につけていた物を１つだけつかむ
  const keep=bag.length?bag[draw(bag.length)]:null
  const out={type:'flee',bill:bill(s),grass:s.grass,dun:s.dun,record:s.dun>s.best,keep,from:album.page(s)}
  s.best=Math.max(s.best,s.dun)
  Object.assign(s,{grass:0,levels:{},outfits:[0,1,2].map(()=>[null,null,null]),stones:Array(6).fill(null),socket:[null,null,null],dust:0,find:null,
   fang:false,lure:false,challenged:false,upper:false,wins:[0,0,0],cleared:[0,0],bossLosses:0,fight:null,reserved:false,drought:0,brew:null,burn:null,stood:false,packed:false,packs:0,dun:0,clock:0,town:s.town+1,flights:s.flights+1})
  delete s.slain
  temper(s,draw)
  if(keep?.id){s.levels[keep.id]=keep.lv;s.outfits[s.hero][gears.items.find(i=>i.id===keep.id).slot]=keep.id}
  else if(keep){s.stones[keep.gem]={rank:keep.rank,plus:keep.plus};s.socket[s.hero]=keep.gem}
  out.to=album.page(s)
  return out
 }
 function collect(s,draw){
  if(!due(s))return null
  const cost=bill(s)
  s.burn=null
  if(s.grass<cost){
   // 足りないときは、残りのくさ全部で最後の勝負に出る（１回の取り立てにつき１度だけ）
   if(s.stand&&!s.stood&&s.grass>=price(s)){
    s.stood=true
    s.burn={from:s.grass,floor:0,goal:cost,spins:0,last:true}
    return {type:'stand',grass:s.grass,short:cost-s.grass,cost}
   }
   return flee(s,draw)
  }
  s.grass-=cost;s.dun++;s.clock=0;s.stood=false;temper(s,draw)
  const record=s.dun>s.best
  s.best=Math.max(s.best,s.dun)
  s.packs+=1+Math.floor(s.dun/3)
  if(s.dun%tripAt===0)s.packed=true
  return {type:'paid',cost,dun:s.dun,record,next:bill(s)}
 }
 // くさ回し１回の値段。着けている装備の実測の見返りより、少しだけ高くしてある（ev-burn.cjsで確認できる）。
 const weight={straw:.1,cap:.15,crown:.45,sickle:.15,rod:.28,blade:.28,bow:.1,bell:.27,bag:.27}
 function price(s){
  const [a,b,c]=!(s.slain>=2)?[55,54,12]:s.slain>=3&&s.trips>0?[45,33,7]:[42,43,9]
  const power=h=>b*s.outfits[h].reduce((n,id)=>n+(id?weight[id]*(s.levels[id]||0):0),0)+(s.socket[h]===5&&s.stones[5]?c*(s.stones[5].rank+s.stones[5].plus):0)
  return Math.round((a+Math.max(...[0,1,2].map(power)))/5)*5
 }
 const free=s=>!!(s.at||s.back)
 function toggle(s){
  if(s.burn?.last)return false
  if(s.burn){s.burn=null;return true}
  if(s.grass<price(s))return false
  const share={half:.5,tenth:.1,all:0}[s.stopAt]??.5
  s.burn={from:s.grass,floor:Math.floor(s.grass*share),goal:s.grass<bill(s)?bill(s):null,spins:0}
  return true
 }
 // 続けられないときは理由を返す
 function burnEnd(s){
  if(!s.burn||busy(s)&&s.fight?.status!=='active')return ''
  if(s.burn.goal&&s.grass>=s.burn.goal&&!busy(s))return 'goal'
  if(s.grass-price(s)<s.burn.floor)return 'floor'
  return ''
 }
 function fuel(s){
  if(!s.burn||burnEnd(s))return false
  if(!free(s)){s.grass-=price(s);s.burn.spins++}
  s.extra++
  return true
 }
 // 場面の長さ（ミリ秒）。この間は回転を待ち、クリックはストックに貯まる。
 const hold={paid:4600,flee:9000,pack:3800,stand:3000,trip:7600}
 return {hold,period,tripAt,packGap,init,bill,left,busy,due,tick,travel,packCost,canPack,buyPack,gift,collect,price,free,toggle,burnEnd,fuel}
})()
if(typeof module!=='undefined')module.exports=debt
