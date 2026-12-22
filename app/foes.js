function foe(id){
 const bodies=[
 '<path fill="#8dc556" d="M47 40Q14 35 16 10Q30 7 39 18Q37 5 52 3Q62 7 61 21Q73 11 85 16Q81 38 47 40Z"/><path fill="#b591d5" d="M48 95Q48 88 38 86Q10 81 13 54Q16 30 50 30Q87 30 87 58Q87 81 61 86L52 96Z"/><path fill="#ffefd6" d="M21 69Q31 76 42 70Q54 77 64 71Q72 75 79 68Q75 81 58 84L51 93Q48 86 36 83Q23 79 21 69Z" stroke="none"/>',
 '<path fill="#ffe1b3" d="M30 46Q34 59 22 74Q15 96 46 90L52 86Q88 99 80 74Q69 60 69 46Z"/><path fill="#e05e56" d="M5 44Q18 4 48 6Q81 5 95 43Q100 60 50 53Q-1 62 5 44Z"/><g fill="#ffdda3" stroke="none"><circle cx="30" cy="30" r="9"/><circle cx="63" cy="21" r="7"/><circle cx="78" cy="39" r="6"/></g>',
 '<path fill="#955733" d="M19 65L4 47L5 34L15 41L17 26L26 38L22 80L10 91L31 88L39 94L58 87L88 92L78 76L79 63L96 43L93 32L82 44L73 29L78 19L21 19Z"/><path fill="#ffcd80" d="M19 21Q20 9 49 10Q81 9 80 21Q79 34 48 33Q19 34 19 21Z"/><path fill="none" stroke="#bb7240" d="M34 21Q48 14 65 21Q54 27 44 23"/><path fill="#81bf60" d="M63 17Q63 4 79 4Q79 16 63 17Z"/><path fill="#cc8558" stroke="none" d="M25 62Q34 38 69 47Q83 77 52 82Q25 84 25 62Z"/>'
 ]
 return '<svg viewBox="0 0 100 100" width="100%" height="100%"><g stroke="#462c28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+bodies[id]+'<g transform="translate(0 '+[0,12,1][id]+')"><path fill="#fff9c9" d="M26 48L43 55Q28 65 26 48M74 48L57 55Q72 65 74 48Z"/><path stroke-width="3" fill="none" d="M43 64Q47 68 50 63Q54 68 57 64"/><path stroke="#ee8a7b" d="M23 61L29 62M71 62L77 61"/></g></g></svg>'
}
