// 短いメロディで祝わない。使う音は必ず同梱され、使わない音は残さない
const a=require('node:assert/strict'),fs=require('node:fs')
const js=fs.readdirSync(__dirname).filter(f=>f.endsWith('.js')),src=js.map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')
a(!/fanfare|levelup/.test(src))
const names=[...fs.readFileSync(__dirname+'/sounds.js','utf8').match(/for\(const name of \[(.*?)\]/)[1].matchAll(/'(\w+)'/g)].map(x=>x[1])
const files=fs.readdirSync(__dirname+'/sound').filter(f=>/^se_.*\.mp3$/.test(f)).map(f=>f.slice(3,-4))
a.deepEqual([...names].sort(),files.sort())
const credits=fs.readFileSync(__dirname+'/sound/CREDITS.txt','utf8');for(const f of files)a(credits.includes('se_'+f+'.mp3'),f)
console.log('no jingles, sounds and credits match OK')
