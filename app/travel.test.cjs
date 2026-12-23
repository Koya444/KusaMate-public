'use strict'
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const debt=require('./debt'),gear=require('./gear'),battle=require('./battle'),stickers=require('./stickers')
const s=debt.init(battle.init(gear.init({hero:0,grass:1e7,spins:0,trips:0})))
s.outfits[0][0]='crown';s.levels.crown=3
for(let i=1;i<=15;i++){
 a(debt.toggle(s))
 for(let j=1;j<=200;j++){
  a(debt.fuel(s))
  s.spins++
  debt.tick(s,{burn:true})
  a.equal(debt.left(s),200-j)
 }
 s.at=1
 debt.tick(s,{burn:true})
 a.equal(s.clock,200)
 a(!debt.due(s))
 s.at=0
 a.equal(debt.collect(s,()=>30).type,'paid')
 a.equal(debt.left(s),200)
 while(s.packs)debt.gift(s,()=>0)
 const cash=s.grass
 a.equal(debt.travel(s),null)
 s.clock=debt.stay
 const scene=debt.travel(s)
 s.clock=0
 a.equal(!!scene,i%3===0)
 a.equal(s.town,1+Math.floor(i/3))
 a.equal(s.dun,i)
 a.equal(s.grass,cash)
 a.equal(s.levels.crown,3)
 a.equal(s.flights,0)
 if(scene)a.equal(debt.lasts(scene),debt.hold.trip+(s.town%5===0?debt.hold.sky:0))
 if(scene)a.equal(scene.destination,stickers.towns[stickers.page(s)].name)
 a(!debt.travel(s))
}
a.equal(stickers.page(s),0)
// An older save may already be waiting for a trip while the balance keeps growing.
const host={structuredClone,setTimeout:()=>1,clearTimeout(){},
 require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}}}:require(n)}
const main=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
vm.runInNewContext(main+`
 debt.init(battle.init(gear.init(s)))
 Object.assign(s,{grass:300000,dun:3,clock:38,packed:true,packs:1,burn:{floor:100000,spins:100},trips:0,slain:3})
 win={isVisible:()=>true};menu=()=>{}
 save=()=>{this.snapshot=JSON.stringify(s);return true}
 send=(_,amt,{scene})=>{this.scene=scene}
 this.step=happen;this.reload=()=>{s=JSON.parse(this.snapshot)}
`,host)
a(host.step());a.equal(host.scene.type,'pack')
host.reload()
a(host.step());a.equal(host.scene.destination,'潮かぜの町')
const moved=JSON.parse(host.snapshot)
a.equal(moved.town,2);a.equal(moved.trips,1);a.equal(moved.clock,38)
a.equal(battle.ceiling(moved),4)
host.reload();a(!host.step())
console.log('Paid spins, pending rewards, travel and town rotation OK')
