// くさ回し１回の「平均の見返り」と値段を比べる。node ev-burn.cjs [支払い回数]
const m=require('./model'),g=require('./gear'),b=require('./battle'),o=require('./omen'),c=require('./cycle'),d=require('./debt'),{randomInt:r}=require('node:crypto')
const goal=+process.argv[2]||8000,only=process.argv[3]
for(let hero=0;hero<3;hero++)if(only===undefined||+only===hero)for(const set of [['crown','blade','bell'],['crown','rod','bag'],['straw','blade','bag'],['cap','rod','bow']])for(const lv of [0,1,3,5])for(const top of [2,3,4]){
 if(!lv&&set[1]!=='blade'||set[0]!=='crown'&&lv<5)continue
 let paid=0,inc=0
 const s=d.init(b.init(g.init({...m.fresh(),total:1e9,hero,wins:[1,1,1],cleared:[2,2],trips:top>3?1:0})))
 const pin=()=>{s.slain=top===2?1:top===3?2:4;s.stones=Array(6).fill(null);s.socket[hero]=null}
 if(lv){for(const i of set)s.levels[i]=lv;s.outfits[hero]=[...set]}
 pin();s.nextRank=b.rank(r,0,s)
 const price=d.price(s)
 while(paid<goal){
  if(s.omen)o.reveal(s);if(s.notice==='curtain')c.reveal(s);c.open(s)
  if(!d.free(s))paid++
  pin();const had=s.grass;m.play(s,r);const p=s.pending;m.finish(s,r);o.settle(s,p,r);inc+=s.grass-had;pin()
  if(p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.id===2&&!b.active(s)){s.bossLosses=s.fight.status==='won'?0:(s.bossLosses||0)+1;s.nextRank=b.rank(r,s.bossLosses,s)}
 }
 console.log(['もこ','カッパ','くるり'][hero],set.join('+'),'Lv'+lv,'ヌシ上限'+top,'値段',price,'見返り',Math.round(inc/paid),Math.round(inc/paid/price*100)+'%')
}
