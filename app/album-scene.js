'use strict'
// 帳面の挿絵。はじめは枯れ野。シールを貼った数だけ、草がもどる
const albumScene=(()=>{
 const art=typeof vistaArt==='undefined'?require('./vista'):vistaArt
 const star=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff4c2"/>'
 // 空と土の色、手前のもの。山・町なみ・木立は、歩く景色とおなじ絵
 const towns=[
  // 朝つゆ：ひくい丘と小川
  {sky:['#a7e2ee','#fdf3cd'],dry:['#e0c994','#d3b47c'],wet:'#a3d076',back:'<circle cx="292" cy="50" r="24" fill="#fff2b8"/>',front:'<path fill="none" stroke="#93d2e4" stroke-width="13" stroke-linecap="round" d="M-6 236Q90 214 160 240T361 232"/><path fill="none" stroke="#d6f1f5" stroke-width="3" stroke-linecap="round" d="M20 231Q90 219 140 235M210 243Q270 249 330 236"/>'},
  // 潮かぜ：海と浜
  {sky:['#8ed2f0','#e4f8f2'],dry:['#f2dfb0','#e5c98f'],wet:'#a0d584',back:'<circle cx="64" cy="48" r="22" fill="#fff6cf"/>',front:'<g fill="#f7ab9a"><path d="M38 288C40 280 44 276 45 276C47 276 48 283 50 286C56 286 61 288 61 290C60 293 54 294 52 296C53 302 53 306 51 306C49 306 45 302 43 301C40 304 35 306 34 304C33 302 36 297 36 295C32 293 28 289 29 287C30 285 35 288 38 288Z"/></g><path fill="#fff6e4" d="M306 264C296 256 298 243 308 242C319 243 320 257 312 264C310 266 308 266 306 264Z"/><path fill="none" stroke="#e5c9ae" stroke-width="1.600" stroke-linecap="round" d="M308 262V247M306 262L302 250M311 262L315 250"/>'},
  // こな雪：山と樅
  {sky:['#b4cdee','#f3f7ff'],dry:['#eef2f8','#dfe6f0'],wet:'#bfdfa8',back:'',front:Array.from({length:30},(_,i)=>'<circle cx="'+(i*97%352)+'" cy="'+(i*61%298)+'" r="'+(1.6+i%3*.7)+'" fill="#fff"/>').join('')},
  // 夜市：ちょうちんと屋台
  {sky:['#40306e','#dd9080'],dry:['#ab8069','#956a59'],wet:'#84b06e',back:'<circle cx="300" cy="48" r="20" fill="#fff1c4"/>'+[[24,24,2],[84,16,1.6],[140,44,2],[196,18,1.8],[238,40,1.5],[330,18,2],[52,58,1.4]].map(v=>star(...v)).join(''),front:'',calm:1},
  // 雲の上：下に、歩いてきた町
  {sky:['#9ccbf6','#ffe3ea'],dry:['#fffaf6','#f3e8f1'],wet:'#b4e09c',back:'',front:''}
 ]
 const patch=[[46,204],[136,192],[232,200],[318,190],[84,246],[186,232],[284,240],[30,288],[134,284],[228,282],[322,280],[178,300]]
 const tuft=(x,y,k,c)=>'<path transform="translate('+x+' '+y+') scale('+k.toFixed(2)+')" fill="'+c+'" d="M-1.500 1C-5 -1 -8 -4 -8.500 -8C-5 -7.500 -3 -5 -2 -3C-2.500 -7 -1 -11 1.500 -13.500C3.500 -10 3.500 -6 2 -3C3.500 -6 6 -7.500 8.500 -7C8 -3 5 0 1.500 1Z"/>'
 const flower=(x,y,c)=>'<g transform="translate('+x+' '+y+')" fill="'+c+'"><circle cy="-3.400" r="2.900"/><circle cx="3.200" cy="-1" r="2.900"/><circle cx="2" cy="2.800" r="2.900"/><circle cx="-2" cy="2.800" r="2.900"/><circle cx="-3.200" cy="-1" r="2.900"/><circle r="2.200" fill="#f0a25e"/></g>'
 const field='M-5 168C60 152 120 156 180 164S310 162 361 156V312H-5Z'
 function draw(t,count){
  const v=towns[t],[a,b]=v.sky,[d1,d2]=v.dry
  let s='<svg viewBox="0 0 356 306" preserveAspectRatio="none" style="'+art.dress(t,count/12)+'"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".55" stop-color="'+b+'"/></linearGradient><linearGradient id="dry" x2="0" y2="1"><stop stop-color="'+d1+'"/><stop offset="1" stop-color="'+d2+'"/></linearGradient></defs><rect width="356" height="306" fill="url(#sky)"/>'+v.back
  s+='<g transform="translate(0 42) scale(1.187)">'+(v.calm?'':'<g transform="translate(0 -14)">'+art.clouds+'</g>')+art.layers(t)+'</g><path fill="url(#dry)" d="'+field+'"/>'
  // ひびわれ
  s+='<path fill="none" stroke="#7a5a3c" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" opacity=".26" d="M70 188l14 9l-6 11M206 186l-11 10l14 7M300 214l13 8l-3 12M112 262l-14 7l5 12M246 258l12 -7l12 8M40 244l12 6"/>'
  if(count===12)s+='<path fill="'+v.wet+'" d="'+field+'"/>'
  for(let i=0;i<count;i++){const [x,y]=patch[i];s+='<ellipse cx="'+x+'" cy="'+y+'" rx="58" ry="24" fill="'+v.wet+'"/>'}
  s+=v.front
  for(let i=0;i<count;i++){const [x,y]=patch[i]
   for(let k=0;k<6;k++)s+=tuft(x-42+k*17,y+(k*7+i*3)%17-2,.8+(k*5+i)%7*.07,k%2?'#5c9f58':'#74b566')
   s+=flower(x+30-i%3*24,y-10,['#fffaf0','#ffd98a','#ffc0b4'][i%3])}
  if(!count)for(let i=0;i<7;i++)s+='<path fill="none" stroke="#a5854f" stroke-width="2" stroke-linecap="round" d="M'+(30+i*50)+' '+(206+i*37%80)+'c-1 -4 -2 -7 -1 -11M'+(29+i*50)+' '+(201+i*37%80)+'c2 -1 4 -3 5 -5"/>'
  return s+'</svg>'
 }
 const string='<svg viewBox="0 0 356 306"><g fill="none" stroke="#7a5334" stroke-width="2.4">'+[10,109,208].map(y=>'<path d="M0 '+y+'Q178 '+(y+7)+' 356 '+(y-2)+'"/>').join('')+'</g></svg>'
 return {draw,string}
})()
if(typeof module!=='undefined')module.exports=albumScene
