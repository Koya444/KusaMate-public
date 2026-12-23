// node settings-sim.cjs [sessions] [equipment level] [spins per session] [level]
const m=require('./model'),b=require('./battle'),g=require('./gear'),c=require('./cycle'),o=require('./omen'),daily=require('./daily'),debt=require('./debt')
const sessions=Number(process.argv[2]||500),lv=Number(process.argv[3]||0),length=Number(process.argv[4]||2000)
for(const level of process.argv[5]?[+process.argv[5]]:[1,2,3,4,5,6]){
 let seed=700
 const d=n=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32)*n)
 let starts=0,cz=0,wins=0,returns=0,ends=0,normal=0
 const paid=[0,0,0,0,0],first=[]
 for(let i=0;i<sessions;i++){
  const s=debt.init(b.init(g.init({...m.fresh(),daily:{level},total:1e8})))
  if(lv){s.outfits[0]=['crown','blade','bell'];s.levels={crown:lv,blade:lv,bell:lv}}
  s.nextRank=b.rank(d,0,s)
  for(;;){
   o.reveal(s)
   if(c.open(s)&&s.notice==='at')starts++
   if(c.reveal(s)){
    if(s.notice==='return')returns++
    daily.award(s,d)
   }
   if(length===0&&!debt.busy(s)){
    if(debt.due(s)){
     if(!s.dun&&!s.stood)first.push(s.grass)
     const x=debt.collect(s,d)
     if(x.type==='flee')break
     if(x.type==='paid'){
      paid[s.dun-1]++
      if(s.dun===paid.length)break
     }
    }
    if(!s.burn){
     while(s.packs>0)debt.gift(s,d)
     if(s.packed)debt.travel(s)
     if(debt.canPack(s))debt.buyPack(s,d)
    }
   }
   if(length&&s.spins>=length)break
   if(s.spins>30000)throw Error('spin limit')
   if(s.burn&&debt.burnEnd(s)){s.burn=null;continue}
   const burning=s.burn?debt.fuel(s):false
   if(!m.play(s,d))throw Error('play')
   const p=s.pending
   p.burn=burning
   if(!p.at&&!s.back)normal++
   m.finish(s,d);o.settle(s,p,d);debt.tick(s)
   if(s.notice==='at')starts++
   if(s.notice==='end')ends++
   if(s.notice==='return')returns++
   if(p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.cz&&!b.active(s)){
    cz++;if(s.fight.status==='won')wins++
    s.bossLosses=s.fight.status==='lost'?(s.bossLosses||0)+1:0
    s.nextRank=b.rank(d,s.bossLosses,s)
   }
  }
 }
 first.sort((x,y)=>x-y)
 const pct=(x,n)=>(100*x/n).toFixed(1)
 console.log(level,'AT 1/'+Math.round(normal/starts),'CZ%',pct(wins,cz),'return%',pct(returns,ends),length?'':'paid% '+paid.map(x=>pct(x,sessions))+' first p10/50/90 '+[.1,.5,.9].map(x=>first[Math.floor(sessions*x)]))
}
