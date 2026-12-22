const a=require('node:assert/strict'),m=require('./model'),c=require('./cycle')
const boosts={miss:[],cherry:[5],seven:[10,3]},hot={miss:[2],triple:[3,30],seven:[100]}
let s
function spin(faces,extra={},b=boosts){
 s.pending={at:true,faces,value:50,boosts:b,...extra}
 s=JSON.parse(JSON.stringify(s))
 const p=s.pending;a(m.finish(s));c.complete(s,p,()=>a.fail('引き直し'));return [s.at,s.rush||0,s.added,s.notice]
}
const reset=at=>{s={...m.fresh(),total:1000,at,atTotal:0}}
reset(2)
a.deepEqual(spin([0,1,2]),[1,0,0,''])
a.deepEqual(spin([2,2,2],{rushHit:false}),[5,0,5,'add'])
a.deepEqual(spin([4,4,4],{rushHit:false}),[17,0,13,'add']);a.deepEqual(s.chain,[10,3])
a.deepEqual(spin([4,4,4],{rushHit:true}),[29,3,13,'rush'])
a.deepEqual(spin([0,1,2],{},hot),[31,2,2,'add'])
a.deepEqual(spin([1,1,1],{},hot),[64,1,33,'add'])
a.deepEqual(spin([4,4,4],{},hot),[164,0,100,'rushEnd']);a.equal(s.rushTotal,135)
reset(1);a.deepEqual(spin([0,1,2]),[0,0,0,'end']);a.equal(s.back,5)
// 表の重みは合計1000。連鎖は引けるだけ続き、出る値は表の中だけ
for(const t of Object.values(c.tables))a.equal(t.reduce((n,[,w])=>n+w,0),1000)
let left=6;const all=c.boosts(n=>n===10?(left-->0?0:1):n-1,false);a.equal(all.seven.length,7);a(all.seven.every(n=>n===100))
a.deepEqual(c.boosts(n=>n-1,false).cherry,[])
console.log('AT extension, chains, rush and reload OK')
