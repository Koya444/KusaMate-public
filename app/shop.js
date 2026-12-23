const $=id=>document.getElementById(id)
const names=['もこ','カッパ','くるり']
const portrait=h=>'<img alt="" src="cast/'+['Moko','Pappa','Kururi'][h]+'/01_base.png">'
const item=id=>gear.items.find(it=>it.id===id)
let s,pick,trying=false,message=''
// 夜逃げで装備が変わったら、選び直す
function buttons(el,rows,fn,selected){
 el.replaceChildren(...rows.map((html,i)=>{
  const b=document.createElement('button')
  b.innerHTML=html
  if(selected!==undefined)b.setAttribute('aria-pressed',i===selected)
  b.onclick=()=>fn(i)
  return b
 }))
}
let charmView=false,gemView=false,focusGem=0
function showGem(id){
 charmView=false;gemView=true;focusGem=id;trying=false;render()
}
function renderGems(){
 const v=gear.gem(s,focusGem),h=s.hero,held=s.socket[h],last=s.find
 $('lastGem').textContent=last?'前回　'+gear.gems[last.id].name+' '+gear.ranks[last.rank]+(last.dust?'  ◆＋'+last.dust:''):'討伐で魔石を入手'
 $('dust').textContent='◆ 結晶 '+s.dust
 buttons($('stones'),gear.gems.map(({id,name})=>{
  const g=gear.gem(s,id)
  return '<span>'+wearArt.jewel(id)+'</span>'+name+'<small>'+(g?(id===held?'装備中 ':'')+gear.ranks[g.rank]+' ＋'+g.plus:'未入手')+'</small>'
 }),showGem,focusGem)
 ;[...$('stones').children].forEach((btn,i)=>btn.className=s.stones[i]?'quality'+s.stones[i].rank:'unknown')
 const spec=gear.gems[focusGem],source=['ワルカブ','ドクダケ','ヌシ（CZ）'][focusGem>>1]
 $('stoneInfo').textContent=spec.effect+(v?' ＋'+v.power:'')+'　／　入手先　'+source
 const bar=$('gemActions')
 bar.replaceChildren()
 if(!v)return
 const on=held===focusGem,cost=gear.costGem(v)
 buttons(bar,[on?'外す':'装備する',cost?'研磨　◆ '+cost:'研磨 MAX'],i=>mate.act({type:i?'polish':on?'removeGem':'socket',hero:h,gem:focusGem,rank:v.rank,plus:v.plus}))
 bar.lastChild.disabled=!cost||s.dust<cost
}
function renderCharms(){
 const bar=$('charms')
 buttons(bar,gear.charms.map(({name,effect,key,price},i)=>'<b>'+(i?'🔔':'🧧')+'</b><span>'+name+'<small>'+effect+'</small></span><strong>'+(s[key]?'準備済み':price+' くさ')+'</strong>'),i=>mate.act({type:'charm',key:gear.charms[i].key}))
 gear.charms.forEach(({key,price},i)=>bar.children[i].disabled=!!s[key]||s.grass<price)
 const note=document.createElement('p')
 note.textContent='各１個まで。対象の敵が決まると自動で使います。'
 bar.append(note)
}
function select(slot){
 charmView=slot===4
 if(charmView){gemView=trying=false;return render()}
 if(slot===3)return showGem(s.find?.id??s.socket[s.hero]??0)
 gemView=false
 pick=item(s.outfits[s.hero][slot])||gear.items.find(it=>it.slot===slot)
 trying=false;message='';render()
}
function render(){
 const h=s.hero,set=s.outfits[h],{slot,id,name,when,power}=pick
 const lv=s.levels[id]||0,on=set[slot]===id,price=gear.cost(pick,lv)
 const preview=[...set]
 if(trying)preview[slot]=id
 buttons($('heroes'),names.map((n,i)=>portrait(i)+n),i=>mate.act(i),h)
 $('doll').innerHTML=portrait(h)+wearArt.outfit(h,0,preview,s.levels,gear.gem(s))
 $('badge').textContent=trying&&!on?'試着中 ・ '+names[h]:names[h]+' の装備'
 buttons($('list'),preview.map((v,i)=>v?'<span>'+wearArt.svg(v,s.levels[v])+'</span>'+item(v).name:'<span>＋</span>'+gear.slots[i]+'なし'),select)
 const stone=gear.gem(s)
 if(stone&&!trying)$('badge').textContent=names[h]+' ・ '+stone.name
 $('badge').onclick=()=>showGem(stone?.id??s.find?.id??0)
 buttons($('slots'),[...gear.slots,'◆ 魔石','お守り'],select,charmView?4:gemView?3:slot)
 $('regular').hidden=gemView||charmView
 $('cabinet').hidden=!gemView
 $('charms').hidden=!charmView
 if(charmView)return renderCharms()
 if(gemView)return renderGems()
 const rows=gear.items.filter(i=>i.slot===slot)
 buttons($('cards'),rows.map(it=>{
  const l=s.levels[it.id]
  return '<span>'+wearArt.svg(it.id,l)+'</span>'+it.name+'<small>'+(l?(it.id===set[slot]?'装備中 ・ ':'')+'Lv.'+l:it.price+' くさ')+'</small>'
 }),i=>{pick=rows[i];trying=true;message='';render()},rows.indexOf(pick))
 $('title').textContent=name
 $('level').textContent=lv?'Lv.'+lv+' / 5':'未購入'
 $('effect').textContent=when+'　＋'+power*(lv||1)+' くさ'+(lv&&lv<5?'　→　強化後 ＋'+power*(lv+1)+' くさ':'')
 const stats=l=>{const v=gear.stats(id,l);return '攻撃 '+v.atk+'　防御 '+v.def}
 $('stats').textContent=stats(lv||1)+(lv&&lv<5?'　→　強化後 '+stats(lv+1):'')
 const bar=document.querySelector('#regular footer')
 const labels=lv?[on?'外す':'装備する',lv===5?'最大レベル':'強化　'+price+' くさ']:['購入して装備　'+price+' くさ']
 buttons(bar,labels,i=>mate.act({type:!lv?'buy':i?'up':on?'off':'wear',id,lv,hero:h}))
 bar.lastChild.disabled=lv===5||s.grass<price
 $('msg').textContent=message||(lv<5&&s.grass<price?'あと '+(price-s.grass)+' くさで'+(lv?'強化':'購入')+'できます':'購入と強化は3匹で共有 ・ 着こなしは1匹ずつ保存')
}
mate.listen(data=>{
 const old=s
 s=data
 $('money').textContent=s.grass.toLocaleString()+' くさ'
 if(old&&old.town!==s.town)return select(pick?.slot||0)
 if(charmView){
  if(old.hero!==s.hero||old.grass!==s.grass||old.fang!==s.fang||old.lure!==s.lure)render()
  return
 }
 if(gemView){
  if(old.hero!==s.hero||old.find?.spin!==s.find?.spin||s.event==='gear'||s.event==='rejected')render()
  return
 }
 if(!old||old.hero!==s.hero)return select(pick?.slot||0)
 if(s.event==='gear'){
  trying=false
  message=old.levels[pick.id]!==s.levels[pick.id]&&old.levels[pick.id]?'強化しました！':s.outfits[s.hero][pick.slot]===pick.id?'装備しました！':'外しました'
 }else if(s.event==='rejected')message=s.err||'残高と装備を確認してください'
 else if(old.grass===s.grass)return
 else if(!message&&old.grass>=gear.cost(pick,s.levels[pick.id]||0))return
 else message=''
 render()
})
