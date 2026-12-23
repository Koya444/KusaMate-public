'use strict'
// 森の商店の店主、たぬきのぽん。頭の葉っぱで、くさの目利きをする
const keeper=(()=>{
 const ink='#43281c'
 const both=art=>art+'<g transform="translate(150 0) scale(-1 1)">'+art+'</g>'
 const eyes={
  calm:'<g class="blink">'+both('<ellipse cx="58" cy="74" rx="3.700" ry="4.500" fill="#4d2f26" stroke="none"/><path fill="none" stroke-width="2.4" d="M53 61Q57 58.500 61 60"/>')+'</g>',
  joy:both('<path fill="none" stroke-width="3.2" d="M50 75Q57 67 64 75"/>'),
  sorry:both('<path fill="none" stroke-width="3.2" d="M50 73Q57 78 63 74"/><path fill="none" stroke-width="2.800" d="M48 62L58 58"/>')
 }
 const mouth={
  calm:'<path fill="none" stroke-width="2.800" d="M68.500 86Q71.800 90 75 86Q78.200 90 81.500 86"/>',
  joy:'<path fill="#e58a84" stroke-width="2.800" d="M67 86.500Q75 89.500 83 86.500Q83 96 75 96Q67 96 67 86.500Z"/>',
  sorry:'<path fill="none" stroke-width="2.800" d="M70 91Q75 86.500 80 91"/>'
 }
 return mood=>'<svg viewBox="0 0 150 156" class="'+mood+'" stroke="'+ink+'" stroke-width="3.900" stroke-linejoin="round" stroke-linecap="round">'+
  // しっぽ・体・前かけ
  '<path fill="#c99f78" d="M106 150C128 156 150 146 147 124C145 108 130 102 120 110C112 116 112 124 104 128Z"/><path fill="#8f6a52" stroke="none" d="M145 116C142 107 131 104 122 110C124 118 134 122 145 116Z"/><path fill="none" d="M106 150C128 156 150 146 147 124C145 108 130 102 120 110"/>'+
  '<path fill="#c99f78" d="M32 160C24 128 38 104 75 104C112 104 126 128 118 160Z"/><path fill="#7fae8c" d="M50 110C62 118 88 118 100 110L105 160H45Z"/><path fill="#f8e7c0" stroke-width="2.800" d="M64 132H86V142C86 149 64 149 64 142Z"/>'+
  '<g class="head">'+both('<path fill="#c99f78" d="M32 48C22 34 22 17 34 15C46 14 56 24 59 34Z"/><path fill="#8f6a52" stroke="none" d="M35 41C29 32 29 24 35 23C42 23 48 29 50 34Z"/>')+
  '<path fill="#d9b48f" d="M75 27C102 26 119 40 121 59C122 65 130 68 131 74C130 79 126 81 127 86C120 102 100 109 75 109C50 109 30 102 23 86C24 81 20 79 19 74C20 68 28 65 29 59C31 40 48 26 75 27Z"/>'+
  both('<path fill="#a07a60" stroke="none" d="M69 66C64 58 51 58 43 66C36 74 34 84 41 87C51 89 62 85 67 78C70 74 71 70 69 66Z"/><ellipse cx="57" cy="73" rx="8.800" ry="9.600" fill="#fff3dc" stroke="none"/>')+
  '<path fill="#fff3dc" stroke="none" d="M75 73C88 72 98 80 96 90C94 100 86 104 75 104C64 104 56 100 54 90C52 80 62 72 75 73Z"/>'+
  both('<ellipse cx="42" cy="90" rx="5" ry="4.500" fill="#f7a98c" opacity=".8" stroke="none"/>')+
  eyes[mood]+'<path fill="'+ink+'" stroke="none" d="M70.500 79Q75 76.500 79.500 79Q79 83.500 75 84Q71 83.500 70.500 79Z"/>'+mouth[mood]+
  '<path fill="#a9d583" d="M80 30C62 34 46 24 44 9C44 4 48 2 52 4C70 2 82 14 80 30Z"/><path fill="none" stroke-width="2.700" d="M54 12Q68 17 76 27"/></g>'+
  both('<path fill="#d9b48f" d="M28 160C26 146 32 138 42 138C52 138 57 146 55 160Z"/><path fill="none" stroke-width="2.600" d="M37 156V151M45 156V151"/>')+'</svg>'
})()
