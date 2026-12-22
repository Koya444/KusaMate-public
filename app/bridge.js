const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('mate',{act:a=>ipcRenderer.send('action',a),listen:cb=>ipcRenderer.on('data',(_,s)=>cb(s))})
