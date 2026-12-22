const a=require('node:assert/strict'),r=require('./reels'),fs=require('node:fs'),vm=require('node:vm')
const ice={mode:'freeze',cue:4}
a.equal(r.duration({}),1080)
a.equal(r.duration(ice),r.freeze);a(r.ice.beats.every(t=>t>r.ice.out+600&&t+680<r.ice.title-200))
a(r.ice.title+r.skill<r.ice.reverse)
a(r.ice.reverse<r.ice.unlock)
a(r.ice.unlock<r.ice.stops[0])
for(let i=0;i<3;i++){
 a.equal(r.mask(ice,r.ice.stops[i]-1),(1<<i)-1)
 a.equal(r.mask(ice,r.ice.stops[i]),(2<<i)-1)
}
a.equal(r.freeze-r.ice.stops[2],800)
a.equal(r.after({spins:1},{}),740)
a(r.rewind<r.landAt&&r.landAt<r.revealEnd)
a(r.after({spins:1,lastBattleSpin:1,fight:{special:true,status:'active'}},{})>r.skillHit+1000)
a.equal(r.after({spins:1,notice:'return'},{}),r.returnHold)
a(r.duration({from:1,cue:3})>r.rise+1300)
let now=0,events=[]
const host={firstElementChild:{addEventListener(){},style:{}},replaceChildren(){},set innerHTML(v){events.push([now,v])}}
const doc={body:{dataset:{},classList:{toggle(){},contains(){}},removeAttribute(){}},createElement:()=>host,getElementById:()=>({append(){},animate(){}})}
const timers=new Map()
let id=1
const ctx={document:doc,Date:{now:()=>now},reelRules:r,setTimeout:(fn,t)=>{timers.set(++id,{fn,t});return id},clearTimeout:i=>timers.delete(i)}
vm.runInNewContext(fs.readFileSync(__dirname+'/heat.js','utf8')+';this.signal=signal',ctx)
function send(p){ctx.signal({spins:1,active:true,started:0,pending:p})}
send({cue:3,from:1,hero:1})
a.equal(events.length,1)
send(ice)
a.equal(timers.size,0)
a.equal(events.length,1)
ctx.signal({active:true,notice:'return',event:'reveal',hero:1})
a.equal(events.length,2)
a(events[1][1].includes('rescue'))
console.log('freeze, skill, revival and exclusive cue timing OK')
