const a=require('node:assert/strict'),b=require('./battle'),m=require('./model'),g=require('./gear'),o=require('./omen')
const fresh=()=>b.init(g.init({...m.fresh(),total:70}))
function settle(s,p,ns){
 o.settle(s,p,n=>{const t=ns.shift();a(t>=0&&t<n);return t})
 a.equal(ns.length,0)
}
for(const [tickets,result,strong] of [
 [[1,1,1,0,0],'',true],[[1,1,1,0,20],'',false],
 [[1,1,0,99,49],'encounter',true],[[1,1,0,99,50],'encounter',false]
]){
 let s=fresh();a(m.play(s,n=>n-1));const p=s.pending;a(m.finish(s));settle(s,p,tickets)
 a.equal(s.omen.strong,strong);a(!b.active(s));a.equal(s.notice,'');a(!m.play(s))
 s=JSON.parse(JSON.stringify(s));a(o.reveal(s));a(!o.reveal(s))
 a.equal(s.notice,result);a.equal(b.active(s),!!result);a.equal(s.run,result?1:0);a.equal(s.spins,1)
 a.equal(s.grass,0,'通常時のハズレは増えない')
}
// 前兆が始まったら、草むらの揺れは重ねない
let s=fresh();settle(s,{},[0,0,1,50]);a(s.brew.real);a(!s.omen)
s=fresh();b.encounter(s,()=>99);settle(s,{run:s.run},[0]);a(s.reserved&&!s.brew&&!s.omen)
s=fresh();s.at=3;settle(s,{at:true,value:20,faces:[1,1,0],boosts:{miss:[]}},[]);a(!s.omen)
console.log('rustle, fakes, reload and omen priority OK')
