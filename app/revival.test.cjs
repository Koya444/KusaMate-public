const assert=require('node:assert/strict'),m=require('./model'),b=require('./battle'),g=require('./gear'),r=require('./reels')
for(const [a,x,ticket,from] of [[14,1,1,0],[14,2,1,1],[14,0,1500,null],[0,1,112,1]]){
 const s=b.init(g.init({...m.fresh(),total:10,wins:[1,1,0],phase:2,nextRank:2}))
 b.enterCZ(s)
 const draw=[a,x,...(a===0||a===60?[1]:[]),ticket,...(from!==null?[0,from]:[]),0]
 assert(m.play(s,()=>draw.shift()))
 const p=s.pending
 if(from!==null)assert.equal(p.from,from+1)
 assert.equal(new Set(p.decoy).size,2)
 assert.deepEqual(p.decoy.slice(0,2),p.faces.slice(0,2))
 assert.deepEqual(r.shown(p,10000),p.decoy)
 const normal=structuredClone(s)
 delete normal.pending.from;delete normal.pending.decoy
 assert(m.finish(normal,()=>0))
 p.hand=true
 for(const i of [2,0,1])assert(r.press(p,3000,i))
 Object.assign(p,{replaying:true,hand:false})
 assert(!r.press(p,2000,0))
 assert.equal(r.mask(p,0),7)
 assert.equal(r.mask(p,r.rewind),3)
 assert.equal(r.mask(p,r.landAt),7)
 assert.deepEqual(r.shown(p,500),p.decoy)
 assert.deepEqual(r.shown(p,r.landAt),p.faces)
 const restored=JSON.parse(JSON.stringify(s))
 assert(m.finish(restored,()=>0));assert(!m.finish(restored))
 assert.deepEqual(restored,normal)
}
for(const draw of [[60,2,1,800,0],[99,0,99,0,0,0],[60,0,0,1,0,0,0],[0,0,0,142,0,0,0],[99,0,0,0,0,0]]){
 const s={...m.fresh(),phase:2,total:10}
 m.play(s,()=>draw.shift())
 assert(!s.pending.decoy)
 if(s.pending.mode||s.pending.cue===4)assert(!s.pending.from)
}
const old={faces:[2,2,2],decoy:[2,0,1],replaying:true}
r.restore(old);assert.deepEqual(old.decoy,[2,2,0])
const pair={faces:[2,0,2],decoy:[2,0,1],replaying:true,held:7}
r.restore(pair);assert(!pair.replaying&&!pair.decoy);assert.equal(pair.held,0)
console.log('promotion, right reel restart, save and exclusions OK')
const vm=require('node:vm'),fs=require('node:fs')
const calls=[[],[],[]]
const canvases=calls.map(a=>({getContext:()=>({canvas:{width:168,height:144},clearRect(){a.length=0},drawImage(...args){a.push(args)}})}))
const ctx={document:{querySelectorAll:()=>canvases},icons:[0,1,2,3,4],reelRules:r}
vm.runInNewContext(fs.readFileSync(__dirname+'/display.js','utf8'),ctx)
for(const x of [0,1,2,4]){
 const p={faces:[x,x,x],decoy:[x,x,(x+1)%3],replaying:true,held:7}
 const sample=t=>{ctx.paint(r.shown(p,t),t,null,p);return JSON.stringify(calls.slice(0,2))}
 const before=sample(0),right=JSON.stringify(calls[2])
 assert.equal(sample(r.rewind+250),before)
 assert.notEqual(JSON.stringify(calls[2]),right)
 assert.equal(sample(r.landAt),before)
 assert(calls.every(a=>a.some(([img,_,y])=>img===x&&y===12)))
}
console.log('canvas: left and middle fixed, right advances to match OK')
