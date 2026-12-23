const a=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),gear=require('./gear')
const elements={},later=[],node=()=>({append(){},animate(){}})
const get=id=>elements[id]??={firstChild:node(),hidden:true,classList:{add(){},remove(){}},querySelector:get,setAttribute(k,v){this[k]=v},replaceChildren(){this.innerHTML=''}}
const ctx={document:{getElementById:get,createElement:node},gear,wearArt:{outfit:h=>'<gear'+h+'>'},sprites:[0,1,2].map(h=>Array(3).fill({src:'sprite-'+h})),setTimeout(f,ms){later.push([ms,f])},clearTimeout(){}}
vm.runInNewContext(fs.readFileSync(__dirname+'/harvest.js','utf8')+';this.draw=harvest',ctx)
const state=gear.init({active:true,at:12,hero:1,event:'state'})
ctx.draw(state)
a(!get('harvest').hidden)
for(let h=0;h<3;h++)a(get('.team').innerHTML.includes('sprite-'+h))
for(const [added,notice,rush,total] of [[3,'rush',3,0],[1,'add',2,1],[5,'add',1,6],[2,'rushEnd',0,8]]){
 const s={...state,added,notice,rush,rushTotal:total,event:'win'}
 const before=JSON.stringify(s)
 ctx.draw(s)
 a.equal(JSON.stringify(s),before)
 a(!get('award').hidden)
 a(get('award').innerHTML.includes('+'+added+'G'))
 if(!rush)a(get('award').innerHTML.includes('○○○　＋8G'))
 ctx.draw({...s,pending:{},event:'spin'})
 a(get('award').hidden)
}
// 連鎖は、１つずつ積み上がる
later.length=0
ctx.draw({...state,at:40,added:33,chain:[3,30],notice:'add',event:'win'})
a(get('award').innerHTML.includes('+3G'));later.find(([ms])=>ms===850)[1]();a(get('award').innerHTML.includes('+33G'));a(get('award').className.includes('blast'))
ctx.draw({...state,at:0,back:5})
a(get('harvest').hidden)
console.log('AT trio, per-spin award, rush total and exit OK')
later.length=0
ctx.draw({...state,fight:{king:true,status:'active'}})
a(get('harvest').hidden)
ctx.draw({...state,event:'win',notice:'upper',upper:true,rush:3,fight:{king:true,status:'won',special:true}})
a(get('harvest').hidden)
later.find(([ms])=>ms===2600)[1]()
a(!get('harvest').hidden)
a(get('award').innerHTML.includes('天穹草原'))
a.equal(get('award').innerHTML.match(/class="pal"/g).length,3)
a(get('award').innerHTML.includes('＋5G'))
ctx.draw({...state,pending:{},event:'spin'})
a(get('award').hidden)
