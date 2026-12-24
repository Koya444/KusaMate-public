'use strict'
// 花畑。歩いていると相棒が花の種を見つけ、ふるさとに咲く。夜逃げをしても、ここだけは消えない。
const garden=(()=>{
 // 町ごとに４種。前の２つはよく見つかり、３つめは少しめずらしく、４つめはめったに見つからない
 const names=['たんぽぽ','しろつめくさ','すずらん','朝つゆの花','はまひるがお','ひまわり','ハイビスカス','真珠の花','スノードロップ','パンジー','クリスマスローズ','氷の花','あさがお','ほおずき','ダリア','花火の花','わたげ','コスモス','星の花','にじいろチューリップ']
 const towns=5,keep=300,odds=[44,38,15,3]
 // 花が増えると、ふるさとに帰ってくるもの
 const homes=[5,15,30,50,80,120,170,230,300]
 const rare=id=>id%4
 const today=now=>now.getFullYear()*10000+(now.getMonth()+1)*100+now.getDate()
 const page=s=>((s.town||1)-1)%towns
 const roll=draw=>{let n=draw(100),k=0;while(n>=odds[k])n-=odds[k++];return k}
 function plant(g,id,date){
  const isNew=!g.kinds[id]
  g.kinds[id]=(g.kinds[id]||0)+1;g.first[id]??=date;g.total++
  g.field.push([id,date]);if(g.field.length>keep)g.field.shift()
  return isNew
 }
 function init(s,draw,now=new Date()){
  if(s.garden)return s
  const g=s.garden={field:[],kinds:{},first:{},total:0,days:0,day:0,next:(s.spins||0)+6}
  // 前から遊んでいる人は、歩いてきたぶんが、もう咲いている
  const reach=Math.min(towns,s.far||s.town||1)
  for(let i=Math.min(100,Math.floor((s.spins||0)/40));i>0;i--)plant(g,draw(reach)*4+roll(draw),today(now))
  return s
 }
 // その日はじめての花は、まだ持っていない花から（来たことのある町のもの）
 function special(s,draw){
  const reach=Math.min(towns,s.far||1)*4,all=Array.from({length:reach},(_,i)=>i),miss=all.filter(i=>!s.garden.kinds[i])
  const near=miss.filter(i=>rare(i)<3),pool=near.length?near:miss.length?miss:all.filter(i=>rare(i)>=2)
  return pool[draw(pool.length)]
 }
 // １回転が終わるたびに呼ぶ。にぎやかな場面の間は待つ
 function step(s,draw,busy,now=new Date()){
  const g=s.garden,date=today(now)
  if(!g||busy||s.spins<g.next)return null
  const daily=g.day!==date
  if(daily){g.day=date;g.days++}
  const id=daily?special(s,draw):page(s)*4+roll(draw)
  g.next=s.spins+30+draw(21)
  return {id,daily,isNew:plant(g,id,date)}
 }
 return {names,homes,towns,rare,init,step}
})()
if(typeof module!=='undefined')module.exports=garden
