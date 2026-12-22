// 曲データが無い公開ソースでは、再配布できる曲に切り替わる。それも無い場面は、静かなまま動く
const a=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
let hear;const made=[]
class Audio{constructor(src){this.src=src;this.paused=true;made.push(src);queueMicrotask(()=>this.onloadedmetadata())}play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}}
const ctx={window:{},Audio,reelRules:require('./reels'),performance,mate:{listen:f=>{hear=f}},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},document:{createElement:()=>({remove(){}}),head:{append:t=>queueMicrotask(()=>t.onerror())}}}
vm.runInNewContext(fs.readFileSync(__dirname+'/bgm.js','utf8')+';this.bgm=bgm;',ctx)
const base={active:true,shown:true,at:0,back:0,rush:0,rushTotal:0,notice:'',pending:{},event:'spin'},wait=()=>new Promise(r=>setImmediate(r))
;(async()=>{
 hear({...base,at:5});await wait();a.equal(ctx.bgm.playing(),'at');a(made.includes('sound/free_at.mp3'));a(ctx.bgm.tracks.at.drop>60)
 hear({...base,at:0,rush:0,bgmScope:'all'});await wait();a.equal(ctx.bgm.playing(),'normal')
 hear({...base,at:5,rush:3,rushTotal:3});await wait();a.equal(ctx.bgm.playing(),'gold')
 for(const n of ['normal','at','gold'])a(made.includes('sound/free_'+n+'.mp3'),n)
 for(const f of made)a(fs.existsSync(__dirname+'/'+f),f)
 const credits=fs.readFileSync(__dirname+'/sound/CREDITS.txt','utf8')
 for(const f of fs.readdirSync(__dirname+'/sound').filter(f=>f.startsWith('free_')))a(credits.includes(f),f)
 console.log('free bgm fallback OK')
})()
