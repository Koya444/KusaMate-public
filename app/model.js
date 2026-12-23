const cycle=require('./cycle')
const fortune=require('./fortune'),daily=require('./daily')
const battle=require('./battle'),gear=require('./gear')
const {randomInt}=require('node:crypto')
const fresh=()=>({hero:0,enabled:false,asked:false,top:true,total:0,grass:0,spins:0,faces:[0,2,3],pending:null})
const stock=s=>Math.floor(s.total/10)+(s.extra||0)-s.spins
function play(s,draw=randomInt){
 if(s.omen||s.brew?.ripe||s.notice==='curtain'||s.pending||stock(s)<1)return false
 const config=daily.rules(s)
 const phase=s.at?2:s.back?1:s.phase??0
 // 通常時は、夜でも静かに回る。夜の熱さはヌシの来やすさのほうにある
 const calm=!s.at&&!s.back&&!battle.active(s),luck=calm?0:phase
 const {seven,triple,pair}=fortune.phases[luck]
 const a=draw(s.at?pair:100),x=draw(3)
 const faces=a<seven?[4,4,4]:a<triple?[x,x,x]:a<pair?[x,(x+1)%3,x]:[x,(x+1)%3,(x+2)%3]
 const value=a<seven?100:a<triple?[20,30,40][x]:a<pair?10:calm?0:3
 const bonus=s.outfits?gear.bonus(s,faces):0
 s.pending={faces,value:value+bonus,bonus,hero:s.hero}
 // 通常時のフリーズはAT確定。そのぶん、めったに来ない（約1000回転に1回）
 if(a<seven&&draw(calm?20:4)===0){
  s.pending.mode='freeze'
  s.pending.value+=100
 }else if(a>=triple&&a<pair&&s.aim!==false&&draw(3)===0){
  const plus=s.outfits?gear.bonus(s,[x,x,x]):0
  const alt=s.outfits?gear.bonus(s,[x,x,(x+2)%3]):0
  Object.assign(s.pending,{other:{bonus:alt,value:10+alt},mode:'aim',faces:[x,x,(x+1)%3],triple:{bonus:plus,value:[20,30,40][x]+plus}})
 }
 s.pending.phase=phase
 const row=a<seven?0:a<triple?1:a<pair?2:3
 const luckyNo=draw(fortune.bucket(luck,row))
 // 前兆の間は、１回転ごとの予告を出さない
 s.pending.cue=s.brew?0:calm?fortune.murmur(row,luckyNo):fortune.cue(phase,row,luckyNo)
 s.pending.whiff=row===3&&s.pending.cue>0
 if(s.at){
  s.pending.at=true
  for(const item of [s.pending,s.pending.triple,s.pending.other])if(item)item.value*=cycle.pay*(s.upper?2:1)
  s.pending.boosts=cycle.boosts(draw,!!s.rush,s.upper)
 }else if(s.back){
  s.pending.backRoll=draw(config.back)
  s.pending.rescue=s.back===1&&draw(config.back)<12
 }else s.pending.next=fortune.next(phase,(s.age||0)+1,draw,config.nightExit)
 fortune.show(s.pending,draw)
 if(s.at&&!s.rush&&!battle.active(s)){
  s.pending.rushHit=cycle.ticket(s.pending,draw)
  cycle.temper(s,s.pending)
  if(s.at>1&&!s.upper&&!s.challenged&&a>=seven)s.pending.kingHit=draw(s.lure?5:10)===0
 }
 if(battle.active(s))Object.assign(s.pending,{run:s.run,...gear.total(s)})
 const gem=gear.gem(s)
 if(gem?.id===2)s.pending.pairGem=gem.power
 if(gem?.id===3)s.pending.healGem=gem.power
 if(battle.active(s)&&s.fight.king)s.pending.atk+=12
 if(battle.active(s)&&s.fight.cz){s.pending.atk+=s.fight.charm?27:12;s.pending.guts=draw(100)<config.guts}
 return true
}
function finish(s,draw=randomInt){
 if(!s.pending)return false
 if(s.pending.next)Object.assign(s,s.pending.next)
 s.result=s.pending.mode==='aim'?'auto':s.pending.mode||''
 s.faces=s.pending.faces;s.grass+=s.pending.value;s.spins++;battle.resolve(s,s.pending)
 if(s.lastBattleSpin===s.spins&&s.fight?.status==='won'){
  gear.init(s)
  gear.drop(s,s.fight,draw)
 }
 s.pending=null
 return true
}
module.exports={fresh,stock,play,finish}
