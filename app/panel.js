const mate={
 act:action=>parent.postMessage({action},'*'),
 listen:cb=>window.addEventListener('message',e=>{if(e.source===parent&&e.data?.state)cb(e.data.state)})
}
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.querySelector('dialog[open]'))mate.act('mini')
})
