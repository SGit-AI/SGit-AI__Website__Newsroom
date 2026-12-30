import subprocess,datetime as D,collections,json,sys
r=sys.argv[1]
o=subprocess.run(['git','-C',r,'log','--reverse','--no-merges','--format=%at|%h|%s'],capture_output=True,text=True).stdout.splitlines()
c=[(int(l.split('|')[0]),l.split('|',2)[2]) for l in o]; c.sort()
for gap in (1,2):
    s=[];
    for t,m in c:
        if s and t-s[-1][1]<=gap*3600: s[-1][1]=t; s[-1][2]+=1
        else: s.append([t,t,1])
    print('gap',gap,'sessions',len(s),'span h',round(sum(b-a for a,b,_ in s)/3600,1),'single',sum(1 for x in s if x[2]==1))
days=collections.Counter(D.datetime.utcfromtimestamp(t).strftime('%Y-%m-%d') for t,_ in c)
print('commits no merges',len(c),'days with work',len(days),'of',(D.date(2026,12,30)-D.date(2026,6,29)).days+1)
mo=collections.Counter(d[:7] for d in days.elements()); print(dict(mo)); print(days.most_common(6))
ks=sorted(days); g=[(ks[i],ks[i+1],(D.date.fromisoformat(ks[i+1])-D.date.fromisoformat(ks[i])).days) for i in range(len(ks)-1)]; print(sorted(g,key=lambda x:-x[2])[:5])
