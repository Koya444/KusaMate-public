'use strict'
const cycle=require('./cycle'),battle=require('./battle')
// Settle rewards first. Only the next fight waits behind the grass.
function settle(s,p,draw){
 const previous=s.fight,run=s.run
 cycle.complete(s,p,draw)
 const real=s.notice==='king'||s.notice==='encounter'
 if(s.brew)return
 if(!real){
  if(s.notice||p.at||p.backRoll!==undefined||p.run!==undefined||battle.active(s)||s.reserved||draw(20)!==0)return
 }
 const chance=s.notice==='king'?100:real?50:20
 s.omen={strong:draw(100)<chance,notice:s.notice}
 if(real){
  s.omen.fight=s.fight
  s.omen.run=s.run
  s.fight=previous;s.run=run
 }
 s.notice=''
}
function reveal(s){
 const o=s.omen
 if(!o)return false
 delete s.omen
 if(o.fight){
  s.fight=o.fight;s.run=o.run
 }
 s.notice=o.notice
 return true
}
module.exports={settle,reveal}
