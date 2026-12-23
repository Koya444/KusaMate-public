'use strict'
const battle=(()=>{
 const enemies=[
  {name:'ワルカブ',place:'朝露の畑',hp:49,atk:7,gold:50},
  {name:'ドクダケ',place:'木もれ日の森',hp:175,atk:13,gold:145},
  {name:'ヌシの切り株',place:'夕焼けの丘',hp:460,atk:24,gold:360}
 ]
 const bosses=[
  {...enemies[2],name:'若木のヌシ',hp:300,atk:21,gold:240},
  enemies[2],
  {...enemies[2],name:'古代のヌシ',hp:580,atk:28,gold:620},
  {...enemies[2],name:'千年のヌシ',hp:1200,atk:32,gold:1500},
  {...enemies[2],name:'世界樹のヌシ',hp:1600,atk:36,gold:3000},
  {...enemies[2],name:'黄金獣グランガ',hp:960,atk:32,gold:1800}
 ]
 function opponent(id,rank=1,elite=0){
  if(id===2)return bosses[rank]
  const e=enemies[id]
  if(!elite)return e
  return {...e,name:['','強','極'][elite]+'・'+e.name,hp:e.hp*(1+2*elite),atk:e.atk+5*elite,gold:e.gold*(1+elite)}
 }
 // 古代を倒すと千年、千年を倒して温泉旅行に行くと世界樹が現れる。
 function ceiling(s){return !(s?.slain>=2)?2:s.slain>=3&&s.trips>0?4:3}
 // 累積の出現率。強いヌシが解放されるほど、弱いヌシは出にくくなる。
 const table={2:[25,80,100],3:[5,20,50,100],4:[0,5,20,55,100]}
 function rank(draw,losses=0,s){
  const top=ceiling(s)
  if(losses>=2)return top-2
  const n=draw(100)
  return table[top].findIndex(x=>n<x)
 }
 const max=40
 const skills=[
  {passive:'ふわもこガード',effect:'被ダメージを2軽減（最低1）',name:'ひだまりの毛布',detail:'味方のHPを10回復して攻撃',color:'#a84b56'},
  {passive:'お皿返し',effect:'耐えたら敵の攻撃力の半分を返す',name:'大波がえし',detail:'反撃を防ぎ、敵の攻撃力×2を追加',color:'#19738c'},
  {passive:'追いどんぐり',effect:'2つ以上揃うと攻撃力の半分を追加',name:'木の実しぐれ',detail:'攻撃力×2の追加ダメージ',color:'#9b501b'}
 ]
 const charge=3
 function incoming(enemy,def,hero,ready){
  if(hero===1&&ready)return 0
  const raw=enemy.atk-def
  // Against bosses, armor beyond the last eight points has half effect.
  const hit=bosses.includes(enemy)&&raw<8?Math.ceil((8+raw)/2):raw
  return Math.max(1,hit-(hero===0?2:0))
 }
 function init(s){
  s.cleared??=[0,0]
  s.wins??=[0,0,0]
  s.run??=0
  s.fight??=null
  if(s.fight)s.fight.gauge??=[0,0,0]
  return s
 }
 function active(s){return s.fight?.status==='active'}
 function prepare(s,f,level){
  f.level=level
  f.left+=level*(f.cz?110:f.id===1?115:72)
  f.maxLife=f.left
  if(f.cz||f.king){
   const key=f.king?'lure':'fang'
   f.charm=!!s[key]
   if(f.charm)s[key]=false
   f.limit=f.king?(f.charm?7:5):8
  }else if(f.elite)f.limit=f.elite===2?5:7
 }
 function king(s){
  if(!s.at||active(s)||s.upper||s.rush||s.challenged||s.back)return false
  s.challenged=true
  s.run++
  s.fight={id:2,tier:5,king:true,hp:max,left:bosses[5].hp,status:'active',turn:0,reward:0,gauge:[0,0,0]}
  prepare(s,s.fight,0)
  return true
 }
 function enterCZ(s){
  if(active(s)||s.at||s.back)return false
  const tier=s.nextRank??1
  s.run++
  s.fight={id:2,tier,hp:max,left:bosses[tier].hp,status:'active',turn:0,reward:0,gauge:[0,0,0],cz:true}
  prepare(s,s.fight,Math.min(6,Math.floor(s.wins[2]/2))*(tier===0||tier>=3?0:1))
  return true
 }
 function change(s,op){
  if(op.type!=='retreat'||op.run!==s.run||!active(s))return false
  if(s.fight.king)return false
  s.fight.status='retreat'
  return true
 }
 function encounter(s,draw){
  if(active(s)||s.at||s.back||s.reserved)return false
  const id=s.wins[0]?draw(2):0
  const roll=draw(100)
  const elite=!s.wins[id]?0:s.cleared[id]>=1&&roll<15?2:roll<40?1:0
  s.run++
  s.fight={id,tier:1,elite,hp:max,left:opponent(id,1,elite).hp,status:'active',turn:0,reward:0,gauge:[0,0,0]}
  prepare(s,s.fight,elite?Math.min(6,Math.floor(s.wins[id]/3)):0)
  return true
 }
 function strike(faces){
  if(faces.every(v=>v===4))return ['黄金の一撃',5]
  return [['大技',2.5],['連撃',1.5],['通常攻撃',1]][new Set(faces).size-1]
 }
 function bossRoll(p){
  const parts=p.faces.map(icon=>Math.max(1,Math.round(p.atk*[25,35,45,0,100][icon]/100)))
  const multiplier=p.faces.every(x=>x===4)?(p.mode==='freeze'?3:2):strike(p.faces)[1]
  const amount=Math.round(parts.reduce((sum,n)=>sum+n,0)*multiplier)
  return {parts,multiplier,amount,faces:p.faces.slice()}
 }
 function resolve(s,p){
  if(!active(s)||p.run!==s.run)return
  const b=s.fight,e=opponent(b.id,b.tier,b.elite)
  const [move,mult]=strike(p.faces)
  s.lastBattleSpin=s.spins
  b.turn++
  const h=p.hero
  b.actor=h
  b.missed=!!p.whiff
  if(!b.missed)b.gauge[h]=(b.gauge[h]+1)%charge
  b.special=!b.missed&&b.gauge[h]===0
  b.move=b.missed?'空振り':b.special?skills[h].name:move
  b.heal=h===0&&b.special?Math.min(10,max-b.hp):0
  if(b.special&&p.healGem)b.heal=Math.min(max-b.hp,b.heal+p.healGem)
  b.hp+=b.heal
  b.extra=0
  if(h===1&&b.special)b.extra=e.atk*2
  if(h===2)b.extra=(mult>1?Math.ceil(p.atk/2):0)+(b.special?2*p.atk:0)
  if(!b.missed&&p.pairGem&&mult===1.5)b.extra+=p.pairGem
  if(b.id===2)b.roll=bossRoll(p)
  b.damage=b.missed?0:(b.roll?.amount??Math.round(p.atk*mult))+b.extra
  if((b.cz||b.king)&&p.faces.every(x=>x===4))b.damage=Math.max(b.damage,b.left)
  b.left=Math.max(0,b.left-b.damage)
  b.hit=b.left?incoming(e,p.def,h,b.special):0
  if(b.cz)b.hit=Math.min(6+Math.ceil((b.level||0)/2),b.hit)
  if(b.king)b.hit=Math.min(b.charm?6:9,b.hit)
  b.hp=Math.max(0,b.hp-b.hit)
  // A lethal counterattack ends the fight before reflection.
  if(!b.missed&&h===1&&b.hit&&b.hp){
   const reflected=Math.ceil(e.atk/2)
   b.extra+=reflected
   b.damage+=reflected
   b.left=Math.max(0,b.left-reflected)
  }
  // ヌシ戦の土壇場。負けるはずの最後の一撃が、決まった確率で逆転になる（抽選は回転の始めに済んでいる）
  b.turnabout=!!(b.cz&&p.guts&&b.left&&(!b.hp||b.turn>=8))
  if(b.turnabout){b.damage+=b.left;b.left=0;b.missed=false;b.hit=0;b.hp=Math.max(1,b.hp)}
  if(!b.left){
   b.status='won'
   b.reward=b.king?e.gold:e.gold*(s.wins[b.id]===0?2:1)
   s.grass+=b.reward
   if(b.king)s.kingWins=(s.kingWins||0)+1
   else s.wins[b.id]++
   if(b.id===2&&!b.king){
    s.slain=Math.max(s.slain??-1,b.tier)
    // 手放した種は、その町で花になる。夜逃げしても枯れない
    const here=((s.town||1)-1)%5
    s.blooms??={}
    ;(s.blooms[here]??=[0,0,0,0,0])[b.tier]++
   }
   if(b.elite)s.cleared[b.id]=Math.max(s.cleared[b.id],b.elite)
  }else if(!b.hp||b.turn>=(b.cz?8:b.king||b.elite?b.limit:Infinity))b.status='lost'
 }
 // この回転でヌシ戦の答えが出るか。答えは、次のクリックまで伏せる
 function decisive(s){
  if(!active(s)||!s.fight.cz||s.pending?.run!==s.run)return false
  const t=structuredClone(s)
  resolve(t,t.pending)
  return t.fight.status==='lost'||t.fight.status==='won'&&t.fight.turn>=7
 }
 return {king,decisive,encounter,enterCZ,ceiling,rank,bosses,opponent,bossRoll,skills,charge,incoming,init,active,change,resolve,enemies,max,strike}
})()
if(typeof module!=='undefined')module.exports=battle
