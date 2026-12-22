#!/usr/bin/env python3
"""Every reachable state of a small model of the check-in workflow: two accounts, one task, one licence row.
Breadth first, so the first counterexample is a shortest one. Rules are switches: as drafted, then repaired."""
from collections import deque,namedtuple
S=namedtuple('S','asked granted grantor gver ver gdead claims holds working merged card wrap accepted')
# asked: rows A asks for; granted: rows B granted; claims: (account, live) in order
def init(): return S(frozenset(),None,None,None,0,False,(),frozenset(),frozenset(),(),'todo',False,None)
ROWS=('site','delete')
def steps(s,R):
    # A edits what it asks for, at any time before the wrap-up (bounded to 2 edits)
    if s.card in('todo','doing') and s.ver<2:
        for r in ROWS:
            if r not in s.asked: yield f'A asks for "{r}"',s._replace(asked=s.asked|{r},ver=s.ver+1)
    if s.asked and s.granted is None:
        for who in('A','B'):
            if who=='A' and R['other_grants']: continue
            if 'delete' in s.asked and R['person_for_delete']: rows=s.asked-{'delete'}
            else: rows=s.asked
            if rows: yield f'{who} grants the request',s._replace(granted=rows,grantor=who,gver=s.ver)
    if s.granted is not None and not s.gdead: yield 'the grant ends',s._replace(gdead=True)
    for a in('A','B'):
        live=[c for c in s.claims if c[1]]
        if not any(c[0]==a for c in s.claims):
            if R['claim_then_read']: yield f'{a} posts a claim',s._replace(claims=s.claims+((a,True),))
            else:
                if a not in s.holds and not live: yield f'{a} reads: the task is free',s._replace(holds=s.holds|{a})
                if a in s.holds: yield f'{a} posts a claim',s._replace(claims=s.claims+((a,True),),working=s.working|{a})
        elif R['claim_then_read'] and a not in s.working and live and live[0][0]==a: yield f'{a} reads again, is first, starts',s._replace(working=s.working|{a})
    for i,(a,l) in enumerate(s.claims):
        if l: yield f'the claim of {a} ends',s._replace(claims=s.claims[:i]+((a,False),)+s.claims[i+1:],working=(s.working-{a}) if R['stop_at_end'] else s.working)
    for a in s.working:
        if a not in s.merged and s.card!='done':
            live=[c[0] for c in s.claims if c[1]]
            if R['gate_reads_claim'] and (not live or live[0]!=a or s.merged): continue
            yield f'{a} merges its work',s._replace(merged=s.merged+(a,))
    if s.granted is not None and s.card=='todo': yield 'the card moves to In progress',s._replace(card='doing')
    if s.card=='doing':
        yield 'A wraps up',s._replace(card='review',wrap=True)
        if not R['wrap_needed']: yield 'A moves the card to In review, wrap-up empty',s._replace(card='review')
    if s.card=='review':
        for who in('A','B'):
            if who=='A' and R['other_accepts']: continue
            yield f'{who} moves the card to Done',s._replace(card='done',accepted=who)
def touches(s,R,r):
    """What A does with row r. With a gate, the gate reads the grant; without one, A reads its own card."""
    if s.card!='doing' or s.granted is None: return False
    return (r in s.granted and not s.gdead) if R['gate_reads_grant'] else r in s.asked
P=('nobody grants their own licence','only a person can grant "delete"','A touches only what was granted, while it was granted','two accounts never merge the same task','nobody accepts their own card','no card is accepted with an empty wrap-up')
def broken(s):
    return {P[0]:s.grantor=='A',P[1]:s.granted is not None and 'delete' in s.granted,P[3]:len(s.merged)>1,P[4]:s.accepted=='A',P[5]:s.card=='done' and not s.wrap}
def run(R,label):
    print('\n==',label)
    start=init();seen={start:None};q=deque([start]);found={}
    while q:
        s=q.popleft();b=broken(s);b[P[2]]=any(touches(s,R,r) and (r not in s.granted or s.gdead) for r in ROWS)
        for n,bad in b.items():
            if bad and n not in found:
                path=[];c=s
                while seen[c]: c,a=seen[c];path.append(a)
                found[n]=path[::-1]
        for a,t in steps(s,R):
            if t not in seen: seen[t]=(s,a);q.append(t)
    print('states checked:',len(seen))
    for n in P: print(' ','BROKEN ' if n in found else 'holds  ',n,'' if n not in found else '\n       '+' > '.join(found[n]))
    return len(seen),found
if __name__=='__main__':
    drafted=dict(other_grants=True,person_for_delete=True,gate_reads_grant=False,claim_then_read=True,stop_at_end=False,gate_reads_claim=False,other_accepts=True,wrap_needed=True)
    fixed=dict(drafted,gate_reads_grant=True,stop_at_end=True,gate_reads_claim=True)
    run(drafted,'as drafted, before a gate exists')
    run(fixed,'repaired')
    print('\n== each rule taken away, one at a time')
    import io,contextlib
    for k in fixed:
        with contextlib.redirect_stdout(io.StringIO()): n,f=run(dict(fixed,**{k:False}),k)
        print(f'  without {k:20s} {n:6d} states, broken: {", ".join(f) or "none"}')
