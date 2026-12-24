'use strict'
// 花畑の花20種。茎と葉はそろえて、花の形で見分ける
const flowerArt=(()=>{
 const p=(c,d,w=2.4,more='')=>'<path fill="'+c+'" stroke-width="'+w+'" d="'+d+'"'+(w?'':' stroke="none"')+more+'/>'
 const o=(c,x,y,r,w=2.4,ry=r)=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+ry+'" stroke-width="'+w+'"'+(w?'':' stroke="none"')+'/>'
 const turn=(a,art,x=30,y=25)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+art+'</g>'
 const ring=(n,art,a=0)=>Array.from({length:n},(_,i)=>turn(a+i*360/n,art)).join('')
 const petal=(c,len,half,w=2.4)=>p(c,'M30 25C'+(30-half)+' '+(25-len*.35)+' '+(30-half)+' '+(25-len)+' 30 '+(25-len)+'C'+(30+half)+' '+(25-len)+' '+(30+half)+' '+(25-len*.35)+' 30 25Z',w)
 const heart=(c,len,half,w=2.4)=>p(c,'M30 25C'+(30-half*.6)+' '+(25-len*.4)+' '+(30-half*1.3)+' '+(25-len)+' '+(30-half*.45)+' '+(25-len)+'Q30 '+(25-len)+' 30 '+(25-len*.8)+'Q30 '+(25-len)+' '+(30+half*.45)+' '+(25-len)+'C'+(30+half*1.3)+' '+(25-len)+' '+(30+half*.6)+' '+(25-len*.4)+' 30 25Z',w)
 const star=(x,y,r,c='#fff')=>p(c,'M'+x+' '+(y-r)+'q.6 '+r+' '+r+' '+r+'q-'+r+' .6 -'+r+' '+r+'q-.6 -'+r+' -'+r+' -'+r+'q'+r+' -.6 '+r+' -'+r,0)
 const leaf='#a9d583',green='#7fb862'
 const stem=(d='M30 30C29 44 31 58 30 70')=>p('none',d,6)+'<path fill="none" stroke="'+green+'" stroke-width="2.400" d="'+d+'"/>'
 const leaves=p(leaf,'M30 65C20 67 12 61 11 51C21 49 30 55 30 65Z')+p(leaf,'M30 59C40 60 47 55 49 46C39 44 31 49 30 59Z')
 const clover=[-1,1].map(k=>turn(k*42,o(leaf,30,49,5.5)+o(leaf,25.5,55,5.5)+o(leaf,34.500,55,5.5),30,68)).join('')
 const trumpet=(c,edge)=>p(c,'M30 6C36 5 42 9 45 14C51 18 51 27 48 32C46 40 38 44 30 44C22 44 14 40 12 32C9 27 9 18 15 14C18 9 24 5 30 6Z')+ring(5,p(edge,'M30 25L27.500 10Q30 8 32.500 10Z',0))+o('#fff8d8',30,25,4,0)
 const bell=(x,y,c='#fffdf6')=>p(c,'M'+x+' '+y+'c-7 0 -8 7 -8 11q2.700 2.500 4 0q2 2.500 4 2.500t4 -2.500q1.300 2.500 4 0c0 -4 -1 -11 -8 -11Z',2.2)
 const plain=head=>stem()+leaves+head
 const art=[
  plain(ring(14,petal('#ffd447',18,3.4,2))+ring(9,petal('#ffe680',11,3,0),12)+o('#ffc02e',30,25,4,0)),
  stem()+clover+ring(12,petal('#fffdf8',15,3.6,2))+ring(8,petal('#ffe3ea',10,3.2,1.6),15)+o('#fff6f0',30,25,4,0),
  stem('M22 70C20 44 22 18 42 11')+p(leaf,'M22 70C8 60 6 40 14 26C24 38 26 56 22 70Z')+p(leaf,'M22 70C32 62 38 50 36 40C26 46 21 58 22 70Z')+bell(26,20)+bell(35,14)+bell(45,11),
  plain(ring(6,petal('#b5efe6',20,8))+ring(6,petal('#e4fff8',11,4,0),30)+o('#fff3a6',30,25,4.5)+o('#fff',19,16,2.4,0)+o('#fff',43,30,2,0)+star(46,8,6)+star(12,33,5)),
  plain(trumpet('#ffb3cd','#fff')),
  plain(ring(13,petal('#ffcf3a',21,4.4,2.2))+o('#8d5a3a',30,25,9)+o('#b0784d',30,25,5,0)),
  plain(ring(5,heart('#ff6f72',22,12))+ring(5,petal('#d9414f',9,3,0))+p('none','M30 25Q36 17 43 14',5)+'<path fill="none" stroke="#ffe08a" stroke-width="2.400" d="M30 25Q36 17 43 14"/>'+o('#ffd447',43,14,2.800,1.6)),
  plain(ring(8,petal('#ffdbe6',20,6.4))+ring(8,petal('#fff5f8',12,4,0),22)+o('#fffdf8',30,25,6)+o('#fff',28,23,1.8,0)+star(47,9,6)+star(11,36,5)),
  stem('M30 70C28 46 26 20 36 14C42 11 45 15 45 19')+leaves+p('#fffdfb','M45 18C34 20 32 34 36 40C41 38 44 30 45 18ZM45 18C56 20 58 34 54 40C49 38 46 30 45 18Z')+p('#fffdfb','M45 18C39 26 40 38 45 43C50 38 51 26 45 18Z')+p('#a9d583','M41.500 34Q45 39 48.500 34Q48 41 45 42Q42 41 41.500 34Z',0),
  plain(turn(-38,heart('#8e6fd0',19,11))+turn(38,heart('#8e6fd0',19,11))+turn(-105,heart('#b79aea',18,11))+turn(105,heart('#b79aea',18,11))+turn(180,heart('#ffd75e',19,13))+p('#4f3b86','M30 27L24 34M30 27V37M30 27L36 34',1.8)+o('#fff3b8',30,25,3,0)),
  plain(ring(5,petal('#ffe9e6',21,12.5))+ring(5,petal('#f3b5bd',10,4,0))+ring(10,o('#ffe27a',30,17.500,1.6,0))+o('#b9dc8a',30,25,4)),
  plain(ring(6,p('#bfe6ff','M30 25L26 14L30 3L34 14Z')+p('none','M30 14L24.500 9M30 14L35.500 9',1.8))+ring(6,petal('#eefaff',9,3,0),30)+o('#fff',30,25,4)+star(48,8,6)+star(11,14,4.5)),
  plain(trumpet('#6a7fe0','#eef0ff')),
  stem('M30 70C29 50 26 22 36 13C42 9 47 11 46 15')+leaves+p('#ff8a47','M46 14C38 18 33 28 36 36C39 42 43 42 46 46C49 42 53 42 56 36C59 28 54 18 46 14Z')+p('none','M46 15C42 24 42 34 46 44M46 15C50 24 50 34 46 44',1.7),
  plain(ring(12,petal('#e85d9c',21,4.6,2.2))+ring(10,petal('#f58abb',15,4.200,1.6),15)+ring(7,petal('#ffc0dc',9,3.600,1.4))+o('#ffe3ef',30,25,2.6,0)),
  stem()+leaves+['#ff6f8d','#ffd447','#6fc8f5','#b48cf0'].map((c,i)=>ring(3,'<path fill="none" stroke="'+c+'" stroke-width="2.600" d="M30 20V9"/>'+o(c,30,5,2.700,1.4),i*30)).join('')+ring(6,o('#fff6c9',30,15,1.4,0),15)+o('#fffbe0',30,25,4.6),
  stem()+leaves+ring(14,'<path fill="none" stroke="#b9a99a" stroke-width="1.300" d="M30 25V11"/>'+o('#fff',30,8,3.200,1.4))+ring(9,o('#fff',30,16,2.200,0),10)+o('#d9b98a',30,25,3,1.6),
  plain(ring(8,heart('#ff9cc4',20,7.5))+ring(8,petal('#ffd3e4',9,2.600,0))+o('#ffd447',30,25,5)),
  plain(p('#ffe05c','M30 3C33 3 35 14 38 16C41 18 52 17 53 20C54 23 45 29 44 32C43 36 47 45 44 47C41 49 33 42 30 42C27 42 19 49 16 47C13 45 17 36 16 32C15 29 6 23 7 20C8 17 19 18 22 16C25 14 27 3 30 3Z')+o('#4d2f26',25.500,26,1.700,0,2.2)+o('#4d2f26',34.500,26,1.700,0,2.2)+p('none','M27.500 31Q30 33.500 32.500 31',1.7)+o('#ff9f8a',21.500,30.500,2.200,0)+o('#ff9f8a',38.500,30.500,2.200,0)),
  stem()+leaves+p('#8fd3f7','M30 42C14 42 11 26 16 9Q24 12 26 20Z')+p('#c79bf2','M30 42C46 42 49 26 44 9Q36 12 34 20Z')+p('#ff9db8','M30 43C17 40 19 18 30 6C41 18 43 40 30 43Z')+p('#ffe27a','M30 43C22 38 23 24 30 15C37 24 38 38 30 43Z',0)+star(48,6,6)+star(12,5,4.5)
 ]
 const wrap=body=>'<g fill="none" stroke="#43281c" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>'
 const svg=id=>'<svg viewBox="0 0 60 72" width="100%" height="100%" aria-hidden="true">'+wrap(art[id])+'</svg>'
 const symbols=()=>art.map((a,i)=>'<symbol id="f'+i+'" viewBox="0 0 60 72" overflow="visible">'+wrap(a)+'</symbol>').join('')
 return {svg,symbols}
})()
