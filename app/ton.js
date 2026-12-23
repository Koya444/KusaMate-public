'use strict'
// 「トン」は、遊ぶ人のクリック。手がかりが少しずつ景色に現れて、最後に３匹が気づく。
// クリックの数だけで進み、返済や夜逃げでは戻らない。気づくのは、雲の上の町まで歩いたあと。
const ton=(()=>{
 const steps=[300,1200,2500,4000],meet=6000
 const init=s=>{s.ton??={from:s.total||0,met:false};return s}
 const count=s=>s.ton?Math.max(0,(s.total||0)-s.ton.from):0
 // 0：なし　1：相棒が見上げる　2：石　3：雲と星座　4：石が光る　5：気づいたあと
 const stage=s=>s.ton?.met?5:steps.filter(n=>count(s)>=n).length
 const ready=s=>!!s.ton&&!s.ton.met&&!s.quiet&&!s.burn&&count(s)>=meet&&(s.far||s.town||1)>=5
 function find(s){
  if(!ready(s))return null
  s.ton.met=true
  return {type:'ton'}
 }
 return {init,count,stage,ready,find,steps,meet}
})()
if(typeof module!=='undefined')module.exports=ton
