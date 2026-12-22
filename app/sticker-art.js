'use strict'
// シールの絵。３匹・敵・名物を、町の空の色の台紙に載せる。
const stickerArt=(()=>{
 const dirs=['Moko','Pappa','Kururi'],files=['01_base','02_wave','03_joy','04_cry','05_angry','06_surprise','07_love','08_bow','09_sleep']
 const ink='stroke="#43281c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
 const wrap=body=>'<svg viewBox="0 0 100 100" width="100%" height="100%"><g '+ink+'>'+body+'</g></svg>'
 const marks=[
  '<path fill="#f3dfbb" d="M36 92L42 42H58L64 92Z"/><path fill="#d9694e" d="M38 44Q50 24 62 44Z"/><path fill="#8a5a38" d="M45 92V76Q50 70 55 76V92Z"/><g fill="#fffdf2"><path d="M50 42L44 8 57 8Z"/><path d="M50 42L84 36 84 49Z"/><path d="M50 42L56 74 43 74Z"/><path d="M50 42L16 48 16 35Z"/></g><circle cx="50" cy="42" r="5" fill="#ffcf60"/>',
  '<path fill="#5a7fa8" d="M14 92Q22 74 40 78Q58 70 86 92Z"/><path fill="#fffdf2" d="M39 80L43 34H57L61 80Z"/><path fill="#e2574c" d="M42 46H58L59 57H41ZM40 68H60L61 79H39Z"/><path fill="#ffe27a" d="M42 22H58V34H42Z"/><path fill="#e2574c" d="M39 23Q50 6 61 23Z"/><path fill="none" stroke="#ffe27a" stroke-width="5" d="M34 27L14 20M66 27L86 20"/>',
  '<circle cx="50" cy="68" r="25" fill="#fff"/><circle cx="50" cy="34" r="18" fill="#fff"/><path fill="#e2574c" d="M33 45Q50 56 67 45L68 53Q50 63 32 53ZM60 54L70 72 60 74 54 56Z"/><path fill="#ff9a42" stroke-width="3" d="M50 36L66 40 50 42Z"/><path stroke-width="6" d="M43 30V31M57 30V31M50 70V71M50 80V81"/><path fill="none" d="M25 62L8 50M75 62L92 50"/><path fill="#5a7fa8" d="M34 20Q50 0 66 20Z"/>',
  '<path fill="none" d="M50 4V16"/><path fill="#4a2c22" d="M36 16H64V24H36ZM36 78H64V86H36Z"/><path fill="#ff6a4a" d="M36 24Q8 51 36 78H64Q92 51 64 24Z"/><path fill="none" stroke="#a52f22" stroke-width="3" d="M27 38H73M22 51H78M27 64H73"/><path fill="#ffe27a" d="M50 36L54 47 65 48 56 55 59 66 50 59 41 66 44 55 35 48 46 47Z"/><path fill="none" stroke="#e2a03a" d="M50 86V97"/>',
  '<g fill="none" stroke-width="7"><path stroke="#ff6f6f" d="M14 74A36 36 0 0 1 86 74"/><path stroke="#ffc84d" d="M21 74A29 29 0 0 1 79 74"/><path stroke="#74cf83" d="M28 74A22 22 0 0 1 72 74"/><path stroke="#68aef0" d="M35 74A15 15 0 0 1 65 74"/></g><path fill="#fff" d="M6 84Q4 70 17 72Q22 62 32 70Q42 72 38 84ZM62 84Q60 70 72 71Q80 62 86 72Q97 73 94 84Z"/>'
 ].map(wrap)
 // 取り立て屋のカラス。丸めがね・帽子・帳簿。
 const crow=(happy=true)=>'<svg viewBox="0 0 120 120" width="100%" height="100%"><g stroke="#1d1626" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path fill="#f0a63a" d="M46 104L40 114M52 106V115M70 106V115M76 104L82 114"/><path fill="#4a4262" d="M60 26Q96 26 97 70Q96 108 60 108Q24 108 23 70Q24 26 60 26Z"/><path fill="#6b6189" stroke="none" d="M60 62Q80 62 80 84Q78 102 60 102Q42 102 40 84Q40 62 60 62Z"/><path fill="#3a3350" d="M24 66Q6 74 10 96Q24 98 32 84Z"/><path fill="#3a3350" d="M96 66Q112 72 106 90Q96 94 88 82Z"/><path fill="#27203a" d="M30 32H90V39H30ZM40 32L43 8H77L80 32Z"/><path fill="#e2574c" stroke="none" d="M42 24H78L79 30H41Z"/><circle cx="46" cy="52" r="10" fill="#fff"/><circle cx="74" cy="52" r="10" fill="#fff"/><path fill="none" d="M56 51Q60 48 64 51"/>'+(happy?'<path fill="none" d="M41 53Q46 47 51 53M69 53Q74 47 79 53"/>':'<path stroke-width="6" d="M48 53V54M72 53V54"/><path fill="none" d="M37 41L53 46M83 41L67 46"/>')+'<path fill="#f0a63a" d="M50 62Q60 56 70 62L60 76Z"/><path fill="#c9503f" d="M78 74L104 70 107 96 81 100Z"/><path fill="#fff6dc" stroke-width="2.5" d="M83 79L101 76 102 84 84 87Z"/></g></svg>'
 const hero=(h,p)=>'<img alt="" draggable="false" src="cast/'+dirs[h]+'/'+files[p]+'.png">'
 const memoArt={saved:()=>hero(2,2),old:()=>foe(2),thousand:()=>foe(2),world:()=>foe(2),seven:()=>'<b>777</b>',freeze:()=>hero(0,5),rush:()=>hero(1,2),back:()=>hero(2,4),trip:()=>hero(0,6),paid:()=>crow(),tough:()=>crow(false),flee:()=>hero(1,3)}
 const tint={old:0,thousand:150,world:62}
 function town(t,i,finish=0){
  const v=stickers.info(t,i),[a,b]=stickers.towns[t].sky
  return '<div class="sticker f'+finish+'" style="--a:'+a+';--b:'+b+'"><div>'+(v.kind==='hero'?hero(v.hero,v.pose):v.kind==='foe'?foe(v.id):marks[t])+'</div></div>'
 }
 function memo(id){
  const turn=tint[id]
  return '<div class="sticker memo"><div'+(turn?' style="filter:hue-rotate('+turn+'deg)"':'')+'>'+memoArt[id]()+'</div></div>'
 }
 return {town,memo,marks,crow,hero}
})()
