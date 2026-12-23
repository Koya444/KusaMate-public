'use strict'
// 歩く景色。キャラを引き立てるため、背景には輪郭線を引かない。横300pxでつながる
// 色は、時間帯（--ridge など）・草のもどりぐあい（--…Now）・暗さ（--dusk と --dim）で変わる
const vistaArt=(()=>{
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const p=(c,d,more='')=>'<path fill="'+c+'" d="'+d+'"'+more+'/>'
 const o=(c,x,y,rx,ry=rx,more='')=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+more+'/>'
 const at=(x,y,k,art)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+art+'</g>'
 // 家や舟など、決まった色のもの。夕方と夜は、その時間の色に沈む
 const c=x=>'color-mix(in oklab,'+x+',var(--dusk) var(--dim))'
 const lit='var(--lit)',light='#fff',soft=' opacity=".16"'
 const cloud=(x,y,k,a=.8)=>at(x,y,k,p('var(--cloud)','M-30 9C-41 9 -41 -5 -30 -6C-29 -18 -13 -22 -6 -13C2 -23 20 -18 20 -7C33 -8 36 9 24 9Z',' opacity="'+a+'"'))
 // ふっくらした木。葉のかたまりと、明るい側
 const tree=(x,y,k,fill='var(--woodNow)')=>at(x,y,k,p('var(--trunk)','M-2.500 0C-1.500 -6 -2 -12 -2 -16H2C2 -12 1.500 -6 2.500 0Z')+p(fill,'M-11 -10C-19 -11 -20 -22 -13 -25C-13 -35 1 -40 7 -32C16 -33 20 -22 14 -17C15 -10 6 -7 0 -10C-4 -7 -8 -8 -11 -10Z')+p(light,'M-11 -23C-11 -30 -3 -34 2 -32C-3 -29 -6 -25 -7 -20C-9 -19 -11 -21 -11 -23Z',soft))
 const fir=(x,y,k,snow='')=>at(x,y,k,p('var(--trunk)','M-2 0V-6H2V0Z')+p('var(--woodNow)','M-13 -4C-9 -9 -7 -13 -6 -17C-8 -16 -10 -16 -10 -17C-6 -23 -3 -30 0 -39C3 -30 6 -23 10 -17C10 -16 8 -16 6 -17C7 -13 9 -9 13 -4C9 -2 -9 -2 -13 -4Z')+(snow?p(snow,'M0 -39C2 -33 4 -28 6 -24C4 -25 3 -25 2 -23C1 -25 -1 -25 -2 -23C-3 -25 -4 -25 -6 -24C-4 -28 -2 -33 0 -39ZM-6 -17C-3 -14 -1 -16 0 -13C2 -16 4 -14 6 -17C7 -13 9 -9 11 -7C8 -8 6 -9 4 -7C2 -9 -2 -9 -4 -7C-6 -9 -8 -8 -11 -7C-9 -10 -7 -13 -6 -17Z'):p(light,'M0 -39C-3 -30 -6 -23 -10 -17C-8 -16 -7 -17 -6 -17C-7 -13 -9 -9 -13 -4C-9 -6 -4 -12 0 -39Z',soft)))
 const house=(x,y,k,roof,snow='')=>at(x,y,k,p(c('#fbe9cc'),'M-13 0V-15H13V0Z')+p(c('#e4c8a2'),'M5 0V-15H13V0Z')+p(c(roof),'M-18 -14C-18 -16 -5 -28 -2 -29.500C-1 -30.500 1 -30.500 2 -29.500C5 -28 18 -16 18 -14C18 -12 -18 -12 -18 -14Z')+(snow?p(snow,'M-18 -15C-17 -17 -5 -29 -2 -30.500C-1 -31.500 1 -31.500 2 -30.500C5 -29 17 -17 18 -15C15 -13 13 -18 10 -17C7 -15 6 -20 2 -19C-1 -17 -3 -21 -6 -19C-9 -16 -14 -13 -18 -15Z'):p(light,'M-16 -15C-14 -18 -5 -27 -2 -28.500L0 -28C-5 -23 -9 -18 -12 -14Z',soft))+p(c('#a9714b'),'M-9 0V-7C-9 -10 -3 -10 -3 -7V0Z')+p(lit,'M3 -5V-10H9V-5Z'))
 const round='M0 82C18 66 34 48 50 46C66 45 76 66 92 72C108 60 124 40 142 42C160 44 172 66 188 70C202 62 214 52 228 54C250 56 274 74 300 82V125H0Z'
 const hill='<path fill="var(--hillNow)" d="M0 88C30 74 62 70 96 80S170 94 206 80S274 76 300 88V125H0Z"/>'
 const sea=p('var(--sea)','M0 72H300V112H0Z')+p('var(--seaDeep)','M0 72H300V78C250 80 200 77 150 79S50 77 0 79Z')+many(15,i=>'<path stroke="#fff" stroke-width="1.500" stroke-linecap="round" fill="none" opacity="'+(.3+i%3*.16)+'" d="M'+(i*47%286+4)+' '+(81+i*7%19)+'h'+(7+i%4*3)+'"/>')
 const boat=(x,y,k,flag)=>at(x,y,k,p(c('#fffaf0'),'M1 -4V-29C12 -22 17 -13 18 -5C12 -3 6 -3 1 -4Z')+p(c(flag),'M-2 -4V-23C-9 -17 -13 -10 -14 -5Z')+p(c('#b9694f'),'M-19 -2C-8 0 10 0 21 -3C19 4 14 7 8 7H-9C-14 7 -18 3 -19 -2Z'))
 const mill=at(150,103,1,p(c('#fbe9cc'),'M-9 0C-8 -12 -7 -22 -6 -31H6C7 -22 8 -12 9 0Z')+p(c('#e4c8a2'),'M2 0V-31H6C7 -22 8 -12 9 0Z')+p(c('#e08a78'),'M-9 -29C-8 -38 -3 -42 0 -42C3 -42 8 -38 9 -29C4 -27 -4 -27 -9 -29Z')+p(c('#a9714b'),'M-3.500 0V-7C-3.500 -10 3.500 -10 3.500 -7V0Z')+many(4,i=>'<g transform="translate(0 -31) rotate('+(24+i*90)+')">'+p(c('#fffaf0'),'M-1 -2C-1 -9 -1 -18 0 -23C4 -24 7 -23 7 -21L5 -4C4 -2 1 -1 -1 -2Z')+'</g>')+o(c('#a9714b'),0,-31,2.6))
 const lamp=at(152,102,1,p(c('#a4b0bf'),'M-17 1C-15 -5 -8 -6 -4 -5C2 -8 14 -6 17 1Z')+p(c('#fffaf0'),'M-7 -4L-5 -34H5L7 -4Z')+p(c('#e98478'),'M-6.400 -12L-5.900 -20H5.900L6.400 -12ZM-5.400 -27L-5 -34H5L5.400 -27Z')+p(lit,'M-4 -34V-41H4V-34Z')+p(c('#e98478'),'M-7 -40C-5 -46 -2 -49 0 -49C2 -49 5 -46 7 -40Z')+p('var(--lit)','M6 -39L32 -47V-31L6 -36ZM-6 -39L-32 -47V-31L-6 -36Z',' opacity="var(--beam)"'))
 const snowman=at(152,103,1,o(c('#ffffff'),0,-10,12,11)+o(c('#dbe7f5'),4,-7,7,7)+o(c('#ffffff'),0,-26,8.500,8)+p(c('#ef8a80'),'M-8 -21C-3 -18 4 -18 8 -21L9 -17C4 -14 -4 -14 -9 -17ZM3 -17L8 -6L3 -5L0 -16Z')+p(c('#7593bd'),'M-9 -31C-7 -39 7 -39 9 -31C4 -29 -4 -29 -9 -31Z')+o(c('#ffffff'),0,-38,2.6)+o('#4d2f26',-3,-27,1,1.200)+o('#4d2f26',3,-27,1,1.200)+p(c('#f6a35e'),'M-1 -25H7L0 -22.500Z'))
 const stall=(x,k,a,b)=>at(x,103,k,p(c('#8f5c43'),'M-21 0V-27H-18V0ZM18 0V-27H21V0Z')+p(lit,'M-18 -9V-25H18V-9Z',' opacity=".9"')+p(c('#b97a55'),'M-22 0V-10C-22 -12 22 -12 22 -10V0Z')+p(c('#d89a6c'),'M-22 -10C-22 -12 22 -12 22 -10V-7H-22Z')+p(c(a),'M-25 -24L-20 -37C-19 -38 19 -38 20 -37L25 -24C22 -20 18 -20 15 -24C12 -20 8 -20 5 -24C2 -20 -2 -20 -5 -24C-8 -20 -12 -20 -15 -24C-18 -20 -22 -20 -25 -24Z')+p(c(b),'M-15 -24L-12 -37.500H-4L-5 -24C-8 -20 -12 -20 -15 -24ZM5 -24L4 -37.500H12L15 -24C12 -20 8 -20 5 -24Z')+many(4,i=>o(c(['#ffd98a','#f4a58f','#fff1d6','#b9d99a'][(i+(x|0))%4]),-13+i*8.500,-12,3.200,2.600)))
 const paper=(x,y,k=1,col='#f5806a')=>at(x,y,k,o('#ffb35c',0,6,11,11,' opacity="var(--halo)"')+p(c('#7a4a38'),'M-2.500 0H2.500V1.500H-2.500ZM-2.500 11H2.500V12.500H-2.500Z')+'<path fill="'+col+'" d="M-3 1C-7.500 3 -7.500 10 -3 12H3C7.500 10 7.500 3 3 1Z"/><path fill="#ffe3a0" opacity=".75" d="M-1.500 1C-3.500 4 -3.500 9 -1.500 12H1.500C3.500 9 3.500 4 1.500 1Z"/>')
 const string=(y,s)=>'<path fill="none" stroke="'+c('#7a4a38')+'" stroke-width="1.200" d="M0 '+y+many(4,i=>'Q'+(i*75+37.5)+' '+(y+18)+' '+(i*75+75)+' '+y)+'"/>'+many(12,i=>{const t=(i%3+1)/4,x=(i/3|0)*75+t*75;return paper(x,y+36*t*(1-t),s,['#f5806a','#ffc65e','#f79a5e'][i%3])})
 const isle=(x,y,k)=>at(x,y,k,p(c('#c9a184'),'M-22 0C-16 10 -6 17 0 19C7 16 17 9 22 0Z')+p(c('#b08568'),'M4 1C6 8 5 14 0 19C7 16 17 9 22 0Z')+p('var(--hillNow)','M-24 1C-22 -6 -8 -8 0 -8C9 -8 22 -6 24 1C16 5 -16 5 -24 1Z')+tree(8,-4,.45)+house(-8,-4,.5,'#f0a3b4'))
 const bank=(y,a,s=0)=>p('var(--cloud)','M0 '+(y+8)+many(10,i=>{const x=i*30,h=10+((i+s)*7%10);return 'C'+(x-1)+' '+(y-h)+' '+(x+31)+' '+(y-h)+' '+(x+30)+' '+(y+(i%2?8:5)*(i===9?1:1)+(i===9?0:0))}).replace(/ (\d+)$/,' '+(y+8))+'V125H0Z',' opacity="'+a+'"')
 const bow='<g fill="none" stroke-width="5" opacity=".6">'+['#f79a9a','#ffd98a','#a9dba5','#a6cdf5'].map((k,i)=>'<path stroke="'+c(k)+'" d="M'+(84+i*5)+' 104A'+(66-i*5)+' '+(66-i*5)+' 0 0 1 '+(216-i*5)+' 104"/>').join('')+'</g>'
 const ridge=p('var(--ridge)',round)
 const snowy='var(--snowNow)'
 // 遠くの山なみ／町／木立。町は５つとも、ちがう景色
 const towns=[
  {peaks:ridge+hill,
   town:mill+house(92,103,.8,'#e99a7e')+house(212,103,.86,'#e6b06a')+house(244,104,.7,'#8fb7cf'),
   pine:[[12,.8],[34,.62],[56,.95],[116,.7],[182,.78],[270,.9],[290,.66]].map(([x,k])=>tree(x,105,k)).join('')},
  {peaks:p('var(--ridge)','M178 74C188 62 200 56 212 58C224 50 240 52 250 62C262 64 272 70 278 74Z')+sea+boat(66,90,.8,'#f2a08c')+boat(258,86,.5,'#f5cf7a'),
   town:p('var(--hillNow)','M108 112C112 100 132 96 154 97C178 98 196 102 204 112Z')+lamp+house(184,104,.62,'#7fa6cc')+house(16,106,.72,'#7fa6cc')+house(40,107,.6,'#f2a08c'),
   pine:[[96,.62],[112,.8],[226,.86],[244,.6],[292,.74]].map(([x,k])=>tree(x,107,k)).join('')},
  {peaks:p('var(--ridge)',round)+p(snowy,'M24 60C34 52 42 47 50 46C62 46 70 58 80 66C72 63 70 70 62 66C56 62 52 72 45 67C38 62 32 68 24 60ZM112 58C122 48 132 42 142 42C156 43 166 56 176 65C168 62 164 70 156 66C150 62 146 72 138 67C130 60 122 68 112 58ZM206 61C214 56 222 53 228 54C240 55 250 61 260 67C250 64 246 70 238 67C230 63 226 71 220 66C214 62 212 66 206 61Z')+hill,
   town:snowman+house(94,103,.9,'#b98a9c',snowy)+house(214,103,.82,'#8fa9c9',snowy)+house(246,104,.66,'#c99a7e',snowy),
   pine:[[10,.9],[28,.68],[52,1.02],[68,.7],[122,.8],[182,.92],[274,1.02],[290,.72]].map(([x,k])=>fir(x,105,k,snowy)).join('')},
  {peaks:ridge+hill,
   town:stall(40,.86,'#ef8a7a','#fff1d6')+stall(100,.8,'#7fa6cc','#fff1d6')+stall(164,.9,'#f0b45e','#fff1d6')+stall(228,.8,'#9dbb7e','#fff1d6')+stall(280,.7,'#c79ad0','#fff1d6')+string(56,.62),
   pine:[[10,.72],[70,.7],[132,.8],[198,.76],[256,.72]].map(([x,k],i)=>tree(x,105,k,'color-mix(in oklab,var(--woodNow) 45%,'+c(i%2?'#f2a27a':'#ef8f86')+')')).join('')},
  {peaks:bow+bank(74,.55,2)+isle(48,58,.8)+isle(252,50,.66),
   town:bank(88,.85,5)+house(104,103,.8,'#f0a3b4')+house(196,103,.86,'#b9a5e0')+house(226,104,.66,'#8fc4d8'),
   pine:[[20,.84],[42,.6],[76,.8],[150,.94],[172,.62],[256,.82],[282,.64]].map(([x,k])=>tree(x,105,k)).join('')}
 ]
 const dots=many(30,i=>'<circle cx="'+(i*67%300)+'" cy="'+(i*31%72+5)+'" r="'+(.6+i%3*.35)+'"/>')
 const clouds=cloud(38,34,.72)+cloud(128,22,.5,.6)+cloud(214,40,.62,.7)+cloud(276,20,.44,.55)
 const path=p('var(--meadowNow)','M0 99C40 92 90 92 150 98S260 104 300 99V160H0Z')+p('var(--roadNow)','M0 113C60 108 100 110 150 113S250 116 300 113V138H0Z')+p(light,'M0 113C60 108 100 110 150 113S250 116 300 113V115.500C250 118.500 200 118 150 115.500S60 110.500 0 115.500Z',' opacity=".3"')+
  many(16,i=>o('#7a4a2c',i*53%300,119+i*7%13,1.6+i%3*.9,.9+i%3*.25,' opacity=".16"'))
 // 草の株。--at を過ぎると芽を出す。枯れ枝は、草がもどると消える
 const tuft=(x,y,a,k,extra='')=>'<g transform="translate('+x+' '+y+') scale('+k+')"><g class="tuft" style="--at:'+a.toFixed(2)+'"><path d="M-1.500 1C-5 -1 -8 -4 -8.500 -8C-5 -7.500 -3 -5 -2 -3C-2.500 -7 -1 -11 1.500 -13.500C3.500 -10 3.500 -6 2 -3C3.500 -6 6 -7.500 8.500 -7C8 -3 5 0 1.500 1Z" fill="var(--grassNow)"/>'+extra+'</g></g>'
 const bloomed=i=>{const f=['#fffaf0','#ffd98a','#ffc0b4'][i%3];return '<g transform="translate(1 -12.500)">'+many(5,n=>'<circle r="2.300" cx="'+(Math.sin(n*1.257)*2.7).toFixed(1)+'" cy="'+(-Math.cos(n*1.257)*2.7).toFixed(1)+'" fill="'+f+'"/>')+'<circle r="1.700" fill="#f0a25e"/></g>'}
 const twig=(x,y,i)=>'<path class="twig" transform="translate('+x+' '+y+')" fill="none" stroke="var(--twig)" stroke-width="1.600" stroke-linecap="round" d="M0 0C'+(i%2?'-1 -4 -2 -7 -1 -11M-1 -5C1 -6 3 -8 4 -10':'1 -4 2 -7 1 -11M1 -5C-1 -6 -3 -8 -4 -10')+'"/>'
 const far=many(24,i=>tuft(i*12.5+4,104+i*5%6,.06+(i*11%24)/24*.8,.42))
 const grass=p('var(--vergeNow)','M0 134C50 127 100 128 150 134S250 140 300 134V160H0Z')+many(9,i=>twig(i*33+15,141+i*7%14,i))+many(36,i=>tuft(i*8.3+4,141+i*7%19,(i*17%36)/36*.86,.72+i%4*.1,i%4===1?bloomed(i>>2):''))
 // 動かない一枚絵としての町（到着の場面とシール帳）。green は草のもどりぐあい 0〜1
 const dress=(t,green)=>{
  const mix=(wet,dry)=>'color-mix(in oklab,'+wet+' '+Math.round(green*100)+'%,'+dry+')',cold=t===2||t===4
  const snow=x=>cold?'color-mix(in oklab,'+x+',#f7fbff '+Math.round(74-green*46)+'%)':x,night=t===3
  return '--ridge:'+(night?'#7a5a86':t===4?'#cfc4ec':'#a9d2cb')+';--hillNow:'+snow(night?mix('#7a8f78','#8a6475'):mix('#8fc48f','#d3bd86'))+';--woodNow:'+(night?mix('#4f7a6c','#7a5a5a'):mix('#63a680','#a48d62'))+';--snowNow:#f7fbff;--dusk:#43285c;--dim:'+(night?26:0)+'%;--lit:'+(night?'#ffdc86':'#a9cbd8')+';--cloud:#fff;--sea:#78c6de;--seaDeep:#5fb0d0;--trunk:#93694c;--beam:0;--halo:'+(night?.34:0)
 }
 const layers=t=>towns[t].peaks+towns[t].town+towns[t].pine
 const scape=(t,green)=>'<svg class="scape" viewBox="0 0 300 110" preserveAspectRatio="xMidYMax slice" style="'+dress(t,green)+'">'+clouds+layers(t)+'</svg>'
 return {towns,dots,clouds,road:path+far,grass,dress,layers,scape}
})()
if(typeof module!=='undefined')module.exports=vistaArt
