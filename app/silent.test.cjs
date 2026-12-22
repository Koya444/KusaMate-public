// 演出は、動き・光・音で伝える。画面で実況する言葉が戻っていないことを確かめる
const a=require('node:assert/strict'),fs=require('node:fs')
const banned=/激熱|極熱|逆\s*回\s*転|フリーズ！|時が止まった|注目！|を狙え|再始動！|揃い|突入|目押し成功|大当たり|'MISS'|出現！|ダメージ|AT END|CZ END|復活/
for(const f of ['ui','heat','impact','blackout','trail','harvest','scenes','index'])fs.readFileSync(__dirname+'/'+f+(f==='index'?'.html':'.js'),'utf8').split('\n').forEach((line,i)=>{
 if(line.trim().startsWith('//')||line.includes("setAttribute('aria-label'")||line.includes('const header=')||line.includes("el('moveInfo')"))return
 a(!banned.test(line),f+':'+(i+1)+' '+line.trim().slice(0,90))
})
console.log('no narration text OK')
