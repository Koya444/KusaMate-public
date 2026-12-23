'use strict'
const gear = (()=>{
 const gems=[
  ['牙のルビー','#e85d61','攻撃',1],['守りの翡翠','#43c294','防御',1],
  ['双葉の琥珀','#ed9b27','２つ揃いで追撃',3],['月露の真珠','#77bfe0','必殺時に回復',1],
  ['巨樹の紫晶','#ab79de','ヌシ戦で攻撃',2],['実りの金剛石','#ffcc42','３つ揃いでくさ',5]
 ].map(([name,color,effect,scale],id)=>({id,name,color,effect,scale}))
 const ranks=['','通常','希少','極上','伝説']
 function gem(s,id=s.socket?.[s.hero]){
  const stone=s.stones?.[id]
  if(!stone)return null
  const spec=gems[id]
  return {...spec,...stone,power:(stone.rank+stone.plus)*spec.scale}
 }
 function drop(s,f,draw){
  const id=f.id*2+draw(2),roll=draw(100)
  const quality=f.king?6:f.id===2?2+f.tier:(f.elite||0)
  const [legend,high,rare]=[[1,6,25],[3,15,50],[7,35,100],[14,60,100],[25,100,100],[45,100,100],[70,100,100]][quality]
  const rank=roll<legend?4:roll<high?3:roll<rare?2:1
  const old=s.stones[id],best=!old||rank>old.rank
  const dust=old?Math.min(rank,old.rank):0
  if(best)s.stones[id]={rank,plus:old?.plus||0}
  s.dust+=dust
  s.find={id,rank,dust,spin:s.spins,best}
 }
 function socket(s,op){
  const v=gem(s,op.gem)
  if(!Number.isInteger(op.gem)||!v||op.hero!==s.hero||op.rank!==v.rank||op.plus!==v.plus)return false
  if(op.type==='socket')s.socket[s.hero]=v.id
  else if(op.type==='removeGem'&&s.socket[s.hero]===v.id)s.socket[s.hero]=null
  else if(op.type==='polish'&&v.plus<3&&s.dust>=costGem(v)){
   s.dust-=costGem(v);s.stones[v.id].plus++
  }else return false
  return true
 }
 function costGem(v){return [3,6,12][v.plus]}
 const slots=['帽子','道具','飾り']
 const items=[
 ['straw','麦わら帽子',0,80,'毎回',1],
 ['cap','森の探検帽',0,160,'２つ揃い',4],
 ['crown','星降る王冠',0,500,'３つ揃い',9],
 ['sickle','草刈り鎌',1,120,'草が出たら',2],
 ['rod','花咲く杖',1,220,'チェリーが出たら',3],
 ['blade','おひさまの剣',1,380,'ベルが出たら',4],
 ['bow','木いちごリボン',2,60,'バラバラ',3],
 ['bell','幸運のすず',2,240,'２つ揃い',5],
 ['bag','どんぐりポーチ',2,340,'毎回',2],
 // ここから町の名物。最後の数字は、朝つゆ・潮かぜ・こな雪・夜市・雲の上
 ['hood','てんとう虫の頭巾',0,320,'バラバラ',3,0],
 ['captain','潮風の船長帽',0,560,'２つ揃い',5,1],
 ['knit','雪んこ帽',0,480,'毎回',1,2],
 ['fox','きつねのお面',0,760,'チェリーが出たら',3,3],
 ['cloud','わた雲のベレー',0,1200,'ATの間',6,4],
 ['mill','風車の槍',1,360,'草が出たら',2,0],
 ['anchor','いかりの大槌',1,820,'３つ揃い',6,1],
 ['icicle','つららの剣',1,680,'バラバラ',4,2],
 ['candy','りんご飴の杖',1,600,'チェリーが出たら',4,3],
 ['rainbow','虹の弓',1,1600,'７が揃ったら',100,4],
 ['clover','四つ葉のブローチ',2,300,'草が出たら',3,0],
 ['shell','さくら貝のお守り',2,440,'ふだんの回転',2,1],
 ['bunny','雪うさぎの根付',2,420,'バラバラ',4,2],
 ['lantern','ほおずき提灯',2,640,'ベルが出たら',4,3],
 ['stardust','星くずの小瓶',2,1100,'３つ揃い',7,4],
 // 絵は gear/ の画像
 ['acorn','どんぐりの兜',0,260,'草が出たら',3],
 ['leafsword','若葉の剣',1,280,'バラバラ',3],
 ['sunflower','ひまわりのブローチ',2,150,'毎回',1],
 ['morning','すみれの帽子',0,380,'草が出たら',3,0],
 ['wheat','麦穂の槍',1,420,'２つ揃い',4,0],
 ['feather','青い鳥の羽',2,340,'チェリーが出たら',3,0],
 ['conch','まき貝の兜',0,600,'ベルが出たら',4,1],
 ['coral','さんごの杖',1,620,'ふだんの回転',2,1],
 ['pearl','ほたて貝のお守り',2,760,'３つ揃い',6,1],
 ['earflap','ぽんぽん毛糸帽',0,540,'２つ揃い',5,2],
 ['snowstaff','雪結晶の杖',1,720,'３つ揃い',6,2],
 ['pinecone','まつぼっくり飾り',2,380,'草が出たら',3,2],
 ['flowerhat','祭りの花笠',0,700,'バラバラ',4,3],
 ['uchiwa','祭りの扇',1,640,'毎回',2,3],
 ['goldfish','夜店の金魚',2,600,'２つ揃い',5,3],
 ['moon','満月の冠',0,1400,'ATの間',6,4],
 ['moonsickle','三日月の鎌',1,1500,'３つ揃い',7,4],
 ['dewdrop','虹のしずく',2,1200,'７が揃ったら',80,4]
 ].map(([id,name,slot,price,when,power,town])=>({id,name,slot,price,when,power,town}))
 const values={straw:[0,2],cap:[0,4],crown:[3,3],sickle:[3,0],rod:[4,1],blade:[6,0],bow:[1,1],bell:[2,1],bag:[0,3],
  hood:[0,4],captain:[2,3],knit:[0,6],fox:[4,1],cloud:[2,3],mill:[4,1],anchor:[7,0],icicle:[5,1],candy:[3,2],rainbow:[5,1],clover:[1,1],shell:[0,4],bunny:[1,2],lantern:[2,2],stardust:[1,2],
  acorn:[0,5],leafsword:[5,0],sunflower:[1,2],morning:[1,3],wheat:[4,1],feather:[2,1],conch:[0,6],coral:[4,2],pearl:[0,4],earflap:[0,5],snowstaff:[5,1],pinecone:[1,2],flowerhat:[1,4],uchiwa:[3,1],goldfish:[1,3],moon:[3,3],moonsickle:[6,1],dewdrop:[2,2]}
 function stats(id,lv){
  const [a,d]=values[id]
  return {atk:a*lv,def:d*lv}
 }
 function total(s,set=s.outfits[s.hero]){
  let atk=5,def=1
  for(const id of set)if(id){
   const v=stats(id,s.levels[id]||1)
   atk+=v.atk;def+=v.def
  }
  const v=gem(s)
  if(v?.id===0)atk+=v.power
  if(v?.id===1)def+=v.power
  if(v?.id===4&&s.fight?.id===2&&s.fight.status==='active')atk+=v.power
  return {atk,def}
 }
 function init(s){
  s.stones??=Array(6).fill(null)
  s.socket??=[null,null,null]
  s.dust??=0
  s.levels??={}
  s.outfits??=Array.from({length:3},()=>[null,null,null])
  return s
 }
 function cost(it,lv){return lv===0?it.price:Math.ceil(it.price*lv*.75)}
 // 棚に出ている品だけ買える。掘り出し物は、値引きや鍛え済みのことがある
 function offer(s,it){
  const m=s.market
  if(!m)return {price:it.price,lv:1}
  if(!m.ids.flat().includes(it.id))return null
  return m.hot?.id===it.id?{price:Math.ceil(it.price*(100-m.hot.off)/100),lv:m.hot.lv,hot:true}:{price:it.price,lv:1}
 }
 const charms=[
  {key:'fang',name:'牙のお守り',price:900,effect:'次のCZの間、攻撃＋15'},
  {key:'lure',name:'黄金の鈴',price:2400,effect:'黄金獣２倍・＋２G・被ダメ上限６'}
 ]
 function change(s,op){
  if(op.type==='charm'){
   const it=charms.find(v=>v.key===op.key)
   if(!it||s[it.key]||s.grass<it.price)return false
   s.grass-=it.price;s[it.key]=true
   return true
  }
  if(['socket','removeGem','polish'].includes(op.type))return socket(s,op)
  const it=items.find(i=>i.id===op.id)
  if(!it||op.hero!==s.hero)return false
  const lv=s.levels[it.id]||0,set=s.outfits[s.hero]
  if(op.lv!==lv)return false
  if(op.type==='buy'||op.type==='up'){
   if((op.type==='buy')!==(lv===0)||lv>=5)return false
   const deal=lv?{price:cost(it,lv),lv:lv+1}:offer(s,it)
   if(!deal||s.grass<deal.price||op.price!==undefined&&op.price!==deal.price)return false
   s.grass-=deal.price;s.levels[it.id]=deal.lv
   if(!lv)set[it.slot]=it.id
  }else if(op.type==='wear'&&lv)set[it.slot]=it.id
  else if(op.type==='off'&&set[it.slot]===it.id)set[it.slot]=null
  else return false
  return true
 }
 function bonus(s,faces){
  const count=new Set(faces).size
  const check={'毎回':true,'２つ揃い':count===2,'３つ揃い':count===1,'バラバラ':count===3,'草が出たら':faces.includes(0),'ベルが出たら':faces.includes(1),'チェリーが出たら':faces.includes(2),'７が揃ったら':count===1&&faces[0]===4,'ATの間':!!s.at,'ふだんの回転':!s.at&&!s.back}
  const v=gem(s)
  return (v?.id===5&&count===1?v.power:0)+items.reduce((n,it)=>n+(s.outfits[s.hero][it.slot]===it.id&&check[it.when]?it.power*s.levels[it.id]:0),0)
 }
 return {charms,gem,gems,ranks,drop,costGem,stats,total,items,slots,init,cost,offer,change,bonus}
})()
if(typeof module!=='undefined')module.exports=gear
