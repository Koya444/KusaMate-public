// 旅の帳面：挿絵・交換日記・写真が、シールの中身とずれていないか
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const stickers=require('./stickers'),scene=require('./album-scene'),read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const grass=s=>s.split('<ellipse').length
stickers.towns.forEach((_,t)=>{
 let last=-1
 for(let n=0;n<=stickers.size;n++){
  const s=scene.draw(t,n)
  a(!/undefined|NaN/.test(s),t+'-'+n);a(grass(s)>last,'貼るほど草がふえる');last=grass(s)
  a.equal(s.split('<g').length,s.split('</g>').length)
 }
})
const src=read('album.js')
const diary=vm.runInNewContext('('+src.slice(src.indexOf('const diary=')+12,src.indexOf('\nconst tint'))+')')
a.equal(diary.length,5);for(const page of diary){a.equal(page.length,3);for(const [h,p,text] of page){a(h<3&&p<9);a(text.length<=38,text)}}
const tint=vm.runInNewContext('('+src.match(/const tint=(\{.*\})/)[1]+')')
a.deepEqual(Object.keys(tint).sort(),stickers.memos.map(m=>m.id).sort())
console.log('album: scenes, diary and photos OK')
