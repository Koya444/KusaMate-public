const a=require('node:assert/strict'),b=require('./battle'),m=require('./model'),g=require('./gear'),f=require('./fortune')
for(let phase=0;phase<3;phase++){
 const hit=[0,0,0,0,0],all=[0,0,0,0,0]
 for(let row=0;row<4;row++){
  for(let i=0;i<f.bucket(phase,row);i++){
   const c=f.cue(phase,row,i)
   all[c]++
   if(row<3)hit[c]++
   if(c===4)a(row===0||row===3)
  }
 }
 const rates=hit.slice(1).map((n,i)=>n*100/all[i+1])
 console.log(phase,all,rates)
 a.deepEqual(rates,[[25,50,85,99],[35,60,90,99],[45,75,95,99]][phase])
 a.equal(all.reduce((x,y)=>x+y),10000)
 const s=b.init(g.init({...m.fresh(),phase,total:30,hero:1,wins:[1,1,0]}))
 b.enterCZ(s)
 s.fight.gauge[1]=2
 const next=values=>{a(m.play(s,()=>values.shift()));a.equal(s.pending.cue,4);a(m.finish(s))}
 next([99,0,0])
 a.equal(s.fight.damage,0);a.equal(s.fight.left,460);a.equal(s.fight.gauge[1],2)
 next([0,1,1,0])
 a.equal(s.fight.special,true);a(s.fight.damage>0)
}
a.equal(b.rank(()=>99,2),0)
a.equal(b.rank(()=>99,0),2)
a.equal(b.rank(()=>40,0),1)
a.equal(f.next(0,14,()=>3).phase,1)
a.equal(f.next(1,3,()=>3).phase,2)
a.equal(f.next(2,5,()=>3).phase,0)
console.log('fortune OK')
