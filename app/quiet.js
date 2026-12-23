'use strict'
// The game clock and lottery stay in the main process. Only presentation changes.
function quietResult(s){
 if(s.hint)return {nap:'３匹のお昼寝',bath:'湯けむりの夜',gold:'金のトロフィー',rainbow:'虹のトロフィー',456:'＋456くさ',666:'＋666くさ'}[s.hint]
 const x=s.scene
 if(x){
  switch(x.type){
   case 'paid':return '返済済み　−'+x.cost.toLocaleString()
   case 'stand':return '最後の勝負'
   case 'trip':return x.destination?'温泉旅行 → '+x.destination:'温泉旅行'
   case 'flee':return '夜逃げ　'+stickers.towns[s.scene.to].name+'へ'
   case 'pack':return 'シール ＋'+x.got.length+'枚'+(x.cost?'　−'+x.cost.toLocaleString():'')
   case 'burnEnd':return 'くさ回し終了'
  }
 }
 if(s.notice==='upper')return '天穹草原 '+(s.entryG===0?'上限50G':'＋'+(s.entryG??5)+'G')+(s.converted?' ＋'+s.converted.toLocaleString()+'くさ':'')
 if(s.converted)return (s.added?'＋'+s.added+'G ':'')+'換算 ＋'+s.converted.toLocaleString()+'くさ'
 if(s.notice==='return')return 'AT復帰 '+s.at+'G'
 if(s.notice==='at')return '黄金草原 '+s.at+'G'
 if(s.notice==='failed')return 'CZ終了'
 if(s.added)return (s.notice==='rush'?'豊穣ラッシュ ':'')+'＋'+s.added+'G'
 if(s.notice==='curtain')return 'END'
 if(s.lastBattleSpin===s.spins&&s.fight){
  const f=s.fight
  if(f.status==='won')return '討伐成功'
  if(f.status==='lost')return f.king?'AT継続':'討伐失敗'
  if(f.missed)return 'MISS'
  return (f.special?f.move+' ':'')+'−'+f.damage
 }
 if(s.warn)return 'あと '+s.warn.toLocaleString()+' くさ'
 if(s.amount)return '＋'+s.amount.toLocaleString()+' くさ'
 return ''
}
if(typeof module!=='undefined')module.exports=quietResult
else {
 const badge=document.getElementById('quietNote')
 let off,rise
 function note(text,ms=0){
  clearTimeout(off)
  badge.hidden=!text
  badge.textContent=text
  if(ms)off=setTimeout(()=>note(''),ms)
 }
 mate.listen(s=>{
  document.body.classList.toggle('quiet',!!s.quiet)
  const p=s.pending
  const hint=s.quiet&&s.active&&p&&!p.replaying&&p.mode!=='freeze'?p.cue:0
  clearTimeout(rise)
  const left=p?.from?reelRules.rise-(Date.now()-s.started):0
  if(hint&&left>0){
   document.body.dataset.hint=p.from
   rise=setTimeout(()=>{document.body.dataset.hint=hint},left)
  }else document.body.dataset.hint=hint||''
  if(!s.quiet){note('');return}
  if(s.event==='quiet'){
   for(const a of document.getAnimations()){
    if(!(a instanceof CSSAnimation)&&!(a instanceof CSSTransition))a.cancel()
   }
   document.getElementById('cinema').replaceChildren()
   document.getElementById('magic').replaceChildren()
   document.getElementById('box').classList.remove('ice','back','hit')
  }
  if(!s.active||s.hush||s.rustle){note('');return}
  if(p?.mode==='freeze'&&!p.landed){
   const remaining=reelRules.ice.unlock-(Date.now()-s.started)
   if(remaining>0)note('フリーズ',remaining)
   else note('')
  }else if(p)note(p.replaying?'再始動':'')
  else if(['win','scene','open','reveal','uncover'].includes(s.event)){
   const text=quietResult(s)
   note(text,text?(s.hint||s.scene||s.notice==='upper'||s.notice==='at'?3600:1700):0)
  }else if(s.event==='quiet')note('演出控えめ',1500)
 })
}
