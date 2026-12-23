"""配布用のexeに、アイコンとアプリ情報を書きこむ。 python stamp.py <exe> <icon.ico> <package.json>"""
import ctypes,json,struct,sys
from ctypes import wintypes as w
exe,icon,pkg=sys.argv[1:4]
p=json.load(open(pkg,encoding='utf8'));name=p['productName'];v=[int(x) for x in p['version'].split('.')]+[0]
k=ctypes.WinDLL('kernel32',use_last_error=True)
k.BeginUpdateResourceW.restype=w.HANDLE;k.BeginUpdateResourceW.argtypes=[w.LPCWSTR,w.BOOL]
k.UpdateResourceW.argtypes=[w.HANDLE,ctypes.c_void_p,ctypes.c_void_p,w.WORD,ctypes.c_char_p,w.DWORD]
k.EndUpdateResourceW.argtypes=[w.HANDLE,w.BOOL]
k.LoadLibraryExW.restype=w.HMODULE;k.LoadLibraryExW.argtypes=[w.LPCWSTR,w.HANDLE,w.DWORD]
k.FreeLibrary.argtypes=[w.HMODULE]
CB=ctypes.WINFUNCTYPE(w.BOOL,w.HMODULE,ctypes.c_void_p,ctypes.c_void_p,w.WORD,ctypes.c_void_p)
NB=ctypes.WINFUNCTYPE(w.BOOL,w.HMODULE,ctypes.c_void_p,ctypes.c_void_p,ctypes.c_void_p)
k.EnumResourceNamesW.argtypes=[w.HMODULE,ctypes.c_void_p,NB,ctypes.c_void_p]
k.EnumResourceLanguagesW.argtypes=[w.HMODULE,ctypes.c_void_p,ctypes.c_void_p,CB,ctypes.c_void_p]
def check(ok):
    if not ok:raise ctypes.WinError(ctypes.get_last_error())
# いま入っているアイコンと情報を調べる
h=k.LoadLibraryExW(exe,None,2);check(h);old=[]
for t in (3,14,16):
    names=[]
    k.EnumResourceNamesW(h,t,NB(lambda m,t_,n,_:names.append(n if n<65536 else ctypes.wstring_at(n)) or True),None)
    for n in names:
        q=ctypes.create_unicode_buffer(n) if isinstance(n,str) else None
        k.EnumResourceLanguagesW(h,t,ctypes.addressof(q) if q else n,CB(lambda m,t_,n_,l,_:old.append((t,n,l)) or True),None)
k.FreeLibrary(h)
def pad(b):return b+bytes(-len(b)%4)
def block(key,value=b'',kids=b'',text=0,n=None):
    head=pad(struct.pack('<HHH',0,len(value) if n is None else n,text)+(key+'\0').encode('utf-16le'))
    b=head+value
    if kids:b=pad(b)+kids
    return struct.pack('<H',len(b))+b[2:]
def string(key,s):return pad(block(key,(s+'\0').encode('utf-16le'),text=1,n=len(s)+1))
ver='.'.join(map(str,v[:3]))
strings=b''.join(string(a,b) for a,b in {'CompanyName':'Koya444','FileDescription':name,'FileVersion':ver,'InternalName':'KusaStory','LegalCopyright':'© 2026 Koya444','OriginalFilename':'KusaStory.exe','ProductName':name,'ProductVersion':ver}.items())
ms,ls=v[0]<<16|v[1],v[2]<<16|v[3]
fixed=struct.pack('<13I',0xFEEF04BD,0x10000,ms,ls,ms,ls,0x3f,0,0x40004,1,0,0,0)
info=block('VS_VERSION_INFO',fixed,pad(block('StringFileInfo',kids=block('041104b0',kids=strings,text=1),text=1))+block('VarFileInfo',kids=block('Translation',struct.pack('<HH',0x411,1200)),text=1))
ico=open(icon,'rb').read();count=struct.unpack_from('<H',ico,4)[0]
u=k.BeginUpdateResourceW(exe,False);check(u)
for t,n,l in old:
    q=ctypes.create_unicode_buffer(n) if isinstance(n,str) else None
    check(k.UpdateResourceW(u,t,ctypes.addressof(q) if q else n,l,None,0))
group=struct.pack('<HHH',0,1,count)
for i in range(count):
    e=struct.unpack_from('<BBBBHHII',ico,6+16*i);data=ico[e[7]:e[7]+e[6]]
    check(k.UpdateResourceW(u,3,i+1,1041,data,len(data)));group+=struct.pack('<BBBBHHIH',*e[:7],i+1)
check(k.UpdateResourceW(u,14,1,1041,group,len(group)));check(k.UpdateResourceW(u,16,1,1041,info,len(info)))
check(k.EndUpdateResourceW(u,False));print('書きこみ',name,ver,'アイコン',count,'サイズ')
