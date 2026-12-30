import io,os,struct,zlib,zipfile,hashlib,sys
from PIL import Image
def files():
    o=[]
    for b,d,n in os.walk('z'):
        d[:]=sorted(x for x in d if x!='__pycache__')
        for x in sorted(n): o.append(os.path.relpath(os.path.join(b,x),'z'))
    return sorted(o,key=lambda x:(x!='START-HERE.md',x))
def note(png,s):
    c=b'iTXtDescription\0\0\0\0\0'+s.encode();return png[:33]+struct.pack('>I',len(c)-4)+c+struct.pack('>I',zlib.crc32(c))+png[33:]
def pack(front,out):
    i=Image.open(front).convert('RGB').quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG);b=io.BytesIO();i.save(b,'PNG',optimize=True)
    p=note(b.getvalue(),'RiskMandate starter kit. This PNG is also a ZIP: unzip it and start at START-HERE.md. It helps a person and their agent to write down what the agent can do and what the person wants.')
    z=io.BytesIO()
    with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as f:
        for n in files():
            q=zipfile.ZipInfo(n,(2026,12,29,0,0,0));q.compress_type=zipfile.ZIP_DEFLATED;q.external_attr=0o644<<16;f.writestr(q,open('z/'+n,'rb').read())
    # offsets are counted from the start of the file, so that every unzip opens it with no warning
    zb=bytearray(z.getvalue());e=zb.rindex(b'PK\5\6');cd=struct.unpack('<I',zb[e+16:e+20])[0];k=cd
    while zb[k:k+4]==b'PK\1\2':
        a,b2,c=struct.unpack('<HHH',zb[k+28:k+34]);o=struct.unpack('<I',zb[k+42:k+46])[0];zb[k+42:k+46]=struct.pack('<I',o+len(p));k+=46+a+b2+c
    zb[e+16:e+20]=struct.pack('<I',cd+len(p));open(out,'wb').write(p+zb);print(out,len(p),len(zb),hashlib.sha256(p+zb).hexdigest()[:12])
if __name__=='__main__':
    for a in sys.argv[1:]: pack(f't/front{a}.png',f't/starter{a}.png')
    for a in sys.argv[1:]:
        i=Image.open(f't/starter{a}.png').convert('RGB');k=1600/max(i.size);i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS).save(f't/photo{a}.jpg',quality=72)
