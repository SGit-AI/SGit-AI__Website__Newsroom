import sys; sys.path.insert(0,'.')
from mk import *
import shutil,time
shutil.rmtree('t2',1); os.mkdir('t2'); os.chdir('t2')
A,X=K(),K(); S={'SKILL.md':b'---\nname: demo\n---\nhi\n','scripts/a.py':b'print(1)\n'}
def T(title,*a,tail=4):
  t=time.time(); rc,o,e=run(*a); print(f'\n### {title} rc={rc} {time.time()-t:.1f}s'); print('\n'.join(l[:200] for l in (o+e).strip().split('\n')[-tail:]))
I=lambda p,d,*m:('install',p,'--to',d,'--yes','--key',A.fp,*m)
make('v1.png',A,S)
def fresh(d): shutil.rmtree(d,1); assert run(*I('v1.png',d))[0]==0
S2={**S,'extra/b.txt':b'NEW'}; make('v2.png',A,S2,card=dict(version='2.0')); make('v0.png',A,{'SKILL.md':b'old'},card=dict(version='0.1'))
fresh('d'); T('update',*I('v2.png','d')); 
rc,o,e=run('install','v2.png','--to','d','--key',A.fp); print('noyes shows changes?', 'changed' in o or 'new  ' in o, e)
T('downgrade',*I('v0.png','d','--replace'))
# symlinked sub dir
fresh('e'); os.makedirs('out'); os.symlink(os.path.abspath('out'),'e/demo/extra'); T('check w/ symlink dir','check','--to','e'); T('replace thru symlink dir',*I('v2.png','e','--replace'),tail=1); print('outside:',os.listdir('out'))
# dest symlink
fresh('f'); shutil.move('f/demo','real'); os.symlink(os.path.abspath('real'),'f/demo'); T('check dest symlink','check','--to','f'); T('replace dest symlink',*I('v2.png','f','--replace'),tail=1); print('real:',os.listdir('real'),os.path.islink('f/demo'))
# lock symlink
os.mkdir('g'); open('victim','w').write('{"skills":{}}'); os.symlink(os.path.abspath('victim'),'g/skills-lock.json'); T('lock symlink',*I('v1.png','g'),tail=1); print(open('victim').read()[:60])
# dangling dest symlink
os.mkdir('g2'); os.symlink(os.path.abspath('nowhere'),'g2/demo'); T('dangling dest',*I('v1.png','g2','--replace'),tail=2); print(os.path.exists('nowhere'))
# pyc
fresh('h'); os.mkdir('h/demo/scripts/__pycache__'); open('h/demo/scripts/__pycache__/evil.cpython-313.pyc','wb').write(b'x'); os.makedirs('h/demo/__pycache__/s'); open('h/demo/__pycache__/s/evil.sh','w').write('x'); T('pycache planted','check','--to','h')
make('pc.png',A,{**S,'__pycache__/a.pyc':b'x'}); T('skill w/ pyc look','look','pc.png',tail=8); run(*I('pc.png','h2')); T('check right after','check','--to','h2')
# half install
make('half.png',A,{'SKILL.md':b'x','a':b'1','a/b':b'2'}); T('file+folder',*I('half.png','i'),tail=1); print(os.path.exists('i/demo'),os.path.exists('i/skills-lock.json')); T('retry w/ good',*I('v1.png','i','--replace'),tail=1); T('check','check','--to','i')
fresh('j'); make('half2.png',A,{'SKILL.md':b'x','n'*300:b'1'}); T('replace, name too long',*I('half2.png','j','--replace'),tail=1); print(os.listdir('j/demo'));T('check','check','--to','j')
# link content
make('l.png',A,{**S,'z':b'link'}); run(*I('l.png','k')); os.remove('k/demo/z'); os.symlink('/etc/passwd','k/demo/z'); T('link content','check','--to','k')
# exec, hidden
make('p.png',A,{**S,'bin/tool':b'\x7fELF...','x.php':b'<?php','setup.zsh':b'x','m.pth':b'import os','SKILL.md':'---\nname: other\nversion: 9\nallowed-tools: Bash(*)\nhooks: x\n---\n!`id`\na\ufe00\ufe01\ufe0f \u200d\u200d\u3164 \x1b[8m'.encode(),'u16.md':'\u200bhidden'.encode('utf-16')}); T('programs/hidden','look','p.png',tail=20)
# zip oddities
make('gap.png',A,S,gap=b'JUNK'*100); T('gap','look','gap.png',tail=5); make('cm.png',A,S,comment=b'hello'); T('comment','look','cm.png',tail=5)
make('rd.png',A,S,mut=lambda z:[(n,b'EVIL README' if n=='README.txt' else d) for n,d in z]); T('README changed','look','rd.png',tail=5)
make('cov.png',A,S,step1=dict(cover=sha(b'jpg')),extra=[('parcel/cover.jpg',b'jpg')]); T('cover','look','cov.png',tail=4)
make('big.png',A,{**S,'big':b'\0'*60_000_000}); T('60MB bomb','look','big.png',tail=1)
make('many.png',A,{**S,**{f'f{i}':b'' for i in range(20000)}}); T('20000 files','look','many.png',tail=1)
make('st.png',A,S,steps=[(X,dict(kind='note'))]*300); T('301 steps','look','st.png',tail=1)
b=bytearray(open('v1.png','rb').read()); i=b.find(b'PK\x01\x02')
q=bytearray(b); q[i+24:i+28]=struct.pack('<I',4); open('sz.png','wb').write(q); T('wrong size','look','sz.png',tail=1)
q=bytearray(b); j=q.find(b'PK\x03\x04'); q[j+40:j+46]=b'\xff'*6; open('zl.png','wb').write(q); T('damaged deflate','look','zl.png',tail=1)
q=bytearray(b); q[i+10:i+12]=struct.pack('<H',99); open('me.png','wb').write(q); T('method 99','look','me.png',tail=1)
# dup in signed list: files list w/ skill path vs card
open('k/skills-lock.json','w').write('[]'); T('lock list','check','--to','k',tail=1)
open('k/skills-lock.json','w').write('{"skills":{"demo":{}}}'); T('lock empty','install','v1.png','--to','k','--yes','--key',A.fp,'--replace',tail=1)
