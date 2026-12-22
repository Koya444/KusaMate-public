// Run with node rush-sim.js. Includes rush spins, with aim enabled in both runs.
const m=require('./model'),c=require('./cycle'),r=require('./reels')
let seed=100
const draw=n=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32)*n)
for(const perfect of [false,true]){
 const games=[]
 let entries=0
 for(let i=0;i<10000;i++){
  const s={...m.fresh(),total:1000000,at:12,atTotal:0}
  let entered=false
  while(s.at){
   if(!m.play(s,draw))throw Error('Stock exhausted')
   const p=s.pending
   if(perfect&&p.mode==='aim')r.land(p,1350)
   m.finish(s)
   c.complete(s,p,draw)
   if(s.rush)entered=true
  }
  entries+=entered
  games.push(s.spins)
 }
 games.sort((a,b)=>a-b)
 console.log({perfect,mean:games.reduce((a,b)=>a+b)/games.length,median:games[5000],p95:games[9500],max:games.at(-1),entries})
}
