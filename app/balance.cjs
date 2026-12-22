// CZの勝率を実際の条件（攻撃＋12、被ダメージ上限６、８Ｇ制限）で試算する。node balance.cjs
const b=require('./battle'),m=require('./model'),g=require('./gear')
let seed=417
function draw(n){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 return Math.floor((seed/4294967296)*n)
}
const runs=1000,names=['もこ','カッパ','くるり']
for(let hero=0;hero<3;hero++)for(const lv of [0,1,2,3,4,5]){
 const row=b.bosses.map((boss,tier)=>{
  let wins=0
  for(let i=0;i<runs;i++){
   const s=b.init(g.init({...m.fresh(),hero,phase:i%3,nextRank:tier,total:10000,wins:[1,1,1]}))
   if(lv){s.levels={crown:lv,blade:lv,bell:lv};s.outfits[hero]=['crown','blade','bell']}
   b.enterCZ(s)
   while(b.active(s)){m.play(s,draw);m.finish(s,draw)}
   wins+=Number(s.fight.status==='won')
  }
  return boss.name.replace('のヌシ','')+' '+(wins*100/runs).toFixed(0)+'%'
 })
 console.log(names[hero],'装備Lv'+lv,row.join('　'))
}
