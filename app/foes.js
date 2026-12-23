'use strict'
// Artwork is shared by the battle viewport and the sticker album. No SVG IDs:
// the same creature can appear several times in one document.
const foe=(()=>{
 const ink='#43281c',milk='#fffaf0',gold='#ffd772'
 const path=(fill,d,w=3.5)=>'<path fill="'+fill+'" stroke-width="'+w+'" d="'+d+'"/>'
 const line=(d,w=2.7)=>path('none',d,w)
 const oval=(x,y,rx,ry,fill,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke-width="'+w+'"'+(w?'':' stroke="none"')+'/>'
 const pair=(art,x=64)=>art+'<g transform="translate('+x*2+' 0) scale(-1 1)">'+art+'</g>'
 const turn=(a,x,y,art)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+art+'</g>'
 const sway=art=>'<g class="sprig">'+art+'</g>'
 const glow=art=>'<g class="glimmer">'+art+'</g>'
 const star=(x,y,r,c=milk)=>path(c,'M'+x+' '+(y-r)+'q1 '+r+' '+r+' '+r+'q-'+r+' 1 -'+r+' '+r+'q-1 -'+r+' -'+r+' -'+r+'q'+r+' -1 '+r+' -'+r,0)
 // もこもこの輪郭。n 個のふくらみを、だ円にそって並べる
 const puff=(fill,cx,cy,rx,ry,n,out=1.2,at0=0,w)=>{
  const at=(i,k)=>{const a=i/n*Math.PI*2+at0;return (cx+Math.cos(a)*rx*k).toFixed(1)+' '+(cy+Math.sin(a)*ry*k).toFixed(1)}
  return path(fill,'M'+at(0,1)+Array.from({length:n},(_,i)=>'Q'+at(i+.5,out)+' '+at(i+1,1)).join('')+'Z',w)
 }
 // 顔は３匹と同じ描きかた。光の点は入れず、小さな目鼻をひとかたまりに。番をしている顔は、１体ずつちがう
 const dark='#4d2f26'
 const stroke=(d,w=2.8,c=dark)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" d="'+d+'"/>'
 const cheek=(x,y,d,r=3.5)=>pair(oval(x-d,y,r,r*.92,'#f7a98cb0'),x)
 const peep=art=>'<g class="peepers">'+art+'</g>'
 const dots=(x,y,d,r=2.9,c=dark)=>peep(pair(oval(x-d,y,r,r*1.18,c),x))
 // 半目：まっすぐなまぶたの下に、黒目が半分
 const half=(x,y,d,r=3.5,a=0)=>peep(pair(turn(a,x-d,y,path(dark,'M'+(x-d-r)+' '+y+'h'+r*2+'q0 '+r*1.5+' -'+r+' '+r*1.5+'q-'+r+' 0 -'+r+' -'+r*1.5+'Z',0)+stroke('M'+(x-d-r-2.6)+' '+y+'h'+(r*2+5.2),2.7)),x))
 const scared=(x,y,d,c=dark)=>peep(pair(oval(x-d,y,3.8,4.6,c)+oval(x-d+1.2,y-1.7,1.4,1.6,'#fff')+oval(x-d-1.3,y+1.6,.8,.9,'#fff'),x))+pair(stroke('M'+(x-d-5)+' '+(y-8)+'q4 -.5 7 -4',2.5,c)+path('#b5e2fa','M'+(x-d-3)+' '+(y+6)+'c-5 6 -4 10 0 10c4 0 5 -4 0 -10Z',2),x)
 const asleep=(x,y,d,c=dark)=>pair(stroke('M'+(x-d-4.5)+' '+y+'q4.500 4.500 9 0',2.8,c),x)
 const wobble=(x,y,c=dark)=>stroke('M'+(x-5)+' '+(y+1)+'q2.500 -3.500 5 0t5 0',2.5,c)
 const smile=(x,y,c=dark)=>stroke('M'+(x-5)+' '+y+'q2.500 3.500 5 0q2.500 3.500 5 0',2.4,c)
 const feel=(m,x,y,d,guard,c=dark)=>m===2?asleep(x,y,d,c):m===1?scared(x,y,d,c):guard
 const crown=(x,y,a)=>turn(a,x,y,path(gold,'M'+(x-13)+' '+(y+7)+'l-3 -17l9.500 7l6.500 -11l6.500 11l9.500 -7l-3 17q-13 4 -26 0Z',3.4)+oval(x,y+1.5,2.6,3,'#f0838a'))
 // ワルカブ：カブ畑を荒らす、うり坊。背はカブの紅色、たてがみは葉、しっぽは根
 function turnip(level){
  const skin=['#fffaf0','#fff0e2','#f0e6fa'][level],top=['#f4aabb','#ef9384','#b294dd'][level],leaf=['#a9d583','#86c4a0','#8d86c4'][level],nose=['#f6bcc4','#f3b09c','#cdb4ea'][level]
  const body='M50 46C80 34 112 46 116 74C119 98 102 110 70 110C38 110 18 104 16 82C14 62 30 50 50 46Z'
  const leg=(x,y,a)=>turn(a,x,y,path(skin,'M'+(x-8)+' '+(y-8)+'V'+(y+7)+'C'+(x-9)+' '+(y+13)+' '+(x+9)+' '+(y+13)+' '+(x+8)+' '+(y+7)+'V'+(y-8))+line('M'+x+' '+(y+11)+'v-4',2.3))
  return line('M113 66C122 62 127 54 121 49C116 46 112 52 117 56',3.9)+leg(100,106,-24)+leg(50,109,20)+
   path(skin,body)+path(top,'M21 66C27 54 38 49 50 47C80 36 110 47 115 73C116 78 115 82 113 82C106 74 100 82 91 77C82 70 75 79 66 73C57 67 50 75 41 70C33 65 27 71 21 66Z',0)+line('M88 54q9 3 14 10M80 61q7 2 11 7',3)+line(body,3.9)+
   leg(82,111,-12)+leg(32,106,26)+
   sway(path(leaf,'M54 48C62 30 82 22 104 30C110 32 110 38 105 40C94 53 74 58 54 48Z')+line('M64 45Q80 35 97 36')+path(leaf,'M54 49C54 30 66 12 87 9C93 9 95 14 92 18C92 34 76 48 54 49Z')+line('M61 40Q68 25 82 18')+
    path(leaf,'M54 49C40 40 36 22 46 8C50 3 55 5 56 10C66 22 66 38 54 49Z')+line('M53 40Q48 26 50 15'))+
   path(skin,'M20 60C12 54 12 44 20 43C28 43 33 48 34 55Z',3.4)+
   (level===2?half(42,73,14,3.300,6):dots(42,74,14))+oval(66,82,3.800,3.500,'#f7a98cb0')+
   path(nose,'M36 80C46 79 51 84 50 91C49 97 43 99 36 99C28 99 22 97 21 91C20 84 26 79 36 80Z',3.3)+oval(31.500,89,1.700,2.600,dark)+oval(40.500,89,1.700,2.600,dark)+
   turn(0,0,0,'<g transform="translate(3 0)">'+path('#fffaf0','M10 97C5 95 0 98 1 103C-1 108 5 111 9 108C14 109 16 103 13 100C13 98 12 97 10 97Z',2.4)+'</g>')+
   path('#fff','M22 96C15 96 13 90 15 85C18 89 21 90 24 90Z',2.6)+path('#fff','M49 96C56 96 58 90 56 85C53 89 50 90 47 90Z',2.6)+
   (level===1?line('M84 90l14 9M96 88l-9 13',3)+stroke('M50 66l8 12M50 74l8 -3',2.3):'')+(level===2?crown(30,41,-22):'')
 }
 // ドクダケ：きのこの傘をかぶった、大口のヒキガエル
 function shroom(level){
  const cap=['#f08a82','#b194dc','#625c9e'][level],dot=[milk,'#eefbd6','#ffe9a0'][level],skin=['#bcd69a','#d9c3a5','#a7b3df'][level],belly=['#f0f6d4','#fbf0dc','#e6ebfb'][level]
  const bulge=x=>path(skin,'M'+(x-13)+' 74C'+(x-14)+' 55 '+(x+14)+' 55 '+(x+13)+' 74')+oval(x,68.500,7.800,7.400,'#fffaf0',2.6)+path(dark,'M'+(x-4)+' 68.500h7q0 6 -3.500 6q-3.500 0 -3.500 -6Z',0)+path(skin,'M'+(x-7.8)+' 68.500C'+(x-8)+' 58.500 '+(x+8)+' 58.500 '+(x+7.8)+' 68.500Z',2.6)
  return pair(path(skin,'M30 92C10 92 2 108 8 117C12 122 30 121 38 117Z'))+
   path(skin,'M64 62C96 62 112 76 112 95C112 112 94 119 64 119C34 119 16 112 16 95C16 76 32 62 64 62Z')+
   path(belly,'M64 98C80 98 92 103 91 110C88 116 78 117.500 64 117.500C50 117.500 40 116 37 110C36 103 48 98 64 98Z',0)+
   sway(path(cap,'M12 58C8 30 32 7 66 7C100 7 122 30 117 57C115 67 104 66 99 62C90 70 80 68 73 64C64 70 54 69 48 63C41 69 32 69 27 63C21 67 13 66 12 58Z')+path('#ffffff80','M27 36q7 -13 20 -18q4 2 0 5q-11 5 -15 14q-4 3 -5 -1Z',0)+
    (level===2?star(68,33,13,dot)+star(98,42,8,dot)+star(36,49,7,dot)+star(90,20,6,dot):oval(68,31,13,10,dot)+oval(98,43,8,7.5,dot)+oval(37,50,7,5.5,dot)+oval(92,19,5,3.4,dot)))+
   '<g class="peepers">'+bulge(38)+bulge(86)+'</g>'+
   stroke('M24 84q1 5 6 5C44 95 80 95 94 88q5 -1 6 -6',2.8)+path('#f29a9c','M66 93C74 93 79 92.500 82 92C84 104 80 109 75 109C69 109 65 102 66 91.500Z',2.8)+line('M74 95v6',2)+oval(27,95,4,3.600,'#f7a98cb0')+oval(98,95,4,3.600,'#f7a98cb0')+oval(59,82,1.200,1.300,dark)+oval(66,82,1.200,1.300,dark)+
   pair(path(skin,'M38 108C30 108 24 113 25 119C28 123 46 123 50 119C51 113 46 108 38 108Z',3.4)+line('M34 121v-4M41 121v-4',2.2))+
   (level===2?crown(36,24,-24):'')
 }
 // 枯れる前の種を、ちいさな手でぎゅっと抱いている
 const hug=(x,y,c)=>glow(oval(x,y+2,21,15,'#ffefad90'))+path('#a9d583','M'+x+' '+(y-6)+'q-1 -9 -11 -8q0 9 11 8ZM'+x+' '+(y-6)+'q1 -10 12 -9q-1 10 -12 9Z',2.5)+
  path('#ffe79a','M'+x+' '+(y-7)+'c9 -1 14 4 13.500 10c-1 7 -7 9 -13.500 9c-6.500 0 -12.500 -2 -13.500 -9c-.5 -6 4.500 -11 13.500 -10Z',3.2)+path('#fffbe6','M'+(x-8)+' '+(y+1)+'q2 -4 6 -4q-1 4 -6 4Z',0)+
  pair(path(c,'M'+(x-23)+' '+(y-6)+'c-5 8 0 16 8 15c6 -1 7 -9 1 -10',3.6),x)
 const wild=[
  // 若木：葉っぱの耳をした子鹿。頭に、はじめての枝が出ている
  m=>'<g transform="translate(3.500 7) scale(.945)">'+path('#e6b98c','M42 88C34 98 32 112 38 118C46 122 82 122 90 118C96 112 94 98 86 88Z')+path('#fff3dc','M64 96C74 96 78 104 77 118H51C50 104 54 96 64 96Z',0)+oval(43,103,2.6,3.2,milk)+oval(86,103,2.6,3.2,milk)+oval(40,111,2,2.4,milk)+oval(89,111,2,2.4,milk)+
   sway(pair([[ink,10],['#b98a66',3.6]].map(([k,w])=>'<path fill="none" stroke="'+k+'" stroke-width="'+w+'" d="M54 38C52 28 46 22 43 12M49 25C44 25 39 22 37 18"/>').join('')+path('#b8dd8c','M43 13C36 11 34 5 37 1C44 1 48 6 43 13Z',2.8))+
    path('#b8dd8c','M36 56C20 60 4 50 2 34C2 29 7 27 11 30C26 28 38 40 36 56Z')+line('M30 49Q22 39 11 36')+path('#b8dd8c','M92 56C108 60 124 50 126 34C126 29 121 27 117 30C102 28 90 40 92 56Z')+line('M98 49Q106 39 117 36'))+
   path('#eec59a','M64 34C88 33 101 46 100 64C99 82 84 94 64 94C44 94 29 82 28 64C27 46 40 33 64 34Z')+oval(56,42,2.6,3,milk)+oval(70,40,2.6,3,milk)+oval(78,46,2.2,2.6,milk)+oval(48,48,2.2,2.6,milk)+
   path('#fff3dc','M64 68C72 68 76.500 72 76 78C75.500 84 70 86 64 86C58 86 52.500 84 52 78C51.500 72 56 68 64 68Z',0)+feel(m,64,69,18,dots(64,69,18,3.200)+pair(stroke('M40 61.500l7 1.500',2.7)))+(m===1?'':cheek(64,77,25,m?3.600:4.800))+path('#8a5847','M60.500 71.500q3.500 -1.500 7 0q-1 4 -3.500 4.500q-2.500 -.5 -3.500 -4.500Z',0)+(m===2?smile(64,78.500):m===1?wobble(64,80):stroke('M61.500 81.500q2.500 -3.500 5 0',2.4))+
   (m<2?hug(64,106,'#eec59a'):pair(path('#eec59a','M50 108C43 108 40 114 43 119C48 122 56 121 58 117C59 111 56 108 50 108Z',3.4)))+'</g>',
  // 切り株：年輪の甲羅をしょった、のっそりしたカメ
  m=>path('#b9c98d','M112 100C122 100 127 108 122 114C116 118 108 114 106 108Z',3.6)+path('#b9c98d','M92 100C104 98 112 106 110 116C106 122 90 122 87 117C84 110 84 102 92 100Z')+
   path('#c9976f','M38 46C34 62 30 82 28 98C40 110 104 112 118 100C116 84 113 64 112 44Z')+line('M58 60q-3 12 -5 18M84 62v14M102 60q1 12 4 20M94 82q1 8 0 14')+
   turn(-3,75,44,oval(75,43,38,15,'#f6dcae',3.9)+line('M50 42C52 34 98 33 100 43C99 51 62 52 60 44C62 39 86 39 88 44'))+
   sway(path('#a9d583','M94 36C90 20 98 6 114 5C120 5 122 10 119 15C118 28 108 36 94 36Z')+line('M98 29Q104 18 112 13')+path('#c9e79a','M94 36C84 35 77 28 78 17C78 13 83 11 86 14C94 18 97 27 94 36Z')+line('M91 28Q87 22 84 19'))+
   path('#f2a08c','M110 66C118 60 126 64 125 71C124 76 116 78 111 77Z',3)+
   path('#c9d99e','M42 56C62 55 74 68 72 84C70 100 58 106 42 106C24 106 11 100 9 84C8 68 22 55 42 56Z')+line('M36 62q4 -2.500 8 -1.500')+feel(m,38,77,15,half(38,76,15,3.600))+(m===1?'':cheek(38,86,22))+oval(35.500,82,1,1.100,dark)+oval(41,82,1,1.100,dark)+(m===1?wobble(38,89):stroke(m?'M29 88q9 5 18 0':'M27 89q4 -1.500 11 -1t12 -2',2.6))+
   (m<2?hug(42,109,'#c9d99e'):pair(path('#b9c98d','M30 106C20 106 14 112 17 118C22 122 38 122 41 117C42 110 38 106 30 106Z',3.6),42)),
  // 古代：何百年ぶんの紅葉をまとった、大きな毛玉
  m=>pair([[ink,11.5],['#fff0dc',4.8]].map(([c,w])=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" d="M44 36C38 28 29 24 21 10M31 23C24 24 16 22 10 17M36 27C38 20 37 13 40 7"/>').join(''))+
   pair(path('#a87860','M46 110C38 113 38 122 48 122C57 122 60 118 58 111Z'))+
   sway(puff('#f2ab7c',64,70,50,43,13,1.19,.24))+line('M24 60q5 6 11 2M96 42q3 6 10 4M98 92q5 -5 9 -1M27 90q6 -3 8 3M44 36q5 4 9 -1')+
   path('#d6a184','M64 55C82 47 96 60 94 76C92 92 80 99 64 99C48 99 36 92 34 76C32 60 46 47 64 55Z',3.3)+
   path('#f7cf80','M64 53C58 50 54 45 55 39L60 41L64 33L68 41L73 39C74 45 70 50 64 53Z',2.8)+
   path('#f3dcc0','M64 74C72 74 76 78 75.500 83C75 88 70 90 64 90C58 90 53 88 52.500 83C52 78 56 74 64 74Z',0)+feel(m,64,72,16,half(64,71,16,3.700,8))+(m===1?'':cheek(64,81,23))+path(dark,'M60 77q4 -1.500 8 0q-1 4.500 -4 5q-3 -.5 -4 -5Z',0)+(m===1?wobble(64,86):smile(64,84.500))+(m<2?hug(64,107,'#f2ab7c'):''),
  // 千年：藤の花を頭からかぶった影。奥で目だけが光る
  m=>{
   // 藤の房。先へいくほど細くなる
   const fall=(x,y,h,c,w=8)=>{
    const n=4,side=k=>Array.from({length:n},(_,i)=>{const p=k>0?i:n-1-i,a=k>0?p+1:p,r=w*(1-a/(n+.6)),yy=y+h*a/n,m=w*(1-(p+.5)/(n+.6))+3.4;return 'Q'+(x+k*m).toFixed(1)+' '+(y+h*(p+.5)/n).toFixed(1)+' '+(x+k*(a===n?0:r)).toFixed(1)+' '+yy.toFixed(1)}).join('')
    return path(c,'M'+(x+w)+' '+y+side(1)+side(-1)+'Z',3)
   }
   return path('#9a8cb8','M38 58C32 84 26 98 17 109C25 115 32 110 38 114C45 121 55 113 64 117C73 113 83 121 90 114C96 110 103 115 111 109C102 98 96 84 90 58Z')+
    path('#574b78','M64 40C88 40 97 58 95 74C93 90 80 95 64 95C48 95 35 90 33 74C31 58 40 40 64 40Z',3.3)+
    (m===2?asleep(64,77,13,'#e4d6ff'):m===1?scared(64,76,13,'#e9fbff'):glow(pair(oval(51,77,8.500,9,'#bff0ff38')))+peep(pair(oval(51,77,4.200,5.400,'#e9fbff'))))+
    path('#a9cf8f','M42 20C28 24 16 18 12 6C28 2 40 8 42 20Z',3.4)+path('#a9cf8f','M84 16C88 4 102 0 114 6C110 18 98 24 84 16Z',3.4)+line('M19 9Q30 11 38 17M106 8Q97 9 90 14')+
    sway(fall(12,48,44,'#b79ce0')+fall(116,48,44,'#b79ce0')+fall(27,50,36,'#cdb6f0',9)+fall(101,50,36,'#cdb6f0',9)+
     path('#cdb6f0','M10 54C2 30 26 12 64 12C102 12 126 30 118 54C112 60 106 58 101 54C96 59 88 59 83 54C77 58 70 58 64 53C58 58 51 58 45 54C40 59 32 59 27 54C22 58 16 60 10 54Z')+path('#e9dcfb','M24 34q9 -11 24 -13q4 2 0 5q-13 2 -19 10q-5 2 -5 -2Z',0))+
    (m<2?hug(64,105,'#9a8cb8'):'')+glow(star(120,24,6)+star(8,28,5))
  },
  // 世界樹：森をひとつ背負った、年老いたマンモス
  m=>pair(path('#a98d78','M34 98C28 104 26 116 31 120C36 123 50 123 54 119C57 110 54 102 50 98Z')+line('M36 121v-4M43 122v-4',2.3))+
   path('#b99d87','M64 44C98 44 110 66 108 88C106 108 92 114 64 114C36 114 22 108 20 88C18 66 30 44 64 44Z')+
   pair(path('#b99d87','M30 58C12 52 2 64 4 80C6 94 18 98 28 90C34 84 36 70 30 58Z')+path('#e2c3ae','M24 65C14 64 9 71 11 79C13 87 20 88 25 83Z',0))+
   path('#cdb29c','M64 48C86 48 96 60 95 76C94 92 82 100 64 100C46 100 34 92 33 76C32 60 42 48 64 48Z',3.4)+
   sway(puff('#7fbf8c',64,41,46,22,13,1.2,0)+puff('#a5d39a',64,30,44,23,11,1.22,.24)+path('#c4e6b0','M31 29q8 -14 23 -17q5 2 0 6q-12 4 -16 12q-5 3 -7 -1Z',0)+line('M80 19q5 5 11 1M52 40q5 5 11 1')+oval(28,52,5.4,5.8,gold,2.8)+oval(101,49,5.4,5.8,gold,2.8)+oval(74,32,5,5.4,gold,2.8))+
   (m===1?scared(64,78,19):m===2?asleep(64,81,18):dots(64,81,18,2.700))+(m===1?'':pair(path('#f4efe2','M36 75C34 71 38 67 41 69C44 65 50 66 51 70C55 71 55 76 51 76C48 77 46 75 44 76C41 78 37 78 36 75Z',2.7)))+pair(path(milk,'M47 88C41 96 32 101 23 97C22 107 36 112 46 106C52 102 55 96 56 91Z',3.3))+
   (m<2?glow(oval(64,109,21,14,'#ffefad90'))+path('#a9d583','M66 103q-1 -9 -11 -8q0 9 11 8ZM66 103q1 -10 12 -9q-1 10 -12 9Z',2.5)+path('#ffe79a','M66 101c9 -1 14 4 13.500 10c-1 7 -7 9 -13.500 9c-6.500 0 -12.500 -2 -13.500 -9c-.5 -6 4.500 -11 13.500 -10Z',3.2)+
     path('#cdb29c','M54 80C52 92 50 100 44 106C38 114 44 124 56 124C70 125 84 123 86 113C87 106 78 105 77 111C76 116 66 117 59 115C55 113 58 108 62 104C70 97 74 90 74 80',3.6)+line('M55 91q7 3 15 0M52 99q6 4 11 3'):
     path('#cdb29c','M54 80C53 94 52 104 54 112C56 121 74 121 78 113C80 107 72 105 70 109C68 111 67 108 68 104C70 96 74 90 74 80',3.6)+line('M55 91q7 3 15 0M54 101q6 3 13 0'))+
   glow(star(116,12,7)+star(12,18,5))
 ]
 const grove=(t,mood=0)=>wild[t](mood)
 // ヌシごとの花。白いひなぎく／だいだいのガーベラ／赤いもみじ葵／ふじ色のききょう／金の星の花
 const ring=(n,art,a=0)=>Array.from({length:n},(_,i)=>'<g transform="rotate('+(a+i*360/n)+' 30 25)">'+art+'</g>').join('')
 const heads=[
  ring(8,path('#fffaf0','M30 23C25 18 25 8 30 6C35 8 35 18 30 23Z',2.6))+oval(30,25,6.5,6.2,gold,2.6),
  ring(10,path('#f9b98a','M30 22C25.500 16 26 7 30 4.500C34 7 34.500 16 30 22Z',2.6))+ring(8,path('#f79a5e','M30 22C27 18 27.500 13 30 11C32.500 13 33 18 30 22Z',0),20)+oval(30,25,6.5,6.2,'#b97a55',2.6),
  ring(5,path('#ee8a80','M30 25C20 19 18 8 24 5C27 4 29 6 30 8C31 6 33 4 36 5C42 8 40 19 30 25Z',2.8))+oval(30,25,4.5,4.5,'#ffe08a',2.4),
  ring(5,path('#b9a5e6','M30 25C21 20 21 11 30 4C39 11 39 20 30 25Z',2.8))+ring(5,path('none','M30 20V12',1.6))+oval(30,25,3.8,3.8,'#fffaf0',2.4),
  ring(8,path('#ffe79a','M30 24C24 17 26 8 30 3C34 8 36 17 30 24Z',2.6))+ring(8,path('#ffd15e','M30 23C27.500 19 28 15 30 13C32 15 32.500 19 30 23Z',0),22.5)+oval(30,25,5.5,5.5,'#fffaf0',2.6)
 ]
 const flower=t=>'<svg viewBox="0 0 60 72" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+path('none','M30 34C29 46 31 58 30 70',6.6)+'<path stroke="#7fb862" stroke-width="2.600" d="M30 34C29 46 31 58 30 69"/>'+path('#a9d583','M30 64C20 66 11 60 10 49C21 47 30 53 30 64Z',2.8)+path('#a9d583','M30 57C40 58 48 53 50 43C39 41 31 47 30 57Z',2.8)+heads[t]+'</g></svg>'
 // ヌシが手放す種。胸に抱いていたのと、おなじもの
 const seed='<svg viewBox="0 0 32 34" width="100%" height="100%"><g stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+path('#a9d583','M16 14Q15 4 5 5Q6 14 16 14ZM16 14Q17 3 28 4Q27 14 16 14Z',2.5)+path('#ffe79a','M16 13C26 12 31 18 30 24C29 31 23 32.500 16 32.500C9 32.500 3 31 2 24C1 18 6 12 16 13Z',3)+path('#fffbe6','M7 21Q9 17 13 17Q12 21 7 21Z',0)+'</g></svg>'
 // 夕日の色のたてがみを、もこもこにふくらませた獣の王
 function granga(){
  return path('#f6cf86','M96 102C112 104 120 92 115 82',10.5)+'<path fill="none" stroke="#f6cf86" stroke-width="4.500" d="M96 102C112 104 120 92 115 82"/>'+puff('#f0a565',114,76,9,9,6,1.3)+
   path('#f8d692','M40 84C32 98 32 110 38 116C48 121 78 121 88 116C94 110 94 98 86 84Z')+
   sway(puff('#f0a565',62,55,48,43,13,1.19,.24)+puff('#f7c57c',62,57,37,33,11,1.16,.1,0))+
   pair(path('#f8d692','M36 40C28 34 30 24 39 24C46 25 50 30 50 36Z',3.4),62)+
   path('#ffe7ae','M62 35C82 34 93 46 92 61C91 76 79 84 62 84C45 84 33 76 32 61C31 46 42 34 62 35Z',3.4)+
   half(59,57,15,3.900,9)+cheek(59,67,23,3.600)+path(milk,'M59 62C67 62 72 66 71.500 71.500C71 77 66 79 59 79C52 79 47 77 46.500 71.500C46 66 51 62 59 62Z',0)+
   path(dark,'M55 64.500q4 -1.500 8 0q-1 4.500 -4 5q-3 -.5 -4 -5Z',0)+path('#fff','M63.500 74l2.300 4.600l2 -5.400Z',1.700)+stroke('M51 72.500q4 3.500 8 0q5 3.500 10 -1.500',2.5)+
   pair(path('#ffe7ae','M42 104C36 108 36 120 46 121C56 121 58 114 55 106Z')+line('M44 120v-4M49 120v-4',2.2),62)+
   crown(66,22,8)+glow(star(18,20,7))+glow(star(108,34,5))
 }
 return Object.assign((id,tier=1,elite=0,mood=0)=>{
  const art=id===0?turnip(elite):id===1?shroom(elite):id===3||tier===5?granga():grove(tier,mood)
  return '<svg class="creature" viewBox="0 0 128 128" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+art+'</g></svg>'
 },{flower,seed})
})()
if(typeof module!=='undefined')module.exports=foe
