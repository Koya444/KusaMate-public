const a=require('node:assert/strict'),b=require('./battle'),c=require('./cycle'),m=require('./model'),g=require('./gear')
const fresh=()=>b.init(g.init(m.fresh()))
for(const phase of [0,1,2]){
 const s=fresh()
 for(const enemy of [0,1,2])a(!b.change(s,{type:'hunt',enemy,run:s.run}))
 const draws=[[200,137,80][phase],45,[16,12,9][phase],100]
 const tickets=[1,1,0,0]
 c.complete(s,{phase},n=>{a.equal(n,draws.shift());return tickets.shift()})
 a.equal(s.notice,'encounter');a.equal(s.fight.id,0);a.equal(s.fight.elite,0)
 const run=s.run
 c.complete(s,{phase,run},()=>0)
 a(s.reserved);a.equal(s.run,run)
 s.fight.status='lost'
 c.complete(s,{phase,run},n=>n-1)
 a(s.brew.real&&!s.reserved);a.equal(s.fight.id,0)
}
for(const [cleared,ticket,expected] of [[0,14,1],[1,14,2],[1,15,1],[1,40,0]]){
 const s=fresh()
 s.wins=[1,1,0];s.cleared[1]=cleared
 const tickets=[1,1,0,1,ticket]
 c.complete(s,{phase:0},()=>tickets.shift())
 a.equal(s.fight.id,1);a.equal(s.fight.elite,expected)
 const run=s.run
 s.fight.status='won'
 c.complete(s,{phase:0,run},()=>1)
 a(!b.active(s));a.equal(s.run,run)
}
console.log('automatic encounters, CZ priority and elite unlocks OK')
