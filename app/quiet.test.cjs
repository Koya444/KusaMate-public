const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),result=require('./quiet')
const source=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const ctx={require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}}}:require(n)}
vm.runInNewContext(source('main.js').split('if(!app.requestSingleInstanceLock())')[0]+`
 save=()=>{this.saved=JSON.stringify(s);return true};menu=()=>{};send=e=>{this.event=e}
 active=true;Object.assign(s,{sound:'large',bgm:'mid',freezeSound:true,at:12,grass:1000,pending:{mode:'freeze',held:1}})
 this.toggle=()=>action('quiet')
`,ctx)
ctx.toggle()
const on=JSON.parse(ctx.saved)
a.equal(ctx.event,'quiet');a.equal(on.quiet,true)
ctx.toggle();a.deepEqual(JSON.parse(ctx.saved),{...on,quiet:false})
a.equal(result({notice:'upper'}),'天穹草原 ＋5G')
a.equal(result({notice:'add',added:13}),'＋13G')
a.equal(result({scene:{type:'paid',cost:5000}}),'返済済み　−5,000')
a.equal(result({lastBattleSpin:3,spins:3,fight:{damage:31}}),'−31')
a.equal(result({scene:{type:'pack',got:[{},{}]}}),'シール ＋2枚')
let playCount=0
const snd={mate:{listen:f=>snd.listen=f},Audio:class{constructor(){this.paused=true}play(){playCount++;return Promise.resolve()}},clearInterval(){}}
vm.runInNewContext(source('sounds.js')+';this.fx=sounds',snd)
for(const quiet of [true,false,true]){
 snd.listen({active:true,sound:'large',quiet,event:'quiet'})
 snd.fx.play('stop')
}
a.equal(playCount,1)
console.log('quiet mode persistence, spin continuity, compact results and audio OK')
