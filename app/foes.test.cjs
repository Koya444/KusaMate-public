const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const code=['foes.js','sticker-art.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n;\n')
const {foe,stickerArt}=vm.runInNewContext(code+';({foe,stickerArt})')
const sprites=[]
for(const id of [0,1])for(let n=0;n<3;n++)sprites.push(foe(id,1,n))
for(let tier=0;tier<6;tier++)sprites.push(foe(2,tier))
a.equal(new Set(sprites).size,12)
for(const svg of sprites){
 a.match(svg,/^<svg .*<\/svg>$/)
 a.doesNotMatch(svg,/undefined|NaN|\bid=|<script/)
}
for(const [id,tier] of [['old',2],['thousand',3],['world',4]])a(stickerArt.memo(id).includes(foe(2,tier)))
a.equal(foe(3),foe(2,5))
console.log('12 enemy designs and commemorative stickers OK')
