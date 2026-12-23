// 装備ひとつで、１回転の見返りがどれだけ増えるか。くさ回しの値段（debt.jsのweight）の根拠。node ev-gear.cjs [秒] [品...]
const m=require('./model'),g=require('./gear'),b=require('./battle'),o=require('./omen'),c=require('./cycle'),d=require('./debt'),{randomInt:r}=require('node:crypto')
const time=+process.argv[2]*1000||6000,list=process.argv.slice(3)
// 手数の少ない比べ方：配当に乗るくさだけを、装備ごとに同じ回転列で数える
const base=()=>d.init(b.init(g.init({...m.fresh(),daily:{level:3},total:1e10,wins:[1,1,1],cleared:[2,2]})))
const s=base(),items=g.items,sum=Object.fromEntries(items.map(i=>[i.id,0]))
s.levels=Object.fromEntries(items.map(i=>[i.id,1]));s.nextRank=b.rank(r,0,s)
const probes=items.map(i=>[i.id,[0,1,2].map(slot=>slot===i.slot?i.id:null)]),none=[null,null,null]
let spins=0;const end=Date.now()+time
while(Date.now()<end){
 s.levels=Object.fromEntries(items.map(i=>[i.id,1]))
 if(s.omen)o.reveal(s);if(s.notice==='curtain')c.reveal(s);c.open(s)
 s.outfits[0]=none
 const was={at:s.at,back:s.back};m.play(s,r);spins++
 for(const [id,set] of probes)sum[id]+=g.bonus({outfits:[set],hero:0,levels:s.levels,at:was.at,back:was.back,stones:s.stones,socket:[null]},s.pending.faces)
 const p=s.pending;m.finish(s,r);o.settle(s,p,r)
 if(p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.cz&&!b.active(s)){s.bossLosses=s.fight.status==='won'?0:(s.bossLosses||0)+1;s.nextRank=b.rank(r,s.bossLosses,s)}
}
console.log(spins+'回転');for(const i of items)console.log(i.id.padEnd(9),i.when.padEnd(9,'　'),'Lv1あたり',(sum[i.id]/spins).toFixed(2),'攻防',Object.values(g.stats(i.id,1)).join('/'))
