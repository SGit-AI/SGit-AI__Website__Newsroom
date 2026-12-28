#!/usr/bin/env python3
"""The single definition of this site's nav and footer, and the tool that applies it.

Run from anywhere: python3 admin/build/chrome.py

Every page is hand-written static HTML — that stays true, because a human should be
able to open any file and edit it. What is NOT hand-maintained is the chrome: the nav
row (including the version badge that validate.js requires to agree everywhere) and
the footer columns. Those are defined once here and rewritten in place across the
tree, which is what stops the site from drifting as it grows.

Adding a page: add it to NAV or FOOTER if it belongs there, write the file with any
nav/footer block at all, then run this. The block contents are replaced; the `here`
state is set from the page's own path.
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT    = Path(__file__).resolve().parents[2]
VERSION = (ROOT / "admin/build/version.txt").read_text().strip()
GH      = "https://github.com/SGit-AI/SGit-AI__Website__Newsroom"
PARENT  = "https://sgit.ai"
PARENT_TITLE = ("sgit.ai — the parent project: the vault layer and the shipped CLI. "
                "This site is the future-of-news stack: provenance, corrections, "
                "and paying the fact creator")

# The nav, two levels. Each entry is (label, own page, [(sub-label, href), ...], (path prefixes)).
#
#   · A group label is always a link to a real page, never a menu-only stub.
#   · `prefixes` decides the "here" state, so a page not itself in the nav still
#     lights up the group it belongs to. One group lights up: the one whose own page this is,
#     else the one with the longest prefix that matches (articles/archive/ is Archive, not Newsroom).
#
# Since v0.6.0 the order is the reader's, not the argument's: the newsroom first, then the
# reader's own account (what they read, what it costs, the newsroom it builds for them), then
# how the newsroom runs, then the design it comes from, then how to build one yourself. The
# one instance still running as its own section, World News Day, keeps its group because
# the people its outreach writes to land on it. Everything this site published before the
# newsroom ran is in the archive, which is dated and kept at its original addresses
# (admin/build/archive.py).
def _topic_sections():
    """The eight topic sections of the front page (admin/content/front/sections.json), for the Sections group."""
    p = ROOT / "admin/content/front/sections.json"
    if not p.exists():
        return []
    return [(html.escape(x["label"], quote=False), f"sections/{x['id']}/index.html")
            for x in json.loads(p.read_text(encoding="utf-8"))["sections"]]


def _months(n=3):
    """The newest months of every article by month (admin/build/article_archive.py), for the Archive group."""
    names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
             "November", "December"]
    pages = sorted((ROOT / "articles/archive").glob("[0-9][0-9][0-9][0-9]-[0-9][0-9].html"), reverse=True)[:n]
    return [(f"{names[int(q.stem[5:]) - 1]} {q.stem[:4]}", f"articles/archive/{q.name}") for q in pages]


# Since 13 December 2026 the bar has six groups, in a reader's order: the newsroom, its eight topic sections, every
# article by month, the wire, the reader's own account, and one group for everything about how the newsroom is run,
# designed and replicated, and what it did before. Those were five groups (How it runs, Design, Replicate, Archive,
# About), 42 links, which made the phone menu 80 links long. Every page that left the bar is on its hub page (How the
# newsroom runs, The design, Replicate this newsroom, Earlier work, How this site is built) or in the footer, which
# is on every page; nothing was removed from the site.
NAV = [
    ("Newsroom", "index.html", [
        ("Front page", "index.html"),
        ("Newsletter", "articles/newsletter/index.html"),
        ("Collections", "articles/collections/index.html"),
        ("From the desk", "articles/desk/index.html"),
        ("Investigation: the PHP flaws", "php-flaws/index.html"),
        ("As graphs", "articles/graphs.html"),
        ("Our videos", "videos/index.html"),
        ("Written by the agents", "agents/index.html"),
        ("Subscribe", "subscribe/index.html"),
    ], ("articles/", "subscribe/", "php-flaws/", "videos/", "agents/")),
    ("Sections", "sections/index.html", _topic_sections() + [
        ("For publishers: start here", "sections/publishers/index.html"),
        ("The five desks", "desks/index.html"),
    ], ("sections/", "desks/")),
    ("Archive", "articles/archive/index.html", [
        ("Every article, by month", "articles/archive/index.html"),
    ] + _months(), ("articles/archive/",)),
    ("Industry Wire", "wire/index.html", [
        ("Today's edition", "wire/index.html"),
        ("The sources", "wire/sources.html"),
        ("How the wire works", "wire/how.html"),
        ("The OWASP Wire", "wire/owasp/index.html"),
        ("The AWS Wire", "wire/aws/index.html"),
        ("The Portugal Wire", "wire/portugal/index.html"),
        ("Day by day", "wire/days.html"),
        ("The charter", "wire/charter.html"),
        ("Themes: dark mode and four more", "articles/dark-mode-and-four-more.html"),
    ], ("wire/",)),
    ("Account", "account/index.html", [
        ("Your reading account", "account/index.html"),
        ("Your newsroom", "account/newsroom.html"),
        ("A newsroom designed for you", "account/share.html"),
        ("Your personas", "account/personas.html"),
        ("Read as a persona", "persona/index.html"),
        ("Make a reading list", "for/make.html"),
        ("Top up", "account/top-up.html"),
        ("Your vault, between devices", "vault/index.html"),
    ], ("account/", "vault/", "persona/", "for/")),
    ("About the newsroom", "about/index.html", [
        ("Why this exists", "about/index.html"),
        ("How the newsroom runs", "newsroom/index.html"),
        ("The team: who does what", "team/index.html"),
        ("Independent review", "reviews/index.html"),
        ("The briefs: what is left to build", "briefs/index.html"),
        ("The design, and what runs", "design/index.html"),
        ("Replicate this newsroom", "replicate/index.html"),
        ("For publishers: what is live, how to try it", "publishers/index.html"),
        ("Earlier work: the archive", "archive/index.html"),
        ("World News Day 2026: the corpus", "world-news-day/index.html"),
        ("Where we lose: the disclosure", "about/participant.html"),
        ("Release history", "admin/versions.html"),
        ("How this site is built", "admin/index.html"),
    ], ("about/", "newsroom/", "briefs/", "reviews/", "team/",
        "design/", "thesis/", "corrections/", "provenance/", "economics/", "rights/", "databases/", "shipped/",
        "replicate/", "meter/", "mvps/", "demos/vaults/newsroom-synthetic-users/", "publishers/", "newsroom-api/", "passkey/",
        "archive/", "world-news-day/", "governance/", "portugal/", "pt-newsroom/", "documents/", "library/",
        "network/", "admin/", "engineering/")),
]

FOOTER = [
    ("The newsroom", [
        ("&#8594; The front page", "index.html"),
        ("Why this exists", "about/index.html"),
        ("The five desks", "desks/index.html"),
        ("Written by the agents", "agents/index.html"),
        ("The Industry Wire", "wire/index.html"),
        ("The OWASP Wire", "wire/owasp/index.html"),
        ("The AWS Wire", "wire/aws/index.html"),
        ("The Portugal Wire", "wire/portugal/index.html"),
        ("Every article", "articles/archive/index.html"),
        ("The newsletter", "articles/newsletter/index.html"),
        ("Collections", "articles/collections/index.html"),
        ("From the desk", "articles/desk/index.html"),
        ("As graphs", "articles/graphs.html"),
        ("Our videos", "videos/index.html"),
        ("Subscribe", "subscribe/index.html"),
        ("The feed", "articles/feed.xml"),
    ]),
    ("Your account", [
        ("Your reading account", "account/index.html"),
        ("Your newsroom", "account/newsroom.html"),
        ("Your personas", "account/personas.html"),
        ("Top up", "account/top-up.html"),
    ]),
    ("The publication", [
        ("Imprint", "about/imprint.html"),
        ("Editorial standards", "about/standards.html"),
        ("Corrections", "about/corrections.html"),
        ("Withdrawals", "about/withdrawals.html"),
        ("Complaints", "about/complaints.html"),
    ]),
    ("How it runs", [
        ("How the newsroom runs", "newsroom/index.html"),
        ("Behaviour policies", "newsroom/policies.html"),
        ("How to publish", "newsroom/publish.html"),
        ("The board", "newsroom/board.html"),
        ("The run log", "newsroom/log.html"),
        ("The team", "team/index.html"),
        ("Independent review", "reviews/index.html"),
    ]),
    ("The design", [
        ("The design, and what runs", "design/index.html"),
        ("The thesis: sell the graph", "thesis/index.html"),
        ("Corrections must propagate", "corrections/index.html"),
        ("Provenance is the product", "provenance/index.html"),
        ("Paying the fact creator", "economics/index.html"),
        ("What runs, what is designed", "shipped/index.html"),
    ]),
    ("Build your own", [
        ("Replicate this newsroom", "replicate/index.html"),
        ("For publishers", "publishers/index.html"),
        ("SG Meter: the reading meter", "meter/index.html"),
        ("World News Day 2026: the corpus", "world-news-day/index.html"),
        ("The method: fetch, freeze, hash", "world-news-day/method.html"),
        ("How to run synthetic users", "articles/how-to-run-synthetic-users.html"),
        ("Seed companies", "mvps/seed-companies.html"),
        ("The reader API", "newsroom-api/index.html"),
        ("The passkey lab", "passkey/index.html"),
    ]),
    ("Site", [
        ("The archive", "archive/index.html"),
        ("The network", "network/index.html"),
        ("Release history", "admin/versions.html"),
        ("Admin &amp; engineering", "admin/index.html"),
        ("Engineering: issues &amp; releases", "engineering/index.html"),
        ("Where we lose", "about/participant.html"),
        ("llms.txt", "llms.txt"),
    ]),
]

BLURB = ("The SGit Newsroom: one page, one argument, with the figures, the data and the links "
         "to check it. Articles by Dinis Cruz, written from his voice notes by an agent working "
         "as the newsroom; the roles and the rules they work under are public. The method is "
         "published so that anyone can run a newsroom like it. All content CC BY 4.0 unless a page "
         "states otherwise.")
PARTNOTE = ('&#9888; Participant disclosure: published by the sgit project, which is '
            'building the stack this site argues for. '
            '<a href="{up}about/participant.html" style="display:inline;padding:0">'
            'Read the disclosure</a>.')
PARTNOTE_SELF = '&#9888; Participant disclosure: published by the sgit project. You are on the disclosure page.'
# The network line (sgit.ai, pt.newsroom, graphs, pki, nhi, docs.diniscruz.ai, each with an arrow) left the
# footer in v0.12.60: the newsroom stands on its own, and the only thing it points at outside itself is a
# vault, from the page that has one (card 067). The network has its own page, network/index.html.


def newsroom_style(text):
    """A page in the newsroom's look: imported from sgit.ai (its <html> carries data-root),
    or written here on assets/newsroom.css. Its nav must not load nav.js, because site.js
    already wires the same menu button, and two handlers on one toggle open and close it in
    the same click."""
    return 'data-root="' in text[:600] or "assets/newsroom.css" in text


def md_twin_of(text):
    m = re.search(r'<link rel="alternate" type="text/markdown" href="([^"]+)"', text)
    return m.group(1) if m else None


def nav_html(rel, up, newsroom=False, meter=False):
    groups = []

    def score(own, prefixes):
        return 10 ** 6 if rel == own else max((len(pre) for pre in prefixes if rel.startswith(pre)), default=0)
    best = max(range(len(NAV)), key=lambda i: score(NAV[i][1], NAV[i][3]))
    here = best if score(NAV[best][1], NAV[best][3]) else None
    for k, (label, own, subs, prefixes) in enumerate(NAV):
        active = k == here
        links = "\n".join(
            f'      <a class="sl{" here" if href == rel else ""}" href="{up}{href}">{text}</a>'
            for text, href in subs)
        groups.append(
            f'    <div class="ni ni-has">\n'
            f'      <a class="nl{" here" if active else ""}" href="{up}{own}">{label}'
            f'<span class="caret">&#9662;</span></a>\n'
            f'      <div class="sub">\n{links}\n      </div>\n'
            f'    </div>')
    rows = "\n".join(groups)
    # The "part of sgit.ai" pill was the legacy look's until v0.12.12; the footer's network line
    # says it on every page, and the bar needed the room (card 037). PARENT stays named here
    # because the footer and the disclosure still point at it.
    return (f'<nav class="site"><div class="row">\n'
            # the themes (card 036): the stylesheet that defines the five, then the script that sets
            # data-theme on <html> from what this browser remembers. Both before anything else in the
            # body, and the script a classic one, so the page paints in the reader's theme the first
            # time, not Newsprint and then a flip. Then the bar's own layout (card 037).
            f'  <link rel="stylesheet" href="{up}assets/themes/themes.css">\n'
            f'  <link rel="stylesheet" href="{up}assets/site-nav.css">\n'
            f'  <script src="{up}assets/themes/themes.js"></script>\n'
            # the pause button on animated figures (v0.12.151), on every page
            f'  <script src="{up}assets/reader/anim.js" defer></script>\n'
            # page counting (sg-obs, from Site__Template__Observability), on every page: its public config, then the
            # snippet, deferred in that order. Anonymous view and read notes, sealed in the browser, sent only from
            # newsroom.sgit.ai; off with Do Not Track, Global Privacy Control or Pause. What it sends and the Pause switch
            # are on the meter page, meter/index.html#what-this-site-counts (sync_newsroom.py item 22).
            f'  <script src="{up}assets/obs/config.js" defer></script>\n'
            f'  <script src="{up}assets/obs/sg-obs.js" defer></script>\n'
            f'  <a class="brand" href="{up}index.html">newsroom<span>.sgit.ai</span></a>\n'
            f'  <a class="ver" href="{up}admin/versions.html" title="Site release history">{VERSION}</a>\n'
            f'  <button class="nav-toggle" type="button" aria-expanded="false" aria-label="Menu">Menu</button>\n'
            f'  <div class="nav-items">\n{rows}\n  </div>\n'
            # the tools, one cluster on the right: search (the page searches an index built at release,
            # in the browser: admin/build/search_index.py), the balance and the vault on every page that
            # carries the meter, the theme, and the source.
            f'  <div class="nav-tools">\n'
            f'  <a class="search-btn" href="{up}search/index.html" title="Search the site, in your browser">Search</a>\n'
            f'  <link rel="stylesheet" href="{up}assets/search/search-nav.css">\n'
            + (f'  <sg-meter class="meter-nav" view="balance"></sg-meter>\n' if meter else '')
            + (f'  <button class="vault-btn" type="button" aria-expanded="false" title="Your vault: the reading account carried between your devices"><span class="dot"></span>Vault</button>\n'
               f'  <link rel="stylesheet" href="{up}assets/vault-pane/vault-pane.css">\n'
               f'  <script type="module" src="{up}assets/vault-pane/vault-pane.js"></script>\n'
               f'  <link rel="stylesheet" href="{up}assets/reader/strip.css">\n'
               # side figures (17 Dec 2026): `!shot ... | side` floats a small infographic beside its paragraph
               f'  <link rel="stylesheet" href="{up}assets/reader/side.css">\n'
               f'  <script src="{up}assets/reader/strip.js" defer></script>\n'
               f'  <script src="{up}assets/reader/highlights.js" defer></script>\n'
               f'  <script src="{up}assets/reader/folds.js" defer></script>\n'
               # the Pen (card 090): mark the page, comment, tell the newsroom, signed with a key pki.sgit.ai vouches for
               f'  <link rel="stylesheet" href="{up}assets/pen/pen.css">\n'
               f'  <script type="module" src="{up}assets/pen/pen.js"></script>\n' if meter else '')
            + f'  <div class="theme-pick"></div>\n'
            f'  <a class="gh" href="{GH}" title="The source of this site, on GitHub">&#9733;<span class="lbl">GitHub</span></a>\n'
            f'  </div>\n'
            + ('' if newsroom else f'  <script src="{up}assets/nav.js" defer></script>\n')
            + '</div></nav>')


def footer_html(rel, up, twin=None):
    partnote = PARTNOTE_SELF if rel == "about/participant.html" else PARTNOTE.format(up=up)
    if twin is None and rel == "index.html":
        twin = "index.md"
    md_twin  = f' &middot; <a href="{twin}">this page as markdown</a>' if twin else ""
    cols = "\n".join(
        "  <div>\n"
        f"    <h4>{head}</h4>\n"
        + "\n".join(f'    <a href="{l if l.startswith("http") else up + l}">{t}</a>' for t, l in links)
        + "\n  </div>"
        for head, links in FOOTER)
    return (f'<footer class="site"><div class="cols">\n'
            f'  <div>\n'
            f'    <div class="brandline">newsroom<span>.sgit.ai</span></div>\n'
            f'    <p>{BLURB}</p>\n'
            f'    <p class="partnote">{partnote}</p>\n'
            f'    <p class="verline">site <a href="{up}admin/versions.html">{VERSION}</a> &middot; '
            f'<a href="{up}admin/index.html">engineering</a>{md_twin}</p>\n'
            f'  </div>\n{cols}\n</div></footer>')


def stamp_text_twins():
    """The version also appears in llms.txt and index.md, and validate.js enforces that
    it agrees. Own it here rather than hand-editing it every release."""
    out = []
    llms = ROOT / "llms.txt"
    if llms.exists():
        t = llms.read_text()
        t2, n = re.subn(r"Site version: v\d+\.\d+\.\d+", f"Site version: {VERSION}", t, count=1)
        if n and t2 != t:
            llms.write_text(t2)
            out.append("llms.txt")
    md = ROOT / "index.md"
    if md.exists():
        # index.md is markdown, so the separator is a literal U+00B7, not an HTML entity.
        # Getting that wrong makes this a silent no-op and the version stamp never lands;
        # the mismatch below is reported rather than swallowed for exactly that reason.
        t = md.read_text()
        t2, n = re.subn(r"\u00b7 site v\d+\.\d+\.\d+ \u00b7", f"\u00b7 site {VERSION} \u00b7", t, count=1)
        if n and t2 != t:
            md.write_text(t2)
            out.append("index.md")
    return out


def main():
    changed = []
    for path in sorted(ROOT.rglob("*.html")):
        if {".git", ".claude"} & set(path.relative_to(ROOT).parts):      # .claude/: an agent's worktree is a repository of its own, never this site (relative, so a build run inside one still stamps it)
            continue
        # An archive holds pages AS THEY WERE SERVED at a version, with that version's nav,
        # footer and badge. Restamping them with today's chrome would destroy the only thing an
        # archive is for, and it silently did exactly that the first time briefs/summit-archive/
        # existed. Copies of pages are not pages.
        if "summit-archive" in path.parts:
            continue
        # world-news-day/vault-app/ is the app that ships inside the encrypted vault. It has no
        # nav or footer by design — it renders in the SG/Send host from the vault's bytes, not
        # on this domain — so stamping site chrome into it would corrupt it.
        if "vault-app" in path.parts:
            continue
        rel  = path.relative_to(ROOT).as_posix()
        up   = "../" * (len(path.relative_to(ROOT).parts) - 1)
        text = path.read_text()
        before = text
        styled = newsroom_style(text)
        meter  = "sg-meter.js" in text
        text, n_nav  = re.subn(r'<nav class="site">.*?</nav>', lambda _: nav_html(rel, up, styled, meter),
                               text, count=1, flags=re.S)
        text, n_foot = re.subn(r'<footer class="site">.*?</footer>',
                               lambda _: footer_html(rel, up, md_twin_of(text)),
                               text, count=1, flags=re.S)
        # The agent chip on an imported page carries the release that built it. Here that is
        # this site's release, and llms.txt is this site's, so the stamp is this site's too.
        text = re.sub(r'<span class="llmschip-m">[^<]*</span>',
                      f'<span class="llmschip-m">{VERSION}</span>', text, count=1)
        # The front page's edition line ends with this site's release, the same number as the nav
        # chip and the footer. It was sgit.ai's, which made three version numbers on one screen.
        text = re.sub(r'<span>newsroom\.sgit\.ai &middot; v\d+\.\d+\.\d+</span>',
                      f'<span>newsroom.sgit.ai &middot; {VERSION}</span>', text, count=1)
        if not n_nav or not n_foot:
            missing = " and ".join(x for x in (("nav" if not n_nav else ""),
                                               ("footer" if not n_foot else "")) if x)
            print(f"  ! {rel}: missing {missing} block", file=sys.stderr)
        if text != before:
            path.write_text(text)
            changed.append(rel)
    changed += stamp_text_twins()
    print(f"chrome: {VERSION} applied — {len(changed)} file(s) updated")
    for c in changed:
        print(f"  · {c}")


if __name__ == "__main__":
    try:
        main()
    except BrokenPipeError:
        sys.stdout = None
