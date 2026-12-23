// 住人は、返すほど増える。夜逃げで戻った町では、ひとりが待っている
const a=require('node:assert/strict'),folk=require('./folk')
for(let t=0;t<5;t++){
 let last=-1
 for(let n=0;n<4;n++){
  const c=folk.crowd(t,n,false,false);a(c.length>last,t+' '+n);last=c.length
  a.equal(new Set(c).size,c.length)
  const art=folk.scene(t,n,true,true);a(!/undefined|NaN/.test(art))
  a.equal((art.match(/<(?:g|svg|folk-one|b)[ >]/g)||[]).length,(art.match(/<\/(?:g|svg|folk-one|b)>/g)||[]).length)
 }
}
for(let t=0;t<4;t++){a.deepEqual(folk.crowd(t,0,false,false),[]);a.deepEqual(folk.crowd(t,0,true,false),['alone'])}
a.deepEqual(folk.crowd(4,0,false,false),['main'])
a(!folk.crowd(0,3,false,false).includes('guest'));a(folk.crowd(0,3,false,true).includes('guest'))
console.log('folk: residents OK')
