const wearArt=(()=>{
 const outlines={
 straw:'<path fill="#ffcf69" d="M20 33Q20 4 50 4T80 33Z"/><path fill="#e7654c" d="M20 22Q50 28 80 22L81 35H19Z"/><ellipse cx="50" cy="36" rx="47" ry="9" fill="#ffdc82"/><path stroke="#b68438" stroke-width="2" d="M29 32l-4 6m16-6-4 6m16-6-4 6m16-6-4 6m16-6-4 6"/>',
 cap:'<path fill="#69c690" d="M12 36Q13 6 46 6T82 34Z"/><path fill="#318776" d="M46 6Q69 12 63 34H81Q80 9 46 6"/><path fill="#ffcf60" d="M13 31Q65 23 95 34Q89 47 48 40L12 39Z"/><circle cx="48" cy="6" r="4" fill="#ffdb79"/>',
 crown:'<path fill="#ffc747" d="M14 43L7 9L32 24L50 3L67 24L93 9L85 43Z"/><path fill="#fff1a1" d="M14 35H85V45H14Z"/><path fill="#ff6c78" d="M50 17L57 24L50 32L43 24Z"/>',
 sickle:'<path fill="#b17b4b" d="M45 27H57V95H45Z"/><path fill="#c6f4ed" d="M37 15Q83 6 85 56Q71 29 37 33Z"/><path stroke="#ffcf55" d="M47 70h8m-8 9h8"/>',
 rod:'<path fill="#b28556" d="M45 24H55V94H45Z"/><path fill="#63bf73" d="M51 60Q55 39 76 44Q73 61 51 60Z"/><path fill="#ff99a6" d="M39 14C36 -1 63 -1 61 14C79 6 85 30 68 32C80 48 55 57 50 41C43 57 20 47 32 32C15 28 21 6 39 14Z"/><circle cx="50" cy="26" r="10" fill="#ffe082"/>',
 blade:'<path fill="#ffeb97" d="M42 64L37 21L50 3L63 21L58 64Z"/><path d="M50 19V62" stroke="#ed9835"/><path fill="#af7450" d="M44 62H56V94H44Z"/><path fill="#ffc644" d="M22 56L50 60L78 56V69H22Z"/><circle cx="50" cy="63" r="9" fill="#54d8c1"/>',
 bow:'<path fill="#ee5165" d="M40 28L17 73L37 69L43 83L50 40L58 83L66 69L83 73L59 28Z"/><path fill="#ff8591" d="M50 33Q-7 -6 6 35Q-4 73 50 41Q106 73 94 35Q106 -6 50 33Z"/><circle cx="50" cy="36" r="13" fill="#ffe698"/>',
 bell:'<circle cx="50" cy="16" r="10" fill="#d46f41"/><path fill="#ffce37" d="M50 21Q74 20 75 51L88 65Q50 82 12 65L25 51Q26 20 50 21Z"/><path fill="#f29439" d="M16 65Q50 56 84 65Q50 86 16 65Z"/><circle cx="50" cy="70" r="9" fill="#ffeb81"/>',
 bag:'<path fill="#b16f3a" d="M47 25L43 6H58L54 29Z"/><path fill="#f2ac53" d="M17 42Q10 83 50 95Q90 83 83 42Z"/><path fill="#996140" d="M11 46Q10 18 50 18Q90 18 89 46Q50 56 11 46Z"/><circle cx="50" cy="52" r="9" fill="#ffdb5e"/>'
 }
 function svg(id,lv=1){
 const h=gear.items.find(it=>it.id===id).slot===0?50:100
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 '+(h+8)+'" width="100%" height="100%" overflow="visible"><g stroke="#43281c" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(h===50?4:6)+'">'+outlines[id]+'</g>'+(lv>=2?'<path transform="translate(79 '+(h===50?27:25)+')" stroke="#58341e" stroke-width="3" fill="'+['','','#72e6ac','#7ce1ff','#dba6ff','#fff37b'][lv]+'" d="M0 -13L5 -4L14 0L5 4L0 13L-5 4L-14 0L-5 -4Z"/>':'')+'</svg>'
 }
 // Reference points are measured against 120px transparent frames.
 const heads=[
 [[60,20],[60,20],[59,19],[61,20],[59,19],[64,19,10],[60,19],[60,20],[47,40,-13]],
 [[60,21],[51,21],[59,18],[59,21],[60,21],[49,21,-9],[59,18],[56,21],[43,45,-17]],
 [[47,25],[46,26],[49,24],[46,26],[49,30],[58,28,12],[53,24],[46,33],[44,38,-12]]]
 function jewel(id){
 const color=gear.gems[id].color
 return '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 2 41 15 39 32 24 46 9 32 7 15Z" fill="'+color+'" stroke="#4b3226" stroke-width="3"/><path d="M9 15 24 4 39 15 31 16 23 11 16 18Z" fill="white" opacity=".65"/><path d="M9 16 16 19 21 36 37 17 38 31 24 44 11 31Z" fill="#421547" opacity=".33"/><path d="m20 13 2 6 6 2-6 2-2 7-2-7-6-2 6-2Z" fill="white"/></svg>'
 }
 function outfit(h,p,set,levels,stone){
 const [x,y,a=-6]=heads[h][p]
 return set.map((id,i)=>{
 if(!id)return ''
 const sleep=p===8
 const [cx,cy,w,rot]=i===0?[x,y+1,66,a]:i===1?[sleep?90:Math.min(95,x+40),sleep?86:76,61,sleep?64:20]:[sleep?x+12:x-(id==='bag'?14:8),sleep?90:[83,80,79][h]+(id==='bag'?6:0)-(p===2?8:0)+(p===7?5:0),id==='bag'?28:25,-12]
 return '<span style="position:absolute;left:'+cx/1.2+'%;top:'+cy/1.2+'%;width:'+w/1.2+'%;height:'+(i===0?w*.54:w)/1.2+'%;transform:translate(-50%,-50%) rotate('+rot+'deg);pointer-events:none">'+svg(id,levels[id])+'</span>'
 }).join('')+(stone?'<span style="position:absolute;left:4%;top:40%;width:19%;height:19%;filter:drop-shadow(0 0 3px '+stone.color+');pointer-events:none">'+jewel(stone.id)+'</span>':'')
 }
 return {svg,outfit,jewel}
})()
