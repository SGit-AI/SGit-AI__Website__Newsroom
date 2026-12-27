import html
css='''<!doctype html><meta charset=utf8><style>*{box-sizing:border-box;margin:0}body{font-family:Inter,Arial;background:#F7F6F2;width:1400px;padding:44px 48px;color:#1A1917}h2{font:400 36px Georgia,serif}.sub{font-size:18px;color:#3C3A36;margin:8px 0 26px}.ft{text-align:right;color:#8A8780;font-size:13px;margin-top:20px}.c{background:#fff;border:2px solid #D9D5CC;border-radius:14px}svg{display:block}</style>'''
def T(x,y,s,z=18,c='#1A1917',e=''):return f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" {e}>{html.escape(s)}</text>'
B='font-weight="700"'
def page(n,t,s,b,f):open(n+'.html','w').write(css+f'<h2>{t}</h2><p class=sub>{s}</p>{b}<p class=ft>{f}</p>')
# two
C=['#0F766E','#1F4FD1','#C2410C','#6D28D9']
I=[('Work','For years. My company vouches for it',1),('Family','In Portuguese, large letters',1),('Research','Everything kept, with its history',2),('Only today','A key for one job. Gone tonight',0)]
P=[('This browser','At once, on this device only'),('Google Drive','On all your devices'),('A vault','Encrypted, with its history'),('Another place, later','For example, one of a company')]
b='<svg width="1304" height="520" font-family="Inter">'+T(200,24,'1. Which identity am I using?',22,e=B)+T(860,24,'2. Where is it kept?',22,e=B)
b+=f'<circle cx="62" cy="275" r="52" fill="#1A1917"/>'+T(62,283,'You',24,'#fff','text-anchor="middle" '+B)
for i,(n,s,p) in enumerate(I):
    y=50+i*118;py=50+p*118
    b+=f'<path d="M114,275 C160,275 160,{y+48} 200,{y+48}" fill="none" stroke="#8A8780" stroke-width="2"/><path d="M580,{y+48} C720,{y+48} 720,{py+48} 860,{py+48}" fill="none" stroke="{C[i]}" stroke-width="4"/>'
    b+=f'<rect x="200" y="{y}" width="380" height="96" rx="14" fill="#fff" stroke="{C[i]}" stroke-width="3"/><circle cx="236" cy="{y+36}" r="13" fill="{C[i]}"/>'+T(262,y+44,n,24,C[i],B)+T(224,y+76,s,17,'#3C3A36')
for i,(n,s) in enumerate(P):
    y=50+i*118;d='stroke-dasharray="8 7"' if i==3 else ''
    b+=f'<rect x="860" y="{y}" width="440" height="96" rx="14" fill="#fff" stroke="#8A8780" stroke-width="2.5" {d}/>'+T(886,y+42,n,23,e=B)+T(886,y+73,s,18,'#3C3A36')
page('two','Two choices, and not one','To use an identity you click its name. Where its files are is a separate choice, and it can change.',b+'</svg>','An illustration')
# move
b='<svg width="1304" height="400" font-family="Inter">'
def bx(x,y,w,h,t,L,c,d=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="#fff" stroke="{c}" stroke-width="3" {d}/>'+T(x+24,y+40,t,23,c,B)+''.join(T(x+24,y+76+k*30,l,18,'#3C3A36') for k,l in enumerate(L))
def ar(x1,y1,x2,y2):return f'<line x1="{x1}" y1="{y1}" x2="{x2-12}" y2="{y2}" stroke="#1A1917" stroke-width="4"/><path d="M{x2},{y2} l-18,-10 v20 z" fill="#1A1917"/>'
b+=bx(3,110,330,190,'Where I began',['send.sgit.ai, in this browser','','A click, and it is a file'],'#0F766E')+ar(335,205,450,205)
b+=bx(455,40,390,330,'One file: this is me',['My name','My keys','My contacts','My settings and language','What I sent, and my files','','JSON, or a zip with the files'],'#1A1917')
b+=ar(850,120,965,120)+ar(850,290,965,290)+bx(970,40,330,150,'My Google Drive',['On my phone too','Or back to the browser'],'#1F4FD1')+bx(970,220,330,150,'Another site',['Somebody else runs it','I am the same person there'],'#C2410C')
page('move','If I can move it, it is mine','Drag it out of one place, and drop it into another',b+'</svg>','The design. The file for the whole identity does not exist yet.')
# risks
R=[('This browser','Code on the page, an extension, or whoever uses this computer','The browser is cleaned, or the device is lost','A try, one job, an hour'),('Google Drive','Google, and whoever gets into that Google account. And the code on the page','You lose the Google account, or remove the application','Every day, on all your devices'),('A vault','Whoever has the key of the vault. And the code on the page','You lose the key of the vault','What needs a history, or is shared')]
b='<div style="display:grid;grid-template-columns:210px 1.25fr 1fr .85fr;gap:12px;font-size:19px;line-height:1.4">'+''.join(f'<div style="color:#8A8780;padding:0 18px">{h}</div>' for h in('Kept in','Who could use or read it','How it gets lost','Good for'))
for k,r in enumerate(R):
    for i,x in enumerate(r): b+=f'<div class=c style="padding:20px 18px;{"background:"+C[[0,1,3][k]]+";color:#fff;font-weight:700;border:0;font-size:22px" if i==0 else ""}">{x}</div>'
page('risks','The risks that we accept, for now','No passphrase and no passkey. The alternative is people with no keys at all.',b+'</div>','Threat model of 27 December 2026. It is said to the person where the identity is made.')
# tabs
def win(col,name,ini,tabn,kept,body,bg='#fff',ink='#1A1917',line='#E4E0D7'):
    return f'<div style="background:{bg};color:{ink};border-radius:14px;overflow:hidden;box-shadow:0 14px 40px #0002;border:1px solid {line}"><div style="background:#E4E0D7;padding:10px 14px 0;display:flex;gap:8px"><span style="background:{bg};color:{ink};border-radius:10px 10px 0 0;padding:9px 18px;font-size:15px;font-weight:600"><i style="display:inline-block;width:11px;height:11px;border-radius:9px;background:{col};margin-right:8px"></i>{tabn}</span></div><div style="display:flex;justify-content:space-between;align-items:center;padding:16px 22px;border-bottom:1px solid {line}"><b style="font-size:19px">Send</b><span style="background:{col};color:#fff;border-radius:99px;padding:8px 16px;font-weight:700;font-size:16px">{ini} {name}</span></div><div style="padding:24px 22px;height:510px">{body}</div><div style="padding:12px 22px;border-top:1px solid {line};font-size:14px;opacity:.75">{kept}</div></div>'
rows=''.join(f'<tr><td style="padding:10px 0;border-top:1px solid #34495c">{a}</td><td style="border-top:1px solid #34495c">{b_}</td><td style="border-top:1px solid #34495c">{c}</td></tr>' for a,b_,c in(('Contract, v7.pdf','Ana, legal','Drive'),('Board pack.zip','Rui, finance','Vault'),('Logo files.zip','Studio','Drive'),('Access key','Build agent','Sent')))
p=f'<div style="display:flex;gap:10px;margin-bottom:18px">'+''.join(f'<div style="flex:1;background:#1d3346;border-radius:10px;padding:12px 14px"><b style="font-size:26px">{n}</b><br><span style="font-size:14px;opacity:.8">{l}</span></div>' for n,l in(('214','files'),('53','people'),('3','new')))+f'</div><div style="background:#1d3346;border-radius:9px;padding:11px 14px;font-size:15px;opacity:.85;margin-bottom:14px">Search files and people</div><table style="width:100%;font-size:15.5px;border-collapse:collapse;text-align:left"><tr style="opacity:.65;font-size:13px"><td>File</td><td>For</td><td>Kept in</td></tr>{rows}</table><div style="margin-top:16px;background:#0F766E;border-radius:10px;padding:13px 16px;font-size:15px"><b>A message from "Só hoje"</b><br>Signed with its key. It is one of yours.</div>'
n='<div style="text-align:center;padding-top:26px"><div style="font:400 32px Georgia,serif">Olá! O que quer enviar?</div><div style="margin:26px auto 0;width:360px;border:3px dashed #C2410C;border-radius:18px;padding:52px 20px;font-size:20px;color:#C2410C;font-weight:700">Largue aqui um ficheiro</div><div style="margin:18px auto 0;width:360px;background:#C2410C;color:#fff;border-radius:12px;padding:17px;font-size:20px;font-weight:700">Escrever uma mensagem</div><div style="margin-top:26px;font-size:16px;color:#3C3A36">Já tem uma chave. Não há nada para decorar.</div></div>'
page('tabs','The same person, the same site, two tabs','On the left, years of files, in English and dark. On the right, an identity that is five minutes old, in Portuguese.','<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px">'+win('#0F766E','Work','●','Send: Work','Kept in Google Drive. Google can read it.',p,'#12222f','#eef3f5','#2a3f50')+win('#C2410C','Só hoje','●','Send: Só hoje','Guardado só neste browser. Desaparece esta noite.',n)+'</div>','A mock-up with made-up names and files. The page does not look like this today.')
