"""Figures for articles, with small text in a wide picture. Copy this file, call cards() or table() at the end, run it, and then figcards-shot.cjs <names>.
The HTML files go in the current folder. Save the PNG as webp, quality 88, in admin/content/articles/images/."""
C='''*{box-sizing:border-box;margin:0}body{width:1600px;background:#FBF6EA;color:#14212B;font:25px/1.35 Inter,Arial,sans-serif;padding:52px 60px}h1{font-size:50px;letter-spacing:-.02em;line-height:1.08;margin-bottom:8px}.s{font-size:27px;color:#44535F;margin-bottom:26px}
.g{display:grid;gap:22px}.k{background:#fff;border:2.5px solid #14212B;border-radius:20px;padding:20px 24px}.k h2{font-size:29px;margin-bottom:8px;line-height:1.15}.k p{font-size:24px;margin-top:8px}.t{background:#E4F3F0;border-color:#1A7F5A}.x{background:#F1EFEA;border-style:dashed}.n{background:#14212B;color:#fff}
.w{font-size:22px;font-weight:700;color:#1A7F5A}.n .w{color:#9FD9C0}img{width:100%;border-radius:12px;border:2px solid #14212B;display:block}.q{font-size:28px;font-weight:750;margin-top:14px;line-height:1.2}.f{font-size:23px;color:#44535F;margin-top:22px}
table{border-collapse:separate;border-spacing:0;width:100%;background:#fff;border:2.5px solid #14212B;border-radius:18px;overflow:hidden}td,th{padding:15px 18px;text-align:left;vertical-align:top;font-size:23.5px;border-top:2px solid #E3DCCB}th{background:#14212B;color:#fff;border:0;font-size:23px}td:first-child{font-weight:750}'''
def w(n,b): open(n+'.html','w').write('<!doctype html><meta charset=utf-8><style>'+C+'</style>'+b)
C=C.replace('body{width:1600px;','body{width:2222px;')
def cards(name,title,sub,items,n,foot=''):
    w(name,f'<h1>{title}</h1><p class=s>{sub}</p><div class=g style="grid-template-columns:repeat({n},1fr)">'+''.join(f'<div class="k {c}"><p class=w style="margin:0 0 4px">{a}</p><h2>{h}</h2><p>{p}</p></div>' for c,a,h,p in items)+'</div>'+(f'<p class=f>{foot}</p>' if foot else ''))
def table(name,title,sub,head,rows,foot=''):
    w(name,f'<h1>{title}</h1><p class=s>{sub}</p><table><tr>'+''.join(f'<th>{h}</th>' for h in head)+'</tr>'+''.join(f'<tr{" style=background:#E4F3F0" if r[0].startswith("*") else ""}>'+''.join(f'<td>{("<b>"+c.lstrip("*")+"</b>") if i==0 else c}</td>' for i,c in enumerate(r))+'</tr>' for r in rows)+'</table>'+(f'<p class=f>{foot}</p>' if foot else ''))
