// 答えの直前で止まり、「落ち着いてからの次のクリック」で開く
const vm=require('vm'),fs=require('fs'),a=require('assert/strict')
const source=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
function app(setup){
 const box={timer:null,ev:[],now:1000,shown:true}
 const ctx={Date:{now:()=>box.now},require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}}}:require(n),setTimeout:(fn,ms)=>{box.timer={fn,ms};return 1},clearTimeout:()=>{box.timer=null},structuredClone,box}
 vm.runInNewContext(source+`
save=()=>true;menu=()=>{};win={isVisible:()=>box.shown,isDestroyed:()=>false,webContents:{send:(_,d)=>box.ev.push(structuredClone(d))}}
s.total=50;debt.init(battle.init(gear.init(s)));s.nextRank=1;active=true
${setup}
box.click=count;box.pause=stop;box.resume=()=>{active=true;pump()};box.act=action;box.s=()=>s;pump()`,ctx)
 return box
}
const last=x=>x.ev.at(-1),step=x=>{const t=x.timer;x.timer=null;x.now+=t.ms;t.fn()}
const brew=real=>`s.brew={step:3,total:3,end:3,grade:2,top:2,real:${real},direct:${real},ripe:true}`
let x=app(brew(true))
a.equal(last(x).event,'hush');a.equal(last(x).hush,'brew');a.equal(x.timer,null,'時間では開かない');a.deepEqual(Object.keys(last(x).brew),['step','total','grade'],'結果は画面に渡さない')
x.click(1);a(!x.s().at,'止まった直後の連打では開かない')
x.now+=1300;x.act('reelStop');x.act({type:'retreat',run:0});a(!x.s().at)
x.click(1);a.equal(last(x).event,'open');a.equal(last(x).notice,'at');a.equal(last(x).hush,'');a.equal(x.s().at,12);a.equal(x.s().total,52)
step(x);a.equal(last(x).event,'spin')
// 停止して再開しても、答えは伏せたまま
x=app(brew(false));x.pause();x.now+=9000;x.resume();a.equal(last(x).hush,'brew');x.now+=1300;x.click(1);a.equal(last(x).event,'open');a.equal(last(x).notice,'')
// 見えていないときは止めない
x=app('box.shown=false;'+brew(true));a.equal(last(x).event,'open')
// ヌシ戦の決着
for(const guts of [false,true]){
 x=app(`battle.enterCZ(s);s.fight.turn=7;s.pending={faces:[0,1,2],value:3,hero:0,run:s.run,atk:5,def:1,whiff:true,cue:0,phase:0,guts:${guts}}`)
 a.equal(last(x).event,'spin');step(x);a.equal(last(x).hush,'judge');a.equal(last(x).fight.status,'active');a(last(x).pending)
 x.now+=1300;x.click(1);const w=x.ev.find(e=>e.event==='win');a.equal(w.notice,guts?'at':'failed');a.equal(w.fight.status,guts?'won':'lost');a.equal(x.s().spins,1)
}
// 残照の最後
x=app(`s.notice='curtain';s.returnGames=6`);a.equal(last(x).hush,'curtain');x.now+=1300;x.click(1);a.equal(last(x).event,'reveal');a.equal(x.s().at,6)
console.log('hush: waits for the next click, pause, hidden window, judge and curtain OK')
