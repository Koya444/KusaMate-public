// 残りが多いATでは、7は回転ではなく大量のくさになり、残りがちゃんと減っていく
const a=require('node:assert/strict'),m=require('./model'),c=require('./cycle'),r=require('./reels')
const b=()=>({miss:[],cherry:[5],seven:[10]}),hit=(at,x={},rush=0)=>{const p={faces:[4,4,4],value:500,boosts:b(),...x};c.temper({at,rush},p);return p}
a.deepEqual(hit(c.rich),{faces:[4,4,4],value:500,boosts:b()},'残りが少ないうちは今までどおり')
let p=hit(c.rich+1);a.deepEqual(p.boosts,{miss:[],cherry:[],seven:[]});a.equal(p.value,3000)
p=hit(80,{rushHit:true});a.deepEqual(p.boosts.seven,[10],'ラッシュ突入は残りが多くても起きる');a.equal(p.value,500)
a.deepEqual(hit(80,{},2).boosts,b(),'ラッシュの最中は変えない')
p=hit(80,{faces:[2,2,2]});a.deepEqual(p.boosts.cherry,[]);a.equal(p.value,500)
// 実際に回して、残り80からの長さと、７のくさを確かめる
let seed=7;const draw=n=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32)*n);let spins=0,rain=0;const N=400
for(let i=0;i<N;i++){const s={...m.fresh(),total:1e9,challenged:true,at:80,atTotal:0}
 while(s.at){const left=s.at,rush=s.rush;a(m.play(s,draw));const p=s.pending;m.finish(s,draw);c.complete(s,p,draw);spins++
  if(r.windfall(s)){rain++;a(left>c.rich&&!rush&&p.value>=3000);a(r.after(s,p)>=4000)}}}
a(rain>N);a(spins/N>105&&spins/N<160,'残り80から平均'+spins/N)
console.log('long AT winds down, sevens rain grass OK',(spins/N).toFixed(0))
