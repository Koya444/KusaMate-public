'use strict'
// Artwork is shared by the battle viewport and the sticker album. No SVG IDs:
// the same creature can appear several times in one document.
const foe=(()=>{
 const ink='#492c2a',milk='#fff5d9',gold='#ffce53'
 const path=(fill,d,w=4.4)=>'<path fill="'+fill+'" stroke-width="'+w+'" d="'+d+'"/>'
 const shine=(color,d)=>'<path stroke="'+color+'" stroke-width="5" d="'+d+'"/>'
 const oval=(x,y,rx,ry,fill,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke-width="'+w+'"/>'
 const pair=art=>art+'<g transform="translate(128 0) scale(-1 1)">'+art+'</g>'
 const sway=art=>'<g class="sprig">'+art+'</g>'
 const sparkle=(x,y,r)=>'<g class="glimmer">'+path(milk,'M'+x+' '+(y-r)+'q1 '+r+' '+r+' '+r+'q-'+r+' 1 -'+r+' '+r+'q-1 -'+r+' -'+r+' -'+r+'q'+r+' -1 '+r+' -'+r,0)+'</g>'
 const gem=(x,y,r,c)=>'<g transform="translate('+x+' '+y+') scale('+r/10+')">'+path(c,'M0 -12 10 0 0 12 -10 0Z',3)+path('#fff9de','M0 -8 0 0 -6 0Z',0)+'</g>'
 const eyes=(y,angry=false)=>'<g transform="translate(0 '+y+')"><g class="peepers">'+pair(oval(46,0,5,7,ink)+path('none',angry?'M35 -10 53 -4':'M36 -12 51 -7',5))+'</g></g>'
 const horns=level=>level?pair(path(level===2?gold:milk,'M25 53Q5 42 12 17Q18 31 37 31Z')):''
 function turnip(level){
  const skin=['#fef6db','#ffbaa7','#c793e8'][level],leaf=['#79c957','#349c79','#59518e'][level]
  return horns(level)+sway(path(leaf,'M60 50Q25 46 23 14Q39 12 50 23Q50 10 64 4Q78 9 78 24Q91 12 108 15Q103 47 68 51Z')+
   path('none','M64 42V21M54 43 40 31M74 43 90 30',3.5)+path('#c8ec6f','M30 19Q41 19 46 27Q34 27 30 19',0))+
   path(skin,'M61 38C123 34 125 100 79 105Q67 106 59 122Q48 114 48 105C-1 93 8 38 61 38Z')+
   path(level===2?'#9955be':'#ea7799','M20 62Q26 38 61 40Q96 37 106 66Q84 58 69 63Q53 68 42 61Q32 58 20 62',0)+
   path('none','M57 108Q62 112 68 110M55 101 72 101',2.6)+
   pair(path(skin,'M23 76C6 66 2 92 21 91Q29 89 30 82',4))+
   eyes(74,level>0)+path('none','M52 84Q62 93 76 82',4)+path(milk,'M66 87L72 94L75 84Z',2.5)+
   (level===2?gem(64,46,9,gold):shine('#ffd0ce','M32 51Q38 45 46 45'))
 }
 function shroom(level){
  const cap=['#ed5757','#9c57be','#402c69'][level],dots=[milk,'#b9ff9f','#56f3db'][level]
  return pair(oval(43,110,14,9,'#91639a',4))+
   path('#ac6a86','M7 59Q14 97 64 95Q114 97 121 59Z')+
   pair(path('none','M17 66 31 81M32 67 42 86',3))+
   path('#ffebbe','M36 55C42 73 20 85 29 102Q37 116 64 113Q96 116 101 99Q107 88 93 70L90 52Z')+
   pair(oval(27,96,9,9,'#ffdf9f',4))+
   eyes(83,level>0)+path(ink,'M54 94Q64 99 74 94Q71 109 60 104Z',2)+oval(64,101,5,2.5,'#f49c98')+
   sway((level?pair(path(level===2?gold:milk,'M8 12Q18 25 37 24L19 44Q6 35 8 12Z')):'')+path(cap,'M7 54C16 37 23 13 51 11L80 6Q77 14 73 17C95 16 104 29 120 52Q130 73 93 68Q65 63 30 70Q-1 74 7 54Z')+
   shine('#fff0de','M27 38Q32 26 44 25')+
   oval(59,39,13,11,dots)+oval(91,46,8,7,dots)+oval(25,55,7,6,dots)+
   (level===2?gem(59,39,9,'#ef5583')+pair(oval(16,10,5,5,dots,2.5)):''))
 }
 function grove(t){
  const bark=['#d99b60','#ba7144','#915348','#74518e','#295b56'][t]
  const top=['#ffda95','#fbbf71','#d69964','#a984d4','#74b985'][t]
  const leaf=['#99d95c','#63b953','#f0804d','#ce88ed','#83de7a'][t]
  const branch=pair(path(bark,t<2?'M34 86Q7 78 9 55Q22 55 26 62L28 44L39 58Z':'M30 94Q5 86 5 59L17 64L13 33L25 42L33 25L44 58Z'))
  const crown=[
   path(leaf,'M65 41Q34 42 34 14Q62 10 65 35Q69 7 99 9Q98 38 65 41Z')+path('none','M64 44V34',4),
   path(leaf,'M71 41Q68 15 92 13Q94 31 71 41Z')+path('#9ed95b','M75 38Q87 21 107 32Q97 49 75 38Z'),
   pair(path('#c9b4a3','M41 57L18 34L26 7L39 27L55 35Z')+path('none','M24 31L36 25',3))+
    path(leaf,'M47 41L39 17L57 24L65 5L75 24L89 18L80 42Z'),
   pair(path('#78498f','M15 41Q7 57 19 69Q32 57 24 38Z')+path('#d497fc','M23 36Q13 53 30 59L35 34Z'))+
    path('#995eb7','M13 39Q6 20 34 21Q40 4 59 13Q77 -5 91 18Q120 14 115 40Q99 52 64 47Q26 52 13 39Z')+
    pair(oval(37,29,11,6,leaf)+oval(18,50,4,6,'#eeabff'))+sparkle(69,19,9),
   path('#2f966d','M15 55Q-5 36 17 27Q15 11 42 16Q56 -7 81 12Q102 7 108 25Q125 25 122 44Q117 63 97 60L33 64Z')+
    path(leaf,'M14 41Q4 30 28 29Q19 16 46 19Q61 1 78 17Q98 10 100 29Q119 26 116 39L97 36Q85 46 75 37Q57 45 44 35Q27 46 14 41Z',0)+
    pair(oval(26,44,7,8,gold,3)+sparkle(39,24,8))+sparkle(68,14,7)
  ][t]
  const trunk=path(bark,'M29 47Q61 34 99 47L102 89Q119 97 119 113L92 108Q86 125 65 111Q40 124 35 109L10 114Q11 100 26 89Z')+
   pair(path('none','M34 88Q35 97 24 104M48 95 44 107',3.4))
  const rings=oval(64,46,35,13,top,4)+oval(64,46,22,7,'none',2.6)+oval(63,46,9,2.5,ink)
  const face=t===0?eyes(73)+path('none','M55 88Q61 80 71 87',4):
   path('#422939','M29 61Q48 56 64 69Q86 55 99 61Q96 93 64 93Q33 91 29 61Z',3)+
   '<g class="peepers">'+pair(path(['',milk,'#ff9944','#8af9ff','#fff386'][t],'M35 66L57 73Q42 89 35 66Z',0))+'</g>'+
   path(milk,'M50 85L55 93L60 86L67 92L77 83Z',2.5)
  const drape=t===3?pair(path('#c989f4','M13 39Q7 52 14 64Q23 56 22 41Z',3)+oval(15,68,3,5,'#ffe5ff',2)):t===4?pair(path('#aade61','M12 46Q2 52 9 67Q21 63 19 48Z',3)+oval(17,68,4,4,gold,2)):''
  return branch+trunk+(t<3?rings:'')+sway(crown+drape)+face+(t>=2?gem(64,49,11,[null,null,'#ffa440','#91fdff',gold][t]):'')
 }
 function granga(){
  const mane=path('#ee8b27','M63 17L90 5L93 23L117 19L110 43L125 55L111 71L122 94L99 96L92 117L64 109L39 118L30 99L6 95L15 74L3 56L19 43L11 19L37 24L38 6Z')
  return sway(mane+pair(path('#ffcf44','M25 33L43 43L23 66L11 56L29 55Z',0)+path('#ffdc59','M25 72L13 90L34 84L42 99L48 76Z',0)))+
   pair(oval(32,49,14,15,gold,4)+oval(33,49,7,8,'#d96347'))+
   path('#ffdc66','M26 69Q25 34 64 36Q102 33 103 69Q108 102 64 104Q21 102 26 69Z')+
   pair(path(milk,'M35 94Q17 99 19 115Q24 125 49 117Q60 102 43 96Z')+path('none','M28 116L30 111M38 117L39 112',3))+
   oval(64,86,26,16,milk)+
   '<g class="peepers">'+pair(path('#512645','M33 57Q46 58 57 67Q41 79 33 57Z',3))+'</g>'+
   path(ink,'M56 76Q64 72 72 76L64 83Z',3)+path('none','M45 86Q56 92 64 83Q72 92 83 86',4)+
   pair(path('#fff','M46 87L50 98L56 89Z',2.8))+
   path(gold,'M41 42L33 14L52 24L64 4L76 24L95 14L87 42Q64 50 41 42Z')+
   gem(64,32,12,'#ec4165')+sparkle(25,29,7)+sparkle(106,79,8)
 }
 return (id,tier=1,elite=0)=>{
  const art=id===0?turnip(elite):id===1?shroom(elite):id===3||tier===5?granga():grove(tier)
  return '<svg class="creature" viewBox="0 0 128 128" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+art+'</g></svg>'
 }
})()
