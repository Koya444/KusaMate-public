'use strict'
// 温泉旅行の場面。取り立てを耐えたごほうびで、ここでは見せるだけ。
const onsen=(()=>{
 const host=document.getElementById('onsen'),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 // 行き先の町ごとの、湯けむりの会話。[だれ, ことば]　3はカラス。２周めからは、もう打ちとけている
 const stories=[
  [[[0,'ただいま、だね'],[1,'……ふるさとの、においがする'],[3,'おかえりなさい'],[2,'カラスさんも、だよ']],
   [[0,'ほんとに、来れたねぇ'],[2,'見て。歩いた道、みどりだよ'],[1,'だれかの、泥の足あともある'],[3,'……カ、カァ']],
   [[1,'あれ、カラスさんだ'],[3,'いえ。ひとちがいです'],[0,'ぼうし、のってるよ？'],[3,'……今夜は、取り立てませんよ']],
   [[2,'どうして、いつも泥だらけなの？'],[3,'土いじりが、趣味でして'],[1,'クピ〜♪'],[0,'せなか、ながすね']],
   [[3,'つぎの町は、空の上です'],[0,'行ったこと、あるの？'],[3,'……うまれた、ところです'],[2,'じゃあ、いっしょに帰ろ']]],
  [[[1,'また、帰ってきちゃったねぇ'],[3,'何度でも、どうぞ'],[0,'ふとんは、４つ'],[2,'寝息も、４つ']],
   [[0,'肩まで、ちゃんとつかってね'],[1,'……んっ！'],[3,'わたしも、ですか'],[2,'もちろん']],
   [[2,'ごちそう、冷めちゃうよ？'],[1,'クルルルピャアアッ！！'],[3,'では、いただきます'],[0,'いただきます']],
   [[3,'今年は、芽の出がいい'],[2,'うれしそう'],[3,'……仕事の話です'],[1,'クピピ']],
   [[3,'また、のぼりますか'],[0,'うん。種、まだあるもん'],[3,'さいごの、ですけどね'],[2,'ずっと、さいごだねぇ']]]
 ]
 const back=scenery.spring
 const pool='<svg class="pool" viewBox="0 0 450 70" preserveAspectRatio="none"><path fill="#7fd6dc" d="M0 16Q56 6 112 16T225 16T338 16T450 16V70H0Z"/><path fill="#b9f0ec" opacity=".7" d="M0 24Q56 16 112 24T225 24T338 24T450 24V29Q394 21 338 29T225 29T112 29T0 29Z"/></svg><svg class="rocks" viewBox="0 0 450 24" preserveAspectRatio="xMidYMax slice">'+many(16,i=>'<ellipse cx="'+(i*31-4)+'" cy="'+(17+i%2*3)+'" rx="'+(19+i%3*4)+'" ry="'+(10+i%2*3)+'" fill="'+['#7b7689','#68647a','#8f8999'][i%3]+'" stroke="#3b3448" stroke-width="2"/>')+'</svg>'
 const towel='<svg class="towel" viewBox="0 0 40 18"><path fill="#fff" stroke="#6b4a3a" stroke-width="2" stroke-linejoin="round" d="M4 7Q20 0 36 7L38 14Q20 9 2 14Z"/><path stroke="#ef7a66" stroke-width="2" d="M9 6L8 12M31 6L32 12"/></svg>'
 let timers=[]
 function clear(){timers.forEach(clearTimeout);timers=[];if(!host.hidden)sounds.hush(500);host.hidden=true;host.replaceChildren()}
 function play(s){
  clear()
  const rumor=s.slain>=4?'':s.slain>=3?(s.trips===1?'宿の噂：世界樹のヌシが目を覚ましたらしい':''):s.slain>=2?'宿の噂：千年のヌシが目を覚ましたらしい':'宿の噂：古代のヌシの奥に、もっと強いのがいるらしい'
  const town=s.town||2,to=(town-1)%5,lines=[...stories[s.scene?.again||town>6?1:0][to],...(rumor&&to!==4?[[-1,rumor]]:[])]
  host.innerHTML=poolScene(true)+'<div class="tripNo">♨ '+(s.scene?.destination||'')+'へ</div><div class="story"></div>'
  // はじめて会う湯では、湯けむりの奥に隠れている
  host.classList.toggle('shy',to===1&&town<6&&!s.scene?.again)
  const story_=host.querySelector('.story')
  story_.style.visibility=''
  host.hidden=false
  // 湯けむりのきらきら
  sounds.play('sparkle',.3,{rate:.85})
  const step=lines.length>4?1620:1950
  lines.forEach(([who,text],i)=>timers.push(setTimeout(()=>{
   const body=host.querySelector('.w'+who)
   story_.textContent=text;story_.classList.toggle('told',who<0)
   if(body){
    const a=host.getBoundingClientRect(),b=body.getBoundingClientRect()
    story_.style.setProperty('--x',(b.left+b.width/2-a.left)+'px')
    body.animate([{transform:'none'},{transform:'translateY(-9px) scale(1.04,.98)'},{transform:'none'}],{duration:320,easing:'ease-out'})
    if(who===3)sounds.play('crowfar',.3,{rate:1.25});else sounds.play('voice'+who,.28,{rate:.85})
   }
   const w=story_.offsetWidth/2,x=parseFloat(story_.style.getPropertyValue('--x'))||host.clientWidth/2
   const at=who<0?host.clientWidth/2:Math.min(host.clientWidth-w-6,Math.max(w+6,x))
   story_.style.left=at+'px';story_.style.setProperty('--tip',(x-at+w)+'px')
   story_.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:240,fill:'forwards'})
  },500+i*step)))
  // 返し終えたので、次の町の種をまた借りる。カラスが湯にうかべて、３匹のほうへ流す
  timers.push(setTimeout(()=>{
   story_.style.visibility='hidden'
   host.insertAdjacentHTML('beforeend','<div class="lend">'+stickerArt.seed('つぎの種')+'</div>')
   sounds.play('crowfar',.3,{rate:1.25})
  },8300),setTimeout(()=>{
   host.querySelectorAll('.bather:not(.guest)').forEach((b,i)=>b.animate([{transform:'none'},{transform:'translateY(-12px)'},{transform:'none'}],{duration:360,delay:i*110,easing:'ease-out'}))
   ;[1,0,2].forEach((h,i)=>timers.push(setTimeout(()=>sounds.play('voice'+h,.28,{rate:1}),i*110)))
  },9400))
  timers.push(setTimeout(()=>host.animate([{opacity:1},{opacity:0}],{duration:380}),debt.hold.trip-400),setTimeout(clear,debt.hold.trip-30))
 }
 function poolScene(guest){
  const cast=[['Pappa','07_love'],['Moko','03_joy'],['Kururi','07_love']]
  return back+'<div class="bathers">'+cast.map(([d,p],i)=>'<div class="bather b'+i+' w'+[1,0,2][i]+'"><img draggable="false" alt="" src="cast/'+d+'/'+p+'.png">'+towel+'</div>').join('')+(guest?'<div class="bather guest w3">'+stickerArt.crow()+'</div>':'')+'</div>'+pool+'<div class="steam">'+many(9,i=>'<i style="left:'+(5+i*11)+'%;animation-delay:-'+i*.63+'s"></i>')+'</div>'
 }
 return {play,clear,poolScene}
})()
