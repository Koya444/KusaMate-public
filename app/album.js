'use strict'
const $=id=>document.getElementById(id),num=n=>n.toLocaleString()
const last=stickers.towns.length,colors=['#79b862','#58a2c4','#8aa0d0','#c0684f','#e39db4','#d0a24d']
// ３匹の交換日記。シールが４・８・12種そろうと、１行ずつ読める。[書いた子, 顔, 本文]
const diary=[
 [[0,3,'ふるさとは、もう砂の色だった。種をひとつだけ、借りた。'],[1,2,'くさをまいた。つゆがのった。つめたくて、ちょっと泣いた。'],[2,1,'風車がまわった。風が、草のにおいをおぼえてた。']],
 [[2,0,'浜まで草がない。船乗りさんは、海のほうを見て話す。'],[0,5,'カラスさんの足、砂だらけ。どこへ行ってるんだろう。'],[1,6,'灯台のまわりだけ、みどりになった。だれかが、まいてる。']],
 [[1,8,'雪の下に、青い芽。寒くても、ねてるだけなんだって。'],[2,3,'ヌシが種を抱いてた。なくすのが、こわかったんだね。'],[0,6,'夜中、カラスさんが畑にいた。声は、かけなかった。']],
 [[0,2,'ちょうちんの下で、飴をはんぶんこ。３匹だから、もめた。'],[1,5,'草原は、ある晩まるごと空へ上ったんだって。'],[2,1,'また「トン」って音。あの音がすると、草が顔をあげる。']],
 [[2,5,'ほんとうに、あった。空の上の草原。'],[0,8,'ここの種が下におちて、町になったんだって。'],[1,2,'下を見た。ぼくらの歩いたところが、みどりだった。']]
]
const tint={saved:['#ffe3a4','#f7b46a'],old:['#c8d99a','#8fae6b'],thousand:['#8d7bb4','#d9a7b4'],world:['#bfe4c3','#6fae86'],seven:['#fff2b4','#ffc95e'],freeze:['#cfeaff','#8cbbe6'],rush:['#ffe08a','#ff9b6b'],back:['#5d4a78','#e58f6c'],trip:['#ffd9d0','#f3a99a'],paid:['#dcd2ea','#a99ac6'],tough:['#b7c5dd','#7d8bb0'],flee:['#2f2b55','#6a5b8f']}
let s,tab,pick=null,drawn='',fresh=[],wet=[]
const kinds=t=>Array.from({length:stickers.size},(_,i)=>i).filter(i=>stickers.best(s.album[t+'-'+i])>=0)
// 前に見たときから増えたシールは、開いたときに、ぺたっと貼られる
const memory={
 get(){try{return JSON.parse(localStorage.getItem('stuck'))}catch{return null}},
 set(v){try{localStorage.setItem('stuck',JSON.stringify(v))}catch{}}
}
function peel(){
 const old=memory.get(),keys=Object.keys(s.album).filter(k=>stickers.best(s.album[k])>=0)
 const here=keys.filter(k=>k.startsWith(tab+'-')),seen=old&&here.filter(k=>old.includes(k))
 fresh=old?here.filter(k=>!old.includes(k)).map(k=>+k.split('-')[1]):[]
 wet=old?[4,8,12].map((n,i)=>seen.length<n&&here.length>=n?i:-1).filter(i=>i>=0):[]
 // ほかの町の新しいシールは、その町を開くまで取っておく
 memory.set(old?[...old.filter(k=>keys.includes(k)&&!here.includes(k)),...here]:keys)
}
function tabs(){
 $('tabs').replaceChildren(...[...stickers.towns,{name:'思い出'}].map((t,i)=>{
  const b=document.createElement('button'),open=i===last||i<s.far||kinds(i).length>0
  b.style.background=colors[i];b.disabled=!open
  b.title=open?t.name:'まだ見ぬ町';b.setAttribute('aria-label',b.title)
  b.innerHTML=i===last?'<svg viewBox="0 0 100 100"><g stroke="#43281c" stroke-width="5" stroke-linejoin="round"><path fill="#fffdf6" d="M14 14H86V92H14Z"/><path fill="#9bd3e4" d="M24 24H76V68H24Z"/><path fill="#83bd62" d="M24 68V56Q38 44 52 56T76 50V68Z"/></g></svg>':stickerArt.marks[i]
  b.setAttribute('aria-pressed',i===tab)
  b.onclick=()=>open_(i)
  return b
 }))
}
function open_(i){
 tab=i;pick=null;if(i<last)peel();else{fresh=[];wet=[]}
 render()
 const p=$('page');p.classList.remove('turn');void p.offsetWidth;p.classList.add('turn')
}
function cell(parent,cls,html,i,label){
 const b=document.createElement('button')
 b.className=cls;b.innerHTML=html;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',i===pick)
 b.style.cssText='--i:'+Math.max(0,fresh.indexOf(i))
 b.onclick=()=>{pick=pick===i?null:i;fresh=[];wet=[];render()}
 parent.append(b)
 return b
}
function seals(row,pips){
 $('seals').innerHTML=stickers.finishes.map((f,i)=>'<div class="seal k'+i+(row[i]?'':' zero')+'" title="'+f+'"><i>'+row[i]+'</i><div class="pips">'+(pips&&i<3?[0,1,2,3].map(k=>'<u'+(k<row[i]?' class="on"':'')+'></u>').join(''):'')+'</div></div>').join('')
}
function town(){
 const got=kinds(tab),t=stickers.towns[tab]
 $('scene').innerHTML=albumScene.draw(tab,got.length)
 $('count').innerHTML=got.length+' <small>/ '+stickers.size+'</small>'
 // 消印。来たことのある町にだけ
 $('post').innerHTML=tab<s.far?'<svg viewBox="0 0 80 80"><g fill="none" stroke="#a8433a" stroke-width="3"><circle cx="40" cy="40" r="35"/><circle cx="40" cy="40" r="25" stroke-width="1.6"/><path stroke-width="2" d="M17 33H63M17 48H63"/></g><g fill="#a8433a" font-family="Zen" font-weight="700" text-anchor="middle"><text x="40" y="45" font-size="13">'+t.name.replace('の町','')+'</text><text x="40" y="29" font-size="9">草</text><text x="40" y="60" font-size="9">'+(tab+1)+'</text></g></svg>':''
 const grid=$('grid');grid.replaceChildren()
 for(let i=0;i<stickers.size;i++){
  const row=s.album[tab+'-'+i],top=stickers.best(row),has=top>=0
  const b=cell(grid,(has?'':'none')+(fresh.includes(i)?' new':'')+(!has&&tab===3&&i<4?' dusk':''),stickerArt.town(tab,i,Math.max(0,top)),i,has?stickers.info(tab,i).name:'まだ持っていないシール')
  b.style.setProperty('--r',[-5,3,-2,6,4,-4,5,-3,-3,5,-5,2][(i+tab*5)%12]+'deg')
  b.style.setProperty('--y',[3,-4,5,-2,-5,4,-3,5,2,-4,3,-2][(i+tab*3)%12]+'px')
  if(i>=9)b.style.setProperty('--w','88px')
 }
 const row=pick===null?null:s.album[tab+'-'+pick]
 $('name').textContent=pick===null?'この町のシール':row?stickers.info(tab,pick).name:'？？？'
 seals(pick===null?[0,1,2,3].map(f=>got.reduce((n,i)=>n+s.album[tab+'-'+i][f],0)):row||[0,0,0,0],pick!==null&&!!row)
 $('diary').innerHTML=diary[tab].map(([h,p,text],i)=>{
  const read=got.length>=4*(i+1)
  return '<div class="entry'+(read?'':' shut')+(wet.includes(i)?' wet':'')+'">'+stickerArt.hero(h,read?p:0)+(read?text:'')+'</div>'
 }).join('')
}
function memories(){
 $('scene').innerHTML=albumScene.string;$('post').innerHTML=''
 const n=stickers.memos.filter(m=>s.memos[m.id]).length
 $('count').innerHTML=n+' <small>/ '+stickers.memos.length+'</small>'
 const grid=$('grid');grid.replaceChildren()
 stickers.memos.forEach((m,i)=>{
  const [a,b]=tint[m.id]
  const el=cell(grid,s.memos[m.id]?'':'none','<i class="peg"></i><div class="shot"><div style="--a:'+a+';--b:'+b+'">'+stickerArt.photo(m.id)+'</div><small>'+m.name.replace('くさ回しで','')+'</small></div>',i,m.name)
  el.style.setProperty('--r',[-3,2,-1,3,2,-2,3,-3,-2,3,-3,1][i]+'deg')
 })
 $('name').textContent=pick===null?'３匹の写真':stickers.memos[pick].name;$('seals').innerHTML=''
 const t=stickers.tally(s)
 $('diary').innerHTML=[['歩いた町',s.far],['返した',s.dun+' <small>回</small>'],['いちばん返せた旅',s.best+' <small>回</small>'],['夜逃げ',s.flights+' <small>回</small>']].map(([k,v])=>'<div class="trail">'+k+'<b>'+v+'</b></div>').join('')+'<div id="rest">'+[1,0,2].map(h=>stickerArt.hero(h,8)).join('')+'</div>'
 return t
}
function render(){
 const t=stickers.tally(s),memo=tab===last
 const key=JSON.stringify([tab,pick,s.album,s.memos,s.town,s.dun,s.best,s.flights,fresh])
 if(key===drawn)return
 drawn=key
 document.body.classList.toggle('memories',memo)
 $('where').textContent=memo?'思い出':stickers.towns[tab].name
 tabs();memo?memories():town()
 $('life').innerHTML='<span>あつめた絵柄<b>'+t.kinds+'</b> / '+t.kindsMax+'</span><span>仕上げちがい<b>'+t.all+'</b> / '+t.allMax+'</span>'
}
mate.listen(data=>{
 const old=s;s=data
 const entered=s.view==='album'&&old?.view!=='album'
 if(!old||old.town!==s.town)tab=stickers.page(s)
 if(entered)open_(tab)
 else if(!old||s.view==='album')render()
})
