const m=require('./model'),c=require('./cycle'),r=require('./reels')
let seed=128
const draw=n=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32)*n)
for(const perfect of [false,true]){
 let wins=0,final=0
 for(let i=0;i<100000;i++){
  const s={...m.fresh(),total:50,back:5,atTotal:0}
  while(s.back){
   if(!m.play(s,draw))throw Error('zone exceeded 5 spins')
   const p=s.pending
   if(perfect&&p.mode==='aim')r.land(p,1350)
   m.finish(s);c.complete(s,p,draw)
   if(c.reveal(s)&&s.at)final++
  }
  if(s.at)wins++
 }
 console.log({perfect,wins,final})
}
