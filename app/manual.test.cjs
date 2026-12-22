const a=require('node:assert/strict'),r=require('./reels'),m=require('./model'),battle=require('./battle'),gear=require('./gear')
const fresh=()=>battle.init(gear.init({...m.fresh(),wins:[1,1,0],total:20}))
for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
 let s=fresh()
 battle.enterCZ(s)
 const draw=[83,0]
 m.play(s,()=>draw.shift())
 s.pending.hand=true
 a(!r.press(s.pending,319,0))
 a(!r.press(s.pending,400,-1))
 a(!r.press(s.pending,400,3))
 let mask=0
 for(const i of order){
  a(r.press(s.pending,7500,i))
  a(!r.press(s.pending,7600,i))
  mask|=1<<i
  s=JSON.parse(JSON.stringify(s))
  a.equal(r.mask(s.pending,30000),mask)
 }
 a(m.finish(s));a(!m.finish(s));a.equal(s.spins,1);a.equal(s.fight.turn,1)
}
const p={hand:true,mode:'aim',faces:[0,0,1],triple:{value:20,bonus:0}}
a(!r.press(p,2500,2))
a(r.press(p,r.ice.unlock+100,0))
a(!r.press(p,2850,2))
a(r.press(p,3100,1))
a(r.press(p,10350,2))
a.equal(p.mode,'perfect')
a.equal(p.value,20)
const ice={hand:true,mode:'freeze'}
a(!r.press(ice,r.ice.unlock-1,2))
a(r.press(ice,r.ice.unlock,2))
ice.hand=false
a.equal(r.mask(ice,2700),4)
a.equal(r.mask(ice,r.ice.stops[1]),7)
console.log('manual OK')
