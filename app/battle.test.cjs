const a=require('node:assert/strict'),g=require('./gear'),b=require('./battle'),m=require('./model')
let s=b.init(g.init({...m.fresh(),total:9999,grass:1000}))
const start=enemy=>b.encounter(s,n=>n===2?enemy:99)
const turn=faces=>{
 if(!s.pending)a(m.play(s))
 s.pending.whiff=false;s.pending.faces=faces
 s.pending.value=3
 a(m.finish(s))
 a(!m.finish(s))
}
a(!b.change(s,{type:'hunt',enemy:1,run:s.run}))
a(start(0))
a(!start(0))
a(m.play(s))
a(g.change(s,{hero:0,type:'buy',id:'blade',lv:0}))
s=JSON.parse(JSON.stringify(s))
turn([1,2,0])
a.equal(s.fight.damage,5)
a.equal(s.fight.hit,4)
turn([4,4,4])
a.equal(s.fight.reward,100)
a.equal(s.grass,726)
a.equal(s.wins[0],1)
a(start(1))
a(m.play(s))
a(b.change(s,{run:s.run,type:'retreat'}))
a(start(0))
turn([4,4,4])
a.equal(s.fight.turn,0)
turn([4,4,4])
a.equal(s.fight.reward,50)
a(start(1))
s.hero=2
const balance=s.grass
while(b.active(s))turn([0,1,2])
a.equal(s.fight.status,'lost')
a.equal(s.grass,balance+3*s.fight.turn)
a(!b.change(s,{type:'hunt',enemy:2,run:s.run}))
s.outfits[2]=['cap','blade','bag']
s.levels={cap:5,blade:5,bag:5}
for(let i=1;i<3;i++){
 a(i===2?b.enterCZ(s):start(i));s.fight.cz=false
 while(b.active(s))turn([0,1,2])
 a.equal(s.fight.status,'won')
 a.equal(s.fight.hp,41-s.fight.turn)
}
a.deepEqual(s.wins,[2,1,1])
console.log('battle OK')
