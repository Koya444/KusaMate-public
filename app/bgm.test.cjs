// 場面ごとの選曲と、止まったら消えることを確かめる
const a=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let hear,timers=new Map(),id=0,clock=0
const made=[]
class Audio{constructor(){this.paused=true;this.volume=1;this.currentTime=0;made.push(this);queueMicrotask(()=>this.onloadedmetadata?.())}play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}}
const add=(fn,ms,every)=>{timers.set(++id,{fn,at:clock+ms,every});return id}
const ctx={window:{KUSA_PACK:{}},Audio,URL:{createObjectURL:()=>'blob:x'},Blob:class{},atob,Uint8Array,performance:{now:()=>clock},mate:{listen:f=>{hear=f}},
 setTimeout:(f,ms)=>add(f,ms),clearTimeout:i=>timers.delete(i),setInterval:(f,ms)=>add(f,ms,ms),clearInterval:i=>timers.delete(i),
 document:{createElement:()=>({remove(){}}),head:{append(t){ctx.window.KUSA_PACK[t.src.slice(6,-3)]='AAAA';queueMicrotask(()=>t.onload())}}}}
ctx.reelRules=require('./reels')
vm.runInNewContext(fs.readFileSync(__dirname+'/bgm.js','utf8')+';this.bgm=bgm',ctx)
const settle=()=>new Promise(r=>setImmediate(r))
function run(ms){const end=clock+ms;for(;;){const e=[...timers].filter(([,t])=>t.at<=end).sort((x,y)=>x[1].at-y[1].at)[0];if(!e)break;const [i,t]=e;clock=t.at;if(t.every)t.at+=t.every;else timers.delete(i);t.fn()}clock=end}
const base={active:true,shown:true,at:0,back:0,rush:0,rushTotal:0,notice:'',pending:{},event:'spin'}
const say=async x=>{hear({...base,...x});await settle();run(1000);return ctx.bgm.playing()}
;(async()=>{
 a.equal(await say({}),null,'通常時は無音');a.equal(made.length,0,'使わない曲は読み込まない')
 a.equal(await say({bgmScope:'all'}),'normal')
 a.equal(await say({at:12}),'at');const at=ctx.bgm.tracks.at.el;a(!at.paused&&at.volume>0);a(ctx.bgm.tracks.normal.el.paused)
 a.equal(await say({at:12,rush:3}),'gold');a.equal(ctx.bgm.tracks.gold.el.currentTime,29);a(at.paused)
 a.equal(await say({at:9,rushTotal:7}),'gold','ラッシュ後もATが終わるまで歌')
 a.equal(await say({at:9,bgmScope:'rush'}),null);a.equal(await say({back:3}),'at')
 for(const x of [{at:5,quiet:true,event:'quiet'},{at:5,bgm:'off'},{at:5,shown:false},{at:5,active:false},{at:5,pending:{mode:'freeze'}},{back:1,notice:'curtain'},{at:5,event:'scene',scene:{type:'paid'}}]){a.equal(await say({at:5}),'at');a.equal(await say(x),null,JSON.stringify(x));a(at.paused)}
 a.equal(await say({at:5}),'at');a.equal(await say({at:5,event:'win',pending:null}),'at')
 run(4000);a.equal(ctx.bgm.playing(),'at','演出の間は続く');run(3500);a.equal(ctx.bgm.playing(),null,'ストック切れで消える');a(at.paused)
 a.equal(await say({at:5,event:'tap',pending:null}),null,'クリックだけでは鳴らない')
 // 突入は、二次演出の一撃と同時に、曲の一番盛り上がる所から全開で入る
 const T=ctx.reelRules.sure,hit=async(x,ms)=>{at.currentTime=3;hear({...base,pending:null,...x});await settle();run(ms-60);a.equal(ctx.bgm.playing(),null,'一撃までは確定音だけ');run(160);a.equal(ctx.bgm.playing(),'at');a.equal(at.currentTime,ctx.bgm.tracks.at.drop);a(at.volume>.2)}
 hear({...base,event:'state',brew:{grade:4,step:3}});await hit({at:12,event:'open',notice:'at'},T.lead(5)+T.burst(5))
 await hit({at:12,event:'win',notice:'at'},T.lead(3)+T.burst(3));await hit({at:6,event:'reveal',notice:'return'},T.lead(3)+T.burst(3))
 const gold=ctx.bgm.tracks.gold.el;gold.currentTime=80;hear({...base,at:20,rush:3,event:'win',notice:'rush',pending:null});run(100);a.equal(ctx.bgm.playing(),'gold');a.equal(gold.currentTime,29);a(at.paused||at.volume<1)
 gold.currentTime=50;await say({at:19,rush:2});a.equal(gold.currentTime,50,'続きの回転では頭出ししない')
 console.log('bgm scenes, fade and sleep OK')
})()
