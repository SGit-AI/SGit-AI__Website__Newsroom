#!/usr/bin/env python3
"""Every article, by month: the newsroom's archive of its own articles.

    python3 admin/build/article_archive.py

Writes articles/archive/index.html (the months, and the newest month in full) and articles/archive/<YYYY-MM>.html
(one page per month), each a list of text rows, newest first: the day, the section, the headline and the reading
minutes. The articles and their sections are the front page's (admin/build/front.py reads newsroom/wire.json,
articles/find.json and admin/content/front/sections.json), so the archive, the sections and the front page agree.

One page per month keeps each page small (the largest month, October 2026, is about 120 KB with the chrome); the
page that listed every article on one screen, articles/index.html, is the front page imported from sgit.ai as it
stood on 8 October 2026, at 1.4 MB. It stays at its address as a dated record, linked from the archive group.
"Every article" in the nav and the footer (admin/build/chrome.py) points here. Runs after front.py.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from front import Front, MONTHS, plural  # noqa: E402
from page import newsroom_page, write, esc, HOST  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
DIR = "articles/archive"

STYLE = """<style>
.ar-months{display:flex;flex-wrap:wrap;gap:.35rem .5rem;margin:1rem 0 1.4rem;padding:0;list-style:none;font-size:.9rem}
.ar-months a,.ar-months b{display:inline-block;padding:.2rem .6rem;border:1px solid var(--line);border-radius:999px;text-decoration:none}
.ar-months b{background:var(--panel)}
.ar-months .dim{margin-left:.3rem}
.ar-list{list-style:none;padding:0;margin:.6rem 0 1.6rem}
.ar-list li{display:grid;grid-template-columns:4.2rem 15rem minmax(0,1fr) 3.6rem;gap:.2rem .8rem;align-items:baseline;padding:.42rem 0;border-bottom:1px solid var(--line)}
.ar-list time,.ar-list .ar-m{font-size:.85rem;color:var(--dim);font-variant-numeric:tabular-nums}
.ar-list .ar-m{text-align:right}
.ar-sec{font-size:.8rem;text-decoration:none;color:color-mix(in srgb,var(--sc) 75%,currentColor)}
.ar-sec::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px;background:var(--sc)}
.ar-sec:hover{text-decoration:underline}
.ar-list .ar-h{font-weight:600}
.ar-pn{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin:1.2rem 0}
.ar-mtab{width:100%;border-collapse:collapse;font-size:.92rem}
.ar-mtab td,.ar-mtab th{text-align:left;padding:.4rem .5rem;border-bottom:1px solid var(--line);vertical-align:top}
.ar-mtab td.n{text-align:right;font-variant-numeric:tabular-nums}
main.doc ul.ar-months,main.doc ol.ar-list{padding-left:0}
main.doc .ar-months li,main.doc .ar-list li{margin:0}
@media (max-width:760px){
 .ar-mtab td:nth-child(3),.ar-mtab th:nth-child(3){display:none}
 .ar-list li{grid-template-columns:auto minmax(0,1fr) auto;gap:.1rem .6rem}
 .ar-list .ar-h{grid-column:1 / -1;grid-row:2}
}
</style>"""


def month_label(ym):
    y, m = ym.split("-")
    return f"{MONTHS[int(m) - 1]} {y}"


def months_of(f):
    """{YYYY-MM: [article, ...]} newest month first, each newest first, as the front page orders them."""
    out = {}
    for a in f.newest(10 ** 6, agents=True):
        out.setdefault(a["date"][:7], []).append(a)
    return out


def rows(f, arts, up):
    """up: from the page to the site root. Each row: the day, the section, the headline, the minutes."""
    out = []
    for a in arts:
        x = f.sec_by[a["section"]]
        d = int(a["date"][8:])
        out.append(f'<li><time datetime="{a["date"]}">{d} {MONTHS[int(a["date"][5:7]) - 1][:3]}</time>'
                   f'<a class="ar-sec" href="{up}sections/{x["id"]}/index.html" style="--sc:{esc(x["colour"])}">{esc(x["label"])}</a>'
                   f'<a class="ar-h" href="{up}articles/{a["slug"]}.html">{esc(a["head"])}</a>'
                   f'<span class="ar-m">{a["minutes"] or ""}{" min" if a["minutes"] else ""}</span></li>')
    return '<ol class="ar-list">' + "".join(out) + "</ol>"


def month_nav(months, here, up_months):
    """The months as a row of links; `here` is the month on screen (or None on the index)."""
    items = []
    for ym, arts in months.items():
        if ym == here:
            items.append(f'<li><b aria-current="page">{month_label(ym)}<span class="dim">{len(arts)}</span></b></li>')
        else:
            items.append(f'<li><a href="{up_months}{ym}.html">{month_label(ym)}<span class="dim">{len(arts)}</span></a></li>')
    return '<ul class="ar-months" aria-label="Months">' + "".join(items) + "</ul>"


def index_page(f, months):
    total = sum(len(v) for v in months.values())
    newest = next(iter(months))
    table = "".join(
        f'<tr><td><a href="{ym}.html">{month_label(ym)}</a></td><td class="n">{len(arts)}</td>'
        f'<td>{f.mix(arts)}</td></tr>' for ym, arts in months.items())
    body = (f'<p class="lead">All {total} articles on this site, newest first, one page per month. Each row gives the day, '
            f'the section, the headline and the reading time.</p>'
            + month_nav(months, None, "")
            + '<h2 id="months">The months</h2>'
            + f'<div class="tablewrap"><table class="ar-mtab"><tr><th>Month</th><th>Articles</th><th>By section</th></tr>{table}</table></div>'
            + f'<h2 id="newest">{month_label(newest)} <span class="dim">{len(months[newest])}</span></h2>'
            + rows(f, months[newest], "../../")
            + f'<p class="dim">The eight topic sections, with every article in each: <a href="../../sections/index.html">Sections</a>. '
              f'The page that listed every article before this archive, the front page as it stood on 8 October 2026, '
              f'is kept as a record: <a href="../index.html">the October 2026 front page</a>.</p>'
            + STYLE)
    agent = (f"Every article on newsroom.sgit.ai, {total} of them, by month, newest first: one page per month at "
             f"https://{HOST}/{DIR}/<YYYY-MM>.html. Each row is the date, the section, the headline and the reading minutes. "
             f"The same articles as data: https://{HOST}/newsroom/wire.json; the sections: https://{HOST}/sections/index.html.")
    return newsroom_page(f"{DIR}/index.html", "Every article, by month",
                         f"All {total} articles of the SGit Newsroom, newest first, one page per month.", body,
                         eyebrow="The archive", agent=agent, wide=True)


def month_page(f, months, ym):
    keys = list(months)
    i = keys.index(ym)
    newer = keys[i - 1] if i > 0 else None
    older = keys[i + 1] if i + 1 < len(keys) else None
    arts = months[ym]
    prev_link = f'<a href="{older}.html" rel="prev">&larr; {month_label(older)}</a>' if older else ""
    next_link = f'<a href="{newer}.html" rel="next">{month_label(newer)} &rarr;</a>' if newer else ""
    pn = f'<p class="ar-pn"><span>{prev_link}</span><span>{next_link}</span></p>'
    body = (f'<p class="lead">{plural(len(arts), "article")} published in {month_label(ym)}, newest first: {f.mix(arts)}.</p>'
            + month_nav(months, ym, "")
            + rows(f, arts, "../../") + pn + STYLE)
    agent = (f"The articles newsroom.sgit.ai published in {month_label(ym)}: {len(arts)}, newest first. "
             f"Every month: https://{HOST}/{DIR}/index.html.")
    return newsroom_page(f"{DIR}/{ym}.html", f"Articles of {month_label(ym)}",
                         f"The {len(arts)} articles the SGit Newsroom published in {month_label(ym)}, newest first.", body,
                         eyebrow="The archive", crumbs=(("Every article", f"{DIR}/index.html"),), agent=agent, wide=True)


def main():
    f = Front()
    months = months_of(f)
    changed = []
    if write(f"{DIR}/index.html", index_page(f, months)):
        changed.append(f"{DIR}/index.html")
    for ym in months:
        if write(f"{DIR}/{ym}.html", month_page(f, months, ym)):
            changed.append(f"{DIR}/{ym}.html")
    sizes = {ym: (ROOT / DIR / f"{ym}.html").stat().st_size for ym in months}
    big = max(sizes, key=sizes.get)
    print(f"article_archive: {sum(len(v) for v in months.values())} articles in {len(months)} months; "
          f"largest page {big} at {sizes[big] // 1024} KB; {len(changed)} written {changed}")


if __name__ == "__main__":
    main()
