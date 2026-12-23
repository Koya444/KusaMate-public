const a=require('node:assert/strict'),c=require('./cycle'),m=require('./model')
const noDraw=()=>a.fail('unexpected lottery')
const fresh=(at,rush=0)=>({...m.fresh(),at,rush,rushTotal:0,atTotal:0,upper:true,challenged:true,total:3000})
function settle(s,faces,boosts,rushHit=false){
 s.pending={faces,value:100,at:true,boosts,rushHit}
 const p=JSON.parse(JSON.stringify(s.pending))
 a(m.finish(s)); c.complete(s,p,noDraw)
 a.equal(s.grass,s.atTotal)
 a(s.at<=50)
}
const seven=[4,4,4],cherry=[2,2,2],pair=[0,1,0]
let s=fresh(15,3)
for(const [faces,g] of [[pair,1],[cherry,2],[seven,5]]){
 settle(s,faces,c.boosts(noDraw,true,true))
 a.deepEqual(s.chain,[g]);a.equal(s.added,g)
}
a.equal(s.at,23);a.equal(s.rush,0);a.equal(s.rushTotal,8)
s=fresh(30)
settle(s,seven,{seven:[5,30,100]})
a.equal(s.at,50);a.deepEqual(s.chain,[5,16]);a.equal(s.converted,114*300)
s=fresh(31)
settle(s,seven,{seven:[5,3]},true)
a.equal(s.at,30);a.equal(s.rush,0);a.equal(s.converted,2400);a.deepEqual(s.chain,[])
s=fresh(30,2)
settle(s,seven,undefined);a.equal(s.at,35);a.equal(s.added,5)
settle(s,pair,undefined);a.equal(s.at,35);a.equal(s.converted,300);a.equal(s.rushTotal,5)
settle(s,cherry,{cherry:[5]});a.equal(s.converted,1500);a.equal(s.at,34)
s=fresh(179);a.equal(c.migrateUpper(s),38700);a.equal(s.at,50);a.equal(s.atTotal,38700)
a.equal(c.migrateUpper(s),0);a.equal(s.grass,38700)
s=fresh(179);s.upper=false;a.equal(c.migrateUpper(s),0);a.equal(s.at,179)
for(const left of [10,48,50,86]){
 const state={...fresh(left),upper:false,run:2,fight:{king:true,status:'won'}}
 c.complete(state,{run:2,at:true,value:0},noDraw)
 a.equal(state.at,Math.min(50,left+5))
 a.equal(state.grass,Math.max(0,left+5-50)*300)
 a.equal(state.entryG,Math.min(5,Math.max(0,50-left)))
 a.equal(state.rush,3)
}
s=fresh(32);a(m.play(s,n=>n===85?0:n-1))
const p=s.pending;a.equal(p.value,1000)
a(m.finish(s));c.complete(s,p,noDraw)
a.equal(s.grass,1000+300*p.boosts.seven[0]);a.equal(s.at,31)
console.log('upper rush, conversion, cap, save and entry OK')
