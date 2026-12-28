#!/usr/bin/env python3
"""Our own films inside an article, from the studio's embeddable player: the `!film` line.

    python3 admin/build/film_embed.py        list the !film lines in admin/content/articles

An article's markdown can carry a line

    !film <film id> <cut> | <caption>          cut is horizontal or vertical

The article renderer is sgit.ai's and leaves the line as a paragraph. admin/build/sync_newsroom.py calls html_text()
and md_text() as it imports each page under articles/ (item 16 there). In the page, the paragraph becomes a figure
holding the studio's player, https://studio.agents.sovereignweb.site/productions/embed/?film=<id>&cut=<cut>, in an
iframe sandboxed with allow-scripts only, so the player runs with no origin: no cookies, no storage, nothing of this
site's. The studio is ours (Dinis Cruz, 29 November 2026: "this is our domain ... it's okay to load scripts from one of
our domains"), and it is the only host this line may embed. The player shows its own poster and plays a plain video
of a signed recording; nothing plays until the reader presses play. The frame loads lazily. In the markdown twin, the
line becomes the caption and a link to the player. Running it twice changes nothing the second time.
"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
e = html.escape

HOST = "studio.agents.sovereignweb.site"     # the one host a !film line may embed: the studio, our own domain
SLUG = r'([a-z0-9][a-z0-9-]{0,63})'
CUT = r'(horizontal|vertical)'
PARA = re.compile(r'<p>!film ' + SLUG + r' ' + CUT + r'(?: \| (.*?))?</p>', re.S)
LINE = re.compile(r'^!film ' + SLUG + r' ' + CUT + r'(?: \| (.*))?$', re.M)
CSS = ('<style id="film-embed-css">figure.film-embed{margin:1.6rem auto}figure.film-embed iframe{display:block;'
       'width:100%;border:0;border-radius:8px;background:#000}figure.film-embed.horizontal iframe{aspect-ratio:16/9}'
       'figure.film-embed.vertical{max-width:380px}figure.film-embed.vertical iframe{aspect-ratio:9/16}'
       'figure.film-embed figcaption{font-size:.92rem;margin-top:.35rem}figure.film-embed .film-note{opacity:.7}</style>')


def player(film, cut):
    return f"https://{HOST}/productions/embed/?film={film}&cut={cut}"


def figure(m):
    film, cut, cap = m.group(1), m.group(2), html.unescape((m.group(3) or '').strip())
    label = cap or 'A film by our studio'
    src = player(film, cut)
    return (f'<figure class="film-embed {cut}">'
            f'<iframe src="{e(src, quote=True)}" title="{e(label, quote=True)}" sandbox="allow-scripts" allow="fullscreen" '
            f'allowfullscreen loading="lazy" referrerpolicy="no-referrer"></iframe>'
            f'<figcaption>{e(cap) + " · " if cap else ""}<a href="{e(src, quote=True)}">open the player</a>. '
            f'<span class="film-note">Played by our studio\'s own player, sandboxed with no origin: no cookies, no tracking.</span>'
            f'</figcaption></figure>')


def html_text(s, rel):
    """The page's HTML with every !film paragraph made the studio's sandboxed player; rel is unused, kept for the call shape."""
    if '<p>!film ' not in s:
        return s
    s = PARA.sub(figure, s)
    if 'film-embed-css' not in s:
        s = s.replace('</head>', CSS + '\n</head>', 1)
    return s


def md_text(s):
    """The markdown twin with every !film line made a caption and a link to the player."""
    if '!film ' not in s:
        return s
    return LINE.sub(lambda m: f"*Film: {(m.group(3) or 'A film by our studio').strip()}* [Open the player]({player(m.group(1), m.group(2))})", s)


def main():
    """A check: list the articles whose markdown carries a !film line."""
    n = 0
    for f in sorted((ROOT / 'admin' / 'content' / 'articles').glob('*.md')):
        for m in LINE.finditer(f.read_text()):
            n += 1
            print(f"{f.stem}: {m.group(1)} {m.group(2)} -> {player(m.group(1), m.group(2))}")
    print(f"{n} !film line(s)")


if __name__ == '__main__':
    main()
