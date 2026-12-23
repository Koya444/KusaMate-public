'use strict'
const el=id=>document.getElementById(id)
const num=n=>n.toLocaleString('ja-JP'),signed=n=>(n>0?'+':'')+num(n)
const set=(id,v)=>{el(id).textContent=v}
const percent=(wins,total)=>total?(wins/total*100).toFixed(1)+'%':'—'
let data,mode=1,historyOpen=false
const chart=el('chart')
function plot(){
 const points=data.points,amount=points.at(-1)[mode]
 const color=amount<0?'#ff9c86':'#76efb6'
 el('amount').style.color=color
 el('amount').innerHTML=signed(amount)+' <small>くさ</small>'
 set('caption',mode===1?'集計開始時の所持数との差。装備購入・返済・夜逃げも含みます。':'リール配当・討伐報酬・おみやげなどの合計から、くさ回し代を引いた額。')
 const values=points.map(p=>p[mode])
 const high=Math.max(0,...values),low=Math.min(0,...values)
 const top=high||(!low?100:0),bottom=low
 const x=g=>59+328*g/Math.max(data.games,1),y=v=>10+99*(top-v)/(top-bottom)
 let svg=''
 for(const n of new Set([top,0,bottom])){
  const h=y(n)
  svg+='<path d="M59 '+h+'H387" stroke="'+(n===0?'#669788':'#2c5047')+'" stroke-dasharray="4 3"/>'
  if(!n||Math.abs(h-y(0))>13)svg+='<text x="53" y="'+(h+4)+'" text-anchor="end">'+num(n)+'</text>'
 }
 for(let i=0;i<=4;i++){
  if(data.games<4&&i!==0&&i!==4)continue
  const g=Math.round(data.games*i/4),v=x(g)
  if(i&&!g)continue
  svg+='<path d="M'+v+' 10V109" stroke="#284940"/><text x="'+v+'" y="126" text-anchor="'+(i===4?'end':'middle')+'">'+num(g)+'G</text>'
 }
 for(const [g] of data.recent){
  const v=x(g)
  svg+='<path fill="#ffdb85" d="M'+v+' 9l-4 -6h8Z"/>'
 }
 const line=points.map(([g,...rest])=>x(g)+','+y(rest[mode-1])).join(' ')
 svg+='<defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".3"/><stop offset="1" stop-color="'+color+'" stop-opacity=".04"/></linearGradient></defs>'
 svg+='<polygon fill="url(#fill)" points="59,'+y(0)+' '+line+' '+x(data.games)+','+y(0)+'"/><polyline fill="none" points="'+line+'" stroke="'+color+'" stroke-width="2" stroke-linejoin="round"/><circle cx="'+x(data.games)+'" cy="'+y(amount)+'" r="3" fill="'+color+'"/>'
 if(!data.games&&!amount)svg+='<text x="215" y="61" text-anchor="middle" style="font:13px Zen">最初の回転を待っています</text>'
 chart.innerHTML=svg+'<g id="tip"></g>'
 chart.onpointermove=e=>{
  const pos=(e.clientX-chart.getBoundingClientRect().left)*394/chart.clientWidth
  const p=points.reduce((a,b)=>Math.abs(x(b[0])-pos)<=Math.abs(x(a[0])-pos)?b:a)
  const px=x(p[0]),py=y(p[mode]),left=Math.min(221,Math.max(55,px-83)),h=py>60?13:80
  el('tip').innerHTML='<path d="M'+px+' 10V109" stroke="#fce39f"/><circle cx="'+px+'" cy="'+py+'" r="4" fill="#ffe59e"/><rect x="'+left+'" y="'+h+'" width="168" height="23" rx="6" fill="#ffe59e"/><text x="'+(left+84)+'" y="'+(h+16)+'" text-anchor="middle">'+num(p[0])+'G　'+signed(p[mode])+' くさ</text>'
 }
 chart.onpointerleave=()=>el('tip').replaceChildren()
}
// Reference rates from settings-sim.cjs (AUTO, Moko, no gear).
const reference=[[381,31.8,15.3],[337,34.8,17.5],[289,39.6,20.6],[248,43.4,23.5],[199,49.1,28.2],[161,54.6,35.1]]
function guide(){
 for(const id of ['compare','log']){
  const on=historyOpen===(id==='log')
  el(id).classList.toggle('selected',on);el(id).setAttribute('aria-pressed',on)
 }
 const head=historyOpen?['順番','総回転','初当たり間']:['設定','AT初当たり','CZ突破率','引き戻し率']
 const rows=historyOpen?data.recent.map(([g,gap],i)=>[i?i+'回前':'最新',num(g)+'G',num(gap)+'G']):reference.map(([a,z,b],i)=>[i+1,'1/'+a,z+'%',b+'%'])
 set('tag',historyOpen?'直近8件':'もこ・装備なし・AUTO')
 el('head').innerHTML='<tr>'+head.map(v=>'<th>'+v+'</th>').join('')+'</tr>'
 el('rows').innerHTML=rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="3">まだ初当たりはありません</td></tr>'
 set('help',historyOpen?'初当たり間は前回の初当たり後の通常区間です。初回は集計開始から。':'初当たりは通常区間で集計。相棒や装備、試行回数で結果は変わります。')
}
function render(d){
 data=d
 const date=String(d.date)
 set('date',date.slice(0,4)+' / '+date.slice(4,6)+' / '+date.slice(6))
 set('rate',d.starts&&d.normal?'1/'+num(Math.round(d.normal/d.starts)):'—')
 set('at',num(d.starts)+' 回')
 set('cz',percent(d.wins,d.cz));set('wins',num(d.wins)+' 勝 / '+num(d.cz)+' 戦')
 set('back',percent(d.returns,d.exits));set('returns',num(d.returns)+' 回 / '+num(d.exits)+' 回')
 for(const k of ['games','normal','since','upper'])set(k,num(d[k])+(k==='upper'?' 回':' G'))
 el('hints').replaceChildren(...d.hints.map(label=>{const v=document.createElement('span');v.textContent=label;return v}))
 plot();guide()
}
for(const [i,id] of ['wallet','play'].entries())el(id).onclick=()=>{
 mode=i+1
 el('wallet').setAttribute('aria-pressed',mode===1);el('play').setAttribute('aria-pressed',mode===2)
 if(data)plot()
}
for(const id of ['compare','log'])el(id).onclick=()=>{historyOpen=id==='log';if(data)guide()}
window.addEventListener('message',e=>{
 if(e.source!==parent)return
 const d=e.data?.state?.report
 if(d)render(d)
})
window.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage({action:'mini'},'*')})
