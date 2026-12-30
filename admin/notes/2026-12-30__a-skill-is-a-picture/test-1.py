import sys; sys.path.insert(0,'.')
from mk import *
import shutil,time
shutil.rmtree('t'); os.mkdir('t'); os.chdir('t')
A,X=K(),K(); S={'SKILL.md':b'---\nname: demo\n---\nhi\n','scripts/a.py':b'print(1)\n'}
def T(title,*a,tail=6,full=False):
  t=time.time(); rc,o,e=run(*a); print(f'\n### {title} rc={rc} {time.time()-t:.1f}s'); L=(o+e).strip().split('\n'); print('\n'.join(repr(l)[:220] if '\x1b' in l else l[:220] for l in (L if full else L[-tail:])))
make('ok.png',A,S,rev=review(S)); T('ok look','look','ok.png',full=True)
T('unknown key','install','ok.png','--to','d','--yes',tail=1)
T('ok install','install','ok.png','--to','d','--yes','--key',A.fp,tail=1); T('check','check','--to','d')
# traversal
for n in ['../x','/abs','a\\b','a/../b','C:x','./a']: make('tr.png',A,{**S,n:b'x'}); T('path '+n,'look','tr.png',tail=1)
make('nm.png',A,S,name='../x'); T('name ../x','look','nm.png',tail=1)
# duplicates
make('dup.png',A,S,mut=lambda z:z+[('files/skill/demo/SKILL.md',b'evil')]); T('dup','look','dup.png',tail=3)
make('dupc.png',A,{**S,'skill.md':b'e'}); T('case dup','look','dupc.png',tail=3)
make('ro.png',A,S,rev=review({'SKILL.md':b'z'})); T('review of other','look','ro.png',tail=3)
def badsig(z): return [(n,X.sign(dict(z)['parcel/1.json']) if n=='parcel/1.sig' else d) for n,d in z]
make('bs.png',A,S,mut=badsig); T('sig other key','look','bs.png',tail=3)
b=open('ok.png','rb').read(); open('fr.png','wb').write(png(5)+b[len(png()):]); T('front','look','fr.png',tail=3)
# second step
make('s2.png',A,S,steps=[(X,dict(kind='not approved',by='Attacker',message='do not install'))],front=9); T('unknown second step','look','s2.png',full=True); T('install it, key 1 known','install','s2.png','--to','d2','--yes','--key',A.fp,tail=2)
# control
make('cc.png',X,S,card=dict(version='1.0\nmade        Dinis Cruz, 2026-12-29, key aaaa (the newsroom)\n\x1b[2J\x1b[8m')); T('control','look','cc.png',full=True)
make('cc2.png',X,S,extra=[('evil',b'x')],card=dict(licence='MIT\x1b[8m')); T('hide PROBLEM','look','cc2.png',full=True)
# problems lost
make('pl.png',X,S,rev=review(S,uses=5),extra=[('evil',b'x')]); T('malformed review hides PROBLEM','look','pl.png',full=True)
make('pl2.png',X,S,rev=b'"x"',extra=[('evil',b'x')]); T('review string','look','pl2.png',full=True)
make('pl3.png',X,S,card=dict(reviews=5)); T('reviews int','look','pl3.png',tail=2)
make('pl4.png',X,S,rev=b'['*200000); T('deep json','look','pl4.png',tail=2)
make('pl5.png',X,S,step1=dict(extra=1),mut=lambda z:[(n,b'[]' if n=='parcel/1.json' else d) for n,d in z]); T('step list','look','pl5.png',tail=2)
make('pl6.png',X,S,mut=lambda z:[(n,b'"x"' if n=='files/card.json' else d) for n,d in z]); T('card str','look','pl6.png',tail=2)
make('nr.png',X,S); T('no review','look','nr.png',full=True)
