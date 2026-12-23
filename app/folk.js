'use strict'
// 町の住人。草がもどるほど帰ってくる。道といっしょに流れるので、歩いているとすれちがう。
const folk=(()=>{
 const beast=typeof foe==='undefined'?require('./foes'):foe
 const ink='#43281c'
 const eyes=(y,d=9)=>'<g fill="'+ink+'" stroke="none"><circle cx="'+(50-d)+'" cy="'+y+'" r="3.6"/><circle cx="'+(50+d)+'" cy="'+y+'" r="3.6"/></g>'
 const blush=(y,d=17)=>'<g fill="#f59a86" opacity=".75" stroke="none"><ellipse cx="'+(50-d)+'" cy="'+y+'" rx="5" ry="3"/><ellipse cx="'+(50+d)+'" cy="'+y+'" rx="5" ry="3"/></g>'
 const feet=c=>'<path fill="'+c+'" d="M34 97Q34 89 42 90T48 97ZM52 97Q52 89 60 90T66 97Z"/>'
 // ３匹と同じ体つき（ふっくらした頭、小さな手足）で描く。120の枠に描いて、板の大きさに合わせて縮める
 const P=(fill,d,w)=>'<path fill="'+fill+'"'+(w===0?' stroke="none"':w?' stroke-width="'+(w*.85).toFixed(2)+'"':'')+' d="'+d+'"/>'
 const O=(x,y,rx,ry,fill,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"'+(w?' stroke-width="'+(w*.85).toFixed(2)+'"':' stroke="none"')+'/>'
 const both=art=>art+'<g transform="translate(120 0) scale(-1 1)">'+art+'</g>'
 // もこもこ・とげとげの輪郭。n 個のふくらみを、だ円にそって並べる
 const ruff=(fill,cx,cy,rx,ry,n,out,turn=0)=>{
  const at=(i,k)=>{const a=(i/n)*Math.PI*2+turn;return (cx+Math.cos(a)*rx*k).toFixed(1)+' '+(cy+Math.sin(a)*ry*k).toFixed(1)}
  return P(fill,'M'+at(0,1)+Array.from({length:n},(_,i)=>'Q'+at(i+.5,out)+' '+at(i+1,1)).join('')+'Z')
 }
 const quills=(fill,cx,cy,rx,ry,n,out,turn=0)=>{
  const at=(i,k)=>{const a=(i/n)*Math.PI*2+turn;return (cx+Math.cos(a)*rx*k).toFixed(1)+' '+(cy+Math.sin(a)*ry*k).toFixed(1)}
  return P(fill,'M'+at(0,1)+Array.from({length:n},(_,i)=>'Q'+at(i+.22,1.02)+' '+at(i+.5,out)+'Q'+at(i+.78,1.02)+' '+at(i+1,1)).join('')+'Z')
 }
 // 胸もとの、昔の草原の花
 const ring=(n,c,x,y)=>Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n-Math.PI/2;return O((x+Math.cos(a)*5).toFixed(1),(y+Math.sin(a)*5).toFixed(1),3.8,3.8,c,2)}).join('')
 const both2=art=>art+'<g transform="translate(100 0) scale(-1 1)">'+art+'</g>'
 // 顔は3匹とおなじ作り：つやのない小さな目、鼻と口は近く、頬はあわい桃色。表情はひとりずつ変える
 const dark='#4d2f26'
 const L=(d,w=2.4)=>'<path fill="none" stroke="'+dark+'" stroke-width="'+w+'" d="'+d+'"/>'
 const look=(y,d=14)=>both(O(60-d,y,2.9,3.6,dark))
 const cheek=(y,d=25,c='#f9b697')=>both(O(60-d,y,4.6,3.4,c+'c0'))
 const muzzle=(y,nose=dark)=>O(60,y,2.9,2.1,nose)+L('M55.500 '+(y+4)+'Q57.500 '+(y+7)+' 60 '+(y+4)+'Q62.500 '+(y+7)+' 64.500 '+(y+4),2.2)
 const faces=[
  // 焼きたてが自慢。口をあけて笑う
  look(57,15)+both(L('M42 48Q45 45.500 48 47'))+O(60,62,3.1,2.2,dark)+P('#d9776c','M55 66C58 67 62 67 65 66C65 72 55 72 55 66Z',2),
  // 沖を見る、きりっとした目
  look(51,15)+both(L('M40 44.500Q44 42.500 49 43.500',2.6)),
  // 編み目を見ている、ふせた目
  both(L('M41 56Q46 61 51 57.500M42 58.500L39.500 60.500'))+O(60,63,2.8,2.1,'#e8958a')+L('M57.500 68Q60 70 62.500 68',2.2),
  // ほそい目で、にやり
  both(L('M38 58Q45 53 51 58.500',2.8))+O(60,63,3.4,2.4,dark)+L('M55 68.500Q62 72 68 66',2.4),
  // ずれた半月めがねの上から、にこにこ
  both(L('M40 57Q46 50.500 52 56.500M39 47.500Q43 44.500 47 46')+P('#ffffffb8','M39.500 62H54C54.500 71 39 71 39.500 62Z',2.2)+L('M39.500 62L31 58',2))+L('M54 63Q60 60.500 66 63',2)+O(60,68,2.9,2.1,'#dd9488')+L('M55.500 72Q57.500 75 60 72.500Q62.500 75 64.500 72',2.2)
 ]
 const toes=c=>both(P(c,'M43 103C37 108 38 115 46 115C53 115 56 110 54 104Z'))
 const paws=(c,x=34,y=94)=>both(P(c,'M42 84C31 82 '+(x-8)+' 92 '+(x-3)+' '+(y+4)+'C'+(x+2)+' '+(y+8)+' 43 98 45 91'))
 const trunk=c=>P(c,'M40 78C33 90 33 104 41 108C50 111 70 111 79 108C87 104 87 90 80 78Z')
 const round='M60 20C88 19 105 34 104 55C103 76 86 85 60 85C34 85 17 76 16 55C15 34 32 19 60 20Z'
 // 粉ひきのハリネズミ／灯台守のカモメ／編み物のウサギ／提灯屋のキツネ／昔の草原を知る、ひつじのおばあちゃん
 const figures=[
  kid=>quills('#a97e60',60,53,49,41,17,1.17,.1)+quills('#a97e60',60,84,33,20,12,1.2,0)+toes('#f2c9a0')+trunk('#fbe7c9')+
   P('#fbe7c9','M60 31L68 37 77 33 82 41C92 45 97 52 95 61C92 77 79 84 60 84C41 84 28 77 25 61C23 52 28 45 38 41L43 33 52 37Z')+
   (kid?'':P('#fff','M41 86C50 90 70 90 79 86L82 105C70 109 50 109 38 105Z',3))+
   (kid?look(58)+muzzle(63):faces[0])+cheek(65)+
   (kid?paws('#fbe7c9'):P('#eeb061','M41 95C40 86 50 83 60 83C70 83 80 86 79 95C78 102 70 102 60 102C50 102 42 102 41 95Z')+P('none','M55 88L52 95M67 88L64 95',2.4)+both(P('#fbe7c9','M36 88C29 89 29 98 36 99C42 100 46 96 44 91C42 88 39 87 36 88Z')))+
   (kid?'':P('#fff','M39 36C24 34 25 16 39 17C41 4 57 1 62 7C71 0 84 7 82 17C96 17 96 34 81 36L80 42C68 46 52 46 40 42Z')),
  kid=>both(P('#f3b266','M46 104C46 110 40 112 38 115H54C55 111 55 108 54 104Z'))+
   P('#fff','M60 16C88 15 101 31 99 52C98 62 103 76 100 90C97 106 80 110 60 110C40 110 23 106 20 90C17 76 22 62 21 52C19 31 32 15 60 16Z')+
   both(P('#c3d2e0','M22 64C10 70 4 86 10 99C15 102 18 97 21 98C26 98 27 93 30 91C35 84 36 74 33 67Z'))+
   (kid?'':P('#6a8fbd','M25 76C45 86 75 86 95 76L97 85C76 95 44 95 23 85Z')+P('#6a8fbd','M57 88L50 104 60 99 70 104 63 88Z')+P('#5b84b8','M54 85C58 81 63 81 66 85C66 92 54 92 54 85Z'))+
   (kid?look(51):faces[1])+cheek(60,24)+P('#f7bd68','M49 57C53 51 67 51 71 57C69 65 64 68 60 68C56 68 51 65 49 57Z')+P('none','M50 58Q60 62 70 58',2.6)+
   (kid?P('none','M54 16Q50 8 56 5M61 15Q62 8 67 8',3):P('#fff','M28 27C23 8 42 1 60 1C78 1 97 8 92 27Z')+P('#6a8fbd','M27 24C45 17 75 17 93 24L93 33C75 26 45 26 27 33Z')+P('#ffd05d','M60 12L63 17 60 22 57 17Z',2.4)),
  kid=>both(P('#fdf5ee','M42 32C28 18 28 4 37 3C49 3 55 16 55 28Z')+P('#f8bdb2','M42 24C35 16 35 9 39 9C45 11 48 18 48 24Z',0))+toes('#fdf5ee')+trunk('#fdf5ee')+
   (kid?'':P('#9dbfe2','M38 80C50 86 70 86 82 80C92 86 92 97 86 101C72 93 48 93 34 101C28 97 28 86 38 80Z'))+
   P('#fdf5ee',round)+(kid?look(57)+muzzle(63,'#e8958a'):faces[2])+cheek(66,25)+
   (kid?paws('#fdf5ee'):P('none','M41 76L62 104M79 76L58 104',6.4)+'<path fill="none" stroke="#f0c27a" stroke-width="2.6" d="M41 76L62 104M79 76L58 104"/>'+both(O(40.5,75.5,3.2,3.2,'#ff8f7a',2.6))+
    O(60,99,14,12.5,'#f2968f',3.6)+P('none','M48 96Q60 88 72 97M52 108Q57 96 69 91',2.2)+both(P('#fdf5ee','M42 92C35 92 34 101 41 103C47 104 51 100 49 95C47 92 45 91 42 92Z'))),
  kid=>P('#f4b07a','M78 101C98 108 114 95 114 79C114 67 107 60 101 60C98 70 88 73 83 83Z')+P('#fffaf0','M114 79C114 67 107 60 101 60C99 67 95 70 91 74C98 73 101 80 106 79C107 85 109 88 110 91C113 88 114 84 114 79Z')+
   both(P('#f4b07a','M26 42C18 22 19 7 25 5C35 5 48 15 54 25Z')+P('#8a5c46','M28 26C26 18 26 13 28 12C33 13 39 18 42 22Z',0))+toes('#8a5c46')+trunk(kid?'#f4b07a':'#6d93c4')+
   P('#f4b07a','M60 21C87 20 103 35 103 54C103 61 109 63 109 68C101 80 84 86 60 86C36 86 19 80 11 68C11 63 17 61 17 54C17 35 33 20 60 21Z')+
   P('#fffaf0','M14 68C24 58 38 58 47 62C51 55 55 50 60 50C65 50 69 55 73 62C82 58 96 58 106 68C98 78 82 84 60 84C38 84 22 78 14 68Z',0)+
   (kid?look(57,16)+muzzle(63):faces[3])+cheek(68,27)+
   (kid?paws('#f4b07a'):P('#fffaf0','M51 86L60 100 69 86Z',3)+both(P('#fff',"M37 101C49 105 53 106 57 106L57 109C48 110 42 109 39 107Z",0))+
    both(P('#6d93c4','M42 86C31 84 23 93 27 99C32 105 42 100 45 93Z')+O(28,99,4.6,4.4,'#f4b07a',3.2))+P('none','M28 99V91M22 91H34',3)+
    P('#f5806a','M12 109C12 101 16 99 21 99C26 99 30 101 30 109C30 116 26 118 21 118C16 118 12 116 12 109Z')+P('#ffe48a','M17 104H25V113H17Z',0)),
  // もことおなじ、全身もこもこのひつじ。年をとって、綿雲みたいにふくらんだ毛をおだんごにしている
  kid=>{
   const wool=kid?'#fffaf0':'#ebe6f1'
   return (kid?'':'<path fill="none" stroke-width="7.600" d="M103 113C102 104 103 95 102 84"/><path fill="none" stroke="#d3a274" stroke-width="3" d="M103 113C102 104 103 95 102 84"/>'+P('#a9d583','M102 85C102 76 107 71 117 73C117 82 111 87 102 85Z',2.6)+ruff(wool,60,17,14,9.5,7,1.26,.25))+
    toes(kid?'#fffaf0':'#d8cfdf')+ruff(wool,60,95,27,14,9,1.2,.2)+
    (kid?'':P('#b9a3da','M31 80C24 88 23 96 28 101C38 98 50 103 60 111C70 103 82 98 92 101C97 96 96 88 89 80Z')+'<path fill="none" stroke="#e4d8f3" stroke-width="2.600" d="M31 95C42 93 52 97 60 104C68 97 78 93 89 95"/>')+
    P(wool,'M60 23C68 19 77 21 81 28C90 27 98 34 97 43C105 49 105 60 97 65C96 75 87 82 78 79C73 87 65 88 60 84C55 88 47 87 42 79C33 82 24 75 23 65C15 60 15 49 23 43C22 34 30 27 39 28C43 21 52 19 60 23Z')+
    both(P('#efcdb8','M27 47C16 47 5 58 6 71C7 79 15 81 20 75C25 69 28 62 31 56Z'))+
    (kid?look(57)+muzzle(63,'#dd9488'):P('none','M51 32C53 36 59 36 60 32C62 36 68 36 69 31',2.2)+faces[4])+cheek(kid?65:71,27)+
    (kid?paws('#fffaf0'):ring(5,'#fffaf0',60,91)+O(60,91,2.6,2.6,'#ffd37a'))
  }
 ]
 const people=figures.map(f=>kid=>'<g transform="translate(-1 -.5) scale(.85)" stroke-width="'+(kid?3.4:2.7)+'">'+f(kid)+'</g>')
 // 先にもどってくる、小さな生きもの：かたつむり／カニ／シマエナガ／カエル／青い鳥
 const dots=(x1,x2,y)=>[x1,x2].map(x=>O(x,y,3.9,4.7,ink)+O(x+1.2,y-1.7,1.4,1.6,'#fff')).join('')
 const rosy=(x1,x2,y)=>O(x1,y,5.6,3.6,'#f58f80b0')+O(x2,y,5.6,3.6,'#f58f80b0')
 const small=[
  P('#fbe3b4','M6 94C10 82 24 82 38 82H66C74 80 74 70 75 60C76 48 98 48 98 62C98 80 90 95 74 95H10C7 95 6 95 6 94Z')+P('none','M80 52L77 40M92 53L97 42')+O(76.5,38,3.4,3.4,'#fbe3b4',3)+O(98,40,3.4,3.4,'#fbe3b4',3)+
   P('#e39a68','M42 26C64 25 74 42 72 60C71 80 58 88 42 88C24 88 11 78 11 58C11 40 23 26 42 26Z')+P('none','M42 60C42 52 53 52 54 61C54 72 38 75 31 66C22 52 34 39 47 40C58 41 63 50 63 58')+dots(82,92,63)+O(80,71,4,2.6,'#f58f80b0'),
  P('none','M26 78L12 90M36 86L28 97M74 78L88 90M64 86L72 97')+both2(P('#f58a68','M24 58C16 54 13 48 14 42C2 40 1 24 11 17C13 23 16 26 20 27C22 21 26 18 31 18C36 30 30 40 22 43C22 48 25 51 29 53Z'))+
   P('#f58a68','M50 42C74 41 86 54 85 68C84 84 70 90 50 90C30 90 16 84 15 68C14 54 26 41 50 42Z')+dots(38,62,62)+rosy(28,72,71)+P('none','M44 71Q50 78 56 71',3),
  P('#4a423e','M72 76C84 82 94 86 99 92C94 98 84 96 66 88Z')+P('#fff','M46 24C70 23 82 42 81 60C80 82 66 92 46 92C26 92 11 82 10 60C9 42 22 25 46 24Z')+P('#a08d84','M66 50C82 56 86 76 76 86C66 82 60 72 60 58Z')+dots(26,48,55)+rosy(23,53,64)+P('#4a423e','M33 60H41L37 65Z',2.4),
  both2(P('#8fce66','M26 84C10 80 6 94 16 96H34Z')+P('#8fce66','M28 26C40 26 44 36 42 46H18C12 38 18 26 28 26Z'))+P('#8fce66','M50 40C76 40 88 54 87 70C86 88 72 95 50 95C28 95 14 88 13 70C12 54 24 40 50 40Z')+P('#e9f6c8','M50 74C64 74 70 82 68 94C58 95.500 42 95.500 32 94C30 82 36 74 50 74Z',0)+both2(O(29,37,7.4,7.4,'#fff')+O(30,38,4.2,5,ink)+O(31.500,36,1.500,1.800,'#fff'))+rosy(24,76,66)+P('none','M36 62Q50 73 64 62',3.4),
  P('#4f8fd6','M70 72C82 72 92 76 98 82C94 90 82 94 62 90Z')+P('#7dbcf2','M46 24C70 23 81 42 80 60C79 82 66 92 46 92C26 92 12 82 12 60C11 42 22 25 46 24Z')+P('#fffdf4','M15 68C24 58 44 58 54 70C54 84 48 90.500 44 90.500C28 90 18 82 15 68Z',0)+P('#4f8fd6','M60 52C80 52 84 74 72 84C62 80 56 68 60 52Z')+dots(24,46,50)+rosy(22,50,60)+P('#f6b14c','M30 54H40L35 61Z',2.6)
 ]
 const wings=['#ffb0a4','#8fd0f2','#dfe8ff','#ffd05d','#c9a4ee']
 // ひとりずつ別の板に描いておき、動かすときに描き直さない（ずっと出ているアプリなので、軽さが大事）
 const board=(key,x,y,w,h,box,art,cls)=>'<folk-one data-key="'+key+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px"><b class="'+cls+'"><svg viewBox="'+box+'">'+art+'</svg></b></folk-one>'
 const put=(key,x,y,size,art,cls='')=>board(key,x-size/2,y-size,size,size,'-3 0 106 100','<g stroke="'+ink+'" stroke-width="'+(size<30?6:4.6)+'" stroke-linejoin="round" stroke-linecap="round">'+art+'</g>',cls)
 const fly=(key,x,y,c)=>board(key,x-10,y-10,20,20,'-10 -10 20 20','<path fill="'+c+'" stroke="'+ink+'" stroke-width="1.1" stroke-linejoin="round" d="M0 0Q-3 -9 -8 -8Q-10 -2 -5 0Q-8 3 -5 6Q-1 6 0 1Q1 6 5 6Q8 3 5 0Q10 -2 8 -8Q3 -9 0 0Z"/><path stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round" d="M0 -3V4"/>','fly')
 // お祭りのかざり。夜市は提灯、ほかは三角の旗。300pxでつながる
 function party(town){
  const poles=[-22,78,178,278],hue=['#ff8f7a','#ffd05d','#7fc6f0','#a7dc7a','#fff']
  let out=''
  for(const x of poles){
   const n=6
   out+='<path fill="none" stroke="'+ink+'" stroke-width="1.4" d="M'+x+' 68Q'+(x+50)+' 88 '+(x+100)+' 68"/>'
   for(let i=0;i<n;i++){
    const t=(i+.7)/(n+.4),px=x+t*100,py=68+40*t*(1-t)
    out+=town===3?'<ellipse cx="'+px+'" cy="'+(py+6)+'" rx="4" ry="5" fill="#ff6a4a" stroke="'+ink+'" stroke-width="1.2"/><path stroke="#ffe27a" stroke-width="1.6" d="M'+(px-1.5)+' '+(py+6)+'h3"/>':'<path fill="'+hue[i%5]+'" stroke="'+ink+'" stroke-width="1.1" stroke-linejoin="round" d="M'+(px-4)+' '+py+'h8l-4 9Z"/>'
   }
  }
  return '<svg data-key="party" viewBox="0 0 300 160" preserveAspectRatio="none">'+poles.map(x=>'<path stroke="'+ink+'" stroke-width="4.6" stroke-linecap="round" d="M'+x+' 67V110"/><path stroke="#b98254" stroke-width="2.2" stroke-linecap="round" d="M'+x+' 67V110"/>').join('')+out+'</svg>'
 }
 // だれがいるか。n は、この町で返した回数（0〜3）
 function crowd(town,n,rooted,lap){
  const top=town===4,list=[]
  if(n>=3)list.push('party')
  if(n>=1)list.push('small','fly1','fly2')
  if(n>=2||top)list.push('main')
  else if(rooted)list.push(n?'main':'alone')
  if(n>=3||top&&n>=2)list.push('kid')
  // 道がつながると、前の町の住人が歩いて遊びにくる
  if(n>=3&&(town>0||lap))list.push('guest')
  return list
 }
 const draw={
  party,
  guest:t=>put('guest',150,115,41,people[(t+4)%5](false),'nod late'),
  main:t=>put('main',207,115,43,people[t](false),'nod'),
  alone:t=>put('alone',207,115,43,people[t](false)),
  kid:t=>put('kid',242,117,28,people[t](true),'hop'),
  small:t=>put('small',285,118,19,small[t]),
  fly1:t=>fly('fly1',176,86,wings[t]),
  fly2:t=>fly('fly2',64,82,wings[(t+3)%5])
 }
 // 眠ったヌシと、手放した種から咲いた花。ひと晩で消えたりせず、この町にずっと残る
 function garden(blooms){
  if(!blooms)return ''
  const top=blooms.reduce((m,n,t)=>n?t:m,-1),spot=[52,66,128,262,180]
  if(top<0)return ''
  const one=(t,x,y,size)=>board('bloom'+t,x-size*.42,y-size,size*.84,size,'0 0 60 72',beast.flower(t).replace(/^<svg[^>]*>|<\/svg>$/g,''),'')
  return blooms.map((n,t)=>!n?'':(n>=3?one(t,spot[t]-9,107,19)+one(t,spot[t]+9,108,17):n===2?one(t,spot[t]+9,107,18):'')+one(t,spot[t],111,25)).join('')+
   board('sleeper',74,71,42,42,'0 0 128 128',beast(2,top,0,2).replace(/^<svg[^>]*>|<\/svg>$/g,''),'doze')+one(top,96,79,20)
 }
 // 町のはずれに、むかしからある石。だれが置いたのかは、だれも知らない
 const stone=(gift,crown)=>'<svg viewBox="0 0 100 100" width="100%" height="100%"><g stroke="'+ink+'" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"><path fill="#a9a08f" d="M14 97Q12 84 28 83H74Q90 84 88 97Z"/><path fill="#d3ccbb" d="M27 6L27 78 43 64 54 88 69 81 58 58 80 57Z"/><path fill="#b9b09e" stroke="none" d="M30 60L30 71 42 60 55 84 59 82 46 53Z"/><path fill="#8dbb62" d="M27 78Q20 76 21 68Q27 66 33 72ZM17 88Q26 80 36 86Q30 92 20 92Z"/>'+(gift?'<path fill="none" d="M84 97L94 70"/><circle cx="87" cy="88" r="6" fill="#ffb0b8"/><circle cx="90" cy="79" r="6" fill="#fffdf2"/><circle cx="93" cy="70" r="6" fill="#a7dc7a"/>':'')+(crown?'<g stroke-width="3"><path fill="none" stroke="#6fb84c" stroke-width="7" d="M24 36Q42 48 62 42"/>'+[[26,37,'#fffdf4'],[37,42,'#ff9f3f'],[49,44,'#ee4f58'],[60,42,'#9d7bea']].map(([x,y,c])=>'<circle cx="'+x+'" cy="'+y+'" r="5.5" fill="'+c+'"/>').join('')+'</g>':'')+'</g></svg>'
 const shrine=stage=>stage<2?'':board('stone',2,72,40,40,'0 0 100 100',stone(stage>=4,stage===5).replace(/^<svg[^>]*>|<\/svg>$/g,''),'')
 const portrait=t=>'<svg viewBox="-3 0 106 100" width="100%" height="100%"><g stroke="'+ink+'" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">'+people[t](false)+'</g></svg>'
 const scene=(town,n,rooted,lap,blooms,stage=0)=>shrine(stage)+garden(blooms)+crowd(town,n,rooted,lap).map(k=>draw[k](town)).join('')
 let host,shown='',before=[]
 function show(s,arrive){
  if(!host){host=document.createElement('div');host.className='folk';document.getElementById('vista').querySelector('.flowers').before(host)}
  const town=stickers.page(s),n=s.packed?3:(s.dun||0)%debt.tripAt,rooted=s.town<s.far,lap=s.town>5,blooms=s.blooms?.[town],stage=ton.stage(s)
  const key=[town,n,rooted,lap,stage,blooms].join()
  // ATの間は見えないので、おわってから咲かせる
  if(key===shown||s.at&&shown.startsWith(town+','))return
  shown=key
  const list=crowd(town,n,rooted,lap),art=scene(town,n,rooted,lap,blooms,stage)
  host.innerHTML=('<section>'+art+'</section>').repeat(2)
  // 帰ってきたところが見えるように、広場を画面の右側へもってくる
  if(arrive&&!s.quiet)host.getAnimations().forEach(x=>x.currentTime=0)
  if(arrive&&!s.quiet)list.filter(k=>!before.includes(k)).forEach((k,i)=>host.querySelectorAll('[data-key="'+k+'"]').forEach(g=>g.animate(
   k==='party'?[{opacity:0,translate:'0 -14px'},{opacity:1,translate:'0 0'}]:[{opacity:0,translate:'0 26px',scale:'.7'},{opacity:1,translate:'0 -14px',scale:'1.05',offset:.55},{opacity:1,translate:'0 0',scale:'1'}],
   {duration:560,delay:650+i*190,fill:'backwards',easing:'ease-out'})))
  before=list
 }
 // そろったときは、みんなで跳ねる
 function cheer(){
  host?.querySelectorAll('[data-key="main"],[data-key="kid"],[data-key="guest"]').forEach((g,i)=>g.animate([{translate:'0 0'},{translate:'0 -13px'},{translate:'0 0'}],{duration:300,iterations:3,delay:i%3*90,easing:'ease-out'}))
 }
 return {show,cheer,crowd,scene,stone,portrait}
})()
if(typeof module!=='undefined')module.exports=folk
