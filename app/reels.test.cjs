const a=require('node:assert/strict'),g=require('./gear'),r=require('./reels'),m=require('./model')
function draw(q,x,branch=0,enabled=true){
 const s=g.init({...m.fresh(),total:10,aim:enabled})
 s.levels={crown:2,sickle:1,bell:1}
 s.outfits[0]=['crown','sickle','bell']
 const fixed=[q,x,branch]
 a(m.play(s,()=>fixed.shift()))
 return s
}
for(const x of [0,1,2]){
 for(let t=r.open;t<r.end;t+=25){
  const s=draw(30,x)
  const p=s.pending
  a.equal(p.mode,'aim')
  a(r.land(p,t))
  a(!r.land(p,t))
  const center=(x+Math.floor(r.position(t)+.5)+30)%3
  a.equal(p.faces[2],center)
  a.equal(p.bonus,g.bonus(s,p.faces))
  a.equal(p.value,(center===x?[20,30,40][x]:10)+p.bonus)
  a(m.finish(s))
  a(!m.finish(s))
 }
 const s=draw(53,x)
 a(!r.land(s.pending,r.open-1))
 a(!r.land(s.pending,r.end))
 m.finish(s)
 a.equal(s.result,'auto')
 a.equal(s.grass,10+g.bonus(s,s.faces))
 a(!draw(45,x,0,false).pending.mode)
 const save=JSON.parse(JSON.stringify(draw(0,x)))
 a.equal(save.pending.mode,'freeze')
 a(m.finish(save))
 a.equal(save.grass,218)
 a.equal(save.spins,1)
 a.equal(draw(0,x,1).pending.value,118)
}
console.log('reels OK')
