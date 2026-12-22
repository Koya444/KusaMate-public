// 確定音は、AT確定（突入・直撃・復活）のときだけ鳴る。実際に全部の知らせを流して確かめる
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),reelRules=require('./reels')
const src=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),played=[],later=[]
let hear
vm.runInNewContext(src('se.js'),{reelRules,Date,setTimeout:(f,ms)=>{later.push(f)},clearTimeout(){},setInterval(){},clearInterval(){},sounds:{play:n=>played.push(n),hush(){}},mate:{listen:f=>{hear=f}}})
const base={active:true,spins:5,hero:0,faces:[0,1,2],started:Date.now(),amount:0,notice:'',at:0,back:0,brew:null,fight:null,pending:null},fight={turn:8,status:'won',damage:90,hit:0}
const run=(event,x,before={})=>{hear({...base,...before,event:'state'});played.length=later.length=0;hear({...base,...x,event});later.splice(0).forEach(f=>f());return played.filter(n=>n.startsWith('kyuin')).join()}
a.equal(run('open',{notice:'at',at:12},{brew:{grade:4,step:3}}),'kyuin5','虹の直撃だけ５連')
a.equal(run('open',{notice:'at',at:12},{brew:{grade:3,step:3}}),'kyuin')
a.equal(run('win',{notice:'at',at:12,fight,lastBattleSpin:5}),'kyuin')
a.equal(run('reveal',{notice:'return',at:6}),'kyuin')
a.equal(run('win',{notice:'at',at:12,result:'freeze',faces:[4,4,4],amount:200}),'kyuin5','フリーズも５連')
for(const event of ['spin','win','open','reveal','uncover','rustle','hush','tap','gear','switch','scene','revive','quest'])for(const notice of ['','cz','encounter','failed','add','rush','rushEnd','end','curtain','over']){
 for(const more of [{},{faces:[4,4,4],amount:500,result:'freeze',at:9,added:40,chain:[30,10]},{fight:{...fight,status:'lost'},lastBattleSpin:5},{fight:{...fight,id:0},lastBattleSpin:5},{brew:{grade:4,step:4}},{pending:{faces:[4,4,4],cue:4,mode:'freeze'}}])a.equal(run(event,{notice,...more}),'',event+':'+notice)
}
// 「フィーバー！！」は、ラッシュ突入だけ
const cry=(event,x)=>{run(event,x);return played.filter(n=>n==='fever').length}
a.equal(cry('win',{notice:'rush',at:15,rush:3,added:3,chain:[3]}),1);a.equal(cry('win',{notice:'rush',at:15,rush:3,added:3,chain:[3],result:'freeze',faces:[4,4,4]}),1)
for(const notice of ['','at','add','rushEnd','end','failed'])a.equal(cry('win',{notice,at:9,added:3,chain:[3],result:'freeze',faces:[4,4,4]}),0,notice)
for(const event of ['open','reveal','spin','scene'])a.equal(cry(event,{notice:event==='reveal'?'return':'at',at:9}),0,event)
for(const f of ['scenes.js','onsen.js','ui.js','harvest.js','heat.js','bgm.js','hush.js','grand.js'])a(!src(f).includes('kyuin'),f)
// 「やったー！！」は、AT突入と引き戻しのときだけ
const glad=(event,x,b)=>{run(event,x,b);return played.filter(n=>n==='yatta').length}
a.equal(glad('open',{notice:'at',at:12},{brew:{grade:4,step:3}}),1);a.equal(glad('win',{notice:'at',at:12,fight,lastBattleSpin:5}),1);a.equal(glad('win',{notice:'at',at:12,result:'freeze',faces:[4,4,4],amount:200}),1);a.equal(glad('reveal',{notice:'return',at:6}),1)
for(const notice of ['','cz','rush','add','rushEnd','end','failed','curtain','over'])for(const event of ['win','open','reveal'])a.equal(glad(event,{notice,at:9,added:3,chain:[3]}),0,event+notice)
// 次の回転は、二次演出が終わるまで待つ
for(const special of [false,true]){const f={special,status:'won'};a(reelRules.after({spins:1,lastBattleSpin:1,notice:'at',fight:f},{})>reelRules.ceremony(3,f))}
a(reelRules.returnHold>reelRules.ceremony(3)-1000);a(reelRules.ceremony(5)>reelRules.ceremony(3)+1500)
a(reelRules.after({spins:1,notice:'at'},{mode:'freeze'})>reelRules.ceremony(5))
console.log('confirm sound is exclusive to AT, ceremony fits OK')
