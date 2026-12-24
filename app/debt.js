'use strict'
// 取り立て・夜逃げ・くさ回し。返しても終わらず、何回目まで耐えられるかの勝負。
const debt=(()=>{
 const gears=typeof gear==='undefined'?require('./gear'):gear
 const album=typeof stickers==='undefined'?require('./stickers'):stickers
 const period=200,packGap=100,tripAt=3,stay=30
 // 前半は装備づくりの余裕を残し、後半は普段の収入ぎりぎりで少しずつ苦しくなる
 const bills=[2300,5500,11000,17000,24000,30000],rise=1.06
 // はじめての旅に出るまでは、やさしい。装備をそろえながらでも、たいてい返せる
 const first=[1000,2800,5000]
 const round=n=>n<10000?Math.round(n/100)*100:Math.round(n/1000)*1000
 // 取り立て屋の機嫌で±30%ぶれる。金額は前回の取り立て直後に決まっていて、ずっと見えている。
 const bill=s=>{const n=s.dun||0;return round(((s.trips>0?bills:first)[n]??bills[n]??bills.at(-1)*rise**(n-bills.length+1))*(s.mood??100)/100)}
 const temper=(s,draw)=>{s.mood=70+draw(61)}
 const left=s=>Math.max(0,period-(s.clock||0))
 const busy=s=>!!(s.fight?.status==='active'||s.at||s.back||s.notice==='curtain'||s.omen||s.brew||s.pending)
 // 普段のくさ回しでは、期限を延ばせない。待ってもらえるのは最後の勝負だけ
 const due=s=>left(s)===0&&!busy(s)&&!s.burn?.last
 function init(s){
  if(s.town===undefined)delete s.packed
  s.town??=1;s.dun??=0;s.clock??=0;s.best??=0;s.flights??=0;s.extra??=0
  // いちばん遠くまで歩いた町。夜逃げで戻っても減らない
  s.far=Math.max(s.far||0,s.town);s.skies??=0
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
  // 返し終えた町のお祭りを、すこし眺めてから旅立つ
  if(!s.packed||(s.clock||0)<stay||busy(s))return null
  s.packed=false
  s.trips=(s.trips||0)+1
  s.town++
  const sky=album.page(s)===album.towns.length-1,again=sky?s.skies>0:s.town<=(s.far||0)
  if(sky)s.skies=(s.skies||0)+1
  s.far=Math.max(s.far||0,s.town)
  return {type:'trip',destination:album.towns[album.page(s)].name,sky,again}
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
  // 先の町へ進めるのは、３回返したときだけ。夜逃げでは、ひとつ前の町へ戻る（朝つゆの町より前へは戻らない）
  const back=album.page(s)?s.town-1:s.town
  s.far=Math.max(s.far||0,s.town)
  Object.assign(s,{grass:0,levels:{},outfits:[0,1,2].map(()=>[null,null,null]),stones:Array(6).fill(null),socket:[null,null,null],dust:0,find:null,
   fang:false,lure:false,challenged:false,upper:false,wins:[0,0,0],cleared:[0,0],bossLosses:0,fight:null,reserved:false,drought:0,brew:null,burn:null,stood:false,packed:false,packs:0,dun:0,clock:0,town:back,flights:s.flights+1})
  delete s.slain;delete s.market
  temper(s,draw)
  if(keep?.id){s.levels[keep.id]=keep.lv;s.outfits[s.hero][gears.items.find(i=>i.id===keep.id).slot]=keep.id}
  else if(keep){s.stones[keep.gem]={rank:keep.rank,plus:keep.plus};s.socket[s.hero]=keep.gem}
  out.to=album.page(s);out.rooted=s.town<s.far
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
 const weight={straw:.1,cap:.15,crown:.45,sickle:.15,rod:.28,blade:.28,bow:.1,bell:.27,bag:.27,hood:.15,captain:.3,knit:.14,fox:.3,cloud:.32,mill:.23,anchor:.52,icicle:.26,candy:.3,rainbow:.6,clover:.29,shell:.24,bunny:.21,lantern:.38,stardust:.4,
  acorn:.23,leafsword:.15,sunflower:.16,morning:.24,wheat:.24,feather:.24,conch:.3,coral:.22,pearl:.42,earflap:.24,snowstaff:.52,pinecone:.24,flowerhat:.18,uchiwa:.28,goldfish:.27,moon:.45,moonsickle:.58,dewdrop:.52}
 function price(s){
  const [a,b,c]=!(s.slain>=2)?[65,54,12]:s.slain>=3&&s.trips>0?[55,36,7]:[55,43,9]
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
 const hold={paid:4600,flee:12000,pack:3800,stand:3000,trip:11000,sky:16400,ton:18500}
 // 雲の上の町に着く旅だけは、温泉のあとに続きがある。返済のあとは、草がのびるのを見せてから次へ進む
 const lasts=x=>hold[x.type]+(x.sky?hold.sky:0)+(x.type==='paid'?2400:0)
 // いまの町に、どれだけ草がもどったか（0〜1）。持ってきた種が少しずつ伸び、返すたびにカラスがまいて一気に増える
 // はじまりの草原（雲の上の町）は、もともと枯れきっていない
 const bloom=s=>{
  const n=s.packed?3:((s.dun||0)%tripAt)+.4*Math.min(1,(s.clock||0)/period),k=Math.round(Math.min(1,n/tripAt)*60)/60
  // 前に返しきった町には、根づいた草が残っている
  const root=album.page(s)===album.towns.length-1?.5:s.town<(s.far||0)?.3:0
  return Math.round((root+k*(1-root))*1000)/1000
 }
 return {hold,lasts,bloom,period,tripAt,stay,packGap,init,bill,left,busy,due,tick,travel,packCost,canPack,buyPack,gift,collect,price,free,toggle,burnEnd,fuel}
})()
if(typeof module!=='undefined')module.exports=debt
