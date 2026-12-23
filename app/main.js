const {app,BrowserWindow,Menu,Tray,ipcMain,screen}=require('electron')
const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path')
const {fresh,play,finish,stock}=require('./model')
const gear=require('./gear'),debt=require('./debt'),ton=require('./ton'),stickers=require('./stickers')
const battle=require('./battle')
const cycle=require('./cycle'),omen=require('./omen')
const {randomInt}=require('node:crypto')
const rules=require('./reels'),daily=require('./daily'),counter=require('./counter'),market=require('./market')
let rustling=false,resting=null
// 答えの直前。画面を止め、次のクリックで開く。judged：もう開いた回転
let hush=null,judged=-1
const breath=1200
let fieldHand=false
let view='mini',started=0,anchor
// セーブの置き場所。前からのセーブを読むため、名前を変えない（KusaStoryは別のゲームが使っている）
const dir=path.join(app.getPath('appData'),'KusaMate')
app.setPath('userData',dir)
const file=path.join(dir,'progress.json'),names=['もこ','カッパ','くるり']
let s=fresh(),win,tray,trayIcons=[],proc,active=false,quitting=false,err='',timer,queue,loadError=false
function save(){
 if(loadError)return
 counter.sample(s)
 try{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(file+'.tmp',JSON.stringify(s));fs.renameSync(file+'.tmp',file);return true}
 catch{err='保存できません'}
}
function inEvent(){return !!(battle.active(s)||s.at||s.back)}
function resumeField(){
 queue=null
 pump()
}
function send(event='state',amount=0,extra){
 if(win&&!win.isDestroyed())win.webContents.send('data',{...s,daily:undefined,report:view==='counter'&&event!=='tap'?counter.report(s):undefined,fieldHand,omen:undefined,brew:s.brew?{step:s.brew.step,total:s.brew.total,grade:s.brew.grade}:null,hush:hush?.kind||'',rustle:rustling?(s.omen.strong?2:1):0,eventOpen:inEvent(),view,active,err,event,amount,started,shown:win.isVisible?.()!==false&&!win.isMinimized?.(),scene:null,stuck:null,warn:0,...extra})
}
function dimensions(layout){
 return layout==='vertical'?{width:244,height:342}:{width:450,height:176}
}
function fit(base,size){
 const area=screen.getDisplayMatching(base).workArea
 const x=Math.max(area.x,Math.min(base.x+base.width-size.width,area.x+area.width-size.width))
 const y=Math.max(area.y,Math.min(base.y+base.height-size.height,area.y+area.height-size.height))
 return {x,y,...size}
}
function arrange(layout){
 if(layout===s.layout)return
 const base=view==='mini'?win.getBounds():anchor
 s.layout=layout
 anchor=fit(base,dimensions(layout))
 if(view==='mini')win.setBounds(anchor)
 s.x=anchor.x;s.y=anchor.y
 save();send('layout');menu()
}
function switchView(next,event='state'){
 if(next==='shop'){market.refresh(s,Date.now(),randomInt);s.market.fresh=false;save()}
 if(next!==view){
  if(view==='mini')anchor=win.getBounds()
  view=next
  const size=next==='mini'?dimensions(s.layout):{width:450,height:Math.min(690,screen.getDisplayMatching(anchor).workArea.height)}
  win.setBounds(fit(anchor,size))
 }
 if(!win.isVisible())win.showInactive()
 send(event)
 if(next==='mini')pump()
}
// 新しい荷。店を開いていなければ、バッグの印でそっと知らせる
function restock(){
 if(loadError||!market.refresh(s,Date.now(),randomInt))return
 if(view==='shop')s.market.fresh=false
 save();send('stock')
}
function transact(op){
 const old=s
 s=structuredClone(old)
 const quest=op.type==="retreat"
 if(!(quest?battle:gear).change(s,op)||(quest||counter.book(s,'shop'),!save())){s=old;send('rejected');return}
 if(!loadError)err=err==='保存できません'?'':err
 if(quest){
  fieldHand=false
  syncControl()
 }
 send(quest?'quest':'gear')
}
function settle(){
 timer=null
 if(s.pending.decoy&&!s.pending.replaying){
  Object.assign(s.pending,{replaying:true,held:7,hand:false})
  started=Date.now()
  save();send('revive');schedule()
  return
 }
 if(judged!==s.spins&&battle.decisive(s)){hold('judge');return}
 const p=s.pending,reward=p.value,before=s.grass
 finish(s)
 omen.settle(s,p,randomInt)
 counter.settled(s,p,before)
 if(!battle.active(s))fieldHand=false
 if(p.run===s.run&&s.lastBattleSpin===s.spins&&s.fight?.cz&&!battle.active(s)){
  s.bossLosses=s.fight.status==='lost'?(s.bossLosses||0)+1:0
  s.nextRank=battle.rank(randomInt,s.bossLosses,s)
 }
 debt.tick(s)
 const stuck=stickers.commemorate(s)
 const warn=!s.burn&&debt.left(s)===30&&s.grass<debt.bill(s)?debt.bill(s)-s.grass:0
 save();send('win',reward+s.converted,{stuck,warn})
 queue=setTimeout(resumeField,s.notice==='curtain'?900:rules.after(s,p))
}
function beginRustle(){
 rustling=true
 send('rustle')
 queue=setTimeout(()=>{
  rustling=false
  omen.reveal(s)
  save();send('uncover')
  queue=setTimeout(resumeField,s.notice?1650:640)
 },s.omen.strong?2600:2050)
}
function manual(){
 return !s.pending?.replaying&&fieldHand&&battle.active(s)&&s.fight.id===2&&s.pending?.run===s.run
}
function schedule(){
 const p=s.pending
 if(p.landed){timer=setTimeout(settle,800);return}
 if(p.hand)return
 const duration=rules.duration(p)
 timer=setTimeout(settle,Math.max(0,duration-(Date.now()-started)))
}
function syncControl(){
 const p=s.pending
 if(!active||!p||!!p.hand===manual())return
 const elapsed=Date.now()-started
 const held=rules.mask(p,elapsed)
 if(held===7)return
 clearTimeout(timer);timer=null
 p.held=held
 p.hand=manual()
 if(!p.hand&&p.mode!=='freeze')started=Date.now()
 save();send('control');schedule()
}
const watching=()=>view==='mini'&&!!win?.isVisible?.()
// 見えていないときは止めずに進める
function hold(kind){
 if(!watching()){open(kind);return}
 hush={kind,at:Date.now()}
 save();send('hush')
}
function open(kind){
 hush=null
 const rainbow=s.brew?.grade===4,before=s.grass
 if(kind==='judge'){judged=s.spins;settle();return}
 if(kind==='curtain'){if(!cycle.reveal(s))return}
 else if(!cycle.open(s))return
 const stuck=stickers.commemorate(s)
 const hint=kind==='curtain'?daily.award(s,randomInt):''
 counter.opened(s,before)
 if(hint)menu()
 save();send(kind==='curtain'?'reveal':'open',0,{stuck,hint})
 queue=setTimeout(resumeField,kind==='curtain'?(s.notice==='return'?rules.returnHold:hint?4500:2450):s.notice==='at'?rules.ceremony(rainbow?5:3)+150:s.notice?1900:1100)
}
// 取り立て・夜逃げ・シール袋・旅行。回転の合間に自動で起きる。
// お店を開いている間や、しまっている間は起こさない（見逃さないように）。
function happen(){
 if(debt.busy(s))return false
 const seen=view==='mini'&&win?.isVisible(),due=debt.due(s)
 if(!seen)return due // 取り立ての時だけ、戻ってくるまで回転も待つ
 const old=structuredClone(s)
 let scene=null
 // 返済で受け取った袋は元の町で開き、くさ回し中でも旅立てる。
 if(s.packs>0)scene=debt.gift(s,randomInt)
 else if(ton.ready(s))scene=ton.find(s)
 else if(s.packed)scene=debt.travel(s)
 else if(due)scene=debt.collect(s,randomInt)
 else if(debt.canPack(s))scene=debt.buyPack(s,randomInt)
 if(!scene)return false
 if(scene.type==='flee')s.nextRank=battle.rank(randomInt,0,s)
 market.refresh(s,Date.now(),randomInt)
 counter.book(s,scene.type==='flee'?'flee':scene.type==='pack'?'seal':'debt')
 const stuck=stickers.commemorate(s)
 if(!save()){s=old;send();return true}
 clearTimeout(resting)
 resting=setTimeout(()=>{resting=null;pump()},debt.lasts(scene))
 send('scene',0,{scene,stuck});menu()
 return true
}
// ストックが切れたら、くさを払って回す。最後の勝負では必ず払って回す。
function refuel(){
 const end=debt.burnEnd(s)
 if(end){
  if(end==='goal')s.burnSaved=(s.burnSaved||0)+1
  s.burn=null
  save();send('burnEnd',0,{stuck:stickers.commemorate(s),scene:{type:'burnEnd',end}});menu()
 }
 return s.burn&&(s.burn.last||stock(s)<1)?debt.fuel(s):false
}
function pump(){
 if(!active||hush||resting||timer||queue||s.pending?.hand&&started)return
 if(s.omen){beginRustle();return}
 if(s.notice==='curtain'){hold('curtain');return}
 if(s.brew?.ripe){hold('brew');return}
 if(!s.pending){
  if(happen())return
  const before=s.grass,burning=refuel()
  if(!burning&&happen())return
  if(stock(s)>0&&daily.roll(s,randomInt))menu()
  if(!play(s))return
  if(burning){counter.init(s,before).net+=s.grass-before;counter.book(s,'fuel')}
  s.pending.burn=burning
 }
 s.pending.hand=manual()
 started=Date.now()
 save();send('spin');schedule()
}
function count(n){
 if(!active||!Number.isSafeInteger(n)||n<1)return
 s.total+=n;send('tap',n);save()
 if(hush&&watching()&&Date.now()-hush.at>=breath)open(hush.kind)
 pump()
}
// Give the renderer's pointerdown IPC priority over the latest raw input.
let tail
function raw(n){
 if(!active||!Number.isSafeInteger(n)||n<1)return
 if(tail){clearTimeout(tail);n++}
 if(n>1)count(n-1)
 tail=setTimeout(()=>{tail=null;count(1)},90)
}
function stop(pointer=false){
 if(tail){
  clearTimeout(tail);tail=null
  if(!pointer)s.total++
 }
 hush=null;judged=-1;rustling=false;active=false;started=0;clearTimeout(timer);clearTimeout(queue);clearTimeout(resting);timer=queue=resting=null
 if(proc){const old=proc;proc=null;old.stdin.end()}
}
function start(){
 if(proc||loadError)return
 err=''
 const child=proc=spawn(path.join(__dirname,'ClickCount.exe'),[],{windowsHide:true,stdio:['pipe','pipe','ignore']})
 const fail=()=>{if(proc!==child||quitting)return;proc=null;active=false;err='計測エラー・再試行';stop();send();menu()}
 child.on('error',fail);child.on('exit',fail);child.stdin.on('error',()=>{})
 require('node:readline').createInterface({input:child.stdout}).on('line',line=>{
 if(proc!==child)return
 if(line==='READY'){active=true;send();menu();pump()}
 else raw(Number(line))
 })
}
function action(a){
 if(active&&s.pending?.replaying&&(a?.type==='retreat'||a?.type==='brake'||a==='reelStop'))return
 if(hush&&(a==='reelStop'||a==='fieldMode'||a?.type==='brake'||a?.type==='retreat'))return
 if(a==='pausePointer'||a==='pauseKey'){
  if(proc||active){s.enabled=false;stop(a==='pausePointer');save();send();menu()}
  return
 }
 if(a==='resume'){if(proc||active)return;a='pause'}
 if(a==='quiet'){
  s.quiet=!s.quiet
  save();send('quiet');menu();return
 }
 if(a==='freezeSound'){s.freezeSound=!s.freezeSound;save();menu();return}
 if(active&&s.pending?.mode==='freeze'&&Date.now()-started<rules.ice.unlock){
  if(Number.isInteger(a)||a==='shop'||a==='album'||a==='counter'||a==='reelStop'||a?.type==='brake'||a?.type==='retreat')return
 }
 if(a==='fieldMode'){
  if(view!=='mini'||!battle.active(s)||s.fight.id!==2||s.pending?.replaying||s.pending?.mode==='freeze')return
  fieldHand=!fieldHand
  syncControl();send();return
 }
 if(a?.type==='brake'){
  if(active&&manual()&&a.spin===s.spins&&a.run===s.run&&rules.press(s.pending,Date.now()-started,a.index)){
   if(s.pending.held===7){
    // Leave the final manual stop visible before a freeze pays out.
    if(s.pending.mode==='freeze'){
     s.pending.landed=true
     save();send('brake');timer=setTimeout(settle,800)
    }else settle()
   }
   else{save();send('brake')}
  }
  return
 }
 if(a==='reelStop'){
  if(active&&timer&&rules.land(s.pending,Date.now()-started)){
   clearTimeout(timer)
   settle()
  }
  return
 }
 if(a==='aimToggle'){s.aim=s.aim===false;save();menu();return}
 if(a==='intro')return switchView('mini','intro')
 if(a==='shop'||a==='mini'||a==='album'||a==='counter')return switchView(a)
 if(a==='burn'){
  const ok=debt.toggle(s)
  if(ok)save()
  send(ok?'burn':'burnNo');menu();pump();return
 }
 if(a?.type==='sound'){s.sound=a.value;save();send('sound');menu();return}
 if(['bgm','bgmScope','seScope'].includes(a?.type)){s[a.type]=a.value;save();send('bgm');menu();return}
 if(a==='standToggle'){s.stand=!s.stand;save();menu();return}
 if(a?.type==='stopAt'){s.stopAt=a.value;save();menu();return}
 if(a&&typeof a==='object')return transact(a)
 if(Number.isInteger(a)&&a>=0&&a<3){s.hero=a;send('switch')}
 else if(a==='pause'){
 if(proc){s.enabled=false;stop()}
 else{s.asked=true;s.enabled=true;start()}
 }else if(a==='top'){s.top=!s.top;win.setAlwaysOnTop(s.top)}
 else if(a==='hide'){win.hide();return}
 else if(a==='exit'){app.quit();return}
 else if(a==='menu'){menu().popup({window:win});return}
 else if(a==='home')return switchView('mini')
 else return
 save();send();menu()
}
function menu(){
 const m=Menu.buildFromTemplate([{label:'草物語を表示',click:()=>action('home')},
 {label:'演出控えめ（消音）',type:'checkbox',checked:!!s.quiet,click:()=>action('quiet')},
 {label:'画面の配置',submenu:[{label:'横並び',type:'radio',checked:s.layout!=='vertical',click:()=>arrange('horizontal')},{label:'縦並び',type:'radio',checked:s.layout==='vertical',click:()=>arrange('vertical')}]},
 {label:'効果音の音量',submenu:[['off','切'],['small','小'],['mid','中'],['large','大']].map(([value,label])=>({label,type:'radio',checked:(s.sound??'mid')===value,click:()=>action({type:'sound',value})}))},
 {label:'効果音を鳴らす場面',submenu:[['scene','取り立て・シール・旅行などの場面だけ'],['play','戦闘・予告・ATも'],['all','リールの音も（すべて）']].map(([value,label])=>({label,type:'radio',checked:(s.seScope??'all')===value,click:()=>action({type:'seScope',value})}))},
 {label:'BGMの音量',submenu:[['off','切'],['small','小'],['mid','中'],['large','大']].map(([value,label])=>({label,type:'radio',checked:(s.bgm??'small')===value,click:()=>action({type:'bgm',value})}))},
 {label:'BGMを流す場面',submenu:[['rush','豊穣ラッシュだけ'],['at','ATと豊穣ラッシュ'],['all','通常時も流す']].map(([value,label])=>({label,type:'radio',checked:(s.bgmScope??'at')===value,click:()=>action({type:'bgmScope',value})}))},
 {label:'フリーズ効果音',type:'checkbox',checked:!!s.freezeSound,click:()=>action('freezeSound')},
 {label:'目押しチャンス',type:'checkbox',checked:s.aim!==false,click:()=>action('aimToggle')},
 {label:'ぽんの店（装備）',click:()=>action('shop')},
 {label:'くさの通帳と日記',click:()=>action('counter')},
 {label:'今日の設定示唆',submenu:daily.history(s).map(label=>({label,enabled:false}))},
 {label:'シール帳',click:()=>action('album')},
 {type:'separator'},
 {label:'くさ回し（ストックが切れたら、くさで回す）',type:'checkbox',checked:!!s.burn,click:()=>action('burn')},
 {label:'くさ回しの止めどき',submenu:[['half','半分まで減ったら止める'],['tenth','１割まで減ったら止める'],['all','なくなるまで回す']].map(([value,label])=>({label,type:'radio',checked:s.stopAt===value,click:()=>action({type:'stopAt',value})}))},
 {label:'取り立てに足りないとき、３匹が最後の勝負に出る',type:'checkbox',checked:s.stand,click:()=>action('standToggle')},
 {type:'separator'},
 ...names.map((name,i)=>({label:name,type:'radio',checked:s.hero===i,click:()=>action(i)})),
 {type:'separator'},{label:active?'計測を一時停止':s.asked?'計測を再開':'計測の説明を開く',click:()=>action(s.asked?'pause':'intro')},
 {label:'常に手前に表示',type:'checkbox',checked:s.top,click:()=>action('top')},
 {label:'トレイにしまう',click:()=>action('hide')},{label:'終了',click:()=>app.quit()}])
 tray.setContextMenu(m)
 tray.setImage(trayIcons[active?1:0])
 tray.setToolTip('草物語 ｜ '+names[s.hero]+(active?' ・ 計測中':' ・ 停止中'))
 return m
}
if(!app.requestSingleInstanceLock())app.quit()
else{
app.on('second-instance',()=>win?.show())
app.on('before-quit',()=>{quitting=true;stop();save()})
app.whenReady().then(async()=>{
 try{if(fs.existsSync(file))s={...s,...JSON.parse(fs.readFileSync(file,'utf8'))}}
 catch{err='保存データ読込エラー';loadError=true}
 // 夜逃げのない版（v0.22まで）のセーブは、初回だけ控えを残してから引き継ぐ
 if(s.town===undefined&&!loadError&&fs.existsSync(file))try{fs.copyFileSync(file,path.join(dir,'progress-before-v0.23.json'),fs.constants.COPYFILE_EXCL)}catch{}
 s.trips??=0
 ton.init(debt.init(battle.init(gear.init(s))))
 rules.restore(s.pending)
 let exchanged=0
 if(s.upper&&!loadError){
  if(s.at>cycle.upperCap){
   try{
    fs.copyFileSync(file,path.join(dir,'progress-before-v0.38-'+Date.now()+'.json'),fs.constants.COPYFILE_EXCL)
    exchanged=cycle.migrateUpper(s)
    save()
   }catch{loadError=true;err='移行前の控えを保存できません'}
  }
  // A rush saved before the update still uses its original reel result.
  if(s.rush&&s.pending?.at)s.pending.boosts=cycle.boosts(randomInt,true,true)
 }
 market.refresh(s,Date.now(),randomInt)
 if(!loadError&&(daily.roll(s,randomInt)||!s.daily.counter))save()
 s.nextRank??=s.fight?.id===2&&battle.active(s)?1:battle.rank(randomInt,0,s)
 const a=screen.getPrimaryDisplay().workArea
 const size=dimensions(s.layout)
 const saved=Number.isFinite(s.x)&&Number.isFinite(s.y)
 const initial=fit(saved?{x:s.x,y:s.y,...size}:{x:a.x+a.width-size.width-10,y:a.y+a.height-size.height-10,...size},size)
 win=new BrowserWindow({...initial,icon:path.join(__dirname,'icon.ico'),transparent:true,frame:false,resizable:false,maximizable:false,show:false,skipTaskbar:true,alwaysOnTop:s.top,hasShadow:false,webPreferences:{preload:path.join(__dirname,'bridge.js'),backgroundThrottling:false}})
 win.on('moved',()=>{if(view!=='mini')return;[s.x,s.y]=win.getPosition();save()})
 win.on('close',e=>{if(!quitting){e.preventDefault();if(view==='mini')win.hide();else switchView('mini')}})
 win.on('show',()=>{send();pump()});win.on('restore',()=>send())
 win.on('hide',()=>{fieldHand=false;syncControl();send()})
 win.on('minimize',()=>{fieldHand=false;syncControl();send()})
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}))
 // 計測を止めているあいだは、トレイの「草」の色が抜ける
 trayIcons=['tray-off.ico','tray.ico'].map(f=>path.join(__dirname,f))
 tray=new Tray(trayIcons[0])
 tray.on('click',()=>win.isVisible()?win.hide():win.showInactive())
 ipcMain.on('action',(_,a)=>action(a));menu()
 await win.loadFile('index.html')
 send('state',0,{exchanged})
 if(s.asked&&s.enabled)start()
 setInterval(restock,15000)
 win.showInactive()
})
}
