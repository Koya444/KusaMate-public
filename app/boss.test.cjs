const a=require('node:assert/strict'),b=require('./battle'),g=require('./gear'),m=require('./model'),r=require('./reels')
function play(draw,stop){
 const s=b.init(g.init({...m.fresh(),wins:[1,1,0],total:10}))
 s.levels={blade:3}
 s.outfits[0]=[null,'blade',null]
 b.enterCZ(s);s.fight.cz=false
 a(m.play(s,()=>draw.shift()))
 if(stop)a(r.land(s.pending,stop))
 s.hero=1
 a(m.finish(s))
 a.equal(s.fight.actor,0)
 a.deepEqual(s.fight.roll.faces,s.faces)
 a.equal(s.fight.left,460-s.fight.damage)
 a.equal(s.fight.damage,s.fight.roll.amount)
 a.equal(s.spins,1)
 return s
}
const x=play([40,1,0],1350)
a.deepEqual(x.fight.roll.parts,[8,8,8])
a.equal(x.fight.damage,60)
a.equal(play([40,1,0]).fight.damage,39)
a.equal(play([0,1,0]).fight.damage,207)
a.equal(play([0,1,1]).fight.damage,138)
a.equal(play([90,0]).fight.damage,24)
console.log('boss OK')
