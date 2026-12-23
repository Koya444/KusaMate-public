// 「トン」：クリックの数だけで進む。気づくのは一度きりで、雲の上の町まで歩いたあと
const a=require('node:assert/strict'),t=require('./ton'),d=require('./debt'),folk=require('./folk'),fs=require('node:fs')
const s=t.init({total:20963,far:5});a.equal(t.stage(s),0);a.equal(t.count(s),0)
t.steps.forEach((n,i)=>{s.total=20963+n-1;a.equal(t.stage(s),i);s.total++;a.equal(t.stage(s),i+1)})
s.total=20963+t.meet-1;a.equal(t.find(s),null);s.total++
a.equal(t.find({...s,ton:{...s.ton},far:4}),null);a.equal(t.find({...s,ton:{...s.ton},quiet:true}),null);a.equal(t.find({...s,ton:{...s.ton},burn:{}}),null)
a.deepEqual(t.find(s),{type:'ton'});a.equal(t.stage(s),5);a.equal(t.find(s),null)
a.equal(t.stage(t.init(s)),5);a.equal(t.stage({total:9e9}),0)
a(d.lasts({type:'ton'})>17000)
const at=n=>folk.scene(0,0,false,false,undefined,n);a(!/stone/.test(at(1)));a(/stone/.test(at(2)));a.notEqual(at(3),at(4));a.notEqual(at(4),at(5))
const v=fs.readFileSync(__dirname+'/tonview.js','utf8');for(const m of v.matchAll(/(?:snd\([^']*|play\()'([a-z]+)'/g))a(m[1]==='voice'||fs.existsSync(__dirname+'/sound/se_'+m[1]+'.mp3'),m[1])
console.log('ton: hints and meeting OK')
