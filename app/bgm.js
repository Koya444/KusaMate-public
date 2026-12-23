'use strict'
// BGM。盛り上がる場面だけ流し、回転が止まったら消える。曲の出典は sound/CREDITS.txt。
// 規約に従い音声ファイルのままでは同梱せず、変換済みデータをメモリ上で戻して再生する。
const bgm=(()=>{
 const levels={off:0,small:.22,mid:.5,large:1}
 // gain：曲ごとの音圧の差をそろえる。from：最初に鳴らす位置
 // drop：突入の瞬間に頭出しする位置（AT曲は一番盛り上がる所、ノルカソルカは歌の直前）
 const tracks={normal:{gain:.34,from:0},at:{gain:1,from:0,drop:54.36},gold:{gain:.37,from:29,drop:29}}
 // 公開ソースには上の曲を入れられないので、無いときは再配布できる曲を鳴らす（出典は sound/CREDITS.txt）
 const free={normal:{gain:.85,from:0},at:{gain:.68,from:0,drop:92.97},gold:{gain:.36,from:0,drop:0}}
 let level=0,now=null,awake=false,sleepTimer,target=0,wanted=null
 function restore(b64){
  const s=atob(b64),u=new Uint8Array(s.length)
  let x=0x2545F491
  for(let i=0;i<s.length;i++){x=(Math.imul(x,1103515245)+12345)>>>0;u[i]=s.charCodeAt(i)^(x>>>24)}
  return u
 }
 function load(name){
  const t=tracks[name]
  if(t.el||t.loading||t.failed)return
  t.loading=true
  const tag=document.createElement('script')
  tag.src='sound/bgm_'+name+'.js'
  tag.onload=()=>{
   const key='bgm_'+name,raw=window.KUSA_PACK?.[key]
   tag.remove() // loading は、鳴らせるようになるまで下ろさない（二重に読み込まないため）
   if(!raw){t.failed=true;return}
   delete window.KUSA_PACK[key]
   ready(t,URL.createObjectURL(new Blob([restore(raw)],{type:'audio/mpeg'})))
  }
  tag.onerror=()=>{
   tag.remove()
   if(free[name]){Object.assign(t,free[name]);ready(t,'sound/free_'+name+'.mp3')}
   else{t.loading=false;t.failed=true}
  }
  document.head.append(tag)
 }
 function ready(t,src){
   const el=new Audio(src)
   el.loop=true;el.volume=0
   el.onloadedmetadata=()=>{el.currentTime=t.from;t.el=el;t.loading=false;apply()}
   el.onerror=()=>{t.loading=false;t.failed=true}
 }
 function fade(t,to,ms){
  const el=t.el,start=el.volume,t0=performance.now()
  clearInterval(t.fader)
  if(to&&el.paused)el.play().catch(()=>{})
  t.fader=setInterval(()=>{
   const p=Math.min(1,(performance.now()-t0)/ms)
   el.volume=start+(to-start)*p
   if(p===1){clearInterval(t.fader);if(!to)el.pause()} // 位置は残し、次はそこから
  },40)
 }
 // 今の状態で流す曲。取り立てや夜逃げの場面、フリーズ、ENDの間は無音にする。
 function choose(s){
  if(!level||!s.active||s.hush||!s.shown||!awake||s.notice==='curtain')return [null,0]
  // フリーズ：暗闇は無音。爆発と同時に歌が入り、7が揃ったお祝いまで続く
  if(s.pending?.mode==='freeze')return thawed(s)?['gold',1]:[null,0]
  if(!s.pending&&s.result==='freeze'&&s.notice!=='at'&&s.event!=='state')return ['gold',1]
  const scope=s.bgmScope??'at'
  if(s.at){
   if(s.rush>0||s.rushTotal>0)return ['gold',1]
   return scope==='rush'?[null,0]:['at',1]
  }
  if(s.back)return scope==='rush'?[null,0]:['at',.5]
  return scope==='all'&&!s.brew?['normal',.8]:[null,0]
 }
 const thawed=s=>Date.now()-(s.started||Date.now())>=reelRules.ice.title
 let iceTimer,quick=false,grade=0,drop=false
 function apply(){
  const [name,part]=wanted||[null,0]
  if(name)load(name)
  const next=name&&tracks[name].el?name:null,volume=next?Math.min(1,tracks[next].gain*level*part):0
  if(next===now&&volume===target)return
  if(now&&now!==next)fade(tracks[now],0,quick?250:900)
  now=next;target=volume
  if(next){
   const t=tracks[next]
   // 突入は、じわっとではなく、一撃と同時に頭から全開で
   if(drop&&t.drop!=null){clearInterval(t.fader);t.el.currentTime=t.drop;fade(t,volume,40)}
   else fade(t,volume,700)
   drop=false
  }
 }
 mate.listen(s=>{
  // AT確定のときは確定音だけを聞かせ、曲は二次演出の噴き上がりから入る
  const certain=s.notice==='at'&&(s.event==='win'||s.event==='open')||s.notice==='return'&&s.event==='reveal',n=reelRules.calls(s,grade)
  grade=s.brew?.grade||0
  const battle=s.event==='win'&&s.lastBattleSpin===s.spins?s.fight:null
  level=s.quiet?0:(levels[s.bgm??'small']??levels.small)
  // 突入の瞬間に待たせないよう、当たりうる場面に入ったら読み込んでおく
  if(level&&s.active){
   if((s.bgmScope??'at')!=='rush'&&(s.brew||s.back||s.fight?.status==='active'))load('at')
   if(s.at&&s.event==='spin')load('gold') // 確定音と重ならないよう、ATの回転が始まってから
  }
  if(s.notice==='rush'&&s.event==='win'&&now!=='gold')drop=true
  clearTimeout(iceTimer)
  if(level&&s.active&&s.pending?.mode==='freeze'){
   load('gold')
   if(!thawed(s))iceTimer=setTimeout(()=>{drop=true;wanted=choose(s);apply()},reelRules.ice.title-(Date.now()-(s.started||Date.now())))
  }
  if(['spin','win','revive','control','brake','rustle','uncover','reveal','open'].includes(s.event)){
   awake=!certain
   clearTimeout(sleepTimer)
   // ストックが切れて次の回転が来なければ、消える
   if(certain)sleepTimer=setTimeout(()=>{awake=drop=true;wanted=choose(s);apply()},reelRules.sure.lead(n,battle)+reelRules.sure.burst(n))
   else if(!s.pending)sleepTimer=setTimeout(()=>{awake=false;wanted=null;quick=false;apply()},6500)
  }else if(s.event==='scene'&&s.scene?.type!=='burnEnd'){awake=false;clearTimeout(sleepTimer)}
  quick=s.quiet||certain||!s.active||!s.shown||s.pending?.mode==='freeze'||s.event==='scene'||!!s.hush
  wanted=choose(s)
  apply()
 })
 return {tracks,playing:()=>now}
})()
