// 物語の場面：会話がそろっていて、待ち時間のうちに終わるか
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),debt=require('./debt')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),on=read('onsen.js')
const i=on.indexOf(' const stories='),stories=vm.runInNewContext('('+on.slice(i+15,on.indexOf('\n const back='))+')')
a.equal(stories.length,2)
for(const lap of stories){a.equal(lap.length,5);for(const talk of lap){a.equal(talk.length,4);for(const [who,text] of talk){a(who>=0&&who<4);a(text.length<=16,text)}}}
// いちばん長い会話でも、最後の言葉を読む時間がある
a(debt.hold.trip-(500+4*1620)>1700);a(debt.hold.trip-(500+3*1950)>1700)
const late=(src,to)=>Math.max(...[...src.matchAll(/\},(\d{4,5})\)|say\([^\n]*,(\d{4,5})\)/g)].map(m=>+(m[1]||m[2])))
a(late(read('sky.js'))<debt.hold.sky-1500)
const flee=read('scenes.js').split(' function flee(')[1].split(' function pack(')[0];a(late(flee)<debt.hold.flee-1500)
// 鳴らす音は、すべてある
for(const f of ['onsen.js','scenes.js','sky.js'])for(const m of read(f).matchAll(/(?:snd\(\d+,|play\()'([a-z]+)'/g))a(m[1]==='voice'||fs.existsSync(__dirname+'/sound/se_'+m[1]+'.mp3'),f+' '+m[1])
// 夜逃げでは先へ進まない。返しつづけたときだけ、雲の上の町に着く
const base=()=>debt.init({grass:0,dun:0,clock:200,mood:100,burn:null,stand:false,outfits:[0,1,2].map(()=>[null,null,null]),levels:{},stones:Array(6).fill(null),socket:[null,null,null],hero:0,spins:300,packAt:0,wins:[0,0,0]})
let s=base();for(let i=0;i<20;i++){s.clock=200;s.grass=0;a.equal(debt.collect(s,()=>0).type,'flee')}
a.equal(s.town,1);a.equal(s.skies,0);a.equal(s.flights,20)
const pay=()=>{s.clock=200;s.grass=9e6;a.equal(debt.collect(s,()=>0).type,'paid')},walk=()=>{const from=debt.bloom(s);pay();a(debt.bloom(s)>from);pay();pay();a.equal(debt.bloom(s),1);a.equal(debt.travel(s),null);s.clock=debt.stay;return debt.travel(s)}
s=base();const trips=[1,2,3,4].map(walk);a.deepEqual(trips.map(t=>[t.sky,t.again]),[[false,false],[false,false],[false,false],[true,false]]);a.equal(s.town,5)
s.clock=200;s.grass=0;let f=debt.collect(s,()=>0);a.deepEqual([f.from,f.to,f.rooted,s.town,s.far],[4,3,true,4,5]);a.equal(debt.bloom(s),.3)
let t=walk();a.deepEqual([t.sky,t.again,s.town],[true,true,5])
t=walk();a.deepEqual([s.town,t.again],[6,false]);s.clock=200;s.grass=0;debt.collect(s,()=>0);a.equal(s.town,6)
console.log('story: onsen, night flight and arrival OK')
