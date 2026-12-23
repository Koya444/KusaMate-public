'use strict'
// 温泉旅行の場面。取り立てを耐えたごほうびで、ここでは見せるだけ。
const onsen=(()=>{
 const host=document.getElementById('onsen'),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const stories=[
  ['いつか、みんなで','ほんとに、来れたねぇ'],
  ['ごちそう、冷めちゃうよ？','クルルルピャアアッ！！'],
  ['肩まで、ちゃんとつかってね','……んっ！'],
  ['また来ちゃったねぇ','クピ〜♪'],
  ['ふとんは３つ','寝息も３つ']
 ]
 const back='<svg class="hill" viewBox="0 0 450 176" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="onsenSky" x2="0" y2="1"><stop stop-color="#1b2458"/><stop offset=".62" stop-color="#6a4a86"/><stop offset="1" stop-color="#f0956b"/></linearGradient></defs><path fill="url(#onsenSky)" d="M0 0H450V176H0Z"/><g fill="#fff8d2">'+many(34,i=>'<circle cx="'+i*83%450+'" cy="'+(4+i*37%70)+'" r="'+(.6+i%3*.4)+'"/>')+'</g><circle cx="378" cy="34" r="15" fill="#fff1b8"/><path fill="#43396f" d="M0 128L70 62 112 96 168 44 236 112 300 70 352 108 404 78 450 118V176H0Z"/><path fill="#fff" opacity=".75" d="M152 59L168 44 184 60 173 57 167 64 160 57Z"/><g stroke="#4b2a22" stroke-width="2"><path fill="#7b4430" d="M16 90H82V132H16Z"/><path fill="#c25a3f" d="M6 92Q48 60 92 92Z"/><path fill="#ffd977" d="M26 101H42V116H26ZM55 101H71V116H55Z"/></g>'+many(9,i=>'<path fill="#2d4a47" d="M'+(300+i*18)+' 134l-9 0 9-32 9 32Z"/>')+'</svg>'
 const pool='<svg class="pool" viewBox="0 0 450 70" preserveAspectRatio="none"><path fill="#7fd6dc" d="M0 16Q56 6 112 16T225 16T338 16T450 16V70H0Z"/><path fill="#b9f0ec" opacity=".7" d="M0 24Q56 16 112 24T225 24T338 24T450 24V29Q394 21 338 29T225 29T112 29T0 29Z"/></svg><svg class="rocks" viewBox="0 0 450 24" preserveAspectRatio="xMidYMax slice">'+many(16,i=>'<ellipse cx="'+(i*31-4)+'" cy="'+(17+i%2*3)+'" rx="'+(19+i%3*4)+'" ry="'+(10+i%2*3)+'" fill="'+['#7b7689','#68647a','#8f8999'][i%3]+'" stroke="#3b3448" stroke-width="2"/>')+'</svg>'
 const towel='<svg class="towel" viewBox="0 0 40 18"><path fill="#fff" stroke="#6b4a3a" stroke-width="2" stroke-linejoin="round" d="M4 7Q20 0 36 7L38 14Q20 9 2 14Z"/><path stroke="#ef7a66" stroke-width="2" d="M9 6L8 12M31 6L32 12"/></svg>'
 let timers=[]
 function clear(){timers.forEach(clearTimeout);timers=[];if(!host.hidden)sounds.hush(500);host.hidden=true;host.replaceChildren()}
 function play(s){
  clear()
  const rumor=s.slain>=4?'':s.slain>=3?(s.trips===1?'宿の噂：世界樹のヌシが目を覚ましたらしい':''):s.slain>=2?'宿の噂：千年のヌシが目を覚ましたらしい':'宿の噂：古代のヌシの奥に、もっと強いのがいるらしい'
  const story=stories[(s.trips-1)%stories.length]
  const lines=['温泉郷へ、ようこそ。',...story,rumor||'また、みんなで。']
  host.innerHTML=poolScene()+'<div class="tripNo">♨ ３匹の旅　'+s.trips+'回目'+(s.scene?.destination?'　→ '+s.scene.destination:'')+'</div><div class="story"></div>'
  const story_=host.querySelector('.story')
  host.hidden=false
  // 湯けむりのきらきらと、３匹のくつろいだ声
  sounds.play('sparkle',.3,{rate:.85})
  ;[[1700,1],[3500,0],[5200,2]].forEach(([ms,h])=>timers.push(setTimeout(()=>sounds.play('voice'+h,.28,{rate:.85}),ms)))
  lines.forEach((line,i)=>timers.push(setTimeout(()=>{
   story_.textContent=line
   story_.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,fill:'forwards'})
  },i*1800)))
  timers.push(setTimeout(()=>host.animate([{opacity:1},{opacity:0}],{duration:380}),debt.hold.trip-400),setTimeout(clear,debt.hold.trip-30))
 }
 function poolScene(){
  const cast=[['Pappa','07_love'],['Moko','03_joy'],['Kururi','07_love']]
  return back+'<div class="bathers">'+cast.map(([d,p],i)=>'<div class="bather b'+i+'"><img draggable="false" alt="" src="cast/'+d+'/'+p+'.png">'+towel+'</div>').join('')+'</div>'+pool+'<div class="steam">'+many(9,i=>'<i style="left:'+(5+i*11)+'%;animation-delay:-'+i*.63+'s"></i>')+'</div>'
 }
 return {play,clear,poolScene}
})()
