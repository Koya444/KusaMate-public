'use strict'
const battle=require('./battle')
const daily=require('./daily')
const ceiling=450,fakes=45,roam=[16,12,9]
// ATは珍しく、そのぶん１回転の配当が重い
const pay=5,games=12
// 残りが rich を超えたら、7は回転ではなく大量のくさで返す（ラッシュ突入のときは別）。稼ぎを変えずに、残りがちゃんと減るようにする
const rich=30,jackpot=2500
const upperCap=50,upperEntry=5,perGame=300
// Converted games pay once, after the final stop determines the symbol.
function exchange(s,games){
 const amount=games*perGame
 s.grass+=amount
 s.atTotal+=amount
 return amount
}
function migrateUpper(s){
 if(!s.upper||s.at<=upperCap)return 0
 const amount=exchange(s,s.at-upperCap)
 s.at=upperCap
 return amount
}
function limitChain(s,before){
 let room=before>rich?0:upperCap-s.at
 const kept=[]
 for(const n of s.chain){
  const accepted=Math.min(n,Math.max(0,room))
  if(accepted)kept.push(accepted)
  room-=accepted
  if(n>accepted)s.converted+=exchange(s,n-accepted)
 }
 s.chain=kept
}
function temper(s,p){
 if(s.upper||s.rush||s.at<=rich)return
 p.boosts.cherry=[]
 if(p.faces[0]===4&&!p.rushHit){p.boosts.seven=[];p.value+=jackpot}
}
// Keep the entry draw with the spin, including potential skill-stop triples.
function ticket(p,draw){
 return p.faces[0]===4&&draw(p.mode==='freeze'?3:20)===0
}
// 上乗せ。普段は小さく、ごくまれに大きい。１割で次の上乗せが連鎖し、上限はない。[回転数, 重み(1000分率)]
const tables={
 cherry:[[3,750],[5,180],[10,50],[30,15],[50,4],[100,1]],
 seven:[[3,680],[5,230],[10,70],[30,14],[50,4],[100,2]],
 rush:[[2,640],[3,220],[5,100],[10,30],[30,7],[50,2],[100,1]],
 rushTriple:[[3,650],[5,245],[10,80],[30,18],[50,5],[100,2]],
 rushSeven:[[10,560],[30,270],[50,120],[100,50]]
}
function roll(table,draw){
 let n=draw(1000)
 return table.find(([,w])=>(n-=w)<0)[0]
}
function chain(table,draw){
 const out=[roll(table,draw)]
 while(draw(10)===0)out.push(roll(table,draw))
 return out
}
// 目押しの結果で変わる分も含めて、回転の始めに全部決めておく
function boosts(draw,rush,upper=false){
 if(upper&&rush)return {miss:[1],triple:[2],seven:[5]}
 return rush?{miss:chain(tables.rush,draw),triple:chain(tables.rushTriple,draw),seven:chain(tables.rushSeven,draw)}
  :{miss:[],cherry:draw(12)===0?chain(tables.cherry,draw):[],seven:chain(tables.seven,draw)}
}
function startAT(s){
 s.upper=false;s.challenged=false
 s.at=games;s.atTotal=0;s.rush=0;s.rushTotal=0;s.notice='at'
}
function settleAT(s,p,draw){
 const before=s.at
 s.atTotal+=p.value
 const symbol=p.faces.every(v=>v===p.faces[0])?p.faces[0]:-1
 const all=p.boosts??boosts(draw,!!s.rush,s.upper)
 if(s.rush>0)s.chain=symbol===4?all.seven:symbol>=0?all.triple:all.miss
 else{
  s.at--
  s.chain=symbol===4?all.seven:symbol===2?all.cherry:[]
 }
 if(s.upper)limitChain(s,before)
 s.added=s.chain.reduce((a,b)=>a+b,0)
 if(s.rush>0){
  s.rushTotal+=s.added
  s.notice=--s.rush?'add':'rushEnd'
 }else if(s.added){
  s.notice='add'
  if(p.rushHit??ticket(p,draw)){
   s.rush=3;s.rushTotal=0;s.notice='rush'
  }
 }
 s.at+=s.added
 if(s.at&&!s.added&&p.kingHit&&battle.king(s))s.notice='king'
 if(!s.at){s.upper=false;s.back=5;s.notice='end'}
}
// 前兆。３〜５回転かけて、空の色が育ち、仲間が集まる。結果は始まりの時点で決まっている。
// grade：1青 2緑 3赤 4虹。虹はAT直撃のときだけ。
function begin(real,draw){
 const total=3+draw(3),direct=real&&draw(8)===0,n=draw(100)
 const top=direct?(n<35?3:4):real?(n<8?1:n<40?2:3):n<50?1:n<90?2:3
 // ガセの半分は、答えを見る前に静かに消える
 const fade=!real&&draw(2)===0
 return {step:1,total,end:fade?1+draw(total-1):total,real,direct,fade,top,grade:1,ripe:false}
}
function brew(s){
 const b=s.brew
 if(b.step<b.end){
  b.step++
  b.grade=Math.max(1,Math.round(b.top*b.step/b.total))
 }else if(b.fade)s.brew=null
 else b.ripe=true
}
// 前兆の答え。次のクリックで呼ばれる
function open(s){
 const b=s.brew
 if(!b?.ripe)return false
 s.brew=null;s.notice=''
 if(b.direct)startAT(s)
 else if(b.real&&battle.enterCZ(s))s.notice='cz'
 return true
}
// The role is evaluated after any skill stop. Both tickets are fixed at spin start.
function comeback(p){
 const kinds=new Set(p.faces).size
 if(kinds===1&&p.faces[0]===4)return 12
 const threshold=kinds===1?(p.faces[0]===2?16:6):kinds===2?1:0
 return p.backRoll<threshold||p.rescue?6:0
}
function restore(s,games){
 s.back=0
 s.at=games
 s.notice=games?'return':'over'
}
function reveal(s){
 if(s.notice!=='curtain')return false
 restore(s,s.returnGames)
 delete s.returnGames
 return true
}
function complete(s,p,draw){
 s.notice='';s.added=0;s.chain=[];s.converted=0
 if(p.backRoll!==undefined){
  const games=comeback(p)
  if(s.back===1){
   // Keep the lock through END. No extra click or new spin is needed to reveal.
   s.returnGames=games;s.notice='curtain'
  }else if(games)restore(s,games)
  else s.back--
  return
 }
 // 黄金獣戦の配当だけを計上。残りGと上乗せ抽選は休止。
 if(p.at&&p.run!==undefined&&p.run===s.run&&s.fight?.king){
  s.atTotal+=p.value
  if(s.fight.status==='won'){
   s.upper=true;s.rush=3;s.rushTotal=0;s.notice='upper'
   s.entryG=Math.min(upperEntry,Math.max(0,upperCap-s.at))
   s.at+=upperEntry
   s.converted=migrateUpper(s)
  }else if(s.fight.status==='lost')s.notice='escape'
  return
 }
 if(p.at){
  settleAT(s,p,draw)
  return
 }
 if(p.run!==undefined&&p.run===s.run&&s.fight?.id===2){
  if(s.fight.status==='won'){
   startAT(s)
  }else if(s.fight.status==='lost')s.notice='failed'
  return
 }
 // 通常時のフリーズ：前兆の途中でも、そのままATへ
 if(p.mode==='freeze'&&p.run===undefined){
  s.brew=null;s.reserved=false;s.drought=0
  startAT(s)
  return
 }
 if(s.brew){brew(s);return}
 if(!s.reserved){
  s.drought=(s.drought||0)+1
  s.reserved=s.drought>=ceiling||draw(daily.rules(s).odds[p.phase??0])===0
 }
 if(battle.active(s))return
 if(s.reserved){
  s.brew=begin(true,draw)
  s.drought=0;s.reserved=false
 }else if(p.run===undefined){
  // Only idle spins can start a roaming enemy or a false omen.
  if(draw(fakes)===0)s.brew=begin(false,draw)
  else if(draw(roam[p.phase??0])===0&&battle.encounter(s,draw))s.notice='encounter'
 }
}
module.exports={upperCap,migrateUpper,complete,ticket,reveal,open,boosts,temper,rich,pay,games,ceiling,tables}
