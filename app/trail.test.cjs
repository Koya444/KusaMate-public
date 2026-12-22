const a=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const code=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
let now=1000
const ctx={require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}},screen:{getDisplayMatching:()=>({workArea:{x:0,y:0,width:1200,height:800}})}}:require(n),setTimeout:()=>1,clearTimeout(){},Date:{now:()=>now}}
vm.runInNewContext(code+`
 let bounds={x:750,y:624,width:450,height:176}
 win={getBounds:()=>bounds,setBounds:b=>{bounds=b},isVisible:()=>true}
 save=()=>true;send=()=>{};menu=()=>{}
 this.place=arrange;this.bounds=()=>bounds;this.switchView=switchView
 active=true;s.total=30
 debt.init(battle.init(gear.init(s)))
 this.data=s
 this.cz=()=>battle.enterCZ(s)
 this.mode=()=>action('fieldMode')
 this.spin=()=>{const t=[18,1,4400];play(s,()=>t.shift());pump()}
 this.stopReel=index=>action({type:'brake',spin:s.spins,run:s.run,index})
 this.isManual=()=>fieldHand
`,ctx)
ctx.mode();a(!ctx.isManual())
ctx.cz();ctx.spin();a(!ctx.data.pending.hand)
ctx.mode();a(ctx.data.pending.hand)
now+=700
ctx.stopReel(1);a.equal(ctx.data.pending.held,2)
ctx.place('vertical')
a.equal(ctx.bounds().height,342);a.equal(ctx.bounds().x,956)
ctx.switchView('shop');ctx.switchView('mini')
a.equal(ctx.bounds().width,244);a.equal(ctx.data.layout,'vertical')
ctx.place('horizontal');a.equal(ctx.bounds().width,450);a.equal(ctx.bounds().y,624)
a.equal(ctx.data.pending.held,2);a(ctx.data.pending.hand)
ctx.mode();a(!ctx.data.pending.hand)
ctx.mode();a(ctx.data.pending.hand)
now+=450
ctx.stopReel(0);a.equal(ctx.data.pending.held,3)
ctx.stopReel(2)
a.equal(ctx.data.spins,1);a.equal(ctx.data.fight.turn,1)
a(ctx.data.fight.damage>0)
console.log('horizontal CZ, AUTO, three stops and damage OK')
