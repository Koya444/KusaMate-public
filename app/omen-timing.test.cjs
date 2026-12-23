const vm=require('vm'),fs=require('fs'),a=require('assert/strict')
const source=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
let timer,ev=[]
const ctx={Date:{now:()=>1000},require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}}}:require(n),setTimeout:(fn,ms)=>{timer={fn,ms};return 1},clearTimeout:()=>{timer=null},ev}
vm.runInNewContext(source+`
save=()=>true;win={isDestroyed:()=>false,webContents:{send:(_,data)=>ev.push(data)}}
s.total=10;debt.init(battle.init(gear.init(s)));daily.roll(s,()=>80)
active=true;const roll=[1,1,0,99,0],orig=omen.settle
omen.settle=(s,p)=>orig(s,p,()=>roll.shift())
play(s,n=>n-1);pump()
this.pause=stop;this.resume=()=>{active=true;pump()};this.click=count
`,ctx)
function step(ms){a.equal(ms,timer.ms);timer.fn()}
step(1080);step(740)
a.equal(ev.at(-1).rustle,2);a(!ev.at(-1).eventOpen)
ctx.click(10);ctx.pause();ctx.resume()
step(2600)
a(ev.at(-1).eventOpen);a.equal(ev.at(-1).spins,1)
step(1650);a.equal(ev.at(-1).event,'spin')
console.log('main animation and pause-resume OK')
