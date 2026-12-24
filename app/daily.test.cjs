const a=require('node:assert/strict'),d=require('./daily'),m=require('./model'),c=require('./cycle'),debt=require('./debt'),quiet=require('./quiet'),f=require('./fortune')
const day=new Date(2026,11,31,23,59),next=new Date(2027,0,1)
const counts=Array(6).fill(0)
for(let i=0;i<100;i++){
 const s={grass:777}
 a(d.roll(s,n=>{a.equal(n,100);return i},day))
 counts[s.daily.level-1]++
 const saved=JSON.parse(JSON.stringify(s))
 a(!d.roll(saved,()=>a.fail('same day'),day))
 a.equal(saved.grass,777)
 a.equal(saved.daily.date,20261231)
 a(d.roll(saved,()=>99,next))
 a.equal(saved.daily.date,20270101)
 a.equal(saved.daily.level,6)
}
a.deepEqual(counts,[35,25,20,12,6,2])
for(let level=1;level<=6;level++){
 const tally={}
 for(let i=0;i<1000;i++){
  const k=d.hint(level,()=>i)
  tally[k]=(tally[k]||0)+1
  if(k)a(quiet({hint:k}))
 }
 a.equal(tally.nap,level%2?70:270)
 a.equal(tally.bath,level<4?50:210)
 for(const k of ['gold','456'])a.equal(tally[k]||0,level>=4?40:0)
 for(const k of ['rainbow','666'])a.equal(tally[k]||0,level===6?25:0)
}
for(const [ticket,n] of [[25,666],[90,456],[500,0]]){
 const s={spins:44,notice:'return',grass:20}
 d.roll(s,()=>99,day)
 a.equal(d.award(s,()=>a.fail('return')),'')
 s.notice='curtain';s.returnGames=0
 a(c.reveal(s))
 const k=d.award(s,()=>ticket)
 a.equal(s.grass,20+n)
 a.equal(s.daily.hints[k],1)
 a.match(d.history(s)[0],/×1/)
 const saved=JSON.parse(JSON.stringify(s))
 a.equal(d.award(saved,()=>a.fail('duplicate')),'')
 a.equal(saved.grass,20+n)
 d.roll(saved,()=>1,next)
 a.deepEqual(saved.daily.hints,{})
}
a.equal(c.ceiling,450)
a.equal(f.next(2,3,()=>30,50).phase,0)
a.equal(f.next(2,3,()=>30,10).phase,2)
a.equal(f.next(2,10,()=>99,10).phase,0)
a.deepEqual([0,1,2,3,4,5].map(dun=>debt.bill({dun,trips:1})),[2300,5500,11000,17000,24000,30000])
// はじめての旅に出るまでは軽い
a.deepEqual([0,1,2,3].map(dun=>debt.bill({dun})),[1000,2800,5000,17000])
a.equal(debt.init({trips:1,burn:{goal:5000}}).burn.goal,2300)
// Identical random streams must give identical AT results under every setting.
function run(level,upper){
 let seed=78
 const draw=n=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32)*n)
 const s={...m.fresh(),total:1e6,at:25,atTotal:0,rush:3,rushTotal:0,upper,challenged:true,daily:{level}}
 const log=[]
 while(s.at){
  a(m.play(s,draw))
  const p=s.pending
  m.finish(s,draw);c.complete(s,p,draw)
  log.push([s.faces,s.at,s.rush,s.grass,s.atTotal])
 }
 return log
}
for(const upper of [true,false])for(let i=2;i<=6;i++)a.deepEqual(run(i,upper),run(1,upper))


// Verify the main-process curtain and right-click menu with a stubbed Electron host.
const fs=require('node:fs'),vm=require('node:vm')
const host={
 require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}},Menu:{buildFromTemplate:items=>items}}:
  n==='node:crypto'?{randomInt:()=>25}:require(n),
 setTimeout:(_,ms)=>{host.hold=ms}
}
const source=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
vm.runInNewContext(source+`
 tray={setToolTip(){},setImage(){},setContextMenu:items=>{this.items=items}}
 win={isDestroyed:()=>false,webContents:{send:(_,data)=>{this.payload=data}}}
 save=()=>{this.snapshot=JSON.stringify(s);return true}
 debt.init(battle.init(gear.init(s)))
 daily.roll(s,()=>99)
 Object.assign(s,{notice:'curtain',returnGames:0,spins:100,atTotal:500,grass:500})
 open('curtain')
 open('curtain')
`,host)
a.equal(host.payload.hint,'666')
a.equal(host.payload.daily,undefined)
a.equal(host.hold,4500)
a.equal(JSON.parse(host.snapshot).grass,1166)
a.match(host.items.find(x=>x.label==='今日の設定示唆').submenu[0].label,/666.*×1/)
console.log('Daily weights, rollover, hints, awards, debt and shared AT OK')
