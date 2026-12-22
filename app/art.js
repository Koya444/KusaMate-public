// Reel symbols share the warm ink and simple highlights of the mascots.
function symbol(id){
 const a=document.createElement('canvas');a.width=168;a.height=120
 const c=a.getContext('2d')
 c.scale(2.25,2.25);c.translate(37,26)
 c.lineCap=c.lineJoin='round'
 function draw(d,fill,ink='#523126',w=2.7){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  c.strokeStyle=ink;c.lineWidth=w;c.stroke(p)
 }
 const shine=d=>draw(d,null,'#fffbe3',3.3)
 if(id===0){
  draw('M-9 18Q-9 4 -22 -7Q-11 -10 -5 -2Q-7 -12 3 -21Q9 -10 6 -1Q13 -10 22 -9Q11 4 10 18Z','#90d774')
  draw('M-4 13L-8 4M4 13L8 3',null,'#449449',2.5)
  draw('M-11 10Q0 13 11 10L10 18Q1 22 -10 18Z','#ffca61')
  shine('M0 -8L2 -13')
 }else if(id===1){
  draw('M-4 -14Q-6 -23 0 -22Q6 -23 4 -14M-6 14Q0 28 6 14','#ffac3c')
  draw('M-19 11C-8 2 -18 -15 0 -16C18 -15 8 2 19 11Q21 17 0 16Q-21 17 -19 11Z','#ffcc55')
  draw('M-15 10Q0 7 15 10',null,'#da8126',3)
  shine('M-7 -3Q-7 -9 -2 -10')
 }else if(id===2){
  draw('M-12 7Q1 -1 1 -17Q4 -6 12 6',null)
  draw('M1 -16Q12 -26 21 -12Q7 -8 1 -16Z','#86cc6b')
  for(const x of [-10,10]){
   c.save();c.translate(x,x<0?6:10)
   draw('M-11 0A11 11 0 1 0 11 0A11 11 0 1 0 -11 0','#ff6573')
   shine('M-6 -2L-3 -5');c.restore()
  }
 }else if(id===3){
  draw('M-15 -4A16 16 0 1 1 -13 11L-6 6A8 8 0 1 0 -7 -4L-1 -4L-12 6L-22 -4Z','#78cfea')
 }else{
  draw('M-18 -18L18 -18L18 -9Q6 1 5 19H-9Q-7 4 6 -8H-9L-10 -4H-18Z','#fa5f58')
  shine('M-13 -13H3')
 }
 return a
}
const icons=[0,1,2,3,4].map(symbol)
