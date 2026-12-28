#!/usr/bin/env python3
"""The way on from an article: its section under the title, more in that section at the foot, older and newer.

    python3 admin/build/article_nav.py            stamp every article page
    python3 admin/build/article_nav.py --check    count what it would stamp, write nothing

An article page is imported (admin/build/sync_newsroom.py) and ended in a dead end: its breadcrumb's "Articles"
and its "All articles" links went to the old front page at articles/index.html, and nothing named its section.
This stamps four things on each article, from the front page's data (admin/build/front.py: every article is in
exactly one of eight sections, admin/content/front/sections.json):

  1. the breadcrumb reads Home / <section> / <title>, the section linked;
  2. a chip with the section under the byline (and under the series bar, when there is one);
  3. after the Threads section, "More in <section>": its five newest other articles, then the older and the newer
     article in the same section, then links to the section and to every article by month;
  4. the "All articles" links at the foot go to every article by month (articles/archive/index.html).

Like series.py, each run takes its own stamps out and puts them back, so a second run changes nothing; and the
stamps are in the import's normalisation (NORMALISE in sync_newsroom.py and validate.js check 11), so the
imported page is still the page sgit.ai built. The styles are in assets/site-nav.css. Runs after series.py.
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from front import Front, day_short, mins  # noqa: E402
from page import esc  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]

TOP = re.compile(r'<nav class="asec"[^>]*>.*?</nav>\n', re.S)
FOOT = re.compile(r'<nav class="asec-more"[^>]*>.*?</nav>\n', re.S)
CRUMB_SEC = re.compile(r'<a class="crumb-sec" href="[^"]*">[^<]*</a>')
TO_ARCHIVE = '<a href="archive/index.html" class="to-archive">'
CRUMB = '<p class="crumb"><a href="../index.html">Home</a> / <a href="index.html">Articles</a> / '
ALL_LINKS = ('<a href="index.html">All articles</a>', '<a href="index.html">&larr; All articles</a>')
BYLINE = re.compile(r'</h1>\n <p class="small dim">.*?</p>\n(<nav class="aseries"[^>]*>.*?</nav>\n)?', re.S)
THREADS = '<section class="athreads" id="threads">'


def unstamp(t):
    t = FOOT.sub("", TOP.sub("", t))
    t = CRUMB_SEC.sub('<a href="index.html">Articles</a>', t, count=1)
    return t.replace(TO_ARCHIVE, '<a href="index.html">')


def top(x, n):
    return (f'<nav class="asec" aria-label="Section"><a class="asec-chip" href="../sections/{x["id"]}/index.html" '
            f'style="--sc:{esc(x["colour"])}">{esc(x["label"])}</a> <span class="dim">{n} articles in this section</span></nav>\n')


def row(a):
    return (f'<li><a href="{a["slug"]}.html">{esc(a["head"])}</a> '
            f'<span class="dim">{day_short(a["date"])}{" &middot; " + mins(a["minutes"]) if a["minutes"] else ""}</span></li>')


def foot(x, arts, i):
    me = arts[i]
    others = [a for a in arts if a["slug"] != me["slug"]][:5]
    newer = arts[i - 1] if i > 0 else None
    older = arts[i + 1] if i + 1 < len(arts) else None
    pn = ""
    if older or newer:
        pn = ('<p class="asec-pn">'
              + (f'<a class="asec-older" href="{older["slug"]}.html" rel="prev"><span class="dim">&larr; Older in this section</span>'
                 f'{esc(older["head"])}</a>' if older else '<span></span>')
              + (f'<a class="asec-newer" href="{newer["slug"]}.html" rel="next"><span class="dim">Newer in this section &rarr;</span>'
                 f'{esc(newer["head"])}</a>' if newer else '<span></span>')
              + '</p>')
    sec = f'../sections/{x["id"]}/index.html'
    return (f'<nav class="asec-more" aria-label="More in {esc(x["label"])}" style="--sc:{esc(x["colour"])}">'
            f'<h2 class="asec-h">More in <a href="{sec}">{esc(x["label"])}</a></h2>'
            f'<ol>{"".join(row(a) for a in others)}</ol>{pn}'
            f'<p class="small dim"><a href="{sec}">All {len(arts)} articles in {esc(x["label"])}</a> &middot; '
            f'<a href="archive/index.html">Every article, by month</a></p></nav>\n')


def stamp(page, x, arts, i):
    t = unstamp(page)
    if t.count(CRUMB) != 1 or t.count(THREADS) != 1:
        return None
    t = t.replace(CRUMB, CRUMB.replace('<a href="index.html">Articles</a>',
                                       f'<a class="crumb-sec" href="../sections/{x["id"]}/index.html">{esc(x["label"])}</a>'), 1)
    m = BYLINE.search(t)
    if not m:
        return None
    t = t[:m.end()] + top(x, len(arts)) + t[m.end():]
    s = t.index(THREADS)
    e = t.index("</section>\n", s) + len("</section>\n")
    t = t[:e] + foot(x, arts, i) + t[e:]
    for link in ALL_LINKS:
        t = t.replace(link, link.replace('<a href="index.html">', TO_ARCHIVE), 1)
    return t


def main():
    check = "--check" in sys.argv
    f = Front()
    changed, missed = 0, []
    for x in f.sections:
        arts = f.in_section(x["id"])
        for i, a in enumerate(arts):
            p = ROOT / "articles" / f"{a['slug']}.html"
            if not p.exists():
                missed.append(a["slug"])
                continue
            page = p.read_text(encoding="utf-8")
            new = stamp(page, x, arts, i)
            if new is None:
                missed.append(a["slug"])
                continue
            if new != page:
                changed += 1
                if not check:
                    p.write_text(new, encoding="utf-8")
    print(f"article_nav: {len(f.articles)} articles in {len(f.sections)} sections; "
          f"{changed} page(s) {'would change' if check else 'stamped'}"
          + (f"; {len(missed)} without the expected crumb, byline or threads: {', '.join(missed)}" if missed else ""))
    if missed:
        sys.exit(1)


if __name__ == "__main__":
    main()
