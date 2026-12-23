'use strict'
const el=id=>document.getElementById(id)
const num=n=>n.toLocaleString('ja-JP'),signed=n=>(n>0?'+':'')+num(n)
const percent=(wins,total)=>total?Math.round(wins/total*100)+'%':'—'
const names=['もこ','カッパ','くるり'],dirs=['Moko','Pappa','Kururi']
// 通帳の印字は、機械が打つ半角カナ
const kinds={open:'ｸﾘｺｼ',reel:'ｸｻｶﾘ',at:'ｵｳｺﾞﾝｿｳｹﾞﾝ',sky:'ﾃﾝｷｭｳｿｳｹﾞﾝ',hunt:'ﾇｼ ﾉ ｵﾚｲ',shop:'ﾎﾟﾝﾉﾐｾ',fuel:'ｸｻﾏﾜｼ',debt:'ﾀﾈﾀﾞｲ ﾍﾝｻｲ',seal:'ｼｰﾙﾌﾞｸﾛ',gift:'ｵﾐﾔｹﾞ',flee:'ﾖﾆｹﾞ',etc:'ｿﾉﾀ'}
const size=12
let data,state,mode=2,logOpen=false,printed='',old=[]
const blade='M-1.500 1C-5 -1 -8 -4 -8.500 -8C-5 -7.500 -3 -5 -2 -3C-2.500 -7 -1 -11 1.500 -13.500C3.500 -10 3.500 -6 2 -3C3.500 -6 6 -7.500 8.500 -7C8 -3 5 0 1.500 1Z'
// 返すたび、枯れ野に草がのびて道になる。３つつながると、となり町へ行ける
function road(s){
 const done=s.packed?3:s.dun%debt.tripAt,ink='#4d6a54'
 let svg='<svg viewBox="0 0 358 74" stroke-linecap="round" stroke-linejoin="round"><path d="M0 57Q90 47 180 55T358 51V74H0Z" fill="#d8c49c"/><path d="M0 57Q90 47 180 55T358 51" fill="none" stroke="#a78f66" stroke-width="2"/>'
 const house=(x,c)=>'<g transform="translate('+x+' 24)" stroke="'+ink+'" stroke-width="2"><path fill="#fff6dc" d="M4 14H28V31H4Z"/><path fill="'+c+'" d="M0 15L16 1L32 15Z"/><path fill="#a77b50" d="M13 31V21H20V31Z"/></g>'
 for(let i=0;i<3;i++){
  const x=62+i*80,green=i<done
  if(green)svg+='<path d="M'+(x-22)+' 56Q'+(x+18)+' 43 '+(x+58)+' 55Q'+(x+18)+' 68 '+(x-22)+' 56Z" fill="#a3d076"/>'
  for(let k=0;k<7;k++){
   const a=x-13+k*10,h=green?12+(k*7+i*5)%11:5+(k*5+i)%4,b=54-(k*3+i)%4
   svg+=green?'<path transform="translate('+a+' '+(b+2)+') scale('+(.85+h/26).toFixed(2)+')" d="'+blade+'" fill="'+(k%2?'#5c9f58':'#74b566')+'"/>'+(k%3===1?'<g transform="translate('+(a+4)+' '+(b-h-1)+')" fill="'+['#ffe9a8','#ffc0b4','#fffaf0'][i]+'"><circle cy="-2.4" r="2"/><circle cx="2.3" cy="-.7" r="2"/><circle cx="1.4" cy="2" r="2"/><circle cx="-1.4" cy="2" r="2"/><circle cx="-2.3" cy="-.7" r="2"/><circle r="1.500" fill="#f0a25e"/></g>':'')
    :'<path d="M'+a+' '+b+'l'+(k%2?3:-3)+' -'+h+'" fill="none" stroke="#b39c74" stroke-width="1.6"/>'
  }
 }
 const x=36+done*80
 svg+=house(3,'#e08a78')+(done===3?house(321,'#7fa6cc'):'<g opacity=".38">'+house(321,'#a99d8b')+'</g>')
 return svg+'<image href="cast/'+dirs[s.hero]+'/'+(done===3?'03_joy':'02_wave')+'.png" x="'+Math.min(x,276)+'" y="16" width="38" height="38"/></svg>'
}
function bank(s){
 const page=stickers.page(s),next=stickers.towns[(page+1)%stickers.towns.length].name
 el('branch').textContent=stickers.towns[page].name+' 出張所'
 el('no').textContent='No.'+String(s.town).padStart(3,'0')+'-'+String(s.dun).padStart(4,'0')
 el('face').innerHTML='<img alt="" src="cast/'+dirs[s.hero]+'/01_base.png">'
 el('who').textContent=names[s.hero]+' 様'
 el('balance').textContent='*'+num(s.grass)
 el('road').innerHTML=road(s)
 el('road').setAttribute('aria-label','次の町まで、あと'+(s.packed?0:debt.tripAt-s.dun%debt.tripAt)+'回の返済')
 const need=debt.bill(s)
 el('dueText').innerHTML='次回 種代 *'+num(need)+'<br>あと '+debt.left(s)+'回転'+(s.grass<need?'　不足 '+num(need-s.grass):'　→ '+(s.packed||s.dun%3===2?next+'へ':'枯れ野へ'))
 el('seal').innerHTML=s.grass<need?'取立<br>予定':'草庫<br>之印'
 const c=data,rows=[...(c.book||[])]
 // 残高は、いまの所持数からさかのぼって合わせる
 let bal=s.grass
 const lines=rows.reverse().map(r=>{const line=[r.g,kinds[r.k]||kinds.etc,r.n<0?num(-r.n):'',r.n>0?num(r.n):'','*'+num(bal)];bal-=r.n;return line}).reverse()
 lines.unshift([0,kinds.open,'','','*'+num(bal)])
 const show=lines.slice(-size),key=JSON.stringify(show)
 if(key===printed)return
 printed=key
 const before=old;old=show.map(String)
 el('lines').innerHTML=Array.from({length:size},(_,i)=>{
  const r=show[i]
  return '<div class="line'+(r&&before.length&&!before.includes(String(r))?' new':'')+'">'+(r||['','','','','']).map(v=>'<span>'+v+'</span>').join('')+'</div>'
 }).join('')
}
function plot(){
 const points=data.points,amount=points.at(-1)[mode],chart=el('chart')
 el('amount').textContent=signed(amount);el('amount').classList.toggle('minus',amount<0)
 const values=points.map(p=>p[mode]),high=Math.max(0,...values),low=Math.min(0,...values)
 const top=high||(low?0:100),x=g=>40+334*g/Math.max(data.games,1),y=v=>22+112*(top-v)/(top-low)
 const zero=y(0),at=px=>{let i=1;while(i<points.length-1&&x(points[i][0])<px)i++;const a=points[i-1],b=points[i]||a,k=b===a||a[0]===b[0]?0:(px-x(a[0]))/(x(b[0])-x(a[0]));return y(a[mode]+(b[mode]-a[mode])*Math.min(1,Math.max(0,k)))}
 const line=points.map(p=>x(p[0]).toFixed(1)+' '+y(p[mode]).toFixed(1)).join('L')
 const area='M40 '+zero+'L'+line+'L'+x(data.games)+' '+zero+'Z'
 let svg='<defs><clipPath id="up"><path d="M0 0H380V'+zero+'H0Z"/></clipPath><clipPath id="down"><path d="M0 '+zero+'H380V158H0Z"/></clipPath></defs>'
 svg+='<path clip-path="url(#up)" fill="#a9d57e" d="'+area+'"/><path clip-path="url(#down)" fill="#d3a679" d="'+area+'"/>'
 if(data.games)for(let i=0,px=43;px<x(data.games);px+=5.5,i++){
  const h=at(px),w=5+(i*7)%7
  if(h<zero-3)svg+='<path fill="none" stroke="'+(i%3?'#5d9a48':'#86bb58')+'" stroke-width="2" stroke-linecap="round" d="M'+px+' '+(h+3)+'q0 -'+w*.6+' '+((i%5)-2)+' -'+w+'"/>'
 }
 svg+='<path fill="none" stroke="#6b5842" stroke-width="2" stroke-linecap="round" d="M38 '+zero+'Q130 '+(zero-1.5)+' 220 '+(zero+1)+'T376 '+zero+'"/>'
 svg+='<text x="33" y="'+(zero+4)+'" text-anchor="end">0</text>'+(high&&zero-y(high)>14?'<text x="33" y="26" text-anchor="end">'+(high>=10000?(high/10000).toFixed(1)+'万':num(high))+'</text>':'')+(low&&y(low)-zero>14?'<text x="33" y="'+(y(low)+4)+'" text-anchor="end">'+(low<=-10000?(low/10000).toFixed(1)+'万':num(low))+'</text>':'')
 svg+='<text x="376" y="152" text-anchor="end">'+num(data.games)+'回転</text>'
 for(const [g] of data.recent){
  const px=x(g),py=Math.min(zero,at(px))
  svg+='<path d="M'+px+' '+(py+2)+'V'+(py-19)+'" stroke="#6b5842" stroke-width="2"/><path d="M'+px+' '+(py-20)+'l14 5l-14 6Z" fill="#de5b4a" stroke="#6b3a2c" stroke-width="1.5" stroke-linejoin="round"/>'
 }
 if(!data.games)svg+='<text x="205" y="84" text-anchor="middle" style="font-size:13px">まだ、なにも生えていない</text>'
 chart.innerHTML=svg+'<g id="tip"></g>'
 chart.onpointermove=e=>{
  const pos=(e.clientX-chart.getBoundingClientRect().left)*380/chart.clientWidth
  const p=points.reduce((a,b)=>Math.abs(x(b[0])-pos)<=Math.abs(x(a[0])-pos)?b:a),px=x(p[0]),py=y(p[mode]),left=Math.min(238,Math.max(36,px-70)),h=py>58?4:112
  el('tip').innerHTML='<circle cx="'+px+'" cy="'+py+'" r="4" fill="#fff" stroke="#6b5842" stroke-width="2"/><rect x="'+left+'" y="'+h+'" width="140" height="21" rx="3" fill="#fffdf3" stroke="#cbbb9c"/><text x="'+(left+70)+'" y="'+(h+15)+'" text-anchor="middle" style="fill:#4d4238">'+num(p[0])+'回転　'+signed(p[mode])+'</text>'
 }
 chart.onpointerleave=()=>el('tip').replaceChildren()
}
// Reference rates from settings-sim.cjs (AUTO, Moko, no gear).
const reference=[[381,31.8,15.3],[337,34.8,17.5],[289,39.6,20.6],[248,43.4,23.5],[199,49.1,28.2],[161,54.6,35.1]]
const marks={'３匹のお昼寝':['#6a7fb0','M4 17Q8 9 14 14Q20 9 24 17M15 3H22L15 9H22'],'湯けむりの夜':['#b5607a','M3 15Q14 23 25 15M9 11Q6 7 9 3M14 11Q11 7 14 3M19 11Q16 7 19 3'],'金のトロフィー':['#b98317','M8 3H20V9Q20 14 14 14Q8 14 8 9ZM14 14V18M9 19H19'],'虹のトロフィー':['#a14fa8','M4 18Q4 4 14 4Q24 4 24 18M9 18Q9 9 14 9Q19 9 19 18'],'＋456くさ':['#4b8a3f','M14 19V9M14 11Q5 11 5 3Q14 3 14 11Q14 4 23 4Q22 12 14 11'],'＋666くさ':['#cc3f35','M14 19V9M14 11Q5 11 5 3Q14 3 14 11Q14 4 23 4Q22 12 14 11']}
function diary(){
 const d=data,date=String(d.date)
 el('date').textContent=+date.slice(4,6)+'月'+ +date.slice(6)+'日'
 const net=d.points.at(-1)[2]
 el('mood').textContent=!d.games?'これから。':d.upper?'空まで、のびた。':d.starts>=3?'よく、のびる日。':net<0?'土がかわいている。':d.starts?'いい風。':'しずかな草原。'
 const f=[['回した',num(d.games),'回転'],['AT初当たり',d.starts&&d.normal?'1/'+num(Math.round(d.normal/d.starts)):'—',d.starts+'回'],['前の当たりから',num(d.since),'回転'],['ヌシに勝った',percent(d.wins,d.cz),d.wins+'/'+d.cz],['天穹草原',num(d.upper),'回'],['引き戻した',percent(d.returns,d.exits),d.returns+'/'+d.exits]]
 el('facts').innerHTML=f.map(([a,b,c])=>'<div>'+a+'<b>'+b+'</b><small>'+c+'</small></div>').join('')
 for(const id of ['compare','log'])el(id).setAttribute('aria-pressed',logOpen===(id==='log'))
 const head=logOpen?['順番','回転','当たるまで']:['設定','初当たり','ヌシに勝つ','引き戻し']
 const rows=logOpen?d.recent.slice(0,6).map(([g,gap],i)=>[i?i+'回前':'最新',num(g),num(gap)+'回転']):reference.map(([a,z,b],i)=>[i+1,'1/'+a,Math.round(z)+'%',Math.round(b)+'%'])
 el('head').innerHTML='<tr>'+head.map(v=>'<th>'+v+'</th>').join('')+'</tr>'
 el('rows').innerHTML=rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="3">まだ、ない</td></tr>'
 const got=d.hints.map(t=>t.split('　×')).filter(([k])=>marks[k])
 el('stamps').innerHTML=got.slice(0,5).map(([k,n])=>'<div class="stamp" title="'+k+'" style="color:'+marks[k][0]+'">'+(n>1?'<b>×'+n+'</b>':'')+'<svg viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+marks[k][1]+'"/></svg>'+(k[0]==='＋'?'＋'+k.slice(1,4):k.replace('３匹の','').replace('のトロフィー','杯').replace('湯けむりの夜','湯けむり'))+'</div>').join('')+Array.from({length:Math.max(0,5-got.length)},()=>'<div class="stamp blank"></div>').join('')
 plot()
}
function turn(to){
 for(const [id,page] of [['toBank','bank'],['toDiary','diary']]){
  const on=page===to
  el(id).setAttribute('aria-pressed',on);el(page).hidden=!on
  if(on){el(page).classList.remove('turn');void el(page).offsetWidth;el(page).classList.add('turn')}
 }
}
el('toBank').onclick=()=>turn('bank');el('toDiary').onclick=()=>turn('diary')
for(const [i,id] of ['wallet','play'].entries())el(id).onclick=()=>{
 mode=i+1
 el('wallet').setAttribute('aria-pressed',mode===1);el('play').setAttribute('aria-pressed',mode===2)
 if(data)plot()
}
for(const id of ['compare','log'])el(id).onclick=()=>{logOpen=id==='log';if(data)diary()}
el('crow').innerHTML=stickerArt.crow()
mate.listen(s=>{
 if(!s.report)return
 state=s;data=s.report
 bank(s);diary()
})
