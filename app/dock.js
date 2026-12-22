(()=>{
 const workspace=document.getElementById('workspace')
 const pages=[...workspace.querySelectorAll('iframe')]
 const tabs=[...workspace.querySelectorAll('[data-view]')]
 let current
 for(const tab of tabs)tab.onclick=()=>mate.act(tab.dataset.view)
 window.addEventListener('message',event=>{
  if(!pages.some(frame=>frame.contentWindow===event.source&&!frame.hidden)||workspace.hidden)return
  if(event.data?.action!==undefined)mate.act(event.data.action)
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
