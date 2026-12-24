(()=>{
 const workspace=document.getElementById('workspace')
 const pages=[...workspace.querySelectorAll('iframe')]
 const tabs=[...workspace.querySelectorAll('[data-view]')]
 let current
 for(const tab of tabs)tab.onclick=()=>mate.act(tab.dataset.view)
 window.addEventListener('message',event=>{
  if(!pages.some(frame=>frame.contentWindow===event.source&&!frame.hidden)||workspace.hidden)return
  let a=event.data?.action
  // 写真は、窓の中での場所に直して本体へ渡す
  if(a?.type==='photo'){const r=pages.find(f=>f.contentWindow===event.source).getBoundingClientRect();a={...a,x:a.x+r.left,y:a.y+r.top}}
  if(a!==undefined)mate.act(a)
 })
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!workspace.hidden)mate.act('mini')
 })
 mate.listen(data=>{
  if(current!==data.view){
   current=data.view
   workspace.hidden=current==='mini'
   document.body.classList.toggle('expanded',!workspace.hidden)
   for(const tab of tabs)tab.setAttribute('aria-pressed',tab.dataset.view===current)
   for(const frame of pages)frame.hidden=frame.id!==current+'Page'
   if(workspace.hidden)window.focus()
  }
  for(const frame of pages)frame.contentWindow.postMessage({state:data},'*')
 })
})()
