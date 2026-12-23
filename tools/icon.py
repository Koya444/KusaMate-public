"""アプリのアイコン（icon.ico / tray.ico / tray-off.ico / icon-512.png）を描く。 python icon.py <出力先>"""
import os,sys,subprocess,io,struct
from PIL import Image
D=os.path.abspath(sys.argv[1]).replace('\\','/')
ink='#43281c'
# 「草」の字。草かんむりの2本は、ほんものの芽になっている
def kusa(c,leaf,vein):
    a=f'<g fill="none" stroke="{c}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">'
    a+='<path d="M42 80Q128 73 214 80M92 93C93 78 92 66 88 52M164 93C163 78 164 66 168 52"/>'
    a+='<path d="M76 117Q128 112 180 117Q183 146 179 175Q128 179 77 175Q73 146 76 117ZM78 146H178"/>'
    a+='<path d="M36 206Q128 198 220 206M128 179C129 200 129 216 127 238"/></g>'
    one=f'<path fill="{leaf}" d="M88 56C62 57 41 43 38 17C66 13 89 30 88 56ZM88 56C84 36 94 17 116 10C124 31 112 50 88 56Z"/>'
    return a+f'<g stroke="{vein}" stroke-width="6" stroke-linejoin="round">'+one+f'<g transform="translate(256 0) scale(-1 1)">{one}</g></g>'
looks={'a':('#8fd06a','#5fae4c','#fffaf0','#e3f7a8','#43281c'),'b':('#fffaf0','#f6e8c8','#4d2f26','#8fd06a','#43281c')}
def svg(kind):
    t,b,c,leaf,vein=looks[kind]
    body=f'<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="{t}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><rect x="6" y="6" width="244" height="244" rx="58" fill="url(#g)" stroke="{ink}" stroke-width="7"/>'+f'<g transform="translate(10.200 13) scale(.92)">{kusa(c,leaf,vein)}</g>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="1024" height="1024">{body}</svg>'
# 40px以下は、1マスずつ線の位置を決める。横線5本：草かんむり・日の3本・十。葉は両はしのふくらみだけ
#        線 芽の上 横線のy             日の左右  外側の横線 芽の左右
grids={16:(1,2,(4,6,8,10,12),(5,10),(3,12),(5,10),14),
       20:(1,2,(5,8,10,12,15),(6,13),(3,16),(6,13),18),
       24:(2,2,(5,9,12,15,18),(6,16),(3,20),(6,16),21),
       32:(2,3,(7,12,16,20,24),(9,21),(4,27),(9,21),28),
       40:(3,3,(9,15,20,25,30),(10,27),(5,34),(10,27),36)}
def small(n,look='a'):
    from PIL import ImageDraw
    t,b,c,leaf,_=looks[look];k=8
    im=Image.new('RGBA',(n*k,n*k));d=ImageDraw.Draw(im)
    d.rounded_rectangle((0,0,n*k-1,n*k-1),n*k*.23,fill=ink)
    e=k*(1 if n<32 else 1.4);d.rounded_rectangle((e,e,n*k-1-e,n*k-1-e),n*k*.19,fill='#64ad4d' if look=='a' else t)
    im=im.convert('RGBa').resize((n,n),Image.BOX).convert('RGBA');d=ImageDraw.Draw(im)
    w,top,ys,(l,r),(ol,or_),(sl,sr),bot=grids[n]
    H=lambda y,x0,x1:d.rectangle((x0,y,x1,y+w-1),fill=c)
    V=lambda x,y0,y1:d.rectangle((x,y0,x+w-1,y1),fill=c)
    H(ys[0],ol,or_+ (w-1 if n>16 else 0));H(ys[4],ol,or_+(w-1 if n>16 else 0))
    for y in ys[1:4]:H(y,l,r+w-1)
    V(l,ys[1],ys[3]+w-1);V(r,ys[1],ys[3]+w-1)
    V(sl,top,ys[0]+w-(n==16));V(sr,top,ys[0]+w-(n==16))
    m=(n-w)/2;m0=int(m)
    x1=m0+w-1+(1 if (n-w)%2 else 0);d.rectangle((m0,ys[3]+w,x1,bot-1),fill=c)
    q=max(1,w)
    for x in (sl-q,sl+w-1+0):pass
    d.rectangle((sl-q-(q>1),top,sl-1,top+q-1),fill=leaf);d.rectangle((sr+w,top,sr+w+q-1+(q>1),top+q-1),fill=leaf)
    return im
E_='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
def shot(kind):
    open(f'{D}/{kind}.svg','w',encoding='utf8').write(svg(kind))
    open(f'{D}/{kind}.html','w',encoding='utf8').write('<style>body{margin:0}svg{display:block}</style>'+svg(kind))
    return subprocess.Popen([E_,'--headless','--disable-gpu','--hide-scrollbars',f'--user-data-dir={D}/ud_{kind}','--default-background-color=00000000','--window-size=1024,1024',f'--screenshot={D}/{kind}.png',f'file:///{D}/{kind}.html'],stderr=subprocess.DEVNULL)
for p in [shot('a'),shot('b')]:p.wait()
src={k:Image.open(f'{D}/{k}.png').convert('RGBA') for k in('a','b')}
def at(n,k):
    if k=='small':return small(n) if n<48 else at(n,'a')
    return src['a' if k=='big' else k].convert('RGBa').resize((n,n),Image.LANCZOS).convert('RGBA')
def ico(path,items):
    blobs=[]
    for n,im in items:
        if n==256:
            b=io.BytesIO();im.save(b,'PNG');blobs.append((n,b.getvalue()))
        else:
            px=im.transpose(Image.FLIP_TOP_BOTTOM).tobytes('raw','BGRA');row=((n+31)//32)*4
            blobs.append((n,struct.pack('<IiiHHIIiiII',40,n,n*2,1,32,0,len(px),0,0,0,0)+px+bytes(row*n)))
    off=6+16*len(blobs);h=struct.pack('<HHH',0,1,len(blobs));t=b''
    for n,b in blobs:h+=struct.pack('<BBBBHHII',n%256,n%256,0,0,1,32,len(b),off);off+=len(b);t+=b
    open(path,'wb').write(h+t)
S_=[16,20,24,32,40];B_=[48,64,96,128,256]
ico(D+'/icon.ico',[(n,at(n,'small')) for n in S_]+[(n,at(n,'big')) for n in B_])
def grey(im):   # 計測を止めているあいだのトレイ。色が抜けて、うすくなる
    a=im.getchannel('A').point(lambda v:v*7//10);g=im.convert('L').convert('RGBA');g.putalpha(a);return g
ico(D+'/tray.ico',[(n,at(n,'small')) for n in S_+[48]]);ico(D+'/tray-off.ico',[(n,grey(at(n,'small'))) for n in S_+[48]])
at(512,'big').save(D+'/icon-512.png')
W=Image.new('RGBA',(1240,560),'#fff')
for r,bg in enumerate(['#f3f3f3','#202020']):
    W.paste(Image.new('RGBA',(1240,280),bg),(0,280*r));x=12
    for n,k in[(256,'a'),(256,'b'),(128,'a'),(64,'a'),(48,'a')]:W.alpha_composite(at(n,k),(x,280*r+12));x+=n+10
    y=280*r+150;x=552
    for n in S_:W.alpha_composite(small(n),(x,y));W.alpha_composite(grey(small(n)),(x,y+50));x+=n+14
    x=790
    for n,z in[(16,8),(20,6),(24,5)]:W.alpha_composite(small(n).resize((n*z,n*z),0),(x,280*r+150));x+=n*z+12
W.convert('RGB').save(D+'/sheet.png')
