const a=require('node:assert/strict'),g=require('./gear'),b=require('./battle'),m=require('./model')
let s=b.init(g.init({...m.fresh(),total:5000,wins:[1,1,0]}))
function start(){
 if(b.active(s))b.change(s,{type:'retreat',run:s.run})
 a(b.encounter(s,n=>n===2?1:99))
 a.deepEqual(s.fight.gauge,[0,0,0])
}
function turn(h,faces=[0,1,2]){
 s.hero=h
 if(!s.pending)a(m.play(s))
 s.pending.whiff=false;s.pending.faces=faces
 a(m.finish(s))
 a(!m.finish(s))
 return s.fight
}
start()
delete s.fight.gauge
s=b.init(JSON.parse(JSON.stringify(s)))
a.equal(turn(0).hit,10)
a.equal(turn(1).extra,7)
a.equal(turn(0).hp,8)
s.hero=0
a(m.play(s))
s=b.init(JSON.parse(JSON.stringify(s)))
const heal=turn(2)
a.equal(heal.actor,0)
a.equal(heal.heal,10)
a.equal(heal.hp,8)
a.deepEqual(heal.gauge,[0,1,0])
start()
turn(1);turn(1)
const wave=turn(1)
a.equal(wave.hit,0)
a.equal(wave.damage,31)
a.equal(wave.hp,16)
start()
a.equal(turn(2).extra,0)
a.equal(turn(2,[0,1,0]).extra,3)
a.equal(turn(2,[4,4,4]).damage,38)
a(s.fight.special)
start()
s.fight.hp=1;s.fight.left=7
a.equal(turn(1).status,'lost')
a.equal(s.fight.extra,0)
start()
s.fight.left=7
a.equal(turn(1).status,'won')
a.equal(s.fight.reward,145)
start()
s.fight.gauge[0]=2;s.fight.hp=39
a.equal(turn(0).heal,1)
a.equal(turn(0).special,false)
console.log('skills OK')
