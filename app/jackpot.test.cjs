// 通常時のフリーズは必ずATになる。前兆の途中でも、途中で保存しても同じ
const a=require('node:assert/strict'),b=require('./battle'),m=require('./model'),g=require('./gear'),c=require('./cycle'),d=require('./debt'),o=require('./omen')
const make=x=>Object.assign(d.init(b.init(g.init({...m.fresh(),total:5000,nextRank:1,wins:[1,1,1]}))),x)
const go=s=>{a(m.play(s,()=>0));a.equal(s.pending.mode,'freeze');s=JSON.parse(JSON.stringify(s));const p=s.pending;a(m.finish(s,()=>0));o.settle(s,p,()=>0);return s}
for(const x of [{},{phase:1},{phase:2},{drought:149},{reserved:true},{brew:{step:2,total:4,end:3,grade:1,top:1,real:false,direct:false,fade:true}},{brew:{step:2,total:4,end:4,grade:2,top:3,real:true,direct:false}}]){
 const s=go(make(x));a.equal(s.at,c.games);a.equal(s.notice,'at');a(!s.brew&&!s.reserved&&!s.omen);a.equal(s.drought,0)
}
// 残照でも必ず復活、戦闘中は従来どおり大ダメージ
let s=go(make({back:3}));a.equal(s.at,12);a.equal(s.notice,'return')
s=make();b.encounter(s,()=>0);s=go(s);a.equal(s.at,0||undefined)
// 来る確率は、通常時だけ控えめ
const rolls=[];m.play(make(),n=>{rolls.push(n);return 0});a(rolls.includes(20))
console.log('freeze guarantees AT OK')
