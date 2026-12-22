const a=require('node:assert/strict'),m=require('./model'),c=require('./cycle'),b=require('./battle')
let s
const back=(faces,backRoll,rescue=false)=>{s.pending={faces,value:0,backRoll,rescue};s=JSON.parse(JSON.stringify(s));const p=s.pending;m.finish(s);c.complete(s,p,()=>a.fail('引き直し'))}
const reset=n=>{s=b.init({...m.fresh(),total:500,back:n,atTotal:20})}
for(const [faces,edge] of [[[2,2,2],16],[[0,0,0],6],[[0,1,0],1]]){
 reset(5);back(faces,edge);a.equal(s.back,4);a(!s.at)
 reset(5);back(faces,edge-1);a.equal(s.at,6);a.equal(s.notice,'return')
}
reset(5);back([0,1,2],0);a.equal(s.back,4)
reset(3);back([4,4,4],95);a.equal(s.at,12)
// 最後の１回転は、答えを伏せたまま止まり、開くまで回らない
for(const rescue of [false,true]){
 reset(1);a(!b.enterCZ(s));back([0,1,2],95,rescue);a.equal(s.notice,'curtain');a(!s.at)
 a(!m.play(s));s=JSON.parse(JSON.stringify(s));a(c.reveal(s));a(!c.reveal(s))
 a.deepEqual([s.at,s.back,s.notice],rescue?[6,0,'return']:[0,0,'over'])
}
console.log('return, final rescue, reload OK')
