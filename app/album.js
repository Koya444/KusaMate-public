'use strict'
const $=id=>document.getElementById(id),num=n=>n.toLocaleString()
let s,tab,pick,drawn=''
const last=stickers.towns.length
function render(){
 const t=stickers.tally(s),need=debt.bill(s)
 $('tally').textContent=t.kinds+' / '+t.kindsMax+' 種　仕上げ '+t.all+' / '+t.allMax
 $('life').innerHTML=[[s.town+'つ目','いまの町'],[s.dun+' 回','耐えた回数'],[s.best+' 回','最高記録'],[num(need),'返済まで '+debt.left(s)+'回']].map(([a,b])=>'<div><small>'+b+'</small>'+a+'</div>').join('')
 const key=JSON.stringify([tab,pick,s.album,s.memos,s.town,s.dun,s.packed])
 if(key===drawn)return
 drawn=key
 $('tabs').replaceChildren(...[...stickers.towns.map(x=>x.name.replace('の町','')),'記念'].map((name,i)=>{
  const b=document.createElement('button'),open=i===last||i<s.town
  b.textContent=open?name:'？？？';b.disabled=!open;b.setAttribute('aria-pressed',i===tab)
  b.onclick=()=>{tab=i;pick=null;render()}
  return b
 }))
 const memo=tab===last,rows=memo?stickers.memos.map(m=>({name:m.name,has:s.memos[m.id],art:()=>stickerArt.memo(m.id)})):Array.from({length:stickers.size},(_,i)=>{
  const row=s.album[tab+'-'+i],top=stickers.best(row)
  return {name:stickers.info(tab,i).name,has:top>=0,row,art:()=>stickerArt.town(tab,i,top)}
 })
 $('where').textContent=memo?'思い出のページ':stickers.towns[tab].name
 $('count').textContent=rows.filter(r=>r.has).length+' / '+rows.length
 $('grid').replaceChildren(...rows.map((r,i)=>{
  const b=document.createElement('button')
  b.innerHTML=(r.has?r.art():'<div class="hole">？</div>')+'<small>'+(r.has||memo?r.name:'？？？')+'</small>'
  b.setAttribute('aria-pressed',i===pick)
  b.onclick=()=>{pick=i;render()}
  return b
 }))
 const r=rows[pick]
 const next=stickers.towns[s.town%last].name
 const route=s.packed?'温泉旅行の準備完了！　次は'+next+'へ。':'あと'+(debt.tripAt-s.dun%debt.tripAt)+'回返済で、温泉旅行 → '+next+'へ。'
 $('detail').textContent=!r?(memo?'遊んだ証。夜逃げしても、ずっと残ります。':route+'同じ仕上げを４枚集めると１つ上の仕上げに。'):!r.has?'まだ持っていません':memo?r.name+' の記念シール':r.name+'　'+stickers.finishes.map((f,i)=>f+' '+r.row[i]).join('　')
}
mate.listen(data=>{
 const first=!s||s.town!==data.town
 s=data
 if(first){tab=stickers.page(s);pick=null}
 render()
})
