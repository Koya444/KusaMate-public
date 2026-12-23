// ヌシ：倒すと花が町に残り、夜逃げしても枯れない。眠るのを見せる間がある
const a=require('node:assert/strict'),b=require('./battle'),r=require('./reels'),d=require('./debt'),foe=require('./foes'),folk=require('./folk')
const win=(town,tier)=>{const s=b.init({town,grass:0,spins:1,run:0,hero:0,nextRank:tier,wins:[1,1,1]});b.enterCZ(s);b.resolve(s,{run:s.run,hero:0,faces:[4,4,4],atk:9999,def:9});return s}
for(let t=0;t<5;t++){
 const s=win(t+1,t);a.equal(s.fight.status,'won');a.equal(s.blooms[t][t],1)
 for(const m of [0,1,2])a(!/undefined|NaN/.test(foe(2,t,0,m)))
 a(!/undefined|NaN/.test(foe.flower(t)))
 const art=folk.scene(t,0,false,false,s.blooms[t]);a(/sleeper/.test(art)&&new RegExp('bloom'+t).test(art))
 a.equal((art.match(/<svg/g)||[]).length,(art.match(/<\/svg>/g)||[]).length)
}
a.equal(folk.scene(0,0,false,false,undefined),'')
// 番をしている間だけ種を抱く
a.notEqual(foe(2,1),foe(2,1,0,2));a.equal(foe(2,5),foe(2,5,0,2));a.equal(foe(0,1,0),foe(0,1,0,2))
// 黄金獣は番人ではない
const k=b.init({town:1,grass:0,spins:1,run:0,hero:0,at:5,wins:[1,1,1]});a(b.king(k));b.resolve(k,{run:k.run,hero:0,faces:[4,4,4],atk:9999,def:9});a.equal(k.fight.status,'won');a.equal(k.blooms,undefined)
const w=win(2,1),L=r.sure;a.equal(L.lead(3,w.fight)-L.lead(3,{...w.fight,cz:false}),L.lull(w.fight));a(L.lull(w.fight)>=1500);a.equal(L.lull({...w.fight,status:'lost'}),0)
const f=d.init({...w,outfits:[0,1,2].map(()=>[null,null,null]),levels:{},stones:Array(6).fill(null),socket:[null,null,null],clock:200,grass:0,stand:false,mood:100});f.fight=null
a.equal(d.collect(f,()=>0).type,'flee');a.equal(f.blooms[1][1],1)
console.log('guardian: seed, sleep and flower OK')
