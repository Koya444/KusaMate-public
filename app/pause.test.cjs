const vm=require('node:vm'),fs=require('node:fs'),a=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/main.js','utf8').split('if(!app.requestSingleInstanceLock())')[0]
function test(rawFirst,file){
 const timers=new Set()
 const ctx={require:n=>n==='electron'?{app:{getPath:()=>'.',setPath(){}}}:require(n),setTimeout:f=>{timers.add(f);return f},clearTimeout:f=>timers.delete(f)}
 vm.runInNewContext(code+`
 save=()=>true;send=()=>{};menu=()=>{}
 active=true;s.enabled=true;s.asked=true;s.total=9
 proc={stdin:{end(){}}}
 this.state=s
 this.press=action
 this.tick=()=>raw(1)
 this.activeNow=()=>active
 `,ctx)
 const src=fs.readFileSync(__dirname+'/'+file,'utf8')
 const btn={},view={active:true,asked:true},actions=[]
 const ui={state:view,s:view,$:()=>btn,mate:{act:a=>{actions.push(a);ctx.press(a);view.active=ctx.activeNow()}}}
 const start=src.indexOf("$('pause').onpointerdown")
 vm.runInNewContext(src.slice(start,src.indexOf('\n}',src.indexOf('.onclick=',start))+2),ui)
 if(rawFirst)ctx.tick()
 btn.onpointerdown({button:0})
 ctx.tick()
 btn.onclick({detail:1})
 a.deepEqual(actions,['pausePointer'])
 for(const job of [...timers])job()
 a(!ctx.activeNow())
 a.equal(ctx.state.enabled,false)
 a.equal(ctx.state.total,9)
 a.equal(ctx.state.pending,null)
}
for(const file of ['ui.js']){test(true,file);test(false,file)}
console.log('pause at 9/10, both delivery orders OK')
