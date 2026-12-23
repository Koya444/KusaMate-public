'use strict'
// 場面の背景。返済は、これから種をまく畑。温泉は、道のつながりを見おろす山の湯
const scenery=(()=>{
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const p=(c,d,more='')=>'<path fill="'+c+'" d="'+d+'"'+more+'/>'
 const o=(c,x,y,rx,ry=rx,more='')=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+more+'/>'
 const svg=(cls,inner)=>'<svg class="'+cls+'" viewBox="0 0 450 176" preserveAspectRatio="xMidYMax slice">'+inner+'</svg>'
 const cloud=(x,y,k,c,a)=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="'+c+'" opacity="'+a+'" d="M-30 9C-41 9 -41 -5 -30 -6C-29 -18 -13 -22 -6 -13C2 -23 20 -18 20 -7C33 -8 36 9 24 9Z"/>'
 const sprout=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="none" stroke="#6fa257" stroke-width="2" stroke-linecap="round" d="M0 0V-6"/><path fill="#9ccc74" d="M0 -5C-1 -10 -5 -12 -9 -11C-9 -7 -5 -4 0 -5ZM0 -5C1 -11 6 -13 10 -12C10 -7 6 -4 0 -5Z"/></g>'
 // 返済：夕方の畑。うねの一本ずつに、カラスがまいた芽が出ている（rows＝この町で返した回数）
 const field=rows=>svg('back','<defs><linearGradient id="paidSky" x2="0" y2="1"><stop stop-color="#ffdca8"/><stop offset=".6" stop-color="#fff0cf"/></linearGradient></defs><path fill="url(#paidSky)" d="M0 -300H450V176H0Z"/>'+
  o('#fff8df',318,58,54,54,' opacity=".5"')+o('#fffbe9',318,58,25)+cloud(196,40,.9,'#fff',.7)+cloud(410,30,.7,'#fff',.6)+
  p('#efc9a0','M0 100C60 74 118 78 176 96S300 72 356 88S430 88 450 82V176H0Z')+p('#dfb987','M0 114C80 98 160 104 230 110S380 98 450 108V176H0Z')+
  p('#c9986a','M0 126C110 114 300 114 450 124V176H0Z')+
  [0,1,2].map(r=>p(r%2?'#b98659':'#bf8d5f','M0 '+(135+r*14)+'C120 '+(127+r*14)+' 310 '+(127+r*14)+' 450 '+(134+r*14)+'V'+(141+r*14)+'C310 '+(134+r*14)+' 120 '+(134+r*14)+' 0 '+(142+r*14)+'Z')+(r<rows?many(17,i=>sprout(10+i*27+r*8,136+r*14-6*Math.sin((i+.5)/17*Math.PI),.8+r*.16)):'')).join(''))
 // 山の湯
 const pine=(x,y,k,c)=>'<path fill="'+c+'" transform="translate('+x+' '+y+') scale('+k+')" d="M-13 0C-9 -6 -7 -11 -6 -15C-8 -14 -10 -14 -10 -15C-6 -21 -3 -29 0 -38C3 -29 6 -21 10 -15C10 -14 8 -14 6 -15C7 -11 9 -6 13 0Z"/>'
 const lantern=(x,y)=>o('#ffb45c',x,y,15,15,' opacity=".22"')+p('#5b3a36','M'+(x-3)+' '+(y-8)+'h6v2h-6ZM'+(x-3)+' '+(y+6)+'h6v2h-6Z')+p('#f79a6a','M'+(x-3.5)+' '+(y-6)+'c-5 3 -5 9 0 12h7c5 -3 5 -9 0 -12Z')+p('#ffe3a0','M'+(x-1.5)+' '+(y-6)+'c-2 4 -2 8 0 12h3c2 -4 2 -8 0 -12Z',' opacity=".8"')
 const spring=svg('hill','<defs><linearGradient id="onsenSky" x2="0" y2="1"><stop stop-color="#26306b"/><stop offset=".6" stop-color="#6d5596"/><stop offset="1" stop-color="#eba384"/></linearGradient></defs><path fill="url(#onsenSky)" d="M0 -300H450V176H0Z"/><g fill="#fff3cf">'+many(34,i=>'<circle cx="'+i*83%450+'" cy="'+(4+i*37%70)+'" r="'+(.6+i%3*.4)+'" opacity="'+(.5+i%2*.4)+'"/>')+'</g>'+
  o('#fff3cf',378,34,30,30,' opacity=".14"')+o('#fff3cf',378,34,16)+cloud(262,30,.9,'#8d7bb5',.35)+cloud(58,44,.7,'#8d7bb5',.3)+
  p('#5a4c88','M0 122C30 98 56 76 78 72C100 74 116 92 130 88C146 66 158 48 170 46C182 48 198 70 216 88C240 104 268 88 292 80C318 78 336 96 356 98C380 92 398 84 412 86C430 92 442 102 450 108V176H0Z')+
  p('#efe6f7','M150 62C158 52 164 46 170 46C176 46 184 54 191 63C185 61 183 67 178 64C173 60 170 68 164 65C159 61 155 66 150 62Z',' opacity=".85"')+
  p('#443a6c','M0 134C70 112 150 122 220 128S380 116 450 122V176H0Z')+
  // 宿
  p('#6b4646','M8 134V98H92V134Z')+p('#583838','M54 134V98H92V134Z')+p('#c4705c','M-4 98C6 90 22 72 32 68C40 66 60 66 68 68C78 72 94 90 104 98C100 103 0 103 -4 98Z')+p('#fff','M2 96C12 88 24 74 33 70H48C32 78 20 88 14 97Z',' opacity=".14"')+p('#ffdf94','M20 106H42V120H20ZM58 106H80V120H58Z')+'<path stroke="#6b4646" stroke-width="1.600" d="M31 106V120M69 106V120M20 113H42M58 113H80"/>'+lantern(106,112)+
  p('#7fb56a','M92 176Q150 142 214 146T306 128Q342 120 330 111Q352 120 318 135Q262 152 230 154Q176 156 156 176Z')+'<path fill="none" stroke="#b5dc8c" stroke-width="2" stroke-linecap="round" d="M120 172Q166 148 222 150T312 131" opacity=".7"/>'+many(9,i=>'<g fill="#a9d57f"><path d="M'+(132+i*22)+' '+(162-i*3.4-(i%3)*3)+'c-3 -1 -5 -4 -5 -7c3 1 5 3 5 7c0 -4 2 -6 5 -7c0 3 -2 6 -5 7Z"/></g>')+
  many(9,i=>pine(296+i*19,138+i%2*4,.78+i*5%4*.12,i%2?'#33496a':'#3c5674')))
 return {field,spring}
})()
if(typeof module!=='undefined')module.exports=scenery
