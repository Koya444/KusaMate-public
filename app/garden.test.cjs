const a=require('assert/strict'),g=require('./garden'),day=new Date(2026,11,24),next=new Date(2026,11,25)
const zero=()=>0,seq=(...n)=>max=>Math.min(max-1,n.length?n.shift():0)
let seed=7;const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/2147483648*n)}
a.equal(g.names.length,g.towns*4);a.equal(new Set(g.names).size,20)
// はじめての人は、６回転めにその日の花が咲く
let s=g.init({spins:0,far:1,town:1},rnd,day);a.equal(s.garden.total,0)
s.spins=5;a.equal(g.step(s,rnd,false,day),null)
s.spins=6;a.equal(g.step(s,rnd,true,day),null,'にぎやかな場面の間は待つ')
let x=g.step(s,rnd,false,day);a(x.daily&&x.isNew);a.equal(s.garden.days,1);a.equal(s.garden.total,1)
// つぎは30〜50回転あと。同じ日のうちは、町の花
s.spins=s.garden.next-1;a.equal(g.step(s,rnd,false,day),null);a(s.garden.next>=36&&s.garden.next<=56)
s.spins++;s.town=3;x=g.step(s,rnd,false,day);a(!x.daily);a.equal(Math.floor(x.id/4),2)
// 日が変わると、まだ持っていない花がひとつ。来たことのない町の花は出ない
s.spins=s.garden.next;x=g.step(s,rnd,false,next);a(x.daily&&x.isNew&&x.id<4);a.equal(s.garden.days,2)
// 種類がそろっていても、毎日の花はもらえる
for(const id of [0,1,2,3])s.garden.kinds[id]??=1
s.spins=s.garden.next;x=g.step(s,rnd,false,new Date(2026,11,26));a(x.daily&&!x.isNew&&g.rare(x.id)>=2)
// めずらしさの割合
const n=[0,0,0,0];s=g.init({spins:0,town:1},rnd,day);s.garden.day=20261224
for(let i=0;i<10000;i++){s.spins=s.garden.next;n[g.step(s,rnd,false,day).id]++}
a(n[0]>4100&&n[0]<4700&&n[3]>180&&n[3]<430,String(n));a.equal(s.garden.field.length,300);a.equal(s.garden.total,10000)
// 前から遊んでいる人は、歩いたぶんが咲いている。読み直しても変わらない
s=g.init({spins:4464,far:3,town:2},rnd,day);a.equal(s.garden.total,100);a(Object.keys(s.garden.kinds).every(id=>id<12))
const kept=JSON.stringify(s);a.equal(JSON.stringify(g.init(JSON.parse(kept),rnd,next)),kept)
// 夜逃げをしても、花畑はなくならない
const debt=require('./debt'),f=require('./gear').init({...require('./model').fresh(),spins:900,town:2,far:2,dun:1,garden:JSON.parse(kept).garden})
debt.init(f);const before=JSON.stringify(f.garden),flights=f.flights;f.clock=200;f.grass=0;f.stood=true
for(let i=0;i<3&&f.flights===flights;i++)debt.collect(f,()=>0)
a.equal(f.flights,flights+1);a.equal(JSON.stringify(f.garden),before)
console.log('garden OK')
