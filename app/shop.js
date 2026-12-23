'use strict'
const $=id=>document.getElementById(id),num=n=>n.toLocaleString()
const names=['もこ','カッパ','くるり']
const portrait=h=>'<img alt="" src="cast/'+['Moko','Pappa','Kururi'][h]+'/01_base.png">'
const item=id=>gear.items.find(it=>it.id===id)
// 店主のひとこと。数字は紙の札に、品の来歴は店主の口から
const lore={
 straw:'夏のにおいが、まだ残っとるよ。',cap:'探検家のおじさんが置いてったんだ。',crown:'流れ星がさめるまで、三晩まったよ。',
 sickle:'研いだばっかり。指、気をつけてな。',rod:'水をやると、春に咲くんだ。',blade:'朝いちばんの日なたで打った剣だ。',
 hood:'朝つゆの町の子は、みんなこれさ。',captain:'波に三度さらわれて、三度もどった帽子だ。',knit:'雪んこのばあさまが、ひと冬で編んだ。',fox:'夜市のくじの、一等だったんだよ。',cloud:'ちぎった雲だ。洗うと雨になるぞ。',
 mill:'風のない日は、自分でまわるんだ。',anchor:'漁師が三人がかりで運んできた。',icicle:'夏まで溶けん。ふしぎだろ。',candy:'なめるなよ。なめたな？',rainbow:'雨あがりの橋を、ひとかけもらった。',
 clover:'さがすと無い。昼寝すると見つかる。',shell:'耳にあててごらん。波がおる。',bunny:'寒いと、ちょっと太るんだ。',lantern:'中の火は、ほたるの引っこし先さ。',stardust:'流れ星の、こぼれたところ。',
 acorn:'森でいちばん大きな、どんぐりのぼうしさ。',leafsword:'若葉のうちに研ぐと、よう切れる。',sunflower:'曇りの日も、お日さまを向いとるよ。',
 morning:'朝つゆのついた、すみれを摘んでな。',wheat:'麦畑のかかしが、ゆずってくれた。',feather:'ひろうと、いい知らせが来るんだ。',
 conch:'かぶると、波の音がするよ。',coral:'嵐の次の日、浜に刺さっとった。',pearl:'ひらくと、海の色がするよ。',
 earflap:'耳まで、ぬくぬくだよ。',snowstaff:'とけない雪のひとひらを、つけてある。',pinecone:'雪がふると、かさを閉じるんだ。',
 flowerhat:'踊りの列の、先頭がかぶるやつだ。',uchiwa:'あおぐと、笛の音がしてな。',goldfish:'七回しくじって、やっとすくった。',
 moon:'満月の晩だけ、ちょっと重いよ。',moonsickle:'空を刈ると、星が落ちるって話だ。',dewdrop:'虹の根っこで、ひと晩待ったんだ。',
 bow:'木いちごで染めたんだ。甘いにおいだろ。',bell:'鳴ると、なぜかいいことがある。',bag:'リスのおばあさんの手縫いだよ。'
}
const stoneLore=['ワルカブの牙の奥で光っとった石だ。','カブ畑の底から出る、かたい石。','ドクダケの森の、古い樹液だよ。','月の晩に、きのこの傘にたまるんだ。','ヌシの切り株の、年輪のまんなか。','ヌシが百年かけて育てた石だ。']
const charmLore=['ヌシに会う前に、にぎっておきな。','鳴らすと、金色のやつが寄ってくる。']
const nut='<path fill="#c98747" d="M10 8Q3 12 5 19Q7 25 10 27Q13 25 15 19Q17 12 10 8Z"/><path fill="#7b4c2b" d="M2 11Q2 4 10 4Q18 4 18 11Q10 14 2 11Z"/><path d="M10 4V1"/>'
const leaf='<svg viewBox="0 0 24 24"><path fill="#8cc95a" stroke="#365a2b" stroke-width="2" d="M3 21Q1 4 21 3Q23 20 7 18L3 21Z"/></svg>'
const bundle='<svg viewBox="0 0 220 66" preserveAspectRatio="none"><g stroke="#2f4d24" stroke-width="3" stroke-linejoin="round"><path fill="#5b9a45" d="M10 34Q2 18 22 13Q42 4 70 9Q110 2 148 9Q184 3 203 15Q220 22 210 36Q217 52 196 56Q160 63 118 58Q70 64 34 57Q8 55 10 34Z"/><path fill="none" stroke="#83c065" d="M22 26Q60 13 98 19M126 17Q166 11 200 24M24 46Q58 54 92 49M132 51Q170 54 200 44"/></g></svg>'
const charmArt=['<svg viewBox="0 0 40 60"><g stroke="#43281c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M20 0V12" fill="none" stroke="#d9b36a"/><path fill="#c9483f" d="M8 18L13 11H27L32 18V54H8Z"/><path fill="#fff3d0" d="M14 25H26V47L20 40L14 47Z"/><path fill="none" stroke="#f3c95b" d="M13 18H27"/></g></svg>',
 '<svg viewBox="0 0 40 60"><g stroke="#43281c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M20 0V14" fill="none" stroke="#d7584a" stroke-width="4"/><path fill="#ffce43" d="M20 14Q33 14 34 35L38 46H2L6 35Q7 14 20 14Z"/><path fill="#fff0a8" stroke="none" d="M12 34Q12 21 18 19Q15 26 16 35Z"/><circle cx="20" cy="49" r="5" fill="#e08a2c"/></g></svg>']
// 町ごと、返した回数ごとに、店主が少しずつ話す。なぜくさなのか、カラスは何をしているのか
const tales=[
 ['くさをひと束まくとな、土が手のひらぶん、生き返るんだ。','きみらかい、カラスに「さいごの種」を借りたのは。','みどりの道がつながりゃ、となり町まで歩けるよ。'],
 ['ここも昔は、浜までずっと草っぱらさ。','誰かがトンと鳴らすと、草が目をさます。誰なんだろうね。','カラスの足、いつも泥だらけだろ。'],
 ['雪の下でも、まいた草は生きとるよ。','ヌシはね、枯れる前の種を抱いて離さないんだ。','ゆうべ、カラスが畑をたがやしとった。ないしょだよ。'],
 ['昔の草原は、まるごと空へのぼったって話だ。','化かしたお金じゃないよ。くさは、くさだから。','取り立てたくさかい？ 全部、土にまいとるよ。'],
 ['下を見てごらん。歩いた道が、みどりだ。','ここが、はじまりの草原のはしっこさ。','また種を借りるのかい。下はまだ、広いもんな。']
]
// 「トン」の言い伝え。景色が変わるたびに、一度だけ続きを話してくれる
const hints=['','草が枯れると、空から「トン」が来る。古い言い伝えさ。','町はずれの石はね、「トン」の姿だって話だよ。','空にも、あの形。昔の者は、あれを見て石を彫ったのかね。','トンと鳴るたび、石が光るんだ。言い伝えは、ほんとかもな。','……おや。言い伝えの「トン」は、あんただったのかい。']
const tale=()=>{
 const n=ton.stage(s)
 if(n&&+(localStorage.getItem('tonHeard')||0)<n){localStorage.setItem('tonHeard',n);return hints[n]}
 return tales[(s.town-1)%5][s.dun%3]
}
const places=['朝つゆの町','潮かぜの町','こな雪の町','夜市の町','雲の上の町']
let s,pick,line='',mood='calm',calm,own=false,unpack=false
const same=(a,b)=>a&&b&&a.t===b.t&&a.id===b.id
function button(parent,cls,html,on,fn,label){
 const b=document.createElement('button')
 b.className=cls;b.innerHTML=html
 if(on!==null)b.setAttribute('aria-pressed',!!on)
 if(label)b.setAttribute('aria-label',label)
 b.onclick=fn;parent.append(b)
 return b
}
function choose(p){
 pick=p;line='';mood='calm';render()
 $('card').classList.remove('flip');void $('card').offsetWidth;$('card').classList.add('flip')
}
// つづら：持っている装備を全部ならべる
function bins(){
 const set=s.outfits[s.hero]
 $('shelves').replaceChildren(...[0,1,2].map(slot=>{
  const row=document.createElement('div')
  row.className='bin s'+slot
  for(const it of gear.items.filter(i=>i.slot===slot)){
   const lv=s.levels[it.id]||0
   button(row,(lv?'':'none')+(set[slot]===it.id?' worn':''),'<span>'+wearArt.svg(it.id,lv)+'</span>'+(lv?'<em>'+'★'.repeat(lv)+'</em>':''),same(pick,{t:'item',id:it.id}),()=>choose({t:'item',id:it.id}),lv?it.name:'まだ見ぬ品')
  }
  return row
 }))
}
function wares(){
 $('basket').setAttribute('aria-pressed',own);document.body.classList.toggle('own',own)
 if(own)return bins()
 const set=s.outfits[s.hero],fresh=unpack;unpack=false
 $('shelves').replaceChildren(...[0,1,2].map(slot=>{
  const row=document.createElement('div')
  row.className='shelf'+(fresh?' new':'')
  s.market.ids[slot].map(item).forEach((it,i)=>{
   const lv=s.levels[it.id]||0,worn=set[slot]===it.id,deal=gear.offer(s,it)
   const tag=worn?'<div class="tag worn">着用中</div>':lv?'<div class="tag own">'+'★'.repeat(lv)+'</div>':'<div class="tag'+(deal.hot?' hot':'')+(s.grass<deal.price?' poor':'')+'">'+(deal.hot?'<s>'+it.price+'</s>':'')+deal.price+'</div>'
   const b=button(row,'ware s'+slot+(worn?' out':'')+(deal.hot&&!lv?' deal':''),'<span>'+wearArt.svg(it.id,lv||deal.lv)+'</span>'+tag,same(pick,{t:'item',id:it.id}),()=>choose({t:'item',id:it.id}),it.name)
   b.style.setProperty('--r',[-3,2,-1.5][(i+slot)%3]+'deg')
  })
  return row
 }))
}
function tray(){
 const el=$('tray');el.replaceChildren()
 gear.gems.forEach(({id,name})=>{
  const g=gear.gem(s,id)
  button(el,(g?'r'+g.rank:'none')+(s.socket[s.hero]===id?' set':''),'<span>'+wearArt.jewel(id)+'</span>',same(pick,{t:'gem',id}),()=>choose({t:'gem',id}),name)
 })
}
function hooks(){
 const el=$('hooks');el.replaceChildren()
 gear.charms.forEach(({name,key},i)=>button(el,'charm c'+i+(s[key]?' have':''),charmArt[i],same(pick,{t:'charm',id:i}),()=>choose({t:'charm',id:i}),name))
}
function shown(rows){
 $('deal').replaceChildren()
 for(const [kind,text,cost,off,op] of rows){
  if(kind==='best'){const d=document.createElement('div');d.className='best';d.textContent=text;$('deal').append(d);continue}
  const b=button($('deal'),kind,(kind==='pay'?bundle:'')+text+(cost?'<small>'+cost+'</small>':''),null,()=>mate.act(op))
  b.disabled=!!off
 }
}
function card(big,cls,name,effect,stats,level,max){
 $('big').className=cls;$('big').innerHTML=big
 $('name').textContent=name;$('effect').innerHTML=effect;$('stats').innerHTML=stats
 $('nuts').innerHTML=Array.from({length:max},(_,i)=>'<svg class="'+(i<level?'':'no')+'" viewBox="0 0 20 28" stroke="#43281c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+nut+'</svg>').join('')
}
const short=price=>s.grass<price
function showItem(){
 const it=item(pick.id),lv=s.levels[it.id]||0,deal=gear.offer(s,it)
 if(!lv&&!deal){
  card('<div class="dim">'+wearArt.svg(it.id,0)+'</div>','s'+it.slot,'？？？',it.town===undefined?'ぽんの店の定番':places[it.town]+'の名物','',0,0)
  shown([['best','そのうち、棚に並ぶ']])
  return 'それはまだ、うちに来とらんなあ。'
 }
 const on=s.outfits[s.hero][it.slot]===it.id,price=lv?gear.cost(it,lv):deal.price,next=lv&&lv<5,at=lv||deal.lv
 const now=gear.stats(it.id,at),up=gear.stats(it.id,lv+1),arrow=(a,b)=>a+(next&&b!==a?' <i>→ '+b+'</i>':'')
 card(wearArt.svg(it.id,at),'s'+it.slot,it.name,({'７が揃ったら':'777で','ふだんの回転':'ふだん'}[it.when]||it.when.replace('が出たら','で'))+' ＋'+arrow(it.power*at,it.power*(lv+1))+' くさ','攻撃 '+arrow(now.atk,up.atk)+'　防御 '+arrow(now.def,up.def),lv||(at>1?at:0),5)
 const base={id:it.id,lv,hero:s.hero},rows=[]
 if(lv)rows.push(['wear',on?'はずす':'着ける','',false,{...base,type:on?'off':'wear'}])
 if(lv===5)rows.push(['best','これ以上は鍛えられない逸品'])
 else rows.push(['pay',short(price)?'あと '+num(price-s.grass)+' くさ':lv?'鍛えてもらう':'これをください',short(price)?'':num(price)+' くさ',short(price),{...base,type:lv?'up':'buy',price}])
 shown(rows)
 return lore[it.id]
}
function showGem(){
 const spec=gear.gems[pick.id],v=gear.gem(s,pick.id),on=s.socket[s.hero]===pick.id
 card('<div class="'+(v?'':'dim')+'">'+wearArt.jewel(pick.id)+'</div>','gem',v?spec.name:'？？？',v?spec.effect+' ＋'+v.power:'まだ見ぬ石','結晶 '+s.dust+'こ'+(v?'　'+gear.ranks[v.rank]:''),v?v.plus:0,v?3:0)
 const op={hero:s.hero,gem:pick.id,rank:v?.rank,plus:v?.plus},rows=[]
 if(v){
  const cost=gear.costGem(v)
  rows.push(['wear',on?'はずす':'身につける','',false,{...op,type:on?'removeGem':'socket'}])
  rows.push(cost?['pay','磨いてもらう','結晶 '+cost+'こ',s.dust<cost,{...op,type:'polish'}]:['best','曇りひとつない輝き'])
 }else rows.push(['best',['ワルカブ','ドクダケ','ヌシ'][pick.id>>1]+'が持っているらしい'])
 shown(rows)
 return stoneLore[pick.id]
}
function showCharm(){
 const it=gear.charms[pick.id],have=!!s[it.key]
 card(charmArt[pick.id],'charm',it.name,['次のヌシ戦で攻撃 ＋15','黄金獣が２倍あらわれる'][pick.id],['出会うと、ひとりでに使う','戦い ＋2G　傷は１回6まで'][pick.id],0,0)
 shown([have?['best','懐にしまってある']:['pay',short(it.price)?'あと '+num(it.price-s.grass)+' くさ':'これをください',short(it.price)?'':num(it.price)+' くさ',short(it.price),{type:'charm',key:it.key}]])
 return charmLore[pick.id]
}
function render(){
 const set=[...s.outfits[s.hero]]
 const it=pick.t==='item'&&item(pick.id),trying=it&&set[it.slot]!==it.id&&(s.levels[it.id]||gear.offer(s,it))
 if(trying)set[it.slot]=it.id
 wares();tray();hooks()
 $('doll').innerHTML=portrait(s.hero)+wearArt.outfit(s.hero,0,set,trying&&!s.levels[it.id]?{...s.levels,[it.id]:gear.offer(s,it).lv}:s.levels,gear.gem(s))
 $('trying').hidden=!trying
 $('heroes').replaceChildren()
 names.forEach((n,i)=>button($('heroes'),'',portrait(i),i===s.hero,()=>mate.act(i),n))
 const said=pick.t==='item'?showItem():pick.t==='gem'?showGem():showCharm()
 $('talk').textContent=line||said
 $('keeper').innerHTML=keeper(mood)
 $('money').textContent=num(s.grass)
}
function hop(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function react(m,text){
 mood=m;line=text
 clearTimeout(calm)
 calm=setTimeout(()=>{mood='calm';line='';render()},2600)
}
function pay(){
 $('fly').innerHTML=Array.from({length:9},()=>leaf).join('')
 ;[...$('fly').children].forEach((el,i)=>el.style.animationDelay=i*45+'ms')
 hop($('purse'),'pay')
}
const vine=()=>{
 let d='',x=0
 for(let i=0;i<19;i++){
  x=i*25;const y=8+7*Math.sin(i*1.9),drop=[0,3,9,17].includes(i)?34:0
  const lf=(a,b,r,c)=>'<path transform="translate('+a+' '+b+') rotate('+r+')" fill="'+c+'" d="M0 0Q-11 5 -7 16Q-2 15 0 21Q3 15 8 15Q11 4 0 0Z"/>'
  d+=lf(x,y,i*41%50-25,i%3?'#5e9449':'#7cb35a')+lf(x+12,y-4,i*67%60-30,'#4a7d3f')
  if(drop)d+='<path fill="none" d="M'+x+' '+y+'q6 14 0 '+drop+'"/>'+lf(x+2,y+15,55,'#7cb35a')+lf(x+1,y+23,-50,'#5e9449')+lf(x,y+33,4,'#8cc466')
 }
 return '<g stroke="#2b4527" stroke-width="2" stroke-linejoin="round">'+d+'</g>'
}
$('ivy').innerHTML=vine()
const greet=()=>choose({t:'item',id:s.market.hot?.id||s.outfits[s.hero].find(Boolean)||'straw'})
$('basket').onclick=()=>{own=!own;render()}
// つぎの荷が着くまで。数字は荷車の札に
function clock(){$('next').innerHTML='<svg viewBox="0 0 38 28"><g stroke="#2f1c12" stroke-width="3" stroke-linejoin="round"><path fill="#d9a35f" d="M4 5H27V19H4Z"/><path fill="#8cc95a" d="M8 5Q8 -1 14 4Q18 -2 23 5Z"/><path fill="none" d="M27 15H36"/><circle cx="15" cy="21" r="5.5" fill="#f3d9a4"/></g></svg>あと'+market.wait(Date.now())+'分'}
clock();setInterval(clock,5000)
mate.listen(data=>{
 const old=s
 s=data
 if(old&&old.town===s.town&&old.market.hour!==s.market.hour){
  unpack=true;own=false
  if(s.view==='shop'){react('joy','おっ、つぎの荷が着いたよ！');const l=line;greet();line=l;mood='joy'}
  else greet()
  return render()
 }
 if(!old||old.town!==s.town){unpack=true;react('calm',old?'おや、知らない町だねえ。':'いらっしゃい。ゆっくりしてきな。');const l=line;greet();line=l;return render()}
 if(s.view==='shop'&&old.view!=='shop'){react('calm',tale());clearTimeout(calm);return render()}
 if(old.hero!==s.hero){render();return hop($('doll'),'hop')}
 if(s.event==='gear'){
  const spent=old.grass>s.grass||old.dust>s.dust
  if(spent)react('joy',old.dust>s.dust?'ほれ、きらっきらだ。':pick.t==='item'&&old.levels[pick.id]?'うん、いい手ざわりになった。':'まいど！ 大事にしてやってな。')
  if(old.grass>s.grass)pay()
  render();return hop($('doll'),'hop')
 }
 if(s.event==='rejected'){react('sorry',s.err||'ごめんよ、もう一度たのむ。');return render()}
 if(old.grass!==s.grass||old.find?.spin!==s.find?.spin||old.dust!==s.dust||old.fang!==s.fang||old.lure!==s.lure)render()
})
