// 期限は延ばせない：くさ回し中でもストックがあっても、０回転になったら取り立てが来る
const a=require('node:assert/strict'),debt=require('./debt')
const base=()=>({trips:1,grass:4000,dun:1,clock:200,mood:100,burn:null,stand:true,stood:false,outfits:[[],[],[]].map(()=>[null,null,null]),levels:{},stones:Array(6).fill(null),socket:[null,null,null],hero:0,best:0,packs:0,town:1,flights:0,wins:[0,0,0],spins:300,packAt:0})
let s=base();a(debt.toggle({...s,clock:100}));s.burn={from:4000,floor:2000,goal:5500,spins:3}
a(debt.due(s),'くさ回し中でも来る')
let r=debt.collect(s,()=>0);a.equal(r.type,'stand');a(s.burn.last);a.equal(s.burn.floor,0);a(!debt.due(s),'最後の勝負の間だけは待つ')
s=base();s.grass=30000;s.burn={from:30000,floor:15000,goal:null,spins:3};r=debt.collect(s,()=>0);a.equal(r.type,'paid');a.equal(s.burn,null);a.equal(s.grass,24500);a.equal(debt.left(s),200)
s=base();s.at=5;a(!debt.due(s),'AT中は終わるまで待つ');s=base();s.clock=199;s.burn={floor:0,spins:0};a(!debt.due(s))
console.log('deadline cannot be stretched OK')
