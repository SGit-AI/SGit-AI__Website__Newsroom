from PIL import Image, ImageDraw, ImageFont
S='/tmp/claude-0/s/286747600636/scratchpad'; X=S+'/gpt/x'; SH=S+'/gptshots'; O=S+'/gptwork/out/'
BG='#F7F6F2'; INK='#1A1917'
def font(sz,bold=False):
    for f in (['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']):
        try: return ImageFont.truetype(f,sz)
        except: pass
    return ImageFont.load_default()
def L(p): return Image.open(p).convert('RGB')
def save(im,name,w=1600):
    if im.width!=w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+name+'.webp','WEBP',quality=86); print(name,im.size)
def grid(items,cols,cw,gap=28,pad=40,title=None,lab=26):
    # items: (img,label)
    ims=[(im.resize((cw,round(im.height*cw/im.width)),Image.LANCZOS),l) for im,l in items]
    rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
    rh=[max(i.height for i,_ in r)+(lab+14 if any(l for _,l in r) else 0) for r in rows]
    th=70 if title else 0
    W=pad*2+cols*cw+(cols-1)*gap; H=pad*2+th+sum(rh)+gap*(len(rows)-1)
    c=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(c)
    if title: d.text((pad,pad-4),title,fill=INK,font=font(40,True))
    y=pad+th
    for r,h in zip(rows,rh):
        for k,(im,l) in enumerate(r):
            x=pad+k*(cw+gap); c.paste(im,(x,y))
            if l: d.text((x,y+im.height+10),l,fill=INK,font=font(lab,True))
        y+=h+gap
    return c
# 1 direct boards
save(L(X+'/Boards/SGit-Send-Cards.png'),'gs-cards')
save(L(X+'/Boards/SGit-Send-One-Byte.png'),'gs-onebyte')
save(L(X+'/Boards/SGit-Send-Themes.png'),'gs-classic')
save(L(X+'/Boards/SG-Send-Formats.png'),'gs-formats')
# 2 studio screenshots (footer cropped)
save(L(SH+'/a-studio.png').crop((0,0,1400,920)),'gs-studio')
save(L(SH+'/j-gmail-web.png'),'gs-gmail')
save(L(SH+'/d-compare.png').crop((120,290,1270,700)),'gs-theme-pick')
# 3 open: drop page + reveal
op=L(SH+'/e-open.png').crop((0,0,1400,1020)); rv=L(SH+'/i-reveal.png')
save(grid([(op,'1. Open: drop the PNG, or try a sample'),(rv,'2. Sample bytes match: preview the fictional message')],2,1400,gap=40),'gs-open')
# 4 lab
lab0=L(SH+'/e-lab.png').crop((0,0,1400,900)); lab1=L(SH+'/h-lab-dataonly.png')
save(grid([(lab0,'Saturn, 256 B, original pixels: 0 of 256 bytes wrong'),(lab1,'Blossom, 4 KiB, 60% + JPEG 70, Data only: 3,136 of 4,096 wrong')],2,1400,gap=40),'gs-lab')
# 5 offline vs website card
off=L(X+'/Cards/Offline/Encrypted-message.png'); web=L(X+'/Cards/Website/Web-Encrypted-message.png')
save(grid([(off,'Offline Studio: works today, in the prototype'),(web,'Website concept: proposed wording, not live')],2,900,gap=40,lab=30),'gs-where')
# 6 collections: nature, life, space boards side by side
nat=L(X+'/Boards/SGit-Send-Nature.png'); life=L(X+'/Boards/SGit-Send-Life.png'); sp=L(X+'/Boards/SGit-Send-Space.png')
save(grid([(nat,None),(life,None),(sp,None)],3,1000,gap=30),'gs-collections',w=2000)
# 7 gallery screenshot top
save(L(SH+'/e-gallery.png').crop((0,0,1400,1500)),'gs-gallery')
# 8 demos
ds=[L(SH+'/demo-%s.png'%d) for d in ['01-Formats','02-Themes','03-Nature','04-Life-and-Space']]
save(grid([(ds[0],'01 Formats'),(ds[1],'02 Themes'),(ds[2],'03 Nature'),(ds[3],'04 Life and space')],2,1400,gap=40),'gs-demos')
import glob,os
order=[('Nature',['Monarch','Alpine','Fern','Sunflower','Nautilus','Honeycomb'],'Original'),('Life',['Double-helix','Molecule','Julia-set','Blossom','Diatoms','Cell-walls'],'Signature'),('Space',['Saturn','Liftoff','Galaxy','Eclipse','Moon-phases','Visor'],'Signature')]
items=[]
for col,names,th in order:
    for n in names:
        f=glob.glob(f'{X}/Artwork/{col}/{n}-{th}-*.png')[0]
        items.append((L(f),f'{n.replace("-"," ")} · {col}'))
save(grid(items,6,600,gap=24,lab=30),'gs-collections')
# one design, three themes: Monarch nature + Saturn space
tri=[]
for col,n in [('Nature','Monarch'),('Space','Saturn')]:
    for th in (['Original','Daylight','Night'] if col=='Nature' else ['Signature','Daylight','Night']):
        f=glob.glob(f'{X}/Artwork/{col}/{n}-{th}-*.png')[0]; pal=os.path.basename(f)[:-4].split('-')[-1]
        tri.append((L(f),f'{n} · {th} · {pal}'))
save(grid(tri,3,700,gap=28,lab=28),'gs-moods')
save(L(SH+'/e-gallery.png').crop((0,0,1400,1180)),'gs-gallery')
