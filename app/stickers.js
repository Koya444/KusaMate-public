'use strict'
// シール帳の中身。町ごとに12種×4仕上げ＋記念12種。夜逃げしてもここだけは消えない。
const stickers=(()=>{
 const finishes=['ふつう','キラ','金','虹']
 const towns=[
  {name:'朝つゆの町',mark:'風車',sky:['#9fe0ee','#fff3c9'],poses:[0,1,2]},
  {name:'潮かぜの町',mark:'灯台',sky:['#5fb7ea','#d8f6f2'],poses:[5,1,6]},
  {name:'こな雪の町',mark:'雪だるま',sky:['#a9bfe8','#f4f8ff'],poses:[3,8,7]},
  {name:'夜市の町',mark:'ちょうちん',sky:['#4b2d73','#f0956b'],poses:[2,4,6]},
  {name:'雲の上の町',mark:'虹の橋',sky:['#ffc5dd','#fff6d8'],poses:[6,8,2]}
 ]
 const heroes=['もこ','カッパ','くるり'],moods=['きりっ','やっほー','わーい','しょんぼり','むっ','びっくり','にこにこ','ぺこり','すやすや']
 const foes=['ワルカブ','ドクダケ','ヌシ']
 const size=12
 // 0-8:３匹×３表情 9-10:敵 11:町の名物
 function info(town,i){
  const t=towns[town]
  if(i<9)return {kind:'hero',hero:i%3,pose:t.poses[Math.floor(i/3)],name:heroes[i%3]+'・'+moods[t.poses[Math.floor(i/3)]]}
  if(i<11){const id=(town+i-9)%3;return {kind:'foe',id,name:foes[id]}}
  return {kind:'mark',name:t.mark}
 }
 const memos=[
  ['saved','くさ回しで間に合った',s=>s.burnSaved>0],
  ['old','古代のヌシ討伐',s=>s.slain>=2],
  ['thousand','千年のヌシ討伐',s=>s.slain>=3],
  ['world','世界樹のヌシ討伐',s=>s.slain>=4],
  ['seven','777',s=>!!s.faces?.every(x=>x===4)],
  ['freeze','時が止まった日',s=>s.result==='freeze'],
  ['rush','豊穣ラッシュ',s=>s.rush>0],
  ['back','残照からの復活',s=>s.notice==='return'],
  ['trip','温泉旅行',s=>s.trips>0],
  ['paid','はじめての返済',s=>s.best>=1],
  ['tough','５回耐えた',s=>s.best>=5],
  ['flee','夜逃げ',s=>s.flights>0]
 ].map(([id,name,test])=>({id,name,test}))
 function init(s){
  s.album??={}
  s.memos??={}
  s.packs??=0
  s.packAt??=0
  return s
 }
 const page=s=>((s.town||1)-1)%towns.length
 // 取り立てを耐えた回数が多いほど、良い仕上げが出やすい（万分率）
 function odds(s){
  const n=Math.min(8,s.dun||0)
  const rainbow=40+n*20,gold=300+n*90,shiny=1500+n*150
  return [10000-rainbow-gold-shiny,shiny,gold,rainbow]
 }
 // 同じ仕上げが４枚になったら、３枚が一段上の１枚に変わる
 function add(s,town,i,finish){
  const key=town+'-'+i,row=s.album[key]??=[0,0,0,0],isNew=!row.some(Boolean)
  row[finish]++
  let up=finish
  while(up<3&&row[up]>=4){row[up]-=3;row[++up]++}
  return {town,i,finish,isNew,up:up>finish?up:null}
 }
 function open(s,draw){
  const town=page(s),o=odds(s),got=[]
  for(let k=0;k<2;k++){
   let r=draw(10000),f=0
   while(r>=o[f])r-=o[f++]
   got.push(add(s,town,draw(size),f))
  }
  return got
 }
 function commemorate(s){
  const got=[]
  for(const m of memos)if(!s.memos[m.id]&&m.test(s)){s.memos[m.id]=1;got.push(m.id)}
  return got
 }
 const best=row=>row?row.reduce((a,n,i)=>n?i:a,-1):-1
 function tally(s){
  let kinds=0,all=0
  for(const row of Object.values(s.album||{})){if(row.some(Boolean))kinds++;all+=row.filter(Boolean).length}
  return {kinds,all,kindsMax:towns.length*size,allMax:towns.length*size*4,memos:Object.keys(s.memos||{}).length}
 }
 return {finishes,towns,size,info,memos,init,page,odds,add,open,commemorate,best,tally}
})()
if(typeof module!=='undefined')module.exports=stickers
