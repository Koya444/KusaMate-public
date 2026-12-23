'use strict'
const daily=require('./daily')

// This lives inside the daily record so the lottery and the counters reset together.
function init(s,opening=s.grass){
 if(!s.daily)return
 return s.daily.counter??={
  opening,games:0,normal:0,since:0,starts:0,cz:0,wins:0,returns:0,exits:0,upper:0,
  net:0,recent:[],points:[[0,0,0]],stride:1,book:[],last:opening
 }
}
// 通帳の１行。同じ種類が続く間は１行にまとめる。くさ回し中は、代金と配当が交互に来ても行を増やさない。
const small=['reel','fuel']
function book(s,kind,n){
 const c=init(s)
 if(!c)return
 if(!c.book){c.book=[];c.last=s.grass}
 n??=s.grass-c.last
 if(!n)return
 c.last+=n
 const tail=c.book.at(-1)
 const row=c.cut===kind?null:tail?.k===kind?tail:small.includes(kind)&&small.includes(tail?.k)&&c.book.at(-2)?.k===kind?c.book.at(-2):null
 if(row){row.n+=n;row.g=c.games}
 else c.book.push({k:kind,n,g:c.games})
 if(c.cut===kind)delete c.cut
 if(c.book.length>40)c.book.shift()
}
// Each sample is [completed spins, change in wallet, net play earnings].
// Keep the origin and the live endpoint, thinning older samples on long days.
function sample(s){
 const c=init(s)
 if(!c)return
 book(s,'etc')
 const points=c.points,last=points.at(-1)
 const next=[c.games,s.grass-c.opening,c.net]
 if(last.every((v,i)=>v===next[i]))return
 if(points.length>1&&Math.floor(last[0]/c.stride)===Math.floor(c.games/c.stride))points.pop()
 points.push(next)
 if(points.length>640){
  c.stride*=2
  c.points=points.filter((p,i)=>i===0||i===points.length-1||Math.floor(p[0]/c.stride)!==Math.floor(points[i+1][0]/c.stride))
 }
}
function event(c,notice){
 if(notice==='at'){
  c.starts++
  c.cut='at'
  c.recent.unshift([c.games,c.since])
  c.recent.length=Math.min(8,c.recent.length)
  c.since=0
 }else if(notice==='upper'){c.upper++;c.cut='sky'}
 else if(notice==='return'||notice==='over'){
  c.exits++
  if(notice==='return')c.returns++
 }
}
// Called once after finish + omen.settle, never on a replay or a stop button.
function settled(s,p,before){
 const c=init(s,before)
 if(!c)return
 c.games++
 c.net+=s.grass-before
 if(!p.at&&p.backRoll===undefined){c.normal++;c.since++}
 if(p.run!==undefined&&p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.cz&&['won','lost'].includes(s.fight.status)){
  c.cz++
  if(s.fight.status==='won')c.wins++
 }
 const won=p.run!==undefined&&p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.status==='won'
 if(won&&s.fight.reward)book(s,'hunt',Math.min(s.fight.reward,s.grass-before))
 book(s,p.at?(s.upper&&s.notice!=='upper'?'sky':'at'):'reel')
 event(c,s.notice)
}
// Direct entries and the last return spin are revealed after the reels have stopped.
function opened(s,before){
 const c=init(s,before)
 if(!c)return
 c.net+=s.grass-before
 book(s,'gift')
 event(c,s.notice)
}
function report(s){
 const c=init(s)
 if(!c)return null
 return {...c,date:s.daily.date,hints:daily.history(s)}
}
module.exports={init,book,sample,settled,opened,report}
