// ぽんの店の仕入れ
const a=require('node:assert/strict'),market=require('./market'),gear=require('./gear'),debt=require('./debt'),fs=require('node:fs'),wear=fs.readFileSync(__dirname+'/wear.js','utf8'),shop=fs.readFileSync(__dirname+'/shop.js','utf8')
const {randomInt:r}=require('node:crypto'),H=market.hour
const make=(o={})=>gear.init({hero:0,town:1,grass:1e6,...o})
const item=id=>gear.items.find(i=>i.id===id)
a.equal(gear.items.length,42);for(const n of [0,1,2])a.equal(gear.items.filter(i=>i.slot===n).length,14)
for(const i of gear.items){a(wear.includes(' '+i.id+":'")||wear.includes('\n'+i.id+":'")||fs.existsSync(__dirname+'/gear/'+i.id+'.png'),i.id+' 絵');a(shop.includes(' '+i.id+":'")||shop.includes(','+i.id+":'"),i.id+' 来歴');a(gear.stats(i.id,1).atk>=0)}
// 同じ１時間は変わらず、次の時間と次の町で入れ替わる
const s=make();a(market.refresh(s,5*H,r));const first=structuredClone(s.market)
a(!market.refresh(s,6*H-1,r));a.deepEqual(s.market,first)
a(market.refresh(s,6*H,r));a.equal(s.market.hour,6)
s.town=2;a(market.refresh(s,6*H,r));a(market.refresh(s,2*H,r),'時計を戻しても止まらない')
a.equal(market.wait(6*H),60);a.equal(market.wait(7*H-1),1)
// 棚は各３品。定番が必ずあり、持っている物は並ばず、町の名物が出やすい
const seen={};let two=0
for(let i=0;i<4000;i++){
 const s=make({town:3,levels:{crown:5}}),m=market.stock(s,0,r)
 m.ids.forEach((ids,slot)=>{a.equal(new Set(ids).size,3);a(ids.every(id=>item(id).slot===slot));a(ids.some(id=>item(id).town===undefined));a(!ids.includes('crown'))})
 for(const id of m.ids.flat())seen[id]=(seen[id]||0)+1
 a(m.ids.flat().includes(m.hot.id));two+=m.hot.lv===2
}
a.equal(Object.keys(seen).length,41);a(seen.knit>seen.hood*1.4);a(two>1100&&two<1570)
// 出ている品だけ、札の値段で買える
const b=make({grass:1000,market:{hour:0,town:1,ids:[['straw'],['mill'],[]],hot:{id:'mill',off:50,lv:2}}})
const op=(id,price)=>({type:'buy',id,lv:0,hero:0,price})
a(!gear.change(b,op('crown',500)));a(!gear.change(b,op('mill',360)))
a(gear.change(b,op('mill',180)));a.equal(b.grass,820);a.equal(b.levels.mill,2);a.equal(b.outfits[0][1],'mill')
// 荷が替わっても、持っている物は鍛えられる
b.market.ids=[[],[],[]];a(gear.change(b,{type:'up',id:'mill',lv:2,hero:0,price:540}));a.equal(b.levels.mill,3)
// 全部そろえたら、棚は空く
const all=make({levels:Object.fromEntries(gear.items.map(i=>[i.id,1]))}),m=market.stock(all,0,r)
a.deepEqual(m.ids,[[],[],[]]);a.equal(m.hot,null)
// 条件つきの配当
const w=make({levels:{cloud:5,rainbow:5,shell:5}}),pay=(set,faces,o)=>gear.bonus({...w,...o,outfits:[set]},faces)
a.equal(pay(['cloud',null,null],[0,1,2],{at:1}),30);a.equal(pay(['cloud',null,null],[0,1,2]),0)
a.equal(pay([null,null,'shell'],[0,1,2]),10);a.equal(pay([null,null,'shell'],[0,1,2],{back:1}),0)
a.equal(pay([null,'rainbow',null],[4,4,4]),500);a.equal(pay([null,'rainbow',null],[1,1,1]),0)
// くさ回しの値段は、どの品でも必ず上がる
for(const i of gear.items){const s=make({socket:[null,null,null]}),before=debt.price(s);s.levels[i.id]=5;s.outfits[0][i.slot]=i.id;a(debt.price(s)>before,i.id)}
// 装備なしの見返りは、実測で最大およそ 60・52・53 くさ。値段がこれを下回ると、回すだけで増えてしまう
for(const [o,least] of [[{slain:1},61],[{slain:2},54],[{slain:4,trips:1},54]])a(debt.price(make({socket:[null,null,null],...o}))>=least)
console.log('market: hourly stock, bargains and 42 items OK')
