'use strict'
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const counter=require('./counter'),daily=require('./daily')
const host={structuredClone,setTimeout:()=>1,clearTimeout(){},
 require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}},Menu:{buildFromTemplate:x=>x}}:
 n==='node:fs'?{mkdirSync(){},writeFileSync(_,json){host.saved=json},renameSync(){}}:
 n==='node:crypto'?{randomInt:n=>n===1000?25:n-1}:require(n)}
const main=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
vm.runInNewContext(main+`
 tray={setContextMenu(){},setToolTip(){},setImage(){}}
 win={isDestroyed:()=>false,webContents:{send:(_,payload)=>{this.payload=payload}}}
 debt.init(battle.init(gear.init(s)))
 s.grass=1000;s.total=10000;s.nextRank=1
 daily.roll(s,()=>99)
 save()
 view='counter'
 this.test=fn=>fn(s)
 this.spin=(changes={})=>{
  if(!play(s,n=>n-1))throw Error('unexpected block')
  Object.assign(s.pending,changes)
  judged=s.spins
  settle()
 }
 this.reload=()=>{s=JSON.parse(this.saved);send()}
 this.direct=()=>{s.brew={ripe:true,direct:true};open('brew')}
 this.cz=()=>battle.enterCZ(s)
 this.king=()=>battle.king(s)
 this.end=()=>open('curtain')
 this.buy=()=>transact({type:'buy',id:'straw',hero:0,lv:0})
 this.burn=()=>{
  s.total=s.spins*10
  debt.toggle(s);active=true;queue=null;pump()
 }
 this.finish=()=>settle()
`,host)
const get=()=>host.payload.report
host.spin()
a.equal(get().normal,1)
a(!host.payload.daily&&!('level' in get()))
host.direct()
a.equal(get().starts,1);a.equal(get().since,0)
host.test(s=>{s.at=1})
host.spin()
a.equal(get().normal,1)
host.spin({faces:[4,4,4]})
a.equal(get().returns,1);a.equal(get().exits,1);a.equal(get().starts,1)
a(host.king())
host.spin({faces:[4,4,4]})
a.equal(get().upper,1);a.equal(get().cz,0)
host.test(s=>{s.at=0;s.rush=0;s.upper=false;s.back=1})
host.spin({faces:[0,1,2],rescue:false})
a.equal(get().exits,1)
host.reload();host.end()
a.equal(get().exits,2)
a.equal(get().net,get().points.at(-1)[1])
a.match(get().hints[0],/666/)
a(host.cz())
host.spin({faces:[4,4,4]})
a.deepEqual([get().starts,get().cz,get().wins],[2,1,1])
host.test(s=>{s.at=0})
a(host.cz())
host.test(s=>{s.fight.turn=7})
host.spin({faces:[0,1,2],guts:false})
a.deepEqual([get().starts,get().cz,get().wins],[2,2,1])
host.spin({faces:[4,4,4],mode:'freeze'})
a.equal(get().starts,3);a.equal(get().games,8)
host.test(s=>{s.at=0})
const before=get().net
host.buy()
a.equal(get().net,before);a.equal(get().points.at(-1)[1],before-80)
host.burn()
a.equal(get().net,before-70)
host.reload();host.finish()
a.equal(get().games,9)
a.equal(get().points.at(-1)[1],get().net-80)
const saved=JSON.parse(host.saved)
a(daily.roll(saved,()=>0,new Date(2040,0,1)))
a.equal(counter.report(saved).games,0)
a.equal(counter.report(saved).opening,saved.grass)
const c=counter.init(saved)
for(let i=1;i<=100000;i++){
 c.games=i;saved.grass++;c.net++
 counter.sample(saved)
}
a(c.points.length<=640)
a.deepEqual(c.points[0],[0,0,0])
a.deepEqual(c.points.at(-1),[100000,100000,100000])
console.log('Daily counter, reload, CZ, AT, returns, costs and graph OK')
