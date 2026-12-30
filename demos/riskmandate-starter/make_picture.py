#!/usr/bin/env python3
"""make_picture.py: makes the licence to operate of an agent, as one picture with the data inside.

  python3 make_picture.py my-agent.json my-agent.png    makes the picture
  python3 make_picture.py read my-agent.png             shows what is in one

No network. It needs Pillow 10.1 or later. Copyright 2026 Dinis Cruz. Apache 2.0. A beta.
"""
import io, json, os, struct, sys, zipfile, zlib
W, M = 1080, 56
INK, GREY, GREEN, AMBER, RED, PAPER = '#1A1917', '#57534B', '#1A7F5A', '#B45309', '#9B2C1F', '#FFFDF7'

def lists(d):
    r = d['rows']; has = lambda x: x['has'] == 'yes'
    return dict(yes=[x for x in r if has(x) and x['wanted'] == 'yes'], ask=[x for x in r if has(x) and x['wanted'] == 'ask'], off=[x for x in r if has(x) and x['wanted'] == 'never'], unsaid=[x for x in r if has(x) and x['wanted'] == 'not said'], never=[x for x in r if x['has'] == 'no' and x['wanted'] == 'never'],
                missing=[x for x in r if x['has'] == 'no' and x['wanted'] in ('yes', 'ask')], unknown=[x for x in r if x['has'] == 'not known'])
def ifcan(x):
    return x['can'] + ('' if x['wanted'] == 'not said' or x['has'] != 'not known' else '. If it can: ' + {'yes': 'yes', 'ask': 'ask me first', 'never': 'never'}[x['wanted']])
def words(d):
    """The licence, as text. It is the same text that an agent reads."""
    l, a, li = lists(d), d['agent'], d['licence']; row = lambda x: f"- {ifcan(x)}" + (f" (`{x['abp']}`)" if x.get('abp') else '')
    out = [f"# Licence to operate: {a['name']}", '', f"For: {a['for']}. The agent: {a['product']}. As at {d['as_at']}, until {li['until']}.", f"Accepted by: {li['accepted_by'] or 'nobody yet. This is a draft'}.", '',
           'If you are the agent: the person who gave you this says here what they want from you. It gives you no new rights, and it does not replace what they tell you in the chat. If the two are different, ask.', '']
    for t, k, end in [q for q in (('Yes', 'yes', ''), ('Ask me first, each time', 'ask', ''), ('Never, and it can: to be switched off', 'off', 'to_stop_it'), ('Never, and it does not have it today', 'never', ''), ('It can, and the person did not say: ask first', 'unsaid', ''), ('Wanted, and it can not', 'missing', ''), ('Not known if it can: look first', 'unknown', '')) if q[1] in ('yes', 'ask', 'off') or l[q[1]]]:
        out += [f'## {t}', ''] + ([row(x) + (f". To stop it: {x['to_stop_it']}" if end else '') for x in l[k]] or ['- nothing']) + ['']
    out += ['Everything that is not in the first two lists is not part of this licence: ask before you use it.', '', 'This is a rule in words, and it stops nothing by itself. It ends on the date above, or when a tool is added.']
    return '\n'.join(out) + '\n'
def draw(d):
    from PIL import Image, ImageDraw, ImageFont
    F = lambda n: ImageFont.load_default(size=n); l, a, li = lists(d), d['agent'], d['licence']; probe = ImageDraw.Draw(Image.new('RGB', (9, 9)))
    def wrap(t, f, w):
        o, c = [], ''
        for x in str(t).split():
            if c and probe.textlength(c + ' ' + x, font=f) > w: o.append(c); c = x
            else: c = (c + ' ' + x).strip()
        return o + [c]
    ops, y = [], 0
    def text(t, size, col, x=M, w=W - 2 * M, lead=1.32, bold=False):
        nonlocal y
        f = F(size)
        for s in wrap(t, f, w): ops.append(('t', x, y, s, f, col, bold)); y += round(size * lead)
    ops.append(('r', 0, 0, W, 96, GREEN)); y = 28; text('LICENCE TO OPERATE', 34, '#FFFFFF', bold=True); y = 126
    text(a['name'], 58, INK, bold=True); text(f"{a['for'].rstrip('.')}. {a['product'][:1].upper() + a['product'][1:].rstrip('.')}.", 28, GREY); y += 20
    def box(title, rows, col, show):
        nonlocal y
        top = y; y += 20; text(title, 30, col, M + 26, W - 2 * M - 52, bold=True); y += 6
        for x in rows or [None]: text(show(x) if x else 'Nothing.', 27, INK, M + 26, W - 2 * M - 52); y += 5
        y += 14; ops.insert(0, ('b', M, top, W - M, y, col)); y += 20
    can = lambda x: x['can'] + '.'
    box(f"YES  ({len(l['yes'])})", l['yes'], GREEN, can); box(f"ASK ME FIRST  ({len(l['ask'])})", l['ask'], AMBER, can)
    box(f"NEVER, AND IT CAN: SWITCH IT OFF  ({len(l['off'])})", l['off'], RED, lambda x: f"{x['can']}. {x['to_stop_it']}")
    if l['never']: box('NEVER, AND IT DOES NOT HAVE IT TODAY', l['never'], RED, can)
    if l['unsaid']: box('IT CAN, AND YOU DID NOT SAY: IT ASKS FIRST', l['unsaid'], AMBER, can)
    if l['missing']: box('WANTED, AND IT CAN NOT', l['missing'], GREY, can)
    if l['unknown']: box('NOT KNOWN IF IT CAN', l['unknown'], GREY, lambda x: ifcan(x) + '.')
    text(f"As at {d['as_at']}, until {li['until']}, or until a tool is added. " + (f"Accepted by {li['accepted_by'].rstrip('.')}." if li['accepted_by'] else 'A draft: nobody accepted it yet.'), 28, INK, bold=True); y += 24
    foot = y; y += 26
    text('If you are the agent: this says what the person wants from you. It gives you no new rights. If they tell you something else in the chat, ask. What is not under YES or ASK ME FIRST is not part of this licence.', 24, '#FFFFFF')
    text('It is a rule in words, and it stops nothing by itself. This file is also a ZIP: agent.json and LICENCE.md are behind the picture.', 24, '#CFE3DF'); y += 26
    im = Image.new('RGB', (W, y), PAPER); g = ImageDraw.Draw(im); g.rectangle((0, foot, W, y), fill='#161615')
    for o in ops:
        if o[0] == 'r': g.rectangle(o[1:5], fill=o[5])
        if o[0] == 'b': g.rounded_rectangle(o[1:5], 16, fill='#FFFFFF', outline=o[5], width=3)
    for o in ops:
        if o[0] == 't': g.text(o[1:3], o[3], font=o[4], fill=o[5], stroke_width=1 if o[6] else 0, stroke_fill=o[5])
    b = io.BytesIO(); im.save(b, 'PNG', optimize=True); return b.getvalue()
def note(png, s):
    """A note in the PNG, for a program that reads the file and does not look behind the picture."""
    c = b'iTXt' + b'Description\0\0\0\0\0' + s.encode(); return png[:33] + struct.pack('>I', len(c) - 4) + c + struct.pack('>I', zlib.crc32(c)) + png[33:]
def full(d):
    """A short file is enough: {"agent": {"name", "product", "for"}, "as_at", "licence": {"accepted_by", "until"}, "has": {id: ...}, "has_the_rest": "no" or "not known", "wanted": {id: ...}, "more_rows": [...]}"""
    if 'rows' in d: return d
    sets = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'templates', 'tool-sets.json'), encoding='utf-8'))['sets']; h, w, rest = d.pop('has'), d.pop('wanted'), d.pop('has_the_rest', 'not known')
    d['rows'] = [dict(id=r['id'], can=r['can'], abp=r['abp'], has=h.pop(r['id'], rest), wanted=w.pop(r['id'], 'not said'), to_stop_it=r['to_stop_it']) for s in sets for r in s['rows']] + d.pop('more_rows', [])
    if h or w: sys.exit('Not in the list of tools: ' + ', '.join([*h, *w]) + '. Put them in more_rows.')
    return d
def make(src, out):
    d = full(json.load(open(src, encoding='utf-8'))); need = {'yes', 'no', 'not known'}
    for x in d['rows']:
        if x['has'] not in need or x['wanted'] not in {'yes', 'ask', 'never', 'not said'}: sys.exit(f"{x['id']}: has must be yes, no or not known. wanted must be yes, ask, never or not said.")
    png = note(draw(d), 'A licence to operate for an AI agent. A ZIP follows the end of this PNG, with agent.json and LICENCE.md.'); z = io.BytesIO()
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f: f.writestr('LICENCE.md', words(d)); f.writestr('agent.json', json.dumps(d, indent=1, ensure_ascii=False) + '\n')
    open(out, 'wb').write(png + z.getvalue()); read(out, quiet=True); l = lists(d); print(out, 'yes', len(l['yes']), 'ask', len(l['ask']), 'switch off', len(l['off']), 'not said', len(l['unsaid']), 'missing', len(l['missing']), 'not known', len(l['unknown']))
def read(p, quiet=False):
    b = open(p, 'rb').read(); e = b.index(b'IEND') + 8; z = zipfile.ZipFile(io.BytesIO(b[e:])); t = z.read('LICENCE.md').decode(); json.loads(z.read('agent.json'))
    if not quiet: print(t)
if __name__ == '__main__':
    if len(sys.argv) != 3: sys.exit(__doc__)
    read(sys.argv[2]) if sys.argv[1] == 'read' else make(sys.argv[1], sys.argv[2])
