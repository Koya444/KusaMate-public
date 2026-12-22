const a=require('node:assert/strict'),b=require('./battle'),m=require('./model'),g=require('./gear'),c=require('./cycle'),d=require('./debt')
const make=()=>d.init(b.init(g.init({...m.fresh(),total:5000,nextRank:1,wins:[1,1,1]}))),idle={phase:0,faces:[0,1,2]},never=n=>n-1
// 天井：外れ続けても、決まった回転数で必ず本物の前兆が始まる
let s=make()
for(let i=1;i<c.ceiling;i++){c.complete(s,idle,never);a(!s.brew)}
c.complete(s,idle,never)
a(s.brew.real&&!s.brew.direct);a(!b.active(s));a.equal(s.drought,0);a.equal(s.brew.total,5)
// 前兆は１回転ずつ育ち、答えが出るまで戻らない。途中で保存しても続きから
let grade=0
for(let i=2;i<=5;i++){c.complete(s,idle,()=>a.fail('前兆中に引き直さない'));a.equal(s.brew.step,i);a(s.brew.grade>=grade);grade=s.brew.grade;a(!c.open(s))}
c.complete(s,idle,never);s=JSON.parse(JSON.stringify(s))
a(s.brew.ripe);a.equal(grade,3);a(!m.play(s),'開くまで回らない');a(d.busy(s),'取り立ても待つ')
a(c.open(s));a(!c.open(s));a.equal(s.notice,'cz');a(s.fight.cz);a.equal(s.fight.turn,0)
// 直撃：前兆から、いきなりAT
s=make();s.reserved=true;c.complete(s,idle,()=>0);a(s.brew.direct)
while(!s.brew.ripe)c.complete(s,idle,never)
c.open(s);a.equal(s.at,c.games);a.equal(s.notice,'at')
// 虹は直撃のときだけ
for(let n=0;n<100;n++)for(const direct of [0,1]){s=make();s.reserved=true;const q=[0,direct,n];c.complete(s,idle,()=>q.shift());a.equal(s.brew.top===4,!direct&&n>=35)}
// ガセ：答えまで行くものと、途中で消えるもの
for(const fade of [0,1]){s=make();const q=[1,0,2,10,fade,0];c.complete(s,idle,()=>q.shift());a(!s.brew.real);let n=0
 while(s.brew&&!s.brew.ripe){c.complete(s,idle,never);n++}
 if(fade)a(s.brew.ripe&&c.open(s)&&!s.notice&&!b.active(s)&&!s.at);else{a.equal(n,1);a(!s.brew)}}
// ヌシ戦の土壇場：負けの一撃が、抽選に当たっていれば逆転になる。答えを先に調べても、状態は変わらない
for(const guts of [false,true]){
 s=make();b.enterCZ(s);s.fight.turn=7;a(m.play(s,never));Object.assign(s.pending,{guts,faces:[0,1,2],whiff:true})
 const before=JSON.stringify(s);a(b.decisive(s));a.equal(JSON.stringify(s),before)
 const p=s.pending;m.finish(s,()=>0);a.equal(s.fight.status,guts?'won':'lost');c.complete(s,p,never)
 a.equal(s.at||0,guts?c.games:0);a.equal(s.notice,guts?'at':'failed')
}
s=make();b.enterCZ(s);a(m.play(s,never));a(!b.decisive(s))
// ATの配当
s=make();s.at=2;s.atTotal=0;const had=s.grass
a(m.play(s,n=>n===85?70:n===3?1:n-1));const p=s.pending;a.equal(p.value,10*c.pay);m.finish(s);c.complete(s,p,never);a.equal(s.grass-had,s.atTotal);a.equal(s.at,1)
console.log('ceiling, omen growth, direct hit, fakes, turnabout and AT OK')
