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
 ['bag','どんぐりポーチ',2,340,'毎回',2]
 ].map(([id,name,slot,price,when,power])=>({id,name,slot,price,when,power}))
 const values={straw:[0,2],cap:[0,4],crown:[3,3],sickle:[3,0],rod:[4,1],blade:[6,0],bow:[1,1],bell:[2,1],bag:[0,3]}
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
   const price=cost(it,lv)
   if(s.grass<price)return false
   s.grass-=price;s.levels[it.id]=lv+1
   if(!lv)set[it.slot]=it.id
  }else if(op.type==='wear'&&lv)set[it.slot]=it.id
  else if(op.type==='off'&&set[it.slot]===it.id)set[it.slot]=null
  else return false
  return true
 }
 function bonus(s,faces){
  const count=new Set(faces).size
  const check={'毎回':true,'２つ揃い':count===2,'３つ揃い':count===1,'バラバラ':count===3,'草が出たら':faces.includes(0),'ベルが出たら':faces.includes(1),'チェリーが出たら':faces.includes(2)}
  const v=gem(s)
  return (v?.id===5&&count===1?v.power:0)+items.reduce((n,it)=>n+(s.outfits[s.hero][it.slot]===it.id&&check[it.when]?it.power*s.levels[it.id]:0),0)
 }
 return {charms,gem,gems,ranks,drop,costGem,stats,total,items,slots,init,cost,change,bonus}
})()
if(typeof module!=='undefined')module.exports=gear
