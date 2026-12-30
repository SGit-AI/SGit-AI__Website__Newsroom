import json,hashlib,base64,zipfile,io,struct,zlib,sys,os,subprocess
from cryptography.hazmat.primitives.asymmetric import ec,utils
from cryptography.hazmat.primitives import hashes
README=__import__('subprocess').run(['node','--input-type=module','-e',"import {README} from 'WORK/sk/lib/parcel.js';process.stdout.write(README)"],capture_output=True).stdout
sha=lambda b:hashlib.sha256(b).hexdigest()
u=lambda n:base64.urlsafe_b64encode(n.to_bytes(32,'big')).rstrip(b'=').decode()
class K:
  def __init__(s):
    s.k=ec.generate_private_key(ec.SECP256R1()); p=s.k.public_key().public_numbers(); s.j=dict(kty='EC',crv='P-256',x=u(p.x),y=u(p.y))
    s.fp=' '.join(sha(f"{s.j['x']}.{s.j['y']}".encode())[:20][i:i+4] for i in range(0,20,4))
  def sign(s,b):
    r,t=utils.decode_dss_signature(s.k.sign(b,ec.ECDSA(hashes.SHA256()))); return base64.b64encode(r.to_bytes(32,'big')+t.to_bytes(32,'big'))+b'\n'
def png(c=0):
  ch=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d))
  return b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',1,1,8,0,0,0,0))+ch(b'IDAT',zlib.compress(bytes([0,c])))+ch(b'IEND',b'')
def tree(f): return sha(''.join(f'{sha(d)}  {n}\n' for n,d in sorted(f.items())).encode())
def review(skill,**kw):
  r=dict(tree=tree(skill),reviewed_by='R',how='read',uses=[],asks_the_agent=[],findings=[],limits='none'); r.update(kw); return r
def make(out,key,skill,name='demo',card=None,rev=None,steps=(),extra=(),front=0,zipbytes=None,mut=None,step1=None,gap=b'',comment=b''):
  c=dict(name=name,version='1.0',source='here',licence='MIT',tree=tree(skill),reviews=[])
  files={f'skill/{name}/{n}':d for n,d in skill.items()}
  if rev is not None:
    rb=json.dumps(rev).encode() if not isinstance(rev,bytes) else rev; files['review/a.json']=rb; c['reviews']=[dict(file='review/a.json',sha256=sha(rb))]
  c.update(card or {}); files['card.json']=json.dumps(c).encode()
  prev=None; z=[('README.txt',README)]; pic=png(front)
  allst=[(key,dict(kind='made',by='me',at='2026-01-01T00:00:00Z',message='',title='t',files=[dict(name=n,size=len(d),sha256=sha(d)) for n,d in files.items()],**(step1 or {})))]+list(steps)
  for i,(k,s) in enumerate(allst,1):
    s={**dict(format='picture-parcel trial 1',step=i,previous=prev,by='x',at='2026-01-01T00:00:00Z',message=''),**s,'key':k.j,'picture':sha(pic)}
    raw=json.dumps(s).encode(); prev=sha(raw); z+=[(f'parcel/{i}.json',raw),(f'parcel/{i}.sig',k.sign(raw))]
  z+=[('files/'+n,d) for n,d in files.items()]+list(extra)
  if mut: z=mut(z)
  o=io.BytesIO(); o.write(pic+gap)
  import warnings; warnings.simplefilter('ignore')
  Z=zipfile.ZipFile(o,'a',zipfile.ZIP_DEFLATED)
  for n,d in z: Z.writestr(n,d)
  Z.comment=comment; Z.close(); open(out,'wb').write(o.getvalue())
SP='WORK/sk/in/open-a-skill-picture/scripts/skillpic.py'
def run(*a):
  p=subprocess.run([sys.executable,'-I','-B',SP,*a],capture_output=True,text=True,timeout=300); return p.returncode,p.stdout,p.stderr
