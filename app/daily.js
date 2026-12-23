'use strict'
// Cumulative daily weights, then denominators for day/dusk/night, night exit chance (%),
// last-hit comeback percentage in CZ and the draw range for the five return spins.
const rows=[
 [35,[278,191,110],50,14,2900],
 [60,[257,177,102],32,16,690],
 [80,[228,156,90],32,23,365],
 [92,[200,137,80],22,27,218],
 [98,[174,120,69],15,34,149],
 [100,[148,102,58],10,40,100]
]
function today(now){
 return now.getFullYear()*10000+(now.getMonth()+1)*100+now.getDate()
}
function roll(s,draw,now=new Date()){
 const date=today(now)
 if(s.daily?.date===date&&rows[s.daily.level-1])return false
 const n=draw(100)
 s.daily={date,level:1+rows.findIndex(([end])=>n<end),hints:{}}
 return true
}
function rules(s){
 const [,odds,nightExit,guts,back]=rows[(s.daily?.level??4)-1]
 return {odds,nightExit,guts,back}
}
// One draw per completed AT session. Soft signals also appear on other settings.
function hint(level,draw){
 const n=draw(1000)
 if(level===6&&n<50)return n<25?'rainbow':'666'
 if(level>=4&&n>=50&&n<130)return n<90?'gold':'456'
 if(n>=130&&n<(level>=4?340:180))return 'bath'
 if(n>=340&&n<(level%2===0?610:410))return 'nap'
 return ''
}
function award(s,draw){
 if(s.notice!=='over'||!s.daily||s.hintSpin===s.spins)return ''
 s.hintSpin=s.spins
 const key=hint(s.daily.level,draw)
 if(key){
  const counts=s.daily.hints??={}
  counts[key]=(counts[key]||0)+1
 }
 if(key==='456'||key==='666')s.grass+=Number(key)
 return key
}
const labels={nap:'３匹のお昼寝',bath:'湯けむりの夜',gold:'金のトロフィー',rainbow:'虹のトロフィー',456:'＋456くさ',666:'＋666くさ'}
function history(s){
 const counts=s.daily?.hints||{}
 const lines=Object.keys(labels).filter(k=>counts[k]).map(k=>labels[k]+'　×'+counts[k])
 return lines.length?lines:['まだ示唆はありません']
}
module.exports={roll,rules,hint,award,history}
