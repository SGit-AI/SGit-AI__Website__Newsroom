#!/usr/bin/env python3
"""Contracts over every article graph, and planted faults to see whether each contract can fail.
usage: python3 graph_contracts.py <repo root>"""
import json,re,sys,glob,os,copy,random,collections
R=sys.argv[1];A=R+'/admin/content/articles/'
arts={os.path.basename(p)[:-3]:open(p).read() for p in glob.glob(A+'*.md')}
G={os.path.basename(p)[:-5]:json.load(open(p)) for p in glob.glob(A+'graphs/*.json')}
def ids(g): return [n['id'] for n in g['nodes']]
def cyc(g,rels):
    adj=collections.defaultdict(list)
    for e in g['edges']:
        if e['rel'] in rels: adj[e['from']].append(e['to'])
    st={}
    def go(u):
        st[u]=1
        for v in adj[u]:
            if st.get(v)==1 or (v not in st and go(v)): return True
        st[u]=2;return False
    return any(u not in st and go(u) for u in list(adj))
def parts(g):
    n=set(ids(g));adj=collections.defaultdict(set)
    for e in g['edges']: adj[e['from']].add(e['to']);adj[e['to']].add(e['from'])
    k=0
    while n:
        k+=1;s=[n.pop()]
        while s:
            for v in adj[s.pop()]:
                if v in n: n.discard(v);s.append(v)
    return k
plain=lambda t:re.sub(r'[*_`]|\[([^\]]*)\]\([^)]*\)',lambda m:m.group(1) or '',t)
kind=lambda g:{n['id']:n['kind'] for n in g['nodes']}
C={
'ids are unique':lambda s,g:len(set(ids(g)))==len(ids(g)),
'every edge joins two nodes that exist':lambda s,g:all(e['from'] in ids(g) and e['to'] in ids(g) for e in g['edges']),
'no edge from a node to itself':lambda s,g:all(e['from']!=e['to'] for e in g['edges']),
'no edge twice':lambda s,g:len({(e['from'],e['to'],e['rel']) for e in g['edges']})==len(g['edges']),
'every node is on an edge':lambda s,g:set(ids(g))<={x for e in g['edges'] for x in(e['from'],e['to'])},
'the graph is in one piece':lambda s,g:parts(g)==1,
'depends-on never goes in a circle':lambda s,g:not cyc(g,{'depends-on'}),
'answers ends at a question':lambda s,g:all(kind(g).get(e['to'])=='question' for e in g['edges'] if e['rel']=='answers'),
'example-of starts at an example':lambda s,g:all(kind(g).get(e['from'])=='example' for e in g['edges'] if e['rel']=='example-of'),
'every linked article exists':lambda s,g:all(a in arts or os.path.exists(f'{R}/articles/{a}.html') for a in g.get('links',{}).get('articles',[])),
'every quote is in the article, word for word':lambda s,g:s in arts and all(q['text'] in arts[s] or q['text'] in plain(arts[s]) for q in g.get('quotes',[])),
'the graph belongs to an article':lambda s,g:s in arts and g['slug']==s,
}
MEANING=('answers ends at a question','example-of starts at an example')
def fails(s,g,all_=True): return [n for n,f in C.items() if (all_ or n not in MEANING) and not f(s,g)]
bad=collections.defaultdict(list)
for s,g in sorted(G.items()):
    for n in fails(s,g): bad[n].append(s)
print(len(G),'graphs,',sum(len(g['nodes']) for g in G.values()),'nodes,',sum(len(g['edges']) for g in G.values()),'edges,',sum(len(g.get('quotes',[])) for g in G.values()),'quotes')
for n in C: print(f'{len(bad[n]):4d}  {n}',bad[n][:4])
clean=[s for s in G if not fails(s,G[s],False)];print('graphs meeting the ten contracts on structure:',len(clean))
# planted faults, on graphs that meet every contract
rnd=random.Random(7)
def m_drop_node(g): g['nodes'].pop(rnd.randrange(len(g['nodes'])))
def m_retarget(g): e=rnd.choice(g['edges']);e['to']=e['from']
def m_reverse(g): e=rnd.choice(g['edges']);e['from'],e['to']=e['to'],e['from']
def m_rel(g): e=rnd.choice(g['edges']);e['rel']=rnd.choice([r for r in('extends','depends-on','compared-with','contrasts','produces','example-of','answers','leads-to') if r!=e['rel']])
def m_drop_edge(g): g['edges'].pop(rnd.randrange(len(g['edges'])))
def m_quote(g):
    q=rnd.choice(g['quotes']);w=q['text'].split(' ');i=rnd.randrange(len(w));w.pop(i);q['text']=' '.join(w)
def m_link(g): g['links']['articles'].append('an-article-that-does-not-exist')
def m_swap(g):
    a,b=rnd.sample(g['nodes'],2);a['summary'],b['summary']=b['summary'],a['summary']
for name,f,need in[('a node is lost',m_drop_node,'nodes'),('an edge points at itself',m_retarget,'edges'),('an edge is lost',m_drop_edge,'edges'),('an edge is turned round',m_reverse,'edges'),('a relation is changed',m_rel,'edges'),('a quote loses a word',m_quote,'quotes'),('a link to nowhere',m_link,'links'),('two summaries are swapped',m_swap,'nodes')]:
    c=t=0
    for s in clean:
        if not G[s].get(need) or (need=='links' and 'articles' not in G[s]['links']): continue
        g=copy.deepcopy(G[s]);f(g);t+=1;c+=bool(fails(s,g,False))
    print(f'planted: {name:28s} caught {c} of {t}')

k=lambda r,end:collections.Counter(kind(g)[e[end]] for g in G.values() for e in g['edges'] if e['rel']==r)
a=k('answers','to');x=k('example-of','from');print('answers ends at:',dict(a),sum(a.values()));print('example-of starts at:',dict(x),sum(x.values()))
pc=collections.Counter(parts(g) for g in G.values());print('pieces:',dict(sorted(pc.items())))
