const a=require('node:assert/strict'),d=require('./debt'),k=require('./stickers'),b=require('./battle'),g=require('./gear'),m=require('./model')
const make=x=>d.init(b.init(g.init({...m.fresh(),...x})))
// 初期化は古いセーブの中身を変えない
const old=make({grass:12345,levels:{crown:3},packed:true,trips:2})
a.equal(old.grass,12345);a.equal(old.town,1);a.equal(old.packed,undefined);a.equal(old.trips,2)
// くさ回しと通常回転で同じように期限が近づく
const s=make({grass:0})
d.tick(s,{burn:true});a.equal(d.left(s),199);d.tick(s,{});a.equal(d.left(s),198)
a.equal(d.collect(s,()=>0),null)
// 返済
s.clock=200;s.grass=d.bill(s)+10
for(const x of [{at:2},{back:1},{omen:{}},{pending:{}},{notice:'curtain'},{burn:{last:true}},{fight:{status:'active'}}])a(!d.due({...s,...x}))
a(d.due({...s,burn:{}}),'普段のくさ回しでは延ばせない')
let x=d.collect(s,()=>30)
a.equal(x.type,'paid');a.equal(s.grass,10);a.equal(s.dun,1);a.equal(s.best,1);a.equal(s.clock,0);a.equal(s.packs,1);a.equal(d.bill(s),2800);a.equal(d.bill({...s,trips:1}),5500)
s.dun=2;s.clock=200;s.grass=1e6;d.collect(s,()=>30);a.equal(s.packed,true);a.equal(s.packs,3)
// 返済額は回を追って上がる
const bills=Array.from({length:15},(_,dun)=>d.bill({dun,mood:100}));a.deepEqual(bills,[...bills].sort((p,q)=>p-q))
// 最後の勝負は１度だけ。その後は夜逃げ
const t=make({grass:3000,levels:{crown:4,bag:2},wins:[3,2,1],slain:3,trips:1,hero:1,album:{'0-1':[1,0,0,0]},memos:{seven:1},dun:4,best:2,clock:200,total:5000,spins:300})
t.outfits[1]=['crown',null,'bag'];t.stones[5]={rank:4,plus:2};t.socket[1]=5;t.dust=9
x=d.collect(t,()=>0);a.equal(x.type,'stand');a(t.burn.last);a(!d.toggle(t),'最後の勝負は途中で止めない')
const cost=d.price(t);let n=0
while(d.fuel(t))n++
a.equal(n,Math.floor(3000/cost));a.equal(t.extra,n);a.equal(m.stock(t),200+n);a(t.grass<cost&&t.grass>=0);a.equal(d.burnEnd(t),'floor')
t.burn=null;const total=t.total,spins=t.spins,extra=t.extra
x=d.collect(t,()=>1);a.equal(x.type,'flee');a.deepEqual(x.keep,{id:'bag',lv:2});a.equal(x.dun,4);a(x.record)
a.deepEqual(t.levels,{bag:2});a.deepEqual(t.outfits,[[null,null,null],[null,null,'bag'],[null,null,null]]);a(t.stones.every(v=>!v))
a.deepEqual([t.grass,t.dun,t.best,t.town,t.flights,t.clock,t.slain,t.burn,t.dust],[0,0,4,1,1,0,undefined,null,0])
a.deepEqual([t.total,t.spins,t.extra,t.trips],[total,spins,extra,1],'クリックと旅の回数は残る')
a.deepEqual(t.album,{'0-1':[1,0,0,0]});a.deepEqual(t.memos,{seven:1},'シール帳は必ず残る')
// 魔石をつかんだ場合・何も無い場合・勝負を切った場合
const u=make({clock:200,grass:0});u.stones[0]={rank:3,plus:1};u.socket[0]=0
x=d.collect(u,()=>0);a.equal(x.type,'flee');a.deepEqual(u.stones[0],{rank:3,plus:1});a.equal(u.socket[0],0)
a.equal(d.collect(make({clock:200}),()=>0).keep,null)
a.equal(d.collect(make({clock:200,grass:900,stand:false}),()=>0).type,'flee')
// 手動のくさ回し：止めどき・無料のAT・届いたら終わり
const v=make({trips:1,grass:4000,dun:1});a(d.toggle(v));a.equal(v.burn.floor,2000)
while(d.fuel(v));a(v.grass>=2000)
v.at=5;const keep=v.grass;a(d.fuel(v));a.equal(v.grass,keep,'AT中は無料');v.at=0
v.grass=1e5;a.equal(d.burnEnd(v),'goal');a(!d.fuel(v));a(d.toggle(v));a.equal(v.burn,null)
a(!d.toggle(make({grass:10})))
// シール袋は返済分に手をつけない
const w=make({grass:0,spins:500});w.grass=d.bill(w)+d.packCost(w)-1;a(!d.canPack(w));w.grass++;a(d.canPack(w))
x=d.buyPack(w,()=>0);a.equal(w.grass,d.bill(w));a.equal(x.got.length,2);a(!d.canPack(w))
// シール：４枚で１つ上へ、確率は合計１
let y=k.init({town:1});for(let i=0;i<3;i++)a.equal(k.add(y,0,0,0).up,null)
a.equal(k.add(y,0,0,0).up,1);a.deepEqual(y.album['0-0'],[1,1,0,0])
y.album['0-2']=[3,3,3,0];a.equal(k.add(y,0,2,0).up,3);a.deepEqual(y.album['0-2'],[1,1,1,1])
for(let dun=0;dun<20;dun++){const o=k.odds({dun});a.equal(o.reduce((p,q)=>p+q),10000);a(o.every(q=>q>0))}
for(const roll of [0,9999]){const z=k.init({town:7});const got=k.open(z,q=>Math.min(roll,q-1));a(got.every(q=>q.town===1&&q.i<12&&q.finish===(roll?3:0)))}
a.equal(k.memos.length,12);a.deepEqual(k.commemorate((y={...k.init({}),trips:1,flights:1})),['trip','flee']);a.deepEqual(k.commemorate(y),[])
console.log('debt, last stand, flight, burn, packs and album OK')
