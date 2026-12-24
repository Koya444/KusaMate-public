'use strict'
const $=id=>document.getElementById(id),dirs=['Moko','Pappa','Kururi'],names=['もこ','カッパ','くるり']
const poses=['01_base','02_wave','03_joy','07_love','06_surprise','08_bow','09_sleep'],at=[0,1,2,6,5,7,8]
const spots=[[42,214],[150,226],[262,212]],stand=[2,1,3]
const seen={get(){try{return JSON.parse(localStorage.getItem('flowers'))||[]}catch{return []}},set(v){try{localStorage.setItem('flowers',JSON.stringify(v))}catch{}}}
let s,g,pick=null,fresh=[],drawn=''
const p=(c,d,w=2.6)=>'<path fill="'+c+'" d="'+d+'" stroke-width="'+w+'"'+(w?'':' stroke="none"')+'/>'
const o=(c,x,y,rx,ry=rx,w=2.6)=>'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" stroke-width="'+w+'"'+(w?'':' stroke="none"')+'/>'
const butterfly=(x,y,c,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+') rotate(-14)">'+p(c,'M0 0C-14 -16 -22 -4 -13 3C-20 10 -8 17 0 4C8 17 20 10 13 3C22 -4 14 -16 0 0Z',2.4)+p('none','M0 -4V8',3)+'</g>'
// 帰ってくるものの順。[絵, 目印の場所]
const returns=[
 '<g>'+Array.from({length:7},(_,i)=>p('#fff8ea','M'+(8+i*20)+' 212V193L'+(13+i*20)+' 187L'+(18+i*20)+' 193V212Z',2.4)).join('')+p('#fff8ea','M2 197H148V202H2Z',2.200)+'</g>',
 butterfly(118,128,'#ffd1e0')+butterfly(306,150,'#cfe8ff',.8),
 '<g>'+p('#8fd6f0','M262 226C262 214 296 209 326 211C356 213 372 221 366 231C358 241 322 243 294 240C274 238 262 234 262 226Z')+p('none','M284 224H304M318 231H338',2)+p('#fffdf6','M322 217C322 208 332 207 334 212C342 212 348 213 350 208C353 218 346 224 337 224C328 224 322 222 322 217Z',2.200)+p('#ffb545','M322 213L316 215L322 217Z',1.600)+o('#4d2f26',327,212.500,1.200,1.200,0)+'</g>',
 '<g>'+p('#fff6e2','M36 205V166H92V205Z')+p('#ff9fb4','M28 169L64 136L100 169Z')+p('#b9835a','M56 205V186C56 178 72 178 72 186V205Z',2.200)+o('#bfe6ff',46,182,4.500,4.500,2)+o('#bfe6ff',82,182,4.500,4.500,2)+p('#fff6e2','M80 148V138H88V155',2.200)+'</g>',
 '<g>'+p('#b9835a','M344 208C347 186 346 172 345 158H361C360 174 361 190 364 208Z')+p('#8fcf7a','M320 160C302 158 300 134 316 130C314 108 340 98 353 108C368 96 392 108 388 128C402 136 398 158 380 160C372 170 332 170 320 160Z')+[[326,140],[350,122],[374,146],[346,152]].map(([x,y])=>o('#ff8a94',x,y,4.500,4.500,2)).join('')+'</g>',
 '<g>'+p('none','M326 158V196M308 156V196',2.200)+p('#ffd7a0','M302 195H332V201H302Z',2.400)+'</g>',
 '<g>'+p('#fff3e0','M176 204L182 154H206L212 204Z')+p('#ff9fb4','M178 156C180 140 208 140 210 156Z')+[45,135,225,315].map(a=>'<g transform="rotate('+a+' 194 156)">'+p('#fffdf6','M192 156V128H202V150Z',2.200)+'</g>').join('')+o('#ffd447',194,156,4,4,2.200)+p('#b9835a','M188 204V190H200V204Z',2.200)+'</g>',
 '<g>'+p('#ffb3cd','M246 34C268 34 276 52 270 68C266 79 256 84 254 90H238C236 84 226 79 222 68C216 52 224 34 246 34Z')+p('#fff3b8','M246 34C254 44 256 72 250 90H242C236 72 238 44 246 34Z',2)+p('none','M239 90L240 98M253 90L252 98',1.800)+p('#d9a066','M238 98H254V108C254 111 238 111 238 108Z',2.200)+'</g>',
 '<g fill="none" stroke-width="7" opacity=".75">'+['#ff9aa8','#ffd98a','#a9e3b0','#9fd4f7','#cdb0f2'].map((c,i)=>'<path stroke="'+c+'" d="M'+(20+i*7)+' 200A'+(180-i*7)+' '+(168-i*7)+' 0 0 1 '+(380-i*7)+' 200"/>').join('')+'</g>'
]
const depth=[8,7,1,3,4,5,6,0,2] // 奥にあるものから順に描く
const mix=(a,b,k)=>'color-mix(in oklab,'+a+','+b+' '+Math.round(k*100)+'%)'
function scenery(total){
 const k=Math.min(1,.12+total/70),night=s.phase===2,dusk=s.phase===1
 const sky=night?['#2b3270','#7d86d8']:dusk?['#ff9f9a','#ffe3b0']:['#a8e0fa','#fff4ea']
 const next=garden.homes.findIndex(n=>total<n),from=next>0?garden.homes[next-1]:0,part=next<0?1:(total-from)/(garden.homes[next]-from)
 const show=i=>next<0||i<next?returns[i]
  // つぎに帰ってくるもの。花が増えるにつれて、白い影が下から濃くなる
  :i===next?'<g class="ghost" style="filter:brightness(0) invert(1);opacity:'+(.22+part*.5).toFixed(2)+'">'+returns[i]+'</g>':''
 return '<svg viewBox="0 0 400 340" width="400" height="340"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+sky[0]+'"/><stop offset="1" stop-color="'+sky[1]+'"/></linearGradient>'+flowerArt.symbols()+'</defs><rect width="400" height="340" fill="url(#sky)"/>'+
  (night?[[40,40],[92,70],[150,28],[214,62],[290,30],[352,66],[372,24]].map(([x,y])=>o('#fff6c9',x,y,1.8,1.8,0)).join('')+p('#fff3c0','M338 34a20 20 0 1 0 22 27a17 17 0 0 1 -22 -27Z',0):o('#fff3b0',332,56,22,22,0)+[[70,52,1],[196,36,.7],[268,84,.6]].map(([x,y,z])=>'<g opacity=".85" transform="translate('+x+' '+y+') scale('+z+')">'+p('#fff','M-30 9C-43 9 -43 -6 -30 -7C-28 -20 -12 -23 -5 -14C3 -24 20 -19 20 -7C34 -8 37 9 24 9Z',0)+'</g>').join(''))+
  p(mix('#e9d3ae','#c3e6b0',k),'M0 176C60 140 128 150 190 168C260 140 340 146 400 172V340H0Z',0)+
  '<g stroke="#43281c" stroke-linejoin="round" stroke-linecap="round">'+depth.slice(0,2).map(show).join('')+'</g>'+
  p(mix('#dfc398','#a4d98a',k),'M0 204C90 188 180 208 260 200C320 194 370 198 400 204V340H0Z',0)+
  '<g stroke="#43281c" stroke-linejoin="round" stroke-linecap="round">'+depth.slice(2).map(show).join('')+'</g>'+
  p(mix('#d3b585','#8ccc74',k),'M0 262C110 248 270 270 400 254V340H0Z',0)+(night?'<rect width="400" height="340" fill="#28306c" opacity=".28"/>':dusk?'<rect width="400" height="340" fill="#ff9a6a" opacity=".12"/>':'')
}
// 花の場所は、咲いた順で決まる。あとから咲いても、前の花は動かない
const start=()=>g.total-g.field.length
function bed(front){
 const all=g.field.map(([id],i)=>{const n=start()+i,y=(n*.7548777+.31)%1,x=(n*.5698403+.17)%1;return {id,x:4+x*392,y:214+y*122,k:.36+y*.3}}).slice(-170).sort((a,b)=>a.y-b.y)
 // 手前の花は低くして、３匹の顔や服を隠さない
 for(const f of all)if(f.y>318)f.k=.5
 return all.filter(f=>front===(f.y>318)).map(f=>'<use href="#f'+f.id+'" x="'+(f.x-30*f.k).toFixed(1)+'" y="'+(f.y-70*f.k).toFixed(1)+'" width="'+(60*f.k).toFixed(1)+'" height="'+(72*f.k).toFixed(1)+'"/>').join('')
}
function friends(){
 $('friends').replaceChildren(...spots.map(([x,y],h)=>{
  const b=document.createElement('button');b.style.cssText='left:'+x+'px;top:'+y+'px';b.setAttribute('aria-label',names[h])
  const dress=()=>{b.innerHTML='<img alt="" draggable="false" src="cast/'+dirs[h]+'/'+poses[stand[h]]+'.png">'+wearArt.outfit(h,at[stand[h]],s.outfits[h],s.levels,s.socket[h]!=null&&s.stones[s.socket[h]]?gear.gem({...s,hero:h}):null)}
  dress()
  // さわると、はねてポーズが変わる
  b.onclick=()=>{stand[h]=(stand[h]+1)%poses.length;dress();b.animate([{transform:'none'},{transform:'translateY(3px) scale(1.1,.88)',offset:.2},{transform:'translateY(-16px) scale(.95,1.06)',offset:.5},{transform:'scale(1.06,.94)',offset:.82},{transform:'none'}],{duration:420,easing:'ease-out'})}
  return b
 }))
}
function shelf(){
 $('shelf').replaceChildren(...garden.names.map((name,id)=>{
  const n=g.kinds[id]||0,b=document.createElement('button')
  b.className=(n?'':'none')+(fresh.includes(id)?' new':'');b.innerHTML=flowerArt.svg(id)+'<small>'+(n||'')+'</small>'
  b.setAttribute('aria-label',n?name:'まだ見つけていない花');b.setAttribute('aria-pressed',pick===id)
  b.onclick=()=>{pick=pick===id?null:id;shelf()}
  return b
 }))
 const n=pick===null?0:g.kinds[pick],d=n&&String(g.first[pick])
 $('name').textContent=pick===null?'咲いた花 '+g.total.toLocaleString()+'本':n?garden.names[pick]:'？？？'
 $('found').textContent=pick===null?Object.keys(g.kinds).length+' / '+garden.names.length+' 種類':n?d.slice(0,4)+'.'+ +d.slice(4,6)+'.'+ +d.slice(6)+' にはじめて咲いた':''
}
function render(){
 const key=JSON.stringify([g.total,s.phase,s.outfits,s.levels,s.socket]);if(key===drawn)return
 drawn=key
 $('field').innerHTML=scenery(g.total)+bed(false)+'</svg>'
 $('front').innerHTML=bed(true)
 const now=new Date();$('date').textContent=now.getFullYear()+'.'+(now.getMonth()+1)+'.'+now.getDate()
 friends();shelf()
}
$('shutter').onclick=()=>{
 // 前の１枚の光や揺れが残っている間は、撮らない
 if($('photo').getAnimations().length||$('flash').getAnimations().length)return
 const {x,y,width,height}=$('photo').getBoundingClientRect();mate.act({type:'photo',x,y,width,height})
}
let doneTimer
mate.listen(data=>{
 const old=s;s=data;if(data.garden)g=data.garden
 if(s.event==='photo'){
  if(!s.photo)return
  $('flash').animate([{opacity:1},{opacity:0}],{duration:420})
  $('photo').animate([{transform:'none'},{transform:'scale(.95) rotate(-1.600deg)',offset:.35},{transform:'none'}],{duration:520,easing:'ease-out'})
  $('done').hidden=false;clearTimeout(doneTimer);doneTimer=setTimeout(()=>{$('done').hidden=true},2600)
 }
 if(!g||s.view!=='garden')return
 if(old?.view!=='garden'){
  const kinds=Object.keys(g.kinds).map(Number),before=seen.get();fresh=before.length?kinds.filter(k=>!before.includes(k)):[];seen.set(kinds);pick=null;drawn=''
 }
 render()
})
