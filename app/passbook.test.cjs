// 通帳：どの増減も１行になり、足すと必ず残高に合う
const a=require('node:assert/strict'),counter=require('./counter'),fs=require('node:fs')
const s={grass:1000,spins:1,daily:{date:1,level:3,hints:{}}},sum=()=>s.daily.counter.book.reduce((n,r)=>n+r.n,0)
const row=i=>s.daily.counter.book.at(i),turn=(kind,n)=>{s.grass+=n;counter.book(s,kind)}
counter.init(s)
for(let i=0;i<50;i++){turn('fuel',-30);turn('reel',12)}
a.deepEqual(s.daily.counter.book.map(r=>[r.k,r.n]),[['fuel',-1500],['reel',600]])
turn('shop',-80);turn('reel',5)
a.equal(row(-1).k,'reel');a.equal(row(-1).n,5)
// ATは、当たるたびに新しい行
const at=()=>{s.notice='at';counter.opened(s,s.grass);s.notice='';for(let i=0;i<3;i++){const b=s.grass;s.grass+=100;counter.settled(s,{at:true},b)}}
at();at()
a.deepEqual([row(-2),row(-1)].map(r=>[r.k,r.n]),[['at',300],['at',300]])
// ヌシのお礼は、配当と分ける
s.run=4;s.lastBattleSpin=s.spins;s.fight={cz:true,status:'won',reward:700}
let b=s.grass;s.grass+=720;counter.settled(s,{run:4},b)
a.deepEqual([row(-2),row(-1)].map(r=>[r.k,r.n]),[['hunt',700],['reel',20]])
a.equal(1000+sum(),s.grass)
for(let i=0;i<99;i++)turn(i%2?'shop':'gift',i+1)
a.equal(s.daily.counter.book.length,40);a.equal(s.daily.counter.last,s.grass)
// v0.41までのセーブには明細がない。今の残高から書き始める
const old={grass:777,daily:{date:1,level:1,hints:{},counter:{opening:700,games:3,net:77,points:[[0,0,0]],stride:1,recent:[]}}}
counter.sample(old);a.deepEqual(old.daily.counter.book,[])
old.grass-=60;counter.book(old,'shop');a.deepEqual(old.daily.counter.book,[{k:'shop',n:-60,g:3}])
// 増減する場所は、必ず種類を付けて記帳する
const main=fs.readFileSync(__dirname+'/main.js','utf8')
for(const k of ["'shop'","'fuel'","'debt'","'flee'","'seal'"])a(main.includes(k),k)
console.log('passbook: every change is booked and adds up OK')
