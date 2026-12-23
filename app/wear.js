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
 bag:'<path fill="#b16f3a" d="M47 25L43 6H58L54 29Z"/><path fill="#f2ac53" d="M17 42Q10 83 50 95Q90 83 83 42Z"/><path fill="#996140" d="M11 46Q10 18 50 18Q90 18 89 46Q50 56 11 46Z"/><circle cx="50" cy="52" r="9" fill="#ffdb5e"/>',
 hood:'<path stroke-width="3" d="M34 9Q30 -3 20 -2M66 9Q70 -3 80 -2"/><circle cx="19" cy="-2" r="4" fill="#4b2f2b"/><circle cx="81" cy="-2" r="4" fill="#4b2f2b"/><path fill="#e9564b" d="M13 46Q10 6 50 6T87 46Q50 34 13 46Z"/><path d="M50 6V38"/><g fill="#4b2f2b" stroke="none"><circle cx="34" cy="20" r="6"/><circle cx="66" cy="20" r="6"/><circle cx="25" cy="35" r="5"/><circle cx="75" cy="35" r="5"/></g>',
 captain:'<path fill="#fffaf0" d="M12 26Q2 8 30 7Q50 -2 70 7Q98 8 88 26Z"/><path fill="#32588c" d="M15 24Q50 16 85 24V37Q50 30 15 37Z"/><path fill="#27405f" d="M19 37Q50 29 81 37Q76 49 50 48T19 37Z"/><circle cx="50" cy="20" r="8" fill="#ffd05a"/><path stroke-width="2.5" d="M50 15V25M46 21Q50 27 54 21"/>',
 knit:'<path fill="#7fb9e6" d="M17 36Q17 7 50 7T83 36Z"/><path stroke="#fff" stroke-width="4" d="M22 26L31 19L40 26L50 19L60 26L69 19L78 26"/><path fill="#fffdf5" d="M13 34Q50 25 87 34Q91 41 86 47Q50 39 14 47Q9 41 13 34Z"/><circle cx="50" cy="3" r="9" fill="#fffdf5"/>',
 fox:'<path fill="#fffaf0" d="M17 16L22 -4L41 8Q50 6 59 8L78 -4L83 16Q82 39 50 50Q18 39 17 16Z"/><path fill="#e4574b" d="M24 10L26 2L35 9ZM76 10L74 2L65 9Z" stroke-width="2"/><path stroke-width="3.5" d="M29 22Q36 17 42 25M71 22Q64 17 58 25"/><path stroke="#e4574b" stroke-width="3" d="M26 32L36 34M74 32L64 34M50 8V17"/><path fill="#43281c" d="M46 38H54L50 43Z"/>',
 cloud:'<path fill="#fffefa" d="M20 45Q3 44 7 30Q10 20 22 21Q24 5 42 8Q52 -4 65 6Q82 4 82 20Q97 21 94 34Q91 46 76 45Z"/><path stroke="#bcd9ee" stroke-width="4" d="M27 36Q36 41 45 35M55 38Q68 41 76 33"/><path fill="#ffd45f" stroke-width="2.5" d="M71 9L74 16L81 17L76 22L77 29L71 25L65 29L66 22L61 17L68 16Z"/>',
 mill:'<path fill="#b17b4b" d="M46 40H54V97H46Z"/><path fill="#e9695b" d="M50 28Q31 24 34 4Q51 6 50 28Z"/><path fill="#ffd564" d="M50 28Q54 9 74 12Q72 29 50 28Z"/><path fill="#68b7d8" d="M50 28Q69 32 66 52Q49 50 50 28Z"/><path fill="#8fc864" d="M50 28Q46 47 26 44Q28 27 50 28Z"/><circle cx="50" cy="28" r="6" fill="#fff4cf"/>',
 anchor:'<circle cx="50" cy="90" r="7" fill="#ffd05a"/><path fill="#6f8ca6" d="M45 20H55V84H45Z"/><path fill="#8fabc2" d="M10 38L16 14Q22 24 31 26Q50 34 69 26Q78 24 84 14L90 38L80 35Q68 47 50 46T20 35Z"/><path fill="#c98747" d="M30 62H70V71H30Z"/><path stroke="#d9efff" stroke-width="3" d="M30 34Q50 41 70 34"/>',
 icicle:'<path fill="#bdeaff" d="M50 1L65 27L59 63H41L35 30Z"/><path fill="#effcff" stroke="none" d="M49 9L42 31L46 58L51 58Z"/><path fill="#5b93c9" d="M24 59Q50 68 76 59V71Q50 79 24 71Z"/><path fill="#7c6bae" d="M44 72H56V95H44Z"/><path stroke="#fff" stroke-width="3" d="M50 62V71M46 64L54 69M54 64L46 69"/>',
 candy:'<path fill="#e5bd83" d="M46 52H54V97H46Z"/><circle cx="50" cy="32" r="27" fill="#e2453f"/><path fill="#ff8c7a" stroke="none" d="M32 34Q30 17 45 13Q36 23 38 36Z"/><path fill="#ffcf6a" stroke-width="4" d="M33 53Q50 63 67 53Q63 64 50 63T33 53Z"/><path stroke-width="4" d="M50 8Q50 1 56 -1"/><path fill="#75ba5a" stroke-width="4" d="M55 5Q63 -5 73 1Q67 10 55 5Z"/>',
 rainbow:'<path stroke="#f6efdc" stroke-width="3" d="M30 6L22 50L30 94"/><path stroke-width="22" d="M32 9Q88 26 88 50T32 91"/><path stroke="#e85d55" stroke-width="15" d="M32 9Q88 26 88 50T32 91"/><path stroke="#ffd65a" stroke-width="10" d="M32 10Q84 27 84 50T32 90"/><path stroke="#5cc0a3" stroke-width="5" d="M32 11Q80 28 80 50T32 89"/><path stroke-width="4" d="M8 50H70"/><path fill="#fff6c9" stroke-width="4" d="M66 41L82 50L66 59Z"/>',
 clover:'<path stroke="#4c8f3e" stroke-width="8" d="M50 50Q54 76 70 90"/><g fill="#76c257"><path d="M50 49Q24 44 28 25Q34 14 45 24Q53 32 50 49Z"/><path d="M50 49Q55 23 74 27Q85 33 75 44Q67 52 50 49Z"/><path d="M50 49Q76 54 72 73Q66 84 55 74Q47 66 50 49Z"/><path d="M50 49Q45 75 26 71Q15 65 25 54Q33 46 50 49Z"/></g><circle cx="50" cy="49" r="7" fill="#ffe27a"/>',
 shell:'<path fill="#ffb9c4" d="M50 88L38 78Q8 62 13 38Q22 14 50 14T87 38Q92 62 62 78Z"/><path stroke="#e27f93" stroke-width="4" d="M50 78V24M43 74L28 30M57 74L72 30M37 70L18 45M63 70L82 45"/><circle cx="50" cy="86" r="8" fill="#fffaf0"/>',
 bunny:'<path fill="#79b85c" d="M37 41Q17 25 20 6Q39 13 46 38ZM55 38Q58 13 78 6Q80 27 63 42Z"/><path fill="#fffefa" d="M12 66Q15 34 52 34T90 68Q87 89 50 89T12 66Z"/><circle cx="33" cy="60" r="5" fill="#e4574b"/><circle cx="60" cy="60" r="5" fill="#e4574b"/><path stroke="#cfe4f2" d="M25 79Q48 86 74 78"/>',
 lantern:'<path d="M50 3V14"/><path fill="#43281c" d="M36 14H64V22H36Z"/><path fill="#f4703f" d="M36 21Q11 30 13 52T37 82H63Q87 74 87 52T64 21Z"/><path fill="#ffd36b" stroke="none" d="M50 32Q66 46 60 63Q50 73 40 63Q34 46 50 32Z"/><path stroke="#a53d28" stroke-width="3" d="M16 42Q50 50 84 42M16 63Q50 71 84 63"/><path fill="#43281c" d="M37 81H63V88H37Z"/>',
 stardust:'<path fill="#b9875a" d="M38 5H62V21H38Z"/><path fill="#cfeaff" d="M39 20H61V32Q85 41 85 65Q84 94 50 94T15 65Q15 41 39 32Z"/><path fill="#7768b8" stroke="none" d="M20 63Q35 54 51 62T80 60Q81 89 50 90T20 63Z"/><path fill="#ffe06b" stroke-width="3" d="M46 50L51 61L63 63L54 71L56 83L46 77L35 83L38 71L29 63L41 61Z"/><circle cx="67" cy="54" r="4" fill="#fff" stroke="none"/><circle cx="69" cy="76" r="3" fill="#fff" stroke="none"/>'
 }
 // コードの線画がない品は、gear/ の画像を同じ枠に置く
 const picture=(id,h)=>'<image href="gear/'+id+'.png" '+(h===50?'x="6" y="-20" width="88" height="74"':'x="0" y="0" width="100" height="100"')+' preserveAspectRatio="xMidY'+(h===50?'Max':'Mid')+'"/>'
 function svg(id,lv=1){
 const h=gear.items.find(it=>it.id===id).slot===0?50:100
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 '+(h+8)+'" width="100%" height="100%" overflow="visible"><g fill="none" stroke="#43281c" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(h===50?4:6)+'">'+(outlines[id]||picture(id,h))+'</g>'+(lv>=2?'<path transform="translate(79 '+(h===50?27:25)+')" stroke="#58341e" stroke-width="3" fill="'+['','','#72e6ac','#7ce1ff','#dba6ff','#fff37b'][lv]+'" d="M0 -13L5 -4L14 0L5 4L0 13L-5 4L-14 0L-5 -4Z"/>':'')+'</svg>'
 }
 // Reference points are measured against 120px transparent frames.
 const heads=[
 [[60,20],[60,20],[59,19],[61,20],[59,19],[64,19,10],[60,19],[60,20],[47,40,-13]],
 [[60,21],[51,21],[59,18],[59,21],[60,21],[49,21,-9],[59,18],[56,21],[43,45,-17]],
 [[52,14,8],[53,15,9],[55,13,10],[50,14,4],[50,19,2],[72,18,22],[54,12,5],[46,21,-3],[34,30,-17]]]
 // くるりは大きなしっぽが右にあるので、武器と飾りも体に合わせて置く
 const hands=[[80,74],[78,78],[80,70],[78,78],[80,80],[84,76],[82,80],[78,84],[88,86]]
 const chests=[[42,82],[42,82],[44,74],[42,82],[41,86],[41,86],[43,82],[41,88],[58,92]]
 function jewel(id){
 const color=gear.gems[id].color
 return '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 2 41 15 39 32 24 46 9 32 7 15Z" fill="'+color+'" stroke="#4b3226" stroke-width="3"/><path d="M9 15 24 4 39 15 31 16 23 11 16 18Z" fill="white" opacity=".65"/><path d="M9 16 16 19 21 36 37 17 38 31 24 44 11 31Z" fill="#421547" opacity=".33"/><path d="m20 13 2 6 6 2-6 2-2 7-2-7-6-2 6-2Z" fill="white"/></svg>'
 }
 function outfit(h,p,set,levels,stone){
 const [x,y,a=-6]=heads[h][p]
 return set.map((id,i)=>{
 if(!id)return ''
 const sleep=p===8
 const bag=id==='bag',own=h===2&&(i===1?hands[p]:i===2&&chests[p])
 const [cx,cy,w,rot]=i===0?[x,y+1,h===2?58:66,a]:own?[own[0]-(i===2&&bag&&!sleep?6:0),own[1]+(i===2&&bag?6:0),i===1?61:bag?28:25,i===1?(sleep?64:20):-12]:i===1?[sleep?90:Math.min(95,x+40),sleep?86:76,61,sleep?64:20]:[sleep?x+12:x-(id==='bag'?14:8),sleep?90:[83,80,79][h]+(id==='bag'?6:0)-(p===2?8:0)+(p===7?5:0),id==='bag'?28:25,-12]
 return '<span style="position:absolute;left:'+cx/1.2+'%;top:'+cy/1.2+'%;width:'+w/1.2+'%;height:'+(i===0?w*.54:w)/1.2+'%;transform:translate(-50%,-50%) rotate('+rot+'deg);pointer-events:none">'+svg(id,levels[id])+'</span>'
 }).join('')+(stone?'<span style="position:absolute;left:4%;top:40%;width:19%;height:19%;filter:drop-shadow(0 0 3px '+stone.color+');pointer-events:none">'+jewel(stone.id)+'</span>':'')
 }
 return {svg,outfit,jewel}
})()
